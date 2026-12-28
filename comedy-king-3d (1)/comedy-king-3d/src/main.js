import './style.css';
import {Game} from './game/Game.js';
import {UI} from './ui/UI.js';
import {AudioManager} from './audio/AudioManager.js';
import {SaveSystem} from './systems/SaveSystem.js';
const gameRoot=document.querySelector('#game-root'),uiRoot=document.querySelector('#ui-root');
let save=SaveSystem.load(),game;const audio=new AudioManager(save);
const persist=()=>SaveSystem.save(save);
const actions={
 menu:()=>{if(game)game.pause(true);ui.renderMenu()},play:()=>{audio.unlock();start(0,'endless')},characters:()=>ui.renderCharacters(),levels:()=>ui.renderLevels(),shop:()=>ui.renderShop(),settings:()=>ui.renderSettings(),how:()=>ui.renderHow(),
 chooseCharacter:id=>{if(save.unlockedCharacters.includes(id)){save.selectedCharacter=id;persist();ui.renderCharacters();if(game)game.setCharacter(id)}else ui.renderShop()},
 buyCharacter:id=>{const {CHARACTERS}=window.__ckCharacters||{};const price=({clown:120,uncle:180,dancer:240,teacher:320,meme:450,grandpa:600,king:0})[id];if(!save.unlockedCharacters.includes(id)&&save.coins>=price){save.coins-=price;save.unlockedCharacters.push(id);persist();ui.renderShop()}},
 startLevel:n=>{audio.unlock();start(+n,'level')},pause:()=>{game.pause(true);ui.renderPause()},resume:()=>{game.pause(false);ui.renderHUD(game.state())},restart:()=>start(game.level,game.mode),nextLevel:()=>start(Math.min(9,game.level+1),'level'),left:()=>game.move(-1),right:()=>game.move(1),jump:()=>game.act('jump'),slide:()=>game.act('slide'),reset:()=>{if(confirm('Reset all coins, characters and level progress?')){save=SaveSystem.reset();audio.save=save;ui.save=save;ui.renderMenu()}}
};
const ui=new UI(uiRoot,save,audio,actions);
function start(level,mode){gameRoot.style.display='block';ui.renderHUD({level:level+1,score:0,coins:0,lives:3,goal:450});if(!game)game=new Game(gameRoot,audio,save,s=>{if(s.pause){actions.pause();return}ui.updateHUD(s)},r=>{save=r.save;audio.save=save;ui.save=save;ui.renderEnd(r)});else{game.save=save;game.setCharacter(save.selectedCharacter);game.start(level,mode)}if(game&&!game.running)game.start(level,mode)}
window.addEventListener('pointerdown',()=>audio.unlock(),{once:true});
