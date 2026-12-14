const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("likhitThaiDesktop", {
  isDesktop: true,
  fetchGemini: (url, options = {}) => ipcRenderer.invoke("likhitthai:gemini-fetch", {
    url,
    method: options.method || "GET",
    headers: options.headers || {},
    body: options.body || undefined
  })
});
