# Currency Widget Desktop

Frameless widget mode is enabled:
- Transparent app background.
- No standard OS window frame.
- Floating translucent buttons (minimize and close) shown on hover.
- Floating `📌` button to pin above all windows.
- Floating `🔅` panel for brightness and opacity.
- Window resize support (wider/narrower).

## Run as app (without browser)

```powershell
npm install
npm start
```

## Build Windows installer (.exe) with desktop shortcut

```powershell
npm run dist
```

The installer will be created in `dist/`.
During installation, a desktop shortcut is created automatically.

## Build portable EXE (without installation)

```powershell
npm run dist:portable
```

## Create desktop shortcut for portable build

```powershell
npm run shortcut
```
