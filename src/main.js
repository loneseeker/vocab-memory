const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { randomUUID } = require('node:crypto');
const { pathToFileURL } = require('url');
const { normalizeLocale, setLocale, t, msg } = require('./i18n');
const { lookupLocal, clearLocalDictCache } = require('./local-dict');
const { extractWordsFromText, extractTextFromDocxBuffer } = require('./word-list-parse');

const PKG = (() => {
  try {
    return require('../package.json');
  } catch {
    return { version: '0.0.0', author: 'PZH' };
  }
})();
const APP_VERSION = PKG.version || '0.0.0';

/** 从 package.json repository 解析公开页 URL；OWNER 占位时视为尚未配置 */
function getRepoWebUrl() {
  const raw =
    typeof PKG.repository === 'string'
      ? PKG.repository
      : PKG.repository && PKG.repository.url
        ? PKG.repository.url
        : '';
  const url = String(raw)
    .replace(/^git\+/, '')
    .replace(/\.git$/i, '')
    .trim();
  if (!url || /github\.com\/OWNER\//i.test(url)) return '';
  return url;
}

function getReleasesUrl() {
  const repo = getRepoWebUrl();
  return repo ? `${repo}/releases` : '';
}

const helpText = () => [
  t('单词记忆纸 — 把查词结果排成可打印的记忆纸（1/3/5 天勾选）。'),
  '',
  t('基本流程：新建记忆纸 → 查询单词并勾选释义 → 预览排版 → 导出 PDF。'),
  t('首次启动时先选择界面语言，再进入欢迎引导。之后可在「设置 → 显示 → 界面语言」中切换。空记忆纸上也可「一键导入示例词」。'),
  '',
  t('词典：默认在线「自动」（有道 + Free Dictionary），可只选其一或添加自定义 URL；也可改本地 ECDICT（.db/.csv）/ JSON。'),
  t('CSV：导入只需单词列（可有表头 word）；音标与释义按当前词典设置自动查询。导出仍为 word,phoneticUs,phoneticUk,meaning。'),
  t('导出选项：乱序、答案页、主稿单词留白，也可附加指定数量的空白单词页。'),
  t('导出预设：期末突击、每日背诵、拼写版。每份词数大于 0 时按份导出，可另外设置每份列数。'),
  t('难词：预览点「难」标记；在难记纸上点「收集难词」追加未收录的难词（保留原标记）。'),
  t('撤销：侧栏「撤销」或 Ctrl+Z（清空 / 删词 / 删纸 / 导入 / 合并 / 固定排序后可用；输入框内仍是文字编辑撤销）。'),
  '',
  t('数据默认保存在程序旁 data/words.json（便携）；安装到 Program Files 时写入用户目录。'),
].join('\n');

/** 开发态：项目根目录。打包后：便携目录可写则旁路存放，安装到 Program Files 则用 userData */
function APP_ROOT() {
  if (!app.isPackaged) return path.resolve(__dirname, '..');
  const exeDir = path.dirname(process.execPath);
  return canWriteDir(exeDir) ? exeDir : app.getPath('userData');
}
const DATA_DIR = () => path.join(APP_ROOT(), 'data');
const DATA_FILE = () => path.join(DATA_DIR(), 'words.json');
const FONTS_DIR = () => path.join(DATA_DIR(), 'fonts');
const LEGACY_DATA_FILE = () => path.join(app.getPath('userData'), 'words.json');
const FONT_EXTS = new Set(['.ttf', '.otf', '.woff', '.woff2']);

function ensureFontsDir() {
  const dir = FONTS_DIR();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function fontFormatFromExt(ext) {
  const e = String(ext || '').toLowerCase();
  if (e === '.woff2') return 'woff2';
  if (e === '.woff') return 'woff';
  if (e === '.otf') return 'opentype';
  return 'truetype';
}

function sanitizeFontFamilyName(name) {
  const cleaned = String(name || '')
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || 'Custom Font';
}

function resolveFontFile(fileName) {
  const safe = path.basename(String(fileName || ''));
  if (!safe || safe !== String(fileName || '') || safe.includes('..')) return null;
  const full = path.join(ensureFontsDir(), safe);
  if (!fs.existsSync(full)) return null;
  return full;
}

function canWriteDir(dir) {
  const probe = path.join(dir, `.write-probe-${process.pid}`);
  try {
    fs.writeFileSync(probe, '');
    fs.unlinkSync(probe);
    return true;
  } catch {
    return false;
  }
}

function bundledSeedFile() {
  if (!app.isPackaged) return null;
  const candidate = path.join(process.resourcesPath, 'data', 'words.json');
  return fs.existsSync(candidate) ? candidate : null;
}

function defaultSettings() {
  return {
    needZh: true,
    needEn: false,
    useUs: true,
    useUk: false,
    markAccent: true,
    phoneticLeft: true,
    defaultMeaningCount: 1,
    paperSize: 'A4',
    columnCount: 2,
    customPaperWidthMm: 210,
    customPaperHeightMm: 297,
    wordFontSizePt: 9.5,
    titleFontSizePt: 14,
    legendFontSizePt: 8,
    legendText: '□ 第1天 / □ 第3天 / □ 第5天',
    checkBoxSizeMm: 3,
    checkBoxGapMm: 1.2,
    lastExportDir: '',
    sheetSort: 'manual',
    wordSort: 'manual',
    importMode: 'append',
    pageMarginXMm: 8,
    pageMarginYMm: 10,
    dictSource: 'online',
    onlineProvider: 'auto',
    customOnlineApis: [],
    localDictPath: '',
    localDictFallbackOnline: false,
    titleFontFamily: 'simsun',
    wordFontFamily: 'times',
    meaningFontFamily: 'sheet',
    customFonts: [],
    exportShuffle: false,
    exportAnswerPage: false,
    exportBlankWords: false,
    exportBlankPracticePages: 0,
    exportChunkSize: 0,
    exportChunkColumns: 2,
    importSelectMeanings: false,
    exportCsvWord: true,
    exportCsvPhoneticUk: true,
    exportCsvPhoneticUs: true,
    exportCsvMeaning: true,
    exportCsvConfirmDialog: false,
    exportAskPathEveryTime: true,
    showHomeQuickSettings: false,
    onboardingDone: false,
    interfaceLanguage: null,
  };
}

function sendMenuAction(action, payload) {
  const win = BrowserWindow.getFocusedWindow() || BrowserWindow.getAllWindows()[0];
  if (!win || win.isDestroyed()) return;
  win.webContents.send('menu-action', { action, ...(payload || {}) });
}

function showAboutDialog() {
  const repo = getRepoWebUrl();
  dialog.showMessageBox({
    type: 'info',
    title: t('关于单词记忆纸'),
    message: msg`单词记忆纸 ${APP_VERSION}`,
    detail: [
      t('把查词结果排成可打印的记忆纸，而不是数字闪卡。'),
      t('本地优先保存词表；在线词典仅在查询时按需请求。'),
      t('许可证：MIT'),
      msg`作者：${PKG.author || 'PZH'}`,
      repo ? msg`仓库：${repo}` : t('仓库：上传 GitHub 后请在 package.json 填写 repository'),
      '',
      t('第三方：有道词典公开接口、Free Dictionary API；本地可选 ECDICT（skywind3000）。'),
    ].join('\n'),
    buttons: [t('确定')],
  });
}

function showHelpDialog() {
  dialog.showMessageBox({
    type: 'info',
    title: t('使用说明'),
    message: t('使用说明'),
    detail: helpText(),
    buttons: [t('确定')],
  });
}

/** Electron printToPDF 的自定义尺寸以英寸为单位。 */
function resolvePdfPageSize(opts = {}) {
  const named = String(opts.paperSize || 'A4').trim();
  const known = new Set(['A3', 'A4', 'A5', 'Legal', 'Letter', 'Tabloid']);
  if (known.has(named)) return named;

  const wMm = Number(opts.pageWidthMm);
  const hMm = Number(opts.pageHeightMm);
  if (Number.isFinite(wMm) && Number.isFinite(hMm) && wMm > 0 && hMm > 0) {
    return {
      width: wMm / 25.4,
      height: hMm / 25.4,
    };
  }
  return 'A4';
}

function youdaoVoiceUrl(word, accent) {
  const w = String(word || '').trim();
  if (!w) return '';
  // type=1 英音，type=2 美音（有道公开接口惯例）
  const type = accent === 'uk' ? 1 : 2;
  return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(w)}&type=${type}`;
}

function emptyStore() {
  return { sheets: [], activeSheetId: null, settings: defaultSettings(), updatedAt: null };
}

function migrateStore(raw) {
  if (!raw || typeof raw !== 'object') throw new Error(t('词表格式无效'));

  // 新格式
  if (Array.isArray(raw.sheets)) {
    return {
      sheets: raw.sheets,
      activeSheetId: raw.activeSheetId || (raw.sheets[0] && raw.sheets[0].id) || null,
      pendingImports: Array.isArray(raw.pendingImports) ? raw.pendingImports : [],
      settings: { ...defaultSettings(), ...(raw.settings || {}) },
      updatedAt: raw.updatedAt || null,
    };
  }

  // 旧格式 { words, printMeaning }
  if (Array.isArray(raw.words)) {
    const id = `sheet_${Date.now().toString(36)}`;
    const sheet = {
      id,
      title: '单词记忆纸',
      printTitle: '单词记忆纸',
      kind: 'normal',
      printMeaning: raw.printMeaning !== false,
      words: raw.words,
      createdAt: raw.updatedAt || new Date().toISOString(),
      updatedAt: raw.updatedAt || new Date().toISOString(),
    };
    return {
      sheets: [sheet],
      activeSheetId: id,
      settings: defaultSettings(),
      updatedAt: sheet.updatedAt,
    };
  }

  throw new Error(t('词表格式无效'));
}

function ensureDataFile() {
  const file = DATA_FILE();
  const dir = DATA_DIR();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(file)) {
    const legacy = LEGACY_DATA_FILE();
    const seed = bundledSeedFile();
    if (app.isPackaged && fs.existsSync(legacy) && path.resolve(legacy) !== path.resolve(file)) {
      fs.copyFileSync(legacy, file);
    } else if (seed) {
      fs.copyFileSync(seed, file);
    } else {
      fs.writeFileSync(file, JSON.stringify(emptyStore(), null, 2), 'utf8');
    }
  }
  return file;
}

function readStore() {
  const file = DATA_FILE();
  try {
    ensureDataFile();
    const raw = fs.readFileSync(file, 'utf8');
    return { ok: true, store: migrateStore(JSON.parse(raw)), path: file };
  } catch (err) {
    let backupPath = null;
    try {
      backupPath = `${file}.corrupt-${Date.now()}.bak`;
      fs.copyFileSync(file, backupPath);
    } catch {
      backupPath = null;
    }
    return {
      ok: false,
      error: String(err && err.message ? err.message : err),
      path: file,
      backupPath,
      store: emptyStore(),
    };
  }
}

function writeStore(store) {
  const file = ensureDataFile();
  const payload = {
    sheets: Array.isArray(store.sheets) ? store.sheets : [],
    activeSheetId: store.activeSheetId || null,
    pendingImports: Array.isArray(store.pendingImports) ? store.pendingImports : [],
    settings: { ...defaultSettings(), ...(store.settings || {}) },
    updatedAt: new Date().toISOString(),
  };
  writeAtomicJson(file, payload);
  return payload;
}

function writeAtomicJson(file, payload) {
  const temporaryFile = path.join(path.dirname(file), `words-${randomUUID()}.tmp`);
  try {
    fs.writeFileSync(temporaryFile, JSON.stringify(payload, null, 2), { encoding: 'utf8', flush: true });
    fs.renameSync(temporaryFile, file);
  } finally {
    fs.rmSync(temporaryFile, { force: true });
  }
}

const BACKUP_FORMAT = 'vocab-memory-backup';
const MAX_BACKUP_BYTES = 128 * 1024 * 1024;
const backupFilters = () => [{ name: t('单词记忆纸备份'), extensions: ['json'] }];

function describeBackup(store) {
  return {
    sheets: store.sheets.length,
    words: store.sheets.reduce((count, sheet) => count + sheet.words.length, 0),
  };
}

function buildBackup(store) {
  const fonts = {};
  let fontBytes = 0;
  for (const { fileName } of store.settings.customFonts || []) {
    const file = resolveFontFile(fileName);
    if (!file || !FONT_EXTS.has(path.extname(file).toLowerCase())) {
      throw new Error(msg`找不到已导入的字体：${fileName}`);
    }
    fontBytes += fs.statSync(file).size;
    if (fontBytes * 4 / 3 >= MAX_BACKUP_BYTES) throw new Error(t('自定义字体超过备份大小上限'));
    fonts[fileName] = fs.readFileSync(file).toString('base64');
  }
  const backup = { format: BACKUP_FORMAT, version: 1, createdAt: new Date().toISOString(), store, fonts };
  if (Buffer.byteLength(JSON.stringify(backup)) > MAX_BACKUP_BYTES) throw new Error(t('备份超过 128 MB'));
  return backup;
}

function readBackup(file) {
  if (fs.statSync(file).size > MAX_BACKUP_BYTES) throw new Error(t('备份超过 128 MB'));
  const data = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
  if (data?.format !== BACKUP_FORMAT || data.version !== 1 || !Array.isArray(data.store?.sheets)) {
    throw new Error(t('请选择本应用生成的整库备份文件'));
  }
  const { store } = data;
  const validList = (entries, validate) =>
    Array.isArray(entries) && entries.every((entry) =>
      entry && typeof entry.id === 'string' && entry.id && validate(entry)) &&
    new Set(entries.map((entry) => entry.id)).size === entries.length;
  if (!validList(store.sheets, (sheet) =>
    Array.isArray(sheet.words) && sheet.words.every((word) => word && typeof word.word === 'string')) ||
    !store.settings || typeof store.settings !== 'object' || Array.isArray(store.settings)) {
    throw new Error(t('备份中的记忆纸或设置格式有误'));
  }
  const metadata = store.settings.customFonts ?? [];
  if (!validList(metadata, (item) => typeof item.fileName === 'string' &&
    FONT_EXTS.has(path.extname(item.fileName).toLowerCase()))) {
    throw new Error(t('备份中的字体信息有误'));
  }
  const fonts = metadata.map((item) => {
    const encoded = Object.hasOwn(data.fonts || {}, item.fileName) && data.fonts[item.fileName];
    const bytes = typeof encoded === 'string' ? Buffer.from(encoded, 'base64') : Buffer.alloc(0);
    if (!bytes.length || bytes.toString('base64') !== encoded) throw new Error(msg`备份缺少有效的字体：${item.fileName}`);
    return { item, bytes };
  });
  return { store, fonts };
}

function restoreBackup(backup) {
  const current = readStore();
  let recoveryPath = current.backupPath;
  if (current.ok) {
    const directory = path.join(DATA_DIR(), 'backups');
    fs.mkdirSync(directory, { recursive: true });
    recoveryPath = path.join(directory, msg`恢复前-${formatStamp()}-${randomUUID().slice(0, 8)}.vocab-backup.json`);
    writeAtomicJson(recoveryPath, buildBackup(current.store));
  }
  if (!recoveryPath) throw new Error(t('无法备份当前数据，恢复已停止'));

  const created = [];
  try {
    const customFonts = backup.fonts.map(({ item, bytes }) => {
      const fileName = `restored-${randomUUID()}${path.extname(item.fileName).toLowerCase()}`;
      const dest = path.join(ensureFontsDir(), fileName);
      created.push(dest);
      fs.writeFileSync(dest, bytes, { flag: 'wx' });
      return { ...item, fileName };
    });
    const store = migrateStore({
      ...backup.store,
      settings: { ...backup.store.settings, customFonts },
    });
    if (!store.sheets.some((sheet) => sheet.id === store.activeSheetId)) {
      store.activeSheetId = store.sheets[0]?.id || null;
    }
    const restored = writeStore(store);
    updateApplicationLanguage(restored.settings.interfaceLanguage);
    clearLocalDictCache();
    return { ok: true, store: restored, recoveryPath };
  } catch (err) {
    for (const file of created) fs.rmSync(file, { force: true });
    throw err;
  }
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  const win = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 980,
    minHeight: 640,
    title: t('单词记忆纸'),
    ...(fs.existsSync(iconPath) ? { icon: iconPath } : {}),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  let closing = false;
  win.on('close', (event) => {
    event.preventDefault();
    if (closing) return;
    closing = true;
    win.webContents.executeJavaScript('window.__flushStore ? window.__flushStore() : true')
      .catch(() => false)
      .then((saved) => {
        if (win.isDestroyed()) return;
        if (!saved) {
          const choice = dialog.showMessageBoxSync(win, {
            type: 'warning',
            message: t('未能保存最近的修改'),
            detail: t('关闭窗口会丢失这次未保存的修改。'),
            buttons: [t('返回应用'), t('关闭窗口')],
            defaultId: 0,
            cancelId: 0,
          });
          if (choice === 0) {
            closing = false;
            return;
          }
        }
        win.destroy();
      });
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  return win;
}

function buildAppMenu() {
  const template = [
    {
      label: t('文件'),
      submenu: [
        {
          label: t('新建记忆纸'),
          accelerator: 'CmdOrCtrl+N',
          click: () => sendMenuAction('new-sheet'),
        },
        {
          label: t('导入…'),
          accelerator: 'CmdOrCtrl+O',
          click: () => sendMenuAction('import-file'),
        },
        {
          label: t('导入剪贴板'),
          accelerator: 'CmdOrCtrl+Shift+V',
          click: () => sendMenuAction('import-clipboard'),
        },
        {
          label: t('保存'),
          accelerator: 'CmdOrCtrl+S',
          click: () => sendMenuAction('save'),
        },
        { type: 'separator' },
        {
          label: t('导出 PDF…'),
          accelerator: 'CmdOrCtrl+E',
          click: () => sendMenuAction('export-pdf'),
        },
        {
          label: t('导出 CSV…'),
          click: () => sendMenuAction('export-csv'),
        },
        { type: 'separator' },
        { role: 'quit', label: t('退出') },
      ],
    },
    {
      label: t('编辑'),
      submenu: [
        {
          label: t('撤销'),
          accelerator: 'CmdOrCtrl+Z',
          click: () => sendMenuAction('app-undo'),
        },
        { type: 'separator' },
        { role: 'cut', label: t('剪切') },
        { role: 'copy', label: t('复制') },
        { role: 'paste', label: t('粘贴') },
        { role: 'selectAll', label: t('全选') },
        { type: 'separator' },
        {
          label: t('查找单词'),
          accelerator: 'CmdOrCtrl+F',
          click: () => sendMenuAction('focus-lookup'),
        },
      ],
    },
    {
      label: t('查看'),
      submenu: [
        {
          label: t('刷新预览'),
          accelerator: 'F5',
          click: () => sendMenuAction('refresh-preview'),
        },
        { type: 'separator' },
        { role: 'reload', label: t('重新加载') },
        { role: 'toggleDevTools', label: t('开发者工具') },
        { type: 'separator' },
        { role: 'resetZoom', label: t('实际大小') },
        { role: 'zoomIn', label: t('放大') },
        { role: 'zoomOut', label: t('缩小') },
        { type: 'separator' },
        { role: 'togglefullscreen', label: t('全屏') },
      ],
    },
    {
      label: t('窗口'),
      submenu: [
        { role: 'minimize', label: t('最小化') },
        { role: 'zoom', label: t('缩放') },
        { type: 'separator' },
        { role: 'close', label: t('关闭窗口') },
      ],
    },
    {
      label: t('帮助'),
      submenu: [
        {
          label: t('使用说明'),
          click: () => showHelpDialog(),
        },
        {
          label: t('检查更新'),
          click: async () => {
            const releases = getReleasesUrl();
            const repo = getRepoWebUrl();
            if (releases) {
              const { response } = await dialog.showMessageBox({
                type: 'info',
                title: t('检查更新'),
                message: msg`当前版本 ${APP_VERSION}`,
                detail:
                  t('本应用暂无内置自动更新。请到 GitHub Releases 查看是否有新版本安装包。'),
                buttons: [t('打开 Releases'), t('打开仓库'), t('确定')],
                defaultId: 0,
                cancelId: 2,
              });
              if (response === 0) shell.openExternal(releases);
              else if (response === 1 && repo) shell.openExternal(repo);
              return;
            }
            const { response } = await dialog.showMessageBox({
              type: 'info',
              title: t('检查更新'),
              message: msg`当前版本 ${APP_VERSION}`,
              detail: [
                t('尚未配置可用的 GitHub Releases 地址。'),
                t('请确认 package.json 的 repository.url 指向你的仓库。'),
                '',
                t('本地词库资源可参考 ECDICT：https://github.com/skywind3000/ECDICT'),
              ].join('\n'),
              buttons: [t('打开 ECDICT'), t('确定')],
              defaultId: 1,
              cancelId: 1,
            });
            if (response === 0) {
              shell.openExternal('https://github.com/skywind3000/ECDICT');
            }
          },
        },
        {
          label: t('项目主页'),
          click: () => {
            const repo = getRepoWebUrl();
            if (repo) shell.openExternal(repo);
            else {
              dialog.showMessageBox({
                type: 'info',
                title: t('项目主页'),
                message: t('尚未配置仓库地址'),
                detail: t('请在 package.json 的 repository.url 中填写你的 GitHub 仓库地址。'),
                buttons: [t('确定')],
              });
            }
          },
        },
        {
          label: t('隐私与第三方服务'),
          click: () => {
            dialog.showMessageBox({
              type: 'info',
              title: t('隐私与第三方服务'),
              message: t('数据与网络说明'),
              detail: [
                t('词表与设置保存在本机（data/words.json），不会上传到本应用服务器（本应用无后端）。'),
                '',
                t('在线查词时，输入的单词会发送到第三方公开接口（设置里可选自动或指定）：'),
                t('· Free Dictionary API（dictionaryapi.dev）— 英英释义/音标'),
                t('· 有道词典公开接口（dict.youdao.com）— 汉义/音标/发音'),
                t('· 自定义接口 — 请求会发送到你配置的服务'),
                '',
                t('本地词库模式下，查词不访问网络（若开启「本地未命中回退在线」则例外）。'),
                t('发音试听在「有道 / 自动」模式下可能请求有道语音链接。'),
                '',
                t('请勿将含隐私的自定义词表提交到公开仓库。'),
              ].join('\n'),
              buttons: [t('确定')],
            });
          },
        },
        { type: 'separator' },
        {
          label: t('关于'),
          click: () => showAboutDialog(),
        },
      ],
    },
  ];

  return Menu.buildFromTemplate(template);
}

const isWindows = process.platform === 'win32';
if (isWindows && !app.requestSingleInstanceLock()) {
  app.quit();
} else {
  if (isWindows) {
    // Older versions may still be using the caches at the root of userData.
    const sessionDir = path.join(app.getPath('userData'), 'chromium-session');
    try {
      fs.mkdirSync(sessionDir, { recursive: true });
      app.setPath('sessionData', sessionDir);
    } catch (error) {
      console.warn('Unable to set the Chromium session directory:', error.message);
    }

    app.on('second-instance', () => {
      const [win] = BrowserWindow.getAllWindows();
      if (!win) return;
      if (win.isMinimized()) win.restore();
      win.focus();
    });
  }

  app.whenReady().then(() => {
    try {
      const stored = JSON.parse(fs.readFileSync(DATA_FILE(), 'utf8').replace(/^\uFEFF/, ''));
      updateApplicationLanguage(stored?.settings?.interfaceLanguage);
    } catch {
      updateApplicationLanguage('zh-CN');
    }
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('load-data', async () => readStore());

ipcMain.handle('backup-data', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  try {
    const chosen = await dialog.showSaveDialog(win || undefined, {
      title: t('备份全部数据'),
      defaultPath: msg`单词记忆纸-${formatStamp()}.vocab-backup.json`,
      filters: backupFilters(),
    });
    if (chosen.canceled || !chosen.filePath) return { canceled: true };
    if (path.resolve(chosen.filePath).toLowerCase() === path.resolve(DATA_FILE()).toLowerCase()) {
      throw new Error(t('请选择其他位置保存备份'));
    }
    const current = readStore();
    if (!current.ok) throw new Error(current.error);
    writeAtomicJson(chosen.filePath, buildBackup(current.store));
    return { ok: true, path: chosen.filePath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('restore-backup', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  try {
    const chosen = await dialog.showOpenDialog(win || undefined, {
      title: t('选择整库备份'),
      properties: ['openFile'],
      filters: backupFilters(),
    });
    if (chosen.canceled || !chosen.filePaths[0]) return { canceled: true };
    const backup = readBackup(chosen.filePaths[0]);
    const counts = describeBackup(backup.store);
    const choice = dialog.showMessageBoxSync(win || undefined, {
      type: 'warning',
      title: t('从备份恢复'),
      message: msg`恢复 ${counts.sheets} 张记忆纸、${counts.words} 条词？`,
      detail: msg`备份含 ${backup.fonts.length} 个自定义字体和应用设置。恢复会替换当前数据，并先保存一份恢复前的备份。`,
      buttons: [t('取消'), t('恢复')],
      defaultId: 0,
      cancelId: 0,
    });
    if (choice !== 1) return { canceled: true };
    return restoreBackup(backup);
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('open-data-folder', async () => {
  try {
    fs.mkdirSync(DATA_DIR(), { recursive: true });
    const error = await shell.openPath(DATA_DIR());
    return error ? { ok: false, error } : { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('reset-data', async () => {
  const payload = writeStore(emptyStore());
  updateApplicationLanguage(payload.settings.interfaceLanguage);
  return { ok: true, path: DATA_FILE(), store: payload, updatedAt: payload.updatedAt };
});

ipcMain.handle('save-data', async (_event, data) => {
  const payload = writeStore(data || emptyStore());
  updateApplicationLanguage(payload.settings.interfaceLanguage);
  return { ok: true, path: DATA_FILE(), updatedAt: payload.updatedAt };
});

let applicationLanguage;
function updateApplicationLanguage(value) {
  const next = normalizeLocale(value);
  if (next === applicationLanguage) return;
  applicationLanguage = next;
  setLocale(next);
  Menu.setApplicationMenu(buildAppMenu());
  for (const window of BrowserWindow.getAllWindows()) window.setTitle(t('单词记忆纸'));
}

function resolveExportDir(opts = {}) {
  const storeForPath = readStore();
  return String(
    opts.lastExportDir ||
      (((storeForPath.store || {}).settings || {}).lastExportDir) ||
      ''
  ).trim();
}

function resolveExportFilePath(win, opts, { title, defaultName, filters }) {
  const askEveryTime = opts.exportAskPathEveryTime !== false;
  const lastDir = resolveExportDir(opts);
  const defaultPath = lastDir ? path.join(lastDir, defaultName) : defaultName;

  if (!askEveryTime) {
    if (!lastDir) {
      return Promise.resolve({
        ok: false,
        error: t('未设置默认导出目录：请在设置 → 导出中指定，或开启「每次导出选择地址」'),
      });
    }
    try {
      if (!fs.existsSync(lastDir)) fs.mkdirSync(lastDir, { recursive: true });
    } catch (err) {
      return Promise.resolve({
        ok: false,
        error: msg`无法创建导出目录：${err && err.message ? err.message : err}`,
      });
    }
    return Promise.resolve({ ok: true, filePath: path.join(lastDir, defaultName), exclusive: true });
  }

  return dialog
    .showSaveDialog(win || undefined, {
      title,
      defaultPath,
      filters,
    })
    .then(({ canceled, filePath }) => {
      if (canceled || !filePath) return { ok: false, canceled: true };
      return { ok: true, filePath };
    });
}

function writeExportFile(target, contents) {
  if (!target.exclusive) {
    fs.writeFileSync(target.filePath, contents);
    return target.filePath;
  }
  const { dir, name, ext } = path.parse(target.filePath);
  for (let suffix = 1; ; suffix += 1) {
    const filePath = suffix === 1 ? target.filePath : path.join(dir, `${name}_${suffix}${ext}`);
    try {
      fs.writeFileSync(filePath, contents, { flag: 'wx' });
      return filePath;
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
    }
  }
}

ipcMain.handle('choose-export-dir', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const storeForPath = readStore();
  const current = String(
    (((storeForPath.store || {}).settings || {}).lastExportDir) || ''
  ).trim();
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: t('选择默认导出目录'),
    properties: ['openDirectory', 'createDirectory'],
    defaultPath: current || undefined,
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };
  return { ok: true, path: filePaths[0] };
});

ipcMain.handle('export-pdf', async (event, opts = {}) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return { ok: false, error: t('窗口不可用') };

  const kind = opts.kind === 'hard' || opts.kind === 'spell' ? opts.kind : 'normal';
  const fallback =
    kind === 'hard' ? t('难记单词记忆纸') : kind === 'spell' ? t('看义写词记忆纸') : t('单词记忆纸');
  const base = sanitizeFileBase(opts.fileBase) || fallback;
  const defaultPdfName = `${base}_${formatStamp()}.pdf`;
  const picked = await resolveExportFilePath(win, opts, {
    title: t('导出 PDF'),
    defaultName: defaultPdfName,
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  });
  if (!picked.ok) {
    if (picked.canceled) return { ok: false, canceled: true };
    return { ok: false, error: picked.error || t('无法确定导出路径') };
  }
  const prepareArgs = JSON.stringify({
    shuffle: Boolean(opts.shuffle),
    answerPage: Boolean(opts.answerPage),
    blankWords: Boolean(opts.blankWords),
    extraPracticePages: opts.extraPracticePages,
    chunkSize: Math.max(0, Number(opts.chunkSize) || 0),
    columnCount: opts.columnCount != null ? Number(opts.columnCount) : null,
    balancedColumns: Boolean(opts.balancedColumns),
  });
  try {
    await event.sender.executeJavaScript(
      `window.__prepareExport && window.__prepareExport(${prepareArgs})`
    );
    await new Promise((r) => setTimeout(r, 180));
    const pdf = await win.webContents.printToPDF({
      pageSize: resolvePdfPageSize(opts),
      printBackground: true,
      landscape: false,
      preferCSSPageSize: true,
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
    });
    return { ok: true, path: writeExportFile(picked, pdf) };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  } finally {
    if (!event.sender.isDestroyed()) {
      await event.sender.executeJavaScript('window.__finishExport && window.__finishExport()');
    }
  }
});

function normalizeCustomOnlineApis(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  const seen = new Set();
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const id = String(item.id || '').trim();
    const name = String(item.name || '').trim() || t('自定义接口');
    const urlTemplate = String(item.urlTemplate || item.url || '').trim();
    if (!id || !urlTemplate || seen.has(id)) continue;
    if (!/\{word\}/i.test(urlTemplate)) continue;
    seen.add(id);
    out.push({ id, name, urlTemplate });
  }
  return out;
}

function normalizeOnlineProvider(value, customApis = []) {
  const raw = String(value || 'auto').trim();
  const v = raw.toLowerCase();
  if (v === 'youdao') return 'youdao';
  if (v === 'free-dictionary' || v === 'freedictionary') return 'free-dictionary';
  if (raw.startsWith('custom:')) {
    const id = raw.slice('custom:'.length).trim();
    if (id && normalizeCustomOnlineApis(customApis).some((a) => a.id === id)) {
      return `custom:${id}`;
    }
  }
  return 'auto';
}

function asStringList(value) {
  if (Array.isArray(value)) return value.map((x) => String(x || '').trim()).filter(Boolean);
  if (value == null) return [];
  const s = String(value).trim();
  return s ? [s] : [];
}

function mergeVocabMemoryLookupPayload(data, needEn, needZh, result) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  let hit = false;
  if (data.phoneticUs) {
    result.phoneticUs = wrapPhone(data.phoneticUs) || result.phoneticUs;
    hit = true;
  }
  if (data.phoneticUk) {
    result.phoneticUk = wrapPhone(data.phoneticUk) || result.phoneticUk;
    hit = true;
  }
  if (data.phonetic && !result.phoneticUs && !result.phoneticUk) {
    const p = wrapPhone(data.phonetic);
    result.phoneticUs = p;
    result.phoneticUk = p;
    hit = true;
  }
  if (data.audioUs) {
    result.audioUs = String(data.audioUs);
    hit = true;
  }
  if (data.audioUk) {
    result.audioUk = String(data.audioUk);
    hit = true;
  }
  if (needZh) {
    const zh = asStringList(data.meaningsZh).concat(asStringList(data.meaningZh));
    if (data.meaning && !zh.length) zh.push(...splitZhGlosses(String(data.meaning)));
    if (zh.length) {
      result.meaningsZh = uniqueStrings(zh).slice(0, 12);
      hit = true;
    }
  }
  if (needEn) {
    const en = asStringList(data.meaningsEn).concat(asStringList(data.meaningEn));
    if (en.length) {
      result.meaningsEn = uniqueStrings(en).slice(0, 8);
      hit = true;
    }
  }
  return hit;
}

function mergeFreeDictionaryPayload(enData, needEn, result) {
  const entry = Array.isArray(enData) ? enData[0] : enData;
  if (!entry || typeof entry !== 'object') return false;
  let hit = false;
  const pair = pickAccentPhonetics(entry);
  if (pair.us) {
    result.phoneticUs = pair.us;
    hit = true;
  }
  if (pair.uk) {
    result.phoneticUk = pair.uk;
    hit = true;
  }
  if (pair.audioUs) {
    result.audioUs = pair.audioUs;
    hit = true;
  }
  if (pair.audioUk) {
    result.audioUk = pair.audioUk;
    hit = true;
  }
  if (needEn) {
    const defs = [];
    for (const m of entry.meanings || []) {
      const pos = m.partOfSpeech || '';
      for (const d of (m.definitions || []).slice(0, 2)) {
        if (d.definition) defs.push(pos ? `${pos}. ${d.definition}` : d.definition);
      }
    }
    if (defs.length) {
      result.meaningsEn = defs.slice(0, 4);
      hit = true;
    }
  }
  return hit;
}

async function lookupCustomOnline(word, needEn, needZh, api, result) {
  const template = String((api && api.urlTemplate) || '').trim();
  if (!template || !/\{word\}/i.test(template)) return;
  const url = template.replace(/\{word\}/gi, encodeURIComponent(word));
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return;

  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data) || (data && Array.isArray(data.meanings))) {
      mergeFreeDictionaryPayload(data, needEn, result);
      return;
    }
    mergeVocabMemoryLookupPayload(data, needEn, needZh, result);
  } catch {
    // ignore
  }
}

async function lookupFreeDictionary(word, needEn, result) {
  try {
    const enRes = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    );
    if (!enRes.ok) return;
    const enData = await enRes.json();
    mergeFreeDictionaryPayload(enData, needEn, result);
  } catch {
    // ignore
  }
}

async function lookupYoudao(word, needEn, needZh, result) {
  try {
    const zhRes = await fetch(`https://dict.youdao.com/jsonapi?q=${encodeURIComponent(word)}`);
    if (!zhRes.ok) return;
    const zhData = await zhRes.json();
    const ec = zhData.ec && zhData.ec.word && zhData.ec.word[0];
    if (ec) {
      if (ec.usphone) result.phoneticUs = wrapPhone(ec.usphone);
      if (ec.ukphone) result.phoneticUk = wrapPhone(ec.ukphone);
      if (ec.usspeech) {
        result.audioUs = `https://dict.youdao.com/dictvoice?audio=${ec.usspeech}`;
      }
      if (ec.ukspeech) {
        result.audioUk = `https://dict.youdao.com/dictvoice?audio=${ec.ukspeech}`;
      }
      if (needZh) {
        const zh = [];
        for (const tr of ec.trs || []) {
          if (tr.tr && tr.tr[0] && tr.tr[0].l && tr.tr[0].l.i) {
            const parts = tr.tr[0].l.i;
            const text = Array.isArray(parts) ? parts.join('') : String(parts);
            if (text) zh.push(...splitZhGlosses(text));
          }
        }
        result.meaningsZh = uniqueStrings(zh).slice(0, 12);
      }
    }

    if (needEn && result.meaningsEn.length === 0) {
      const ee = zhData.ee && zhData.ee.word && zhData.ee.word.trs;
      if (Array.isArray(ee)) {
        for (const item of ee.slice(0, 3)) {
          if (item.pos && item.tr) result.meaningsEn.push(`${item.pos} ${item.tr}`);
          else if (item.tr) result.meaningsEn.push(item.tr);
        }
      }
    }
  } catch {
    // ignore
  }
}

async function lookupOnline(word, needEn, needZh, provider = 'auto', customApis = []) {
  const apis = normalizeCustomOnlineApis(customApis);
  const onlineProvider = normalizeOnlineProvider(provider, apis);
  const result = {
    ok: true,
    word,
    phoneticUs: '',
    phoneticUk: '',
    audioUs: '',
    audioUk: '',
    meaningsEn: [],
    meaningsZh: [],
    source: 'online',
    onlineProvider,
  };

  if (onlineProvider.startsWith('custom:')) {
    const id = onlineProvider.slice('custom:'.length);
    const api = apis.find((a) => a.id === id);
    if (api) await lookupCustomOnline(word, needEn, needZh, api, result);
    return result;
  }

  const useFree = onlineProvider === 'auto' || onlineProvider === 'free-dictionary';
  const useYoudao = onlineProvider === 'auto' || onlineProvider === 'youdao';

  if (useFree) await lookupFreeDictionary(word, needEn, result);
  if (useYoudao) await lookupYoudao(word, needEn, needZh, result);

  // 发音：有道专线或自动模式可回落到有道 TTS；仅 Free Dictionary 时只用其自带音频
  if (useYoudao) {
    if (!result.audioUs) result.audioUs = youdaoVoiceUrl(word, 'us');
    if (!result.audioUk) result.audioUk = youdaoVoiceUrl(word, 'uk');
  }
  return result;
}

function hasLookupContent(result) {
  return Boolean(
    result &&
      (result.phoneticUs ||
        result.phoneticUk ||
        (result.meaningsEn && result.meaningsEn.length) ||
        (result.meaningsZh && result.meaningsZh.length))
  );
}

ipcMain.handle('lookup-word', async (_event, payload) => {
  const word = String((payload && payload.word) || payload || '')
    .trim()
    .toLowerCase();
  const needEn = payload && typeof payload === 'object' ? Boolean(payload.needEn) : true;
  const needZh = payload && typeof payload === 'object' ? Boolean(payload.needZh) : true;
  const store = readStore();
  const saved = { ...defaultSettings(), ...((store.store && store.store.settings) || {}) };
  const fromPayload = payload && typeof payload === 'object';
  const dictSource =
    (fromPayload && payload.dictSource != null ? payload.dictSource : saved.dictSource) === 'local'
      ? 'local'
      : 'online';
  const customOnlineApis = normalizeCustomOnlineApis(
    fromPayload && payload.customOnlineApis != null
      ? payload.customOnlineApis
      : saved.customOnlineApis
  );
  const onlineProvider = normalizeOnlineProvider(
    fromPayload && payload.onlineProvider != null ? payload.onlineProvider : saved.onlineProvider,
    customOnlineApis
  );
  const localPath = String(
    (fromPayload && payload.localDictPath != null ? payload.localDictPath : saved.localDictPath) ||
      ''
  ).trim();
  const fallbackOnline =
    fromPayload && payload.localDictFallbackOnline != null
      ? Boolean(payload.localDictFallbackOnline)
      : saved.localDictFallbackOnline === true;

  if (!word) return { ok: false, error: t('请输入单词') };

  let result = null;
  let localError = null;

  if (dictSource === 'local') {
    try {
      const local = await lookupLocal(localPath, word);
      if (local) {
        result = {
          ok: true,
          word: local.word || word,
          phoneticUs: local.phoneticUs || '',
          phoneticUk: local.phoneticUk || '',
          audioUs: youdaoVoiceUrl(word, 'us'),
          audioUk: youdaoVoiceUrl(word, 'uk'),
          meaningsEn: needEn ? local.meaningsEn || [] : [],
          meaningsZh: needZh ? local.meaningsZh || [] : [],
          source: 'local',
        };
      }
    } catch (err) {
      localError = String(err && err.message ? err.message : err);
    }

    if (!hasLookupContent(result) && fallbackOnline) {
      result = await lookupOnline(word, needEn, needZh, onlineProvider, customOnlineApis);
      if (hasLookupContent(result)) result.source = 'online-fallback';
    }
  } else {
    result = await lookupOnline(word, needEn, needZh, onlineProvider, customOnlineApis);
  }

  if (!hasLookupContent(result)) {
    return {
      ok: false,
      error: localError || t('未查到该词，可手动填写音标与释义'),
    };
  }

  return result;
});

ipcMain.handle('choose-local-dict', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: t('选择本地词库'),
    properties: ['openFile'],
    filters: [
      { name: t('词典文件'), extensions: ['db', 'sqlite', 'sqlite3', 'csv', 'json'] },
      { name: t('所有文件'), extensions: ['*'] },
    ],
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };
  clearLocalDictCache();
  return { ok: true, path: filePaths[0] };
});

ipcMain.handle('import-custom-font', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: t('导入自定义字体'),
    properties: ['openFile'],
    filters: [
      { name: t('字体文件'), extensions: ['ttf', 'otf', 'woff', 'woff2'] },
      { name: t('所有文件'), extensions: ['*'] },
    ],
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };

  const src = filePaths[0];
  const ext = path.extname(src).toLowerCase();
  if (!FONT_EXTS.has(ext)) {
    return { ok: false, error: t('仅支持 .ttf / .otf / .woff / .woff2') };
  }

  try {
    const id = `cf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const fileName = `${id}${ext}`;
    const dest = path.join(ensureFontsDir(), fileName);
    fs.copyFileSync(src, dest);
    const family = sanitizeFontFamilyName(path.basename(src));
    return {
      ok: true,
      font: {
        id,
        family,
        fileName,
        format: fontFormatFromExt(ext),
        url: pathToFileURL(dest).href,
      },
    };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
});

ipcMain.handle('resolve-custom-fonts', async (_event, fonts) => {
  const list = Array.isArray(fonts) ? fonts : [];
  const resolved = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const id = String(item.id || '').trim();
    const fileName = String(item.fileName || '').trim();
    const family = sanitizeFontFamilyName(item.family || fileName);
    if (!id || !fileName) continue;
    const full = resolveFontFile(fileName);
    if (!full) continue;
    const ext = path.extname(full).toLowerCase();
    resolved.push({
      id,
      family,
      fileName: path.basename(full),
      format: item.format || fontFormatFromExt(ext),
      url: pathToFileURL(full).href,
    });
  }
  return { ok: true, fonts: resolved };
});

ipcMain.handle('remove-custom-font', async (_event, payload = {}) => {
  const fileName = String((payload && payload.fileName) || '').trim();
  const full = resolveFontFile(fileName);
  if (!full) return { ok: true, missing: true };
  try {
    fs.unlinkSync(full);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
});

ipcMain.handle('export-csv', async (event, payload = {}) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const rows = Array.isArray(payload.rows) ? payload.rows : [];
  const columns = Array.isArray(payload.columns) && payload.columns.length
    ? payload.columns.filter((c) =>
        ['word', 'phoneticUk', 'phoneticUs', 'meaning'].includes(String(c))
      )
    : ['word', 'phoneticUk', 'phoneticUs', 'meaning'];
  if (!columns.length) return { ok: false, error: t('请至少选择一列导出') };

  const base = sanitizeFileBase(payload.fileBase) || t('单词记忆纸');
  const defaultCsvName = `${base}_${formatStamp()}.csv`;
  const picked = await resolveExportFilePath(win, payload, {
    title: t('导出 CSV'),
    defaultName: defaultCsvName,
    filters: [{ name: 'CSV', extensions: ['csv'] }],
  });
  if (!picked.ok) {
    if (picked.canceled) return { ok: false, canceled: true };
    return { ok: false, error: picked.error || t('无法确定导出路径') };
  }
  const escapeCell = (v) => {
    const s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [columns.join(',')];
  for (const row of rows) {
    lines.push(columns.map((key) => escapeCell(row[key])).join(','));
  }
  return { ok: true, path: writeExportFile(picked, `\uFEFF${lines.join('\n')}\n`) };
});

async function readImportFileAsText(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.docx') {
    const JSZip = require('jszip');
    const buf = fs.readFileSync(filePath);
    return extractTextFromDocxBuffer(buf, JSZip);
  }
  if (ext === '.doc') {
    throw new Error(t('暂不支持旧版 .doc，请另存为 .docx、.txt 或 .csv'));
  }
  return fs.readFileSync(filePath, 'utf8');
}

ipcMain.handle('import-words-file', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: t('导入单词'),
    properties: ['openFile'],
    filters: [
      { name: t('单词列表'), extensions: ['txt', 'csv', 'tsv', 'docx'] },
      { name: t('Word 文档'), extensions: ['docx'] },
      { name: t('文本 / CSV'), extensions: ['txt', 'csv', 'tsv'] },
      { name: t('所有文件'), extensions: ['*'] },
    ],
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };

  try {
    const text = await readImportFileAsText(filePaths[0]);
    const words = extractWordsFromText(text);
    if (!words.length) return { ok: false, error: t('未识别到单词（支持多列文本 / CSV / Word）') };
    return {
      ok: true,
      path: filePaths[0],
      rows: words.map((word) => ({ word })),
      suggestedTitle: path.basename(filePaths[0], path.extname(filePaths[0])),
    };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
});

ipcMain.handle('parse-words-text', async (_event, text) => {
  try {
    const words = extractWordsFromText(text);
    if (!words.length) return { ok: false, error: t('剪贴板中未识别到单词') };
    return {
      ok: true,
      rows: words.map((word) => ({ word })),
      suggestedTitle: t('剪贴板导入'),
    };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  }
});


ipcMain.handle('open-path', async (_event, targetPath) => {
  const p = String(targetPath || '').trim();
  if (!p) return { ok: false, error: t('路径为空') };
  try {
    const err = await shell.openPath(p);
    if (err) return { ok: false, error: err };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
});

ipcMain.handle('open-external', async (_event, url) => {
  const u = String(url || '').trim();
  if (!/^https?:\/\//i.test(u)) return { ok: false, error: t('仅支持 http(s) 链接') };
  try {
    await shell.openExternal(u);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
});

ipcMain.handle('get-app-info', async () => ({
  ok: true,
  version: APP_VERSION,
  dataPath: DATA_FILE(),
}));

function wrapPhone(raw) {
  const t = String(raw || '').replace(/^\/|\/$/g, '').trim();
  return t ? `/${t}/` : '';
}

function pickAccentPhonetics(entry) {
  const phonetics = entry.phonetics || [];
  let us = '';
  let uk = '';
  let audioUs = '';
  let audioUk = '';
  for (const p of phonetics) {
    if (!p) continue;
    const a = String(p.audio || '');
    const aLow = a.toLowerCase();
    const text = p.text ? (p.text.startsWith('/') ? p.text : `/${p.text}/`) : '';
    if (aLow.includes('-us') || aLow.includes('_us') || aLow.includes('/us/')) {
      if (!us && text) us = text;
      if (!audioUs && a) audioUs = a;
    }
    if (aLow.includes('-uk') || aLow.includes('_uk') || aLow.includes('/uk/')) {
      if (!uk && text) uk = text;
      if (!audioUk && a) audioUk = a;
    }
  }
  if (!us && !uk && entry.phonetic) {
    const t = String(entry.phonetic);
    us = t.startsWith('/') ? t : `/${t}/`;
  }
  if (!audioUs || !audioUk) {
    for (const p of phonetics) {
      if (!p || !p.audio) continue;
      if (!audioUs) audioUs = p.audio;
      else if (!audioUk && p.audio !== audioUs) audioUk = p.audio;
    }
  }
  return { us, uk, audioUs, audioUk };
}

function splitZhGlosses(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];
  const posMatch = raw.match(/^([a-z]+\.)\s*/i);
  const pos = posMatch ? posMatch[1] + ' ' : '';
  const body = posMatch ? raw.slice(posMatch[0].length) : raw;
  const parts = body
    .split(/[\uFF1B;]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length <= 1) return [raw];
  return parts.map((p) => `${pos}${p}`.trim());
}

function uniqueStrings(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = String(item).trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

function formatStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}

function sanitizeFileBase(name) {
  const cleaned = String(name || '')
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ')
    .replace(/[. ]+$/g, '');
  return cleaned.slice(0, 80);
}
