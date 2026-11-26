// Processo principal: cria a janela pequena, o ícone na bandeja e as notificações.
const { app, BrowserWindow, Tray, Menu, ipcMain, nativeImage, Notification } = require('electron');
const path = require('path');

let win = null;
let tray = null;
let quitting = false;
let avisouBandeja = false;
let sempreNoTopo = false;

const ICON = path.join(__dirname, 'icons', 'icon.png');
const TRAY_ICON = path.join(__dirname, 'icons', 'tray.png');

// Só uma cópia do app aberta por vez
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', mostrar);
}

app.setAppUserModelId('com.deadline.app'); // necessário para notificações no Windows

function criarJanela() {
  win = new BrowserWindow({
    width: 380,
    height: 600,
    minWidth: 320,
    minHeight: 400,
    title: 'Deadline',
    icon: ICON,
    autoHideMenuBar: true,
    show: false,
    backgroundColor: '#f6f3ee',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
  win.once('ready-to-show', () => win.show());

  // Fechar a janela só esconde: o app continua rodando na bandeja
  win.on('close', (e) => {
    if (quitting) return;
    e.preventDefault();
    win.hide();
    if (!avisouBandeja && Notification.isSupported()) {
      avisouBandeja = true;
      new Notification({
        title: 'Deadline continua aberto',
        body: 'Ele fica na bandeja do sistema. Clique no ícone para abrir de novo.',
        icon: ICON
      }).show();
    }
  });
}

function mostrar() {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function alternar() {
  if (!win) return;
  if (win.isVisible() && win.isFocused()) win.hide();
  else mostrar();
}

function setSempreNoTopo(valor) {
  sempreNoTopo = !!valor;
  if (win) win.setAlwaysOnTop(sempreNoTopo, 'floating');
  montarMenu();
  if (win) win.webContents.send('settings', lerConfig());
}

function lerConfig() {
  let iniciarComSistema = false;
  try { iniciarComSistema = app.getLoginItemSettings().openAtLogin; } catch (e) {}
  return { sempreNoTopo, iniciarComSistema };
}

function montarMenu() {
  if (!tray) return;
  const cfg = lerConfig();
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Abrir Deadline', click: mostrar },
    { type: 'separator' },
    { label: 'Sempre no topo', type: 'checkbox', checked: cfg.sempreNoTopo, click: (i) => setSempreNoTopo(i.checked) },
    {
      label: 'Abrir quando o computador ligar', type: 'checkbox', checked: cfg.iniciarComSistema,
      click: (i) => { app.setLoginItemSettings({ openAtLogin: i.checked }); montarMenu(); }
    },
    { type: 'separator' },
    { label: 'Sair', click: () => { quitting = true; app.quit(); } }
  ]));
}

function criarBandeja() {
  let img = nativeImage.createFromPath(TRAY_ICON);
  if (process.platform === 'darwin') img = img.resize({ width: 18, height: 18 });
  tray = new Tray(img);
  tray.setToolTip('Deadline');
  tray.on('click', alternar);
  montarMenu();
}

// Mensagens vindas da janela
ipcMain.on('tray-update', (_e, texto) => {
  if (tray && typeof texto === 'string') tray.setToolTip(texto.slice(0, 120));
});

ipcMain.on('notify', (_e, { title, body }) => {
  if (!Notification.isSupported()) return;
  const n = new Notification({ title: String(title), body: String(body), icon: ICON });
  n.on('click', mostrar);
  n.show();
});

ipcMain.on('set-on-top', (_e, valor) => setSempreNoTopo(valor));
ipcMain.handle('get-settings', () => lerConfig());

app.whenReady().then(() => {
  criarJanela();
  criarBandeja();
});

app.on('activate', mostrar);           // macOS: clicar no ícone do Dock
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { /* continua rodando na bandeja */ });
