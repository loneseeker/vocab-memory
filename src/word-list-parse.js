'use strict';

const { t } = require('./i18n');

const WORD_HEADERS = new Set([
  'word',
  'words',
  '单词',
  '拼写',
  '词汇',
  'vocabulary',
  'lemma',
]);

const HEADER_CELLS = new Set([
  ...WORD_HEADERS,
  'phonetic',
  'phoneticus',
  'phoneticuk',
  'meaning',
  'translation',
  'definition',
  '释义',
  '汉义',
  '英义',
  '音标',
]);

function parseCsvishLine(line, delimiter = '') {
  const cells = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else inQuotes = false;
      } else cur += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (delimiter ? ch === delimiter : /[,\t;|\uFF0C\u3001]/.test(ch)) {
      cells.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur);
  return cells.map((c) => c.trim());
}

function splitLooseCells(line) {
  if (/[\t,;|]/.test(line) || /[\uFF0C\u3001]/.test(line)) {
    return parseCsvishLine(line).filter(Boolean);
  }
  // 多空格分列；否则整行当作一个词组
  if (/\s{2,}/.test(line)) {
    return line.split(/\s{2,}/).map((s) => s.trim()).filter(Boolean);
  }
  return [line.trim()].filter(Boolean);
}

function looksLikeWordToken(cell) {
  const t = String(cell || '').trim();
  if (!t || t.length > 80) return false;
  // 需含拉丁字母；允许连字符、撇号、空格（词组）
  if (!/[A-Za-z]/.test(t)) return false;
  if (/^https?:\/\//i.test(t)) return false;
  return true;
}

/**
 * 从纯文本提取单词列表（支持多列：逗号/制表符/分号等分隔）。
 * @param {string} text
 * @returns {string[]}
 */
function extractWordsFromText(text) {
  const raw = String(text || '').replace(/^\uFEFF/, '');
  if (!raw.trim()) return [];

  const lines = raw.trimStart().split(/\r\n|\n|\r/);
  const header = lines[0];
  const delimiter = [',', '\t', ';', '|', '，', '、'].find((candidate) => {
    const cells = parseCsvishLine(header, candidate);
    return cells.length > 1 && cells.filter((cell) => WORD_HEADERS.has(cell.toLowerCase())).length === 1;
  });
  const wordColumn = delimiter
    ? parseCsvishLine(header, delimiter).findIndex((cell) => WORD_HEADERS.has(cell.toLowerCase()))
    : -1;
  const out = [];

  for (let i = wordColumn >= 0 ? 1 : 0; i < lines.length; i++) {
    let line = lines[i];
    if (!line.trim()) continue;
    if (delimiter) {
      let openQuote = false;
      do {
        openQuote = openQuote !== ((lines[i].match(/"/g) || []).length % 2 === 1);
        if (!openQuote || i + 1 >= lines.length) break;
        line += `\n${lines[++i]}`;
      } while (true);
    }
    const cells = delimiter ? [parseCsvishLine(line, delimiter)[wordColumn]] : splitLooseCells(line);
    if (!cells.length) continue;

    if (!delimiter && i === 0 && lines.length > 1 && cells.every((c) => HEADER_CELLS.has(c.toLowerCase()))) continue;

    for (const cell of cells) {
      if (!looksLikeWordToken(cell)) continue;
      out.push(cell);
    }
  }
  return out;
}

/**
 * 从 docx (OOXML) 缓冲提取纯文本。
 * @param {Buffer} buf
 * @param {typeof import('jszip')} JSZip
 */
async function extractTextFromDocxBuffer(buf, JSZip) {
  const zip = await JSZip.loadAsync(buf);
  const file = zip.file('word/document.xml');
  if (!file) throw new Error(t('不是有效的 Word 文档（缺少 document.xml）'));
  const xml = await file.async('string');
  return xml
    .replace(/<\/w:p>/g, '\n')
    .replace(/<w:tab\s*\/>/g, '\t')
    .replace(/<w:br\s*\/>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

module.exports = {
  extractWordsFromText,
  extractTextFromDocxBuffer,
  looksLikeWordToken,
};
