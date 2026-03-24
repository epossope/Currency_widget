const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("widgetWindow", {
  minimize: () => ipcRenderer.send("window:minimize"),
  close: () => ipcRenderer.send("window:close"),
  setPinned: (pinned) => ipcRenderer.invoke("window:set-pinned", Boolean(pinned)),
  getPinned: () => ipcRenderer.invoke("window:get-pinned"),
  getBounds: () => ipcRenderer.invoke("window:get-bounds"),
  setBounds: (bounds) => ipcRenderer.invoke("window:set-bounds", bounds)
});
