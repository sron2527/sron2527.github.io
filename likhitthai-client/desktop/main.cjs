const { app, BrowserWindow, shell, ipcMain, net } = require("electron");
const path = require("node:path");

const APP_TITLE = "LikhitThai Studio";
const PORTABLE_DATA_DIR = process.env.PORTABLE_EXECUTABLE_DIR
  ? path.join(process.env.PORTABLE_EXECUTABLE_DIR, "LikhitThai Studio Data")
  : null;

if (PORTABLE_DATA_DIR) app.setPath("userData", PORTABLE_DATA_DIR);

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) app.quit();

ipcMain.handle("likhitthai:gemini-fetch", async (_event, request) => {
  const target = new URL(request?.url || "");
  if (target.protocol !== "https:" ||
      target.hostname !== "generativelanguage.googleapis.com" ||
      !target.pathname.startsWith("/v1beta/")) {
    throw new Error("อนุญาตเฉพาะการเชื่อมต่อ Gemini API เท่านั้น");
  }

  const method = String(request.method || "GET").toUpperCase();
  if (!["GET", "POST"].includes(method)) {
    throw new Error("ไม่อนุญาต HTTP method นี้");
  }

  const headers = {};
  for (const [key, value] of Object.entries(request.headers || {})) {
    const lower = key.toLowerCase();
    if (lower === "content-type" || lower === "x-goog-api-key") {
      headers[key] = String(value);
    }
  }

  const response = await net.fetch(target.toString(), {
    method,
    headers,
    body: method === "POST" ? request.body : undefined
  });
  return {
    ok: response.ok,
    status: response.status,
    statusText: response.statusText,
    body: await response.text()
  };
});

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
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  win.once("ready-to-show", () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) void shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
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
