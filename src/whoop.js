import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './whoop.css';

const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color('#0b1115');
const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);camera.position.set(6.8,7.4,9.8);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;$('whoop-world').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.target.set(0,.3,0);controls.minDistance=3.5;controls.maxDistance=18;
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
scene.add(new THREE.HemisphereLight(0xc8e3ee,0x263039,2));
const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-5,9,6);key.castShadow=true;scene.add(key);
const fill=new THREE.DirectionalLight(0x54aeb5,1.3);fill.position.set(6,4,-5);scene.add(fill);
const mat=(c,m=.25,r=.45,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
const pcb=mat('#111719',.22,.55),black=mat('#080b0d',.3,.35),gold=mat('#d5a94f',.82,.26),silver=mat('#c4cbd0',.85,.22),white=mat('#e6e1d3',.1,.55),chip=mat('#171b1f',.35,.3),darkChip=mat('#080a0c',.4,.32);
const root=new THREE.Group();scene.add(root);
const parts={};
function box(parent,w,h,d,m,x,y,z,bevel=0){const g=bevel?new THREE.BoxGeometry(w,h,d):new THREE.BoxGeometry(w,h,d);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function cyl(parent,r,h,m,x,y,z,seg=32){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;}
function label(parent,str,x,y,z,size=.11,color='#dce7e5'){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=color;g.font='bold 54px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(str,256,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const o=new THREE.Mesh(new THREE.PlaneGeometry(size*5,size*1.25),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide}));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);parent.add(o);return o;}
function hole(parent,x,z,r=.22){const tor=new THREE.Mesh(new THREE.TorusGeometry(r,.035,10,36),silver);tor.rotation.x=Math.PI/2;tor.position.set(x,.03,z);parent.add(tor);const cut=cyl(parent,r*.77,.09,mat('#0a1115',.1,.8),x,.015,z);return tor;}
function pad(parent,x,z,w=.13,d=.18){box(parent,w,.025,d,gold,x,.03,z);}
function makeMatrixSide(back=false){
 const g=new THREE.Group();const s=new THREE.Shape();
 s.moveTo(-.52,-1.62);s.quadraticCurveTo(-.27,-1.62,-.25,-1.3);s.lineTo(-.25,-.78);s.quadraticCurveTo(-.22,-.58,-.52,-.55);s.lineTo(-1.38,-.55);s.quadraticCurveTo(-1.7,-.53,-1.7,-.22);s.lineTo(-1.7,.22);s.quadraticCurveTo(-1.7,.53,-1.38,.55);s.lineTo(-.52,.55);s.quadraticCurveTo(-.22,.58,-.25,.78);s.lineTo(-.25,1.3);s.quadraticCurveTo(-.27,1.62,-.52,1.62);s.lineTo(.52,1.62);s.quadraticCurveTo(.27,1.62,.25,1.3);s.lineTo(.25,.78);s.quadraticCurveTo(.22,.58,.52,.55);s.lineTo(1.38,.55);s.quadraticCurveTo(1.7,.53,1.7,.22);s.lineTo(1.7,-.22);s.quadraticCurveTo(1.7,-.53,1.38,-.55);s.lineTo(.52,-.55);s.quadraticCurveTo(.22,-.58,.25,-.78);s.lineTo(.25,-1.3);s.quadraticCurveTo(.27,-1.62,.52,-1.62);s.closePath();
 for(const [x,z] of [[-.94,0],[.94,0],[0,-1.17],[0,1.17]]){const p=new THREE.Path();p.absellipse(x,-z,.17,.17,0,Math.PI*2,true);s.holes.push(p);}
 const geo=new THREE.ExtrudeGeometry(s,{depth:.055,bevelEnabled:false});geo.rotateX(-Math.PI/2);const board=new THREE.Mesh(geo,pcb);board.castShadow=true;g.add(board);
 for(const [x,z] of [[-.94,0],[.94,0],[0,-1.17],[0,1.17]])hole(g,x,z,.17);
 if(!back){
  // top tip: RF/ELRS section
  box(g,.33,.13,.31,chip,0,.13,-1.22);box(g,.22,.07,.2,silver,0,.22,-1.22);box(g,.44,.07,.56,darkChip,0,.12,-.84);
  // STM32 and central ESC / power ICs
  box(g,.72,.13,.72,chip,0,.13,-.08);box(g,.62,.045,.62,darkChip,0,.21,-.08);label(g,'STM32G473',0,.245,-.08,.09,'#879497');
  for(const [x,z] of [[-.93,-.3],[.93,-.3],[-.93,.3],[.93,.3]]){box(g,.34,.11,.4,darkChip,x,.12,z);box(g,.2,.04,.22,chip,x,.2,z);}
  for(let i=0;i<5;i++){pad(g,-.24+i*.12,-.42,.07,.07);pad(g,-.24+i*.12,.34,.07,.07);}
  // motor connectors at each arm
  for(const [x,z,rot] of [[-1.28,0,Math.PI/2],[1.28,0,Math.PI/2],[0,-1.32,0],[0,1.32,0]]){const c=box(g,.48,.18,.27,white,x,.17,z);c.rotation.y=rot;for(let i=0;i<3;i++){const p=box(g,.055,.06,.12,gold,x+(rot?-.12+i*.12:0),.27,z+(rot?0:-.12+i*.12));}}
  // USB / battery connector and six-pin HD connector
  box(g,.6,.18,.28,white,0,.18,1.02);for(let i=0;i<6;i++)box(g,.045,.05,.16,gold,-.21+i*.084,.28,1.02);
  box(g,.22,.18,.23,black,0,.17,1.47);box(g,.15,.07,.1,gold,0,.28,1.47);
  for(let i=0;i<3;i++){pad(g,-.75+i*.15,1.1,.09,.13);}
  label(g,'BETAFPV',0,.11,.57,.09,'#d7e4df');
 }else{
  // reverse side: MCU and distributed ESC drivers/components as on product reference
  box(g,.7,.12,.7,chip,0,.12,.08);box(g,.5,.04,.52,darkChip,0,.2,.08);
  box(g,.42,.1,.5,darkChip,0,.11,-.95);box(g,.18,.08,.23,silver,0,.18,-1.24);
  for(const x of [-1.12,1.12])for(const z of [-.32,.32]){box(g,.36,.1,.34,darkChip,x,.12,z);for(let i=0;i<4;i++)pad(g,x-.13+i*.085,z+.22,.045,.05);}
  // six pin connector on lower arm
  box(g,.52,.18,.32,white,0,.17,.98);for(let i=0;i<6;i++)box(g,.045,.045,.13,gold,-.21+i*.084,.27,.98);
  label(g,'MATRIX 1S',0,.1,.48,.09,'#d7e4df');
 }
 // SMD arrays around all arms
 let smdIndex=0;for(let x=-1.42;x<=1.43;x+=.16){if(Math.abs(x)<.38)continue;for(const z of [-.43,.43]){box(g,.075,.035,.045,x,.065,z,smdIndex++%2?gold:silver);}}
 g.userData={kind:'matrix',back};return g;
}
parts.matrix=new THREE.Group();parts.matrix.add(makeMatrixSide(false));const backSide=makeMatrixSide(true);backSide.position.y=-.09;backSide.rotation.x=Math.PI;parts.matrix.add(backSide);root.add(parts.matrix);
function makeVtx(){
 const g=new THREE.Group();box(g,1.52,.12,1.52,pcb,0,0,0);
 // four 25.5mm soft-mount holes and black grommet rings
 for(const x of [-.6,.6])for(const z of [-.6,.6]){const r=new THREE.Mesh(new THREE.TorusGeometry(.105,.035,10,28),black);r.rotation.x=Math.PI/2;r.position.set(x,.08,z);g.add(r);cyl(g,.06,.04,gold,x,.075,z);}
 // two main ICs and RF shielding blocks
 box(g,.52,.13,.58,darkChip,-.35,.1,-.28);box(g,.48,.13,.58,darkChip,.34,.1,-.28);box(g,.44,.1,.38,chip,-.32,.1,.38);box(g,.3,.1,.26,chip,.32,.1,.4);
 for(let i=0;i<5;i++){pad(g,-.56+i*.13,-.68,.07,.07);pad(g,-.56+i*.13,.68,.07,.07);}
 // edge connectors, U.FL antenna socket, tiny cable ports
 box(g,.42,.13,.2,white,-.52,.1,.69);box(g,.34,.1,.16,white,.52,.1,.69);
 cyl(g,.085,.08,gold,.64,.14,-.59);cyl(g,.045,.04,silver,.64,.19,-.59);
 label(g,'HDZERO',0,.12,.02,.1,'#a9b5b4');label(g,'ECO',0,.12,.22,.09,'#a9b5b4');
 g.userData={kind:'vtx'};return g;
}
parts.vtx=makeVtx();parts.camera=new THREE.Group();
box(parts.camera,.64,.58,.62,black,0,0,0);box(parts.camera,.53,.42,.52,chip,0,.03,.05);const lens=cyl(parts.camera,.29,.45,black,0,.03,.4,48);lens.rotation.x=Math.PI/2;
const glass=new THREE.Mesh(new THREE.CircleGeometry(.22,40),mat('#183b4b',.8,.08,{metalness:.7,emissive:'#071b27',emissiveIntensity:.5}));glass.position.set(0,.03,.635);parts.camera.add(glass);
for(const x of [-.22,.22])box(parts.camera,.06,.65,.05,silver,x,0,-.08);
parts.camera.userData={kind:'camera'}; 
parts.antenna=new THREE.Group();cyl(parts.antenna,.045,.08,gold,0,0,0);const whip=cyl(parts.antenna,.018,.8,mat('#e4e6e3',.1,.7),0,.4,0);whip.rotation.x=.18;
parts.grommets=new THREE.Group();for(const x of [-.6,.6])for(const z of [-.6,.6]){const o=new THREE.Mesh(new THREE.TorusGeometry(.12,.06,10,24),mat('#252a2d',.05,.8));o.rotation.x=Math.PI/2;o.position.set(x,0,z);parts.grommets.add(o);}
parts.cable=new THREE.Group();
function tube(parent,pts,color,r=.025){const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,36,r,8),mat(color,.15,.5));parent.add(m);return m;}
tube(parts.cable,[[-.2,0,0],[-.25,.18,.22],[0,.24,.42],[.25,.18,.62],[.2,0,.82]],'#c5b74c',.025);
parts.motorSet=new THREE.Group();for(const [x,z] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]]){cyl(parts.motorSet,.22,.24,black,x,.12,z,36);cyl(parts.motorSet,.15,.08,silver,x,.28,z,36);label(parts.motorSet,'0802',x,.34,z,.055,'#bfc9c8');}
parts.frame=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(1.78,.14,16,96),mat('#242b30',.35,.48));ring.rotation.x=Math.PI/2;parts.frame.add(ring);for(let i=0;i<4;i++){const a=i*Math.PI/2;const arm=box(parts.frame,.34,.2,1.05,mat('#22292e',.25,.5),Math.cos(a)*.95,.0,Math.sin(a)*.95);arm.rotation.y=-a;}
parts.props=new THREE.Group();for(const [x,z] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]]){const hub=cyl(parts.props,.08,.1,silver,x,.38,z,20);for(let i=0;i<3;i++){const b=box(parts.props,.08,.025,.5,mat('#242a2d',.2,.35),x+Math.cos(i*2.094)*.18,.4,z+Math.sin(i*2.094)*.18);b.rotation.y=i*2.094;}}
parts.battery=new THREE.Group();box(parts.battery,.54,.32,1.05,mat('#20252a',.2,.6),0,.17,0);label(parts.battery,'1S BT2.0',0,.35,0,.08);
const itemData=[
 ['matrix','BETAFPV Matrix 1S 3IN1 HD','Контроллер + ESC 12A + встроенный ELRS 2.4 GHz. Крестовая плата с четырьмя моторными разъёмами.',['25,5 × 25,5 мм','1S','STM32G473','12A ESC']],
 ['vtx','HDZero Eco VTX','Цифровой видеопередатчик HDZero Eco. Отдельная квадратная плата с четырьмя мягкими креплениями, U.FL и разъёмами камеры/питания.',['32,5 × 32,5 мм','4,5 г','1S–3S','25 / 200 mW']],
 ['camera','HDZero Eco Camera','Миниатюрная HD-камера с объективом. Кабель камеры подключается к Eco VTX.',['14 × 16 × 13 мм','1/3” CMOS','150° диагональ','1,6–1,8 г']],
 ['grommets','Мягкие втулки M2','Четыре демпфирующие втулки для мягкого крепления VTX.',['4 шт.','M2 soft mount']],
 ['antenna','Дипольная антенна','Лёгкая дипольная антенна с разъёмом U.FL.',['5,8 GHz','0,2 г']],
 ['cable','Кабель камеры','Композитный HD-кабель между камерой и Eco VTX.',['5V','GND','CAM','OSD']],
 ['motors','Моторы 0802','Четыре бесколлекторных мотора для лёгкого 1S Whoop.',['4 шт.','JST1.25']],
 ['frame','Рама Whoop','Защитный кольцевой корпус для четырёх пропеллеров.',['65–75 мм','duct frame']],
 ['props','Пропеллеры','Трёхлопастные пропеллеры для микроквадрокоптера.',['4 шт.','3 лопасти']],
 ['battery','Аккумулятор 1S','Одноэлементный аккумулятор с разъёмом BT2.0.',['1S LiPo','BT2.0']]
];
let selected='matrix',back=false,assembled=false;
const positions={matrix:[0,0,0],vtx:[0,2.1,0],camera:[0,2.1,2.2],grommets:[0,2.2,-2],antenna:[2,2,0],cable:[-2,2,0],motors:[-2.2,0,0],frame:[0,-.5,0],props:[2.2,0,0],battery:[0,-2.1,0]};
const objects={matrix:parts.matrix,vtx:parts.vtx,camera:parts.camera,grommets:parts.grommets,antenna:parts.antenna,cable:parts.cable,motors:parts.motorSet,frame:parts.frame,props:parts.props,battery:parts.battery};
for(const [id,obj] of Object.entries(objects)){obj.position.set(...positions[id]);root.add(obj);}
function setSelection(id){
 selected=id;const d=itemData.find(x=>x[0]===id);$('part-tag').textContent='КОМПОНЕНТ '+String(itemData.findIndex(x=>x[0]===id)+1).padStart(2,'0');$('part-title').textContent=d[1];$('part-copy').textContent=d[2];$('part-specs').innerHTML=d[3].map(x=>'<span>'+x+'</span>').join('');
 [...$('whoop-part-list').children].forEach(b=>b.classList.toggle('active',b.dataset.id===id));
 for(const [k,o] of Object.entries(objects)){const p=assembled?[0,0,0]:positions[k];o.position.lerp(new THREE.Vector3(...p),.0);o.traverse(n=>{if(n.isMesh&&n.material&&n.material.emissive)n.material.emissive.set(k===id?'#143b36':'#000000');});}
}
itemData.forEach(([id,name],i)=>{const b=document.createElement('button');b.textContent=name;b.dataset.id=id;b.onclick=()=>{assembled=false;for(const [k,o] of Object.entries(objects))o.position.set(...positions[k]);setSelection(id);};$('whoop-part-list').append(b);});
$('side-toggle').onclick=()=>{back=!back;const obj=parts.matrix;obj.children[1].visible=back;obj.children[0].visible=!back;$('side-toggle').textContent=back?'ЛИЦЕВАЯ СТОРОНА':'ОБОРОТНАЯ СТОРОНА';};
$('assemble-toggle').onclick=()=>{assembled=!assembled;const layout=assembled?{matrix:[0,.48,0],vtx:[0,.68,0],camera:[0,.65,1.35],grommets:[0,.58,0],antenna:[.85,.85,-.35],cable:[0,.78,.65],motors:[0,.2,0],frame:[0,0,0],props:[0,.62,0],battery:[0,-.35,-1.2]}:positions;for(const [k,o] of Object.entries(objects))o.position.set(...layout[k]);$('assemble-toggle').textContent=assembled?'РАЗОБРАТЬ':'ПОКАЗАТЬ СБОРКУ';};
setSelection('matrix');
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();renderer.domElement.addEventListener('pointerup',e=>{ptr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(ptr,camera);const hits=ray.intersectObjects(root.children,true);if(hits.length){const p=hits[0].object;for(const [id,o] of Object.entries(objects))if(o===p||o.getObjectById(p.id)){setSelection(id);break;}}});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
