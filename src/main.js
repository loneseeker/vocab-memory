const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');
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

const HELP_TEXT = [
  '单词记忆纸 — 把查词结果排成可打印的记忆纸（1/3/5 天勾选）。',
  '',
  '基本流程：新建记忆纸 → 查询单词并勾选释义 → 预览排版 → 导出 PDF。',
  '',
  '词典：默认使用在线接口（有道 / Free Dictionary）。可在「设置」改为本地 ECDICT（.db/.csv）或 JSON。',
  'CSV：导入只需单词列（可有表头 word）；音标与释义按当前词典设置自动查询。导出仍为 word,phoneticUs,phoneticUk,meaning。',
  '导出：可勾选「乱序」与「答案页」（练习页后附带完整释义）。',
  '',
  '数据默认保存在程序旁 data/words.json（便携）；安装到 Program Files 时写入用户目录。',
].join('\n');

/** 开发态：项目根目录。打包后：便携目录可写则旁路存放，安装到 Program Files 则用 userData */
function APP_ROOT() {
  if (!app.isPackaged) return path.resolve(__dirname, '..');
  const exeDir = path.dirname(process.execPath);
  return canWriteDir(exeDir) ? exeDir : app.getPath('userData');
}
const DATA_DIR = () => path.join(APP_ROOT(), 'data');
const DATA_FILE = () => path.join(DATA_DIR(), 'words.json');
const LEGACY_DATA_FILE = () => path.join(app.getPath('userData'), 'words.json');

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
    pageMarginXMm: 8,
    pageMarginYMm: 10,
    dictSource: 'online',
    localDictPath: '',
    localDictFallbackOnline: true,
    exportShuffle: false,
    exportAnswerPage: false,
    importSelectMeanings: false,
    exportCsvWord: true,
    exportCsvPhoneticUk: true,
    exportCsvPhoneticUs: true,
    exportCsvMeaning: true,
    exportCsvConfirmDialog: false,
    showHomeQuickSettings: true,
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
    title: '关于单词记忆纸',
    message: `单词记忆纸 ${APP_VERSION}`,
    detail: [
      '把查词结果排成可打印的记忆纸，而不是数字闪卡。',
      '本地优先保存词表；在线词典仅在查询时按需请求。',
      '许可证：MIT',
      `作者：${PKG.author || 'PZH'}`,
      repo ? `仓库：${repo}` : '仓库：上传 GitHub 后请在 package.json 填写 repository',
      '',
      '第三方：有道词典公开接口、Free Dictionary API；本地可选 ECDICT（skywind3000）。',
    ].join('\n'),
    buttons: ['确定'],
  });
}

function showHelpDialog() {
  dialog.showMessageBox({
    type: 'info',
    title: '使用说明',
    message: '使用说明',
    detail: HELP_TEXT,
    buttons: ['确定'],
  });
}

/** Electron printToPDF 可用命名尺寸；其余用微米自定义 */
function resolvePdfPageSize(opts = {}) {
  const named = String(opts.paperSize || 'A4').trim();
  const known = new Set(['A3', 'A4', 'A5', 'Legal', 'Letter', 'Tabloid']);
  if (known.has(named)) return named;

  const wMm = Number(opts.pageWidthMm);
  const hMm = Number(opts.pageHeightMm);
  if (Number.isFinite(wMm) && Number.isFinite(hMm) && wMm > 0 && hMm > 0) {
    return {
      width: Math.round(wMm * 1000),
      height: Math.round(hMm * 1000),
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
  if (!raw || typeof raw !== 'object') return emptyStore();

  // 新格式
  if (Array.isArray(raw.sheets)) {
    return {
      sheets: raw.sheets,
      activeSheetId: raw.activeSheetId || (raw.sheets[0] && raw.sheets[0].id) || null,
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

  return emptyStore();
}

function ensureDataFile() {
  const file = DATA_FILE();
  const dir = DATA_DIR();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(file)) {
    const legacy = LEGACY_DATA_FILE();
    const seed = bundledSeedFile();
    try {
      if (seed) {
        fs.copyFileSync(seed, file);
      } else if (fs.existsSync(legacy) && path.resolve(legacy) !== path.resolve(file)) {
        fs.copyFileSync(legacy, file);
      } else {
        fs.writeFileSync(file, JSON.stringify(emptyStore(), null, 2), 'utf8');
      }
    } catch {
      fs.writeFileSync(file, JSON.stringify(emptyStore(), null, 2), 'utf8');
    }
  }
  return file;
}

function readStore() {
  const file = ensureDataFile();
  try {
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
    settings: { ...defaultSettings(), ...(store.settings || {}) },
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(file, JSON.stringify(payload, null, 2), 'utf8');
  return payload;
}

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  const win = new BrowserWindow({
    width: 1320,
    height: 880,
    minWidth: 980,
    minHeight: 640,
    title: '单词记忆纸',
    ...(fs.existsSync(iconPath) ? { icon: iconPath } : {}),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, 'index.html'));
  return win;
}

function buildAppMenu() {
  const template = [
    {
      label: '文件',
      submenu: [
        {
          label: '新建记忆纸',
          accelerator: 'CmdOrCtrl+N',
          click: () => sendMenuAction('new-sheet'),
        },
        {
          label: '导入…',
          accelerator: 'CmdOrCtrl+O',
          click: () => sendMenuAction('import-file'),
        },
        {
          label: '导入剪贴板',
          accelerator: 'CmdOrCtrl+Shift+V',
          click: () => sendMenuAction('import-clipboard'),
        },
        {
          label: '保存',
          accelerator: 'CmdOrCtrl+S',
          click: () => sendMenuAction('save'),
        },
        { type: 'separator' },
        {
          label: '导出 PDF…',
          accelerator: 'CmdOrCtrl+E',
          click: () => sendMenuAction('export-pdf'),
        },
        {
          label: '导出 CSV…',
          click: () => sendMenuAction('export-csv'),
        },
        { type: 'separator' },
        { role: 'quit', label: '退出' },
      ],
    },
    {
      label: '编辑',
      submenu: [
        { role: 'undo', label: '撤销' },
        { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' },
        { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' },
        { role: 'selectAll', label: '全选' },
        { type: 'separator' },
        {
          label: '查找单词',
          accelerator: 'CmdOrCtrl+F',
          click: () => sendMenuAction('focus-lookup'),
        },
      ],
    },
    {
      label: '查看',
      submenu: [
        {
          label: '刷新预览',
          accelerator: 'F5',
          click: () => sendMenuAction('refresh-preview'),
        },
        { type: 'separator' },
        { role: 'reload', label: '重新加载' },
        { role: 'toggleDevTools', label: '开发者工具' },
        { type: 'separator' },
        { role: 'resetZoom', label: '实际大小' },
        { role: 'zoomIn', label: '放大' },
        { role: 'zoomOut', label: '缩小' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全屏' },
      ],
    },
    {
      label: '窗口',
      submenu: [
        { role: 'minimize', label: '最小化' },
        { role: 'zoom', label: '缩放' },
        { type: 'separator' },
        { role: 'close', label: '关闭窗口' },
      ],
    },
    {
      label: '帮助',
      submenu: [
        {
          label: '使用说明',
          click: () => showHelpDialog(),
        },
        {
          label: '检查更新',
          click: async () => {
            const releases = getReleasesUrl();
            const repo = getRepoWebUrl();
            if (releases) {
              const { response } = await dialog.showMessageBox({
                type: 'info',
                title: '检查更新',
                message: `当前版本 ${APP_VERSION}`,
                detail:
                  '本应用暂无内置自动更新。请到 GitHub Releases 查看是否有新版本安装包。',
                buttons: ['打开 Releases', '打开仓库', '确定'],
                defaultId: 0,
                cancelId: 2,
              });
              if (response === 0) shell.openExternal(releases);
              else if (response === 1 && repo) shell.openExternal(repo);
              return;
            }
            const { response } = await dialog.showMessageBox({
              type: 'info',
              title: '检查更新',
              message: `当前版本 ${APP_VERSION}`,
              detail: [
                '尚未配置 GitHub 仓库地址，因此无法打开 Releases。',
                '上传仓库后，请把 package.json 里的 repository.url 改成真实地址（替换 OWNER）。',
                '',
                '本地词库资源可参考 ECDICT：https://github.com/skywind3000/ECDICT',
              ].join('\n'),
              buttons: ['打开 ECDICT', '确定'],
              defaultId: 1,
              cancelId: 1,
            });
            if (response === 0) {
              shell.openExternal('https://github.com/skywind3000/ECDICT');
            }
          },
        },
        {
          label: '项目主页',
          click: () => {
            const repo = getRepoWebUrl();
            if (repo) shell.openExternal(repo);
            else {
              dialog.showMessageBox({
                type: 'info',
                title: '项目主页',
                message: '尚未配置仓库地址',
                detail: '请在 package.json 的 repository.url 中填写你的 GitHub 仓库（替换 OWNER）。',
                buttons: ['确定'],
              });
            }
          },
        },
        {
          label: '隐私与第三方服务',
          click: () => {
            dialog.showMessageBox({
              type: 'info',
              title: '隐私与第三方服务',
              message: '数据与网络说明',
              detail: [
                '词表与设置保存在本机（data/words.json），不会上传到本应用服务器（本应用无后端）。',
                '',
                '在线查词时，输入的单词会发送到第三方公开接口：',
                '· Free Dictionary API（dictionaryapi.dev）— 英英释义/音标',
                '· 有道词典公开接口（dict.youdao.com）— 汉义/音标/发音',
                '',
                '本地词库模式下，查词不访问网络（若开启「本地未命中回退在线」则例外）。',
                '发音试听可能仍请求有道语音链接。',
                '',
                '请勿将含隐私的自定义词表提交到公开仓库。',
              ].join('\n'),
              buttons: ['确定'],
            });
          },
        },
        { type: 'separator' },
        {
          label: '关于',
          click: () => showAboutDialog(),
        },
      ],
    },
  ];

  return Menu.buildFromTemplate(template);
}

app.whenReady().then(() => {
  ensureDataFile();
  Menu.setApplicationMenu(buildAppMenu());
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('load-data', async () => readStore());

ipcMain.handle('reset-data', async () => {
  const payload = writeStore(emptyStore());
  return { ok: true, path: DATA_FILE(), store: payload, updatedAt: payload.updatedAt };
});

ipcMain.handle('save-data', async (_event, data) => {
  const payload = writeStore(data || emptyStore());
  return { ok: true, path: DATA_FILE(), updatedAt: payload.updatedAt };
});

ipcMain.handle('export-pdf', async (event, opts = {}) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return { ok: false, error: '窗口不可用' };

  const kind = opts.kind === 'hard' || opts.kind === 'spell' ? opts.kind : 'normal';
  const fallback =
    kind === 'hard' ? '难记单词记忆纸' : kind === 'spell' ? '看义写词记忆纸' : '单词记忆纸';
  const base = sanitizeFileBase(opts.fileBase) || fallback;

  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: '导出 PDF',
    defaultPath: `${base}_${formatStamp()}.pdf`,
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  });

  if (canceled || !filePath) return { ok: false, canceled: true };

  const prepareArgs = JSON.stringify({
    shuffle: Boolean(opts.shuffle),
    answerPage: Boolean(opts.answerPage),
  });
  await event.sender.executeJavaScript(
    `window.__prepareExport && window.__prepareExport(${prepareArgs})`
  );
  await new Promise((r) => setTimeout(r, 180));

  try {
    const pdf = await win.webContents.printToPDF({
      pageSize: resolvePdfPageSize(opts),
      printBackground: true,
      landscape: false,
      preferCSSPageSize: true,
      margins: {
        marginType: 'none',
      },
    });
    fs.writeFileSync(filePath, pdf);
    return { ok: true, path: filePath };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
  } finally {
    await event.sender.executeJavaScript('window.__finishExport && window.__finishExport()');
  }
});

async function lookupOnline(word, needEn, needZh) {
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
  };

  if (needEn) {
    try {
      const enRes = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
      );
      if (enRes.ok) {
        const enData = await enRes.json();
        const entry = Array.isArray(enData) ? enData[0] : null;
        if (entry) {
          const pair = pickAccentPhonetics(entry);
          result.phoneticUs = pair.us || result.phoneticUs;
          result.phoneticUk = pair.uk || result.phoneticUk;
          result.audioUs = pair.audioUs || result.audioUs;
          result.audioUk = pair.audioUk || result.audioUk;
          const defs = [];
          for (const m of entry.meanings || []) {
            const pos = m.partOfSpeech || '';
            for (const d of (m.definitions || []).slice(0, 2)) {
              if (d.definition) defs.push(pos ? `${pos}. ${d.definition}` : d.definition);
            }
          }
          result.meaningsEn = defs.slice(0, 4);
        }
      }
    } catch {
      // ignore
    }
  }

  try {
    const zhRes = await fetch(`https://dict.youdao.com/jsonapi?q=${encodeURIComponent(word)}`);
    if (zhRes.ok) {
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
    }
  } catch {
    // ignore
  }

  if (!result.audioUs) result.audioUs = youdaoVoiceUrl(word, 'us');
  if (!result.audioUk) result.audioUk = youdaoVoiceUrl(word, 'uk');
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
  const localPath = String(
    (fromPayload && payload.localDictPath != null ? payload.localDictPath : saved.localDictPath) ||
      ''
  ).trim();
  const fallbackOnline =
    fromPayload && payload.localDictFallbackOnline != null
      ? Boolean(payload.localDictFallbackOnline)
      : saved.localDictFallbackOnline !== false;

  if (!word) return { ok: false, error: '请输入单词' };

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
      result = await lookupOnline(word, needEn, needZh);
      if (hasLookupContent(result)) result.source = 'online-fallback';
    }
  } else {
    result = await lookupOnline(word, needEn, needZh);
  }

  if (!hasLookupContent(result)) {
    return {
      ok: false,
      error: localError || '未查到该词，可手动填写音标与释义',
    };
  }

  return result;
});

ipcMain.handle('choose-local-dict', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: '选择本地词库',
    properties: ['openFile'],
    filters: [
      { name: '词典文件', extensions: ['db', 'sqlite', 'sqlite3', 'csv', 'json'] },
      { name: '所有文件', extensions: ['*'] },
    ],
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };
  clearLocalDictCache();
  return { ok: true, path: filePaths[0] };
});

ipcMain.handle('export-csv', async (event, payload = {}) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const rows = Array.isArray(payload.rows) ? payload.rows : [];
  const columns = Array.isArray(payload.columns) && payload.columns.length
    ? payload.columns.filter((c) =>
        ['word', 'phoneticUk', 'phoneticUs', 'meaning'].includes(String(c))
      )
    : ['word', 'phoneticUk', 'phoneticUs', 'meaning'];
  if (!columns.length) return { ok: false, error: '请至少选择一列导出' };

  const base = sanitizeFileBase(payload.fileBase) || '单词记忆纸';
  const { canceled, filePath } = await dialog.showSaveDialog(win || undefined, {
    title: '导出 CSV',
    defaultPath: `${base}_${formatStamp()}.csv`,
    filters: [{ name: 'CSV', extensions: ['csv'] }],
  });
  if (canceled || !filePath) return { ok: false, canceled: true };

  const escapeCell = (v) => {
    const s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [columns.join(',')];
  for (const row of rows) {
    lines.push(columns.map((key) => escapeCell(row[key])).join(','));
  }
  fs.writeFileSync(filePath, `\uFEFF${lines.join('\n')}\n`, 'utf8');
  return { ok: true, path: filePath };
});

async function readImportFileAsText(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.docx') {
    const JSZip = require('jszip');
    const buf = fs.readFileSync(filePath);
    return extractTextFromDocxBuffer(buf, JSZip);
  }
  if (ext === '.doc') {
    throw new Error('暂不支持旧版 .doc，请另存为 .docx、.txt 或 .csv');
  }
  return fs.readFileSync(filePath, 'utf8');
}

ipcMain.handle('import-words-file', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win || undefined, {
    title: '导入单词',
    properties: ['openFile'],
    filters: [
      { name: '单词列表', extensions: ['txt', 'csv', 'tsv', 'docx'] },
      { name: 'Word 文档', extensions: ['docx'] },
      { name: '文本 / CSV', extensions: ['txt', 'csv', 'tsv'] },
      { name: '所有文件', extensions: ['*'] },
    ],
  });
  if (canceled || !filePaths || !filePaths[0]) return { ok: false, canceled: true };

  try {
    const text = await readImportFileAsText(filePaths[0]);
    const words = extractWordsFromText(text);
    if (!words.length) return { ok: false, error: '未识别到单词（支持多列文本 / CSV / Word）' };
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
    if (!words.length) return { ok: false, error: '剪贴板中未识别到单词' };
    return {
      ok: true,
      rows: words.map((word) => ({ word })),
      suggestedTitle: '剪贴板导入',
    };
  } catch (err) {
    return { ok: false, error: String(err && err.message ? err.message : err) };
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
