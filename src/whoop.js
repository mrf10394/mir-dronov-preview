import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './whoop.css';

const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color('#0b1115');
const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,100);camera.position.set(6.8,7.4,9.8);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;$('whoop-world').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.target.set(0,0,.3);controls.maxPolarAngle=1.35;controls.minDistance=3.5;controls.maxDistance=18;
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
scene.add(new THREE.HemisphereLight(0xc8e3ee,0x263039,2));
const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-5,9,6);key.castShadow=true;scene.add(key);
const fill=new THREE.DirectionalLight(0x54aeb5,1.3);fill.position.set(6,4,-5);scene.add(fill);
const mat=(c,m=.25,r=.45,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
const pcb=mat('#111719',.22,.55),black=mat('#080b0d',.3,.35),gold=mat('#d5a94f',.82,.26),silver=mat('#c4cbd0',.85,.22),white=mat('#e6e1d3',.1,.55),chip=mat('#171b1f',.35,.3),darkChip=mat('#080a0c',.4,.32);
const root=new THREE.Group();scene.add(root);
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
 }
 // SMD arrays around all arms
 let smdIndex=0;for(let x=-1.42;x<=1.43;x+=.16){if(Math.abs(x)<.38)continue;for(const z of [-.43,.43]){box(g,.075,.035,.045,x,.065,z,smdIndex++%2?gold:silver);}}
 g.userData={kind:'matrix',back};return g;
}
// ---------- стол ----------
const add=(p,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
function tube(p,pts,color,r=.05){return add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q))),40,r,8),mat(color,.1,.45),0,0,0);}
const steel=mat('#9aa3a8',.85,.3),red=mat('#b92f27',.15,.45),blue=mat('#1f5fae',.15,.45),wood=mat('#6b5138',.05,.7);
box(root,20,.5,12.5,wood,0,-.55,0);box(root,13.5,.12,10.4,mat('#1f5c63',0,.85),.8,-.24,0);
box(root,1.8,.8,1.4,blue,-8.6,.1,-4.6);cyl(root,.18,.08,black,-8.2,.55,-4.6);tube(root,[[-7.8,.2,-4.4],[-6.8,.1,-3.9],[-7.4,.0,-3.2]],'#222222',.05);
tube(root,[[-7.4,0,-3.2],[-6.2,0,-3.5]],'#c9ced2',.06);tube(root,[[-7.9,0,-3.1],[-7.4,0,-3.2]],'#1f5fae',.13);
for(const s of [-.14,.14])tube(root,[[-5.6,0,4.6+s],[-4.6,.05,4.6+s],[-3.7,0,4.6]],'#c9ced2',.045);
for(const [s,c] of [[-.3,'#b92f27'],[.3,'#b92f27']]){tube(root,[[-7.8,0,4.7+s],[-7,0,4.7]],c,.11);tube(root,[[-7,0,4.7],[-6.4,0,4.7-s*.4]],'#9aa3a8',.07);}
[['#b92f27',5.1],['#1f5fae',5.6]].forEach(([c,z])=>{tube(root,[[5.6,0,z],[6.8,0,z]],c,.14);tube(root,[[6.8,0,z],[8,0,z]],'#c9ced2',.045);});
for(let i=0;i<6;i++){const x=7.8+(i%2)*1.2,z=-5+Math.floor(i/2)*1.1;box(root,1.1,.45,1,mat('#2c3940',.2,.6),x,-.08,z);for(let k=0;k<4;k++)cyl(root,.07,.3,steel,x-.3+k*.2,.2,z+(k%2)*.2,8);}
// ---------- компоненты ----------
const group=(x,z,y=0)=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);return g;};
const G={};
G.matrix=group(0,0);G.matrix.add(makeMatrixSide(false));
G.vtx=group(5.2,0);box(G.vtx,1.6,.12,1.6,pcb,0,0,0);box(G.vtx,.6,.14,.6,chip,-.15,.12,-.1);box(G.vtx,.42,.1,.34,silver,.35,.11,.35);cyl(G.vtx,.1,.12,gold,.55,.12,-.4);label(G.vtx,'HDZERO ECO',0,.2,.52,.3);
G.camera=group(5.3,-3.9);box(G.camera,1,.85,.7,black,0,.3,0);const lens=cyl(G.camera,.4,.45,black,0,.3,-.55);lens.rotation.x=Math.PI/2;add(G.camera,new THREE.SphereGeometry(.28,28,16),mat('#173a55',.9,.05),0,.3,-.75).scale.z=.4;label(G.camera,'HDZERO',0,.74,0,.24);
G.antenna=group(8,0);cyl(G.antenna,.12,.14,gold,-.4,.05,0);tube(G.antenna,[[-.4,.08,0],[0,.1,0],[.3,.1,0]],'#111111',.06);tube(G.antenna,[[.3,.1,-.9],[.3,.1,.9]],'#dddddd',.055);
G.battery=group(0,4.6);box(G.battery,2,.5,.85,mat('#c7a11d',.2,.5),0,.15,0);label(G.battery,'1S LiPo · BT2.0',0,.42,0,.34,'#101010');
const MOT=[[3.3,3],[3.3,-3],[-3.3,3],[-3.3,-3]];
MOT.forEach(([x,z],i)=>{const g=G['m'+i]=group(x,z);cyl(g,.45,.4,black,0,.1,0);cyl(g,.36,.1,steel,0,.35,0);cyl(g,.07,.3,silver,0,.5,0,10);label(g,'0802 · M'+(i+1),0,0,.75,.32);});
G.frame=group(-6.8,-.9);for(const [x,z] of MOT){const r=add(G.frame,new THREE.TorusGeometry(1.45,.13,12,64),mat('#20262a',.2,.5),Math.sign(x)*1.7,0,Math.sign(z)*1.7);r.rotation.x=Math.PI/2;tube(G.frame,[[0,0,0],[Math.sign(x)*1.7,0,Math.sign(z)*1.7]],'#20262a',.14);}G.frame.scale.setScalar(.42);
G.props=group(-6.8,2.4);MOT.forEach(([x,z])=>{const g=new THREE.Group();g.position.set(Math.sign(x)*1.7,0,Math.sign(z)*1.7);G.props.add(g);cyl(g,.18,.14,black,0,0,0);for(let i=0;i<3;i++){const b=add(g,new THREE.SphereGeometry(.6,16,8),mat('#35c8d8',.1,.25,{transparent:true,opacity:.75}),Math.cos(i*2.094)*.65,0,-Math.sin(i*2.094)*.65);b.scale.set(1,.05,.3);b.rotation.y=i*2.094;}});G.props.scale.setScalar(.42);
// ---------- контакты ----------
const pins={},hit=[];
function pin(id,text,x,z){const m=add(root,new THREE.BoxGeometry(.3,.1,.3),gold.clone(),x,.12,z);m.userData={id,text};pins[id]=m;hit.push(m);label(root,text,x,.2,z+.33,.27,'#ffffff').userData.pinLabel=true;}
['5V','GND','TX4','RX4'].forEach((n,i)=>{pin('mx.'+n,n,2.35,-.9+i*.6);pin('vt.'+n,['VCC','GND','RX','TX'][i],3.9,-.9+i*.6);});
['c5V','cGND','CAM','OSD'].forEach((n,i)=>{const t=['5V','GND','CAM','OSD'][i],x=4.45+i*.55;pin('vt.'+n,t,x,-1.35);pin('cam.'+n,t,x,-2.75);});
[[1.55,0],[0,-1.65],[0,1.65],[-1.55,0]].forEach(([x,z],i)=>{const [a,b]=MOT[i];pin('mx.M'+(i+1),'M'+(i+1),x,z);pin('mot.M'+(i+1),'мотор '+(i+1),a-Math.sign(a)*.85,b-Math.sign(b)*.3);});
pin('mx.BT','BT2.0',0,2.45);pin('bat.BT','BT2.0',0,3.65);pin('vt.ANT','U.FL',6.45,0);pin('ant.UFL','U.FL',7.15,0);
label(root,'HD-разъём (увеличен)',2.35,.1,-1.45,.34);label(root,'MATRIX 1S',-.9,.1,1.9,.34);
// ---------- задания ----------
const TASKS=[['Моторы → Matrix',[1,2,3,4].map(n=>['mot.M'+n,'mx.M'+n,['#222222','#222222','#222222']])],
 ['Matrix → VTX',[['mx.5V','vt.5V',['#e53528']],['mx.GND','vt.GND',['#111111']],['mx.TX4','vt.RX4',['#e8c21c']],['mx.RX4','vt.TX4',['#eeeeee']]]],
 ['Камера → VTX',[['cam.c5V','vt.c5V',['#e53528']],['cam.cGND','vt.cGND',['#111111']],['cam.CAM','vt.CAM',['#e8c21c']],['cam.OSD','vt.OSD',['#eeeeee']]]],
 ['Антенна',[['ant.UFL','vt.ANT',['#1b1b1b']]]],['Аккумулятор',[['bat.BT','mx.BT',['#e53528','#111111']]]]];
const links=TASKS.flatMap(t=>t[1]),done=new Set(),wires=group(0,0);
let first=null,step=0;
const NAME={mx:'Matrix',vt:'VTX',cam:'камера',mot:'мотор',bat:'аккумулятор',ant:'антенна'};
const full=id=>NAME[id.split('.')[0]]+' «'+pins[id].userData.text+'»';
const next=()=>links.find(l=>!done.has(l));
function paint(){hit.forEach(m=>{m.material.emissive.set('#000000');});const l=next();if(l)pins[l[0]].material.emissive.set('#12b89a');if(first)first.material.emissive.set('#e0308a');}
function render(msg=''){
 paint();const l=next(),task=l&&TASKS.find(t=>t[1].includes(l));
 $('task').innerHTML=l?`<h2>${task[0]}</h2><p>Соедини <b>${full(l[0])}</b> (светится) с нужным контактом.</p>`:'<h2>Электрика готова</h2><p>Теперь устанавливай детали на раму.</p>';
 $('msg').innerHTML=msg;$('count').textContent=`Соединений: ${done.size} из ${links.length}`;$('build').disabled=!!l;
}
function connect(l){
 const a=pins[l[0]].position,b=pins[l[1]].position;
 l[2].forEach((c,i)=>{const o=(i-(l[2].length-1)/2)*.12;tube(wires,[[a.x+o,.15,a.z],[(a.x*3+b.x)/4+o,.55,(a.z*3+b.z)/4+o],[(a.x+b.x*3)/4+o,.55,(a.z+b.z*3)/4+o],[b.x+o,.15,b.z]],c,.045);});
}
function choose(m){
 if(!first){first=m;return render(`<p>Выбран: ${full(m.userData.id)}. Нажми второй контакт.</p>`);}
 const a=first.userData.id,b=m.userData.id;first=null;if(a===b)return render();
 const l=links.find(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a));
 if(l){if(!done.has(l)){done.add(l);connect(l);}return render('<p class="ok">Верно, провод подключён.</p>');}
 const s=a+' '+b;
 render(`<p class="bad">${s.includes('bat.')?'Аккумулятор подключают только в разъём BT2.0 платы. VTX и камера питаются от 5V.':/TX4.*vt\.TX4|RX4.*vt\.RX4/.test(s)?'TX соединяют с RX, а RX с TX.':/5V.*GND|GND.*5V/.test(s)?'Плюс на землю — короткое замыкание.':'Эти контакты не соединяются. Сверь назначение и подписи.'}</p>`);
}
// ---------- сборка ----------
const BUILD=[['Раму в центр',()=>{G.frame.position.set(0,0,0);G.frame.scale.setScalar(1.3);}],
 ['Четыре мотора',()=>MOT.forEach(([x,z],i)=>G['m'+i].position.set(Math.sign(x)*2.2,.1,Math.sign(z)*2.2))],
 ['Matrix FC',()=>{G.matrix.position.y=.45;}],['VTX',()=>G.vtx.position.set(0,.85,.1)],['Камеру',()=>G.camera.position.set(0,.85,-1.3)],
 ['Антенну',()=>G.antenna.position.set(.1,1.1,1.3)],['Пропеллеры',()=>{G.props.position.set(0,.85,0);G.props.scale.setScalar(1.3);}],['Аккумулятор',()=>{G.battery.position.set(0,-.05,0);}]];
const buildText=()=>$('build').textContent=step<BUILD.length?'УСТАНОВИТЬ: '+BUILD[step][0].toUpperCase():'ДРОН СОБРАН';
$('build').onclick=()=>{if(step>=BUILD.length)return;wires.visible=false;hit.forEach(m=>m.visible=false);root.children.forEach(o=>{if(o.userData.pinLabel)o.visible=false;});BUILD[step++][1]();buildText();};
$('reset').onclick=()=>location.reload();
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let down;const cv=renderer.domElement;
cv.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
cv.addEventListener('pointerup',e=>{if(step||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const r=cv.getBoundingClientRect();
 ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,camera);
 const p=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-.15),new THREE.Vector3());if(!p)return;
 const [d,m]=hit.map(m=>[Math.hypot(m.position.x-p.x,m.position.z-p.z),m]).sort((a,b)=>a[0]-b[0])[0];if(d<.3)choose(m);});
function resize(){const el=$('whoop-world'),w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);const k=Math.max(1,1.6/camera.aspect);camera.position.set(0,13.5*k,8.5*k);controls.maxDistance=40;controls.update();}
addEventListener('resize',resize);resize();buildText();render();
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
