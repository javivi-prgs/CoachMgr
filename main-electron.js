const { app, BrowserWindow } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    title: "CoachMgr"
  });

  mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'));

  // Handle connection errors or reload gracefully
  mainWindow.webContents.on('did-fail-load', () => {
    console.log('App failed to load index.html. Retrying in 2 seconds...');
    setTimeout(() => {
      if (mainWindow) {
        mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'));
      }
    }, 2000);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  // Check for updates and notify the user silently
  autoUpdater.checkForUpdatesAndNotify();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
