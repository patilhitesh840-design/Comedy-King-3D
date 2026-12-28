import * as THREE from 'three';
export const CHARACTERS=[
{id:'king',name:'Comedy King',price:0,color:0xffc928,accent:0x7c3aed,hat:'crown',desc:'The ruler of ridiculousness.'},
{id:'clown',name:'Crazy Clown',price:120,color:0xff4d7d,accent:0xffffff,hat:'hair',desc:'Certified chaos specialist.'},
{id:'uncle',name:'Funny Uncle',price:180,color:0x4da8ff,accent:0xffd0a0,hat:'cap',desc:'Uncle jokes. Maximum damage.'},
{id:'dancer',name:'Dancing Boy',price:240,color:0x50d890,accent:0xffd84d,hat:'hair',desc:'Moves first, asks later.'},
{id:'teacher',name:'Angry Teacher',price:320,color:0x9b82ff,accent:0x222244,hat:'hair',desc:'Your homework is RUN.'},
{id:'meme',name:'Meme Master',price:450,color:0xffffff,accent:0x222222,hat:'glasses',desc:'One face. A thousand memes.'},
{id:'grandpa',name:'Crazy Grandpa',price:600,color:0xff9d4d,accent:0x5c3828,hat:'hair',desc:'Old school, new nonsense.'}
];
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72});
export function createCharacter(id){const data=CHARACTERS.find(c=>c.id===id)||CHARACTERS[0],g=new THREE.Group();g.userData.character=data;
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.62,4,8),mat(data.color));body.position.y=1.05;body.castShadow=true;g.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.48,16,12),mat(0xffc49b));head.position.y=1.92;head.castShadow=true;g.add(head);
 const eyeMat=mat(0x17172b);[-.17,.17].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),eyeMat);e.position.set(x,2,.405);g.add(e)});
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.12,.025,6,12,Math.PI),mat(0x6b2737));mouth.position.set(0,1.77,.43);mouth.rotation.z=Math.PI;g.add(mouth);
 const legMat=mat(data.accent);g.userData.legs=[];[-.2,.2].forEach(x=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.11,.13,.48,8),legMat);l.position.set(x,.35,0);l.castShadow=true;g.add(l);g.userData.legs.push(l)});
 const armMat=mat(data.accent);[-.53,.53].forEach((x,i)=>{const a=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.4,3,6),armMat);a.position.set(x,1.12,0);a.rotation.z=i?-.4:.4;g.add(a)});
 if(data.hat==='crown'){const crown=new THREE.Mesh(new THREE.ConeGeometry(.36,.38,5),mat(0xffdf36));crown.position.y=2.45;g.add(crown)}else if(data.hat==='cap'){const cap=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8,0,Math.PI*2,0,Math.PI/2),mat(0x2353a5));cap.position.y=2.27;g.add(cap)}else if(data.hat==='glasses'){[-.17,.17].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.12,.035,6,12),mat(0x111111));r.position.set(x,2,.45);g.add(r)})}else{const h=new THREE.Mesh(new THREE.SphereGeometry(.43,12,8),mat(data.accent));h.scale.set(1,.35,1);h.position.y=2.27;g.add(h)}
 g.userData.head=head;g.userData.body=body;g.userData.arms=g.children.filter(x=>x.geometry?.type==='CapsuleGeometry').slice(-2);return g}
