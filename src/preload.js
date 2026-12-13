const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  loadData: () => ipcRenderer.invoke('load-data'),
  resetData: () => ipcRenderer.invoke('reset-data'),
  saveData: (data) => ipcRenderer.invoke('save-data', data),
  exportPdf: (opts) => ipcRenderer.invoke('export-pdf', opts || {}),
  exportCsv: (payload) => ipcRenderer.invoke('export-csv', payload || {}),
  importWordsFile: () => ipcRenderer.invoke('import-words-file'),
  parseWordsText: (text) => ipcRenderer.invoke('parse-words-text', text),
  lookupWord: (payload) => ipcRenderer.invoke('lookup-word', payload),
  chooseLocalDict: () => ipcRenderer.invoke('choose-local-dict'),
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  onMenuAction: (handler) => {
    const listener = (_event, payload) => handler(payload);
    ipcRenderer.on('menu-action', listener);
    return () => ipcRenderer.removeListener('menu-action', listener);
  },
});
