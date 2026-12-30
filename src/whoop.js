import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './whoop.css';
import matrixUrl from './matrix.png';
import vtxUrl from './vtx.png';
import canopyUrl from './canopy.stl?url';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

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
function label(parent,str,x,y,z,size=.11,color='#dce7e5'){size*=1.4;const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle=color;g.font='bold 54px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(str,256,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const o=new THREE.Mesh(new THREE.PlaneGeometry(size*5,size*1.25),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide}));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.userData.isLabel=true;parent.add(o);return o;}
function hole(parent,x,z,r=.22){const tor=new THREE.Mesh(new THREE.TorusGeometry(r,.035,10,36),silver);tor.rotation.x=Math.PI/2;tor.position.set(x,.03,z);parent.add(tor);const cut=cyl(parent,r*.77,.09,mat('#0a1115',.1,.8),x,.015,z);return tor;}
function pad(parent,x,z,w=.13,d=.18){box(parent,w,.025,d,gold,x,.03,z);}
// ---------- стол ----------
const add=(p,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
function tube(p,pts,color,r=.05){return add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q))),40,r,8),mat(color,.1,.45),0,0,0);}
const steel=mat('#9aa3a8',.85,.3),red=mat('#b92f27',.15,.45),blue=mat('#1f5fae',.15,.45),wood=mat('#6b5138',.05,.7);
const bench=new THREE.Group();bench.scale.set(2.15,1,2);root.add(bench);
// канопа 75 мм из STL: в одном масштабе с платами, только отображение
const canopyGroup=new THREE.Group();canopyGroup.position.set(17,-.05,1.5);root.add(canopyGroup);
new STLLoader().load(canopyUrl,g=>{g.center();g.computeBoundingBox();
 const m=new THREE.Mesh(g,mat('#d9822b',.1,.45,{side:THREE.DoubleSide}));m.scale.setScalar(MM);m.rotation.set(-Math.PI/2,0,Math.PI);
 m.position.y=-g.boundingBox.min.z*MM;m.castShadow=m.receiveShadow=true;canopyGroup.add(m);},undefined,e=>console.error('Канопа не загрузилась',e));
box(bench,20,.5,12.5,wood,0,-.55,0);box(bench,13.5,.12,10.4,mat('#1f5c63',0,.85),.8,-.24,0);
box(bench,1.8,.8,1.4,blue,-8.6,.1,-4.6);cyl(bench,.18,.08,black,-8.2,.55,-4.6);tube(bench,[[-7.8,.2,-4.4],[-6.8,.1,-3.9],[-7.4,.0,-3.2]],'#222222',.05);
tube(bench,[[-7.4,0,-3.2],[-6.2,0,-3.5]],'#c9ced2',.06);tube(bench,[[-7.9,0,-3.1],[-7.4,0,-3.2]],'#1f5fae',.13);
// Removed unused loose cables/connectors from the workbench.
// Removed unused loose cables/connectors from the workbench.
// Removed unused loose cables/connectors from the workbench.
for(let i=0;i<6;i++){const x=7.8+(i%2)*1.2,z=-5+Math.floor(i/2)*1.1;box(bench,1.1,.45,1,mat('#2c3940',.2,.6),x,-.08,z);for(let k=0;k<4;k++)cyl(bench,.07,.3,steel,x-.3+k*.2,.2,z+(k%2)*.2,8);}
// ---------- компоненты: платы из фотографий ----------
const group=(x,z,y=0)=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);return g;};
const loader=new THREE.TextureLoader();
function photoBoard(g,url,w,h,cx,cy,s){const t=loader.load(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 for(let i=0;i<6;i++){const m=add(g,new THREE.PlaneGeometry(w*s,h*s),new THREE.MeshBasicMaterial({map:t,alphaTest:.5,color:i<5?'#555555':'#ffffff'}),(w/2-cx)*s,-.04+i*.028,(h/2-cy)*s);m.rotation.x=-Math.PI/2;}
 return (px,py)=>[g.position.x+(px-cx)*s,g.position.z+(py-cy)*s];}
const G={canopy:canopyGroup};
G.matrix=group(-3,0);const MX=photoBoard(G.matrix,matrixUrl,720,720,359,358,1/85);
G.vtx=group(10,.5);const VT=photoBoard(G.vtx,vtxUrl,750,750,373,375,1/62);
// камера: платка, держатель, объектив
G.camera=group(10,-4.7);box(G.camera,1.5,1.3,.16,mat('#2a1c10',.2,.6),0,.55,.3);box(G.camera,.9,.85,.45,black,0,.55,0);
const lens=cyl(G.camera,.46,.7,black,0,.55,-.5,40);lens.rotation.x=Math.PI/2;for(const z of [-.55,-.72]){const r=add(G.camera,new THREE.TorusGeometry(.46,.035,8,40),mat('#1c1f22',.6,.3),0,.55,z);}
add(G.camera,new THREE.SphereGeometry(.3,28,16),mat('#17324a',.9,.04),0,.55,-.84).scale.z=.35;label(G.camera,'HDZERO',0,1.24,.3,.34);
G.antenna=group(10,5.2);cyl(G.antenna,.14,.12,gold,0,.04,-.7);tube(G.antenna,[[0,.06,-.7],[0,.08,0],[.4,.08,.6],[1.6,.08,1]],'#0c0c0c',.05);tube(G.antenna,[[1.6,.08,1],[2.9,.08,1.3]],'#e8e8e8',.045);
G.battery=group(10,8.4);box(G.battery,2.6,.55,1,mat('#c7a11d',.2,.5),0,.18,0);label(G.battery,'1S LiPo · BT2.0',0,.47,0,.42,'#101010');
// рама по чертежу, в одном масштабе с платами: 1 мм = 0,157
const MM=.157,CX=-3,OFF=28.5*MM,DUCT=26.75*MM;
const MOT=[[OFF,OFF],[OFF,-OFF],[-OFF,OFF],[-OFF,-OFF]];
const plastic=mat('#4a453e',.2,.25,{transparent:true,opacity:.82}),redm=mat('#b3202a',.7,.35),copper=mat('#c4712f',.85,.35);
G.frame=group(CX,0);
for(const [x,z] of MOT){
 add(G.frame,new THREE.CylinderGeometry(DUCT,DUCT,.8,72,1,true),mat('#4a453e',.2,.25,{transparent:true,opacity:.6,side:THREE.DoubleSide}),x,.12,z);
 for(const y of [-.28,.52]){const r=add(G.frame,new THREE.TorusGeometry(DUCT,.07,8,72),plastic,x,y,z);r.rotation.x=Math.PI/2;}
 for(let k=0;k<3;k++){const a=k*2.094+Math.atan2(-z,-x)+Math.PI;tube(G.frame,[[x,-.25,z],[x+Math.cos(a)*DUCT,-.25,z+Math.sin(a)*DUCT]],'#2e2b27',.1);}
 cyl(G.frame,.95,.14,plastic,x,-.24,z);
}
for(const [x,z] of [[1,0],[0,1],[-1,0],[0,-1]]){const p=18*MM,q=33*MM;cyl(G.frame,.24,.3,plastic,x*p,-.18,z*p);cyl(G.frame,.2,.7,plastic,x*q,0,z*q);tube(G.frame,[[x*p,-.25,z*p],[x*q,-.25,z*q]],'#2e2b27',.14);}
for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]].map((v,i,l)=>[v,l[(i+1)%4]]))tube(G.frame,[[a[0]*18*MM,-.25,a[1]*18*MM],[b[0]*18*MM,-.25,b[1]*18*MM]],'#2e2b27',.14);
// моторы на раме, у каждого свой провод с белым разъёмом
// Motors are intentionally left unwired. The learner must connect each FC output
// to the white motor contact pad using the interactive wiring task.
const plug=[];
MOT.forEach(([x,z],i)=>{
 const g=G['m'+i]=group(CX+x,z);
 cyl(g,.8,.12,redm,0,-.1,0);cyl(g,.55,.35,copper,0,.12,0);
 for(let k=0;k<8;k++)box(g,.22,.4,.1,black,Math.cos(k*.785)*.6,.13,Math.sin(k*.785)*.6).rotation.y=-k*.785+1.57;
 cyl(g,.76,.3,black,0,.45,0);cyl(g,.78,.07,redm,0,.62,0);cyl(g,.09,.6,silver,0,.9,0,12);
 label(g,'M'+(i+1),0,.03,Math.sign(z)*1.45,.7);
 const px=CX+x*.88,pz=z*.88;plug[i]=[px,pz];
 // White contact pad only: no pre-connected motor or FC wires.
 box(root,.5,.18,.34,white,px,0,pz);
});
// пропеллеры по размеру колец: диаметр около 46 мм при кольце 53,5 мм
const PR=3.6,MOTOR_DIR=['CW','CCW','CCW','CW'];
function bladeGeo(){const v=[],ix=[],n=18;for(let i=0;i<=n;i++){const t=i/n,r=.3+(PR-.3)*t,c=(.55+.85*Math.sin(Math.PI*Math.min(1,t*.85+.1)))*(Math.sqrt(1-t**6)*.9+.1),p=.42-.28*t,s=-.25*Math.sin(Math.PI*t);
 v.push(r,Math.sin(p)*c/2,s-Math.cos(p)*c/2,r,-Math.sin(p)*c/2,s+Math.cos(p)*c/2);if(i<n){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g;}
const blade=bladeGeo(),HOME=[[-15.5,-5.5],[-15.5,-1.2],[-15.5,3.1],[-15.5,7.4]];
const props=['CW','CCW','CW','CCW'].map((dir,i)=>{const g=group(...HOME[i]),r=new THREE.Group();g.add(r);r.scale.z=dir==='CW'?1:-1;
 const m=mat(dir==='CW'?'#35c8d8':'#f08a24',.1,.2,{transparent:true,opacity:.72,side:THREE.DoubleSide});
 for(let k=0;k<3;k++)add(r,blade,m,0,0,0).rotation.y=k*2.094;cyl(g,.36,.32,black,0,0,0);cyl(g,.13,.36,silver,0,.02,0,12);
 label(g,dir,0,.35,1.1,.8);g.scale.setScalar(.55);return {g,dir,home:HOME[i],motor:-1};});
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
CAM.forEach(([n,i,px],k)=>{pin('vt.c'+n,VT(px,252),i);pin('cam.'+n,[10.66-k*.44,-3.3],i,[0,.4]);});
pin('vt.ANT',VT(376,493),['U.FL','Разъём антенны','радиосигнал 5,8 ГГц','ВЧ, коаксиал','—']);pin('ant.UFL',[10,4.1],['U.FL','Штекер антенны','радиосигнал 5,8 ГГц','ВЧ, коаксиал','—'],[.6,0]);
plug.forEach((p,i)=>pin('mot.M'+(i+1),p,motor(i+1)));
pin('bat.M',[9.5,7.3],['−','Минус аккумулятора','0 В','силовая земля','—'],[-.45,0]);pin('bat.P',[10.5,7.3],['+','Плюс аккумулятора','3,0–4,35 В','силовое питание','—'],[.45,0]);
// ---------- задания ----------
const TASKS=[['Моторы → Matrix',[1,2,3,4].map(n=>['mot.M'+n,'mx.M'+n,['#161616','#161616','#161616']]),[-3,0,24]],
 ['Matrix → VTX',[['mx.5V','vt.V',['#e53528']],['mx.G','vt.G',['#111111']],['mx.T4','vt.R',['#e8c21c']],['mx.R4','vt.T',['#eeeeee']]],[3.5,.5,22]],
 ['Камера → VTX',CAM.map(([n,i,px,c])=>['cam.'+n,'vt.c'+n,[c]]),[10,-2.5,11]],
 ['Антенна',[['ant.UFL','vt.ANT',['#111111']]],[10,3,11]],['Аккумулятор',[['bat.P','mx.BP',['#e53528']],['bat.M','mx.BM',['#111111']]],[3,4,24]]];
const links=TASKS.flatMap(t=>t[1]),done=new Set(),wires=group(0,0);
let first=null,step=0,current=0;
const NAME={mx:'Matrix',vt:'VTX',cam:'камера',mot:'мотор',bat:'аккумулятор',ant:'антенна'};
const full=id=>NAME[id.split('.')[0]]+' «'+pins[id].userData.info[0]+'»';
const card=id=>{const [n,what,v,sig,u]=pins[id].userData.info;return `<p><b>${full(id)}</b><br>${what}<br>Напряжение: ${v}<br>Сигнал: ${sig}<br>UART: ${u}</p>`;};
const next=()=>links.find(l=>!done.has(l));
function paint(){hit.forEach(m=>{m.material.emissive.set('#000000');m.scale.setScalar(1);});const l=next();if(l)for(const [id,c] of [[l[0],'#12d0a8']]){pins[id].material.emissive.set(c);pins[id].scale.setScalar(1.6);}if(first){first.material.emissive.set('#e0308a');first.scale.setScalar(1.6);}}
function render(msg=''){
 paint();const l=next(),task=l&&TASKS.find(t=>t[1].includes(l));
 $('task').innerHTML=l?`<h2>${task[0]}</h2><p>Соедини <b>${full(l[0])}</b> (светится) с нужным контактом.</p>`:'<h2>Электрика готова</h2><p>Открой вкладку «Сборка».</p>';
 $('msg').innerHTML=msg;$('count').textContent=`Соединений: ${done.size} из ${links.length}`;
}
function look([x,z,d]){const k=Math.max(1,1.4/camera.aspect);controls.target.set(x,0,z);camera.position.set(x,d*k*.9,z+d*k*.43);controls.update();}
function connect(l){
 const a=pins[l[0]].position,b=pins[l[1]].position;
 l[2].forEach((c,i)=>{const o=(i-(l[2].length-1)/2)*.12;tube(wires,[[a.x+o,.15,a.z],[(a.x*3+b.x)/4+o,l[0].startsWith('cam')?.4:1.5,(a.z*3+b.z)/4+o],[(a.x+b.x*3)/4+o,l[0].startsWith('cam')?.4:1.5,(a.z+b.z*3)/4+o],[b.x+o,.15,b.z]],c,.045);});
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
const all=document.createElement('button');all.textContent='Весь стол';all.onclick=()=>look([1,0,44]);$('views').append(all);
// ---------- сборка ----------
// ---------- два режима: «провода» и «сборка» ----------
let mode='wire',drag=null,down;
const say=(t,c='')=>$('msg').innerHTML=`<p class="${c}">${t}</p>`;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function part(key,name,g,at,need=[],o={}){return {key,name,g,at,need,on:false,free:null,home:g.position.clone(),hs:g.scale.x,rx:o.rx||0,ry:o.ry||0,dir:o.dir,motor:-1};}
const PARTS=[part('vtx','VTX',G.vtx,V(CX,.75,0),[],{ry:Math.PI/4}),part('cam','камера',G.camera,V(CX,.9,-1.7),['vtx'],{rx:.45}),
 part('canopy','канопа',G.canopy,V(CX,.15,-9.15*MM),['vtx','cam']),part('ant','антенна',G.antenna,V(CX,1.1,3.6),['vtx']),part('bat','аккумулятор',G.battery,V(CX,-.55,4.2)),
 ...props.map((p,i)=>part('prop'+i,'пропеллер '+p.dir,p.g,null,[],{dir:p.dir}))];
function put(p){const on=mode==='build'&&p.on,free=mode==='build'&&p.free;
 p.g.position.copy(on?p.at:free||p.home);p.g.scale.setScalar(on?1:p.hs);p.g.rotation.x=on?p.rx:0;p.g.rotation.y=on?p.ry:0;}
const have=k=>PARTS.find(p=>p.key===k).on;
function panel(){
 const n=PARTS.filter(p=>p.on).length;
 $('task').innerHTML='<h2>Собери вуп</h2><p>Перетаскивай детали на раму: <b>VTX → камера → канопа</b>, затем антенна, аккумулятор и пропеллеры. M1 и M4 — CW, M2 и M3 — CCW.</p>';
 $('count').textContent=n===PARTS.length?'Вуп собран!':`Установлено деталей: ${n} из ${PARTS.length}`;
}
function setMode(m){
 mode=m;first=null;drag=null;controls.enabled=true;const b=m==='build';
 PARTS.forEach(put);wires.visible=!b;hit.forEach(h=>h.visible=!b);
 root.traverse(o=>{if(o.userData.pinLabel||(o.userData.isLabel&&[G.vtx,G.camera].includes(o.parent)))o.visible=!b;});
 $('views').style.display=b?'none':'';$('build').style.display=$('front').style.display=b?'':'none';
 wireBtn.classList.toggle('on',!b);buildBtn.classList.toggle('on',b);
 if(b){panel();say('');look([1,1,33]);}else{render();look([-1,0,40]);}
}
const modes=document.createElement('div');modes.id='modes';
const wireBtn=document.createElement('button'),buildBtn=document.createElement('button');
wireBtn.textContent='Провода';buildBtn.textContent='Сборка';wireBtn.onclick=()=>setMode('wire');buildBtn.onclick=()=>setMode('build');
modes.append(wireBtn,buildBtn);$('task').before(modes);
const front=document.createElement('button');front.id='front';front.textContent='ПОСМОТРЕТЬ НА КАМЕРУ СПЕРЕДИ';
front.onclick=()=>{controls.target.set(CX,1.5,-1);camera.position.set(CX,6,-17);controls.update();};$('build').before(front);
$('build').textContent='РАЗОБРАТЬ';$('build').disabled=false;
$('build').onclick=()=>{PARTS.forEach(p=>{p.on=false;p.free=null;p.motor=-1;put(p);});panel();say('');};
$('reset').onclick=()=>location.reload();
function install(p){
 if(p.dir){
  const m=MOT.findIndex(([x,z])=>Math.hypot(CX+x-p.g.position.x,z-p.g.position.z)<3);if(m<0)return false;
  if(PARTS.some(q=>q.motor===m)){say('На этом моторе уже есть пропеллер.','bad');p.free=null;return true;}
  if(p.dir!==MOTOR_DIR[m]){say(`M${m+1} вращается ${MOTOR_DIR[m]}, а это пропеллер ${p.dir}.`,'bad');p.free=null;return true;}
  p.motor=m;p.at=V(CX+MOT[m][0],1.05,MOT[m][1]);
 }else{
  if(Math.hypot(p.at.x-p.g.position.x,p.at.z-p.g.position.z)>3.5)return false;
  const miss=p.need.filter(k=>!have(k)).map(k=>PARTS.find(q=>q.key===k).name);
  if(miss.length){say('Сначала установи: '+miss.join(', ')+'.','bad');p.free=null;return true;}
 }
 p.on=true;p.free=null;say(`Установлено: ${p.name}.`,'ok');return true;
}
const blockers=p=>PARTS.filter(q=>q.on&&q.need.includes(p.key)).map(q=>q.name);
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2(),cv=renderer.domElement;
function aim(e){const r=cv.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ptr,camera);}
const point=(e,y)=>{aim(e);return ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),-y),new THREE.Vector3());};
// capture: берём деталь раньше, чем камера начнёт вращаться
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];if(mode!=='build')return;aim(e);
 let o=ray.intersectObjects(PARTS.map(p=>p.g),true)[0]?.object,p;while(o&&!(p=PARTS.find(q=>q.g===o)))o=o.parent;
 if(!p)return;controls.enabled=false;cv.setPointerCapture(e.pointerId);
 const at=point(e,p.g.position.y);drag={p,moved:false,y:p.g.position.y,dx:p.g.position.x-at.x,dz:p.g.position.z-at.z};},{capture:true});
cv.addEventListener('pointermove',e=>{if(!drag||(!drag.moved&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8))return;
 const p=drag.p;if(!drag.moved){const b=blockers(p);if(b.length){say('Сначала сними: '+b.join(', ')+'.','bad');drag=null;return;}
  drag.moved=true;p.on=false;p.motor=-1;p.g.scale.setScalar(1);p.g.rotation.x=0;p.g.rotation.y=0;}
 const at=point(e,drag.y);if(at)p.g.position.set(at.x+drag.dx,Math.max(drag.y,1.5),at.z+drag.dz);});
const drop=()=>{const d=drag;drag=null;controls.enabled=true;return d;};
cv.addEventListener('pointercancel',()=>{const d=drop();if(d)put(d.p);});
cv.addEventListener('pointerup',e=>{const d=drop();
 if(mode==='build'){if(!d)return;const p=d.p;
  if(d.moved){if(!install(p))p.free=V(p.g.position.x,p.home.y,p.g.position.z);put(p);}
  else if(p.on){const b=blockers(p);if(b.length)return say('Сначала сними: '+b.join(', ')+'.','bad');p.on=false;p.motor=-1;put(p);say(`Снято: ${p.name}.`);}
  else say(`Это ${p.name}. Перетащи на раму.`);
  return panel();}
 if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;
 const at=point(e,.15);if(!at)return;const [dist,m]=hit.map(m=>[Math.hypot(m.position.x-at.x,m.position.z-at.z),m]).sort((a,b)=>a[0]-b[0])[0];if(dist<.2)choose(m);});
function resize(){const el=$('whoop-world'),w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);controls.maxDistance=60;look(mode==='build'?[1,1,33]:[-1,0,40]);}
addEventListener('resize',resize);resize();setMode('wire');

renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
