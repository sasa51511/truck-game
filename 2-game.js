(function(){
const $=id=>document.getElementById(id);
const k={l:false,r:false,gas:false,brake:false};
document.querySelectorAll('.b').forEach(b=>{const n=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();k[n]=true});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>k[n]=false));
 b.addEventListener('contextmenu',e=>e.preventDefault());});
window.addEventListener('keydown',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',' ':'brake'}[e.key];if(m){k[m]=true;e.preventDefault()}});
window.addEventListener('keyup',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',' ':'brake'}[e.key];if(m)k[m]=false});

/* ---------- save / state ---------- */
let S={money:500,fuel:100,jobs:0,total:0};
try{const o=JSON.parse(localStorage.getItem('truck2')||localStorage.getItem('truck1')||'{}');Object.assign(S,o)}catch(e){}
const save=()=>{try{localStorage.setItem('truck2',JSON.stringify(S))}catch(e){}};
const CITIES=['القاهرة','الإسكندرية','أسيوط','سوهاج','الأقصر','أسوان','المنصورة','بورسعيد','الغردقة','طنطا','المنيا','قنا'];
const CARGO=['خضار 🥬','أسمنت 🧱','طوب','أثاث 🛋','فاكهة 🍊','حديد','بنزين ⛽','دقيق 🌾','سيراميك','أجهزة كهربا 📺'];
const TCOL=['#c0392b','#1f6fb5','#e8a600','#2e8b57','#6c3fb5','#e8e8e8'];
const R=(a,b)=>Math.floor(a+Math.random()*(b-a));
const PERM=0.005,FUELCOST=2;
let job=null,started=false,Z0=0,tleft=0,paused=true,noFuel=false;

let Z=0,X=0,V=0,steer=0,yaw=0,shake=0,cool=0,view=0,last=performance.now(),acc=0,fpsT=0,fpsN=0,lowq=false,nmir=true;
/* ---------- three setup ---------- */
const cv=$('c');
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
let PR=Math.min(window.devicePixelRatio||1,1.5);
ren.setPixelRatio(PR);
ren.outputColorSpace=THREE.SRGBColorSpace;
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
ren.autoClear=false;
const scene=new THREE.Scene();
const FOG=0xd6e6f2;
scene.fog=new THREE.FogExp2(FOG,0.0034);
const cam=new THREE.PerspectiveCamera(62,16/9,0.3,1200);
const mirL=new THREE.PerspectiveCamera(50,16/7,0.5,140),mirR=new THREE.PerspectiveCamera(50,16/7,0.5,140);
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
function noise(g,w,h,base,amt,n){g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=Math.random()*amt;g.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+','+(v/255)+')';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}}

/* lights */
scene.add(new THREE.HemisphereLight(0xbfdcff,0xc8a56a,1.0));
const sun=new THREE.DirectionalLight(0xfff0d0,2.6);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
const sc=sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=22;sc.bottom=-22;sc.near=1;sc.far=160;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.04;
scene.add(sun);scene.add(sun.target);
const SUNDIR=new THREE.Vector3(-0.45,0.62,0.5).normalize();

/* sky */
const skyTex=tex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f6fc4');gr.addColorStop(0.45,'#6fa8e0');gr.addColorStop(0.5,'#a9cdee');gr.addColorStop(0.55,'#d6e6f2');gr.addColorStop(1,'#d6e6f2');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const sky=new THREE.Mesh(new THREE.SphereGeometry(1000,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;scene.add(sky);
const sunTex=tex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,240,1)');r.addColorStop(0.18,'rgba(255,245,200,0.95)');r.addColorStop(0.3,'rgba(255,230,160,0.35)');r.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const sunS=new THREE.Sprite(new THREE.SpriteMaterial({map:sunTex,fog:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sunS.scale.set(220,220,1);scene.add(sunS);
const cloudTex=tex(256,128,(g,w,h)=>{for(let i=0;i<26;i++){const x=40+Math.random()*176,y=44+Math.random()*40,r=18+Math.random()*30;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,0.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}});
const clouds=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,fog:false,transparent:true,depthWrite:false,opacity:.9}));s.scale.set(260+Math.random()*200,110+Math.random()*60,1);s.userData={a:Math.random()*6.28,r:500+Math.random()*250,h:110+Math.random()*120};scene.add(s);clouds.push(s)}

/* ---------- world chunks ---------- */
const L=90,NCH=9,RW=11;
const roadTex=tex(512,1024,(g,w,h)=>{noise(g,w,h,'#3c3d40',60,9000);
 g.fillStyle='#e9e9e4';g.fillRect(14,0,8,h);g.fillRect(w-22,0,8,h);
 const lx=[w/3,2*w/3];for(const x of lx){for(let i=0;i<5;i++){g.fillRect(x-4,i*(h/5)+30,8,h/5*0.33)}}
 g.fillStyle='rgba(20,20,20,0.12)';for(const x of [w*0.3,w*0.5,w*0.7])g.fillRect(x-22,0,10,h)},true);
const sandTex=tex(256,256,(g,w,h)=>{noise(g,w,h,'#c9ad78',50,5000)},true);sandTex.repeat.set(12,12);
const fieldTex=tex(256,256,(g,w,h)=>{noise(g,w,h,'#4f8a3b',40,4000);g.strokeStyle='rgba(30,70,20,0.35)';for(let i=0;i<16;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16,h);g.stroke()}},true);fieldTex.repeat.set(10,10);
const roadMat=new THREE.MeshStandardMaterial({map:roadTex,roughness:.92});
const sandMat=new THREE.MeshStandardMaterial({map:sandTex,roughness:1});
const fieldMat=new THREE.MeshStandardMaterial({map:fieldTex,roughness:1});
const shMat=new THREE.MeshStandardMaterial({color:0x8a8a84,roughness:1});
const gGround=new THREE.PlaneGeometry(500,L);gGround.rotateX(-Math.PI/2);
const gRoad=new THREE.PlaneGeometry(RW,L);gRoad.rotateX(-Math.PI/2);
const gSh=new THREE.PlaneGeometry(1.4,L);gSh.rotateX(-Math.PI/2);
const mTrunk=new THREE.MeshStandardMaterial({color:0x7a5a38,roughness:1});
const mLeaf=new THREE.MeshStandardMaterial({color:0x2f7d32,roughness:.9,side:THREE.DoubleSide});
const gTrunk=new THREE.CylinderGeometry(.18,.3,7,7);gTrunk.translate(0,3.5,0);
const gCrown=new THREE.ConeGeometry(3,1.3,7);
const mPole=new THREE.MeshStandardMaterial({color:0x666a70,metalness:.6,roughness:.5});
const mLampE=new THREE.MeshStandardMaterial({color:0xfff2c0,emissive:0xfff2c0,emissiveIntensity:.8});
const gPole=new THREE.CylinderGeometry(.1,.14,9,6);gPole.translate(0,4.5,0);
const gArm=new THREE.BoxGeometry(3,.12,.12);
const gLamp=new THREE.BoxGeometry(.9,.15,.4);
const gBld=new THREE.BoxGeometry(1,1,1);
const bldTexs=[0,1,2].map(i=>tex(128,256,(g,w,h)=>{g.fillStyle=['#d8cdb4','#c9b99a','#e3dcc8'][i];g.fillRect(0,0,w,h);for(let y=10;y<h-10;y+=26)for(let x=10;x<w-10;x+=24){g.fillStyle=Math.random()<.2?'#f3d36a':'#2c3d52';g.fillRect(x,y,12,15)}}));
const bldMats=bldTexs.map(t=>new THREE.MeshStandardMaterial({map:t,roughness:.95}));
const mHill=new THREE.MeshStandardMaterial({color:0xcaa86c,roughness:1,flatShading:true});
const gHill=new THREE.IcosahedronGeometry(1,1);
function rnd(n){let s=n*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}
const chunks=[];
for(let i=0;i<NCH;i++){
 const g=new THREE.Group();
 const gr=new THREE.Mesh(gGround,sandMat);gr.position.y=-0.05;gr.receiveShadow=true;g.add(gr);
 const rd=new THREE.Mesh(gRoad,roadMat);rd.receiveShadow=true;g.add(rd);
 for(const sx of [-1,1]){const sh=new THREE.Mesh(gSh,shMat);sh.position.set(sx*(RW/2+.7),0.01,0);sh.receiveShadow=true;g.add(sh)}
 const c={g,n:-99,gr,palms:[],lamps:[],blds:[],hills:[]};
 for(const sx of [-1,1]){
  const p=new THREE.Group();const t=new THREE.Mesh(gTrunk,mTrunk);const c1=new THREE.Mesh(gCrown,mLeaf);c1.position.y=7.2;const c2=new THREE.Mesh(gCrown,mLeaf);c2.position.y=7.7;c2.rotation.y=.4;c2.scale.set(.7,1,.7);p.add(t,c1,c2);g.add(p);c.palms.push({m:p,sx});
  const l=new THREE.Group();const po=new THREE.Mesh(gPole,mPole);const ar=new THREE.Mesh(gArm,mPole);ar.position.set(-sx*1.5,9,0);const lm=new THREE.Mesh(gLamp,mLampE);lm.position.set(-sx*2.8,8.9,0);l.add(po,ar,lm);g.add(l);c.lamps.push({m:l,sx});
  const b=new THREE.Mesh(gBld,bldMats[0]);g.add(b);c.blds.push({m:b,sx});
  const h=new THREE.Mesh(gHill,mHill);g.add(h);c.hills.push({m:h,sx});
 }
 scene.add(g);chunks.push(c);
}
function setupChunk(c,n){c.n=n;const r=rnd(n+7);c.g.position.z=-(n*L+L/2);
 const field=r()<.45;c.gr.material=field?fieldMat:sandMat;
 for(const p of c.palms){const on=r()<.8;p.m.visible=on;p.m.position.set(p.sx*(RW/2+5+r()*14),0,(r()-.5)*L);p.m.rotation.y=r()*6;const s=.8+r()*.5;p.m.scale.set(s,s,s)}
 c.lamps.forEach((l,i)=>{l.m.position.set(l.sx*(RW/2+1.4),0,(i?-1:1)*L*.25);l.m.rotation.y=l.sx>0?0:Math.PI;l.m.scale.x=1});
 for(const b of c.blds){const on=r()<.55;b.m.visible=on;const w=10+r()*14,h=8+r()*22,d=10+r()*14;b.m.scale.set(w,h,d);b.m.position.set(b.sx*(RW/2+22+r()*40+w/2),h/2,(r()-.5)*L);b.m.material=bldMats[R(0,3)]}
 for(const h of c.hills){const s=22+r()*45;h.m.scale.set(s*1.6,s*.5,s);h.m.position.set(h.sx*(120+r()*160),s*.1,(r()-.5)*L);h.m.visible=r()<.8}
}
chunks.forEach((c,i)=>setupChunk(c,i-1));

/* ---------- truck ---------- */
const truck=new THREE.Group();scene.add(truck);
const paint=new THREE.MeshStandardMaterial({color:0xd32f2f,metalness:.45,roughness:.28});
const chrome=new THREE.MeshStandardMaterial({color:0xdadde2,metalness:1,roughness:.18});
const dark=new THREE.MeshStandardMaterial({color:0x17181b,roughness:.8,metalness:.3});
const tire=new THREE.MeshStandardMaterial({color:0x151515,roughness:.95});
const hub=new THREE.MeshStandardMaterial({color:0xb9bdc4,metalness:.9,roughness:.3});
const glass=new THREE.MeshStandardMaterial({color:0x1d3552,metalness:.9,roughness:.08,transparent:true,opacity:.38,depthWrite:false});
const lightM=new THREE.MeshStandardMaterial({color:0xfffbe6,emissive:0xfff3b0,emissiveIntensity:1.6});
const brakeM=new THREE.MeshStandardMaterial({color:0x661111,emissive:0xff1111,emissiveIntensity:.15});
function box(w,h,d,m,x,y,z,par,cast){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=cast!==false;b.receiveShadow=true;(par||truck).add(b);return b}
const cabInner=new THREE.Group();truck.add(cabInner);
const cabBody=new THREE.Mesh(new THREE.BoxGeometry(2.5,1.6,2.5),[paint,paint,dark,paint,paint,paint]);cabBody.position.set(0,1.7,-1.95);cabBody.castShadow=true;truck.add(cabBody);
box(2.5,1.5,2.5,glass,0,3.25,-1.95);
for(const sx of [-1.22,1.22])for(const sz of [-3.1,-0.85])box(.1,1.5,.1,paint,sx,3.25,sz);
box(2.62,.16,2.7,paint,0,4.08,-1.95);
box(2.3,.5,1.1,paint,0,4.4,-1.3);
// grill + lights + bumper
box(1.5,.8,.08,dark,0,1.5,-3.22);for(let i=0;i<5;i++)box(1.5,.05,.1,chrome,0,1.25+i*.15,-3.25);
for(const sx of [-1,1]){box(.45,.28,.08,lightM,sx*.98,1.5,-3.23);box(.45,.1,.08,lightM,sx*.98,2.0,-3.23)}
box(2.6,.35,.35,chrome,0,.78,-3.3);box(2.5,.25,.2,dark,0,.45,-3.3);
for(const sx of [-1,1]){box(.5,.08,.35,dark,sx*1.35,.6,-2.5)}
// side mirrors
for(const sx of [-1,1]){box(.08,.08,.5,dark,sx*1.5,2.6,-2.5);box(.1,.55,.3,dark,sx*1.6,2.55,-2.6)}
// chassis, tanks, stacks
box(1.5,.35,15.2,dark,0,.72,5.2);
for(const sx of [-1,1]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,1.7,14),chrome);t.rotation.x=Math.PI/2;t.position.set(sx*1.15,.8,-.3);t.castShadow=true;truck.add(t);
 const ex=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,3.2,8),chrome);ex.position.set(sx*1.3,2.5,-0.55);ex.castShadow=true;truck.add(ex)}
box(.1,1.2,.1,dark,-1.2,1.0,.5);
box(2.2,.3,1.4,dark,0,1.05,1.2);
// trailer
const trTex=tex(512,256,(g,w,h)=>{g.fillStyle='#1f6fb5';g.fillRect(0,0,w,h)});
const trMat=new THREE.MeshStandardMaterial({map:trTex,roughness:.55,metalness:.2});
const trCap=new THREE.MeshStandardMaterial({color:0xcfd2d6,roughness:.6,metalness:.3});
const trailer=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.9,12),[trMat,trMat,trCap,dark,trCap,trMat]);trailer.position.set(0,2.75,8);trailer.castShadow=true;trailer.receiveShadow=true;truck.add(trailer);
for(const sx of [-1,1])box(.06,.5,11.6,chrome,sx*1.33,1.2,8);
function drawTrailer(col,name){trMat.map.image.getContext('2d');const g=trMat.map.image.getContext('2d'),w=512,h=256;g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,0.13)';for(let x=0;x<w;x+=16)g.fillRect(x,0,6,h);g.fillStyle='#fff';g.font='bold 54px sans-serif';g.textAlign='center';g.direction='rtl';g.fillText('جانا للنقل',w/2,105);g.font='bold 40px sans-serif';g.fillText(name,w/2,175);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,215,w,10);trMat.map.needsUpdate=true}
drawTrailer('#1f6fb5','شحنة');
// brake lights
const brakes=[];for(const sx of [-1,1]){const b=box(.4,.2,.08,brakeM,sx*.9,1.4,15.62,truck,false);brakes.push(b)}
// wheels
const gTire=new THREE.CylinderGeometry(.55,.55,.42,18);gTire.rotateZ(Math.PI/2);
const gHub=new THREE.CylinderGeometry(.28,.28,.44,10);gHub.rotateZ(Math.PI/2);
const wheels=[],fronts=[];
function wheel(x,z,par){const g=new THREE.Group();const t=new THREE.Mesh(gTire,tire);t.castShadow=true;const h=new THREE.Mesh(gHub,hub);g.add(t,h);
 // spokes marker so rotation is visible
 const mk=new THREE.Mesh(new THREE.BoxGeometry(.46,.1,.5),dark);g.add(mk);
 g.position.set(x,.55,z);(par||truck).add(g);wheels.push(g);return g}
for(const sx of [-1,1]){const p=new THREE.Group();p.position.set(sx*1.15,0,-2.3);truck.add(p);fronts.push(p);const w=wheel(0,0,p);w.position.set(0,.55,0)}
for(const z of [0.2,1.5])for(const sx of [-1,1]){wheel(sx*1.2,z);wheel(sx*1.62,z)}
for(const z of [11.2,12.5,13.8])for(const sx of [-1,1]){wheel(sx*1.2,z);wheel(sx*1.62,z)}
// interior (first person)
const wheelRim=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,8,20),dark);wheelRim.position.set(-.62,2.8,-2.4);wheelRim.rotation.x=-1.05;truck.add(wheelRim);
const steerG=wheelRim;

const interior=[wheelRim];
truck.traverse(o=>{if(o.isMesh)o.receiveShadow=true});

/* gate */
const gate=new THREE.Group();gate.visible=false;scene.add(gate);
const gPostG=new THREE.BoxGeometry(.5,9,.5);const mGate=new THREE.MeshStandardMaterial({color:0xf5b400,roughness:.5,metalness:.3});
const gp1=new THREE.Mesh(gPostG,mGate);gp1.position.set(-6.5,4.5,0);const gp2=gp1.clone();gp2.position.x=6.5;
const gBan=new THREE.Mesh(new THREE.BoxGeometry(14,2.6,.4),new THREE.MeshStandardMaterial({color:0x222,roughness:.6}));gBan.position.set(0,8.4,0);
gate.add(gp1,gp2,gBan);
function gateText(city){const t=tex(512,128,(g,w,h)=>{g.fillStyle='#173a24';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 60px sans-serif';g.textAlign='center';g.direction='rtl';g.fillText('أهلا بك في '+city,w/2,82)});const m=new THREE.MeshBasicMaterial({map:t});if(gate.userData.face)gate.remove(gate.userData.face);const f=new THREE.Mesh(new THREE.PlaneGeometry(13.5,2.4),m);f.position.set(0,8.4,.22);const f2=f.clone();f2.position.z=-.22;f2.rotation.y=Math.PI;gate.add(f);gate.userData.face=f;if(gate.userData.face2)gate.remove(gate.userData.face2);gate.add(f2);gate.userData.face2=f2}

/* traffic */
const carCols=[0xc62828,0x1565c0,0xf9a825,0xeeeeee,0x2e7d32,0x6a1b9a,0x212121,0xe65100];
const gCar=new THREE.BoxGeometry(1.9,.8,4.3),gCab=new THREE.BoxGeometry(1.7,.65,2.3),gW=new THREE.CylinderGeometry(.36,.36,.25,12);gW.rotateZ(Math.PI/2);
const traffic=[];
function makeCar(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0xc62828,metalness:.5,roughness:.3});
 const b=new THREE.Mesh(gCar,m);b.position.y=.65;b.castShadow=true;const c=new THREE.Mesh(gCab,glass);c.position.set(0,1.28,.15);const cr=new THREE.Mesh(new THREE.BoxGeometry(1.7,.06,2.3),m);cr.position.set(0,1.62,.15);
 const tl=new THREE.Mesh(new THREE.BoxGeometry(1.5,.15,.05),brakeM);tl.position.set(0,.8,2.17);
 g.add(b,c,cr,tl);for(const x of [-.95,.95])for(const z of [-1.4,1.4]){const w=new THREE.Mesh(gW,tire);w.position.set(x,.36,z);g.add(w)}
 g.userData.m=m;scene.add(g);return g}
function placeCar(t,ahead){t.x=[-3.6,0,3.6][R(0,3)];t.v=13+Math.random()*10;t.z=Z+ahead+Math.random()*150;t.g.userData.m.color.setHex(carCols[R(0,8)])}
for(let i=0;i<9;i++){const t={g:makeCar()};placeCar(t,60+i*45);traffic.push(t)}

/* ---------- game state ---------- */
function resize(){const s=$('s'),w=s.clientWidth,h=s.clientHeight;ren.setPixelRatio(PR);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe($('s'));resize();
$('cam').onclick=()=>{view=1-view;$('cam').textContent=view?'🚛':'👁'};

function mirrorView(cm,sx,vx,vy,vw,vh){
 cm.position.set(X+sx*1.9,3.0,-Z-2.4);cm.lookAt(X+sx*3.2,2.2,-Z+40);
 ren.setViewport(vx,vy,vw,vh);ren.setScissor(vx,vy,vw,vh);ren.setScissorTest(true);ren.clear();ren.render(scene,cm);ren.setScissorTest(false)}

function update(dt){
 const sFuel=S.fuel>0?1:0;
 // speed
 if(k.gas&&S.fuel>0)V+=9*(1-V/42)*dt;else V-=1.3*dt;
 if(k.brake)V-=17*dt;
 const off=Math.abs(X)>RW/2+.3;if(off){V-=10*dt;if(V>16)V-=(V-16)*dt*2}
 V=Math.max(0,Math.min(40,V));
 const st=(k.r?1:0)-(k.l?1:0);steer+=(st-steer)*Math.min(1,dt*7);
 X+=steer*dt*(2.2+V*.2);X=Math.max(-RW/2-4,Math.min(RW/2+4,X));
 yaw+=(-steer*.06-yaw)*Math.min(1,dt*5);
 Z+=V*dt;
 if(S.fuel>0)S.fuel=Math.max(0,S.fuel-V*dt*PERM);
 // traffic
 cool=Math.max(0,cool-dt);
 for(const t of traffic){t.z+=t.v*dt;
  if(t.z<Z-60){placeCar(t,220)}
  if(t.z-Z>420){t.z=Z+300}
  t.g.position.set(t.x,0,-t.z);
  const dx=Math.abs(t.x-X),dz=-t.z;// world z
  const tz=-Z;
  // truck rect z from tz-3.3 to tz+15.6 ; car z +-2.2
  const front=tz-3.3,rear=tz+15.7;
  if(dx<1.55&&dz+2.2>front&&dz-2.2<rear&&cool<=0){V=Math.min(V,t.v*.55);cool=1.3;shake=.5;X+=(X>=t.x?1:-1)*.8}
 }
 if(shake>0)shake=Math.max(0,shake-dt);
 // chunks
 const cn=Math.floor(Z/L);
 for(const c of chunks){if(c.n<cn-1){setupChunk(c,c.n+NCH)}}
 // wheels
 const sp=V*dt/.55;for(const w of wheels)w.rotation.x-=sp;
 for(const f of fronts)f.rotation.y=-steer*.38;
 steerG.rotation.z=-steer*1.2;
 for(const b of brakes)b.material=k.brake?brakeOn:brakeM;
}
const brakeOn=new THREE.MeshStandardMaterial({color:0xff2020,emissive:0xff1010,emissiveIntensity:1.6});

function camUpdate(dt){
 const tx=X,tz=-Z;
 const shk=shake>0?(Math.random()-.5)*.35*shake:0;
 const fov=62+V*.35;if(Math.abs(cam.fov-fov)>.2){cam.fov=fov;cam.updateProjectionMatrix()}
 if(view===0){
  cam.position.set(tx+6.5+shk,7+shk,tz+23);cam.lookAt(tx-.5,2.4,tz-10);
 }else{
  cam.position.set(tx-.62+shk,3.3+shk*.5,tz-1.35);cam.lookAt(tx-.5+steer*0.5,3.1,tz-40);
 }
 truck.position.set(tx,0,tz);truck.rotation.y=yaw;truck.rotation.z=steer*.012;
 interior.forEach(o=>o.visible=view===1);
 sun.position.set(tx+SUNDIR.x*70,SUNDIR.y*70,tz+SUNDIR.z*70);sun.target.position.set(tx,0,tz+5);
 sky.position.copy(cam.position);
 sunS.position.set(cam.position.x+SUNDIR.x*800,SUNDIR.y*800,cam.position.z-SUNDIR.z*0+SUNDIR.z*800);
 const tt=performance.now()/1000;
 for(const c of clouds){const a=c.userData.a+tt*.004;c.position.set(cam.position.x+Math.cos(a)*c.userData.r,c.userData.h,cam.position.z+Math.sin(a)*c.userData.r)}
}

/* ---------- HUD & jobs ---------- */
function offers(){const o=[];for(let i=0;i<3;i++){const d=R(1500,4000)+i*1000;const from=CITIES[R(0,12)];let to=CITIES[R(0,12)];if(to==from)to=CITIES[(CITIES.indexOf(from)+1)%12];
 o.push({from,to,cargo:CARGO[R(0,10)],d,pay:Math.round(d/5/10)*10+R(0,5)*10,t:Math.round(d/19)+25})}return o}
function show(h){const m=$('m');m.innerHTML=h;m.style.display='flex';paused=true}
function hide(){$('m').style.display='none';paused=false;last=performance.now()}
function menu(msg){
 const of=offers();
 let h='<h2>🚛 اختار شحنة</h2><p>'+(msg||'')+'</p><p>💰 '+S.money+' جنيه · ⛽ '+Math.round(S.fuel)+'%</p>';
 of.forEach((j,i)=>{h+='<button data-j="'+i+'">'+j.cargo+' من '+j.from+' إلى '+j.to+' · '+j.d+' م · '+j.pay+' جنيه · '+j.t+' ث</button>'});
 const need=Math.ceil((100-S.fuel)*FUELCOST);
 h+='<button class="g" data-f="1">تعبئة بنزين ('+need+' جنيه)</button>';
 show(h);
 $('m').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(b.dataset.f){const c=Math.min(S.money,need);S.fuel=Math.min(100,S.fuel+c/FUELCOST);S.money-=c;save();menu(c<need?'فلوسك مش كفاية لتعبئة كاملة':'تم التعبئة ✅');return}
  if(S.fuel<5){menu('البنزين خلص، عبّي الأول ⛽');return}
  job=of[+b.dataset.j];Z0=Z;tleft=job.t;
  drawTrailer(TCOL[R(0,TCOL.length)],job.cargo);
  gateText(job.to);gate.position.set(0,0,-(Z+job.d));gate.visible=true;
  hide();
  if(!started){started=true;requestAnimationFrame(loop)}});
}
let hudT=0;
function hud(dt){
 hudT+=dt;if(hudT<.12)return;hudT=0;
 let t=Math.round(V*3.6)+' كم/س\n⛽ '+Math.round(S.fuel)+'%  💰 '+S.money;
 if(job){const jd=Z-Z0;t+='\n📦 '+job.cargo+' → '+job.to+'\n📍 '+Math.max(0,Math.round(job.d-jd))+' م  ⏱ '+Math.max(0,Math.round(tleft))+' ث'}
 $('h').textContent=t;
}
function logic(dt){
 if(job){tleft-=dt;const jd=Z-Z0;
  if(jd>=job.d-6){const late=tleft<0;const pay=late?Math.round(job.pay/2):job.pay;S.money+=pay;S.jobs++;S.total+=pay;const m=(late?'وصلت متأخر، نص الأجرة: ':'وصلت في الميعاد 🎉 قبضت: ')+pay+' جنيه ('+job.to+')';job=null;gate.visible=false;save();menu(m);return}}
 if(S.fuel<=0&&V<1){const fee=Math.min(S.money,100);S.money-=fee;S.fuel=20;job=null;gate.visible=false;save();menu('البنزين خلص! ونش سحبك وأخد '+fee+' جنيه ⛽')}
}
function loop(now){
 requestAnimationFrame(loop);
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(paused){render();return}
 update(dt);logic(dt);camUpdate(dt);hud(dt);render();
 // adaptive quality
 fpsT+=dt;fpsN++;if(fpsT>2.5){const fps=fpsN/fpsT;fpsT=0;fpsN=0;
  if(fps<28&&!lowq){lowq=true;PR=1;resize();nmir=false;$('ml').style.display=$('mr').style.display='none';ren.shadowMap.enabled=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}
}
function render(){
 const W=cv.width,H=cv.height;
 ren.setViewport(0,0,W,H);ren.setScissorTest(false);
 ren.shadowMap.needsUpdate=true;ren.clear();ren.render(scene,cam);
 if(nmir){ren.shadowMap.needsUpdate=false;const a=$('ml'),b=$('mr'),s=$('s'),r=s.getBoundingClientRect();
  const f=cv.width/s.clientWidth;
  for(const [el,cm,sx] of [[a,mirL,-1],[b,mirR,1]]){const q=el.getBoundingClientRect();const vx=(q.left-r.left)*f,vw=q.width*f,vh=q.height*f,vy=cv.height-(q.top-r.top)*f-vh;mirrorView(cm,sx,Math.round(vx),Math.round(vy),Math.round(vw),Math.round(vh))}}
}
$('st').onclick=function(){this.remove();camUpdate(0);menu(S.jobs?'أهلا تاني يا معلم! شغلت '+S.jobs+' شحنة':'أهلا يا سواق، ابدأ أول شحنة')};
window.__g={S,get Z(){return Z},set Z(v){Z=v},get job(){return job},k,setView:v=>{view=v},get V(){return V},set V(v){V=v}};
setInterval(save,5000);
camUpdate(0);render();
})();
