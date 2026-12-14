(() => {
  const { normalizeLocale, t, msg, createDocumentLocalizer } = window.vocabI18n;
  const localizeDocument = createDocumentLocalizer(document);
  const interfaceLanguageSelect = document.getElementById('interfaceLanguageSelect');
  const startupLanguageDialog = document.getElementById('startupLanguageDialog');

  const els = {
    sheetDropdown: document.getElementById('sheetDropdown'),
    sheetDropdownBtn: document.getElementById('sheetDropdownBtn'),
    sheetDropdownLabel: document.getElementById('sheetDropdownLabel'),
    sheetExportedBadge: document.getElementById('sheetExportedBadge'),
    sheetDropdownMenu: document.getElementById('sheetDropdownMenu'),
    sheetList: document.getElementById('sheetList'),
    newSheetMenu: document.getElementById('newSheetMenu'),
    newSheetMenuBtn: document.getElementById('newSheetMenuBtn'),
    newSheetMenuPanel: document.getElementById('newSheetMenuPanel'),
    newNormalBtn: document.getElementById('newNormalBtn'),
    newHardBtn: document.getElementById('newHardBtn'),
    listTitleInput: document.getElementById('listTitleInput'),
    printTitleInput: document.getElementById('printTitleInput'),
    printMeaningToggleLabel: document.getElementById('printMeaningToggleLabel'),
    wordInput: document.getElementById('wordInput'),
    lookupBtn: document.getElementById('lookupBtn'),
    needZhToggle: document.getElementById('needZhToggle'),
    needEnToggle: document.getElementById('needEnToggle'),
    lookupStatus: document.getElementById('lookupStatus'),
    duplicateStatus: document.getElementById('duplicateStatus'),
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
    titleFontSizeInput: document.getElementById('titleFontSizeInput'),
    legendFontSizeInput: document.getElementById('legendFontSizeInput'),
    legendTextInput: document.getElementById('legendTextInput'),
    checkBoxSizeInput: document.getElementById('checkBoxSizeInput'),
    checkBoxGapInput: document.getElementById('checkBoxGapInput'),
    resetSettingsDefaultsBtn: document.getElementById('resetSettingsDefaultsBtn'),
    pageMarginXInput: document.getElementById('pageMarginXInput'),
    pageMarginYInput: document.getElementById('pageMarginYInput'),
    wordFilterInput: document.getElementById('wordFilterInput'),
    wordFilterMeta: document.getElementById('wordFilterMeta'),
    wordSortSelect: document.getElementById('wordSortSelect'),
    applyWordSortBtn: document.getElementById('applyWordSortBtn'),
    copySheetBtn: document.getElementById('copySheetBtn'),
    sheetActionsMenu: document.getElementById('sheetActionsMenu'),
    sheetActionsBtn: document.getElementById('sheetActionsBtn'),
    sheetActionsPanel: document.getElementById('sheetActionsPanel'),
    mergeSheetBtn: document.getElementById('mergeSheetBtn'),
    mergeSourceSelect: document.getElementById('mergeSourceSelect'),
    sheetSortSelect: document.getElementById('sheetSortSelect'),
    importModeSelect: document.getElementById('importModeSelect'),
    importModeSelectSettings: document.getElementById('importModeSelectSettings'),
    settingsSearchInput: document.getElementById('settingsSearchInput'),
    localDictEmpty: document.getElementById('localDictEmpty'),
    openEcdictBtn2: document.getElementById('openEcdictBtn2'),
    importMenu: document.getElementById('importMenu'),
    importMenuBtn: document.getElementById('importMenuBtn'),
    importMenuPanel: document.getElementById('importMenuPanel'),
    retryFailedImportBtn: document.getElementById('retryFailedImportBtn'),
    cancelImportBtn: document.getElementById('cancelImportBtn'),
    undoBtn: document.getElementById('undoBtn'),
    presetDefaultBtn: document.getElementById('presetDefaultBtn'),
    dailyPresetFields: document.getElementById('dailyPresetFields'),
    presetExamBtn: document.getElementById('presetExamBtn'),
    presetDailyBtn: document.getElementById('presetDailyBtn'),
    presetSpellingBtn: document.getElementById('presetSpellingBtn'),
    sheetStatsMeta: document.getElementById('sheetStatsMeta'),
    defaultExportDirInput: document.getElementById('defaultExportDirInput'),
    chooseExportDirBtn: document.getElementById('chooseExportDirBtn'),
    exportAskPathToggle: document.getElementById('exportAskPathToggle'),
    openEcdictBtn: document.getElementById('openEcdictBtn'),
    dictSourceSelect: document.getElementById('dictSourceSelect'),
    onlineProviderSelect: document.getElementById('onlineProviderSelect'),
    onlineProviderField: document.getElementById('onlineProviderField'),
    customApiNameInput: document.getElementById('customApiNameInput'),
    customApiUrlInput: document.getElementById('customApiUrlInput'),
    addCustomApiBtn: document.getElementById('addCustomApiBtn'),
    cancelCustomApiBtn: document.getElementById('cancelCustomApiBtn'),
    customOnlineApiPanel: document.getElementById('customOnlineApiPanel'),
    customOnlineApiList: document.getElementById('customOnlineApiList'),
    settingsDragHandle: document.getElementById('settingsDragHandle'),
    settingsNav: document.getElementById('settingsNav'),

    titleFontSelect: document.getElementById('titleFontSelect'),
    wordFontSelect: document.getElementById('wordFontSelect'),
    meaningFontSelect: document.getElementById('meaningFontSelect'),
    importCustomFontBtn: document.getElementById('importCustomFontBtn'),
    customFontList: document.getElementById('customFontList'),
    localDictFields: document.getElementById('localDictFields'),
    localDictPathInput: document.getElementById('localDictPathInput'),
    chooseLocalDictBtn: document.getElementById('chooseLocalDictBtn'),
    localDictFallbackToggle: document.getElementById('localDictFallbackToggle'),
    exportShuffleToggle: document.getElementById('exportShuffleToggle'),
    exportAnswerPageToggle: document.getElementById('exportAnswerPageToggle'),
    exportBlankWordsToggle: document.getElementById('exportBlankWordsToggle'),
    exportBlankPracticePagesInput: document.getElementById('exportBlankPracticePagesInput'),
    settingsBlankPracticePagesInput: document.getElementById('settingsBlankPracticePagesInput'),
    exportChunkSizeInput: document.getElementById('exportChunkSizeInput'),
    exportChunkColsSelect: document.getElementById('exportChunkColsSelect'),
    collectHardBtn: document.getElementById('collectHardBtn'),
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
    settingsDialog: document.getElementById('settingsDialog'),
    exportPdfBtn: document.getElementById('exportPdfBtn'),
    pdfOptionsMenu: document.getElementById('pdfOptionsMenu'),
    pdfOptionsBtn: document.getElementById('pdfOptionsBtn'),
    pdfOptionsPanel: document.getElementById('pdfOptionsPanel'),
    pdfPresetsMenu: document.getElementById('pdfPresetsMenu'),
    pdfPresetsBtn: document.getElementById('pdfPresetsBtn'),
    pdfPresetsPanel: document.getElementById('pdfPresetsPanel'),
    exportCsvBtn: document.getElementById('exportCsvBtn'),
    importFileBtn: document.getElementById('importFileBtn'),
    importClipboardBtn: document.getElementById('importClipboardBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    exportStatus: document.getElementById('appStatus'),
    saveStatus: document.getElementById('saveStatus'),
    welcomeDialog: document.getElementById('welcomeDialog'),
    welcomeSampleBtn: document.getElementById('welcomeSampleBtn'),
    welcomeStartBtn: document.getElementById('welcomeStartBtn'),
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

  const FONT_STACKS = {
    sheet: '"Georgia", "Times New Roman", "Songti SC", "SimSun", serif',
    georgia: '"Georgia", "Times New Roman", serif',
    times: '"Times New Roman", "Times", "SimSun", serif',
    arial: 'Arial, "Helvetica Neue", Helvetica, "Microsoft YaHei", sans-serif',
    calibri: 'Calibri, "Segoe UI", "Microsoft YaHei", sans-serif',
    yahei: '"Microsoft YaHei", "PingFang SC", sans-serif',
    simsun: '"SimSun", "Songti SC", "STSong", serif',
    simhei: '"SimHei", "Heiti SC", "Microsoft YaHei", sans-serif',
    kaiti: '"KaiTi", "STKaiti", "Kaiti SC", serif',
    fangsong: '"FangSong", "STFangsong", serif',
    consolas: 'Consolas, "Courier New", monospace',
  };

  const BUILTIN_FONT_OPTIONS = [
    { value: 'sheet', label: '混合衬线' },
    { value: 'georgia', label: 'Georgia' },
    { value: 'times', label: 'Times New Roman' },
    { value: 'arial', label: 'Arial' },
    { value: 'calibri', label: 'Calibri' },
    { value: 'yahei', label: '微软雅黑' },
    { value: 'simsun', label: '宋体' },
    { value: 'simhei', label: '黑体' },
    { value: 'kaiti', label: '楷体' },
    { value: 'fangsong', label: '仿宋' },
    { value: 'consolas', label: 'Consolas' },
  ];

  /** @type {{ id: string, family: string, fileName: string, format?: string, url?: string }[]} */
  let customFontsResolved = [];

  function customFontKey(id) {
    return `custom:${String(id || '').trim()}`;
  }

  function normalizeCustomFonts(list) {
    if (!Array.isArray(list)) return [];
    const out = [];
    const seen = new Set();
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || '').trim();
      const fileName = pathBasenameSafe(item.fileName);
      const family = String(item.family || '').trim() || fileName || 'Custom Font';
      if (!id || !fileName || seen.has(id)) continue;
      seen.add(id);
      out.push({
        id,
        family,
        fileName,
        format: String(item.format || '').trim() || undefined,
      });
    }
    return out;
  }

  function pathBasenameSafe(name) {
    return String(name || '')
      .replace(/^.*[/\\]/, '')
      .trim();
  }

  function findCustomFont(value) {
    const raw = String(value || '');
    const id = raw.startsWith('custom:') ? raw.slice(7) : '';
    if (!id) return null;
    return (
      customFontsResolved.find((f) => f.id === id) ||
      normalizeCustomFonts(settings.customFonts).find((f) => f.id === id) ||
      null
    );
  }

  function normalizeFontFamily(value, fallback = 'sheet') {
    let key = String(value || fallback).trim();
    const lower = key.toLowerCase();
    // 旧版 default → 混合衬线；产品默认标题/单词另见 settings
    if (lower === 'default') key = 'sheet';
    else key = lower;
    if (Object.prototype.hasOwnProperty.call(FONT_STACKS, key)) return key;
    if (findCustomFont(String(value || ''))) {
      const raw = String(value || '');
      return raw.startsWith('custom:') ? raw : customFontKey(raw);
    }
    return fallback;
  }

  function quoteCssFontFamily(name) {
    const safe = String(name || 'Custom Font').replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return `"${safe}"`;
  }

  function fontStack(value, fallback = 'sheet') {
    const key = normalizeFontFamily(value, fallback);
    if (FONT_STACKS[key]) return FONT_STACKS[key];
    const custom = findCustomFont(key);
    if (custom) return `${quoteCssFontFamily(custom.family)}, "Microsoft YaHei", sans-serif`;
    return FONT_STACKS[fallback] || FONT_STACKS.sheet;
  }

  function ensureCustomFontStyleEl() {
    let el = document.getElementById('custom-font-faces');
    if (!el) {
      el = document.createElement('style');
      el.id = 'custom-font-faces';
      document.head.appendChild(el);
    }
    return el;
  }

  function injectCustomFontFaces() {
    const rules = customFontsResolved
      .filter((f) => f.url && f.family)
      .map((f) => {
        const format = f.format ? ` format('${f.format}')` : '';
        return `@font-face{font-family:${quoteCssFontFamily(f.family)};src:url('${f.url}')${format};font-display:swap;}`;
      });
    ensureCustomFontStyleEl().textContent = rules.join('\n');
  }

  function rebuildFontSelects() {
    const selects = [
      { el: els.titleFontSelect, meaningDefault: false },
      { el: els.wordFontSelect, meaningDefault: false },
      { el: els.meaningFontSelect, meaningDefault: true },
    ];
    for (const { el, meaningDefault } of selects) {
      if (!el) continue;
      const current = el.value;
      el.innerHTML = '';
      for (const opt of BUILTIN_FONT_OPTIONS) {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent =
          meaningDefault && opt.value === 'sheet' ? t('默认（随纸面）') : t(opt.label);
        el.appendChild(option);
      }
      if (customFontsResolved.length) {
        const group = document.createElement('optgroup');
        group.label = t('已导入');
        for (const font of customFontsResolved) {
          const option = document.createElement('option');
          option.value = customFontKey(font.id);
          option.textContent = font.family;
          option.style.fontFamily = quoteCssFontFamily(font.family);
          group.appendChild(option);
        }
        el.appendChild(group);
      }
      const fallback = el === els.titleFontSelect ? 'simsun' : el === els.wordFontSelect ? 'times' : 'sheet';
      const next = normalizeFontFamily(current, fallback);
      el.value = next;
      if (el.value !== next) el.value = fallback;
    }
  }

  function renderCustomFontList() {
    if (!els.customFontList) return;
    els.customFontList.innerHTML = '';
    for (const font of customFontsResolved) {
      const li = document.createElement('li');
      li.className = 'custom-font-item';
      li.innerHTML = `
        <span class="font-name is-preview" style="font-family:${quoteCssFontFamily(font.family)}, sans-serif">${escapeHtml(
          font.family
        )}</span>
        <button type="button" class="btn sm ghost" data-remove-font="${escapeAttr(font.id)}">${t("移除")}</button>
      `;
      els.customFontList.appendChild(li);
    }
  }

  async function syncCustomFontsFromSettings() {
    settings.customFonts = normalizeCustomFonts(settings.customFonts);
    let resolved = [];
    try {
      const res = await window.api.resolveCustomFonts(settings.customFonts);
      if (res && res.ok && Array.isArray(res.fonts)) resolved = res.fonts;
    } catch {
      resolved = [];
    }
    customFontsResolved = resolved;
    // 丢弃磁盘上已不存在的记录
    const okIds = new Set(resolved.map((f) => f.id));
    settings.customFonts = settings.customFonts.filter((f) => okIds.has(f.id));
    settings.titleFontFamily = normalizeFontFamily(settings.titleFontFamily, 'simsun');
    settings.wordFontFamily = normalizeFontFamily(settings.wordFontFamily, 'times');
    settings.meaningFontFamily = normalizeFontFamily(settings.meaningFontFamily, 'sheet');
    injectCustomFontFaces();
    rebuildFontSelects();
    renderCustomFontList();
    if (els.titleFontSelect) els.titleFontSelect.value = settings.titleFontFamily;
    if (els.wordFontSelect) els.wordFontSelect.value = settings.wordFontFamily;
    if (els.meaningFontSelect) els.meaningFontSelect.value = settings.meaningFontFamily;
  }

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

  function normalizeOnlineProvider(value) {
    const raw = String(value || 'auto').trim();
    const v = raw.toLowerCase();
    if (v === 'youdao') return 'youdao';
    if (v === 'free-dictionary') return 'free-dictionary';
    if (raw.startsWith('custom:')) {
      const id = raw.slice('custom:'.length).trim();
      if (id && normalizeCustomOnlineApis(settings.customOnlineApis).some((a) => a.id === id)) {
        return `custom:${id}`;
      }
    }
    return 'auto';
  }

  function onlineProviderLabel(value) {
    const v = normalizeOnlineProvider(value);
    if (v === 'youdao') return t('有道');
    if (v === 'free-dictionary') return 'Free Dictionary';
    if (v.startsWith('custom:')) {
      const id = v.slice('custom:'.length);
      const api = normalizeCustomOnlineApis(settings.customOnlineApis).find((a) => a.id === id);
      return api ? api.name : t('自定义');
    }
    return t('自动');
  }

  function rebuildOnlineProviderSelect(preferred) {
    const sel = els.onlineProviderSelect;
    if (!sel) return;
    const current = normalizeOnlineProvider(
      preferred != null ? preferred : settings.onlineProvider || sel.value
    );
    const apis = normalizeCustomOnlineApis(settings.customOnlineApis);
    sel.innerHTML = '';
    const builtins = [
      { value: 'auto', label: t('自动（有道 + Free Dictionary）') },
      { value: 'youdao', label: t('有道') },
      { value: 'free-dictionary', label: 'Free Dictionary' },
    ];
    for (const opt of builtins) {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.label;
      sel.appendChild(option);
    }
    // 自定义接口直接出现在同一下拉列表中
    for (const api of apis) {
      const option = document.createElement('option');
      option.value = `custom:${api.id}`;
      option.textContent = msg`自定义 · ${api.name}`;
      sel.appendChild(option);
    }
    const addOpt = document.createElement('option');
    addOpt.value = '__add_custom__';
    addOpt.textContent = t('＋ 添加自定义接口…');
    sel.appendChild(addOpt);

    const next = normalizeOnlineProvider(current);
    sel.value = next;
    if (sel.value !== next) sel.value = 'auto';
    settings.onlineProvider = normalizeOnlineProvider(sel.value);
    syncCustomApiPanelVisibility(false);
  }

  function syncCustomApiPanelVisibility(forceShowAdd) {
    if (!els.customOnlineApiPanel) return;
    const show = Boolean(forceShowAdd);
    els.customOnlineApiPanel.classList.toggle('hidden', !show);
    if (!show && els.customApiNameInput) els.customApiNameInput.value = '';
    if (!show && els.customApiUrlInput) els.customApiUrlInput.value = '';
  }

  function renderCustomOnlineApiList() {
    if (!els.customOnlineApiList) return;
    const apis = normalizeCustomOnlineApis(settings.customOnlineApis);
    els.customOnlineApiList.innerHTML = '';
    // 仅在有自定义项时显示精简管理列表（下拉已可选）
    for (const api of apis) {
      const li = document.createElement('li');
      li.className = 'custom-online-api-item';
      li.innerHTML = `
        <div class="api-meta">
          <span class="api-name">${escapeHtml(api.name)}</span>
          <button type="button" class="btn sm ghost" data-remove-api="${escapeAttr(api.id)}">${t("移除")}</button>
        </div>
        <div class="api-url">${escapeHtml(api.urlTemplate)}</div>
      `;
      els.customOnlineApiList.appendChild(li);
    }
  }

  function setupSettingsDialogDrag() {
    const dialog = els.settingsDialog;
    const handle = els.settingsDragHandle || (dialog && dialog.querySelector('.settings-header'));
    if (!dialog || !handle) return;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxLeft = Math.max(8, window.innerWidth - dialog.offsetWidth - 8);
      const maxTop = Math.max(8, window.innerHeight - Math.min(dialog.offsetHeight, window.innerHeight - 16) - 8);
      const left = Math.min(maxLeft, Math.max(8, originLeft + dx));
      const top = Math.min(maxTop, Math.max(8, originTop + dy));
      dialog.style.left = `${left}px`;
      dialog.style.top = `${top}px`;
      dialog.style.right = 'auto';
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('button, a, input, select, textarea, label')) return;
      const rect = dialog.getBoundingClientRect();
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      originLeft = rect.left;
      originTop = rect.top;
      dialog.style.left = `${rect.left}px`;
      dialog.style.top = `${rect.top}px`;
      dialog.style.right = 'auto';
      handle.classList.add('is-dragging');
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      e.preventDefault();
    });
  }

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
    printPreset: null,
    importSelectMeanings: false,
    exportCsvWord: true,
    exportCsvPhoneticUk: true,
    exportCsvPhoneticUs: true,
    exportCsvMeaning: true,
    exportCsvConfirmDialog: false,
    exportAskPathEveryTime: true,
    showHomeQuickSettings: false,
    onboardingDone: false,
    interfaceLanguage: 'zh-CN',
  };
  let saveTimer = null;
  let hasUnsavedChanges = false;
  let savesInProgress = 0;
  let meaningManual = false;
  let editingWordId = null;
  let csvImporting = false;
  /** @type {null | ((action: 'added' | 'skip') => void)} */
  let importChoiceResolver = null;
  let previewPageIndex = 0;
  let previewPageCount = 1;
  let allowPersist = false;
  let printTitlePreviewTimer = null;
  let titleInputComposing = false;
  /** 最近一次成功查询的词（用于搜索框 Enter：未改词则加入，改了则重查） */
  let lastLookupWord = '';
  let audioUsUrl = '';
  let audioUkUrl = '';
  /** @type {HTMLAudioElement | null} */
  let activeAudio = null;
  /** @type {{type:string,payload:any}[]} */
  let undoStack = [];
  let importAbortRequested = false;
  let wordFilterQuery = '';
  let lastExportPath = '';
  /** @type {string[]} 最近一次导入失败并已移除的单词，供重试 */
  const pendingImportReviews = new Map();
  let reviewSheetId = null;

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function normalizeKind(kind) {
    if (kind === 'hard' || kind === 'spell') return kind;
    return 'normal';
  }

  function kindLabel(kind) {
    const k = normalizeKind(kind);
    if (k === 'hard') return t('难记');
    if (k === 'spell') return t('拼写');
    return t('普通');
  }

  function defaultTitle(kind) {
    const k = normalizeKind(kind);
    if (k === 'hard') return '难记单词记忆纸';
    if (k === 'spell') return '看义写词记忆纸';
    return '单词记忆纸';
  }

  function sheetListTitle(sheet) {
    return displaySheetTitle(sheet?.title, sheet?.kind);
  }

  function sheetPrintTitle(sheet) {
    return displaySheetTitle(sheet?.printTitle, sheet?.kind);
  }

  function displaySheetTitle(value, kind) {
    const original = defaultTitle(kind);
    const title = String(value || '').trim() || original;
    return title === original ? t(original) : title;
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
    return t('<span class="badge exported-dot-badge" title="已导出为 PDF" aria-label="已导出"></span>');
  }

  function syncExportedBadgeUi(sheet = activeSheet()) {
    if (els.sheetExportedBadge) {
      els.sheetExportedBadge.classList.toggle('hidden', !isPdfExported(sheet));
    }
  }

  /** 纸张内容变动：更新时间；若已导出则去掉「已导出」角标 */
  function noteSheetContentChanged(sheet = activeSheet()) {
    if (!sheet) return false;
    sheet.updatedAt = new Date().toISOString();
    if (!sheet.pdfExported) return false;
    sheet.pdfExported = false;
    syncExportedBadgeUi(sheet);
    const row = els.sheetList && els.sheetList.querySelector(`.sheet-item[data-id="${sheet.id}"]`);
    if (row) {
      const badge = row.querySelector('.badge.exported, .exported-dot-badge');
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
    el.title = text || '';
    el.classList.toggle('error', type === 'error');
    el.classList.toggle('muted', type === 'muted');
  }

  function wordKey(word) {
    return String(word || '').trim().toLowerCase();
  }

  function countMatchingWords(sheet, word, excludedId) {
    const key = wordKey(word);
    if (!sheet || !key) return 0;
    return sheet.words.filter((entry) => entry.id !== excludedId && wordKey(entry.word) === key).length;
  }

  function syncDuplicateStatus() {
    const word = els.editWord.value.trim();
    const count = els.candidateBox.classList.contains('hidden')
      ? 0
      : countMatchingWords(activeSheet(), word, editingWordId);
    const action = editingWordId ? t('可继续保存') : t('可继续加入');
    setStatus(els.duplicateStatus, count ? msg`「${word}」已有 ${count} 条重复词条，${action}` : '', 'muted');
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

  function clampTitleFontPt(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return 14;
    return Math.round(Math.min(28, Math.max(8, v)) * 2) / 2;
  }

  function clampLegendFontPt(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return 8;
    return Math.round(Math.min(16, Math.max(6, v)) * 2) / 2;
  }

  function normalizeLegendLabel(value, fallback) {
    const s = String(value == null ? '' : value).trim();
    if (!s) return fallback;
    return s.slice(0, 12);
  }

  function clampCheckMm(n, fallback, min = 1.5, max = 8) {
    const v = Number(n);
    if (!Number.isFinite(v)) return fallback;
    return Math.round(Math.min(max, Math.max(min, v)) * 10) / 10;
  }

  const DEFAULT_LEGEND_TEXT = '□ 第1天 / □ 第3天 / □ 第5天';
  const LEGEND_BOX_TOKEN = '(?:□|☐|◻|▢|\\[\\s?\\]|【\\s?】)';

  function hasLegendBoxMarker(text) {
    return new RegExp(LEGEND_BOX_TOKEN).test(String(text || ''));
  }

  function stripLegendBoxes(text) {
    return String(text == null ? '' : text)
      .replace(new RegExp(LEGEND_BOX_TOKEN, 'g'), ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function legendPartsFromText(text) {
    const defaults = ['第1天', '第3天', '第5天'];
    const raw = stripLegendBoxes(text);
    const parts = raw
      ? raw.split(/\s*[\/｜|，,]\s*/).map((s) => s.trim()).filter(Boolean)
      : [];
    while (parts.length < 3) parts.push(defaults[parts.length]);
    return parts.slice(0, 3).map((p, i) => normalizeLegendLabel(p, defaults[i]));
  }

  function normalizeLegendText(value) {
    const s = String(value == null ? '' : value).trim();
    if (!s) return DEFAULT_LEGEND_TEXT;
    return s.slice(0, 80);
  }

  function migrateLegendSettings(s) {
    if (!s || typeof s !== 'object') return;
    if (s.legendLabel1 || s.legendLabel3 || s.legendLabel5) {
      const a = normalizeLegendLabel(s.legendLabel1, '第1天');
      const b = normalizeLegendLabel(s.legendLabel3, '第3天');
      const c = normalizeLegendLabel(s.legendLabel5, '第5天');
      // 旧三栏 → 整段（含方块）
      if (!s.legendText || !hasLegendBoxMarker(s.legendText)) {
        s.legendText = `□ ${a} / □ ${b} / □ ${c}`;
      }
    }
    if (!s.legendText) {
      s.legendText = DEFAULT_LEGEND_TEXT;
    } else {
      let t = String(s.legendText).trim();
      // 旧「仅文案、无 □」→ 自动补方块，保持三项可读
      if (t && !hasLegendBoxMarker(t) && /[\/｜|，,]/.test(t)) {
        const parts = legendPartsFromText(t);
        t = `□ ${parts[0]} / □ ${parts[1]} / □ ${parts[2]}`;
      }
      s.legendText = normalizeLegendText(t);
    }
  }

  function renderLegendContentHtml(text) {
    const raw = normalizeLegendText(text);
    const boxHtml = '<span class="check-box" aria-hidden="true"></span>';
    // 按方块标记切分，把 □ 渲成真实勾选框，其余转义
    const re = new RegExp(LEGEND_BOX_TOKEN, 'g');
    let html = '';
    let last = 0;
    let m;
    while ((m = re.exec(raw))) {
      if (m.index > last) html += escapeHtml(raw.slice(last, m.index));
      html += boxHtml;
      last = m.index + m[0].length;
    }
    if (last < raw.length) html += escapeHtml(raw.slice(last));
    return html || escapeHtml(DEFAULT_LEGEND_TEXT);
  }

  function pushUndo(entry) {
    undoStack.push(entry);
    if (undoStack.length > 20) undoStack.shift();
    syncUndoBtn();
  }

  function syncUndoBtn() {
    if (!els.undoBtn) return;
    const can = undoStack.length > 0;
    els.undoBtn.disabled = !can;
    els.undoBtn.classList.remove('hidden');
    els.undoBtn.title = can
      ? msg`撤销上一步（Ctrl+Z）· 还可撤 ${undoStack.length} 步`
      : t('暂无可撤销操作（清空 / 删除 / 导入 / 合并 / 固定排序后可用 Ctrl+Z）');
  }

  function syncApplyWordSortBtn() {
    if (!els.applyWordSortBtn) return;
    const show = normalizeWordSort(settings.wordSort) !== 'manual';
    els.applyWordSortBtn.classList.toggle('hidden', !show);
  }

  function syncRetryFailedImportBtn() {
    if (!els.retryFailedImportBtn) return;
    const n = pendingImportReviews.get(activeSheetId)?.length || 0;
    els.retryFailedImportBtn.classList.toggle('hidden', !n);
    els.retryFailedImportBtn.disabled = !n || csvImporting;
    els.retryFailedImportBtn.textContent = n ? msg`处理失败词 (${n})` : t('处理失败词');
  }

  function setMiniMenuOpen(panel, btn, open) {
    if (!panel) return;
    panel.classList.toggle('hidden', !open);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function closeAllMiniMenus() {
    setMiniMenuOpen(els.sheetActionsPanel, els.sheetActionsBtn, false);
    setMiniMenuOpen(els.newSheetMenuPanel, els.newSheetMenuBtn, false);
    setMiniMenuOpen(els.importMenuPanel, els.importMenuBtn, false);
    setMiniMenuOpen(els.pdfOptionsPanel, els.pdfOptionsBtn, false);
    setMiniMenuOpen(els.pdfPresetsPanel, els.pdfPresetsBtn, false);
    setDailyPresetFieldsOpen(false);
  }

  const PRINT_PRESETS = {
    exam: {
      columnCount: 3,
      wordFontSizePt: 8.5,
      titleFontSizePt: 12,
      pageMarginXMm: 8,
      pageMarginYMm: 8,
      exportShuffle: true,
      exportAnswerPage: true,
      exportBlankWords: false,
    },
    daily: {
      columnCount: 2,
      wordFontSizePt: 11,
      titleFontSizePt: 14,
      pageMarginXMm: 10,
      pageMarginYMm: 12,
      exportShuffle: false,
      exportAnswerPage: false,
      exportBlankWords: false,
    },
    spelling: { exportBlankWords: true },
  };

  function setDailyPresetFieldsOpen(open) {
    setMiniMenuOpen(els.dailyPresetFields, els.presetDailyBtn, open);
  }

  function syncPrintPresetButtons() {
    const active = settings.printPreset?.name || 'default';
    for (const [button, name] of [
      [els.presetDefaultBtn, 'default'],
      [els.presetExamBtn, 'exam'],
      [els.presetDailyBtn, 'daily'],
      [els.presetSpellingBtn, 'spelling'],
    ]) {
      button.setAttribute('aria-pressed', String(name === active));
    }
  }

  function applyPrintPreset(name) {
    readSettingsFromUi();
    const active = settings.printPreset;
    if ((active?.name || 'default') === name) return;

    if (active && Object.hasOwn(PRINT_PRESETS, active.name)) {
      for (const [key, value] of Object.entries(PRINT_PRESETS[active.name])) {
        if (settings[key] === value && Object.hasOwn(active.previous || {}, key)) {
          settings[key] = active.previous[key];
        }
      }
    }

    const preset = PRINT_PRESETS[name];
    settings.printPreset = preset
      ? { name, previous: Object.fromEntries(Object.keys(preset).map((key) => [key, settings[key]])) }
      : null;
    if (preset) Object.assign(settings, preset);

    applySettingsToUi();
    applyPageLayout();
    noteLayoutSettingsChanged();
    renderSheetPreview({ resetPage: true });
    schedulePersist();
    const messages = {
      default: t('已取消导出预设'),
      exam: t('已套用「期末突击」：三列更密 · 乱序 · 答案页'),
      daily: t('已套用「每日背诵」：两列略大字 · 不乱序'),
      spelling: t('已套用「拼写版」：保留释义，单词留白'),
    };
    setStatus(els.exportStatus, messages[name], 'muted');
  }

  function detectLegacyPrintPreset(savedSettings = {}) {
    const layoutMatches = (name) => Object.entries(PRINT_PRESETS[name])
      .every(([key, value]) => savedSettings[key] === value);
    const name = layoutMatches('exam') ? 'exam'
      : layoutMatches('daily') ? 'daily'
      : layoutMatches('spelling') ? 'spelling'
      : null;
    if (!name) return null;
    const defaults = productDefaultSettings();
    return { name, previous: Object.fromEntries(Object.keys(PRINT_PRESETS[name]).map((key) => [key, defaults[key]])) };
  }

  function clampChunkSize(n) {
    const v = Math.round(Number(n));
    if (!Number.isFinite(v) || v <= 0) return 0;
    return Math.min(200, Math.max(1, v));
  }

  function currentPdfPagination() {
    const chunkSize = settings.printPreset?.name === 'daily' ? clampChunkSize(settings.exportChunkSize) : 0;
    return {
      chunkSize,
      columnCount: chunkSize > 0 ? clampColumnCount(settings.exportChunkColumns) : null,
      balancedColumns: chunkSize > 0,
    };
  }

  function normalizePracticePageCount(value) {
    const count = Number(value);
    return Number.isSafeInteger(count) && count > 0 ? Math.min(200, count) : 0;
  }

  function syncPracticePageInputs(count) {
    for (const input of [els.exportBlankPracticePagesInput, els.settingsBlankPracticePagesInput]) {
      input.value = String(count);
    }
  }

  /** 把词条尽量均分到各列（前几列可多 1 个） */
  function splitWordsIntoEqualColumns(words, colCount) {
    const cols = Math.max(1, clampColumnCount(colCount));
    const list = Array.isArray(words) ? words : [];
    const buckets = Array.from({ length: cols }, () => []);
    if (!list.length) return buckets;
    const base = Math.floor(list.length / cols);
    const rem = list.length % cols;
    let i = 0;
    for (let c = 0; c < cols; c++) {
      const size = base + (c < rem ? 1 : 0);
      buckets[c] = list.slice(i, i + size);
      i += size;
    }
    return buckets;
  }

  function chunkWords(list, size) {
    const n = clampChunkSize(size);
    const words = Array.isArray(list) ? list : [];
    if (!n || !words.length) return words.length ? [words] : [];
    const out = [];
    for (let i = 0; i < words.length; i += n) out.push(words.slice(i, i + n));
    return out;
  }

  function syncCancelImportBtn() {
    if (!els.cancelImportBtn) return;
    els.cancelImportBtn.classList.toggle('hidden', !csvImporting);
  }

  function rememberExportPath(filePath) {
    const p = String(filePath || '').trim();
    if (!p) return;
    lastExportPath = p;
    const idx = Math.max(p.lastIndexOf('/'), p.lastIndexOf('\\'));
    if (idx > 0) {
      settings.lastExportDir = p.slice(0, idx);
      if (els.defaultExportDirInput) els.defaultExportDirInput.value = settings.lastExportDir;
    }
  }

  function syncCollectHardBtn() {
    if (!els.collectHardBtn) return;
    const sheet = activeSheet();
    const show = Boolean(sheet && normalizeKind(sheet.kind) === 'hard');
    els.collectHardBtn.classList.toggle('hidden', !show);
  }

  function productDefaultSettings() {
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
      legendText: DEFAULT_LEGEND_TEXT,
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
      localDictPath: '',
      localDictFallbackOnline: false,
      titleFontFamily: 'simsun',
      wordFontFamily: 'times',
      meaningFontFamily: 'sheet',
      exportShuffle: false,
      exportAnswerPage: false,
      exportBlankWords: false,
      exportBlankPracticePages: 0,
      exportChunkSize: 0,
      exportChunkColumns: 2,
      printPreset: null,
      importSelectMeanings: false,
      exportCsvWord: true,
      exportCsvPhoneticUk: true,
      exportCsvPhoneticUs: true,
      exportCsvMeaning: true,
      exportCsvConfirmDialog: false,
      exportAskPathEveryTime: true,
      showHomeQuickSettings: false,
      onboardingDone: false,
    };
  }

  async function resetSettingsToDefaults() {
    const keepFonts = normalizeCustomFonts(settings.customFonts);
    const keepApis = normalizeCustomOnlineApis(settings.customOnlineApis);
    settings = {
      ...productDefaultSettings(),
      interfaceLanguage: settings.interfaceLanguage,
      customFonts: keepFonts,
      customOnlineApis: keepApis,
    };
    applySettingsToUi();
    await syncCustomFontsFromSettings();
    syncPhoneticFieldsVisibility();
    syncPhoneticAlignClass();
    noteLayoutSettingsChanged();
    renderAll();
    schedulePersist();
    setStatus(els.exportStatus, t('已恢复默认设置'));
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
      return { id: 'Custom', label: t('自定义'), widthMm, heightMm, electron: null };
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
    const titlePt = clampTitleFontPt(settings.titleFontSizePt);
    const legendPt = clampLegendFontPt(settings.legendFontSizePt);
    const marginX = clampMarginMm(settings.pageMarginXMm, 8);
    const marginY = clampMarginMm(settings.pageMarginYMm, 10);
    settings.paperSize = paper.id;
    settings.columnCount = cols;
    settings.wordFontSizePt = wordPt;
    settings.titleFontSizePt = titlePt;
    settings.legendFontSizePt = legendPt;
    migrateLegendSettings(settings);
    settings.checkBoxSizeMm = clampCheckMm(settings.checkBoxSizeMm, 3, 1.5, 8);
    settings.checkBoxGapMm = clampCheckMm(settings.checkBoxGapMm, 1.2, 0.2, 4);
    settings.pageMarginXMm = marginX;
    settings.pageMarginYMm = marginY;

    const root = document.documentElement;
    root.style.setProperty('--page-w', `${paper.widthMm}mm`);
    root.style.setProperty('--page-h', `${paper.heightMm}mm`);
    root.style.setProperty('--sheet-cols', String(cols));
    root.style.setProperty('--entry-word-size', `${wordPt}pt`);
    root.style.setProperty('--sheet-title-size', `${titlePt}pt`);
    root.style.setProperty('--legend-size', `${legendPt}pt`);
    root.style.setProperty('--check-size', `${settings.checkBoxSizeMm}mm`);
    root.style.setProperty('--check-gap', `${settings.checkBoxGapMm}mm`);
    root.style.setProperty('--sheet-pad-x', `${marginX}mm`);
    root.style.setProperty('--sheet-pad-y', `${marginY}mm`);
    settings.titleFontFamily = normalizeFontFamily(settings.titleFontFamily, 'simsun');
    settings.wordFontFamily = normalizeFontFamily(settings.wordFontFamily, 'times');
    settings.meaningFontFamily = normalizeFontFamily(settings.meaningFontFamily, 'sheet');
    root.style.setProperty('--font-title', fontStack(settings.titleFontFamily, 'simsun'));
    root.style.setProperty('--font-word', fontStack(settings.wordFontFamily, 'times'));
    root.style.setProperty('--font-meaning', fontStack(settings.meaningFontFamily, 'sheet'));
    document.body.dataset.paper = paper.id;
    document.body.dataset.cols = String(cols);

    ensurePageStyleEl().textContent = `@page { size: ${paper.widthMm}mm ${paper.heightMm}mm; margin: 0; }`;
    syncCustomPaperFieldsVisibility();
  }

  function readSettingsFromUi() {
    settings = {
      printPreset: settings.printPreset,
      onboardingDone: settings.onboardingDone === true,
      interfaceLanguage: normalizeLocale(interfaceLanguageSelect.value),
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
      titleFontSizePt: clampTitleFontPt(
        els.titleFontSizeInput ? els.titleFontSizeInput.value : settings.titleFontSizePt
      ),
      legendFontSizePt: clampLegendFontPt(
        els.legendFontSizeInput ? els.legendFontSizeInput.value : settings.legendFontSizePt
      ),
      legendText: normalizeLegendText(
        els.legendTextInput?.value === t(DEFAULT_LEGEND_TEXT)
          ? DEFAULT_LEGEND_TEXT
          : els.legendTextInput?.value ?? settings.legendText
      ),
      checkBoxSizeMm: clampCheckMm(
        els.checkBoxSizeInput ? els.checkBoxSizeInput.value : settings.checkBoxSizeMm,
        3,
        1.5,
        8
      ),
      checkBoxGapMm: clampCheckMm(
        els.checkBoxGapInput ? els.checkBoxGapInput.value : settings.checkBoxGapMm,
        1.2,
        0.2,
        4
      ),
      lastExportDir: String(settings.lastExportDir || ''),
      sheetSort:
        els.sheetSortSelect && ['manual', 'name', 'updated'].includes(els.sheetSortSelect.value)
          ? els.sheetSortSelect.value
          : settings.sheetSort === 'name' || settings.sheetSort === 'updated'
            ? settings.sheetSort
            : 'manual',
      wordSort: normalizeWordSort(
        els.wordSortSelect ? els.wordSortSelect.value : settings.wordSort
      ),
      importMode: (() => {
        const fromQuick = els.importModeSelect && els.importModeSelect.value;
        const fromSettings = els.importModeSelectSettings && els.importModeSelectSettings.value;
        const v = fromSettings || fromQuick || settings.importMode;
        return v === 'new' ? 'new' : 'append';
      })(),
      pageMarginXMm: clampMarginMm(
        els.pageMarginXInput ? els.pageMarginXInput.value : settings.pageMarginXMm,
        8
      ),
      pageMarginYMm: clampMarginMm(
        els.pageMarginYInput ? els.pageMarginYInput.value : settings.pageMarginYMm,
        10
      ),
      dictSource: els.dictSourceSelect && els.dictSourceSelect.value === 'local' ? 'local' : 'online',
      onlineProvider: normalizeOnlineProvider(
        els.onlineProviderSelect && els.onlineProviderSelect.value !== '__add_custom__'
          ? els.onlineProviderSelect.value
          : settings.onlineProvider
      ),
      customOnlineApis: normalizeCustomOnlineApis(settings.customOnlineApis),
      localDictPath: els.localDictPathInput
        ? String(els.localDictPathInput.value || '').trim()
        : settings.localDictPath || '',
      localDictFallbackOnline: els.localDictFallbackToggle
        ? els.localDictFallbackToggle.checked
        : settings.localDictFallbackOnline === true,
      titleFontFamily: normalizeFontFamily(
        els.titleFontSelect ? els.titleFontSelect.value : settings.titleFontFamily,
        'simsun'
      ),
      wordFontFamily: normalizeFontFamily(
        els.wordFontSelect ? els.wordFontSelect.value : settings.wordFontFamily,
        'times'
      ),
      meaningFontFamily: normalizeFontFamily(
        els.meaningFontSelect ? els.meaningFontSelect.value : settings.meaningFontFamily,
        'sheet'
      ),
      customFonts: normalizeCustomFonts(settings.customFonts),
      exportShuffle: els.exportShuffleToggle
        ? els.exportShuffleToggle.checked
        : Boolean(settings.exportShuffle),
      exportAnswerPage: els.exportAnswerPageToggle
        ? els.exportAnswerPageToggle.checked
        : Boolean(settings.exportAnswerPage),
      exportBlankWords: els.exportBlankWordsToggle
        ? els.exportBlankWordsToggle.checked
        : Boolean(settings.exportBlankWords),
      exportBlankPracticePages: normalizePracticePageCount(els.exportBlankPracticePagesInput.value),
      exportChunkSize: els.exportChunkSizeInput
        ? clampChunkSize(els.exportChunkSizeInput.value)
        : clampChunkSize(settings.exportChunkSize),
      exportChunkColumns: els.exportChunkColsSelect
        ? clampColumnCount(els.exportChunkColsSelect.value)
        : clampColumnCount(settings.exportChunkColumns || settings.columnCount),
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
      exportAskPathEveryTime: els.exportAskPathToggle
        ? els.exportAskPathToggle.checked
        : settings.exportAskPathEveryTime !== false,
      lastExportDir: els.defaultExportDirInput
        ? String(els.defaultExportDirInput.value || '').trim()
        : String(settings.lastExportDir || ''),
      showHomeQuickSettings: els.showHomeQuickSettingsToggle
        ? els.showHomeQuickSettingsToggle.checked
        : Boolean(settings.showHomeQuickSettings),
    };
    if (els.defaultMeaningCountInput) {
      els.defaultMeaningCountInput.value = String(settings.defaultMeaningCount);
    }
    if (els.paperSizeSelect) els.paperSizeSelect.value = settings.paperSize;
    if (els.columnCountSelect) els.columnCountSelect.value = String(settings.columnCount);
    if (els.customPaperWidthInput) els.customPaperWidthInput.value = String(settings.customPaperWidthMm);
    if (els.customPaperHeightInput) els.customPaperHeightInput.value = String(settings.customPaperHeightMm);
    if (els.wordFontSizeInput) els.wordFontSizeInput.value = String(settings.wordFontSizePt);
    if (els.titleFontSizeInput) els.titleFontSizeInput.value = String(settings.titleFontSizePt);
    if (els.legendFontSizeInput) els.legendFontSizeInput.value = String(settings.legendFontSizePt);
    if (els.legendTextInput) els.legendTextInput.value = t(settings.legendText);
    if (els.checkBoxSizeInput) els.checkBoxSizeInput.value = String(settings.checkBoxSizeMm);
    if (els.checkBoxGapInput) els.checkBoxGapInput.value = String(settings.checkBoxGapMm);
    if (els.sheetSortSelect) els.sheetSortSelect.value = settings.sheetSort || 'manual';
    if (els.wordSortSelect) els.wordSortSelect.value = normalizeWordSort(settings.wordSort);
    if (els.importModeSelect) els.importModeSelect.value = settings.importMode === 'new' ? 'new' : 'append';
    if (els.importModeSelectSettings) {
      els.importModeSelectSettings.value = settings.importMode === 'new' ? 'new' : 'append';
    }
    if (els.pageMarginXInput) els.pageMarginXInput.value = String(settings.pageMarginXMm);
    if (els.pageMarginYInput) els.pageMarginYInput.value = String(settings.pageMarginYMm);
    if (els.dictSourceSelect) els.dictSourceSelect.value = settings.dictSource;
    rebuildOnlineProviderSelect(settings.onlineProvider);
    renderCustomOnlineApiList();
    if (els.titleFontSelect) els.titleFontSelect.value = settings.titleFontFamily;
    if (els.wordFontSelect) els.wordFontSelect.value = settings.wordFontFamily;
    if (els.meaningFontSelect) els.meaningFontSelect.value = settings.meaningFontFamily;
    if (els.localDictPathInput) els.localDictPathInput.value = settings.localDictPath || '';
    if (els.localDictFallbackToggle) {
      els.localDictFallbackToggle.checked = settings.localDictFallbackOnline === true;
    }
    if (els.exportShuffleToggle) els.exportShuffleToggle.checked = Boolean(settings.exportShuffle);
    if (els.exportAnswerPageToggle) {
      els.exportAnswerPageToggle.checked = Boolean(settings.exportAnswerPage);
    }
    if (els.exportBlankWordsToggle) {
      els.exportBlankWordsToggle.checked = Boolean(settings.exportBlankWords);
    }
    syncPracticePageInputs(normalizePracticePageCount(settings.exportBlankPracticePages));
    if (els.exportChunkSizeInput) {
      els.exportChunkSizeInput.value = String(clampChunkSize(settings.exportChunkSize));
    }
    if (els.exportChunkColsSelect) {
      els.exportChunkColsSelect.value = String(
        clampColumnCount(settings.exportChunkColumns || settings.columnCount)
      );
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
    if (els.exportAskPathToggle) {
      els.exportAskPathToggle.checked = settings.exportAskPathEveryTime !== false;
    }
    if (els.defaultExportDirInput) {
      els.defaultExportDirInput.value = String(settings.lastExportDir || '');
    }
    if (els.showHomeQuickSettingsToggle) {
      els.showHomeQuickSettingsToggle.checked = settings.showHomeQuickSettings === true;
    }
    syncPhoneticTogglesAcrossUi();
    syncHomeQuickSettingsVisibility();
    syncLocalDictFieldsVisibility();
    syncApplyWordSortBtn();
    syncRetryFailedImportBtn();
    syncCollectHardBtn();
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
    const show = settings.showHomeQuickSettings === true;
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
    // 展开状态记在按钮 aria-expanded；默认收起
    const expanded = els.toggleQuickSettingsBtn.getAttribute('aria-expanded') === 'true';
    els.quickSettingsBody.classList.toggle('hidden', !expanded);
  }

  function syncLocalDictFieldsVisibility() {
    if (!els.localDictFields || !els.dictSourceSelect) return;
    const isLocal = els.dictSourceSelect.value === 'local';
    els.localDictFields.classList.toggle('hidden', !isLocal);
    if (els.onlineProviderField) {
      // 本地模式下仍可选接口：用于「未命中回退在线」
      els.onlineProviderField.classList.toggle('is-fallback-only', isLocal);
    }
    const pathVal = els.localDictPathInput
      ? String(els.localDictPathInput.value || '').trim()
      : String(settings.localDictPath || '').trim();
    if (els.localDictEmpty) {
      els.localDictEmpty.classList.toggle('hidden', !(isLocal && !pathVal));
    }
  }

  function applySettingsToUi() {
    interfaceLanguageSelect.value = normalizeLocale(settings.interfaceLanguage);
    syncPrintPresetButtons();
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
    settings.titleFontSizePt = clampTitleFontPt(settings.titleFontSizePt);
    settings.legendFontSizePt = clampLegendFontPt(settings.legendFontSizePt);
    migrateLegendSettings(settings);
    settings.checkBoxSizeMm = clampCheckMm(settings.checkBoxSizeMm, 3, 1.5, 8);
    settings.checkBoxGapMm = clampCheckMm(settings.checkBoxGapMm, 1.2, 0.2, 4);
    settings.lastExportDir = String(settings.lastExportDir || '');
    settings.sheetSort =
      settings.sheetSort === 'name' || settings.sheetSort === 'updated' ? settings.sheetSort : 'manual';
    settings.wordSort = normalizeWordSort(settings.wordSort);
    settings.importMode = settings.importMode === 'new' ? 'new' : 'append';
    settings.pageMarginXMm = clampMarginMm(settings.pageMarginXMm, 8);
    settings.pageMarginYMm = clampMarginMm(settings.pageMarginYMm, 10);
    settings.dictSource = settings.dictSource === 'local' ? 'local' : 'online';
    settings.customOnlineApis = normalizeCustomOnlineApis(settings.customOnlineApis);
    settings.onlineProvider = normalizeOnlineProvider(settings.onlineProvider);
    settings.localDictPath = String(settings.localDictPath || '');
    settings.localDictFallbackOnline = settings.localDictFallbackOnline === true;
    settings.customFonts = normalizeCustomFonts(settings.customFonts);
    // 旧版 default：标题→宋体、单词→Times；显式「混合衬线」为 sheet
    if (settings.titleFontFamily === 'default') settings.titleFontFamily = 'simsun';
    if (settings.wordFontFamily === 'default') settings.wordFontFamily = 'times';
    if (settings.meaningFontFamily === 'default') settings.meaningFontFamily = 'sheet';
    settings.titleFontFamily = normalizeFontFamily(settings.titleFontFamily, 'simsun');
    settings.wordFontFamily = normalizeFontFamily(settings.wordFontFamily, 'times');
    settings.meaningFontFamily = normalizeFontFamily(settings.meaningFontFamily, 'sheet');
    settings.exportShuffle = Boolean(settings.exportShuffle);
    settings.exportAnswerPage = Boolean(settings.exportAnswerPage);
    settings.exportBlankWords = Boolean(settings.exportBlankWords);
    settings.exportBlankPracticePages = normalizePracticePageCount(settings.exportBlankPracticePages);
    settings.exportChunkSize = clampChunkSize(settings.exportChunkSize);
    settings.exportChunkColumns = clampColumnCount(
      settings.exportChunkColumns || settings.columnCount
    );
    settings.importSelectMeanings = Boolean(settings.importSelectMeanings);
    settings.exportCsvWord = settings.exportCsvWord !== false;
    settings.exportCsvPhoneticUk = settings.exportCsvPhoneticUk !== false;
    settings.exportCsvPhoneticUs = settings.exportCsvPhoneticUs !== false;
    settings.exportCsvMeaning = settings.exportCsvMeaning !== false;
    settings.exportCsvConfirmDialog = Boolean(settings.exportCsvConfirmDialog);
    settings.exportAskPathEveryTime = settings.exportAskPathEveryTime !== false;
    settings.lastExportDir = String(settings.lastExportDir || '');
    settings.showHomeQuickSettings = settings.showHomeQuickSettings === true;
    settings.onboardingDone = settings.onboardingDone === true;
    if (els.defaultMeaningCountInput) {
      els.defaultMeaningCountInput.value = String(settings.defaultMeaningCount);
    }
    if (els.paperSizeSelect) els.paperSizeSelect.value = settings.paperSize;
    if (els.columnCountSelect) els.columnCountSelect.value = String(settings.columnCount);
    if (els.customPaperWidthInput) els.customPaperWidthInput.value = String(settings.customPaperWidthMm);
    if (els.customPaperHeightInput) els.customPaperHeightInput.value = String(settings.customPaperHeightMm);
    if (els.wordFontSizeInput) els.wordFontSizeInput.value = String(settings.wordFontSizePt);
    if (els.titleFontSizeInput) els.titleFontSizeInput.value = String(settings.titleFontSizePt);
    if (els.legendFontSizeInput) els.legendFontSizeInput.value = String(settings.legendFontSizePt);
    if (els.legendTextInput) els.legendTextInput.value = t(settings.legendText);
    if (els.checkBoxSizeInput) els.checkBoxSizeInput.value = String(settings.checkBoxSizeMm);
    if (els.checkBoxGapInput) els.checkBoxGapInput.value = String(settings.checkBoxGapMm);
    if (els.sheetSortSelect) els.sheetSortSelect.value = settings.sheetSort || 'manual';
    if (els.wordSortSelect) els.wordSortSelect.value = settings.wordSort || 'manual';
    if (els.importModeSelect) els.importModeSelect.value = settings.importMode === 'new' ? 'new' : 'append';
    if (els.importModeSelectSettings) {
      els.importModeSelectSettings.value = settings.importMode === 'new' ? 'new' : 'append';
    }
    if (els.pageMarginXInput) els.pageMarginXInput.value = String(settings.pageMarginXMm);
    if (els.pageMarginYInput) els.pageMarginYInput.value = String(settings.pageMarginYMm);
    if (els.dictSourceSelect) els.dictSourceSelect.value = settings.dictSource;
    rebuildOnlineProviderSelect(settings.onlineProvider);
    renderCustomOnlineApiList();
    if (els.titleFontSelect) els.titleFontSelect.value = settings.titleFontFamily;
    if (els.wordFontSelect) els.wordFontSelect.value = settings.wordFontFamily;
    if (els.meaningFontSelect) els.meaningFontSelect.value = settings.meaningFontFamily;
    if (els.localDictPathInput) els.localDictPathInput.value = settings.localDictPath;
    if (els.localDictFallbackToggle) {
      els.localDictFallbackToggle.checked = settings.localDictFallbackOnline;
    }
    if (els.exportShuffleToggle) els.exportShuffleToggle.checked = settings.exportShuffle;
    if (els.exportAnswerPageToggle) els.exportAnswerPageToggle.checked = settings.exportAnswerPage;
    if (els.exportBlankWordsToggle) els.exportBlankWordsToggle.checked = settings.exportBlankWords;
    syncPracticePageInputs(settings.exportBlankPracticePages);
    if (els.exportChunkSizeInput) {
      els.exportChunkSizeInput.value = String(settings.exportChunkSize || 0);
    }
    if (els.exportChunkColsSelect) {
      els.exportChunkColsSelect.value = String(settings.exportChunkColumns || 2);
    }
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
    if (els.exportAskPathToggle) {
      els.exportAskPathToggle.checked = settings.exportAskPathEveryTime !== false;
    }
    if (els.defaultExportDirInput) {
      els.defaultExportDirInput.value = String(settings.lastExportDir || '');
    }
    if (els.showHomeQuickSettingsToggle) {
      els.showHomeQuickSettingsToggle.checked = settings.showHomeQuickSettings;
    }
    syncPhoneticTogglesAcrossUi();
    syncHomeQuickSettingsVisibility();
    syncLocalDictFieldsVisibility();
    syncPhoneticFieldsVisibility();
    syncPhoneticAlignClass();
    syncApplyWordSortBtn();
    syncRetryFailedImportBtn();
    syncCollectHardBtn();
    syncUndoBtn();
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

  function speakButtonFor(accent) {
    return accent === 'uk' ? els.playUkBtn : els.playUsBtn;
  }

  function clearSpeakPlaying() {
    [els.playUsBtn, els.playUkBtn].forEach((btn) => {
      if (!btn) return;
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-pressed', 'false');
      const idleLabel = btn.id === 'playUkBtn' ? t('朗读英式发音') : t('朗读美式发音');
      btn.title = idleLabel;
      btn.setAttribute('aria-label', idleLabel);
    });
  }

  function setSpeakPlaying(accent, playing) {
    clearSpeakPlaying();
    if (!playing) return;
    const btn = speakButtonFor(accent);
    if (!btn) return;
    btn.classList.add('is-playing');
    btn.setAttribute('aria-pressed', 'true');
    btn.title = t('停止播放');
    btn.setAttribute('aria-label', t('停止播放'));
  }

  function stopPronunciation() {
    clearSpeakPlaying();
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
    const btn = speakButtonFor(accent);
    if (btn && btn.classList.contains('is-playing') && activeAudio) {
      stopPronunciation();
      return;
    }

    const word = (els.editWord.value || els.wordInput.value || '').trim();
    let url = accent === 'uk' ? audioUkUrl : audioUsUrl;
    if (!url) url = youdaoVoiceUrl(word, accent);
    if (!url) {
      setStatus(els.lookupStatus, t('没有可播放的发音'), 'error');
      return;
    }
    stopPronunciation();
    const audio = new Audio(url);
    activeAudio = audio;
    const onDone = () => {
      if (activeAudio === audio) activeAudio = null;
      clearSpeakPlaying();
    };
    audio.addEventListener('ended', onDone);
    audio.addEventListener('error', onDone);
    setSpeakPlaying(accent, true);
    try {
      await audio.play();
    } catch (err) {
      onDone();
      setStatus(els.lookupStatus, msg`发音失败：${err.message || err}`, 'error');
    }
  }

  let activeSettingsTab = 'display';

  function setSettingsTab(tabId) {
    const id = String(tabId || 'display');
    activeSettingsTab = id;
    const nav = els.settingsNav || (els.settingsDialog && els.settingsDialog.querySelector('#settingsNav'));
    if (nav) {
      nav.querySelectorAll('[data-settings-tab]').forEach((btn) => {
        const on = btn.getAttribute('data-settings-tab') === id;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    if (els.settingsDialog) {
      els.settingsDialog.querySelectorAll('[data-settings-panel]').forEach((panel) => {
        const on = panel.getAttribute('data-settings-panel') === id;
        panel.classList.toggle('is-active', on);
        if (on) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      });
    }
  }

  function openSettings() {
    if (!els.settingsDialog) return;
    setSettingsTab(activeSettingsTab || 'display');
    // 非模态：可对着右侧预览改设置；标题栏可拖动
    if (typeof els.settingsDialog.show === 'function') els.settingsDialog.show();
    else els.settingsDialog.setAttribute('open', '');
  }

  function closeSettings() {
    if (!els.settingsDialog) return;
    if (typeof els.settingsDialog.close === 'function') els.settingsDialog.close();
    else els.settingsDialog.removeAttribute('open');
  }

  function isSettingsOpen() {
    return Boolean(els.settingsDialog && (els.settingsDialog.open || els.settingsDialog.hasAttribute('open')));
  }

  function syncPhoneticAlignClass() {
    const on = els.phoneticLeftToggle.checked;
    document.body.classList.toggle('phonetic-left', on);
  }

  function syncPhoneticFieldsVisibility() {
    els.phoneticUsField.classList.toggle('hidden', !els.useUsToggle.checked);
    els.phoneticUkField.classList.toggle('hidden', !els.useUkToggle.checked);
  }

  async function persist(opts = {}) {
    if (!allowPersist) return true;
    clearTimeout(saveTimer);
    saveTimer = null;
    hasUnsavedChanges = false;
    savesInProgress += 1;
    // 不在此刷新 sheet.updatedAt：仅改设置时不应影响「按更新」排序
    try {
      readSettingsFromUi();
      const pendingImports = [...pendingImportReviews].filter(([id]) => sheets.some((sheet) => sheet.id === id));
      const res = await window.api.saveData({ sheets, activeSheetId, settings, pendingImports });
      if (res && res.ok) {
        if (opts.announce) setStatus(els.saveStatus, t('已保存'), 'muted');
        else if (els.saveStatus.classList.contains('error')) setStatus(els.saveStatus, '', 'muted');
        return true;
      }
      throw new Error(res?.error || t('未知错误'));
    } catch (err) {
      hasUnsavedChanges = true;
      setStatus(els.saveStatus, msg`保存失败：${err.message || err}`, 'error');
      return false;
    } finally {
      savesInProgress -= 1;
    }
  }

  function schedulePersist() {
    if (!allowPersist) return;
    hasUnsavedChanges = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 250);
  }

  window.__flushStore = () => (
    hasUnsavedChanges || savesInProgress > 0 ? persist() : true
  );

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
      container.innerHTML = `<div class="muted" style="font-size:12px">${t("暂无结果")}</div>`;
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
    if (useUs && us) parts.push(mark ? msg`美${us}` : us);
    if (useUk && uk) parts.push(mark ? msg`英${uk}` : uk);
    if (!parts.length && legacy) {
      if (useUs && !useUk) parts.push(mark ? msg`美${legacy}` : legacy);
      else if (useUk && !useUs) parts.push(mark ? msg`英${legacy}` : legacy);
      else parts.push(legacy);
    }
    return parts.join(' ');
  }

  function syncAddWordButtonLabel({ afterLookup = false } = {}) {
    if (!els.addWordBtn) return;
    if (!editingWordId) {
      els.addWordBtn.textContent = t('加入列表');
      return;
    }
    // 编辑中直接改内容 → 保存修改；改拼写并重查后 → 覆盖原词条
    els.addWordBtn.textContent = afterLookup ? t('覆盖') : t('保存修改');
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
    syncDuplicateStatus();
    els.addWordBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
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
    syncDuplicateStatus();
    setStatus(els.lookupStatus, msg`编辑：${word.word || ''} · 改拼写后回车可重查并覆盖`);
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
    syncDuplicateStatus();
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

  function blockWhileImporting() {
    if (!csvImporting) return false;
    setStatus(els.exportStatus, t('请等导入完成，或先取消导入'), 'muted');
    return true;
  }

  async function lookup() {
    if (els.lookupBtn.disabled || blockWhileImporting()) return;
    const word = els.wordInput.value.trim();
    if (!word) {
      setStatus(els.lookupStatus, t('请输入单词'), 'error');
      return;
    }
    if (!activeSheet()) {
      setStatus(els.lookupStatus, t('请先新建记忆纸'), 'error');
      return;
    }

    const needEn = els.needEnToggle.checked;
    const needZh = els.needZhToggle.checked;
    if (!needEn && !needZh) {
      setStatus(els.lookupStatus, t('请至少勾选英汉或英英'), 'error');
      return;
    }
    readSettingsFromUi();
    schedulePersist();

    const preserveEditing = Boolean(editingWordId);
    els.lookupBtn.disabled = true;
    setStatus(els.lookupStatus, t('查询中…'));
    try {
      const res = await window.api.lookupWord({
        word,
        needEn,
        needZh,
        dictSource: settings.dictSource,
        onlineProvider: settings.onlineProvider,
        customOnlineApis: settings.customOnlineApis,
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
            ? msg`${res.error || t('未查到')} · 可手填后点「覆盖」`
            : res.error || t('未查到，可手填'),
          'error'
        );
        return;
      }
      showCandidate(res, candOpts);
      const providerHint = onlineProviderLabel(res.onlineProvider || settings.onlineProvider);
      const srcHint =
        res.source === 'local'
          ? t('本地词库')
          : res.source === 'online-fallback'
            ? msg`在线回退（${providerHint}）`
            : msg`在线（${providerHint}）`;
      setStatus(
        els.lookupStatus,
        preserveEditing
          ? msg`${srcHint} · 点「覆盖」替换当前词条，或再改词后回车重查`
          : msg`${srcHint} · 可加入 · Enter 加入，改词后再 Enter 重查`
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
      setStatus(els.lookupStatus, msg`查询失败：${err.message || err}`, 'error');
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
    if (csvImporting && !importChoiceResolver) return;
    const sheet = activeSheet();
    if (!sheet) return;
    const word = els.editWord.value.trim();
    if (!word) {
      setStatus(els.lookupStatus, t('拼写不能为空'), 'error');
      return;
    }
    if (!els.useUsToggle.checked && !els.useUkToggle.checked) {
      setStatus(els.lookupStatus, t('请至少勾选美式或英式'), 'error');
      return;
    }

    const payload = {
      word,
      phoneticUs: els.editPhoneticUs.value.trim(),
      phoneticUk: els.editPhoneticUk.value.trim(),
      phonetic: '',
      meaning: els.editMeaning.value.trim(),
    };

    const duplicateCount = countMatchingWords(sheet, word, editingWordId);
    const duplicateNote = duplicateCount ? msg` · 此前已有 ${duplicateCount} 条同名单词` : '';
    if (editingWordId) {
      const target = sheet.words.find((w) => w.id === editingWordId);
      if (!target) return;
      const wasOverwrite = els.addWordBtn && els.addWordBtn.textContent === t('覆盖');
      Object.assign(target, payload);
      target.lookupFailed = !String(payload.meaning || '').trim();
      noteSheetContentChanged(sheet);
      hideCandidate();
      setStatus(els.lookupStatus, `${wasOverwrite ? t('已覆盖') : t('已保存')}：${word}${duplicateNote}`);
      els.wordInput.value = '';
    } else {
      sheet.words.push({
        id: uid('w'),
        ...payload,
        createdAt: new Date().toISOString(),
      });
      noteSheetContentChanged(sheet);
      els.wordInput.value = '';
      hideCandidate();
      setStatus(els.lookupStatus, msg`已加入：${word}${duplicateNote}`);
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
    const idx = sheet.words.findIndex((w) => w.id === id);
    if (idx < 0) return;
    const removed = sheet.words[idx];
    pushUndo({
      type: 'remove-words',
      sheetId: sheet.id,
      words: [{ index: idx, word: JSON.parse(JSON.stringify(removed)) }],
    });
    sheet.words.splice(idx, 1);
    noteSheetContentChanged(sheet);
    renderAll();
    schedulePersist();
  }

  function moveWord(id, dir) {
    const sheet = activeSheet();
    if (!sheet) return;
    if (normalizeWordSort(settings.wordSort) !== 'manual') {
      setStatus(els.exportStatus, t('当前为自动排序，请先切到「排序：手动」再调整顺序'), 'muted');
      return;
    }
    if (String(wordFilterQuery || '').trim()) {
      setStatus(els.exportStatus, t('筛选中无法调整顺序，请先清空筛选'), 'muted');
      return;
    }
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

  function toggleHardWord(id) {
    const sheet = activeSheet();
    if (!sheet) return;
    const w = sheet.words.find((x) => x.id === id);
    if (!w) return;
    w.hard = !w.hard;
    noteSheetContentChanged(sheet);
    renderSheetPreview();
    schedulePersist();
    setStatus(
      els.exportStatus,
      w.hard ? msg`已标为难词：${w.word}` : msg`已取消难词：${w.word}`,
      'muted'
    );
  }

  function collectHardWords() {
    if (blockWhileImporting()) return;
    const sheet = activeSheet();
    if (!sheet || normalizeKind(sheet.kind) !== 'hard') {
      setStatus(els.exportStatus, t('请先切换到难记纸再收集'), 'muted');
      return;
    }
    const already = new Set(
      sheet.words
        .map((w) =>
          String(w && w.word ? w.word : '')
            .trim()
            .toLowerCase()
        )
        .filter(Boolean)
    );
    /** @type {Map<string, any>} */
    const byKey = new Map();
    for (const src of sheets) {
      if (!src || !Array.isArray(src.words)) continue;
      for (const w of src.words) {
        if (!w || !w.hard) continue;
        const key = String(w.word || '')
          .trim()
          .toLowerCase();
        if (!key || already.has(key) || byKey.has(key)) continue;
        byKey.set(key, {
          id: uid('w'),
          word: String(w.word || '').trim(),
          phoneticUs: w.phoneticUs || '',
          phoneticUk: w.phoneticUk || '',
          phonetic: w.phonetic || '',
          meaning: w.meaning || '',
          hard: true,
          lookupFailed: Boolean(w.lookupFailed),
          createdAt: new Date().toISOString(),
        });
      }
    }
    const collected = [...byKey.values()];
    if (!collected.length) {
      setStatus(
        els.exportStatus,
        already.size
          ? t('没有新的难词可追加（已有词已跳过，原标记保留）')
          : t('还没有标记难词：在预览词条旁点「难」'),
        'muted'
      );
      return;
    }
    const previousWords = JSON.parse(JSON.stringify(sheet.words));
    pushUndo({
      type: 'import-batch',
      sheetId: sheet.id,
      previousWords,
    });
    sheet.words.push(...collected);
    noteSheetContentChanged(sheet);
    renderAll();
    schedulePersist();
    setStatus(
      els.exportStatus,
      msg`已追加 ${collected.length} 个难词到「${sheetListTitle(sheet)}」（可撤销）`,
      'muted'
    );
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
    if (!sheet) return t('选择记忆纸');
    return [sheetListTitle(sheet), kindLabel(sheet.kind), msg`${sheet.words.length}词`]
      .filter(Boolean)
      .join(' · ');
  }

  function renderSheetList() {
    const current = activeSheet();
    if (!sheets.length) {
      els.sheetDropdownLabel.textContent = t('暂无记忆纸，请先新建');
    } else if (current) {
      els.sheetDropdownLabel.textContent = sheetSummaryLine(current);
    } else {
      els.sheetDropdownLabel.textContent = t('选择记忆纸');
    }
    syncExportedBadgeUi(current);

    els.sheetList.innerHTML = '';
    rebuildMergeSourceSelect();
    if (!sheets.length) {
      els.sheetList.innerHTML = `<li class="muted" style="font-size:12px;padding:8px">${t("还没有记忆纸，点上方新建")}</li>`;
      return;
    }
    const sorted = sortedSheetsForDisplay();
    sorted.forEach((s) => {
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
          <button type="button" class="btn danger ghost sm" data-sheet-act="del" data-id="${s.id}">${t("删")}</button>
        </div>
      `;
      els.sheetList.appendChild(li);
    });
  }

  function legendLabels() {
    const parts = legendPartsFromText(t(settings.legendText));
    return { d1: parts[0], d3: parts[1], d5: parts[2] };
  }

  function legendHtml(pageIndex, pageCount) {
    const pageMark =
      pageCount > 1
        ? msg`<span class="legend-item page-mark">第 ${pageIndex + 1}/${pageCount} 页</span>`
        : '';
    return `
      <div class="legend">
        <span class="legend-inline">${renderLegendContentHtml(t(settings.legendText))}</span>
        ${pageMark}
      </div>
    `;
  }

  function pageHeaderHtml(title, pageIndex, pageCount, opts = {}) {
    const showCont = opts.showCont !== false;
    const cont = showCont && pageIndex > 0 ? t('<span class="title-cont">（续）</span>') : '';
    return `
      <header class="sheet-header">
        <h1>${escapeHtml(title)}${cont}</h1>
        ${legendHtml(pageIndex, pageCount)}
      </header>
    `;
  }

  function entryHtml(w, index, total, isSpell, meaningMode, canReorder = true) {
    const size = meaningSizeClass(w.meaning);
    const phonetic = formatPhoneticDisplay(w);
    const hasPhonetic = Boolean(phonetic);
    const labels = legendLabels();
    const meaningHtml = meaningMode
      ? `<div class="entry-meaning ${size}">${escapeHtml(w.meaning || '')}</div>`
      : `<div class="entry-meaning blank"></div>`;
    const wordHtml = isSpell
      ? `<div class="entry-word blank" aria-label="${t("拼写留白")}"></div>`
      : `<div class="entry-word">${escapeHtml(w.word)}</div>`;
    const failClass = w.lookupFailed ? ' lookup-failed' : '';
    const hardOn = Boolean(w.hard);
    const hardClass = hardOn ? ' is-hard' : '';
    const titleHint = w.lookupFailed
      ? t('未查到释义，点击修改')
      : hardOn
        ? t('难词 · 点击编辑')
        : t('点击编辑');
    const hardBtn = `<button type="button" class="reorder-btn hard-flag${
      hardOn ? ' is-on' : ''
    }" data-act="hard" data-id="${w.id}" tabindex="-1" title="${
      hardOn ? t('取消难词标记') : t('标为难词')
    }">${t("难")}</button>`;
    const reorderHtml = canReorder
      ? `<div class="entry-reorder no-print" aria-hidden="true">
              <button type="button" class="reorder-btn" data-act="up" data-id="${w.id}" ${index === 0 ? 'disabled' : ''} tabindex="-1" title="${t("上移")}">↑</button>
              <button type="button" class="reorder-btn" data-act="down" data-id="${w.id}" ${index === total - 1 ? 'disabled' : ''} tabindex="-1" title="${t("下移")}">↓</button>
              ${hardBtn}
              <button type="button" class="reorder-btn danger" data-act="del" data-id="${w.id}" tabindex="-1" title="${t("删除")}">×</button>
            </div>`
      : `<div class="entry-reorder no-print" aria-hidden="true">
              ${hardBtn}
              <button type="button" class="reorder-btn danger" data-act="del" data-id="${w.id}" tabindex="-1" title="${t("删除")}">×</button>
            </div>`;
    return `
      <article class="entry ${hasPhonetic ? 'has-phonetic' : 'no-phonetic'}${failClass}${hardClass}" data-word-id="${w.id}" title="${escapeAttr(titleHint)}">
        <div class="entry-row">
          ${wordHtml}
          <div class="entry-phonetic${hasPhonetic ? '' : ' is-empty'}">${escapeHtml(phonetic)}</div>
          ${meaningHtml}
          <div class="entry-checks">
            ${reorderHtml}
            <span class="check-box" title="${escapeAttr(labels.d1)}"></span>
            <span class="check-box" title="${escapeAttr(labels.d3)}"></span>
            <span class="check-box" title="${escapeAttr(labels.d5)}"></span>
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

  function updateSheetStatsMeta(wordCount, pageCount) {
    if (!els.sheetStatsMeta) return;
    const n = Math.max(0, Number(wordCount) || 0);
    const p = Math.max(0, Number(pageCount) || 0);
    if (!n) {
      els.sheetStatsMeta.textContent = '';
      return;
    }
    els.sheetStatsMeta.textContent = msg`${n} 词 · 约 ${Math.max(1, p)} 页`;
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

  let shuffledPdfOrder = null;

  function pdfWordOrder(sheet, shuffle) {
    if (!shuffle) {
      shuffledPdfOrder = null;
      return sortWordsForDisplay(sheet.words, settings.wordSort);
    }
    const entries = new Set(sheet.words);
    if (
      shuffledPdfOrder?.sheetId !== sheet.id ||
      shuffledPdfOrder.words.length !== sheet.words.length ||
      shuffledPdfOrder.words.some((word) => !entries.has(word))
    ) {
      shuffledPdfOrder = { sheetId: sheet.id, words: shuffleCopy(sheet.words) };
    }
    return shuffledPdfOrder.words;
  }

  function renderEntriesInColumns(
    pageWords,
    total,
    startIndex,
    isSpell,
    meaningMode,
    canReorder,
    balanced,
    colCount
  ) {
    if (!balanced) {
      let globalIndex = startIndex;
      const entries = pageWords
        .map((w) => {
          const item = entryHtml(w, globalIndex, total, isSpell, meaningMode, canReorder);
          globalIndex += 1;
          return item;
        })
        .join('');
      return { html: `<div class="sheet-columns">${entries}</div>`, nextIndex: globalIndex };
    }
    const cols = splitWordsIntoEqualColumns(pageWords, colCount);
    let globalIndex = startIndex;
    const colHtml = cols
      .map((colWords) => {
        const inner = colWords
          .map((w) => {
            const item = entryHtml(w, globalIndex, total, isSpell, meaningMode, canReorder);
            globalIndex += 1;
            return item;
          })
          .join('');
        return `<div class="sheet-col">${inner}</div>`;
      })
      .join('');
    const columnGap = colCount === 1 ? 0 : colCount >= 3 ? 3.5 : 5;
    return {
      html: `<div class="sheet-columns is-balanced" style="--sheet-cols:${colCount};--sheet-col-gap:${columnGap}mm">${colHtml}</div>`,
      nextIndex: globalIndex,
    };
  }

  function paginateBalancedChunks(words, chunkSize, colCount, kindClass, title, blankWords, meaningMode) {
    const root = document.createElement('div');
    root.className = 'sheet-measure-root';
    root.setAttribute('aria-hidden', 'true');
    // 测量时给份数标签预留空间，避免长标题在实际页面多折一行。
    root.innerHTML = `<div class="sheet sheet-page${kindClass}">${pageHeaderHtml(
      `${title} · ${words.length}/${words.length}`, 0, 1, { showCont: false }
    )}</div>`;
    document.body.appendChild(root);
    const page = root.firstElementChild;
    const fits = (entries) => {
      page.querySelector('.sheet-columns')?.remove();
      page.insertAdjacentHTML('beforeend', renderEntriesInColumns(
        entries, words.length, 0, blankWords, meaningMode, false, true, colCount
      ).html);
      const columns = page.lastElementChild;
      fitColumnsHeight(page, columns);
      alignPhoneticWordColumns(root);
      return !columnsOverflow(columns);
    };
    const pages = [];
    try {
      for (const chunk of chunkWords(words, chunkSize)) {
        let offset = 0;
        while (offset < chunk.length) {
          const remaining = chunk.slice(offset);
          if (fits(remaining)) {
            pages.push(remaining);
            break;
          }
          let low = 1;
          let high = remaining.length - 1;
          while (low < high) {
            const mid = Math.ceil((low + high) / 2);
            if (fits(remaining.slice(0, mid))) low = mid;
            else high = mid - 1;
          }
          pages.push(remaining.slice(0, low));
          offset += low;
        }
      }
      return pages;
    } finally {
      root.remove();
    }
  }

  /**
   * @param {any[]} words
   * @param {string} kind
   * @param {boolean} isSpell
   * @param {boolean} meaningMode
   * @param {string} title
   * @param {string} kindClass
   * @param {string=} pageClassExtra
   * @param {boolean=} canReorder
   * @param {{ balanced?: boolean, columnCount?: number, chunkSize?: number, pageOffset?: number, repeatToPageCount?: number }=} layout
   */
  function buildPagedHtml(
    words,
    kind,
    isSpell,
    meaningMode,
    title,
    kindClass,
    pageClassExtra = '',
    canReorder = true,
    layout = {}
  ) {
    if (!words.length) return { html: '', pageCount: 0 };
    const balanced = Boolean(layout.balanced);
    const colCount = clampColumnCount(
      layout.columnCount != null ? layout.columnCount : settings.columnCount
    );
    const chunkSize = clampChunkSize(layout.chunkSize);
    let pages = balanced && chunkSize > 0
      ? paginateBalancedChunks(words, chunkSize, colCount, kindClass, title, isSpell, meaningMode)
      : paginateWords(words, kind, isSpell, meaningMode, title);
    const requestedPages = normalizePracticePageCount(layout.repeatToPageCount);
    if (requestedPages) {
      const sourcePages = pages;
      pages = Array.from({ length: requestedPages }, (_, i) => sourcePages[i % sourcePages.length]);
    }
    const total = words.length;
    let globalIndex = 0;
    const html = pages
      .map((pageWords, pageIndex) => {
        const chunkLabeled = balanced && chunkSize > 0 && pages.length > 1;
        const pageTitle = chunkLabeled ? `${title} · ${pageIndex + 1}/${pages.length}` : title;
        const rendered = renderEntriesInColumns(
          pageWords,
          total,
          globalIndex,
          isSpell,
          meaningMode,
          canReorder,
          balanced,
          colCount
        );
        globalIndex = rendered.nextIndex;
        return `
          <div class="sheet sheet-page${kindClass}${pageClassExtra}" data-page="${(layout.pageOffset || 0) + pageIndex + 1}">
            ${pageHeaderHtml(pageTitle, pageIndex, pages.length, { showCont: !chunkLabeled })}
            ${rendered.html}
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
    if (opts.resetPage) {
      previewPageIndex = 0;
      els.sheet.parentElement.scrollTop = 0;
    }

    if (!sheet) {
      syncWordFilterMeta(0, 0);
      updateSheetStatsMeta(0, 0);
      els.sheet.innerHTML = `<div class="sheet sheet-page"><div class="empty-sheet">${t("请先新建记忆纸")}</div></div>`;
      previewPageCount = 1;
      previewPageIndex = 0;
      updatePageNav();
      return;
    }

    const kind = normalizeKind(sheet.kind);
    const isSpell = kind === 'spell';
    const blankWords =
      isSpell ||
      Boolean(
        opts.blankWords != null ? opts.blankWords : settings.exportBlankWords
      );
    const title = sheetPrintTitle(sheet);
    const kindClass = kind !== 'normal' ? ` ${kind}` : '';
    const sourceWords = Array.isArray(opts.words) ? opts.words : sheet.words;
    const sortedSource = Array.isArray(opts.words) ? sourceWords : pdfWordOrder(sheet, settings.exportShuffle);
    const words = Array.isArray(opts.words)
      ? sortedSource
      : filterWordsByQuery(sortedSource, wordFilterQuery);
    const canReorder =
      !Array.isArray(opts.words) &&
      !settings.exportShuffle &&
      normalizeWordSort(settings.wordSort) === 'manual' &&
      !String(wordFilterQuery || '').trim();

    if (!Array.isArray(opts.words)) {
      syncWordFilterMeta(words.length, sourceWords.length);
    }

    if (!words.length && !sourceWords.length) {
      els.sheet.innerHTML = `
        <div class="sheet sheet-page${kindClass}">
          ${pageHeaderHtml(title, 0, 1)}
          <div class="empty-sheet">
            <ol class="empty-guide">
              <li>${t('勾选英汉 / 英英')}</li>
              <li>${t("输入单词并查询")}</li>
              <li>${t("勾选释义后加入")}</li>
            </ol>
            <div class="empty-sheet-actions no-print">
              <button type="button" class="btn primary sm" data-act="load-sample">${t("一键导入示例词")}</button>
            </div>
          </div>
        </div>
      `;
      previewPageCount = 1;
      previewPageIndex = 0;
      updateSheetStatsMeta(0, 0);
      updatePageNav();
      return;
    }

    if (!words.length && sourceWords.length) {
      els.sheet.innerHTML = msg`
        <div class="sheet sheet-page${kindClass}">
          ${pageHeaderHtml(title, 0, 1)}
          <div class="empty-sheet">无匹配「${escapeHtml(wordFilterQuery)}」的词条</div>
        </div>
      `;
      previewPageCount = 1;
      previewPageIndex = 0;
      updateSheetStatsMeta(sourceWords.length, 0);
      updatePageNav();
      return;
    }

    const meaningMode = blankWords || sheet.printMeaning !== false;
    const pagination = opts.chunkSize != null ? opts : currentPdfPagination();
    const layoutOpts = {
      balanced: Boolean(pagination.balancedColumns),
      columnCount: pagination.columnCount ?? settings.columnCount,
      chunkSize: clampChunkSize(pagination.chunkSize),
    };
    const practice = buildPagedHtml(
      words,
      kind,
      blankWords,
      meaningMode,
      title,
      kindClass,
      '',
      canReorder,
      layoutOpts
    );
    let html = practice.html;
    let pageCount = practice.pageCount;
    const extraPracticePages = normalizePracticePageCount(opts.extraPracticePages ?? settings.exportBlankPracticePages);
    if (extraPracticePages) {
      const extra = buildPagedHtml(
        words,
        kind,
        true,
        true,
        msg`${title} · 拼写练习`,
        kindClass,
        ' blank-practice-page',
        false,
        { ...layoutOpts, repeatToPageCount: extraPracticePages, pageOffset: pageCount }
      );
      html += extra.html;
      pageCount += extra.pageCount;
    }

    if (opts.includeAnswerPage ?? settings.exportAnswerPage) {
      const answerTitle = msg`${title} · 答案`;
      const answer = buildPagedHtml(
        words,
        kind,
        false,
        true,
        answerTitle,
        kindClass,
        ' answer-page',
        false,
        { ...layoutOpts, pageOffset: pageCount }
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
    updateSheetStatsMeta(words.length, pageCount);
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
      els.listTitleInput.value = sheet ? sheetListTitle(sheet) : '';
    }
    if (!isEditingTitleInput(els.printTitleInput)) {
      els.printTitleInput.value = sheet ? sheetPrintTitle(sheet) : '';
    }
    els.listTitleInput.placeholder = sheet ? t(defaultTitle(sheet.kind)) : '';
    els.printTitleInput.placeholder = sheet ? t(defaultTitle(sheet.kind)) : '';
    const printMeaningOn = isSpell ? true : !sheet || sheet.printMeaning !== false;
    const printMeaningDisabled = Boolean(isSpell) || !sheet;
    els.printMeaningToggle.checked = printMeaningOn;
    els.printMeaningToggle.disabled = printMeaningDisabled;
    if (els.settingsPrintMeaningToggle) {
      els.settingsPrintMeaningToggle.checked = printMeaningOn;
      els.settingsPrintMeaningToggle.disabled = printMeaningDisabled;
    }
    if (els.printMeaningToggleLabel) {
      els.printMeaningToggleLabel.textContent = t('打印时显示释义');
    }
    syncCollectHardBtn();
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
    const suffix =
      failed.length > 3 ? msg` 等 ${failed.length} 个` : failed.length > 1 ? `（${failed.length}）` : '';
    setStatus(els.lookupFailBanner, msg`未查到：${sample}${suffix}，点击红色词条可修改`, 'error');
    els.lookupFailBanner.classList.remove('hidden');
  }

  function renderAll() {
    renderSheetList();
    syncEditorFromActive();
    renderSheetPreview();
    syncLookupFailBanner();
    syncDuplicateStatus();
    syncRetryFailedImportBtn();
  }

  function clearWordFilterUi() {
    wordFilterQuery = '';
    if (els.wordFilterInput) els.wordFilterInput.value = '';
    syncWordFilterMeta(0, 0);
  }

  function syncWordFilterMeta(shown, total) {
    if (!els.wordFilterMeta) return;
    const q = String(wordFilterQuery || '').trim();
    if (!q || !total) {
      els.wordFilterMeta.textContent = '';
      els.wordFilterMeta.classList.add('hidden');
      return;
    }
    els.wordFilterMeta.textContent = msg`筛选 ${shown}/${total} · 导出整张纸`;
    els.wordFilterMeta.classList.remove('hidden');
  }

  function switchSheet(id) {
    if (blockWhileImporting()) return;
    if (!sheets.some((s) => s.id === id)) return;
    activeSheetId = id;
    hideCandidate();
    setDropdownOpen(false);
    clearWordFilterUi();
    renderAll();
    schedulePersist();
  }

  function newSheet(kind) {
    if (blockWhileImporting()) return;
    const sheet = createSheet(kind);
    sheets.unshift(sheet);
    activeSheetId = sheet.id;
    hideCandidate();
    setDropdownOpen(true);
    clearWordFilterUi();
    renderAll();
    schedulePersist();
    if (els.printTitleInput && !els.printTitleInput.disabled) {
      els.printTitleInput.focus();
      els.printTitleInput.select();
    } else {
      els.wordInput.focus();
    }
  }

  function deleteSheetById(id) {
    if (blockWhileImporting()) return;
    const sheet = sheets.find((s) => s.id === id);
    if (!sheet) return;
    const idx = sheets.findIndex((s) => s.id === id);
    pushUndo({
      type: 'delete-sheet',
      index: idx,
      sheet: JSON.parse(JSON.stringify(sheet)),
      activeSheetId,
    });
    sheets = sheets.filter((s) => s.id !== id);
    if (activeSheetId === id) {
      activeSheetId = sheets[0] ? sheets[0].id : null;
      hideCandidate();
    }
    renderAll();
    schedulePersist();
    setStatus(els.exportStatus, msg`已删除「${sheetListTitle(sheet)}」（可撤销）`, 'muted');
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

  let exportLayoutBackup = null;

  window.__prepareExport = (opts = {}) => {
    const sheet = activeSheet();
    if (!sheet) return;
    const words = pdfWordOrder(sheet, opts.shuffle);
    const chunkSize = clampChunkSize(opts.chunkSize);
    const balanced = Boolean(opts.balancedColumns) || chunkSize > 0;
    const colOverride =
      opts.columnCount != null && Number.isFinite(Number(opts.columnCount))
        ? clampColumnCount(opts.columnCount)
        : null;

    exportLayoutBackup = {
      columnCount: settings.columnCount,
    };
    if (colOverride != null) {
      settings.columnCount = colOverride;
      applyPageLayout();
    }

    document.body.classList.add('print-mode');
    renderSheetPreview({
      words,
      includeAnswerPage: Boolean(opts.answerPage),
      extraPracticePages: normalizePracticePageCount(opts.extraPracticePages),
      blankWords:
        opts.blankWords != null
          ? Boolean(opts.blankWords)
          : Boolean(settings.exportBlankWords),
      hideNav: true,
      balancedColumns: balanced,
      columnCount: colOverride != null ? colOverride : settings.columnCount,
      chunkSize,
    });
  };

  window.__finishExport = () => {
    document.body.classList.remove('print-mode');
    if (exportLayoutBackup) {
      settings.columnCount = exportLayoutBackup.columnCount;
      exportLayoutBackup = null;
      applyPageLayout();
    }
    cleanupMeasureRoots();
    renderSheetPreview();
  };

  async function exportCurrentPdf() {
    if (els.exportPdfBtn.disabled) return;
    closeAllMiniMenus();
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) {
      setStatus(els.exportStatus, t('请先添加单词'), 'error');
      return;
    }
    readSettingsFromUi();
    const pagination = currentPdfPagination();
    els.exportPdfBtn.disabled = true;
    setStatus(
      els.exportStatus,
      pagination.chunkSize > 0
        ? msg`正在按份导出（每份 ${pagination.chunkSize} 词 · ${pagination.columnCount} 列均分）…`
        : t('正在导出…'),
      'muted'
    );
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
        blankWords: Boolean(settings.exportBlankWords),
        extraPracticePages: settings.exportBlankPracticePages,
        ...pagination,
        lastExportDir: settings.lastExportDir || '',
        exportAskPathEveryTime: settings.exportAskPathEveryTime !== false,
      });
      if (res.canceled) setStatus(els.exportStatus, t('已取消'), 'muted');
      else if (res.ok) {
        sheet.pdfExported = true;
        rememberExportPath(res.path);
        renderSheetList();
        schedulePersist();
        setStatus(els.exportStatus, t('导出成功'), 'muted');
      } else setStatus(els.exportStatus, msg`导出失败：${res.error || t('未知错误')}`, 'error');
    } catch (err) {
      setStatus(els.exportStatus, msg`导出失败：${err.message || err}`, 'error');
    } finally {
      els.exportPdfBtn.disabled = false;
    }
  }

  async function exportCurrentCsv() {
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) {
      setStatus(els.exportStatus, t('请先添加单词'), 'error');
      return;
    }
    readSettingsFromUi();
    let flags = csvFlagsFromSettings();
    if (settings.exportCsvConfirmDialog) {
      flags = await askCsvExportColumns();
      if (!flags) {
        setStatus(els.exportStatus, t('已取消'), 'muted');
        return;
      }
    }
    const columns = csvColumnsFromFlags(flags);
    if (!columns.length) {
      setStatus(els.exportStatus, t('请至少勾选一列再导出'), 'error');
      return;
    }
    try {
      const sortedRows = sortWordsForDisplay(sheet.words, settings.wordSort);
      const res = await window.api.exportCsv({
        fileBase: sheetPrintTitle(sheet),
        columns,
        lastExportDir: settings.lastExportDir || '',
        exportAskPathEveryTime: settings.exportAskPathEveryTime !== false,
        rows: sortedRows.map((w) => ({
          word: w.word || '',
          phoneticUs: w.phoneticUs || w.phonetic || '',
          phoneticUk: w.phoneticUk || '',
          meaning: w.meaning || '',
        })),
      });
      if (res.canceled) setStatus(els.exportStatus, t('已取消'), 'muted');
      else if (res.ok) {
        rememberExportPath(res.path);
        schedulePersist();
        setStatus(
          els.exportStatus,
          t('导出成功'),
          'muted'
        );
      } else setStatus(els.exportStatus, msg`导出失败：${res.error || t('未知错误')}`, 'error');
    } catch (err) {
      setStatus(els.exportStatus, msg`导出失败：${err.message || err}`, 'error');
    }
  }

  function normalizeWordSort(value) {
    const v = String(value || 'manual');
    if (
      v === 'word-asc' ||
      v === 'word-desc' ||
      v === 'created-asc' ||
      v === 'created-desc'
    ) {
      return v;
    }
    return 'manual';
  }

  function sortWordsForDisplay(words, mode) {
    const list = Array.isArray(words) ? words.slice() : [];
    const sortMode = normalizeWordSort(mode);
    if (sortMode === 'manual' || list.length < 2) return list;
    const cmpWord = (a, b) =>
      String(a.word || '')
        .toLowerCase()
        .localeCompare(String(b.word || '').toLowerCase(), 'en', { sensitivity: 'base' });
    const cmpCreated = (a, b) =>
      String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    if (sortMode === 'word-asc') list.sort(cmpWord);
    else if (sortMode === 'word-desc') list.sort((a, b) => -cmpWord(a, b));
    else if (sortMode === 'created-asc') list.sort(cmpCreated);
    else if (sortMode === 'created-desc') list.sort((a, b) => -cmpCreated(a, b));
    return list;
  }

  function filterWordsByQuery(words, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return words;
    return words.filter((w) => {
      const hay = `${w.word || ''} ${w.meaning || ''} ${w.phoneticUs || ''} ${w.phoneticUk || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function sortedSheetsForDisplay() {
    const mode = settings.sheetSort || 'manual';
    if (mode === 'manual') return sheets.slice();
    const list = sheets.slice();
    if (mode === 'name') {
      list.sort((a, b) => sheetListTitle(a).localeCompare(sheetListTitle(b), 'zh'));
    } else if (mode === 'updated') {
      list.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    }
    return list;
  }

  function copyActiveSheet() {
    if (blockWhileImporting()) return;
    const sheet = activeSheet();
    if (!sheet) return;
    const clone = JSON.parse(JSON.stringify(sheet));
    clone.id = uid('sheet');
    clone.title = msg`${sheetListTitle(sheet)} 副本`;
    clone.printTitle = msg`${sheetPrintTitle(sheet)} 副本`;
    clone.pdfExported = false;
    clone.createdAt = new Date().toISOString();
    clone.updatedAt = clone.createdAt;
    sheets.unshift(clone);
    activeSheetId = clone.id;
    renderAll();
    schedulePersist();
    setStatus(els.exportStatus, msg`已复制：${clone.title}`, 'muted');
  }

  function rebuildMergeSourceSelect() {
    if (!els.mergeSourceSelect) return;
    const sheet = activeSheet();
    const prev = els.mergeSourceSelect.value;
    const others = sheets.filter((s) => !sheet || s.id !== sheet.id);
    els.mergeSourceSelect.innerHTML = '';
    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = others.length ? t('选择目标…') : t('无可合并纸');
    els.mergeSourceSelect.appendChild(ph);
    for (const s of others) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = msg`${sheetListTitle(s)} · ${s.words.length}词`;
      els.mergeSourceSelect.appendChild(opt);
    }
    if (prev && others.some((s) => s.id === prev)) els.mergeSourceSelect.value = prev;
    els.mergeSourceSelect.disabled = !others.length;
  }

  /** 把当前纸合并到目标纸，并删除当前纸 */
  function mergeIntoSheetId(targetId) {
    if (blockWhileImporting()) return;
    const sheet = activeSheet();
    const target = sheets.find((s) => s.id === targetId);
    if (!sheet || !target || target.id === sheet.id) return;
    closeAllMiniMenus();
    const fromTitle = sheetListTitle(sheet);
    const toTitle = sheetListTitle(target);
    const removedIndex = sheets.findIndex((s) => s.id === sheet.id);
    pushUndo({
      type: 'merge-words',
      sheetId: target.id,
      previousWords: JSON.parse(JSON.stringify(target.words)),
      removedSource: JSON.parse(JSON.stringify(sheet)),
      removedSourceIndex: removedIndex,
      previousActiveId: activeSheetId,
    });
    const existing = new Set(target.words.map((w) => String(w.word || '').toLowerCase()));
    let added = 0;
    for (const w of sheet.words || []) {
      const key = String(w.word || '').toLowerCase();
      if (!key || existing.has(key)) continue;
      target.words.push({
        ...JSON.parse(JSON.stringify(w)),
        id: uid('w'),
        createdAt: new Date().toISOString(),
      });
      existing.add(key);
      added += 1;
    }
    sheets = sheets.filter((s) => s.id !== sheet.id);
    activeSheetId = target.id;
    noteSheetContentChanged(target);
    renderAll();
    schedulePersist();
    setStatus(
      els.exportStatus,
      msg`已将「${fromTitle}」合并到「${toTitle}」+${added} 词，并删除原纸（可撤销）`,
      'muted'
    );
  }

  function mergeWordsFromOtherSheet() {
    const sheet = activeSheet();
    if (!sheet) return;
    const targetId = els.mergeSourceSelect ? String(els.mergeSourceSelect.value || '') : '';
    if (!targetId) {
      const others = sheets.filter((s) => s.id !== sheet.id);
      if (!others.length) {
        setStatus(els.exportStatus, t('没有可合并的其他记忆纸'), 'error');
        return;
      }
      setStatus(els.exportStatus, t('请先在「合并到」下拉中选择目标记忆纸'), 'error');
      if (els.mergeSourceSelect) els.mergeSourceSelect.focus();
      return;
    }
    mergeIntoSheetId(targetId);
  }

  function applyWordSortPermanently() {
    if (blockWhileImporting()) return;
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) {
      setStatus(els.exportStatus, t('当前没有可排序的词条'), 'error');
      return;
    }
    const mode = normalizeWordSort(settings.wordSort);
    if (mode === 'manual') {
      setStatus(els.exportStatus, t('已是手动顺序，无需固定'), 'muted');
      return;
    }
    pushUndo({
      type: 'reorder-words',
      sheetId: sheet.id,
      previousWords: JSON.parse(JSON.stringify(sheet.words)),
      previousSort: mode,
    });
    sheet.words = sortWordsForDisplay(sheet.words, mode);
    settings.wordSort = 'manual';
    if (els.wordSortSelect) els.wordSortSelect.value = 'manual';
    noteSheetContentChanged(sheet);
    renderAll();
    schedulePersist();
    setStatus(els.exportStatus, t('已把排序写回词表，并切回手动（可撤销）'), 'muted');
  }

  function yieldToUi() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }

  async function loadSampleWords() {
    const sample = [
      'abandon',
      'aesthetic',
      'chronic',
      'significant',
      'laboratory',
      'persistent',
      'elaborate',
      'fragile',
    ];
    // 示例始终自动查词加入，不受「逐一选择释义」影响
    await runWordImport({
      rows: sample.map((word) => ({ word })),
      suggestedTitle: t('示例词表'),
      autoMeanings: true,
    });
  }

  function performUndo() {
    if (blockWhileImporting()) return;
    const entry = undoStack.pop();
    syncUndoBtn();
    if (!entry) return;
    if (entry.type === 'clear-words') {
      const sheet = sheets.find((s) => s.id === entry.sheetId);
      if (!sheet) return;
      sheet.words = entry.words || [];
      noteSheetContentChanged(sheet);
      renderAll();
      schedulePersist();
      setStatus(els.exportStatus, t('已撤销清空'), 'muted');
      return;
    }
    if (entry.type === 'remove-words') {
      const sheet = sheets.find((s) => s.id === entry.sheetId);
      if (!sheet) return;
      for (const item of entry.words || []) {
        const idx = Math.min(Math.max(0, item.index), sheet.words.length);
        sheet.words.splice(idx, 0, item.word);
      }
      noteSheetContentChanged(sheet);
      renderAll();
      schedulePersist();
      setStatus(els.exportStatus, t('已撤销删除'), 'muted');
      return;
    }
    if (entry.type === 'delete-sheet') {
      const idx = Math.min(Math.max(0, entry.index), sheets.length);
      sheets.splice(idx, 0, entry.sheet);
      activeSheetId = entry.activeSheetId || entry.sheet.id;
      renderAll();
      schedulePersist();
      setStatus(els.exportStatus, t('已撤销删纸'), 'muted');
      return;
    }
    if (entry.type === 'merge-words' || entry.type === 'reorder-words' || entry.type === 'import-batch') {
      if (entry.createdSheetId) {
        sheets = sheets.filter((s) => s.id !== entry.createdSheetId);
        activeSheetId = entry.previousActiveId || (sheets[0] && sheets[0].id) || null;
      }
      const sheet = sheets.find((s) => s.id === entry.sheetId);
      if (sheet && entry.previousWords) {
        sheet.words = entry.previousWords;
        noteSheetContentChanged(sheet);
      }
      if (entry.type === 'merge-words' && entry.removedSource) {
        const idx = Math.min(
          Math.max(0, entry.removedSourceIndex == null ? sheets.length : entry.removedSourceIndex),
          sheets.length
        );
        sheets.splice(idx, 0, entry.removedSource);
        activeSheetId =
          entry.previousActiveId || entry.removedSource.id || activeSheetId;
      }
      if (entry.previousSort) {
        settings.wordSort = normalizeWordSort(entry.previousSort);
        if (els.wordSortSelect) els.wordSortSelect.value = settings.wordSort;
      }
      renderAll();
      schedulePersist();
      setStatus(
        els.exportStatus,
        entry.type === 'import-batch'
          ? t('已撤销导入')
          : entry.type === 'merge-words'
            ? t('已撤销合并（已恢复原纸）')
            : t('已撤销排序写回'),
        'muted'
      );
    }
  }

  function setImportButtonsDisabled(disabled) {
    if (els.importFileBtn) els.importFileBtn.disabled = disabled;
    if (els.importClipboardBtn) els.importClipboardBtn.disabled = disabled;
    if (els.importMenuBtn) els.importMenuBtn.disabled = disabled;
    if (els.retryFailedImportBtn) els.retryFailedImportBtn.disabled = disabled || !pendingImportReviews.get(activeSheetId)?.length;
  }

  const importReviewDialog = document.getElementById('importReviewDialog');
  const importReviewList = document.getElementById('importReviewList');
  const importReviewSummary = document.getElementById('importReviewSummary');
  const saveImportReviewBtn = document.getElementById('saveImportReviewBtn');

  function reviewRows() {
    return pendingImportReviews.get(reviewSheetId) || [];
  }

  function refreshReviewSummary() {
    const rows = reviewRows();
    const sheet = sheets.find((item) => item.id === reviewSheetId);
    importReviewSummary.textContent = msg`「${sheetListTitle(sheet)}」还有 ${rows.length} 条待处理。填写释义或重新查词后，可一起加入。`;
    saveImportReviewBtn.disabled = !rows.some((row) => row.meaning?.trim());
    syncRetryFailedImportBtn();
  }

  function renderImportReview() {
    const rows = reviewRows();
    importReviewList.replaceChildren();
    for (const row of rows) {
      const item = document.createElement('li');
      item.className = 'import-review-item';
      item.innerHTML = `
        <div class="import-review-row">
          <label for="review-${escapeAttr(row.id)}" class="import-review-word">${escapeHtml(row.word)}</label>
          <button type="button" class="btn ghost sm" data-action="retry">${t("重试")}</button>
          <button type="button" class="btn ghost sm" data-action="skip">${t("跳过")}</button>
        </div>
        <textarea id="review-${escapeAttr(row.id)}" rows="1" placeholder="${t("输入释义")}"></textarea>
        <p class="status muted" role="status"></p>`;
      const input = item.querySelector('textarea');
      const message = item.querySelector('[role="status"]');
      const retry = item.querySelector('[data-action="retry"]');
      input.value = row.meaning || '';
      input.addEventListener('input', () => {
        row.meaning = input.value;
        refreshReviewSummary();
        schedulePersist();
      });
      item.querySelector('[data-action="skip"]').addEventListener('click', () => {
        const current = reviewRows();
        current.splice(current.indexOf(row), 1);
        schedulePersist();
        renderImportReview();
      });
      retry.addEventListener('click', async () => {
        retry.disabled = true;
        const previousMeaning = input.value;
        setStatus(message, t('查询中…'), 'muted');
        try {
          const needEn = Boolean(settings.needEn);
          const needZh = Boolean(settings.needZh) || !needEn;
          const result = await lookupForImport(row.word, needEn, needZh);
          if (!item.isConnected) return;
          const meaning = result.ok ? buildMeaningFromLookup(result, { needEn, needZh }) : '';
          if (!meaning) {
            setStatus(message, result.error || t('仍未查到释义，可手动填写'), 'error');
            return;
          }
          Object.assign(row, phoneticsFromLookup(result));
          if (input.value === previousMeaning) row.meaning = input.value = meaning;
          setStatus(message, input.value === meaning ? t('已填入查询结果') : t('已保留手动输入'), 'muted');
          refreshReviewSummary();
          schedulePersist();
        } catch (err) {
          setStatus(message, err.message || String(err), 'error');
        } finally {
          retry.disabled = false;
        }
      });
      importReviewList.append(item);
    }
    refreshReviewSummary();
    if (!rows.length && importReviewDialog.open) importReviewDialog.close();
  }

  function openImportReview(sheetId = activeSheetId) {
    if (!pendingImportReviews.get(sheetId)?.length || importReviewDialog.open) return;
    reviewSheetId = sheetId;
    renderImportReview();
    importReviewDialog.showModal();
  }

  saveImportReviewBtn.addEventListener('click', () => {
    const sheet = sheets.find((item) => item.id === reviewSheetId);
    const rows = reviewRows();
    const complete = rows.filter((row) => row.meaning?.trim());
    if (!sheet || !complete.length) return;
    pushUndo({ type: 'import-batch', sheetId: sheet.id, previousWords: sheet.words.slice() });
    sheet.words.push(...complete.map((row) => ({ ...row, meaning: row.meaning.trim(), lookupFailed: false })));
    pendingImportReviews.set(sheet.id, rows.filter((row) => !complete.includes(row)));
    noteSheetContentChanged(sheet);
    renderAll();
    renderImportReview();
    schedulePersist();
    setStatus(els.exportStatus, msg`已加入 ${complete.length} 条处理后的词（可撤销）`, 'muted');
  });

  function lookupForImport(word, needEn, needZh) {
    return window.api.lookupWord({
      word, needEn, needZh,
      dictSource: settings.dictSource,
      onlineProvider: settings.onlineProvider,
      customOnlineApis: settings.customOnlineApis,
      localDictPath: settings.localDictPath,
      localDictFallbackOnline: settings.localDictFallbackOnline,
    });
  }

  /**
   * @param {{ rows: {word:string}[], suggestedTitle?: string, path?: string, autoMeanings?: boolean }} payload
   */
  async function runWordImport(payload) {
    if (csvImporting) return;
    if (els.lookupBtn.disabled) {
      setStatus(els.exportStatus, t('请等当前查词完成后再导入'), 'muted');
      return;
    }
    const rows = Array.isArray(payload.rows) ? payload.rows : [];
    const words = rows.map((r) => String(r.word || '').trim()).filter(Boolean);
    if (!words.length) {
      setStatus(els.exportStatus, t('没有可导入的单词'), 'error');
      return;
    }

    readSettingsFromUi();
    let needEn = Boolean(settings.needEn);
    let needZh = Boolean(settings.needZh);
    // 示例/强制自动：跳过逐一选释义
    const selectMeanings = payload.autoMeanings ? false : Boolean(settings.importSelectMeanings);
    if (!needEn && !needZh) {
      if (payload.autoMeanings) {
        needZh = true;
      } else {
        setStatus(els.exportStatus, t('请至少勾选英汉或英英后再导入'), 'error');
        return;
      }
    }

    // 无确认弹窗：按 importMode（追加 / 新建）
    const importMode = settings.importMode === 'new' ? 'new' : 'append';
    const previousActiveId = activeSheetId;
    let createdSheetId = null;
    let sheet = activeSheet();
    let previousWords = sheet ? JSON.parse(JSON.stringify(sheet.words)) : [];

    if (importMode === 'new' || !sheet) {
      sheet = createSheet('normal');
      if (payload.suggestedTitle) {
        sheet.title = String(payload.suggestedTitle).slice(0, 80);
        sheet.printTitle = sheet.title;
      }
      sheets.unshift(sheet);
      activeSheetId = sheet.id;
      createdSheetId = sheet.id;
      previousWords = [];
    } else if (!sheet.words.length && payload.suggestedTitle) {
      const t = String(payload.suggestedTitle).slice(0, 80);
      if (!String(sheet.title || '').trim()) sheet.title = t;
      if (!String(sheet.printTitle || '').trim()) sheet.printTitle = t;
    }

    hideCandidate();
    csvImporting = true;
    importAbortRequested = false;
    setImportButtonsDisabled(true);
    syncCancelImportBtn();
    if (selectMeanings && els.cancelCandidateBtn) {
      els.cancelCandidateBtn.textContent = t('跳过');
    }

    let okCount = 0;
    let failCount = 0;
    let skipCount = 0;
    let removedFailCount = 0;
    const total = words.length;
    const failedIds = [];

    try {
      for (let i = 0; i < total; i++) {
        if (importAbortRequested) break;
        const word = words[i];
        setStatus(els.exportStatus, msg`导入中 ${i + 1}/${total}`, 'muted');
        if (i > 0 && i % 2 === 0) await yieldToUi();
        if (importAbortRequested) break;

        let lookupRes = null;
        try {
          lookupRes = await lookupForImport(word, needEn, needZh);
        } catch (err) {
          lookupRes = { ok: false, error: String(err && err.message ? err.message : err) };
        }

        if (importAbortRequested) break;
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
              ? msg`导入 ${i + 1}/${total}：勾选释义后加入，或点「跳过」`
              : msg`导入 ${i + 1}/${total}：未查到，可手填或跳过`,
            lookupOk ? undefined : 'error'
          );
          const choice = await waitForImportChoice();
          if (importAbortRequested) break;
          if (choice === 'added') {
            const added = sheet.words[sheet.words.length - 1];
            const failed = !lookupOk && !String(added.meaning || '').trim();
            added.lookupFailed = failed;
            if (failed) {
              failedIds.push(added.id);
              failCount += 1;
            } else {
              okCount += 1;
            }
          } else {
            skipCount += 1;
            hideCandidate();
          }
        } else {
          const phonetics = phoneticsFromLookup(data);
          const meaning = buildMeaningFromLookup(data, { needEn, needZh });
          const failed = !lookupOk || !String(meaning || '').trim();
          const entry = {
            id: uid('w'),
            word,
            phoneticUs: phonetics.phoneticUs,
            phoneticUk: phonetics.phoneticUk,
            phonetic: '',
            meaning,
            lookupFailed: failed,
            createdAt: new Date().toISOString(),
          };
          sheet.words.push(entry);
          if (failed) failedIds.push(entry.id);
          if (lookupOk && !failed) okCount += 1;
          else failCount += 1;
        }
      }

      // 成功词直接入表，待处理的词留到导入完成后集中编辑。
      if (failedIds.length) {
        const before = sheet.words.length;
        const failSet = new Set(failedIds);
        const removed = sheet.words.filter((w) => failSet.has(w.id));
        sheet.words = sheet.words.filter((w) => !failSet.has(w.id));
        removedFailCount = before - sheet.words.length;
        pendingImportReviews.set(sheet.id, [...(pendingImportReviews.get(sheet.id) || []), ...removed]);
      }

      hideCandidate();
      const changed = Boolean(createdSheetId || okCount);
      if (changed) {
        noteSheetContentChanged(sheet);
        pushUndo({
          type: 'import-batch',
          sheetId: sheet.id,
          createdSheetId,
          previousActiveId,
          previousWords,
        });
      }
      renderAll();
      schedulePersist();
      syncRetryFailedImportBtn();

      const parts = [msg`成功 ${okCount}`];
      const previousIds = new Set(previousWords.map((entry) => entry.id));
      const seenWords = new Set(previousWords.map((entry) => wordKey(entry.word)));
      let duplicateCount = 0;
      for (const entry of sheet.words) {
        if (previousIds.has(entry.id)) continue;
        const key = wordKey(entry.word);
        if (seenWords.has(key)) duplicateCount += 1;
        seenWords.add(key);
      }
      if (duplicateCount) parts.push(msg`已保留重复词 ${duplicateCount} 条`);
      if (failCount) {
        parts.push(msg`待处理 ${removedFailCount} 条`);
      }
      if (skipCount) parts.push(msg`跳过 ${skipCount}`);
      if (importAbortRequested) parts.push(t('已取消'));
      if (changed) parts.push(t('可撤销'));
      setStatus(els.lookupStatus, '');
      setStatus(
        els.exportStatus,
        msg`导入完成：${parts.join(' · ')}${payload.path ? ` · ${payload.path}` : ''}`,
        failCount && !okCount ? 'error' : 'muted'
      );
    } finally {
      const showReview = removedFailCount > 0 && !importAbortRequested;
      csvImporting = false;
      importAbortRequested = false;
      importChoiceResolver = null;
      setImportButtonsDisabled(false);
      syncRetryFailedImportBtn();
      syncCancelImportBtn();
      if (els.cancelCandidateBtn) els.cancelCandidateBtn.textContent = t('取消');
      if (showReview) openImportReview(sheet.id);
    }
  }

  async function importWordsFromFile() {
    if (csvImporting) return;
    try {
      const res = await window.api.importWordsFile();
      if (res.canceled) {
        setStatus(els.exportStatus, t('已取消'), 'muted');
        return;
      }
      if (!res.ok) {
        setStatus(els.exportStatus, msg`导入失败：${res.error || t('未知错误')}`, 'error');
        return;
      }
      await runWordImport(res);
    } catch (err) {
      setStatus(els.exportStatus, msg`导入失败：${err.message || err}`, 'error');
    }
  }

  async function importWordsFromClipboard() {
    if (csvImporting) return;
    try {
      const text = await navigator.clipboard.readText();
      if (!String(text || '').trim()) {
        setStatus(els.exportStatus, t('剪贴板为空'), 'error');
        return;
      }
      const res = await window.api.parseWordsText(text);
      if (!res.ok) {
        setStatus(els.exportStatus, msg`导入失败：${res.error || t('未知错误')}`, 'error');
        return;
      }
      await runWordImport(res);
    } catch (err) {
      setStatus(
        els.exportStatus,
        msg`无法读取剪贴板：${err.message || err}（请检查权限）`,
        'error'
      );
    }
  }

  function isEditableTarget(el) {
    if (!el || !(el instanceof Element)) return false;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (el.isContentEditable) return true;
    return Boolean(el.closest && el.closest('[contenteditable="true"]'));
  }

  function handleMenuAction(payload) {
    if (startupLanguageDialog.open) return;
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
      persist({ announce: true });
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
    if (action === 'app-undo') {
      if (isEditableTarget(document.activeElement)) {
        try {
          document.execCommand('undo');
        } catch {
          /* ignore */
        }
        return;
      }
      performUndo();
      return;
    }
    if (action === 'focus-lookup') {
      els.wordInput.focus();
      els.wordInput.select();
      return;
    }
    if (action === 'refresh-preview') {
      renderAll();
      setStatus(els.saveStatus, t('预览已刷新'), 'muted');
    }
  }

  // events
  if (els.newSheetMenuBtn && els.newSheetMenuPanel) {
    els.newSheetMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = els.newSheetMenuPanel.classList.contains('hidden');
      closeAllMiniMenus();
      setMiniMenuOpen(els.newSheetMenuPanel, els.newSheetMenuBtn, open);
    });
  }
  function onNewSheetKind(kind) {
    closeAllMiniMenus();
    newSheet(kind);
  }
  if (els.newNormalBtn) els.newNormalBtn.addEventListener('click', () => onNewSheetKind('normal'));
  if (els.newHardBtn) els.newHardBtn.addEventListener('click', () => onNewSheetKind('hard'));
  els.sheetDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllMiniMenus();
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
    if (!item) return;
    if (item.classList.contains('active')) return;
    switchSheet(item.dataset.id);
  });

  els.listTitleInput.addEventListener('input', (e) => {
    if (e.isComposing || titleInputComposing) return;
    const sheet = activeSheet();
    if (!sheet) return;
    sheet.title = els.listTitleInput.value;
    sheet.updatedAt = new Date().toISOString();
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
    if (!els.sheetActionsMenu.contains(e.target)) {
      setMiniMenuOpen(els.sheetActionsPanel, els.sheetActionsBtn, false);
    }
    if (els.newSheetMenu && !els.newSheetMenu.contains(e.target)) {
      setMiniMenuOpen(els.newSheetMenuPanel, els.newSheetMenuBtn, false);
    }
    if (els.importMenu && !els.importMenu.contains(e.target)) {
      setMiniMenuOpen(els.importMenuPanel, els.importMenuBtn, false);
    }
    if (!els.pdfOptionsMenu.contains(e.target)) {
      setMiniMenuOpen(els.pdfOptionsPanel, els.pdfOptionsBtn, false);
    }
    if (!els.pdfPresetsMenu.contains(e.target)) {
      setMiniMenuOpen(els.pdfPresetsPanel, els.pdfPresetsBtn, false);
      setDailyPresetFieldsOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (importReviewDialog.open) return;
    if (e.key === 'Escape') {
      for (const [panel, button] of [
        [els.sheetActionsPanel, els.sheetActionsBtn],
        [els.pdfOptionsPanel, els.pdfOptionsBtn],
        [els.pdfPresetsPanel, els.pdfPresetsBtn],
      ]) {
        if (!panel.classList.contains('hidden')) {
          setMiniMenuOpen(panel, button, false);
          setDailyPresetFieldsOpen(false);
          button.focus();
          return;
        }
      }
      setDropdownOpen(false);
      closeAllMiniMenus();
      if (isSettingsOpen()) closeSettings();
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
  els.editWord.addEventListener('input', syncDuplicateStatus);
  els.cancelCandidateBtn.addEventListener('click', () => {
    hideCandidate();
    if (resolveImportChoice('skip')) {
      setStatus(els.lookupStatus, t('已跳过'));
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
  if (els.settingsNav) {
    els.settingsNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-settings-tab]');
      if (!btn) return;
      setSettingsTab(btn.getAttribute('data-settings-tab'));
    });
    els.settingsNav.addEventListener('keydown', (e) => {
      const tabs = [...els.settingsNav.querySelectorAll('[data-settings-tab]')];
      if (!tabs.length) return;
      const idx = tabs.findIndex((t) => t.classList.contains('is-active'));
      let next = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      setSettingsTab(tabs[next].getAttribute('data-settings-tab'));
      tabs[next].focus();
    });
  }
  if (els.settingsDialog) {
    els.settingsDialog.addEventListener('close', () => {
      onSettingsChange(true);
    });
  }

  const dataButtons = ['backupDataBtn', 'restoreBackupBtn', 'openDataFolderBtn'].map((id) => document.getElementById(id));
  const dataSettingsStatus = document.getElementById('dataSettingsStatus');

  for (const [index, action] of ['backupData', 'restoreBackup', 'openDataFolder'].entries()) {
    dataButtons[index].addEventListener('click', async () => {
      if (action !== 'openDataFolder' && blockWhileImporting()) {
        setStatus(dataSettingsStatus, t('等导入完成或取消后再备份和恢复。'), 'error');
        return;
      }
      const wasAllowed = allowPersist;
      const restoring = action === 'restoreBackup';
      dataButtons.forEach((button) => { button.disabled = true; });
      setStatus(dataSettingsStatus, '');
      try {
        if (action !== 'openDataFolder' && !(await window.__flushStore())) {
          throw new Error(t('当前数据保存失败，请先解决保存问题'));
        }
        if (restoring) allowPersist = false;
        const result = await window.api[action]();
        if (result.canceled) return;
        if (!result.ok) throw new Error(result.error || t('操作失败'));
        if (restoring) {
          undoStack = [];
          hideCandidate();
          clearWordFilterUi();
          allowPersist = true;
          await applyLoadedStore(result.store);
          setStatus(dataSettingsStatus, msg`已恢复。恢复前的备份：${result.recoveryPath}`);
        } else if (action === 'backupData') {
          setStatus(dataSettingsStatus, msg`已备份到：${result.path}`);
        }
      } catch (err) {
        setStatus(dataSettingsStatus, err.message || String(err), 'error');
      } finally {
        if (restoring && !allowPersist) allowPersist = wasAllowed;
        dataButtons.forEach((button) => { button.disabled = false; });
      }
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
  if (els.titleFontSizeInput) {
    els.titleFontSizeInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.legendFontSizeInput) {
    els.legendFontSizeInput.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  for (const legendEl of [els.legendTextInput, els.checkBoxSizeInput, els.checkBoxGapInput]) {
    if (!legendEl) continue;
    legendEl.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
    legendEl.addEventListener('input', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.resetSettingsDefaultsBtn) {
    els.resetSettingsDefaultsBtn.addEventListener('click', () => {
      resetSettingsToDefaults().catch((err) => {
        setStatus(els.exportStatus, msg`恢复默认失败：${err.message || err}`, 'error');
      });
    });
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
      if (blockWhileImporting()) return;
      const id = btn.getAttribute('data-id');
      const act = btn.getAttribute('data-act');
      if (act === 'load-sample') {
        loadSampleWords().catch((err) =>
          setStatus(els.exportStatus, msg`示例导入失败：${err.message || err}`, 'error')
        );
        return;
      }
      if (act === 'del') removeWord(id);
      if (act === 'up') moveWord(id, -1);
      if (act === 'down') moveWord(id, 1);
      if (act === 'hard') toggleHardWord(id);
      return;
    }
    const entry = e.target.closest('.entry[data-word-id]');
    if (entry && !blockWhileImporting()) beginEditWord(entry.getAttribute('data-word-id'));
  });

  els.clearAllBtn.addEventListener('click', () => {
    if (blockWhileImporting()) return;
    const sheet = activeSheet();
    if (!sheet || !sheet.words.length) return;
    closeAllMiniMenus();
    pushUndo({
      type: 'clear-words',
      sheetId: sheet.id,
      words: JSON.parse(JSON.stringify(sheet.words)),
    });
    sheet.words = [];
    noteSheetContentChanged(sheet);
    hideCandidate();
    renderAll();
    schedulePersist();
    setStatus(els.exportStatus, t('已清空（可撤销）'), 'muted');
  });

  els.exportPdfBtn.addEventListener('click', () => exportCurrentPdf());
  for (const [panel, button] of [
    [els.sheetActionsPanel, els.sheetActionsBtn],
    [els.pdfOptionsPanel, els.pdfOptionsBtn],
    [els.pdfPresetsPanel, els.pdfPresetsBtn],
  ]) {
    button.addEventListener('click', () => {
      const open = panel.classList.contains('hidden');
      closeAllMiniMenus();
      setMiniMenuOpen(panel, button, open);
    });
  }
  if (els.exportCsvBtn) els.exportCsvBtn.addEventListener('click', () => exportCurrentCsv());
  if (els.importMenuBtn && els.importMenuPanel) {
    els.importMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = els.importMenuPanel.classList.contains('hidden');
      closeAllMiniMenus();
      setMiniMenuOpen(els.importMenuPanel, els.importMenuBtn, open);
    });
  }
  if (els.importFileBtn) {
    els.importFileBtn.addEventListener('click', () => {
      closeAllMiniMenus();
      importWordsFromFile();
    });
  }
  if (els.importClipboardBtn) {
    els.importClipboardBtn.addEventListener('click', () => {
      closeAllMiniMenus();
      importWordsFromClipboard();
    });
  }
  if (els.retryFailedImportBtn) {
    els.retryFailedImportBtn.addEventListener('click', () => openImportReview());
  }
  for (const [button, preset] of [
    [els.presetDefaultBtn, 'default'],
    [els.presetExamBtn, 'exam'],
    [els.presetSpellingBtn, 'spelling'],
  ]) {
    button.addEventListener('click', () => {
      applyPrintPreset(preset);
      setDailyPresetFieldsOpen(false);
    });
  }
  els.presetDailyBtn.addEventListener('click', () => {
    const open = els.dailyPresetFields.classList.contains('hidden') || settings.printPreset?.name !== 'daily';
    applyPrintPreset('daily');
    setDailyPresetFieldsOpen(open);
  });
  if (els.collectHardBtn) {
    els.collectHardBtn.addEventListener('click', () => collectHardWords());
  }
  const onChunkExportSettingChange = () => {
    readSettingsFromUi();
    const n = clampChunkSize(settings.exportChunkSize);
    els.exportChunkSizeInput.value = String(n);
    const c = clampColumnCount(settings.exportChunkColumns || 2);
    noteLayoutSettingsChanged();
    renderSheetPreview({ resetPage: true });
    schedulePersist();
    if (n > 0) {
      setStatus(els.exportStatus, msg`按份导出已开：每份 ${n} 词 · ${c} 列均分留白`, 'muted');
    } else {
      setStatus(els.exportStatus, t('按份导出已关：导出 PDF 将按整表分页'), 'muted');
    }
  };
  if (els.exportChunkSizeInput) {
    els.exportChunkSizeInput.addEventListener('change', onChunkExportSettingChange);
  }
  if (els.exportChunkColsSelect) {
    els.exportChunkColsSelect.addEventListener('change', onChunkExportSettingChange);
  }
  if (els.cancelImportBtn) {
    els.cancelImportBtn.addEventListener('click', () => {
      if (!csvImporting) return;
      importAbortRequested = true;
      if (importChoiceResolver) resolveImportChoice('skip');
      setStatus(els.exportStatus, t('正在取消导入…'), 'muted');
    });
  }
  if (els.undoBtn) els.undoBtn.addEventListener('click', () => performUndo());
  if (els.chooseExportDirBtn) {
    els.chooseExportDirBtn.addEventListener('click', async () => {
      try {
        const res = await window.api.chooseExportDir();
        if (!res || res.canceled) return;
        if (!res.ok) {
          setStatus(els.exportStatus, res.error || t('选择目录失败'), 'error');
          return;
        }
        settings.lastExportDir = String(res.path || '').trim();
        if (els.defaultExportDirInput) els.defaultExportDirInput.value = settings.lastExportDir;
        schedulePersist();
        setStatus(els.exportStatus, t('已设置默认导出目录'), 'muted');
      } catch (err) {
        setStatus(els.exportStatus, msg`选择目录失败：${err.message || err}`, 'error');
      }
    });
  }
  if (els.defaultExportDirInput) {
    els.defaultExportDirInput.addEventListener('change', () => {
      readSettingsFromUi();
      schedulePersist();
    });
  }
  if (els.exportAskPathToggle) {
    els.exportAskPathToggle.addEventListener('change', () => {
      readSettingsFromUi();
      schedulePersist();
    });
  }
  if (els.copySheetBtn) els.copySheetBtn.addEventListener('click', () => {
    closeAllMiniMenus();
    copyActiveSheet();
  });
  if (els.mergeSheetBtn) {
    els.mergeSheetBtn.addEventListener('click', () => mergeWordsFromOtherSheet());
  }
  if (els.sheetSortSelect) {
    els.sheetSortSelect.addEventListener('change', () => {
      readSettingsFromUi();
      renderSheetList();
      schedulePersist();
    });
  }
  if (els.wordFilterInput) {
    els.wordFilterInput.addEventListener('input', () => {
      wordFilterQuery = String(els.wordFilterInput.value || '');
      renderSheetPreview();
    });
  }
  if (els.wordSortSelect) {
    els.wordSortSelect.addEventListener('change', () => {
      readSettingsFromUi();
      syncApplyWordSortBtn();
      renderSheetPreview();
      schedulePersist();
      const mode = normalizeWordSort(settings.wordSort);
      if (mode === 'manual') {
        setStatus(els.exportStatus, t('已恢复手动顺序（可用 ↑↓ 调整）'), 'muted');
      } else {
        setStatus(els.exportStatus, t('已按所选规则排序预览与导出（不改底层手动顺序）'), 'muted');
      }
    });
  }
  if (els.applyWordSortBtn) {
    els.applyWordSortBtn.addEventListener('click', () => {
      closeAllMiniMenus();
      applyWordSortPermanently();
    });
  }
  function syncImportModeSelects(value) {
    const v = value === 'new' ? 'new' : 'append';
    settings.importMode = v;
    if (els.importModeSelect) els.importModeSelect.value = v;
    if (els.importModeSelectSettings) els.importModeSelectSettings.value = v;
  }
  if (els.importModeSelect) {
    els.importModeSelect.addEventListener('change', () => {
      syncImportModeSelects(els.importModeSelect.value);
      schedulePersist();
    });
  }
  if (els.importModeSelectSettings) {
    els.importModeSelectSettings.addEventListener('change', () => {
      syncImportModeSelects(els.importModeSelectSettings.value);
      schedulePersist();
    });
  }
  function filterSettingsByQuery(query) {
    const q = String(query || '').trim().toLowerCase();
    const panels = els.settingsDialog
      ? [...els.settingsDialog.querySelectorAll('[data-settings-panel]')]
      : [];
    const navBtns = els.settingsNav
      ? [...els.settingsNav.querySelectorAll('[data-settings-tab]')]
      : [];
    panels.forEach((panel) => {
      panel.querySelectorAll('.is-search-hit').forEach((el) => el.classList.remove('is-search-hit'));
    });
    if (!q) {
      navBtns.forEach((b) => b.classList.remove('is-dimmed'));
      setSettingsTab(activeSettingsTab || 'display');
      return;
    }
    let firstHit = null;
    for (const panel of panels) {
      const tab = panel.getAttribute('data-settings-panel');
      const fields = [...panel.querySelectorAll('.settings-field, .toggle, .settings-hint, .settings-empty')];
      let hit = false;
      for (const field of fields) {
        const text = String(field.textContent || '').toLowerCase();
        if (text.includes(q)) {
          hit = true;
          field.classList.add('is-search-hit');
        }
      }
      const titleEl = panel.querySelector('.settings-panel-title');
      const title = String((titleEl && titleEl.textContent) || '').toLowerCase();
      if (title.includes(q)) hit = true;
      const nav = navBtns.find((b) => b.getAttribute('data-settings-tab') === tab);
      if (nav) nav.classList.toggle('is-dimmed', !hit);
      if (hit && !firstHit) firstHit = tab;
    }
    if (firstHit) setSettingsTab(firstHit);
  }
  if (els.settingsSearchInput) {
    els.settingsSearchInput.addEventListener('input', () => {
      filterSettingsByQuery(els.settingsSearchInput.value);
    });
  }
  const openEcdict = () => window.api.openExternal('https://github.com/skywind3000/ECDICT');
  if (els.openEcdictBtn) els.openEcdictBtn.addEventListener('click', openEcdict);
  if (els.openEcdictBtn2) els.openEcdictBtn2.addEventListener('click', openEcdict);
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
  if (els.onlineProviderSelect) {
    els.onlineProviderSelect.addEventListener('change', () => {
      if (els.onlineProviderSelect.value === '__add_custom__') {
        els.onlineProviderSelect.value = normalizeOnlineProvider(settings.onlineProvider);
        syncCustomApiPanelVisibility(true);
        if (els.customApiNameInput) els.customApiNameInput.focus();
        return;
      }
      syncCustomApiPanelVisibility(false);
      readSettingsFromUi();
      schedulePersist();
    });
  }
  if (els.cancelCustomApiBtn) {
    els.cancelCustomApiBtn.addEventListener('click', () => syncCustomApiPanelVisibility(false));
  }
  if (els.addCustomApiBtn) {
    els.addCustomApiBtn.addEventListener('click', () => {
      const name = String((els.customApiNameInput && els.customApiNameInput.value) || '').trim();
      const urlTemplate = String((els.customApiUrlInput && els.customApiUrlInput.value) || '').trim();
      if (!urlTemplate) {
        setStatus(els.exportStatus, t('请填写 URL 模板'), 'error');
        return;
      }
      if (!/\{word\}/i.test(urlTemplate)) {
        setStatus(els.exportStatus, t('URL 模板须包含 {word}'), 'error');
        return;
      }
      try {
        const probe = urlTemplate.replace(/\{word\}/gi, 'test');
        const u = new URL(probe);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('bad protocol');
      } catch {
        setStatus(els.exportStatus, t('URL 无效，需为 http(s) 且含 {word}'), 'error');
        return;
      }
      const api = {
        id: uid('api'),
        name: name || t('自定义接口'),
        urlTemplate,
      };
      settings.customOnlineApis = normalizeCustomOnlineApis([...(settings.customOnlineApis || []), api]);
      settings.onlineProvider = `custom:${api.id}`;
      rebuildOnlineProviderSelect(settings.onlineProvider);
      renderCustomOnlineApiList();
      syncCustomApiPanelVisibility(false);
      readSettingsFromUi();
      schedulePersist();
      setStatus(els.exportStatus, msg`已添加：${api.name}`);
    });
  }
  if (els.customOnlineApiList) {
    els.customOnlineApiList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-api]');
      if (!btn) return;
      const id = btn.getAttribute('data-remove-api');
      const key = `custom:${id}`;
      const target = normalizeCustomOnlineApis(settings.customOnlineApis).find((a) => a.id === id);
      if (!target) return;
      settings.customOnlineApis = normalizeCustomOnlineApis(settings.customOnlineApis).filter(
        (a) => a.id !== id
      );
      if (settings.onlineProvider === key) settings.onlineProvider = 'auto';
      rebuildOnlineProviderSelect();
      renderCustomOnlineApiList();
      readSettingsFromUi();
      schedulePersist();
      setStatus(els.exportStatus, msg`已移除：${target.name}`);
    });
  }
  setupSettingsDialogDrag();
  for (const fontEl of [els.titleFontSelect, els.wordFontSelect, els.meaningFontSelect]) {
    if (!fontEl) continue;
    fontEl.addEventListener('change', () => onSettingsChange(true, { affectsPdf: true }));
  }
  if (els.importCustomFontBtn) {
    els.importCustomFontBtn.addEventListener('click', async () => {
      try {
        const res = await window.api.importCustomFont();
        if (!res || res.canceled) return;
        if (!res.ok || !res.font) {
          setStatus(els.exportStatus, res.error || t('导入字体失败'), 'error');
          return;
        }
        const next = normalizeCustomFonts([...(settings.customFonts || []), res.font]);
        settings.customFonts = next;
        await syncCustomFontsFromSettings();
        // 导入后默认切到单词字体，方便立刻预览
        const key = customFontKey(res.font.id);
        if (els.wordFontSelect) els.wordFontSelect.value = key;
        settings.wordFontFamily = normalizeFontFamily(key);
        applyPageLayout();
        renderAll();
        schedulePersist();
        setStatus(els.exportStatus, msg`已导入字体：${res.font.family}`);
      } catch (err) {
        setStatus(els.exportStatus, msg`导入字体失败：${err.message || err}`, 'error');
      }
    });
  }
  if (els.customFontList) {
    els.customFontList.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-remove-font]');
      if (!btn) return;
      const id = btn.getAttribute('data-remove-font');
      const target = (settings.customFonts || []).find((f) => f.id === id);
      if (!target) return;
      try {
        await window.api.removeCustomFont({ fileName: target.fileName });
      } catch {
        // 文件删不掉也从设置里拿掉
      }
      const key = customFontKey(id);
      settings.customFonts = normalizeCustomFonts(settings.customFonts).filter((f) => f.id !== id);
      for (const field of ['titleFontFamily', 'wordFontFamily', 'meaningFontFamily']) {
        if (settings[field] === key) settings[field] = 'default';
      }
      await syncCustomFontsFromSettings();
      applyPageLayout();
      renderAll();
      schedulePersist();
      setStatus(els.exportStatus, msg`已移除字体：${target.family}`);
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
        setStatus(els.lookupStatus, msg`已选择本地词库：${res.path}`);
      } catch (err) {
        setStatus(els.lookupStatus, msg`选择失败：${err.message || err}`, 'error');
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
  const onBlankWordsChange = () => {
    readSettingsFromUi();
    renderSheetPreview();
    noteLayoutSettingsChanged();
    schedulePersist();
  };
  if (els.exportShuffleToggle) {
    els.exportShuffleToggle.addEventListener('change', onBlankWordsChange);
  }
  if (els.exportAnswerPageToggle) {
    els.exportAnswerPageToggle.addEventListener('change', onBlankWordsChange);
  }
  if (els.exportBlankWordsToggle) {
    els.exportBlankWordsToggle.addEventListener('change', () => {
      onBlankWordsChange();
      setStatus(els.exportStatus, settings.exportBlankWords ? t('主稿单词已设为留白') : t('主稿已恢复显示单词'), 'muted');
    });
  }
  for (const input of [els.exportBlankPracticePagesInput, els.settingsBlankPracticePagesInput]) {
    input.addEventListener('change', () => {
      syncPracticePageInputs(normalizePracticePageCount(input.value));
      onBlankWordsChange();
      const count = settings.exportBlankPracticePages;
      setStatus(els.exportStatus, count ? msg`将附加 ${count} 页空白单词练习` : t('已关闭附加空白单词页'), 'muted');
    });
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

  interfaceLanguageSelect.addEventListener('change', async () => {
    const previous = normalizeLocale(settings.interfaceLanguage);
    if (!allowPersist || blockWhileImporting()) {
      interfaceLanguageSelect.value = previous;
      return;
    }
    interfaceLanguageSelect.disabled = true;
    if (await persist()) {
      window.location.reload();
      return;
    }
    settings.interfaceLanguage = previous;
    interfaceLanguageSelect.value = previous;
    interfaceLanguageSelect.disabled = false;
  });

  function chooseStartupLanguage() {
    return new Promise((resolve) => {
      startupLanguageDialog.addEventListener('close', () => {
        resolve(normalizeLocale(startupLanguageDialog.returnValue));
      }, { once: true });
      startupLanguageDialog.showModal();
    });
  }

  async function applyLoadedStore(store, { startup = false } = {}) {
    const savedLanguage = store.settings?.interfaceLanguage;
    const needsLanguage = startup && store.settings?.onboardingDone !== true
      && savedLanguage !== 'zh-CN' && savedLanguage !== 'en';
    const interfaceLanguage = needsLanguage
      ? await chooseStartupLanguage()
      : normalizeLocale(savedLanguage);
    localizeDocument(interfaceLanguage);
    const rawSheets = Array.isArray(store.sheets) ? store.sheets : [];
    const needsMigrate = rawSheets.some((s) => s && typeof s.printTitle !== 'string');
    sheets = rawSheets.map((s) => normalizeSheet(s));
    pendingImportReviews.clear();
    for (const pair of store.pendingImports || []) {
      if (!Array.isArray(pair) || !sheets.some((sheet) => sheet.id === pair[0]) || !Array.isArray(pair[1])) continue;
      pendingImportReviews.set(pair[0], pair[1].filter((row) => row && typeof row.id === 'string' && typeof row.word === 'string'));
    }
    activeSheetId = store.activeSheetId || (sheets[0] && sheets[0].id) || null;
    settings = { ...settings, ...store.settings, interfaceLanguage };
    if (!Object.hasOwn(store.settings || {}, 'printPreset')) {
      settings.printPreset = detectLegacyPrintPreset(store.settings);
    }
    migrateLegendSettings(settings);
    applySettingsToUi();
    syncUndoBtn();
    await syncCustomFontsFromSettings();
    if (!sheets.length) {
      const first = createSheet('normal');
      sheets = [first];
      activeSheetId = first.id;
      await persist();
    } else if (needsMigrate || needsLanguage) {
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
        const bak = result.backupPath ? msg`\n备份：${result.backupPath}` : '';
        const recoveryMessage =
          msg`数据文件无法读取，未写入覆盖。\n路径：${result.path || dataPath}\n原因：${result.error || t('未知')}${bak}\n\n是否清空并新建空库？`;
        if (confirm(recoveryMessage)) {
          const reset = await window.api.resetData();
          allowPersist = true;
          await applyLoadedStore((reset && reset.store) || emptyClientStore(), { startup: true });
          setStatus(els.saveStatus, t('已重建空数据'), 'muted');
        } else {
          sheets = [];
          activeSheetId = null;
          applySettingsToUi();
          renderAll();
          setStatus(els.saveStatus, t('数据损坏，未加载（可退出后修复文件）'), 'error');
        }
      } else {
        allowPersist = true;
        await applyLoadedStore(store || emptyClientStore(), { startup: true });
        // 启动不刷「已加载 · 时间」，避免占状态行
        if (els.saveStatus && !els.saveStatus.classList.contains('error')) {
          els.saveStatus.textContent = '';
          els.saveStatus.classList.add('muted');
        }
      }
    } catch (err) {
      allowPersist = false;
      setStatus(els.saveStatus, msg`加载失败：${err.message || err}`, 'error');
      const first = createSheet('normal');
      sheets = [first];
      activeSheetId = first.id;
      applySettingsToUi();
      renderAll();
    }
    els.wordInput.focus();
    maybeShowWelcome();
  }

  function markOnboardingDone() {
    settings.onboardingDone = true;
    schedulePersist();
  }

  function closeWelcome() {
    if (!els.welcomeDialog) return;
    try {
      if (els.welcomeDialog.open) els.welcomeDialog.close();
    } catch {
      els.welcomeDialog.removeAttribute('open');
    }
  }

  function maybeShowWelcome() {
    if (!els.welcomeDialog || settings.onboardingDone) return;
    try {
      els.welcomeDialog.showModal();
    } catch {
      els.welcomeDialog.setAttribute('open', '');
    }
  }

  if (els.welcomeSampleBtn) {
    els.welcomeSampleBtn.addEventListener('click', () => {
      markOnboardingDone();
      closeWelcome();
      loadSampleWords().catch((err) =>
        setStatus(els.exportStatus, msg`示例导入失败：${err.message || err}`, 'error')
      );
    });
  }
  if (els.welcomeDialog) {
    els.welcomeDialog.addEventListener('close', () => {
      if (!settings.onboardingDone) markOnboardingDone();
    });
  }
  if (els.welcomeStartBtn) {
    els.welcomeStartBtn.addEventListener('click', () => markOnboardingDone());
  }

  function emptyClientStore() {
    return { sheets: [], activeSheetId: null, settings: { ...settings }, updatedAt: null };
  }

  init();
})();
