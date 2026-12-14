/**
 * 轻量冒烟：不启 Electron，校验模块可加载、HTML 关键 id、解析器基本行为。
 * 用法：node scripts/smoke-check.js
 */
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.join(__dirname, '..');
const failures = [];

function check(name, fn) {
  try {
    fn();
    console.log(`ok  ${name}`);
  } catch (err) {
    failures.push(name);
    console.error(`FAIL ${name}: ${err && err.message ? err.message : err}`);
  }
}

check('syntax: main/renderer/preload/local-dict/word-list-parse', () => {
  for (const rel of [
    'src/main.js',
    'src/i18n.js',
    'src/translations.js',
    'src/renderer.js',
    'src/preload.js',
    'src/local-dict.js',
    'src/word-list-parse.js',
  ]) {
    const code = fs.readFileSync(path.join(root, rel), 'utf8');
    // eslint-disable-next-line no-new-func
    new Function(code);
  }
});

check('html critical ids present', () => {
  const html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
  const need = [
    'settingsNav',
    'settingsSearchInput',
    'wordFilterInput',
    'wordSortSelect',
    'applyWordSortBtn',
    'importModeSelect',
    'mergeSourceSelect',
    'legendTextInput',
    'localDictEmpty',
    'cancelImportBtn',
    'undoBtn',
    'newSheetMenuBtn',
    'importMenuBtn',
    'exportBlankWordsToggle',
    'retryFailedImportBtn',
    'sheetStatsMeta',
    'presetExamBtn',
    'presetDailyBtn',
    'listTitleInput',
    'printTitleInput',
    'exportChunkSizeInput',
    'exportChunkColsSelect',
    'collectHardBtn',
    'defaultExportDirInput',
    'exportAskPathToggle',
    'clearAllBtn',
    'appStatus',
    'statusBar',
    'lookupStatus',
    'duplicateStatus',
    'saveStatus',
    'copySheetBtn',
    'mergeSheetBtn',
    'exportShuffleToggle',
    'exportPdfBtn',
    'pdfOptionsBtn',
    'pdfOptionsPanel',
    'pdfPresetsBtn',
    'pdfPresetsPanel',
    'presetSpellingBtn',
    'presetDefaultBtn',
    'dailyPresetFields',
    'exportBlankPracticePagesInput',
    'settingsBlankPracticePagesInput',
    'welcomeDialog',
    'welcomeSampleBtn',
  ];
  for (const id of need) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
});

check('word-list-parse: lines and csv-ish', () => {
  const { extractWordsFromText } = require(path.join(root, 'src/word-list-parse.js'));
  const r1 = extractWordsFromText('alpha\nbeta\ngamma');
  assert.ok(Array.isArray(r1) && r1.length === 3, 'three words');
  assert.deepStrictEqual(
    extractWordsFromText('word,note\nabandon,v\naesthetic,adj'),
    ['abandon', 'aesthetic']
  );
  assert.deepStrictEqual(
    extractWordsFromText('\uFEFFnote,word,meaning\r\n"line one\nline two",lucid,清晰\r\n,word,单词'),
    ['lucid', 'word']
  );
  assert.deepStrictEqual(extractWordsFromText('word\tnote\n\tignore\nlucid\tadj'), ['lucid']);
  assert.deepStrictEqual(extractWordsFromText('lucid,gentle\nset up,GENTLE'), ['lucid', 'gentle', 'set up', 'GENTLE']);
});

check('package scripts exist', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(pkg.scripts && pkg.scripts.start);
  assert.ok(pkg.scripts.dist || pkg.scripts['dist:portable']);
});

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log('\nall smoke checks passed');
