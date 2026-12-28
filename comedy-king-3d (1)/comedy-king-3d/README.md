# COMEDY KING 3D 😂

A browser-based 3D comedy lane-runner built with Three.js, Vite, procedural cartoon geometry and original Web Audio sound effects. No external model or copyrighted meme-audio files are required.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- A modern desktop or mobile browser with WebGL

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Controls
- A / Left Arrow: move left
- D / Right Arrow: move right
- Space / W / Up Arrow: jump
- S / Down Arrow: slide
- P / Escape: pause
- Mobile: on-screen lane, jump and slide buttons

## Included systems
- Procedural Three.js runner scene and cartoon character builder
- 10 levels across five themed color worlds
- 3-lane movement, jump, slide, collision, three lives and score goals
- Coins, seven power-up types, score multiplier and increasing speed
- Character selection and coin-based character shop
- Original synthesized comedy SFX and procedural background music via Web Audio API
- Random sound events, particles, HUD, pause, victory and game-over screens
- LocalStorage progress, settings, unlocked characters and high score

## Notes
All visual assets are generated from Three.js geometry and all sounds are synthesized at runtime. Browser audio is unlocked after the first user gesture. This keeps the project self-contained and avoids unlicensed third-party meme recordings.
