const { app, BrowserWindow, shell, session, dialog } = require('electron');
const path = require('node:path');
const { APP_ORIGIN, isAppUrl, isExternalUrl } = require('./security.cjs');

let mainWindow;
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100, height: 850, minWidth: 360, minHeight: 600,
    title: 'Stress Room', icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isExternalUrl(url)) void shell.openExternal(url);
    return { action: 'deny' };
  });
  const navigation = (event, url) => {
    if (isAppUrl(url)) return;
    event.preventDefault();
    if (isExternalUrl(url)) void shell.openExternal(url);
  };
  mainWindow.webContents.on('will-navigate', navigation);
  mainWindow.webContents.on('will-redirect', navigation);
  mainWindow.webContents.on('will-attach-webview', event => event.preventDefault());
  mainWindow.on('closed', () => { mainWindow = undefined; });
  mainWindow.loadURL(APP_ORIGIN).catch(async () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    const { response } = await dialog.showMessageBox(mainWindow, {
      type: 'warning', title: 'Stress Room',
      message: 'Connessione a Stress Room non disponibile.',
      detail: 'Verifica la connessione internet. Stress Room richiede una connessione attiva.',
      buttons: ['Riprova', 'Chiudi'], defaultId: 0, cancelId: 1,
    });
    if (response === 0) { mainWindow?.close(); createWindow(); } else app.quit();
  });
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionCheckHandler((webContents, permission, requestingOrigin) =>
    Boolean(webContents && isAppUrl(webContents.getURL()) && isAppUrl(requestingOrigin) && permission === 'media'));
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
    const audioOnly = !details.mediaTypes || details.mediaTypes.every(type => type === 'audio');
    callback(isAppUrl(webContents.getURL()) && permission === 'media' && audioOnly);
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });