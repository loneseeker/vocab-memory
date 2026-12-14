'use strict';

const fs = require('fs');
const path = require('path');
const { t, msg } = require('./i18n');

/** @type {Promise<any>|null} */
let sqlJsPromise = null;
/** @type {{ path: string, db: any }|null} */
let sqliteCache = null;
/** @type {{ path: string, mtimeMs: number, map: Map<string, object> }|null} */
let csvCache = null;
/** @type {{ path: string, mtimeMs: number, map: Map<string, object> }|null} */
let jsonCache = null;

function normalizeWordKey(word) {
  return String(word || '')
    .trim()
    .toLowerCase();
}

function wrapPhone(raw) {
  const t = String(raw || '')
    .replace(/^\/|\/$/g, '')
    .trim();
  return t ? `/${t}/` : '';
}

function splitLines(text) {
  return String(text || '')
    .split(/\r?\n|\\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function entryFromFields(fields) {
  const phonetic = wrapPhone(fields.phonetic || fields.phoneticUs || '');
  const phoneticUk = wrapPhone(fields.phoneticUk || '') || phonetic;
  const meaningsZh = Array.isArray(fields.meaningsZh)
    ? fields.meaningsZh.map(String).filter(Boolean)
    : splitLines(fields.translation || fields.meaningZh || fields.zh || '');
  const meaningsEn = Array.isArray(fields.meaningsEn)
    ? fields.meaningsEn.map(String).filter(Boolean)
    : splitLines(fields.definition || fields.meaningEn || fields.en || '');
  const meaning = String(fields.meaning || '').trim();
  if (meaning && !meaningsZh.length && !meaningsEn.length) {
    meaningsZh.push(meaning);
  }
  return {
    word: normalizeWordKey(fields.word),
    phoneticUs: phonetic,
    phoneticUk,
    meaningsZh,
    meaningsEn,
    source: 'local',
  };
}

function getSqlJs() {
  if (!sqlJsPromise) {
    const initSqlJs = require('sql.js');
    const pkgDir = path.dirname(require.resolve('sql.js/package.json'));
    const wasmPath = path.join(pkgDir, 'dist', 'sql-wasm.wasm');
    sqlJsPromise = initSqlJs({
      locateFile: () => wasmPath,
    });
  }
  return sqlJsPromise;
}

async function openSqlite(dbPath) {
  if (sqliteCache && sqliteCache.path === dbPath && sqliteCache.db) {
    return sqliteCache.db;
  }
  if (sqliteCache && sqliteCache.db) {
    try {
      sqliteCache.db.close();
    } catch {
      // ignore
    }
  }
  const SQL = await getSqlJs();
  const fileBuf = fs.readFileSync(dbPath);
  const db = new SQL.Database(new Uint8Array(fileBuf));
  sqliteCache = { path: dbPath, db };
  return db;
}

async function lookupSqlite(dbPath, word) {
  const db = await openSqlite(dbPath);
  const stmt = db.prepare(
    'SELECT word, phonetic, definition, translation FROM stardict WHERE word = ? COLLATE NOCASE LIMIT 1'
  );
  try {
    stmt.bind([word]);
    if (!stmt.step()) return null;
    const row = stmt.getAsObject();
    return entryFromFields({
      word: row.word,
      phonetic: row.phonetic,
      definition: row.definition,
      translation: row.translation,
    });
  } finally {
    stmt.free();
  }
}

function parseCsvLine(line) {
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
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      cells.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur);
  return cells;
}

function loadCsvMap(filePath) {
  const stat = fs.statSync(filePath);
  if (csvCache && csvCache.path === filePath && csvCache.mtimeMs === stat.mtimeMs) {
    return csvCache.map;
  }
  const text = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) {
    csvCache = { path: filePath, mtimeMs: stat.mtimeMs, map: new Map() };
    return csvCache.map;
  }

  const header = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  const idx = (names) => {
    for (const n of names) {
      const i = header.indexOf(n);
      if (i >= 0) return i;
    }
    return -1;
  };
  const wordI = idx(['word', '单词', '拼写']);
  const phoneticI = idx(['phonetic', 'phoneticus', '音标', '美式音标']);
  const phoneticUkI = idx(['phoneticuk', '英式音标']);
  const translationI = idx(['translation', 'meaning', 'meaningzh', '汉义', '释义']);
  const definitionI = idx(['definition', 'meaningen', '英义']);

  if (wordI < 0) {
    throw new Error(t('CSV 缺少 word / 单词 列'));
  }

  const map = new Map();
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i]);
    const word = normalizeWordKey(cells[wordI]);
    if (!word || map.has(word)) continue;
    map.set(
      word,
      entryFromFields({
        word,
        phonetic: phoneticI >= 0 ? cells[phoneticI] : '',
        phoneticUk: phoneticUkI >= 0 ? cells[phoneticUkI] : '',
        translation: translationI >= 0 ? cells[translationI] : '',
        definition: definitionI >= 0 ? cells[definitionI] : '',
      })
    );
  }
  csvCache = { path: filePath, mtimeMs: stat.mtimeMs, map };
  return map;
}

function loadJsonMap(filePath) {
  const stat = fs.statSync(filePath);
  if (jsonCache && jsonCache.path === filePath && jsonCache.mtimeMs === stat.mtimeMs) {
    return jsonCache.map;
  }
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const map = new Map();

  const add = (word, value) => {
    const key = normalizeWordKey(word);
    if (!key || map.has(key)) return;
    if (typeof value === 'string') {
      map.set(key, entryFromFields({ word: key, meaning: value }));
      return;
    }
    if (!value || typeof value !== 'object') return;
    map.set(
      key,
      entryFromFields({
        word: key,
        phonetic: value.phonetic || value.phoneticUs,
        phoneticUk: value.phoneticUk,
        meaningsZh: value.meaningsZh,
        meaningsEn: value.meaningsEn,
        translation: value.translation || value.meaningZh || value.zh,
        definition: value.definition || value.meaningEn || value.en,
        meaning: value.meaning,
      })
    );
  };

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item || typeof item !== 'object') continue;
      add(item.word, item);
    }
  } else if (raw && typeof raw === 'object') {
    for (const [word, value] of Object.entries(raw)) add(word, value);
  }

  jsonCache = { path: filePath, mtimeMs: stat.mtimeMs, map };
  return map;
}

/**
 * 查询本地词库：支持 ECDICT sqlite (.db/.sqlite)、ECDICT/简易 CSV、JSON。
 * @param {string} dictPath
 * @param {string} word
 */
async function lookupLocal(dictPath, word) {
  const filePath = String(dictPath || '').trim();
  const key = normalizeWordKey(word);
  if (!filePath) throw new Error(t('未设置本地词库路径'));
  if (!key) throw new Error(t('请输入单词'));
  if (!fs.existsSync(filePath)) throw new Error(msg`本地词库不存在：${filePath}`);

  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.db' || ext === '.sqlite' || ext === '.sqlite3') {
    return lookupSqlite(filePath, key);
  }
  if (ext === '.csv') {
    const map = loadCsvMap(filePath);
    return map.get(key) || null;
  }
  if (ext === '.json') {
    const map = loadJsonMap(filePath);
    return map.get(key) || null;
  }
  throw new Error(t('本地词库仅支持 .db / .sqlite / .csv / .json'));
}

function clearLocalDictCache() {
  if (sqliteCache && sqliteCache.db) {
    try {
      sqliteCache.db.close();
    } catch {
      // ignore
    }
  }
  sqliteCache = null;
  csvCache = null;
  jsonCache = null;
}

module.exports = {
  lookupLocal,
  clearLocalDictCache,
  normalizeWordKey,
};
