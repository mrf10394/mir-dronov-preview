import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// Масштаб: 1 единица ≈ 61 мм, перед дрона смотрит в +Z
export const motorPos=[[-1.28,-1.28],[1.28,-1.28],[-1.28,1.28],[1.28,1.28]];
const std=(color,metalness=.2,roughness=.5,o={})=>new THREE.MeshStandardMaterial({color,metalness,roughness,...o});
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const weave=canvasTex(64,64,x=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=((i+j)%4<2)?'#34363a':'#141517';x.fillRect(i*8,j*8,8,8);}});
weave.wrapS=weave.wrapT=THREE.RepeatWrapping;weave.repeat.set(4,4);
const carbon=std('#ffffff',.35,.38,{map:weave}),black=std('#111214',.2,.55),alu=std('#9da1a6',.9,.28),anod=std('#4a4e55',.85,.3),
 copper=std('#c4712f',.85,.32),gold=std('#d6a63f',.9,.3),pcb=std('#10221c',.2,.5),red=std('#b9231d',.1,.4),yellow=std('#e3b312',.1,.45),
 glass=std('#10182a',.9,.05),smoke=new THREE.MeshPhysicalMaterial({color:'#59616b',metalness:.1,roughness:.12,clearcoat:1,transparent:true,opacity:.78,side:THREE.DoubleSide});
function add(g,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;}
const box=(g,w,h,d,mat,x,y,z,r=.012)=>add(g,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),mat,x,y,z);
const cyl=(g,r,h,mat,x,y,z,n=24)=>add(g,new THREE.CylinderGeometry(r,r,h,n),mat,x,y,z);
const tube=(g,pts,r,mat)=>add(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),20,r,7),mat);
function plate(g,pts,t,mat,y){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));
 const geo=new THREE.ExtrudeGeometry(s,{depth:t,bevelThickness:.008,bevelSize:.008,bevelSegments:1});geo.rotateX(-Math.PI/2);return add(g,geo,mat,0,y,0);}
const oct=(w,d,c=.14)=>[[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]];

export function makeFrame(){
 const g=new THREE.Group();
 for(const [x,z] of motorPos){
  const arm=plate(g,[[0,-.17],[1.55,-.085],[1.68,-.2],[1.9,-.19],[2,0],[1.9,.19],[1.68,.2],[1.55,.085],[0,.17]],.07,carbon,1.63);
  arm.rotation.y=Math.atan2(-z,x);
 }
 plate(g,oct(.42,.72),.045,carbon,1.705);plate(g,oct(.34,.74),.045,carbon,2.18);
 for(const x of [-.3,.3])for(const z of [-.55,.05,.6]){cyl(g,.032,.43,anod,x,1.965,z,10);cyl(g,.045,.025,alu,x,2.24,z,6);}
 for(const x of [-.25,.25])plate(g,oct(.025,.17,.01),.34,carbon,1.75).position.set(x,1.75,.72);
 box(g,.42,.3,.24,black,0,1.95,.76,.05);
 const lens=cyl(g,.125,.16,black,0,1.95,.94);lens.rotation.x=Math.PI/2;
 const eye=add(g,new THREE.SphereGeometry(.088,24,12),glass,0,1.95,1.01);eye.scale.z=.45;
 for(const s of [-1,1]){
  tube(g,[[s*.14,2.1,-.7],[s*.2,2.3,-.95],[s*.34,2.72,-1.2]],.028,black);
  const cap=cyl(g,.11,.22,black,s*.37,2.8,-1.245);cap.rotation.set(-.5,0,-s*.34);
 }
 return g;
}
export function makeMotor(i){
 const g=new THREE.Group(),[x,z]=motorPos[i];g.position.set(x,1.71,z);
 cyl(g,.21,.045,anod,0,.022,0,36);cyl(g,.09,.2,black,0,.13,0);
 for(let k=0;k<12;k++){const a=k*Math.PI/6,c=cyl(g,.04,.13,copper,Math.cos(a)*.145,.125,Math.sin(a)*.145,10);c.scale.set(1,1,1);}
 for(let k=0;k<6;k++)add(g,new THREE.CylinderGeometry(.228,.228,.15,8,1,true,k*Math.PI/3,.62),std('#73777d',.9,.25,{side:THREE.DoubleSide}),0,.135,0);
 for(const y of [.06,.215]){const rim=add(g,new THREE.TorusGeometry(.218,.016,8,40),alu,0,y,0);rim.rotation.x=Math.PI/2;}
 for(let k=0;k<6;k++){const a=k*Math.PI/3;box(g,.19,.025,.045,anod,Math.cos(a)*.12,.225,-Math.sin(a)*.12).rotation.y=a;}
 cyl(g,.075,.05,anod,0,.24,0);cyl(g,.035,.22,alu,0,.36,0,12);
 for(const o of [-.04,0,.04]){const l=Math.hypot(x,z),ux=-x/l,uz=-z/l,p=(d,y)=>[ux*d-uz*o,y,uz*d+ux*o];tube(g,[p(.18,.04),p(.5,.012),p(1,.015),p(1.45,.04)],.014,black);}
 return g;
}
function bladeGeo(){
 const v=[],idx=[],n=16;
 for(let i=0;i<=n;i++){const t=i/n,r=.1+.94*t,c=(.12+.17*Math.sin(Math.PI*Math.min(1,t*.9+.08)))*(Math.sqrt(1-t**6)*.92+.08),p=.55-.4*t,s=-.07*Math.sin(Math.PI*t);
  v.push(r,Math.sin(p)*c/2,s-Math.cos(p)*c/2, r,-Math.sin(p)*c/2,s+Math.cos(p)*c/2);
  if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();return geo;
}
export function makeProp(i){
 const g=new THREE.Group(),[x,z]=motorPos[i];g.position.set(x,2.08,z);
 const rotor=new THREE.Group();g.add(rotor);rotor.scale.z=(i===0||i===3)?1:-1;
 const geo=bladeGeo();for(let b=0;b<3;b++)add(rotor,geo,smoke).rotation.y=b*Math.PI*2/3+i*.7;
 cyl(g,.11,.09,black,0,0,0);cyl(g,.06,.07,alu,0,.075,0,6);
 return g;
}
function board(y,usb){
 const g=new THREE.Group();g.position.set(0,y,0);
 plate(g,oct(.27,.27,.08),.022,pcb,-.011);
 box(g,.17,.04,.17,black,0,.032,0);
 for(let k=0;k<7;k++){const u=-.18+k*.06;box(g,.035,.014,.04,gold,u,.018,.235);box(g,.035,.014,.04,gold,u,.018,-.235);box(g,.045,.028,.035,black,u,.025,(k%2?.13:-.13));}
 if(usb)box(g,.1,.055,.14,alu,.25,.038,0);
 for(const x of [-.23,.23])for(const z of [-.23,.23])cyl(g,.028,.07,gold,x,0,z,10);
 return g;
}
export const makeEsc=()=>{const g=board(1.82,false);cyl(g,.07,.2,black,0,.03,-.37).rotation.z=Math.PI/2;return g;};
export const makeFC=()=>{const g=board(1.98,true);[red,black,yellow].forEach((m,i)=>tube(g,[[-.24,.02,-.08+i*.07],[-.37,-.02,-.08+i*.07],[-.27,-.14,-.05+i*.07]],.012,m));return g;};
export function makeReceiver(){
 const g=new THREE.Group();g.position.set(0,1.82,-.55);box(g,.24,.05,.17,pcb,0,0,0);box(g,.1,.035,.09,alu,0,.04,0);
 tube(g,[[0,0,-.08],[.04,-.06,-.45],[.1,-.3,-.75]],.016,black);cyl(g,.03,.14,black,.1,-.33,-.75,10).rotation.z=Math.PI/2;return g;
}
export function makeBattery(){
 const g=new THREE.Group();g.position.set(0,2.55,-.02);
 box(g,.6,.56,1.2,std('#17181a',.35,.35),0,0,0,.09);
 const label=canvasTex(256,512,c=>{c.fillStyle='#e8e8e8';c.fillRect(0,0,256,512);c.fillStyle='#111';c.textAlign='center';c.font='bold 70px sans-serif';c.fillText('6S',128,150);c.font='bold 46px sans-serif';c.fillText('1300 mAh',128,260);c.fillText('22,2 V',128,330);});
 add(g,new THREE.PlaneGeometry(.46,.92),std('#ffffff',0,.6,{map:label}),0,.282,0).rotation.x=-Math.PI/2;
 box(g,.63,.59,.17,black,0,0,.05,.09);
 for(const [x,m] of [[-.08,black],[.08,red]])tube(g,[[x,.06,-.6],[x,.1,-.82],[x+.34,-.1,-.8],[x+.34,-.34,-.58]],.035,m);
 box(g,.2,.11,.18,yellow,.34,-.36,-.53);return g;
}
