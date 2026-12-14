const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  loadData: () => ipcRenderer.invoke('load-data'),
  backupData: () => ipcRenderer.invoke('backup-data'),
  restoreBackup: () => ipcRenderer.invoke('restore-backup'),
  openDataFolder: () => ipcRenderer.invoke('open-data-folder'),
  resetData: () => ipcRenderer.invoke('reset-data'),
  saveData: (data) => ipcRenderer.invoke('save-data', data),
  exportPdf: (opts) => ipcRenderer.invoke('export-pdf', opts || {}),
  exportCsv: (payload) => ipcRenderer.invoke('export-csv', payload || {}),
  importWordsFile: () => ipcRenderer.invoke('import-words-file'),
  parseWordsText: (text) => ipcRenderer.invoke('parse-words-text', text),
  lookupWord: (payload) => ipcRenderer.invoke('lookup-word', payload),
  chooseLocalDict: () => ipcRenderer.invoke('choose-local-dict'),
  chooseExportDir: () => ipcRenderer.invoke('choose-export-dir'),
  importCustomFont: () => ipcRenderer.invoke('import-custom-font'),
  resolveCustomFonts: (fonts) => ipcRenderer.invoke('resolve-custom-fonts', fonts || []),
  removeCustomFont: (payload) => ipcRenderer.invoke('remove-custom-font', payload || {}),
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  openPath: (targetPath) => ipcRenderer.invoke('open-path', targetPath),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  onMenuAction: (handler) => {
    const listener = (_event, payload) => handler(payload);
    ipcRenderer.on('menu-action', listener);
    return () => ipcRenderer.removeListener('menu-action', listener);
  },
});
