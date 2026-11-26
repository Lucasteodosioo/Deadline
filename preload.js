// Ponte segura entre a janela (index.html) e o processo principal (main.js)
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('prazos', {
  atualizarBandeja: (texto) => ipcRenderer.send('tray-update', texto),
  notificar: (title, body) => ipcRenderer.send('notify', { title, body }),
  sempreNoTopo: (valor) => ipcRenderer.send('set-on-top', valor),
  lerConfig: () => ipcRenderer.invoke('get-settings'),
  aoMudarConfig: (cb) => ipcRenderer.on('settings', (_e, cfg) => cb(cfg))
});
