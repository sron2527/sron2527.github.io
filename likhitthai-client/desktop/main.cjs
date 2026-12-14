const { app, BrowserWindow, shell } = require("electron");
const path = require("node:path");

const APP_TITLE = "LikhitThai Studio";
const PORTABLE_DATA_DIR = process.env.PORTABLE_EXECUTABLE_DIR
  ? path.join(process.env.PORTABLE_EXECUTABLE_DIR, "LikhitThai Studio Data")
  : null;

// Portable builds keep app data beside the portable executable.
// Installed builds use Electron's normal per-user app-data directory.
if (PORTABLE_DATA_DIR) {
  app.setPath("userData", PORTABLE_DATA_DIR);
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 980,
    minHeight: 680,
    show: false,
    title: APP_TITLE,
    autoHideMenuBar: true,
    backgroundColor: "#17140F",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  win.once("ready-to-show", () => win.show());

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) {
      void shell.openExternal(url);
    }
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    // The app itself is loaded from a local file. Do not allow remote pages
    // to replace the application window.
    if (url.startsWith("https://") || url.startsWith("http://")) {
      event.preventDefault();
      void shell.openExternal(url);
    }
  });

  win.loadFile(path.join(__dirname, "index.html"));
}

app.whenReady().then(() => {
  if (!gotSingleInstanceLock) return;
  app.setAppUserModelId("com.likhitthai.studio");
  createWindow();

  app.on("second-instance", () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
