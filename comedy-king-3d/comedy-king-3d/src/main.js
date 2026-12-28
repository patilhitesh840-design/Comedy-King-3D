import * as THREE from 'three';
import './style.css';

const $ = (id) => document.getElementById(id);
const ui = {
  coins: $('coins'), score: $('score'), lives: $('lives'),
  intro: $('intro'), message: $('message'), pauseLayer: $('pauseLayer'),
  resultEmoji: $('resultEmoji'), resultTitle: $('resultTitle'),
  resultText: $('resultText'), finalScore: $('finalScore')
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8ed8ff);
scene.fog = new THREE.Fog(0x8ed8ff, 24, 75);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 120);
camera.position.set(0, 7.2, 11.5);
camera.lookAt(0, 1.3, -5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x7862a8, 2.0));
const sun = new THREE.DirectionalLight(0xffffff, 2.6);
sun.position.set(-5, 12, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -15; sun.shadow.camera.right = 15;
sun.shadow.camera.top = 15; sun.shadow.camera.bottom = -15;
scene.add(sun);

const mat = (color, roughness = .8) => new THREE.MeshStandardMaterial({ color, roughness });
const floorMat = mat(0x65c78b);
const roadMat = mat(0x514b73);
const whiteMat = mat(0xffffff);
const yellowMat = mat(0xffd83d, .35);
const obstacleMat = [mat(0xff5c73), mat(0x8d6bff), mat(0xff9f43), mat(0x2ec9c1)];
const world = new THREE.Group(); scene.add(world);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), floorMat);
ground.rotation.x = -Math.PI / 2; ground.position.y = -.18; ground.receiveShadow = true; world.add(ground);
const road = new THREE.Mesh(new THREE.BoxGeometry(9, .25, 110), roadMat);
road.position.set(0, -.08, -42); road.receiveShadow = true; world.add(road);

for (let x of [-4.65, 4.65]) {
  const rail = new THREE.Mesh(new THREE.BoxGeometry(.22, .35, 110), mat(0xffdf70));
  rail.position.set(x, .12, -42); world.add(rail);
}
for (let z = 7; z > -100; z -= 6) {
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(.12, .02, 2.4), mat(0xbcb4d7));
  stripe.position.set(0, .06, z); world.add(stripe);
}

// Decorative candy-colored trees and floating balloons.
for (let i = 0; i < 34; i++) {
  const z = 5 - i * 3.4;
  for (const side of [-1, 1]) {
    const x = side * (7 + (i % 3) * .8);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, 1.25, 8), mat(0x9b633f));
    trunk.position.set(x, .5, z); trunk.castShadow = true; world.add(trunk);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(.8 + (i % 2) * .18, 14, 12), mat([0xff82b2,0xffd05a,0x8cdb9b,0x9b8bff][i%4]));
    crown.position.set(x, 1.55, z); crown.castShadow = true; world.add(crown);
  }
}
for (let i = 0; i < 12; i++) {
  const balloon = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 12), mat([0xff6c91,0xffd34f,0x7cdecb][i%3]));
  balloon.position.set((i%2 ? 1 : -1) * (8 + (i%3)), 4 + (i%4)*.7, -i*8 - 2);
  world.add(balloon);
}

// Player: a cheerful little 3D clown-like runner.
const player = new THREE.Group(); scene.add(player);
const skin = mat(0xffc79d), shirt = mat(0x26b9d0), pants = mat(0x5543a8), shoe = mat(0x30254f);
const head = new THREE.Mesh(new THREE.SphereGeometry(.48, 24, 18), skin);
head.position.y = 1.55; head.castShadow = true; player.add(head);
const body = new THREE.Mesh(new THREE.CapsuleGeometry(.34, .55, 6, 12), shirt);
body.position.y = .83; body.castShadow = true; player.add(body);
const hair = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 10, 0, Math.PI*2, 0, Math.PI*.48), mat(0x55332c));
hair.position.set(0, 1.83, 0); player.add(hair);
for (const x of [-.18,.18]) {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(.065, 12, 10), mat(0x201b2b));
  eye.position.set(x, 1.61, .42); player.add(eye);
}
const nose = new THREE.Mesh(new THREE.SphereGeometry(.11, 14, 10), mat(0xff4e68));
nose.position.set(0, 1.48, .48); player.add(nose);
const smile = new THREE.Mesh(new THREE.TorusGeometry(.14,.025,8,20,Math.PI), mat(0x7d293b));
smile.position.set(0,1.37,.43); smile.rotation.z=Math.PI; player.add(smile);
const hat = new THREE.Mesh(new THREE.ConeGeometry(.28,.55,16), mat(0xffd53d));
hat.position.y = 2.3; hat.rotation.z = -.12; player.add(hat);
const legs = [];
for (const x of [-.19,.19]) {
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.35,4,8), pants);
  leg.position.set(x,.27,0); leg.castShadow=true; player.add(leg); legs.push(leg);
  const foot = new THREE.Mesh(new THREE.SphereGeometry(.18,12,10), shoe);
  foot.scale.set(1,.65,1.4); foot.position.set(x,.08,.1); player.add(foot);
}
player.position.set(0,0,3);
player.traverse(o => { if (o.isMesh) o.castShadow = true; });

// Reusable obstacles and coins are recycled ahead to create an endless run.
const obstacles = [];
const coins = [];
const laneX = [-3, 0, 3];
function makeObstacle(index) {
  const group = new THREE.Group();
  const type = index % 3;
  let mesh;
  if (type === 0) {
    mesh = new THREE.Mesh(new THREE.BoxGeometry(1.45,1.35,1.0), obstacleMat[index%4]);
    mesh.position.y = .68;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.73,16,12), whiteMat);
    cap.scale.y=.45; cap.position.y=1.35; group.add(cap);
    // Silly eyes on the block.
    for (const x of [-.25,.25]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(.09,10,8), mat(0x211b33));
      e.position.set(x, .83, .51); group.add(e);
    }
  } else if (type === 1) {
    mesh = new THREE.Mesh(new THREE.TorusGeometry(.65,.22,10,20), obstacleMat[index%4]);
    mesh.position.y=.85; mesh.rotation.x=Math.PI/2;
  } else {
    mesh = new THREE.Mesh(new THREE.ConeGeometry(.75,1.55,5), obstacleMat[index%4]);
    mesh.position.y=.78;
  }
  mesh.castShadow=true; group.add(mesh);
  group.userData.kind = type;
  world.add(group); obstacles.push(group);
  return group;
}
function makeCoin() {
  const c = new THREE.Mesh(new THREE.TorusGeometry(.34,.12,10,22), yellowMat);
  c.position.y=1.15; c.castShadow=true; world.add(c); coins.push(c); return c;
}
for (let i=0;i<13;i++) {
  const o=makeObstacle(i); o.position.set(laneX[(i*7+1)%3],0,-12-i*8);
}
for (let i=0;i<22;i++) {
  const c=makeCoin(); c.position.set(laneX[i%3],1.15,-8-i*5.2);
}

let running=false, paused=false, ended=false;
let score=0, coinCount=0, lives=3, speed=13, elapsed=0, jumpV=0, isJumping=false;
let playerLane=1, targetX=0, invulnerable=0;
const clock = new THREE.Clock();
const keys = { left:false, right:false };
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function updateHUD() {
  ui.coins.textContent=coinCount; ui.score.textContent=Math.floor(score); ui.lives.textContent=lives;
}
function startGame() {
  score=0; coinCount=0; lives=3; speed=13; elapsed=0; jumpV=0; isJumping=false;
  playerLane=1; targetX=0; player.position.set(0,0,3); invulnerable=0;
  obstacles.forEach((o,i)=>o.position.set(laneX[(i*7+1)%3],0,-12-i*8));
  coins.forEach((c,i)=>{c.position.set(laneX[i%3],1.15,-8-i*5.2);c.visible=true;});
  updateHUD(); ended=false; paused=false; running=true;
  ui.intro.classList.add('hidden'); ui.message.classList.add('hidden'); ui.pauseLayer.classList.add('hidden');
  clock.getDelta();
}
function finishGame(won=false) {
  running=false; ended=true;
  ui.resultEmoji.textContent=won?'👑':'🤣';
  ui.resultTitle.textContent=won?'COMEDY KING!':'BONK! GAME OVER';
  ui.resultText.textContent=won?'You survived the silly challenge. You are the Comedy King!':'The obstacles got you. Give it another hilarious try!';
  ui.finalScore.textContent=Math.floor(score);
  ui.message.classList.remove('hidden');
}
function hitObstacle(o) {
  if (invulnerable>0) return;
  lives--; invulnerable=1.4; updateHUD();
  player.scale.setScalar(.88);
  setTimeout(()=>player.scale.setScalar(1),140);
  if (lives<=0) finishGame(false);
}
function moveLane(dir) {
  if (!running || paused) return;
  playerLane=clamp(playerLane+dir,0,2); targetX=laneX[playerLane];
}
function jump() {
  if (running && !paused && !isJumping) { jumpV=8.6; isJumping=true; }
}
function togglePause() {
  if (!running) return;
  paused=!paused; ui.pauseLayer.classList.toggle('hidden',!paused);
  if (!paused) clock.getDelta();
}
window.addEventListener('keydown',e=>{
  if (['ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
  if (e.code==='ArrowLeft'||e.code==='KeyA') moveLane(-1);
  if (e.code==='ArrowRight'||e.code==='KeyD') moveLane(1);
  if (e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW') jump();
  if (e.code==='KeyP'||e.code==='Escape') togglePause();
});
$('startBtn').addEventListener('click',startGame);
$('restartBtn').addEventListener('click',startGame);
$('pauseBtn').addEventListener('click',togglePause);
$('resumeBtn').addEventListener('click',togglePause);
$('leftBtn').addEventListener('pointerdown',()=>moveLane(-1));
$('rightBtn').addEventListener('pointerdown',()=>moveLane(1));
$('jumpBtn').addEventListener('pointerdown',jump);

function collide(a,b,rx,ry,rz) {
  return Math.abs(a.x-b.x)<rx && Math.abs(a.y-b.y)<ry && Math.abs(a.z-b.z)<rz;
}
function animate() {
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04);
  const t=clock.elapsedTime;
  if (running && !paused) {
    elapsed+=dt; speed=Math.min(22,13+elapsed*.12); score+=dt*10;
    invulnerable=Math.max(0,invulnerable-dt);
    player.position.x += (targetX-player.position.x)*Math.min(1,dt*12);
    if (isJumping) {
      player.position.y += jumpV*dt; jumpV-=22*dt;
      if (player.position.y<=0) {player.position.y=0;isJumping=false;jumpV=0;}
    }
    player.rotation.z=(targetX-player.position.x)*-.045;
    player.rotation.x=Math.sin(t*13)*.035;
    legs[0].rotation.x=Math.sin(t*13)*.7; legs[1].rotation.x=-Math.sin(t*13)*.7;
    if (invulnerable>0 && Math.floor(t*14)%2===0) player.visible=false; else player.visible=true;

    for (const o of obstacles) {
      o.position.z+=speed*dt;
      if (o.userData.kind===1) o.rotation.z+=dt*2.4;
      if (o.position.z>8) {
        o.position.z-=104;
        o.position.x=laneX[Math.floor(Math.random()*3)];
      }
      if (collide(player.position,o.position,1.0,1.1,1.0) && player.position.y<.8) {
        hitObstacle(o); o.position.z=8.5;
      }
    }
    for (const c of coins) {
      c.position.z+=speed*dt; c.rotation.y+=dt*3.5; c.rotation.z=Math.sin(t*3+c.position.z)*.12;
      if (c.position.z>8) {c.position.z-=114;c.position.x=laneX[Math.floor(Math.random()*3)];c.visible=true;}
      if (c.visible && collide(player.position,c.position,.85,1.45,.8)) {
        c.visible=false; coinCount++; score+=50; updateHUD();
      }
    }
    if (elapsed>90) finishGame(true);
    updateHUD();
  } else {
    player.rotation.y=Math.sin(t*.9)*.08;
    player.position.y=running?player.position.y:Math.sin(t*2)*.035;
  }

  // Soft camera follow and parallax scenery.
  camera.position.x += (player.position.x*.22-camera.position.x)*dt*2;
  camera.lookAt(player.position.x*.12,1.1,-5);
  renderer.render(scene,camera);
}
animate();

window.addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
});
