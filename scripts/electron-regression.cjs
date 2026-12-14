'use strict';

const { app, BrowserWindow, dialog, ipcMain, Menu } = require('electron');
const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { promisify } = require('node:util');

const project = path.resolve(__dirname, '..');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'vocab-memory-qa-'));
const profile = path.join(root, 'profile');
const data = path.join(root, 'data');
const storePath = path.join(data, 'words.json');
const backupPath = path.join(root, 'full.vocab-backup.json');
const badBackup = path.join(root, 'invalid.json');
const entry = (word) => ({ id: `id-${word}`, word, meaning: '词义' });
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

fs.cpSync(path.join(project, 'src'), path.join(root, 'src'), { recursive: true });
fs.copyFileSync(path.join(project, 'package.json'), path.join(root, 'package.json'));
process.env.NODE_PATH = [path.join(project, 'node_modules'), process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
require('node:module').Module._initPaths();
fs.mkdirSync(path.join(data, 'fonts'), { recursive: true });
fs.writeFileSync(path.join(data, 'fonts', 'fixture.woff2'), 'sample font bytes for backup check');
fs.writeFileSync(badBackup, '{}');
fs.writeFileSync(storePath, JSON.stringify({
  sheets: [
    { id: 'primary', title: 'QA Sheet', printTitle: 'QA Sheet', kind: 'normal', words: ['alpha', 'beta', 'gamma'].map(entry) },
    { id: 'other', title: 'Other Sheet', printTitle: 'Other Sheet', kind: 'normal', words: [entry('outside')] },
  ],
  activeSheetId: 'primary',
  settings: {
    onboardingDone: false,
    printPreset: null,
    exportAskPathEveryTime: false,
    lastExportDir: root,
    customFonts: [{ id: 'fixture', fileName: 'fixture.woff2', family: 'Fixture' }],
  },
}));
if (process.platform === 'win32') {
  fs.mkdirSync(profile);
  fs.writeFileSync(path.join(profile, 'Cache'), 'blocked legacy cache');
}
app.setPath('userData', profile);
require(path.join(root, 'src', 'main.js'));

let finishLookup;
let missoneAttempts = 0;
ipcMain.removeHandler('lookup-word');
ipcMain.handle('lookup-word', (_event, { word }) => {
  if (word === 'canceltest') {
    return new Promise((resolve) => { finishLookup = () => resolve({ ok: true, word, meaningsZh: ['查词结果'] }); });
  }
  if ((word === 'missone' && ++missoneAttempts === 1) || word === 'misstwo') {
    return { ok: false, error: '没有找到' };
  }
  return { ok: true, word, meaningsZh: ['查词结果'] };
});
let chosenBackup = backupPath;
let confirmation = 1;
let restoreMessage = '';
dialog.showSaveDialog = async () => ({ canceled: false, filePath: backupPath });
dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [chosenBackup] });
dialog.showMessageBoxSync = (_win, spec) => {
  restoreMessage = spec.message;
  return confirmation;
};

const timeout = setTimeout(() => {
  console.error('Electron regression timed out');
  app.exit(1);
}, 55000);

app.whenReady().then(async () => {
  const win = BrowserWindow.getAllWindows()[0];
  if (win.webContents.isLoading()) {
    await new Promise((resolve) => win.webContents.once('did-finish-load', resolve));
  }
  const js = (source) => win.webContents.executeJavaScript(source);
  const selector = (value) => `document.querySelector(${JSON.stringify(value)})`;
  const click = (value) => js(`${selector(value)}.click()`);
  const text = (value) => js(`${selector(value)}.textContent`);
  const set = (value, contents, event = 'change') => js(`(() => {
    const el = ${selector(value)};
    el.value = ${JSON.stringify(contents)};
    el.dispatchEvent(new Event(${JSON.stringify(event)}, { bubbles: true }));
  })()`);
  const pages = () => js(`Array.from(document.querySelectorAll('#sheet .sheet-page'), page =>
    Array.from(page.querySelectorAll('.entry-word'), entry => entry.textContent.trim()))`);
  const until = async (predicate, label) => {
    for (let i = 0; i < 80; i++) {
      if (await predicate()) return;
      await pause(50);
    }
    throw new Error(`等待超时：${label}`);
  };
  const flush = () => js('window.__flushStore()');

  if (process.platform === 'win32') {
    assert.equal(app.getPath('sessionData'), path.join(profile, 'chromium-session'));
    assert.equal(fs.readFileSync(path.join(profile, 'Cache'), 'utf8'), 'blocked legacy cache');
    const launcher = path.join(root, 'launch-again.cjs');
    fs.writeFileSync(launcher, `
      require('electron').app.setPath('userData', ${JSON.stringify(profile)});
      require('./src/main.js');
    `);
    win.minimize();
    await until(() => win.isMinimized(), 'minimize before duplicate launch');
    const { stderr } = await promisify(execFile)(process.execPath, [launcher], {
      timeout: 10000,
      windowsHide: true,
    });
    assert.doesNotMatch(stderr, /Unable to (move the cache|create cache)|Gpu Cache Creation failed/i);
    await until(() => !win.isMinimized(), 'restore window on duplicate launch');
  }

  await until(() => js('document.querySelector("#startupLanguageDialog").open'), 'first-launch language dialog');
  assert.equal(await js('document.querySelector("#welcomeDialog").open'), false);
  assert.match(await text('#startupLanguageHint'), /设置 → 显示 → 界面语言/);
  assert.match(await text('#startupLanguageHint'), /Settings → Display → Interface language/);
  await click('#startupLanguageDialog button[value="en"]');
  await until(() => js('document.documentElement.lang === "en" && document.querySelector("#welcomeDialog").open'), 'English welcome');
  assert.equal((await text('#welcomeDialog h2')).trim(), 'Welcome to Vocab Memory');
  assert.equal(Menu.getApplicationMenu().items[0].label, 'File');
  assert.equal(JSON.parse(fs.readFileSync(storePath, 'utf8')).settings.interfaceLanguage, 'en');

  await Promise.all([
    new Promise((resolve) => win.webContents.once('did-finish-load', resolve)),
    win.webContents.reload(),
  ]);
  await until(() => js('document.documentElement.lang === "en" && document.querySelector("#welcomeDialog").open'), 'remember chosen language on reload');
  assert.equal(await js('document.querySelector("#startupLanguageDialog").open'), false);
  await click('#welcomeStartBtn');
  await until(async () => (await pages()).flat().length === 3, '初始词表');
  assert.equal((await text('#exportPdfBtn')).trim(), 'Export PDF');
  assert.equal(await js(`${selector('#printTitleInput')}.value`), 'QA Sheet');
  await click('#lookupBtn');
  assert.equal((await text('#lookupStatus')).trim(), 'Enter a word');
  await click('#exportPdfBtn');
  await until(async () => (await text('#appStatus')).includes('Exported successfully'), 'export PDF in English');
  await click('#openSettingsBtn');
  await Promise.all([
    new Promise((resolve) => win.webContents.once('did-finish-load', resolve)),
    set('#interfaceLanguageSelect', 'zh-CN'),
  ]);
  await until(() => js('document.documentElement.lang === "zh-CN" && document.querySelectorAll("#sheet .entry").length === 3'), 'switch to Chinese');
  assert.equal(Menu.getApplicationMenu().items[0].label, '文件');
  assert.deepEqual((await pages()).flat(), ['alpha', 'beta', 'gamma']);
  await set('#wordInput', 'ALPHA');
  await click('#lookupBtn');
  await until(async () => (await text('#duplicateStatus')).includes('已有 1 条'), '重复提醒');
  await click('#addWordBtn');
  assert.equal((await pages()).flat().length, 4);

  await js('Object.defineProperty(navigator.clipboard, "readText", { configurable: true, value: async () => "canceltest" })');
  await click('#importClipboardBtn');
  await until(() => finishLookup, '延迟查词开始');
  await click('.sheet-item[data-id="other"]');
  assert.equal(await js(`${selector('#printTitleInput')}.value`), 'QA Sheet');
  await click('#cancelImportBtn');
  finishLookup();
  await until(async () => (await text('#appStatus')).includes('已取消'), '取消导入完成');
  assert.equal((await pages()).flat().length, 4);

  await js('Object.defineProperty(navigator.clipboard, "readText", { configurable: true, value: async () => "delta\\nmissone\\nmisstwo" })');
  await click('#importClipboardBtn');
  await until(() => js(`${selector('#importReviewDialog')}.open`), '失败词处理窗口');
  assert.equal((await pages()).flat().length, 5);
  assert.equal(await js('document.querySelectorAll("#importReviewList li").length'), 2);
  await click('#importReviewList li:last-child [data-action="skip"]');
  await click('#importReviewList [data-action="retry"]');
  await until(async () => (await text('#importReviewList [role="status"]')).includes('已填入'), '重试成功');
  await set('#importReviewList textarea', '手动释义', 'input');
  await js('document.querySelector("#importReviewDialog").close()');
  await flush();
  await new Promise((resolve) => {
    win.webContents.once('did-finish-load', resolve);
    win.webContents.reload();
  });
  await until(async () => (await text('#retryFailedImportBtn')).includes('(1)'), '待处理词持久化');
  assert.equal(await js(`${selector('#welcomeDialog')}.open`), false);
  await click('#retryFailedImportBtn');
  assert.equal(await js(`${selector('#importReviewList textarea')}.value`), '手动释义');
  await click('#saveImportReviewBtn');
  assert.equal((await pages()).flat().length, 6);
  await click('#undoBtn');
  assert.equal((await pages()).flat().length, 5);

  let capturedPages;
  const printToPDF = win.webContents.printToPDF.bind(win.webContents);
  win.webContents.printToPDF = async (options) => {
    capturedPages = await pages();
    return printToPDF(options);
  };
  await click('#pdfPresetsBtn');
  await click('#presetDailyBtn');
  await set('#exportChunkSizeInput', '2');
  const daily = await pages();
  assert.deepEqual(daily.map((page) => page.length), [2, 2, 1]);
  await click('#exportPdfBtn');
  await until(async () => (await text('#appStatus')) === '导出成功', '每日背诵 PDF');
  assert.deepEqual(capturedPages, daily);
  const pdf = fs.readdirSync(root).find((name) => name.endsWith('.pdf'));
  assert.match(fs.readFileSync(path.join(root, pdf)).toString('latin1'), /^%PDF-/);
  await click('#pdfPresetsBtn');
  await click('#presetDefaultBtn');
  assert.equal((await pages()).length, 1);
  assert.equal((await pages()).flat().length, 5);

  assert.ok(await js(`${selector('#clearAllBtn')}.checkVisibility()`));
  assert.equal(await js(`${selector('#toggleQuickSettingsBtn')}.checkVisibility()`), false);
  assert.equal((await text('#clearAllBtn')).trim(), '清空词条');
  await click('#openSettingsBtn');
  await click('#showHomeQuickSettingsToggle');
  assert.ok(await js(`${selector('#toggleQuickSettingsBtn')}.checkVisibility()`));
  assert.ok(await js(`${selector('#clearAllBtn')}.getBoundingClientRect().left
    >= ${selector('#toggleQuickSettingsBtn')}.getBoundingClientRect().right`));
  await click('#showHomeQuickSettingsToggle');
  await click('[data-settings-tab="data"]');
  await click('#backupDataBtn');
  await until(async () => (await text('#dataSettingsStatus')).includes('已备份'), '保存备份');
  const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
  assert.equal(backup.store.sheets[0].words.length, 5);
  assert.equal(Buffer.from(backup.fonts['fixture.woff2'], 'base64').toString(), 'sample font bytes for backup check');
  await click('#clearAllBtn');
  await flush();
  assert.equal(JSON.parse(fs.readFileSync(storePath, 'utf8')).sheets[0].words.length, 0);

  chosenBackup = badBackup;
  await click('#restoreBackupBtn');
  await until(async () => (await text('#dataSettingsStatus')).includes('整库备份文件'), '拒绝无效备份');
  assert.equal((await pages()).flat().length, 0);
  chosenBackup = backupPath;
  confirmation = 0;
  await click('#restoreBackupBtn');
  await until(() => js(`!${selector('#restoreBackupBtn')}.disabled`), '取消恢复');
  assert.match(restoreMessage, /2 张记忆纸、6 条词/);
  assert.equal((await pages()).flat().length, 0);
  confirmation = 1;
  await click('#restoreBackupBtn');
  await until(async () => (await text('#dataSettingsStatus')).includes('已恢复'), '确认恢复');
  assert.equal((await pages()).flat().length, 5);
  await flush();
  const restored = JSON.parse(fs.readFileSync(storePath, 'utf8'));
  assert.equal(fs.readFileSync(path.join(data, 'fonts', restored.settings.customFonts[0].fileName), 'utf8'), 'sample font bytes for backup check');
  const recovery = fs.readdirSync(path.join(data, 'backups'))[0];
  const safetyCopy = JSON.parse(fs.readFileSync(path.join(data, 'backups', recovery), 'utf8'));
  assert.equal(safetyCopy.store.sheets[0].words.length, 0);
  console.log('Electron regression passed: first-launch language, duplicates, import cancellation/review, preview/PDF, presets and backup/restore');
  clearTimeout(timeout);
  app.exit(0);
}).catch((error) => {
  console.error(error);
  app.exit(1);
});

app.on('quit', () => {
  const relative = path.relative(fs.realpathSync(os.tmpdir()), fs.realpathSync(root));
  if (!/^vocab-memory-qa-[^\\/]+$/.test(relative)) return;
  try {
    fs.rmSync(root, { recursive: true, force: true });
  } catch {
    // Electron may still hold a Chromium profile file on Windows.
  }
});
