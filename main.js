import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// ----- Scene -----
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

// ----- Camera -----
const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
camera.position.set(6,6,6);
camera.lookAt(0,0,0);

// ----- Renderer -----
const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// ----- Controls -----
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;

// ----- Light -----
scene.add(new THREE.AmbientLight(0xffffff, 1));

// ----- Cube faces (semi-transparent, colored) -----
const cubeGeo = new THREE.BoxGeometry(2,2,2);
const faceColors = [
  0xff5555,0x55ff55,0x5555ff,
  0xffaa55,0x55ffaa,0xaa55ff
];
for(let i=0;i<6;i++){
  const mat = new THREE.MeshBasicMaterial({
    color: faceColors[i],
    transparent:true,
    opacity:0.1,
    side:THREE.DoubleSide
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2,2), mat);
  switch(i){
    case 0: face.position.set(0,0,1); break;
    case 1: face.position.set(0,0,-1); face.rotateY(Math.PI); break;
    case 2: face.position.set(0,1,0); face.rotateX(-Math.PI/2); break;
    case 3: face.position.set(0,-1,0); face.rotateX(Math.PI/2); break;
    case 4: face.position.set(1,0,0); face.rotateY(Math.PI/2); break;
    case 5: face.position.set(-1,0,0); face.rotateY(-Math.PI/2); break;
  }
  scene.add(face);
}

// ----- Outer cube edges colored per axis -----
const outerEdges = [
  // X edges
  {start:[-1,-1,-1], end:[1,-1,-1], color:0xff0000},
  {start:[-1,1,-1], end:[1,1,-1], color:0xff0000},
  {start:[-1,-1,1], end:[1,-1,1], color:0xff0000},
  {start:[-1,1,1], end:[1,1,1], color:0xff0000},
  // Y edges
  {start:[-1,-1,-1], end:[-1,1,-1], color:0x00ff00},
  {start:[1,-1,-1], end:[1,1,-1], color:0x00ff00},
  {start:[-1,-1,1], end:[-1,1,1], color:0x00ff00},
  {start:[1,-1,1], end:[1,1,1], color:0x00ff00},
  // Z edges
  {start:[-1,-1,-1], end:[-1,-1,1], color:0x0000ff},
  {start:[1,-1,-1], end:[1,-1,1], color:0x0000ff},
  {start:[-1,1,-1], end:[-1,1,1], color:0x0000ff},
  {start:[1,1,-1], end:[1,1,1], color:0x0000ff},
];

// ----- Helper: create thick cylinder -----
function createCylinder(start,end,color){
  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const dir = new THREE.Vector3().subVectors(endVec,startVec);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(startVec,endVec).multiplyScalar(0.5);
  const geom = new THREE.CylinderGeometry(0.03,0.03,len,8);
  const mat = new THREE.MeshBasicMaterial({color});
  const cyl = new THREE.Mesh(geom,mat);
  cyl.position.copy(mid);
  cyl.lookAt(endVec);
  cyl.rotateX(Math.PI/2);
  return cyl;
}

// ----- Add outer edges -----
const interactiveObjects = [];
outerEdges.forEach(e=>{
  const cyl = createCylinder(e.start,e.end,e.color);
  scene.add(cyl);
});

// ----- Paths (22) -----
const paths = [
  {start:[-1,0,0], end:[1,0,0], color:0xff0000, direction:"East-West", letter:"Aleph", tarot:"The Fool", number:1, note:"C"},
  {start:[0,-1,0], end:[0,1,0], color:0x00ff00, direction:"North-South", letter:"Mem", tarot:"The Magician", number:2, note:"D"},
  {start:[0,0,-1], end:[0,0,1], color:0x0000ff, direction:"Above-Below", letter:"Shin", tarot:"The High Priestess", number:3, note:"E"},
  {start:[-1,-1,0], end:[1,1,0], color:0xffff00, direction:"NW-SE", letter:"Bet", tarot:"The Empress", number:4, note:"F"},
  {start:[-1,1,0], end:[1,-1,0], color:0xffff00, direction:"NE-SW", letter:"Gimel", tarot:"The Emperor", number:5, note:"G"},
  {start:[0,-1,-1], end:[0,1,1], color:0xff00ff, direction:"Front-Back Diagonal", letter:"Dalet", tarot:"The Hierophant", number:6, note:"A"},
  {start:[0,-1,1], end:[0,1,-1], color:0xff00ff, direction:"Back-Front Diagonal", letter:"He", tarot:"The Lovers", number:7, note:"B"},
  {start:[-1,0,-1], end:[1,0,1], color:0x00ffff, direction:"Left-Right Above-Below", letter:"Vav", tarot:"The Chariot", number:8, note:"C#"},
  {start:[-1,0,1], end:[1,0,-1], color:0x00ffff, direction:"Left-Right Below-Above", letter:"Zayin", tarot:"Strength", number:9, note:"D#"},
  {start:[-1,-1,-1], end:[1,-1,-1], color:0xff8800, direction:"West Bottom Front", letter:"Chet", tarot:"The Hermit", number:10, note:"E"},
  {start:[-1,1,-1], end:[1,1,-1], color:0xff8800, direction:"East Above Front", letter:"Tet", tarot:"Wheel of Fortune", number:11, note:"F"},
  {start:[-1,-1,1], end:[1,-1,1], color:0xff8800, direction:"West Bottom Back", letter:"Yod", tarot:"Justice", number:12, note:"G"},
  {start:[-1,1,1], end:[1,1,1], color:0xff8800, direction:"East Above Back", letter:"Kaf", tarot:"The Hanged Man", number:13, note:"A"},
  {start:[-1,-1,-1], end:[-1,1,-1], color:0x00aaaa, direction:"Left Front Vertical", letter:"Lamed", tarot:"Death", number:14, note:"B"},
  {start:[1,-1,-1], end:[1,1,-1], color:0x00aaaa, direction:"Right Front Vertical", letter:"Mem (single)", tarot:"Temperance", number:15, note:"C#"},
  {start:[-1,-1,1], end:[-1,1,1], color:0x00aaaa, direction:"Left Back Vertical", letter:"Nun", tarot:"The Devil", number:16, note:"D#"},
  {start:[1,-1,1], end:[1,1,1], color:0x00aaaa, direction:"Right Back Vertical", letter:"Samekh", tarot:"The Tower", number:17, note:"E"},
  {start:[-1,-1,-1], end:[-1,-1,1], color:0xaa00aa, direction:"Left Bottom Depth", letter:"Ayin", tarot:"The Star", number:18, note:"F#"},
  {start:[1,-1,-1], end:[1,-1,1], color:0xaa00aa, direction:"Right Bottom Depth", letter:"Pe", tarot:"The Moon", number:19, note:"G#"},
  {start:[-1,1,-1], end:[-1,1,1], color:0xaa00aa, direction:"Left Above Depth", letter:"Tsadi", tarot:"The Sun", number:20, note:"A#"},
  {start:[1,1,-1], end:[1,1,1], color:0xaa00aa, direction:"Right Above Depth", letter:"Qof", tarot:"Judgement", number:21, note:"B#"},
];

// ----- Menu -----
const menu = document.createElement('div');
menu.style.position='absolute';
menu.style.top='10px';
menu.style.right='10px';
menu.style.background='rgba(0,0,0,0.8)';
menu.style.color='white';
menu.style.padding='10px';
menu.style.borderRadius='5px';
menu.style.display='none';
menu.style.fontFamily='Arial';
menu.style.fontSize='14px';
document.body.appendChild(menu);

// ----- Add paths -----
paths.forEach(p=>{
  const cyl = createCylinder(p.start,p.end,p.color);
  cyl.userData=p;
  scene.add(cyl);
  interactiveObjects.push(cyl);

  // Label at midpoint with slight offset
  const mid = [(p.start[0]+p.end[0])/2,(p.start[1]+p.end[1])/2,(p.start[2]+p.end[2])/2];
  const offset = new THREE.Vector3(0.05,0.05,0.05);
  const canvas = document.createElement('canvas');
  canvas.width=256; canvas.height=64;
  const ctx = canvas.getContext('2d');
  ctx.font='28px Arial';
  ctx.fillStyle='white';
  ctx.fillText(p.direction,0,32);
  const texture = new THREE.CanvasTexture(canvas);
  const spriteMat = new THREE.SpriteMaterial({map:texture,transparent:true});
  const sprite = new THREE.Sprite(spriteMat);
  sprite.position.set(mid[0]+offset.x,mid[1]+offset.y,mid[2]+offset.z);
  sprite.scale.set(0.8,0.2,0.8);
  scene.add(sprite);
});

// ----- Center point (Tav) -----
const tavGeom = new THREE.SphereGeometry(0.03,16,16);
const tavMat = new THREE.MeshBasicMaterial({color:0xffffff});
scene.add(new THREE.Mesh(tavGeom,tavMat));

// ----- Interaction -----
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
window.addEventListener('click', (event)=>{
  mouse.x = (event.clientX/window.innerWidth)*2-1;
  mouse.y = -(event.clientY/window.innerHeight)*2+1;
  raycaster.setFromCamera(mouse,camera);
  const intersects = raycaster.intersectObjects(interactiveObjects);
  if(intersects.length>0){
    const info = intersects[0].object.userData;
    menu.style.display='block';
    menu.innerHTML=`
      <b>Direction:</b> ${info.direction}<br>
      <b>Hebrew Letter:</b> ${info.letter}<br>
      <b>Tarot Card:</b> ${info.tarot}<br>
      <b>Number:</b> ${info.number}<br>
      <b>Music Note:</b> ${info.note}
    `;
  } else {
    menu.style.display='none';
  }
});

// ----- Resize -----
window.addEventListener('resize', ()=>{
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ----- Animate -----
function animate(){
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene,camera);
}
animate();
