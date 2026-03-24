const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 640,
    height: 540,
    minWidth: 360,
    minHeight: 340,
    frame: false,
    transparent: true,
    hasShadow: false,
    resizable: true,
    maximizable: true,
    fullscreenable: false,
    autoHideMenuBar: true,
    backgroundColor: "#00000000",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile(path.join(__dirname, "currency_widget (1).html"));
}

app.whenReady().then(() => {
  ipcMain.on("window:minimize", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) win.minimize();
  });

  ipcMain.on("window:close", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) win.close();
  });

  ipcMain.handle("window:set-pinned", (event, pinned) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return false;
    const isPinned = Boolean(pinned);
    win.setAlwaysOnTop(isPinned, isPinned ? "screen-saver" : "normal");
    win.setVisibleOnAllWorkspaces(isPinned, { visibleOnFullScreen: true });
    if (isPinned) win.moveTop();
    return win.isAlwaysOnTop();
  });

  ipcMain.handle("window:get-pinned", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    return win ? win.isAlwaysOnTop() : false;
  });

  ipcMain.handle("window:get-bounds", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    return win ? win.getBounds() : null;
  });

  ipcMain.handle("window:set-bounds", (event, nextBounds) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || !nextBounds || typeof nextBounds !== "object") return null;

    const current = win.getBounds();
    const x = Number.isFinite(nextBounds.x) ? Math.round(nextBounds.x) : current.x;
    const y = Number.isFinite(nextBounds.y) ? Math.round(nextBounds.y) : current.y;
    const width = Number.isFinite(nextBounds.width) ? Math.round(nextBounds.width) : current.width;
    const height = Number.isFinite(nextBounds.height) ? Math.round(nextBounds.height) : current.height;
    win.setBounds({ x, y, width, height });
    return win.getBounds();
  });

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
