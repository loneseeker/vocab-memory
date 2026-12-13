(() => {
  const els = {
    sheetDropdown: document.getElementById('sheetDropdown'),
    sheetDropdownBtn: document.getElementById('sheetDropdownBtn'),
    sheetDropdownLabel: document.getElementById('sheetDropdownLabel'),
    sheetExportedBadge: document.getElementById('sheetExportedBadge'),
    sheetDropdownMenu: document.getElementById('sheetDropdownMenu'),
    sheetList: document.getElementById('sheetList'),
    newNormalBtn: document.getElementById('newNormalBtn'),
    newHardBtn: document.getElementById('newHardBtn'),
    newSpellBtn: document.getElementById('newSpellBtn'),
    listTitleInput: document.getElementById('listTitleInput'),
    printTitleInput: document.getElementById('printTitleInput'),
    printMeaningToggleWrap: document.getElementById('printMeaningToggleWrap'),
    printMeaningToggleLabel: document.getElementById('printMeaningToggleLabel'),
    wordInput: document.getElementById('wordInput'),
    lookupBtn: document.getElementById('lookupBtn'),
    needZhToggle: document.getElementById('needZhToggle'),
    needEnToggle: document.getElementById('needEnToggle'),
    lookupStatus: document.getElementById('lookupStatus'),
    candidateBox: document.getElementById('candidateBox'),
    editWord: document.getElementById('editWord'),
    phoneticUsField: document.getElementById('phoneticUsField'),
    phoneticUkField: document.getElementById('phoneticUkField'),
    editPhoneticUs: document.getElementById('editPhoneticUs'),
    editPhoneticUk: document.getElementById('editPhoneticUk'),
    enField: document.getElementById('enField'),
    zhField: document.getElementById('zhField'),
    enChoices: document.getElementById('enChoices'),
    zhChoices: document.getElementById('zhChoices'),
    clearZhChoicesBtn: document.getElementById('clearZhChoicesBtn'),
    editMeaning: document.getElementById('editMeaning'),
    addWordBtn: document.getElementById('addWordBtn'),
    cancelCandidateBtn: document.getElementById('cancelCandidateBtn'),
    printMeaningToggle: document.getElementById('printMeaningToggle'),
    settingsPrintMeaningToggle: document.getElementById('settingsPrintMeaningToggle'),
    showHomeQuickSettingsToggle: document.getElementById('showHomeQuickSettingsToggle'),
    toggleQuickSettingsBtn: document.getElementById('toggleQuickSettingsBtn'),
    quickSettingsBody: document.getElementById('quickSettingsBody'),
    quickSettingsCaret: document.getElementById('quickSettingsCaret'),
    useUsToggle: document.getElementById('useUsToggle'),
    useUkToggle: document.getElementById('useUkToggle'),
    markAccentToggle: document.getElementById('markAccentToggle'),
    phoneticLeftToggle: document.getElementById('phoneticLeftToggle'),
    quickUseUsToggle: document.getElementById('quickUseUsToggle'),
    quickUseUkToggle: document.getElementById('quickUseUkToggle'),
    quickMarkAccentToggle: document.getElementById('quickMarkAccentToggle'),
    quickPhoneticLeftToggle: document.getElementById('quickPhoneticLeftToggle'),
    defaultMeaningCountInput: document.getElementById('defaultMeaningCountInput'),
    paperSizeSelect: document.getElementById('paperSizeSelect'),
    customPaperFields: document.getElementById('customPaperFields'),
    customPaperWidthInput: document.getElementById('customPaperWidthInput'),
    customPaperHeightInput: document.getElementById('customPaperHeightInput'),
    columnCountSelect: document.getElementById('columnCountSelect'),
    wordFontSizeInput: document.getElementById('wordFontSizeInput'),
    pageMarginXInput: document.getElementById('pageMarginXInput'),
    pageMarginYInput: document.getElementById('pageMarginYInput'),
    dictSourceSelect: document.getElementById('dictSourceSelect'),
    localDictFields: document.getElementById('localDictFields'),
    localDictPathInput: document.getElementById('localDictPathInput'),
    chooseLocalDictBtn: document.getElementById('chooseLocalDictBtn'),
    localDictFallbackToggle: document.getElementById('localDictFallbackToggle'),
    exportShuffleToggle: document.getElementById('exportShuffleToggle'),
    exportAnswerPageToggle: document.getElementById('exportAnswerPageToggle'),
    importSelectMeaningsToggle: document.getElementById('importSelectMeaningsToggle'),
    exportCsvWordToggle: document.getElementById('exportCsvWordToggle'),
    exportCsvPhoneticUkToggle: document.getElementById('exportCsvPhoneticUkToggle'),
    exportCsvPhoneticUsToggle: document.getElementById('exportCsvPhoneticUsToggle'),
    exportCsvMeaningToggle: document.getElementById('exportCsvMeaningToggle'),
    exportCsvConfirmDialogToggle: document.getElementById('exportCsvConfirmDialogToggle'),
    csvExportDialog: document.getElementById('csvExportDialog'),
    csvDlgWord: document.getElementById('csvDlgWord'),
    csvDlgPhoneticUk: document.getElementById('csvDlgPhoneticUk'),
    csvDlgPhoneticUs: document.getElementById('csvDlgPhoneticUs'),
    csvDlgMeaning: document.getElementById('csvDlgMeaning'),
    playUsBtn: document.getElementById('playUsBtn'),
    playUkBtn: document.getElementById('playUkBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    settingsDialog: document.getElementById('settingsDialog'),
    exportPdfBtn: document.getElementById('exportPdfBtn'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    importFileBtn: document.getElementById('importFileBtn'),
    importClipboardBtn: document.getElementById('importClipboardBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    exportStatus: document.getElementById('exportStatus'),
    saveStatus: document.getElementById('saveStatus'),
    pageNav: document.getElementById('pageNav'),
    pageNavLabel: document.getElementById('pageNavLabel'),
    pagePrevBtn: document.getElementById('pagePrevBtn'),
    pageNextBtn: document.getElementById('pageNextBtn'),
    lookupFailBanner: document.getElementById('lookupFailBanner'),
    sheet: document.getElementById('sheet'),
  };

  /** @type {{id:string,title:string,printTitle:string,kind:'normal'|'hard'|'spell',printMeaning:boolean,pdfExported:boolean,words:any[],createdAt:string,updatedAt:string}[]} */
  let sheets = [];
  let activeSheetId = null;
  const PAPER_SIZES = {
    A4: { id: 'A4', label: 'A4', widthMm: 210, heightMm: 297, electron: 'A4' },
    A5: { id: 'A5', label: 'A5', widthMm: 148, heightMm: 210, electron: 'A5' },
    B5: { id: 'B5', label: 'B5', widthMm: 176, heightMm: 250, electron: 'B5' },
    Letter: {
      id: 'Letter',
      label: 'Letter',
      widthMm: 215.9,
      heightMm: 279.4,
      electron: 'Letter',
    },
  };

  let settings = {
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
  let saveTimer = null;
  let meaningManual = false;
  let editingWordId = null;
  let csvImporting = false;
  /** @type {null | ((action: 'added' | 'skip') => void)} */
  let importChoiceResolver = null;
  let previewPageIndex = 0;
  let previewPageCount = 1;
  let allowPersist = true;
  let printTitlePreviewTimer = null;
  let titleInputComposing = false;
  /** 最近一次成功查询的词（用于搜索框 Enter：未改词则加入，改了则重查） */
  let lastLookupWord = '';
  let audioUsUrl = '';
  let audioUkUrl = '';
  /** @type {HTMLAudioElement | null} */
  let activeAudio = null;

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function normalizeKind(kind) {
    if (kind === 'hard' || kind === 'spell') return kind;
    return 'normal';
  }

  function kindLabel(kind) {
    const k = normalizeKind(kind);
    if (k === 'hard') return '难记';
    if (k === 'spell') return '拼写';
    return '普通';
  }

  function defaultTitle(kind) {
    const k = normalizeKind(kind);
    if (k === 'hard') return '难记单词记忆纸';
    if (k === 'spell') return '看义写词记忆纸';
    return '单词记忆纸';
  }

  function sheetListTitle(sheet) {
    if (!sheet) return defaultTitle('normal');
    return String(sheet.title || '').trim() || defaultTitle(sheet.kind);
  }

  function sheetPrintTitle(sheet) {
    if (!sheet) return defaultTitle('normal');
    return String(sheet.printTitle || '').trim() || defaultTitle(sheet.kind);
  }

  function normalizeSheet(sheet) {
    if (!sheet || typeof sheet !== 'object') return sheet;
    sheet.kind = normalizeKind(sheet.kind);
    if (typeof sheet.printTitle !== 'string') {
      sheet.printTitle = typeof sheet.title === 'string' && sheet.title.trim()
        ? sheet.title
        : defaultTitle(sheet.kind);
    }
    if (typeof sheet.title !== 'string' || !sheet.title.trim()) {
      sheet.title = defaultTitle(sheet.kind);
    }
    sheet.pdfExported = Boolean(sheet.pdfExported);
    return sheet;
  }

  function createSheet(kind = 'normal') {
    const now = new Date().toISOString();
    const normalized = normalizeKind(kind);
    const heading = defaultTitle(normalized);
    return {
      id: uid('sheet'),
      title: heading,
      printTitle: heading,
      kind: normalized,
      printMeaning: true,
      pdfExported: false,
      words: [],
      createdAt: now,
      updatedAt: now,
    };
  }

  function isPdfExported(sheet) {
    return Boolean(sheet && sheet.pdfExported);
  }

  function exportedBadgeHtml(sheet) {
    if (!isPdfExported(sheet)) return '';
    return '<span class="badge exported" title="已导出为 PDF">已导出</span>';
  }

  function syncExportedBadgeUi(sheet = activeSheet()) {
    if (els.sheetExportedBadge) {
      els.sheetExportedBadge.classList.toggle('hidden', !isPdfExported(sheet));
    }
  }

  /** 纸张内容变动后去掉「已导出」角标 */
  function noteSheetContentChanged(sheet = activeSheet()) {
    if (!sheet || !sheet.pdfExported) return false;
    sheet.pdfExported = false;
    syncExportedBadgeUi(sheet);
    const row = els.sheetList && els.sheetList.querySelector(`.sheet-item[data-id="${sheet.id}"]`);
    if (row) {
      const badge = row.querySelector('.badge.exported');
      if (badge) badge.remove();
    }
    return true;
  }

  /** 全局版式/音标显示会影响 PDF 观感，清空全部角标 */
  function noteLayoutSettingsChanged() {
    let changed = false;
    for (const sheet of sheets) {
      if (sheet && sheet.pdfExported) {
        sheet.pdfExported = false;
        changed = true;
      }
    }
    if (changed) renderSheetList();
    return changed;
  }

  function activeSheet() {
    return sheets.find((s) => s.id === activeSheetId) || null;
  }

  function setStatus(el, text, type = '') {
    el.textContent = text || '';
    el.classList.toggle('error', type === 'error');
    el.classList.toggle('muted', type === 'muted');
  }

  function clampMeaningCount(n) {
    const v = Math.round(Number(n));
    if (!Number.isFinite(v)) return 1;
    return Math.min(12, Math.max(1, v));
  }

  function normalizePaperSize(id) {
    const key = String(id || '').trim();
    if (key === 'Custom') return 'Custom';
    return PAPER_SIZES[key] ? key : 'A4';
  }

  function clampColumnCount(n) {
    const v = Math.round(Number(n));
    if (!Number.isFinite(v)) return 2;
    return Math.min(4, Math.max(1, v));
  }

  function clampPaperMm(n, fallback) {
    const v = Number(n);
    if (!Number.isFinite(v)) return fallback;
    // 保留一位小数，避免过小/过大导致排版异常
    return Math.round(Math.min(600, Math.max(50, v)) * 10) / 10;
  }

  function clampWordFontPt(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return 9.5;
    return Math.round(Math.min(18, Math.max(6, v)) * 2) / 2;
  }

  function clampMarginMm(n, fallback) {
    const v = Number(n);
    if (!Number.isFinite(v)) return fallback;
    return Math.round(Math.min(40, Math.max(2, v)) * 2) / 2;
  }

  function syncCustomPaperFieldsVisibility() {
    const isCustom = normalizePaperSize(settings.paperSize) === 'Custom';
    if (els.customPaperFields) {
      els.customPaperFields.classList.toggle('hidden', !isCustom);
    }
  }

  function currentPaper() {
    const id = normalizePaperSize(settings.paperSize);
    if (id === 'Custom') {
      const widthMm = clampPaperMm(settings.customPaperWidthMm, 210);
      const heightMm = clampPaperMm(settings.customPaperHeightMm, 297);
      settings.customPaperWidthMm = widthMm;
      settings.customPaperHeightMm = heightMm;
      return { id: 'Custom', label: '自定义', widthMm, heightMm, electron: null };
    }
    return PAPER_SIZES[id];
  }

  function ensurePageStyleEl() {
    let el = document.getElementById('dynamicPageStyle');
    if (!el) {
      el = document.createElement('style');
      el.id = 'dynamicPageStyle';
      document.head.appendChild(el);
    }
    return el;
  }

  function applyPageLayout() {
    const paper = currentPaper();
    const cols = clampColumnCount(settings.columnCount);
    const wordPt = clampWordFontPt(settings.wordFontSizePt);
    const marginX = clampMarginMm(settings.pageMarginXMm, 8);
    const marginY = clampMarginMm(settings.pageMarginYMm, 10);
    settings.paperSize = paper.id;
    settings.columnCount = cols;
    settings.wordFontSizePt = wordPt;
    settings.pageMarginXMm = marginX;
    settings.pageMarginYMm = marginY;

    const root = document.documentElement;
    root.style.setProperty('--page-w', `${paper.widthMm}mm`);
    root.style.setProperty('--page-h', `${paper.heightMm}mm`);
    root.style.setProperty('--sheet-cols', String(cols));
    root.style.setProperty('--entry-word-size', `${wordPt}pt`);
    root.style.setProperty('--sheet-pad-x', `${marginX}mm`);
    root.style.setProperty('--sheet-pad-y', `${marginY}mm`);
    document.body.dataset.paper = paper.id;
    document.body.dataset.cols = String(cols);

    ensurePageStyleEl().textContent = `@page { size: ${paper.widthMm}mm ${paper.heightMm}mm; margin: 0; }`;
    syncCustomPaperFieldsVisibility();
  }

  function readSettingsFromUi() {
    settings = {
      needZh: els.needZhToggle.checked,
      needEn: els.needEnToggle.checked,
      useUs: els.useUsToggle.checked,
      useUk: els.useUkToggle.checked,
      markAccent: els.markAccentToggle.checked,
      phoneticLeft: els.phoneticLeftToggle.checked,
      defaultMeaningCount: clampMeaningCount(
        els.defaultMeaningCountInput ? els.defaultMeaningCountInput.value : settings.defaultMeaningCount
      ),
      paperSize: normalizePaperSize(
        els.paperSizeSelect ? els.paperSizeSelect.value : settings.paperSize
      ),
      columnCount: clampColumnCount(
        els.columnCountSelect ? els.columnCountSelect.value : settings.columnCount
      ),
      customPaperWidthMm: clampPaperMm(
        els.customPaperWidthInput ? els.customPaperWidthInput.value : settings.customPaperWidthMm,
        210
      ),
      customPaperHeightMm: clampPaperMm(
        els.customPaperHeightInput ? els.customPaperHeightInput.value : settings.customPaperHeightMm,
        297
      ),
      wordFontSizePt: clampWordFontPt(
        els.wordFontSizeInput ? els.wordFontSizeInput.value : settings.wordFontSizePt
      ),
      pageMarginXMm: clampMarginMm(
        els.pageMarginXInput ? els.pageMarginXInput.value : settings.pageMarginXMm,
        8
      ),
      pageMarginYMm: clampMarginMm(
        els.pageMarginYInput ? els.pageMarginYInput.value : settings.pageMarginYMm,
        10
      ),
      dictSource: els.dictSourceSelect && els.dictSourceSelect.value === 'local' ? 'local' : 'online',
      localDictPath: els.localDictPathInput
        ? String(els.localDictPathInput.value || '').trim()
        : settings.localDictPath || '',
      localDictFallbackOnline: els.localDictFallbackToggle
        ? els.localDictFallbackToggle.checked
        : settings.localDictFallbackOnline !== false,
      exportShuffle: els.exportShuffleToggle
        ? els.exportShuffleToggle.checked
        : Boolean(settings.exportShuffle),
      exportAnswerPage: els.exportAnswerPageToggle
        ? els.exportAnswerPageToggle.checked
        : Boolean(settings.exportAnswerPage),
      importSelectMeanings: els.importSelectMeaningsToggle
        ? els.importSelectMeaningsToggle.checked
        : Boolean(settings.importSelectMeanings),
      exportCsvWord: els.exportCsvWordToggle
        ? els.exportCsvWordToggle.checked
        : settings.exportCsvWord !== false,
      exportCsvPhoneticUk: els.exportCsvPhoneticUkToggle
        ? els.exportCsvPhoneticUkToggle.checked
        : settings.exportCsvPhoneticUk !== false,
      exportCsvPhoneticUs: els.exportCsvPhoneticUsToggle
        ? els.exportCsvPhoneticUsToggle.checked
        : settings.exportCsvPhoneticUs !== false,
      exportCsvMeaning: els.exportCsvMeaningToggle
        ? els.exportCsvMeaningToggle.checked
        : settings.exportCsvMeaning !== false,
      exportCsvConfirmDialog: els.exportCsvConfirmDialogToggle
        ? els.exportCsvConfirmDialogToggle.checked
        : Boolean(settings.exportCsvConfirmDialog),
      showHomeQuickSettings: els.showHomeQuickSettingsToggle
        ? els.showHomeQuickSettingsToggle.checked
        : settings.showHomeQuickSettings !== false,
    };
    if (els.defaultMeaningCountInput) {
      els.defaultMeaningCountInput.value = String(settings.defaultMeaningCount);
    }
    if (els.paperSizeSelect) els.paperSizeSelect.value = settings.paperSize;
    if (els.columnCountSelect) els.columnCountSelect.value = String(settings.columnCount);
    if (els.customPaperWidthInput) els.customPaperWidthInput.value = String(settings.customPaperWidthMm);
    if (els.customPaperHeightInput) els.customPaperHeightInput.value = String(settings.customPaperHeightMm);
    if (els.wordFontSizeInput) els.wordFontSizeInput.value = String(settings.wordFontSizePt);
    if (els.pageMarginXInput) els.pageMarginXInput.value = String(settings.pageMarginXMm);
    if (els.pageMarginYInput) els.pageMarginYInput.value = String(settings.pageMarginYMm);
    if (els.dictSourceSelect) els.dictSourceSelect.value = settings.dictSource;
    if (els.localDictPathInput) els.localDictPathInput.value = settings.localDictPath || '';
    if (els.localDictFallbackToggle) {
      els.localDictFallbackToggle.checked = settings.localDictFallbackOnline !== false;
    }
    if (els.exportShuffleToggle) els.exportShuffleToggle.checked = Boolean(settings.exportShuffle);
    if (els.exportAnswerPageToggle) {
      els.exportAnswerPageToggle.checked = Boolean(settings.exportAnswerPage);
    }
    if (els.importSelectMeaningsToggle) {
      els.importSelectMeaningsToggle.checked = Boolean(settings.importSelectMeanings);
    }
    if (els.exportCsvWordToggle) els.exportCsvWordToggle.checked = settings.exportCsvWord !== false;
    if (els.exportCsvPhoneticUkToggle) {
      els.exportCsvPhoneticUkToggle.checked = settings.exportCsvPhoneticUk !== false;
    }
    if (els.exportCsvPhoneticUsToggle) {
      els.exportCsvPhoneticUsToggle.checked = settings.exportCsvPhoneticUs !== false;
    }
    if (els.exportCsvMeaningToggle) {
      els.exportCsvMeaningToggle.checked = settings.exportCsvMeaning !== false;
    }
    if (els.exportCsvConfirmDialogToggle) {
      els.exportCsvConfirmDialogToggle.checked = Boolean(settings.exportCsvConfirmDialog);
    }
    if (els.showHomeQuickSettingsToggle) {
      els.showHomeQuickSettingsToggle.checked = settings.showHomeQuickSettings !== false;
    }
    syncPhoneticTogglesAcrossUi();
    syncHomeQuickSettingsVisibility();
    syncLocalDictFieldsVisibility();
    applyPageLayout();
  }

  function syncPhoneticTogglesAcrossUi() {
    const pairs = [
      [els.useUsToggle, els.quickUseUsToggle],
      [els.useUkToggle, els.quickUseUkToggle],
      [els.markAccentToggle, els.quickMarkAccentToggle],
      [els.phoneticLeftToggle, els.quickPhoneticLeftToggle],
    ];
    for (const [a, b] of pairs) {
      if (a && b && a.checked !== b.checked) b.checked = a.checked;
    }
  }

  function syncHomeQuickSettingsVisibility() {
    const show = settings.showHomeQuickSettings !== false;
    if (els.showHomeQuickSettingsToggle) els.showHomeQuickSettingsToggle.checked = show;
    if (!els.quickSettingsBody || !els.toggleQuickSettingsBtn) return;
    // 总开关关闭：整块（含折叠按钮）隐藏
    const bar = els.toggleQuickSettingsBtn.closest('.quick-settings-bar');
    if (bar) bar.classList.toggle('hidden', !show);
    if (!show) {
      els.quickSettingsBody.classList.add('hidden');
      els.toggleQuickSettingsBtn.setAttribute('aria-expanded', 'false');
      return;
    }
    bar && bar.classList.remove('hidden');
    // 展开状态记在按钮 aria-expanded；默认展开
    const expanded = els.toggleQuickSettingsBtn.getAttribute('aria-expanded') !== 'false';
    els.quickSettingsBody.classList.toggle('hidden', !expanded);
  }

  function syncLocalDictFieldsVisibility() {
    if (!els.localDictFields || !els.dictSourceSelect) return;
    els.localDictFields.classList.toggle('hidden', els.dictSourceSelect.value !== 'local');
  }

  function applySettingsToUi() {
    els.needZhToggle.checked = settings.needZh !== false;
    els.needEnToggle.checked = Boolean(settings.needEn);
    els.useUsToggle.checked = settings.useUs !== false;
    els.useUkToggle.checked = Boolean(settings.useUk);
    els.markAccentToggle.checked = settings.markAccent !== false;
    els.phoneticLeftToggle.checked = settings.phoneticLeft !== false;
    settings.defaultMeaningCount = clampMeaningCount(settings.defaultMeaningCount);
    settings.paperSize = normalizePaperSize(settings.paperSize);
    settings.columnCount = clampColumnCount(settings.columnCount);
    settings.customPaperWidthMm = clampPaperMm(settings.customPaperWidthMm, 210);
    settings.customPaperHeightMm = clampPaperMm(settings.customPaperHeightMm, 297);
    settings.wordFontSizePt = clampWordFontPt(settings.wordFontSizePt);
    settings.pageMarginXMm = clampMarginMm(settings.pageMarginXMm, 8);
    settings.pageMarginYMm = clampMarginMm(settings.pageMarginYMm, 10);
    settings.dictSource = settings.dictSource === 'local' ? 'local' : 'online';
    settings.localDictPath = String(settings.localDictPath || '');
    settings.localDictFallbackOnline = settings.localDictFallbackOnline !== false;
    settings.exportShuffle = Boolean(settings.exportShuffle);
    settings.exportAnswerPage = Boolean(settings.exportAnswerPage);
    settings.importSelectMeanings = Boolean(settings.importSelectMeanings);
    settings.exportCsvWord = settings.exportCsvWord !== false;
    settings.exportCsvPhoneticUk = settings.exportCsvPhoneticUk !== false;
    settings.exportCsvPhoneticUs = settings.exportCsvPhoneticUs !== false;
    settings.exportCsvMeaning = settings.exportCsvMeaning !== false;
    settings.exportCsvConfirmDialog = Boolean(settings.exportCsvConfirmDialog);
    settings.showHomeQuickSettings = settings.showHomeQuickSettings !== false;
    if (els.defaultMeaningCountInput) {
      els.defaultMeaningCountInput.value = String(settings.defaultMeaningCount);
    }
    if (els.paperSizeSelect) els.paperSizeSelect.value = settings.paperSize;
    if (els.columnCountSelect) els.columnCountSelect.value = String(settings.columnCount);
    if (els.customPaperWidthInput) els.customPaperWidthInput.value = String(settings.customPaperWidthMm);
    if (els.customPaperHeightInput) els.customPaperHeightInput.value = String(settings.customPaperHeightMm);
    if (els.wordFontSizeInput) els.wordFontSizeInput.value = String(settings.wordFontSizePt);
    if (els.pageMarginXInput) els.pageMarginXInput.value = String(settings.pageMarginXMm);
    if (els.pageMarginYInput) els.pageMarginYInput.value = String(settings.pageMarginYMm);
    if (els.dictSourceSelect) els.dictSourceSelect.value = settings.dictSource;
    if (els.localDictPathInput) els.localDictPathInput.value = settings.localDictPath;
    if (els.localDictFallbackToggle) {
      els.localDictFallbackToggle.checked = settings.localDictFallbackOnline;
    }
    if (els.exportShuffleToggle) els.exportShuffleToggle.checked = settings.exportShuffle;
    if (els.exportAnswerPageToggle) els.exportAnswerPageToggle.checked = settings.exportAnswerPage;
    if (els.importSelectMeaningsToggle) {
      els.importSelectMeaningsToggle.checked = settings.importSelectMeanings;
    }
    if (els.exportCsvWordToggle) els.exportCsvWordToggle.checked = settings.exportCsvWord;
    if (els.exportCsvPhoneticUkToggle) {
      els.exportCsvPhoneticUkToggle.checked = settings.exportCsvPhoneticUk;
    }
    if (els.exportCsvPhoneticUsToggle) {
      els.exportCsvPhoneticUsToggle.checked = settings.exportCsvPhoneticUs;
    }
    if (els.exportCsvMeaningToggle) els.exportCsvMeaningToggle.checked = settings.exportCsvMeaning;
    if (els.exportCsvConfirmDialogToggle) {
      els.exportCsvConfirmDialogToggle.checked = settings.exportCsvConfirmDialog;
    }
    if (els.showHomeQuickSettingsToggle) {
      els.showHomeQuickSettingsToggle.checked = settings.showHomeQuickSettings;
    }
    syncPhoneticTogglesAcrossUi();
    syncHomeQuickSettingsVisibility();
    syncLocalDictFieldsVisibility();
    syncPhoneticFieldsVisibility();
    syncPhoneticAlignClass();
    applyPageLayout();
  }

  /** @returns {('word'|'phoneticUk'|'phoneticUs'|'meaning')[]} */
  function csvColumnsFromFlags(flags) {
    const cols = [];
    if (flags.word) cols.push('word');
    if (flags.phoneticUk) cols.push('phoneticUk');
    if (flags.phoneticUs) cols.push('phoneticUs');
    if (flags.meaning) cols.push('meaning');
    return cols;
  }

  function csvFlagsFromSettings() {
    return {
      word: settings.exportCsvWord !== false,
      phoneticUk: settings.exportCsvPhoneticUk !== false,
      phoneticUs: settings.exportCsvPhoneticUs !== false,
      meaning: settings.exportCsvMeaning !== false,
    };
  }

  function fillCsvExportDialog(flags) {
    if (els.csvDlgWord) els.csvDlgWord.checked = Boolean(flags.word);
    if (els.csvDlgPhoneticUk) els.csvDlgPhoneticUk.checked = Boolean(flags.phoneticUk);
    if (els.csvDlgPhoneticUs) els.csvDlgPhoneticUs.checked = Boolean(flags.phoneticUs);
    if (els.csvDlgMeaning) els.csvDlgMeaning.checked = Boolean(flags.meaning);
  }

  function readCsvExportDialogFlags() {
    return {
      word: els.csvDlgWord ? els.csvDlgWord.checked : true,
      phoneticUk: els.csvDlgPhoneticUk ? els.csvDlgPhoneticUk.checked : true,
      phoneticUs: els.csvDlgPhoneticUs ? els.csvDlgPhoneticUs.checked : true,
      meaning: els.csvDlgMeaning ? els.csvDlgMeaning.checked : true,
    };
  }

  function askCsvExportColumns() {
    return new Promise((resolve) => {
      if (!els.csvExportDialog || typeof els.csvExportDialog.showModal !== 'function') {
        resolve(csvFlagsFromSettings());
        return;
      }
      fillCsvExportDialog(csvFlagsFromSettings());
      const onClose = () => {
        els.csvExportDialog.removeEventListener('close', onClose);
        if (els.csvExportDialog.returnValue === 'confirm') {
          resolve(readCsvExportDialogFlags());
        } else {
          resolve(null);
        }
      };
      els.csvExportDialog.addEventListener('close', onClose);
      els.csvExportDialog.showModal();
    });
  }

  function youdaoVoiceUrl(word, accent) {
    const w = String(word || '').trim();
    if (!w) return '';
    const type = accent === 'uk' ? 1 : 2;
    return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(w)}&type=${type}`;
  }

  function stopPronunciation() {
    if (!activeAudio) return;
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // ignore
    }
    activeAudio = null;
  }

  async function playPronunciation(accent) {
    const word = (els.editWord.value || els.wordInput.value || '').trim();
    let url = accent === 'uk' ? audioUkUrl : audioUsUrl;
    if (!url) url = youdaoVoiceUrl(word, accent);
    if (!url) {
      setStatus(els.lookupStatus, '没有可播放的发音', 'error');
      return;
    }
    stopPronunciation();
    const audio = new Audio(url);
    activeAudio = audio;
    try {
      await audio.play();
    } catch (err) {
      if (activeAudio === audio) activeAudio = null;
      setStatus(els.lookupStatus, `发音失败：${err.message || err}`, 'error');
    }
  }

  function openSettings() {
    if (!els.settingsDialog) return;
    if (typeof els.settingsDialog.showModal === 'function') els.settingsDialog.showModal();
    else els.settingsDialog.setAttribute('open', '');
  }

  function closeSettings() {
    if (!els.settingsDialog) return;
    if (typeof els.settingsDialog.close === 'function') els.settingsDialog.close();
    else els.settingsDialog.removeAttribute('open');
  }

  function syncPhoneticAlignClass() {
    const on = els.phoneticLeftToggle.checked;
    document.body.classList.toggle('phonetic-left', on);
  }

  function syncPhoneticFieldsVisibility() {
    els.phoneticUsField.classList.toggle('hidden', !els.useUsToggle.checked);
    els.phoneticUkField.classList.toggle('hidden', !els.useUkToggle.checked);
  }

  async function persist() {
    if (!allowPersist) return;
    const sheet = activeSheet();
    if (sheet) sheet.updatedAt = new Date().toISOString();
    readSettingsFromUi();
    try {
      const res = await window.api.saveData({ sheets, activeSheetId, settings });
      if (res && res.ok) {
        const t = res.updatedAt ? new Date(res.updatedAt).toLocaleString() : '';
        setStatus(els.saveStatus, t ? `已保存 · ${t}` : '已保存', 'muted');
      }
    } catch (err) {
      setStatus(els.saveStatus, `保存失败：${err.message || err}`, 'error');
    }
  }

  function schedulePersist() {
    if (!allowPersist) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 250);
  }

  function parsePos(text) {
    const m = String(text || '').match(/^([a-z]+)\.\s*/i);
    return m ? m[1].toLowerCase() : '';
  }

  function stripPos(text) {
    return String(text || '').replace(/^([a-z]+)\.\s*/i, '').trim();
  }

  function mergeZhByPos(items) {
    const groups = new Map();
    const order = [];
    for (const text of items) {
      const pos = parsePos(text) || '_';
      if (!groups.has(pos)) {
        groups.set(pos, []);
        order.push(pos);
      }
      groups.get(pos).push(stripPos(text) || text);
    }
    return order.map((pos) => {
      const body = groups.get(pos).join('; ');
      return pos === '_' ? body : `${pos}. ${body}`;
    });
  }

  function selectedChoiceTexts(prefix) {
    return [...document.querySelectorAll(`#candidateBox input[data-choice="${prefix}"]:checked`)].map(
      (el) => el.value
    );
  }

  function syncMeaningFromChoices() {
    if (meaningManual) return;
    const zh = selectedChoiceTexts('zh');
    const en = selectedChoiceTexts('en');
    const parts = [];
    if (zh.length) parts.push(...mergeZhByPos(zh));
    if (en.length) parts.push(...en);
    els.editMeaning.value = parts.join(' ｜ ');
  }

  function renderChoiceList(container, items, prefix) {
    container.innerHTML = '';
    if (!items.length) {
      container.innerHTML = `<div class="muted" style="font-size:12px">暂无结果</div>`;
      return;
    }
    items.forEach((text, i) => {
      const id = `${prefix}_${i}`;
      const label = document.createElement('label');
      label.className = 'choice-item';
      label.innerHTML = `
        <input type="checkbox" data-choice="${prefix}" data-pos="${escapeAttr(parsePos(text))}" value="${escapeAttr(text)}" id="${id}" />
        <span>${escapeHtml(text)}</span>
      `;
      container.appendChild(label);
    });
    container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', syncMeaningFromChoices);
    });
  }

  function applyDefaultMeaningChecks(container) {
    const boxes = [...container.querySelectorAll('input[type="checkbox"]')];
    if (!boxes.length) return;
    const n = clampMeaningCount(settings.defaultMeaningCount);
    boxes.forEach((box, i) => {
      box.checked = i < n;
    });
  }

  /** 按 defaultMeaningCount 汇总查词结果为最终释义（与候选面板默认勾选一致） */
  function buildMeaningFromLookup(data, { needEn, needZh } = {}) {
    const n = clampMeaningCount(settings.defaultMeaningCount);
    const zh = needZh ? (data.meaningsZh || []).slice(0, n) : [];
    const en = needEn ? (data.meaningsEn || []).slice(0, n) : [];
    const parts = [];
    if (zh.length) parts.push(...mergeZhByPos(zh));
    if (en.length) parts.push(...en);
    return parts.join(' ｜ ');
  }

  function phoneticsFromLookup(data) {
    return {
      phoneticUs: settings.useUs ? String(data.phoneticUs || '').trim() : '',
      phoneticUk: settings.useUk ? String(data.phoneticUk || '').trim() : '',
    };
  }

  function resolveImportChoice(action) {
    if (!importChoiceResolver) return false;
    const resolve = importChoiceResolver;
    importChoiceResolver = null;
    resolve(action);
    return true;
  }

  function waitForImportChoice() {
    return new Promise((resolve) => {
      importChoiceResolver = resolve;
    });
  }

  function clearZhChoices() {
    const boxes = [...els.zhChoices.querySelectorAll('input[type="checkbox"]')];
    if (!boxes.length) return;
    boxes.forEach((box) => {
      box.checked = false;
    });
    meaningManual = false;
    syncMeaningFromChoices();
  }

  function formatPhoneticDisplay(word) {
    const useUs = els.useUsToggle.checked;
    const useUk = els.useUkToggle.checked;
    const mark = els.markAccentToggle.checked;
    const us = (word.phoneticUs || '').trim();
    const uk = (word.phoneticUk || '').trim();
    const legacy = (word.phonetic || '').trim();
    const parts = [];
    if (useUs && us) parts.push(mark ? `美${us}` : us);
    if (useUk && uk) parts.push(mark ? `英${uk}` : uk);
    if (!parts.length && legacy) {
      if (useUs && !useUk) parts.push(mark ? `美${legacy}` : legacy);
      else if (useUk && !useUs) parts.push(mark ? `英${legacy}` : legacy);
      else parts.push(legacy);
    }
    return parts.join(' ');
  }

  function syncAddWordButtonLabel({ afterLookup = false } = {}) {
    if (!els.addWordBtn) return;
    if (!editingWordId) {
      els.addWordBtn.textContent = '加入列表';
      return;
    }
    // 编辑中直接改内容 → 保存修改；改拼写并重查后 → 覆盖原词条
    els.addWordBtn.textContent = afterLookup ? '覆盖' : '保存修改';
  }

  function showCandidate(data, opts = {}) {
    const preserveEditing = Boolean(opts.preserveEditing) && Boolean(editingWordId);
    if (!preserveEditing) {
      editingWordId = null;
    }
    meaningManual = false;
    syncAddWordButtonLabel({ afterLookup: preserveEditing });
    els.editWord.value = data.word || '';
    els.editPhoneticUs.value = data.phoneticUs || '';
    els.editPhoneticUk.value = data.phoneticUk || '';
    els.editMeaning.value = '';
    audioUsUrl = data.audioUs || youdaoVoiceUrl(data.word, 'us');
    audioUkUrl = data.audioUk || youdaoVoiceUrl(data.word, 'uk');
    syncPhoneticFieldsVisibility();

    const showEn = Boolean(opts.needEn);
    const showZh = Boolean(opts.needZh);
    els.enField.classList.toggle('hidden', !showEn);
    els.zhField.classList.toggle('hidden', !showZh);

    renderChoiceList(els.enChoices, showEn ? data.meaningsEn || [] : [], 'en');
    renderChoiceList(els.zhChoices, showZh ? data.meaningsZh || [] : [], 'zh');

    if (showZh) applyDefaultMeaningChecks(els.zhChoices);
    if (showEn) applyDefaultMeaningChecks(els.enChoices);

    syncMeaningFromChoices();
    els.candidateBox.classList.remove('hidden');
  }

  function beginEditWord(id) {
    const sheet = activeSheet();
    if (!sheet) return;
    const word = sheet.words.find((w) => w.id === id);
    if (!word) return;
    editingWordId = id;
    meaningManual = true;
    syncAddWordButtonLabel({ afterLookup: false });
    els.editWord.value = word.word || '';
    els.editPhoneticUs.value = word.phoneticUs || word.phonetic || '';
    els.editPhoneticUk.value = word.phoneticUk || '';
    els.editMeaning.value = word.meaning || '';
    audioUsUrl = youdaoVoiceUrl(word.word, 'us');
    audioUkUrl = youdaoVoiceUrl(word.word, 'uk');
    lastLookupWord = String(word.word || '').trim().toLowerCase();
    els.wordInput.value = word.word || '';
    syncPhoneticFieldsVisibility();
    els.enField.classList.add('hidden');
    els.zhField.classList.add('hidden');
    els.enChoices.innerHTML = '';
    els.zhChoices.innerHTML = '';
    els.candidateBox.classList.remove('hidden');
    setStatus(els.lookupStatus, `编辑：${word.word || ''} · 改拼写后回车可重查并覆盖`);
    // 下一帧再聚焦，避免与预览点击抢焦点导致偶发无法选中
    requestAnimationFrame(() => {
      try {
        els.editMeaning.focus({ preventScroll: true });
        els.editMeaning.select();
      } catch {
        els.editMeaning.focus();
      }
    });
  }

  function hideCandidate() {
    stopPronunciation();
    els.candidateBox.classList.add('hidden');
    els.enChoices.innerHTML = '';
    els.zhChoices.innerHTML = '';
    els.editMeaning.value = '';
    meaningManual = false;
    editingWordId = null;
    audioUsUrl = '';
    audioUkUrl = '';
    syncAddWordButtonLabel();
  }

  function isImeComposingKey(e) {
    return Boolean(e && (e.isComposing || e.keyCode === 229));
  }

  function cleanupMeasureRoots() {
    document.querySelectorAll('.sheet-measure-root').forEach((el) => {
      try {
        el.remove();
      } catch {
        /* ignore */
      }
    });
  }

  async function lookup() {
    const word = els.wordInput.value.trim();
    if (!word) {
      setStatus(els.lookupStatus, '请输入单词', 'error');
      return;
    }
    if (!activeSheet()) {
      setStatus(els.lookupStatus, '请先新建记忆纸', 'error');
      return;
    }

    const needEn = els.needEnToggle.checked;
    const needZh = els.needZhToggle.checked;
    if (!needEn && !needZh) {
      setStatus(els.lookupStatus, '请至少勾选英汉或英英', 'error');
      return;
    }
    readSettingsFromUi();
    schedulePersist();

    const preserveEditing = Boolean(editingWordId);
    els.lookupBtn.disabled = true;
    setStatus(els.lookupStatus, '查询中…');
    try {
      const res = await window.api.lookupWord({
        word,
        needEn,
        needZh,
        dictSource: settings.dictSource,
        localDictPath: settings.localDictPath,
        localDictFallbackOnline: settings.localDictFallbackOnline,
      });
      lastLookupWord = word.toLowerCase();
      const candOpts = { needEn, needZh, preserveEditing };
      if (!res.ok) {
        showCandidate(
          { word, phoneticUs: '', phoneticUk: '', audioUs: '', audioUk: '', meaningsEn: [], meaningsZh: [] },
          candOpts
        );
        setStatus(
          els.lookupStatus,
          preserveEditing
            ? `${res.error || '未查到'} · 可手填后点「覆盖」`
            : res.error || '未查到，可手填',
          'error'
        );
        return;
      }
      showCandidate(res, candOpts);
      const srcHint =
        res.source === 'local'
          ? '本地词库'
          : res.source === 'online-fallback'
            ? '在线回退'
            : '在线';
      setStatus(
        els.lookupStatus,
        preserveEditing
          ? `${srcHint} · 点「覆盖」替换当前词条，或再改词后回车重查`
          : `${srcHint} · 可加入 · Enter 加入，改词后再 Enter 重查`
      );
      // 不强制抢焦点到按钮，避免输入框偶发无法再点选
      requestAnimationFrame(() => {
        try {
          els.editWord.focus({ preventScroll: true });
        } catch {
          /* ignore */
        }
      });
    } catch (err) {
      lastLookupWord = word.toLowerCase();
      showCandidate(
        { word, phoneticUs: '', phoneticUk: '', audioUs: '', audioUk: '', meaningsEn: [], meaningsZh: [] },
        { needEn, needZh, preserveEditing }
      );
      setStatus(els.lookupStatus, `查询失败：${err.message || err}`, 'error');
    } finally {
      els.lookupBtn.disabled = false;
    }
  }

  function wordInputMatchesLookup() {
    const current = els.wordInput.value.trim().toLowerCase();
    return Boolean(current) && current === lastLookupWord;
  }

  function onWordInputEnter() {
    // 候选/编辑面板开着且搜索框词未改 → 加入或保存；改了词 → 重新查询
    if (isCandidateOpen() && wordInputMatchesLookup()) {
      addCurrentWord();
      return;
    }
    lookup();
  }

  function addCurrentWord() {
    const sheet = activeSheet();
    if (!sheet) return;
    const word = els.editWord.value.trim();
    if (!word) {
      setStatus(els.lookupStatus, '拼写不能为空', 'error');
      return;
    }
    if (!els.useUsToggle.checked && !els.useUkToggle.checked) {
      setStatus(els.lookupStatus, '请至少勾选美式或英式', 'error');
      return;
    }

    const payload = {
      word,
      phoneticUs: els.editPhoneticUs.value.trim(),
      phoneticUk: els.editPhoneticUk.value.trim(),
      phonetic: '',
      meaning: els.editMeaning.value.trim(),
    };

    if (editingWordId) {
      const target = sheet.words.find((w) => w.id === editingWordId);
      if (!target) return;
      const wasOverwrite = els.addWordBtn && els.addWordBtn.textContent === '覆盖';
      Object.assign(target, payload);
      target.lookupFailed = !String(payload.meaning || '').trim();
      noteSheetContentChanged(sheet);
      hideCandidate();
      setStatus(els.lookupStatus, wasOverwrite ? `已覆盖：${word}` : `已保存：${word}`);
      els.wordInput.value = '';
    } else {
      const dup = sheet.words.find((w) => String(w.word || '').toLowerCase() === word.toLowerCase());
      if (dup && !confirm(`「${word}」已在列表中，仍要加入？`)) {
        if (csvImporting) resolveImportChoice('skip');
        return;
      }
      sheet.words.push({
        id: uid('w'),
        ...payload,
        createdAt: new Date().toISOString(),
      });
      noteSheetContentChanged(sheet);
      els.wordInput.value = '';
      hideCandidate();
      setStatus(els.lookupStatus, `已加入：${word}`);
    }

    renderAll();
    schedulePersist();
    if (!csvImporting) {
      requestAnimationFrame(() => {
        try {
          els.wordInput.focus({ preventScroll: true });
        } catch {
          els.wordInput.focus();
        }
      });
    }
    resolveImportChoice('added');
  }

  function removeWord(id) {
    const sheet = activeSheet();
    if (!sheet) return;
    sheet.words = sheet.words.filter((w) => w.id !== id);
    noteSheetContentChanged(sheet);
    renderAll();
    schedulePersist();
  }

  function moveWord(id, dir) {
    const sheet = activeSheet();
    if (!sheet) return;
    const i = sheet.words.findIndex((w) => w.id === id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= sheet.words.length) return;
    const tmp = sheet.words[i];
    sheet.words[i] = sheet.words[j];
    sheet.words[j] = tmp;
    noteSheetContentChanged(sheet);
    renderAll();
    schedulePersist();
  }

  function meaningSizeClass(text) {
    const len = String(text || '').length;
    if (len > 60) return 'size-xxs';
    if (len > 40) return 'size-xs';
    if (len > 24) return 'size-sm';
    return '';
  }

  function setDropdownOpen(open) {
    els.sheetDropdown.classList.toggle('open', open);
    els.sheetDropdownMenu.classList.toggle('hidden', !open);
    els.sheetDropdownBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function sheetSummaryLine(sheet) {
    if (!sheet) return '选择记忆纸';
    return [sheetListTitle(sheet), kindLabel(sheet.kind), `${sheet.words.length}词`]
      .filter(Boolean)
      .join(' · ');
  }

  function renderSheetList() {
    const current = activeSheet();
    if (!sheets.length) {
      els.sheetDropdownLabel.textContent = '暂无记忆纸，请先新建';
    } else if (current) {
      els.sheetDropdownLabel.textContent = sheetSummaryLine(current);
    } else {
      els.sheetDropdownLabel.textContent = '选择记忆纸';
    }
    syncExportedBadgeUi(current);

    els.sheetList.innerHTML = '';
    if (!sheets.length) {
      els.sheetList.innerHTML = `<li class="muted" style="font-size:12px;padding:8px">还没有记忆纸，点上方新建</li>`;
      return;
    }
    sheets.forEach((s) => {
      const li = document.createElement('li');
      const active = s.id === activeSheetId;
      const kind = normalizeKind(s.kind);
      li.className = `sheet-item compact${active ? ' active' : ''}${kind !== 'normal' ? ` ${kind}` : ''}`;
      li.dataset.id = s.id;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', active ? 'true' : 'false');
      const line = sheetSummaryLine(s);
      li.innerHTML = `
        <div class="sheet-item-main sheet-item-line" title="${escapeAttr(line)}">${escapeHtml(line)}</div>
        <div class="item-actions">
          ${exportedBadgeHtml(s)}
          <button type="button" class="btn danger ghost sm" data-sheet-act="del" data-id="${s.id}">删</button>
        </div>
      `;
      els.sheetList.appendChild(li);
    });
  }

  function legendHtml(pageIndex, pageCount) {
    const pageMark =
      pageCount > 1
        ? `<span class="legend-item page-mark">第 ${pageIndex + 1}/${pageCount} 页</span>`
        : '';
    return `
      <div class="legend">
        <span class="legend-item"><span class="check-box"></span>第1天</span>
        <span class="legend-item"><span class="check-box"></span>第3天</span>
        <span class="legend-item"><span class="check-box"></span>第5天</span>
        ${pageMark}
      </div>
    `;
  }

  function pageHeaderHtml(title, pageIndex, pageCount) {
    const cont = pageIndex > 0 ? '<span class="title-cont">（续）</span>' : '';
    return `
      <header class="sheet-header">
        <h1>${escapeHtml(title)}${cont}</h1>
        ${legendHtml(pageIndex, pageCount)}
      </header>
    `;
  }

  function entryHtml(w, index, total, isSpell, meaningMode) {
    const size = meaningSizeClass(w.meaning);
    const phonetic = formatPhoneticDisplay(w);
    const hasPhonetic = Boolean(phonetic);
    const meaningHtml = meaningMode
      ? `<div class="entry-meaning ${size}">${escapeHtml(w.meaning || '')}</div>`
      : `<div class="entry-meaning blank"></div>`;
    const wordHtml = isSpell
      ? `<div class="entry-word blank" aria-label="拼写留白"></div>`
      : `<div class="entry-word">${escapeHtml(w.word)}</div>`;
    const failClass = w.lookupFailed ? ' lookup-failed' : '';
    const titleHint = w.lookupFailed ? '未查到释义，点击修改' : '点击编辑';
    return `
      <article class="entry ${hasPhonetic ? 'has-phonetic' : 'no-phonetic'}${failClass}" data-word-id="${w.id}" title="${escapeAttr(titleHint)}">
        <div class="entry-row">
          ${wordHtml}
          <div class="entry-phonetic${hasPhonetic ? '' : ' is-empty'}">${escapeHtml(phonetic)}</div>
          ${meaningHtml}
          <div class="entry-checks">
            <div class="entry-reorder no-print" aria-hidden="true">
              <button type="button" class="reorder-btn" data-act="up" data-id="${w.id}" ${index === 0 ? 'disabled' : ''} tabindex="-1" title="上移">↑</button>
              <button type="button" class="reorder-btn" data-act="down" data-id="${w.id}" ${index === total - 1 ? 'disabled' : ''} tabindex="-1" title="下移">↓</button>
              <button type="button" class="reorder-btn danger" data-act="del" data-id="${w.id}" tabindex="-1" title="删除">×</button>
            </div>
            <span class="check-box" title="第1天"></span>
            <span class="check-box" title="第3天"></span>
            <span class="check-box" title="第5天"></span>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * 音标分列：同视觉列内，有音标词条统一词列宽 + 音标列宽，
   * 使音标起点与释义/练习横线起点分别对齐。
   * 无音标词条不参与，避免长词组被固定词宽省略。
   */
  function alignPhoneticWordColumns(root) {
    const scope = root || els.sheet;
    if (!scope) return;
    const phoneticLeft = document.body.classList.contains('phonetic-left');
    scope.querySelectorAll('.entry').forEach((entry) => {
      entry.style.removeProperty('--word-col-w');
      entry.style.removeProperty('--phonetic-col-w');
    });
    if (!phoneticLeft) return;

    function measureNaturalWidth(el, fallback = 0) {
      if (!el) return fallback;
      if (el.classList.contains('blank') || el.classList.contains('is-empty')) {
        return Math.ceil(el.getBoundingClientRect().width) || fallback;
      }
      const prevWidth = el.style.width;
      const prevMax = el.style.maxWidth;
      const prevWhite = el.style.whiteSpace;
      el.style.width = 'max-content';
      el.style.maxWidth = 'none';
      el.style.whiteSpace = 'nowrap';
      const w = Math.ceil(el.scrollWidth);
      el.style.width = prevWidth;
      el.style.maxWidth = prevMax;
      el.style.whiteSpace = prevWhite;
      return w;
    }

    scope.querySelectorAll('.sheet-page').forEach((page) => {
      const entries = [...page.querySelectorAll('.entry.has-phonetic')];
      if (!entries.length) return;

      /** @type {Map<number, HTMLElement[]>} */
      const groups = new Map();
      for (const entry of entries) {
        const left = Math.round(entry.getBoundingClientRect().left);
        if (!groups.has(left)) groups.set(left, []);
        groups.get(left).push(entry);
      }

      for (const group of groups.values()) {
        let maxWord = 0;
        let maxPhonetic = 0;
        for (const entry of group) {
          maxWord = Math.max(maxWord, measureNaturalWidth(entry.querySelector('.entry-word'), 72));
          maxPhonetic = Math.max(
            maxPhonetic,
            measureNaturalWidth(entry.querySelector('.entry-phonetic'), 24)
          );
        }
        if (maxWord < 1) continue;
        const wordValue = `${maxWord}px`;
        const phoneticValue = `${Math.max(maxPhonetic, 1)}px`;
        for (const entry of group) {
          entry.style.setProperty('--word-col-w', wordValue);
          entry.style.setProperty('--phonetic-col-w', phoneticValue);
        }
      }
    });
  }

  function fitColumnsHeight(pageEl, colsEl) {
    const style = getComputedStyle(pageEl);
    const padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const header = pageEl.querySelector('.sheet-header');
    const headerH = header ? header.offsetHeight : 0;
    const headerMb = header ? parseFloat(getComputedStyle(header).marginBottom) || 0 : 0;
    const h = pageEl.clientHeight - padY - headerH - headerMb;
    colsEl.style.height = `${Math.max(48, h)}px`;
    colsEl.style.maxHeight = colsEl.style.height;
  }

  function columnsOverflow(colsEl) {
    return colsEl.scrollWidth > colsEl.clientWidth + 2 || colsEl.scrollHeight > colsEl.clientHeight + 2;
  }

  /** 按当前纸张尺寸与列数分页；仍属同一张记忆纸 */
  function paginateWords(words, kind, isSpell, meaningMode, title) {
    if (!words.length) return [[]];

    const kindClass = kind !== 'normal' ? ` ${kind}` : '';
    cleanupMeasureRoots();
    const root = document.createElement('div');
    root.className = 'sheet-measure-root';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <div class="sheet sheet-page${kindClass}">
        ${pageHeaderHtml(title, 0, 1)}
        <div class="sheet-columns"></div>
      </div>
    `;
    document.body.appendChild(root);

    const pageEl = root.querySelector('.sheet-page');
    const colsEl = root.querySelector('.sheet-columns');
    fitColumnsHeight(pageEl, colsEl);

    const pages = [];
    let current = [];
    const total = words.length;

    const startFreshPage = () => {
      colsEl.innerHTML = '';
      fitColumnsHeight(pageEl, colsEl);
    };

    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const holder = document.createElement('div');
      holder.innerHTML = entryHtml(w, i, total, isSpell, meaningMode).trim();
      const art = holder.firstElementChild;
      colsEl.appendChild(art);
      alignPhoneticWordColumns(root);

      if (columnsOverflow(colsEl)) {
        colsEl.removeChild(art);
        alignPhoneticWordColumns(root);
        if (!current.length) {
          current.push(w);
          pages.push(current);
          current = [];
          startFreshPage();
        } else {
          pages.push(current);
          current = [w];
          startFreshPage();
          colsEl.appendChild(art);
          alignPhoneticWordColumns(root);
          if (columnsOverflow(colsEl)) {
            // 单条过高也强制放本页，避免死循环
          }
        }
      } else {
        current.push(w);
      }
    }

    if (current.length) pages.push(current);
    root.remove();
    cleanupMeasureRoots();
    return pages.length ? pages : [words];
  }

  function updatePageNav() {
    const multi = previewPageCount > 1;
    els.pageNav.classList.toggle('hidden', !multi);
    if (!multi) return;
    if (previewPageIndex < 0) previewPageIndex = 0;
    if (previewPageIndex >= previewPageCount) previewPageIndex = previewPageCount - 1;
    els.pageNavLabel.textContent = `${previewPageIndex + 1} / ${previewPageCount}`;
    els.pagePrevBtn.disabled = previewPageIndex <= 0;
    els.pageNextBtn.disabled = previewPageIndex >= previewPageCount - 1;
  }

  function scrollToPreviewPage(index) {
    previewPageIndex = Math.max(0, Math.min(index, previewPageCount - 1));
    updatePageNav();
    const page = els.sheet.querySelector(`.sheet-page[data-page="${previewPageIndex + 1}"]`);
    if (page) page.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function shuffleCopy(list) {
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildPagedHtml(words, kind, isSpell, meaningMode, title, kindClass, pageClassExtra = '') {
    if (!words.length) return { html: '', pageCount: 0 };
    const pages = paginateWords(words, kind, isSpell, meaningMode, title);
    const total = words.length;
    let globalIndex = 0;
    const html = pages
      .map((pageWords, pageIndex) => {
        const entries = pageWords
          .map((w) => {
            const item = entryHtml(w, globalIndex, total, isSpell, meaningMode);
            globalIndex += 1;
            return item;
          })
          .join('');
        return `
          <div class="sheet sheet-page${kindClass}${pageClassExtra}" data-page="${pageIndex + 1}">
            ${pageHeaderHtml(title, pageIndex, pages.length)}
            <div class="sheet-columns">${entries}</div>
          </div>
        `;
      })
      .join('');
    return { html, pageCount: pages.length };
  }

  /**
   * @param {{ words?: any[], includeAnswerPage?: boolean, hideNav?: boolean }=} opts
   */
  function renderSheetPreview(opts = {}) {
    const sheet = activeSheet();
    els.sheet.className = 'sheet-stack';

    if (!sheet) {
      els.sheet.innerHTML = `<div class="sheet sheet-page"><div class="empty-sheet">请先新建记忆纸</div></div>`;
      previewPageCount = 1;
      previewPageIndex = 0;
      updatePageNav();
      return;
    }

    const kind = normalizeKind(sheet.kind);
    const isSpell = kind === 'spell';
    const title = sheetPrintTitle(sheet);
    const kindClass = kind !== 'normal' ? ` ${kind}` : '';
    const words = Array.isArray(opts.words) ? opts.words : sheet.words;

    if (!words.length) {
      els.sheet.innerHTML = `
        <div class="sheet sheet-page${kindClass}">
          ${pageHeaderHtml(title, 0, 1)}
          <div class="empty-sheet">
            <ol class="empty-guide">
              <li>勾选英汉 / 英英</li>
              <li>输入单词并查询</li>
              <li>勾选释义后加入</li>
            </ol>
          </div>
        </div>
      `;
      previewPageCount = 1;
      previewPageIndex = 0;
      updatePageNav();
      return;
    }

    const meaningMode = isSpell || sheet.printMeaning !== false;
    const practice = buildPagedHtml(words, kind, isSpell, meaningMode, title, kindClass);
    let html = practice.html;
    let pageCount = practice.pageCount;

    if (opts.includeAnswerPage) {
      const answerTitle = `${title} · 答案`;
      const answer = buildPagedHtml(
        words,
        kind,
        false,
        true,
        answerTitle,
        kindClass,
        ' answer-page'
      );
      html += answer.html;
      pageCount += answer.pageCount;
    }

    els.sheet.innerHTML = html;
    previewPageCount = Math.max(1, pageCount);
    if (previewPageIndex >= previewPageCount) previewPageIndex = previewPageCount - 1;

    els.sheet.querySelectorAll('.sheet-page').forEach((pageEl) => {
      const colsEl = pageEl.querySelector('.sheet-columns');
      if (colsEl) fitColumnsHeight(pageEl, colsEl);
    });
    alignPhoneticWordColumns(els.sheet);
    requestAnimationFrame(() => alignPhoneticWordColumns(els.sheet));
    if (opts.hideNav) {
      els.pageNav.classList.add('hidden');
    } else {
      updatePageNav();
    }
  }

  function isEditingTitleInput(el) {
    return Boolean(el) && document.activeElement === el;
  }

  function syncEditorFromActive() {
    const sheet = activeSheet();
    const isSpell = sheet && normalizeKind(sheet.kind) === 'spell';
    els.listTitleInput.disabled = !sheet;
    els.printTitleInput.disabled = !sheet;
    // 正在输入（含中文 IME）时不要回写 value，否则会打断编辑/丢光标
    if (!isEditingTitleInput(els.listTitleInput)) {
      els.listTitleInput.value = sheet ? sheet.title || '' : '';
    }
    if (!isEditingTitleInput(els.printTitleInput)) {
      els.printTitleInput.value = sheet ? sheet.printTitle || '' : '';
    }
    els.listTitleInput.placeholder = sheet ? defaultTitle(sheet.kind) : '';
    els.printTitleInput.placeholder = sheet ? defaultTitle(sheet.kind) : '';
    const printMeaningOn = isSpell ? true : !sheet || sheet.printMeaning !== false;
    const printMeaningDisabled = Boolean(isSpell) || !sheet;
    els.printMeaningToggle.checked = printMeaningOn;
    els.printMeaningToggle.disabled = printMeaningDisabled;
    if (els.settingsPrintMeaningToggle) {
      els.settingsPrintMeaningToggle.checked = printMeaningOn;
      els.settingsPrintMeaningToggle.disabled = printMeaningDisabled;
    }
    if (els.printMeaningToggleLabel) {
      els.printMeaningToggleLabel.textContent = '打印时显示释义';
    }
  }

  function applyPrintMeaningFromToggle(checked) {
    const sheet = activeSheet();
    if (sheet && !els.printMeaningToggle.disabled) {
      sheet.printMeaning = Boolean(checked);
      noteSheetContentChanged(sheet);
    }
    if (els.printMeaningToggle) els.printMeaningToggle.checked = Boolean(checked);
    if (els.settingsPrintMeaningToggle) {
      els.settingsPrintMeaningToggle.checked = Boolean(checked);
    }
    renderSheetPreview();
    schedulePersist();
  }

  function schedulePrintTitlePreview() {
    clearTimeout(printTitlePreviewTimer);
    printTitlePreviewTimer = setTimeout(() => {
      printTitlePreviewTimer = null;
      if (titleInputComposing) {
        schedulePrintTitlePreview();
        return;
      }
      renderSheetPreview();
    }, 180);
  }

  function refreshSheetNameUi() {
    const sheet = activeSheet();
    if (!sheet) return;
    els.sheetDropdownLabel.textContent = sheetSummaryLine(sheet);
    syncExportedBadgeUi(sheet);
    const activeLine = els.sheetList.querySelector('.sheet-item.active .sheet-item-line');
    if (activeLine) {
      const line = sheetSummaryLine(sheet);
      activeLine.textContent = line;
      activeLine.setAttribute('title', line);
    }
  }

  function syncLookupFailBanner() {
    if (!els.lookupFailBanner) return;
    const sheet = activeSheet();
    const failed = sheet ? sheet.words.filter((w) => w && w.lookupFailed) : [];
    if (!failed.length) {
      els.lookupFailBanner.classList.add('hidden');
      els.lookupFailBanner.textContent = '';
      return;
    }
    const sample = failed
      .slice(0, 3)
      .map((w) => w.word)
      .join('、');
    const more = failed.length > 3 ? `等 ${failed.length} 个` : `${failed.length} 个`;
    els.lookupFailBanner.textContent = `未查到：${sample}${failed.length > 3 ? ` ${more}` : `（${more}）`}，点击红色词条可修改`;
    els.lookupFailBanner.classList.remove('hidden');
  }

  function renderAll() {
    renderSheetList();
    syncEditorFromActive();
    renderSheetPreview();
    syncLookupFailBanner();
  }

  function switchSheet(id) {
    if (!sheets.some((s) => s.id === id)) return;
    activeSheetId = id;
    hideCandidate();
    setDropdownOpen(false);
    renderAll();
    schedulePersist();
  }

  function newSheet(kind) {
    const sheet = createSheet(kind);
    sheets.unshift(sheet);
    activeSheetId = sheet.id;
    hideCandidate();
    setDropdownOpen(true);
    renderAll();
    schedulePersist();
    if (els.listTitleInput && !els.listTitleInput.disabled) {
      els.listTitleInput.focus();
      els.listTitleInput.select();
    } else {
      els.wordInput.focus();
    }
  }

  function deleteSheetById(id) {
    const sheet = sheets.find((s) => s.id === id);
    if (!sheet) return;
    if (!confirm(`确定删除「${sheetListTitle(sheet)}」？此操作不可恢复。`)) return;
    sheets = sheets.filter((s) => s.id !== id);
    if (activeSheetId === id) {
      activeSheetId = sheets[0] ? sheets[0].id : null;
      hideCandidate();
    }
    renderAll();
    schedulePersist();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, '&#39;');
  }

  window.__setPrintMode = (on) => {
    document.body.classList.toggle('print-mode', Boolean(on));
  };

  window.__prepareExport = (opts = {}) => {
    const sheet = activeSheet();
    if (!sheet) return;
    const words = opts.shuffle ? shuffleCopy(sheet.words) : sheet.words.slice();
    document.body.classList.add('print-mode');
    renderSheetPreview({
      words,
      includeAnswerPage: Boolean(opts.answerPage),
      hideNav: true,
    });
  };

  window.__finishExport = () => {
    document.body.classList.remove('print-mode');
    cleanupMeasureRoots();
    renderSheetPreview();
  };

  async function exportCurrentPdf() {
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) {
      setStatus(els.exportStatus, '请先添加单词', 'error');
      return;
    }
    readSettingsFromUi();
    els.exportPdfBtn.disabled = true;
    setStatus(els.exportStatus, '正在导出…', 'muted');
    try {
      const paper = currentPaper();
      const res = await window.api.exportPdf({
        kind: sheet.kind,
        fileBase: sheetPrintTitle(sheet),
        paperSize: paper.id,
        pageWidthMm: paper.widthMm,
        pageHeightMm: paper.heightMm,
        shuffle: Boolean(settings.exportShuffle),
        answerPage: Boolean(settings.exportAnswerPage),
      });
      if (res.canceled) setStatus(els.exportStatus, '已取消', 'muted');
      else if (res.ok) {
        sheet.pdfExported = true;
        renderSheetList();
        schedulePersist();
        setStatus(els.exportStatus, `已导出：${res.path}`, 'muted');
      } else setStatus(els.exportStatus, `导出失败：${res.error || '未知错误'}`, 'error');
    } catch (err) {
      setStatus(els.exportStatus, `导出失败：${err.message || err}`, 'error');
    } finally {
      els.exportPdfBtn.disabled = false;
    }
  }

  async function exportCurrentCsv() {
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) {
      setStatus(els.exportStatus, '请先添加单词', 'error');
      return;
    }
    readSettingsFromUi();
    let flags = csvFlagsFromSettings();
    if (settings.exportCsvConfirmDialog) {
      flags = await askCsvExportColumns();
      if (!flags) {
        setStatus(els.exportStatus, '已取消', 'muted');
        return;
      }
    }
    const columns = csvColumnsFromFlags(flags);
    if (!columns.length) {
      setStatus(els.exportStatus, '请至少勾选一列再导出', 'error');
      return;
    }
    try {
      const res = await window.api.exportCsv({
        fileBase: sheetPrintTitle(sheet),
        columns,
        rows: sheet.words.map((w) => ({
          word: w.word || '',
          phoneticUs: w.phoneticUs || w.phonetic || '',
          phoneticUk: w.phoneticUk || '',
          meaning: w.meaning || '',
        })),
      });
      if (res.canceled) setStatus(els.exportStatus, '已取消', 'muted');
      else if (res.ok) setStatus(els.exportStatus, `CSV 已导出：${res.path}`, 'muted');
      else setStatus(els.exportStatus, `导出失败：${res.error || '未知错误'}`, 'error');
    } catch (err) {
      setStatus(els.exportStatus, `导出失败：${err.message || err}`, 'error');
    }
  }

  function setImportButtonsDisabled(disabled) {
    if (els.importFileBtn) els.importFileBtn.disabled = disabled;
    if (els.importClipboardBtn) els.importClipboardBtn.disabled = disabled;
  }

  /**
   * @param {{ rows: {word:string}[], suggestedTitle?: string, path?: string }} payload
   */
  async function runWordImport(payload) {
    if (csvImporting) return;
    const rows = Array.isArray(payload.rows) ? payload.rows : [];
    const words = rows.map((r) => String(r.word || '').trim()).filter(Boolean);
    if (!words.length) {
      setStatus(els.exportStatus, '没有可导入的单词', 'error');
      return;
    }

    readSettingsFromUi();
    const needEn = Boolean(settings.needEn);
    const needZh = Boolean(settings.needZh);
    const selectMeanings = Boolean(settings.importSelectMeanings);
    if (!needEn && !needZh) {
      setStatus(els.exportStatus, '请至少勾选英汉或英英后再导入', 'error');
      return;
    }

    const mode = confirm(
      `将导入 ${words.length} 个词条（音标/释义自动查询）。\n\n确定 = 新建一张记忆纸\n取消 = 追加到当前记忆纸`
    );
    let sheet;
    if (mode) {
      sheet = createSheet('normal');
      if (payload.suggestedTitle) {
        sheet.title = String(payload.suggestedTitle).slice(0, 80);
        sheet.printTitle = sheet.title;
      }
      sheets.unshift(sheet);
      activeSheetId = sheet.id;
    } else {
      sheet = activeSheet();
      if (!sheet) {
        sheet = createSheet('normal');
        sheets.unshift(sheet);
        activeSheetId = sheet.id;
      }
    }

    csvImporting = true;
    setImportButtonsDisabled(true);
    if (selectMeanings && els.cancelCandidateBtn) {
      els.cancelCandidateBtn.textContent = '跳过';
    }

    let okCount = 0;
    let failCount = 0;
    let skipCount = 0;
    const total = words.length;

    try {
      for (let i = 0; i < total; i++) {
        const word = words[i];
        sheet = activeSheet() || sheet;
        setStatus(els.exportStatus, `导入中 ${i + 1}/${total}`, 'muted');

        let lookupRes = null;
        try {
          lookupRes = await window.api.lookupWord({
            word,
            needEn,
            needZh,
            dictSource: settings.dictSource,
            localDictPath: settings.localDictPath,
            localDictFallbackOnline: settings.localDictFallbackOnline,
          });
        } catch (err) {
          lookupRes = { ok: false, error: String(err && err.message ? err.message : err) };
        }

        const data =
          lookupRes && lookupRes.ok
            ? lookupRes
            : {
                word,
                phoneticUs: '',
                phoneticUk: '',
                audioUs: '',
                audioUk: '',
                meaningsEn: [],
                meaningsZh: [],
              };
        const lookupOk = Boolean(lookupRes && lookupRes.ok);

        if (selectMeanings) {
          lastLookupWord = word.toLowerCase();
          els.wordInput.value = word;
          showCandidate(data, { needEn, needZh });
          setStatus(
            els.lookupStatus,
            lookupOk
              ? `导入 ${i + 1}/${total}：勾选释义后加入，或点「跳过」`
              : `导入 ${i + 1}/${total}：未查到，可手填或跳过`,
            lookupOk ? undefined : 'error'
          );
          const choice = await waitForImportChoice();
          if (choice === 'added') {
            const added = sheet.words[sheet.words.length - 1];
            if (added && String(added.word || '').toLowerCase() === word.toLowerCase()) {
              added.lookupFailed = !lookupOk && !String(added.meaning || '').trim();
            }
            if (lookupOk) okCount += 1;
            else failCount += 1;
          } else {
            skipCount += 1;
            hideCandidate();
          }
        } else {
          const phonetics = phoneticsFromLookup(data);
          const meaning = buildMeaningFromLookup(data, { needEn, needZh });
          sheet.words.push({
            id: uid('w'),
            word,
            phoneticUs: phonetics.phoneticUs,
            phoneticUk: phonetics.phoneticUk,
            phonetic: '',
            meaning,
            lookupFailed: !lookupOk || !String(meaning || '').trim(),
            createdAt: new Date().toISOString(),
          });
          if (lookupOk) okCount += 1;
          else failCount += 1;
        }
      }

      noteSheetContentChanged(sheet);
      if (!selectMeanings) hideCandidate();
      renderAll();
      schedulePersist();

      const parts = [`成功 ${okCount}`];
      if (failCount) parts.push(`未查到 ${failCount}`);
      if (skipCount) parts.push(`跳过 ${skipCount}`);
      setStatus(
        els.exportStatus,
        `导入完成：${parts.join(' · ')}${payload.path ? ` · ${payload.path}` : ''}`,
        failCount && !okCount ? 'error' : 'muted'
      );
    } finally {
      csvImporting = false;
      importChoiceResolver = null;
      setImportButtonsDisabled(false);
      if (els.cancelCandidateBtn) els.cancelCandidateBtn.textContent = '取消';
    }
  }

  async function importWordsFromFile() {
    if (csvImporting) return;
    try {
      const res = await window.api.importWordsFile();
      if (res.canceled) {
        setStatus(els.exportStatus, '已取消', 'muted');
        return;
      }
      if (!res.ok) {
        setStatus(els.exportStatus, `导入失败：${res.error || '未知错误'}`, 'error');
        return;
      }
      await runWordImport(res);
    } catch (err) {
      setStatus(els.exportStatus, `导入失败：${err.message || err}`, 'error');
    }
  }

  async function importWordsFromClipboard() {
    if (csvImporting) return;
    try {
      const text = await navigator.clipboard.readText();
      if (!String(text || '').trim()) {
        setStatus(els.exportStatus, '剪贴板为空', 'error');
        return;
      }
      const res = await window.api.parseWordsText(text);
      if (!res.ok) {
        setStatus(els.exportStatus, `导入失败：${res.error || '未知错误'}`, 'error');
        return;
      }
      await runWordImport(res);
    } catch (err) {
      setStatus(
        els.exportStatus,
        `无法读取剪贴板：${err.message || err}（请检查权限）`,
        'error'
      );
    }
  }

  function handleMenuAction(payload) {
    const action = payload && payload.action;
    if (action === 'new-sheet') {
      newSheet('normal');
      return;
    }
    if (action === 'import-file') {
      importWordsFromFile();
      return;
    }
    if (action === 'import-clipboard') {
      importWordsFromClipboard();
      return;
    }
    if (action === 'save') {
      readSettingsFromUi();
      persist().then(() => setStatus(els.saveStatus, '已保存', 'muted'));
      return;
    }
    if (action === 'export-pdf') {
      exportCurrentPdf();
      return;
    }
    if (action === 'export-csv') {
      exportCurrentCsv();
      return;
    }
    if (action === 'focus-lookup') {
      els.wordInput.focus();
      els.wordInput.select();
      return;
    }
    if (action === 'refresh-preview') {
      renderAll();
      setStatus(els.saveStatus, '预览已刷新', 'muted');
    }
  }

  // events
  els.newNormalBtn.addEventListener('click', () => newSheet('normal'));
  els.newHardBtn.addEventListener('click', () => newSheet('hard'));
  els.newSpellBtn.addEventListener('click', () => newSheet('spell'));
  els.sheetDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDropdownOpen(!els.sheetDropdown.classList.contains('open'));
  });
  els.sheetList.addEventListener('click', (e) => {
    const delBtn = e.target.closest('button[data-sheet-act="del"]');
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      deleteSheetById(delBtn.getAttribute('data-id'));
      return;
    }
    const item = e.target.closest('.sheet-item');
    if (!item || item.classList.contains('active')) return;
    switchSheet(item.dataset.id);
  });

  els.listTitleInput.addEventListener('input', (e) => {
    if (e.isComposing || titleInputComposing) return;
    const sheet = activeSheet();
    if (!sheet) return;
    sheet.title = els.listTitleInput.value;
    refreshSheetNameUi();
    schedulePersist();
  });
  els.printTitleInput.addEventListener('input', (e) => {
    if (e.isComposing || titleInputComposing) return;
    const sheet = activeSheet();
    if (!sheet) return;
    sheet.printTitle = els.printTitleInput.value;
    noteSheetContentChanged(sheet);
    schedulePrintTitlePreview();
    schedulePersist();
  });
  [els.listTitleInput, els.printTitleInput].forEach((input) => {
    input.addEventListener('focus', () => setDropdownOpen(false));
    input.addEventListener('compositionstart', () => {
      titleInputComposing = true;
    });
    input.addEventListener('compositionend', () => {
      titleInputComposing = false;
      const sheet = activeSheet();
      if (!sheet) return;
      if (input === els.listTitleInput) {
        sheet.title = els.listTitleInput.value;
        refreshSheetNameUi();
      } else {
        sheet.printTitle = els.printTitleInput.value;
        noteSheetContentChanged(sheet);
        schedulePrintTitlePreview();
      }
      schedulePersist();
    });
    input.addEventListener('keydown', (e) => {
      if (e.isComposing || titleInputComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        els.wordInput.focus();
      }
    });
    input.addEventListener('blur', () => {
      titleInputComposing = false;
      if (input === els.printTitleInput && printTitlePreviewTimer) {
        clearTimeout(printTitlePreviewTimer);
        printTitlePreviewTimer = null;
        renderSheetPreview();
      }
    });
  });
  document.addEventListener('click', (e) => {
    if (!els.sheetDropdown.contains(e.target)) setDropdownOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      if (els.settingsDialog && els.settingsDialog.open) closeSettings();
      if (els.csvExportDialog && els.csvExportDialog.open) {
        try {
          els.csvExportDialog.close('cancel');
        } catch {
          els.csvExportDialog.removeAttribute('open');
        }
      }
      if (isCandidateOpen() && !csvImporting) hideCandidate();
    }
  });

  function isCandidateOpen() {
    return !els.candidateBox.classList.contains('hidden');
  }

  els.lookupBtn.addEventListener('click', lookup);
  els.wordInput.addEventListener('keydown', (e) => {
    if (isImeComposingKey(e)) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      onWordInputEnter();
    }
  });
  [els.editWord, els.editPhoneticUs, els.editPhoneticUk, els.editMeaning].forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if (isImeComposingKey(e)) return;
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (isCandidateOpen()) addCurrentWord();
      }
    });
  });
  // 侧栏输入：点击时确保可编辑（避免偶发焦点被预览区抢走）
  [els.wordInput, els.editWord, els.editPhoneticUs, els.editPhoneticUk, els.editMeaning].forEach(
    (el) => {
      if (!el) return;
      el.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        if (document.activeElement !== el) {
          try {
            el.focus({ preventScroll: true });
          } catch {
            el.focus();
          }
        }
      });
    }
  );
  els.clearZhChoicesBtn.addEventListener('click', clearZhChoices);
  els.addWordBtn.addEventListener('click', addCurrentWord);
  els.cancelCandidateBtn.addEventListener('click', () => {
    hideCandidate();
    if (resolveImportChoice('skip')) {
      setStatus(els.lookupStatus, '已跳过');
      return;
    }
    setStatus(els.lookupStatus, '');
  });
  els.editMeaning.addEventListener('input', () => {
    meaningManual = true;
  });
  if (els.playUsBtn) els.playUsBtn.addEventListener('click', () => playPronunciation('us'));
  if (els.playUkBtn) els.playUkBtn.addEventListener('click', () => playPronunciation('uk'));
  if (els.openSettingsBtn) els.openSettingsBtn.addEventListener('click', openSettings);
  if (els.settingsDialog) {
    els.settingsDialog.addEventListener('close', () => {
      onSettingsChange(true);
    });
  }

  function onSettingsChange(rerenderPreview = true, { affectsPdf = false } = {}) {
    if (!els.useUsToggle.checked && !els.useUkToggle.checked) {
      els.useUsToggle.checked = true;
    }
    syncPhoneticFieldsVisibility();
    syncPhoneticAlignClass();
    readSettingsFromUi();
    if (affectsPdf) noteLayoutSettingsChanged();
    if (rerenderPreview) renderSheetPreview();
    schedulePersist();
  }

  function onSourceToggleChange() {
    if (!els.needZhToggle.checked && !els.needEnToggle.checked) {
      els.needZhToggle.checked = true;
    }
    onSettingsChange(false, { affectsPdf: false });
  }

  els.needZhToggle.addEventListener('change', onSourceToggleChange);
  els.needEnToggle.addEventListener('change', onSourceToggleChange);
  function onPrintMeaningToggleChange(sourceEl) {
    applyPrintMeaningFromToggle(sourceEl.checked);
  }
  els.printMeaningToggle.addEventListener('change', () => onPrintMeaningToggleChange(els.printMeaningToggle));
  if (els.settingsPrintMeaningToggle) {
    els.settingsPrintMeaningToggle.addEventListener('change', () =>
      onPrintMeaningToggleChange(els.settingsPrintMeaningToggle)
    );
  }

  function bindPhoneticPair(settingsEl, quickEl) {
    if (!settingsEl) return;
    settingsEl.addEventListener('change', () => {
      if (quickEl) quickEl.checked = settingsEl.checked;
      onSettingsChange(true, { affectsPdf: true });
    });
    if (quickEl) {
      quickEl.addEventListener('change', () => {
        settingsEl.checked = quickEl.checked;
        onSettingsChange(true, { affectsPdf: true });
      });
    }
  }
  bindPhoneticPair(els.useUsToggle, els.quickUseUsToggle);
  bindPhoneticPair(els.useUkToggle, els.quickUseUkToggle);
  bindPhoneticPair(els.markAccentToggle, els.quickMarkAccentToggle);
  bindPhoneticPair(els.phoneticLeftToggle, els.quickPhoneticLeftToggle);

  if (els.toggleQuickSettingsBtn) {
    els.toggleQuickSettingsBtn.addEventListener('click', () => {
      if (settings.showHomeQuickSettings === false) return;
      const expanded = els.toggleQuickSettingsBtn.getAttribute('aria-expanded') !== 'false';
      const next = !expanded;
      els.toggleQuickSettingsBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if (els.quickSettingsBody) els.quickSettingsBody.classList.toggle('hidden', !next);
    });
  }
  if (els.showHomeQuickSettingsToggle) {
    els.showHomeQuickSettingsToggle.addEventListener('change', () => {
      settings.showHomeQuickSettings = els.showHomeQuickSettingsToggle.checked;
      // 重新打开时默认展开
      if (settings.showHomeQuickSettings && els.toggleQuickSettingsBtn) {
        els.toggleQuickSettingsBtn.setAttribute('aria-expanded', 'true');
      }
      syncHomeQuickSettingsVisibility();
      schedulePersist();
    });
  }
  if (els.defaultMeaningCountInput) {
    els.defaultMeaningCountInput.addEventListener('change', () => onSettingsChange(false));
  }
  if (els.paperSizeSelect) {
    els.paperSizeSelect.addEventListener('change', () => {
      // 从预设切到自定义时，用当前预设尺寸作为起点
      if (els.paperSizeSelect.value === 'Custom' && settings.paperSize !== 'Custom') {
        const preset = PAPER_SIZES[normalizePaperSize(settings.paperSize)];
        if (preset && els.customPaperWidthInput && els.customPaperHeightInput) {
          els.customPaperWidthInput.value = String(preset.widthMm);
          els.customPaperHeightInput.value = String(preset.heightMm);
        }
      }
      onSettingsChange(true, { affectsPdf: true });
    });
  }
  if (els.customPaperWidthInput) {
    els.customPaperWidthInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.customPaperHeightInput) {
    els.customPaperHeightInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.columnCountSelect) {
    els.columnCountSelect.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.wordFontSizeInput) {
    els.wordFontSizeInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.pageMarginXInput) {
    els.pageMarginXInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.pageMarginYInput) {
    els.pageMarginYInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }

  els.pagePrevBtn.addEventListener('click', () => scrollToPreviewPage(previewPageIndex - 1));
  els.pageNextBtn.addEventListener('click', () => scrollToPreviewPage(previewPageIndex + 1));

  els.sheet.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (btn) {
      const id = btn.getAttribute('data-id');
      const act = btn.getAttribute('data-act');
      if (act === 'del') removeWord(id);
      if (act === 'up') moveWord(id, -1);
      if (act === 'down') moveWord(id, 1);
      return;
    }
    const entry = e.target.closest('.entry[data-word-id]');
    if (entry) beginEditWord(entry.getAttribute('data-word-id'));
  });

  els.clearAllBtn.addEventListener('click', () => {
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) return;
    if (!confirm('确定清空当前记忆纸的全部词条？')) return;
    sheet.words = [];
    noteSheetContentChanged(sheet);
    hideCandidate();
    renderAll();
    schedulePersist();
  });

  els.exportPdfBtn.addEventListener('click', () => exportCurrentPdf());
  if (els.exportCsvBtn) els.exportCsvBtn.addEventListener('click', () => exportCurrentCsv());
  if (els.importFileBtn) els.importFileBtn.addEventListener('click', () => importWordsFromFile());
  if (els.importClipboardBtn) els.importClipboardBtn.addEventListener('click', () => importWordsFromClipboard());
  if (els.importSelectMeaningsToggle) {
    els.importSelectMeaningsToggle.addEventListener('change', () => onSettingsChange(false));
  }

  if (els.dictSourceSelect) {
    els.dictSourceSelect.addEventListener('change', () => {
      syncLocalDictFieldsVisibility();
      readSettingsFromUi();
      schedulePersist();
    });
  }
  if (els.chooseLocalDictBtn) {
    els.chooseLocalDictBtn.addEventListener('click', async () => {
      try {
        const res = await window.api.chooseLocalDict();
        if (!res || res.canceled || !res.ok) return;
        if (els.localDictPathInput) els.localDictPathInput.value = res.path || '';
        if (els.dictSourceSelect) els.dictSourceSelect.value = 'local';
        syncLocalDictFieldsVisibility();
        readSettingsFromUi();
        schedulePersist();
        setStatus(els.lookupStatus, `已选择本地词库：${res.path}`);
      } catch (err) {
        setStatus(els.lookupStatus, `选择失败：${err.message || err}`, 'error');
      }
    });
  }
  if (els.localDictFallbackToggle) {
    els.localDictFallbackToggle.addEventListener('change', () => {
      readSettingsFromUi();
      schedulePersist();
    });
  }
  const onExportOptChange = () => {
    readSettingsFromUi();
    schedulePersist();
  };
  if (els.exportShuffleToggle) els.exportShuffleToggle.addEventListener('change', onExportOptChange);
  if (els.exportAnswerPageToggle) {
    els.exportAnswerPageToggle.addEventListener('change', onExportOptChange);
  }
  [
    els.exportCsvWordToggle,
    els.exportCsvPhoneticUkToggle,
    els.exportCsvPhoneticUsToggle,
    els.exportCsvMeaningToggle,
    els.exportCsvConfirmDialogToggle,
  ].forEach((el) => {
    if (el) el.addEventListener('change', onExportOptChange);
  });

  if (window.api && typeof window.api.onMenuAction === 'function') {
    window.api.onMenuAction(handleMenuAction);
  }

  window.addEventListener('beforeunload', () => {
    readSettingsFromUi();
  });

  async function applyLoadedStore(store) {
    const rawSheets = Array.isArray(store.sheets) ? store.sheets : [];
    const needsMigrate = rawSheets.some((s) => s && typeof s.printTitle !== 'string');
    sheets = rawSheets.map((s) => normalizeSheet(s));
    activeSheetId = store.activeSheetId || (sheets[0] && sheets[0].id) || null;
    settings = { ...settings, ...(store.settings || {}) };
    applySettingsToUi();
    if (!sheets.length) {
      const first = createSheet('normal');
      sheets = [first];
      activeSheetId = first.id;
      await persist();
    } else if (needsMigrate) {
      await persist();
    }
    renderAll();
  }

  async function init() {
    try {
      const result = await window.api.loadData();
      const store = result && result.store ? result.store : result;
      const dataPath = (result && result.path) || '';

      if (result && result.ok === false) {
        allowPersist = false;
        const bak = result.backupPath ? `\n备份：${result.backupPath}` : '';
        const msg =
          `数据文件无法读取，未写入覆盖。\n路径：${result.path || dataPath}\n原因：${result.error || '未知'}${bak}\n\n是否清空并新建空库？`;
        if (confirm(msg)) {
          const reset = await window.api.resetData();
          allowPersist = true;
          await applyLoadedStore((reset && reset.store) || emptyClientStore());
          setStatus(els.saveStatus, '已重建空数据', 'muted');
        } else {
          sheets = [];
          activeSheetId = null;
          applySettingsToUi();
          renderAll();
          setStatus(els.saveStatus, '数据损坏，未加载（可退出后修复文件）', 'error');
        }
      } else {
        allowPersist = true;
        await applyLoadedStore(store || emptyClientStore());
        const t = store && store.updatedAt ? new Date(store.updatedAt).toLocaleString() : '';
        setStatus(els.saveStatus, t ? `已加载 · ${t}` : '就绪', 'muted');
      }
    } catch (err) {
      allowPersist = true;
      setStatus(els.saveStatus, `加载失败：${err.message || err}`, 'error');
      const first = createSheet('normal');
      sheets = [first];
      activeSheetId = first.id;
      applySettingsToUi();
      renderAll();
    }
    els.wordInput.focus();
  }

  function emptyClientStore() {
    return { sheets: [], activeSheetId: null, settings: { ...settings }, updatedAt: null };
  }

  init();
})();
