# LikhitThai Studio Desktop 1.1.0

Local-first Windows desktop build of LikhitThai Studio.

## Architecture

- The application UI is bundled as `index.html` and loaded with Electron `loadFile()`.
- The app does not load the GitHub Pages website at startup.
- Gemini requests are the only application features that require an internet connection.
- Google Fonts have been removed from the remote runtime path; the UI uses installed system-font fallbacks.
- JSZip is installed as an app dependency and loaded locally.
- No advertising scripts or ad networks are included in the desktop package.
- The Gemini API key remains in application memory only; it is not written into the package or persisted by this desktop shell.

## Build on Windows

Install Node.js 22 or newer, then run:

```powershell
npm install
npm run dist
```

Outputs in `dist/`:
- `LikhitThai-Studio-1.1.0-x64.exe` (NSIS installer)
- `LikhitThai-Studio-Portable-1.1.0-x64.exe` (portable executable)

## Data

Project JSON export/import remains available in the existing app. Installed builds use the normal Electron user-data location. Portable builds set the Electron user-data location to a sibling folder named `LikhitThai Studio Data` beside the portable executable, so keep that folder when moving or backing up the portable app.

## Important

AI generation still requires a valid user-provided Gemini API key and internet access. Generated images/videos and project data are managed by the existing app workflows and its project export/import features.
