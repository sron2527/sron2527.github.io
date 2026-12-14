# LikhitThai Studio Desktop 1.1.0

Local-first Windows desktop build of LikhitThai Studio.

## Architecture

- The application UI is bundled as `index.html` and loaded with Electron `loadFile()`; startup does not open the GitHub Pages website.
- Gemini API requests are sent through a narrowly allow-listed Electron main-process bridge to avoid browser CORS restrictions. Only HTTPS requests to `generativelanguage.googleapis.com/v1beta/*` are accepted.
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
- NSIS installer: `LikhitThai-Studio-1.1.0-x64.exe`
- Portable executable: `LikhitThai-Studio-Portable-1.1.0-x64.exe`

## Data

The existing project JSON import/export functions are preserved. Installed builds use Electron's normal per-user data location. Portable builds set Electron's user-data location to a sibling folder named `LikhitThai Studio Data` beside the portable executable; keep that folder when moving or backing up the portable app.

## AI connectivity

AI generation requires internet access and a valid user-provided Gemini API key. The desktop bridge only permits Gemini API requests. Other app screens and project editing load locally.
