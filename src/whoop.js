import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './whoop.css';
import matrixUrl from './matrix.png';
import vtxUrl from './vtx.png';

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
// ---------- стол ----------
const add=(p,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
function tube(p,pts,color,r=.05){return add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q))),40,r,8),mat(color,.1,.45),0,0,0);}
const steel=mat('#9aa3a8',.85,.3),red=mat('#b92f27',.15,.45),blue=mat('#1f5fae',.15,.45),wood=mat('#6b5138',.05,.7);
const bench=new THREE.Group();bench.scale.set(1.5,1,1.55);root.add(bench);box(bench,20,.5,12.5,wood,0,-.55,0);box(bench,13.5,.12,10.4,mat('#1f5c63',0,.85),.8,-.24,0);
box(bench,1.8,.8,1.4,blue,-8.6,.1,-4.6);cyl(bench,.18,.08,black,-8.2,.55,-4.6);tube(bench,[[-7.8,.2,-4.4],[-6.8,.1,-3.9],[-7.4,.0,-3.2]],'#222222',.05);
tube(bench,[[-7.4,0,-3.2],[-6.2,0,-3.5]],'#c9ced2',.06);tube(bench,[[-7.9,0,-3.1],[-7.4,0,-3.2]],'#1f5fae',.13);
for(const s of [-.14,.14])tube(bench,[[-5.6,0,4.6+s],[-4.6,.05,4.6+s],[-3.7,0,4.6]],'#c9ced2',.045);
for(const [s,c] of [[-.3,'#b92f27'],[.3,'#b92f27']]){tube(bench,[[-7.8,0,4.7+s],[-7,0,4.7]],c,.11);tube(bench,[[-7,0,4.7],[-6.4,0,4.7-s*.4]],'#9aa3a8',.07);}
[['#b92f27',5.1],['#1f5fae',5.6]].forEach(([c,z])=>{tube(bench,[[5.6,0,z],[6.8,0,z]],c,.14);tube(bench,[[6.8,0,z],[8,0,z]],'#c9ced2',.045);});
for(let i=0;i<6;i++){const x=7.8+(i%2)*1.2,z=-5+Math.floor(i/2)*1.1;box(bench,1.1,.45,1,mat('#2c3940',.2,.6),x,-.08,z);for(let k=0;k<4;k++)cyl(bench,.07,.3,steel,x-.3+k*.2,.2,z+(k%2)*.2,8);}
// ---------- компоненты: платы из фотографий ----------
const group=(x,z,y=0)=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);return g;};
const loader=new THREE.TextureLoader();
function photoBoard(g,url,w,h,cx,cy,s){const t=loader.load(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 for(let i=0;i<6;i++){const m=add(g,new THREE.PlaneGeometry(w*s,h*s),new THREE.MeshBasicMaterial({map:t,alphaTest:.5,color:i<5?'#555555':'#ffffff'}),(w/2-cx)*s,-.04+i*.028,(h/2-cy)*s);m.rotation.x=-Math.PI/2;}
 return (px,py)=>[g.position.x+(px-cx)*s,g.position.z+(py-cy)*s];}
const G={};
G.matrix=group(0,0);const MX=photoBoard(G.matrix,matrixUrl,720,720,359,358,1/85);
G.vtx=group(7,0);const VT=photoBoard(G.vtx,vtxUrl,750,750,373,375,1/62);
// камера: платка, держатель, объектив
G.camera=group(7,-5.2);box(G.camera,1.5,1.3,.16,mat('#2a1c10',.2,.6),0,.55,.3);box(G.camera,.9,.85,.45,black,0,.55,0);
const lens=cyl(G.camera,.46,.7,black,0,.55,-.5,40);lens.rotation.x=Math.PI/2;for(const z of [-.55,-.72]){const r=add(G.camera,new THREE.TorusGeometry(.46,.035,8,40),mat('#1c1f22',.6,.3),0,.55,z);}
add(G.camera,new THREE.SphereGeometry(.3,28,16),mat('#17324a',.9,.04),0,.55,-.84).scale.z=.35;label(G.camera,'HDZERO',0,1.24,.3,.34);
G.antenna=group(7,4.6);cyl(G.antenna,.14,.12,gold,0,.04,-.7);tube(G.antenna,[[0,.06,-.7],[0,.08,0],[.4,.08,.6],[1.6,.08,1]],'#0c0c0c',.05);tube(G.antenna,[[1.6,.08,1],[2.9,.08,1.3]],'#e8e8e8',.045);
G.battery=group(0,6.3);box(G.battery,2.6,.55,1,mat('#c7a11d',.2,.5),0,.18,0);label(G.battery,'1S LiPo · BT2.0',0,.47,0,.42,'#101010');
const MOT=[[3.8,4.4],[3.8,-4.4],[-3.8,4.4],[-3.8,-4.4]];
MOT.forEach(([x,z],i)=>{const g=G['m'+i]=group(x,z);cyl(g,.6,.45,black,0,.12,0);cyl(g,.5,.08,steel,0,.38,0);for(let k=0;k<6;k++)cyl(g,.09,.02,black,Math.cos(k*1.047)*.3,.43,Math.sin(k*1.047)*.3,12);cyl(g,.08,.35,silver,0,.55,0,12);label(g,'0802 · M'+(i+1),0,.02,Math.sign(z)*1,.42);});
G.frame=group(-8,-.5);for(const [x,z] of MOT){const sx=Math.sign(x)*1.7,sz=Math.sign(z)*1.7,r=add(G.frame,new THREE.TorusGeometry(1.45,.13,12,64),mat('#20262a',.2,.5),sx,0,sz);r.rotation.x=Math.PI/2;tube(G.frame,[[0,0,0],[sx,0,sz]],'#20262a',.14);}G.frame.scale.setScalar(.5);
G.props=group(-8,4.2);MOT.forEach(([x,z])=>{const g=new THREE.Group();g.position.set(Math.sign(x)*1.7,0,Math.sign(z)*1.7);G.props.add(g);cyl(g,.18,.14,black,0,0,0);for(let i=0;i<3;i++){const b=add(g,new THREE.SphereGeometry(.6,16,8),mat('#35c8d8',.1,.25,{transparent:true,opacity:.75}),Math.cos(i*2.094)*.65,0,-Math.sin(i*2.094)*.65);b.scale.set(1,.05,.3);b.rotation.y=i*2.094;}});G.props.scale.setScalar(.42);
// ---------- контакты ----------
const pins={},hit=[];
// [название, назначение, напряжение, сигнал, UART]
function pin(id,[x,z],info,tag){const m=add(root,new THREE.TorusGeometry(.11,.03,8,28),gold.clone(),x,.13,z);m.rotation.x=Math.PI/2;m.userData={id,info};pins[id]=m;hit.push(m);if(tag)label(root,info[0],x+tag[0],.2,z+tag[1],.34,'#ffffff').userData.pinLabel=true;}
const P5=['5V','Питание камеры и видеосистемы','5 В','питание','—'],GND=['G','Общий минус','0 В','земля','—'];
const motor=n=>['M'+n,'Разъём мотора '+n+' (3 провода)','фазы от регулятора','силовой трёхфазный','—'];
pin('mx.M1',MX(522,412),motor(1));pin('mx.M2',MX(522,304),motor(2));pin('mx.M3',MX(194,412),motor(3));pin('mx.M4',MX(194,305),motor(4));
pin('mx.BM',MX(301,468),['−','Минус аккумулятора','0 В','силовая земля','—']);pin('mx.BP',MX(301,498),['+','Плюс аккумулятора 1S','3,0–4,35 В','силовое питание','—']);
pin('mx.5V',MX(302,538),P5);pin('mx.G',MX(303,563),GND);
pin('mx.R1',MX(417,453),['R1','Приём, только RX / SBUS','логика 3,3 В','UART, вход','UART1']);
pin('mx.R4',MX(417,474),['R4','Приём данных от VTX','логика 3,3 В','UART, вход (MSP)','UART4']);
pin('mx.T4',MX(417,522),['T4','Передача данных в VTX (OSD)','логика 3,3 В','UART, выход (MSP)','UART4']);
[['V',404,['V','Вход питания VTX','5 В от Matrix','питание','—']],['G',421,GND],['T',438,['T','Передача VTX → контроллер','логика 3,3 В','UART TX','к R4']],['R',455,['R','Приём от контроллера','логика 3,3 В','UART RX','к T4']]].forEach(([n,y,i])=>pin('vt.'+n,VT(245,y),i,[-.45,0]));
const CAM=[['5V',['5V','Питание камеры','3,3–5 В','питание','—'],362,'#e53528'],['G',GND,345,'#111111'],['C',['CAM','Видеосигнал камеры','аналоговый','композитное видео','—'],331,'#e8c21c'],['O',['OSD','Управление меню камеры','логика','управление','—'],316,'#eeeeee']];
CAM.forEach(([n,i,px],k)=>{pin('vt.c'+n,VT(px,252),i);pin('cam.'+n,[7.66-k*.44,-4],i,[0,.4]);});
pin('vt.ANT',VT(376,493),['U.FL','Разъём антенны','радиосигнал 5,8 ГГц','ВЧ, коаксиал','—']);pin('ant.UFL',[7,3.5],['U.FL','Штекер антенны','радиосигнал 5,8 ГГц','ВЧ, коаксиал','—'],[.6,0]);
MOT.forEach(([x,z],i)=>pin('mot.M'+(i+1),[x-Math.sign(x)*1,z-Math.sign(z)*.3],motor(i+1)));
pin('bat.M',[-.5,5.3],['−','Минус аккумулятора','0 В','силовая земля','—'],[-.45,0]);pin('bat.P',[.5,5.3],['+','Плюс аккумулятора','3,0–4,35 В','силовое питание','—'],[.45,0]);
// ---------- задания ----------
const TASKS=[['Моторы → Matrix',[1,2,3,4].map(n=>['mot.M'+n,'mx.M'+n,['#161616','#161616','#161616']]),[0,0,19]],
 ['Matrix → VTX',[['mx.5V','vt.V',['#e53528']],['mx.G','vt.G',['#111111']],['mx.T4','vt.R',['#e8c21c']],['mx.R4','vt.T',['#eeeeee']]],[3.4,.4,11]],
 ['Камера → VTX',CAM.map(([n,i,px,c])=>['cam.'+n,'vt.c'+n,[c],true]),[6.8,-2.6,9]],
 ['Антенна',[['ant.UFL','vt.ANT',['#111111']]],[7,2.6,9]],['Аккумулятор',[['bat.P','mx.BP',['#e53528']],['bat.M','mx.BM',['#111111']]],[0,3,11]]];
const links=TASKS.flatMap(t=>t[1]),done=new Set(),wires=group(0,0);
let first=null,step=0,current=0;
const NAME={mx:'Matrix',vt:'VTX',cam:'камера',mot:'мотор',bat:'аккумулятор',ant:'антенна'};
const full=id=>NAME[id.split('.')[0]]+' «'+pins[id].userData.info[0]+'»';
const card=id=>{const [n,what,v,sig,u]=pins[id].userData.info;return `<p><b>${full(id)}</b><br>${what}<br>Напряжение: ${v}<br>Сигнал: ${sig}<br>UART: ${u}</p>`;};
const next=()=>links.find(l=>!done.has(l));
function paint(){hit.forEach(m=>{m.material.emissive.set('#000000');m.scale.setScalar(1);});const l=next();if(l)for(const [id,c] of [[l[0],'#12d0a8']]){pins[id].material.emissive.set(c);pins[id].scale.setScalar(1.6);}if(first){first.material.emissive.set('#e0308a');first.scale.setScalar(1.6);}}
function render(msg=''){
 paint();const l=next(),task=l&&TASKS.find(t=>t[1].includes(l));
 $('task').innerHTML=l?`<h2>${task[0]}</h2><p>Соедини <b>${full(l[0])}</b> (светится) с нужным контактом.</p>`:'<h2>Электрика готова</h2><p>Теперь устанавливай детали на раму.</p>';
 $('msg').innerHTML=msg;$('count').textContent=`Соединений: ${done.size} из ${links.length}`;$('build').disabled=!!l;
}
function look([x,z,d]){const k=Math.max(1,1.4/camera.aspect);controls.target.set(x,0,z);camera.position.set(x,d*k*.9,z+d*k*.43);controls.update();}
function connect(l){
 const a=pins[l[0]].position,b=pins[l[1]].position;
 if(l[3]){const k=links.filter(q=>q[3]).indexOf(l),path=new THREE.CatmullRomCurve3([[7,.4,-3.9],[6.4,.5,-3],[7.2,.5,-2.3]].map(p=>new THREE.Vector3(...p)));
  const pts=[[a.x,.15,a.z]];for(let i=0;i<=40;i++){const p=path.getPoint(i/40),g=i*.75+k*Math.PI/2;pts.push([p.x+Math.cos(g)*.11,p.y+Math.sin(g)*.11,p.z]);}pts.push([b.x,.15,b.z]);tube(wires,pts,l[2][0],.05);return;}
 l[2].forEach((c,i)=>{const o=(i-(l[2].length-1)/2)*.12;tube(wires,[[a.x+o,.15,a.z],[(a.x*3+b.x)/4+o,.6,(a.z*3+b.z)/4+o],[(a.x+b.x*3)/4+o,.6,(a.z+b.z*3)/4+o],[b.x+o,.15,b.z]],c,.045);});
}
function choose(m){
 const id=m.userData.id;
 if(!first){first=m;return render(card(id)+'<p>Нажми второй контакт.</p>');}
 const a=first.userData.id,b=id;first=null;if(a===b)return render();
 const l=links.find(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a));
 if(l){if(!done.has(l)){done.add(l);connect(l);}render(card(id)+'<p class="ok">Верно, провод подключён.</p>');const t=TASKS.findIndex(t=>t[1].includes(next()));if(t>=0&&t!==current){current=t;look(TASKS[t][2]);}return;}
 const s=a+' '+b;
 render(card(id)+`<p class="bad">Неверно. ${s.includes('bat.')?'Аккумулятор подключают только к площадкам + и − Matrix, плюс к плюсу.':/T4.*vt\.T|R4.*vt\.R|vt\.T.*T4|vt\.R.*R4/.test(s)?'TX соединяют с RX, а RX с TX.':/5V.*\.G|\.G .*5V|5V.*vt\.G/.test(s)?'Плюс на землю — короткое замыкание.':'Эти контакты не соединяются. Сверь назначение в карточке.'}</p>`);
}
TASKS.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.onclick=()=>{current=i;look(t[2]);};$('views').append(b);});
const all=document.createElement('button');all.textContent='Весь стол';all.onclick=()=>look([.5,.5,27]);$('views').append(all);
// ---------- сборка ----------
const BUILD=[['Раму в центр',()=>{G.frame.position.set(0,-.1,0);G.frame.scale.setScalar(1.6);look([0,0,17]);}],
 ['Четыре мотора',()=>MOT.forEach(([x,z],i)=>G['m'+i].position.set(Math.sign(x)*2.7,.1,Math.sign(z)*2.7))],
 ['Matrix FC',()=>{G.matrix.position.y=.45;G.matrix.scale.setScalar(.55);}],['VTX',()=>{G.vtx.position.set(0,.9,0);G.vtx.scale.setScalar(.45);}],['Камеру',()=>{G.camera.position.set(0,.7,-2);G.camera.scale.setScalar(.8);}],
 ['Антенну',()=>G.antenna.position.set(0,1.1,1.9)],['Пропеллеры',()=>{G.props.position.set(0,1,0);G.props.scale.setScalar(1.6);}],['Аккумулятор',()=>G.battery.position.set(0,-.3,0)]];
const buildText=()=>$('build').textContent=step<BUILD.length?'УСТАНОВИТЬ: '+BUILD[step][0].toUpperCase():'ДРОН СОБРАН';
$('build').onclick=()=>{if(step>=BUILD.length)return;wires.visible=false;hit.forEach(m=>m.visible=false);root.children.forEach(o=>{if(o.userData.pinLabel)o.visible=false;});BUILD[step++][1]();buildText();};
$('reset').onclick=()=>location.reload();
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let down;const cv=renderer.domElement;
cv.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
cv.addEventListener('pointerup',e=>{if(step||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const r=cv.getBoundingClientRect();
 ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,camera);
 const p=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-.15),new THREE.Vector3());if(!p)return;
 const [d,m]=hit.map(m=>[Math.hypot(m.position.x-p.x,m.position.z-p.z),m]).sort((a,b)=>a[0]-b[0])[0];if(d<.2)choose(m);});
function resize(){const el=$('whoop-world'),w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);controls.maxDistance=60;look(step?[0,0,17]:[.5,.5,27]);}
addEventListener('resize',resize);resize();buildText();render();
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
