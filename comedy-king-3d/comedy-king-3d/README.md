# Comedy King 3D 😂

A small 3D endless-runner comedy game for modern web browsers, built with Three.js and Vite.

## Requirements
- Node.js 18 or newer (Node.js 20 LTS recommended)
- Chrome, Edge, or Firefox

## Run locally
1. Extract the ZIP file.
2. Open the extracted `comedy-king-3d` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Controls
- Left / A: move one lane left
- Right / D: move one lane right
- Space / Up / W: jump
- P / Escape: pause
- Mobile: on-screen arrows and jump button

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
comedy-king-3d/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.js
    └── style.css
```

The game uses procedural Three.js geometry, so no 3D model downloads are required. Google Fonts is optional; the game falls back to system fonts if unavailable.
