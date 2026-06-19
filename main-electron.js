const { app, BrowserWindow } = require('electron');
const path = require('path');
const { fork } = require('child_process');
const { autoUpdater } = require('electron-updater');

let serverProcess = null;
let mainWindow = null;

function startBackend() {
  const serverPath = path.join(__dirname, 'server', 'index.js');
  const userDataPath = app.getPath('userData');

  // We spawn/fork the server/index.js process
  // Passing the userData path so the local database is saved in a writable location.
  serverProcess = fork(serverPath, [], {
    env: { 
      ...process.env, 
      MONGO_URI: process.env.MONGO_URI || '',
      ELECTRON_USER_DATA_PATH: userDataPath
    }
  });

  serverProcess.on('error', (err) => {
    console.error('Failed to start backend process:', err);
  });
}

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
  startBackend();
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
    if (serverProcess) {
      serverProcess.kill();
    }
    app.quit();
  }
});
