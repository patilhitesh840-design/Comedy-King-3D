import * as THREE from 'three';
const colors={tomato:0xe84343,ball:0xffc928,banana:0xf7df42,fan:0x8c9dbb,box:0xb77b45,chicken:0xffffff,hammer:0xd34d4d,duck:0xffdc35,door:0x9b6bdb};
export function makeObstacle(type){const g=new THREE.Group(),m=c=>new THREE.MeshStandardMaterial({color:c,roughness:.65});let mesh;
 if(type==='ball'||type==='duck'){mesh=new THREE.Mesh(new THREE.SphereGeometry(type==='duck'?.62:.48,14,10),m(colors[type]));if(type==='duck'){const beak=new THREE.Mesh(new THREE.ConeGeometry(.16,.32,5),m(0xff8a20));beak.rotation.x=Math.PI/2;beak.position.set(0,.02,.55);g.add(beak)}}
 else if(type==='banana'){mesh=new THREE.Mesh(new THREE.TorusGeometry(.36,.11,7,12,Math.PI*1.3),m(colors.banana));mesh.rotation.z=.4}
 else if(type==='chicken'){mesh=new THREE.Mesh(new THREE.SphereGeometry(.42,12,9),m(colors.chicken));const beak=new THREE.Mesh(new THREE.ConeGeometry(.12,.25,5),m(0xff8a20));beak.rotation.x=Math.PI/2;beak.position.z=.42;g.add(beak)}
 else if(type==='hammer'){mesh=new THREE.Mesh(new THREE.BoxGeometry(.38,1.15,.38),m(colors.hammer));const head=new THREE.Mesh(new THREE.BoxGeometry(.95,.35,.42),m(0x555b6e));head.position.y=.5;mesh.add(head)}
 else if(type==='fan'){mesh=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.2,12),m(colors.fan));for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.13,.9,.12),m(0x58c6d9));b.rotation.z=i*Math.PI*2/3;mesh.add(b)}}
 else {mesh=new THREE.Mesh(new THREE.BoxGeometry(type==='door'?.95: .72,type==='door'?1.9:.8,.65),m(colors[type]||0x9b6bdb));if(type==='tomato')mesh.geometry=new THREE.SphereGeometry(.4,12,8)}
 mesh.position.y=type==='banana'?.12:type==='hammer'?.8:.55;mesh.castShadow=true;g.add(mesh);g.userData={type,mesh};return g}
export function makeCoin(){const g=new THREE.Mesh(new THREE.TorusGeometry(.22,.075,8,16),new THREE.MeshStandardMaterial({color:0xffdf4d,metalness:.65,roughness:.25,emissive:0x553300}));g.position.y=1;return g}
export function makePower(type){const c={magnet:0x4da8ff,jump:0x75e58d,speed:0xff7a45,shield:0x8b7bff,double:0xffdf4d,slow:0x55d5d5,funny:0xff65b8}[type];const g=new THREE.Mesh(new THREE.OctahedronGeometry(.38),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.3}));g.position.y=1;g.userData.type=type;return g}
