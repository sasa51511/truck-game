(function(){const AS=window.ASSETS||{};const IMG={};let _n=Object.keys(AS).length;function _boot(){
const $=id=>document.getElementById(id);
const ICONS={"fuel": "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15 M4 20h11 M7 8h5 M14 9h2.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V9l-2.5-2.5", "coffee": "M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z M16 10h1.5a2.5 2.5 0 0 1 0 5H16 M8 3v3 M12 3v3", "bed": "M3 19V6 M3 15h18v4 M21 15v-2a3 3 0 0 0-3-3h-7v5 M7.5 12a1.5 1.5 0 1 0 .01 0", "map": "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14", "wrench": "M15 4a4.5 4.5 0 0 1 5 5.5L10.5 19a2.1 2.1 0 0 1-3-3L17 6.5", "truck": "M2 6h12v10H2z M14 9h4l4 4v3h-8z M6 18.5a1.5 1.5 0 1 0 .01 0 M17 18.5a1.5 1.5 0 1 0 .01 0", "cam": "M3 8h4l2-3h6l2 3h4v11H3z M12 17a3.5 3.5 0 1 0 .01 0", "cabv": "M4 20V9l3-5h10l3 5v11z M7 9h10 M8 20v-4h8v4", "frontv": "M3 17h18 M5 17V10l3-4h8l3 4v7 M8 13h.01 M16 13h.01", "spk": "M4 9v6h4l5 4V5L8 9z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11", "spkoff": "M4 9v6h4l5 4V5L8 9z M17 9l5 6 M22 9l-5 6", "chl": "M15 5l-7 7 7 7", "chr": "M9 5l7 7-7 7", "gas": "M8 3h8l1.2 3L16 21H8L6.8 6z M9.5 8.5h5 M9.3 11.5h5.4 M9.2 14.5h5.6 M9.1 17.5h5.8", "brake": "M5 6h14v10H5z M8 9.5h8 M8 12.5h8 M12 16v5", "pin": "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z M12 12a2 2 0 1 0 .01 0", "clock": "M12 21a9 9 0 1 0 .01 0 M12 7v5l3 2", "coin": "M12 21a9 9 0 1 0 .01 0 M9 10.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.6-3 1.9-3 .9-3 1.9 1.3 1.8 3 1.8 3-.8 3-1.8 M12 7v1.7 M12 16.3V18", "box": "M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10"};
const ic=(n,z)=>'<svg class="ic" viewBox="0 0 24 24" width="'+(z||16)+'" height="'+(z||16)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+ICONS[n]+'"/></svg>';
const strip=t=>String(t).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu,'').replace(/ {2,}/g,' ').trim();

const k={l:false,r:false,gas:false,brake:false};
document.querySelectorAll('.b').forEach(b=>{const n=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();k[n]=true;b.classList.add('on')});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>{k[n]=false;b.classList.remove('on')}));
 b.addEventListener('contextmenu',e=>e.preventDefault());});
window.addEventListener('keydown',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',' ':'brake'}[e.key];if(m){k[m]=true;e.preventDefault()}});
window.addEventListener('keyup',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake',' ':'brake'}[e.key];if(m)k[m]=false});

/* ---------- save / state ---------- */
let S={money:500,fuel:100,jobs:0,total:0,city:0,tired:0,dmg:0};let TOD=.40,SND=true;
try{const o=JSON.parse(localStorage.getItem('truck2')||localStorage.getItem('truck1')||'{}');Object.assign(S,o)}catch(e){}
const save=()=>{try{localStorage.setItem('truck2',JSON.stringify(S))}catch(e){}};
const CARGO=['خضار 🥬','أسمنت 🧱','طوب','أثاث 🛋','فاكهة 🍊','حديد','بنزين ⛽','دقيق 🌾','سيراميك','أجهزة كهربا 📺'];
const TCOL=['#c0392b','#1f6fb5','#e8a600','#2e8b57','#6c3fb5','#e8e8e8'];
const R=(a,b)=>Math.floor(a+Math.random()*(b-a));
const PERM=0.005,FUELCOST=3;
const TRUCKS=[{n:'Nordvik V320',p:0,cap:12,vm:.86,ac:.85,fc:.85},{n:'Scandor R450',p:6000,cap:18,vm:.94,ac:1,fc:1},{n:'Mercato A500',p:15000,cap:24,vm:1,ac:1.12,fc:1.1},{n:'Daffa XF 530',p:32000,cap:30,vm:1.06,ac:1.25,fc:1.2}];
const TK=()=>TRUCKS[S.tk||0];
let job=null,started=false,Z0=0,tleft=0,paused=true,noFuel=false;

let Z=0,X=0,V=0,steer=0,yaw=0,shake=0,cool=0,view=0,last=performance.now(),acc=0,fpsT=0,fpsN=0,lowq=false,nmir=true;
/* ---------- three setup ---------- */
const cv=$('c');
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
let PR=Math.min(window.devicePixelRatio||1,1.5);
ren.setPixelRatio(PR);
ren.outputColorSpace=THREE.SRGBColorSpace;
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.0;
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
ren.autoClear=false;
const scene=new THREE.Scene();
const FOG=0x9ea4b2;
scene.fog=new THREE.FogExp2(FOG,0.0034);
const cam=new THREE.PerspectiveCamera(62,16/9,0.3,1200);
const mirL=new THREE.PerspectiveCamera(50,16/7,0.5,140),mirR=new THREE.PerspectiveCamera(50,16/7,0.5,140);
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
function noise(g,w,h,base,amt,n){g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=Math.random()*amt;g.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+','+(v/255)+')';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}}

function TX(img,srgb){const t=new THREE.Texture(img);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t}
function worldUV(m,scale,flags){flags=flags||'mnr';m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n{vec2 wuv=(modelMatrix*vec4(position,1.0)).xz*'+scale.toFixed(4)+';\n'+(flags.includes('m')?'#ifdef USE_MAP\nvMapUv=wuv;\n#endif\n':'')+(flags.includes('n')?'#ifdef USE_NORMALMAP\nvNormalMapUv=wuv;\n#endif\n':'')+(flags.includes('r')?'#ifdef USE_ROUGHNESSMAP\nvRoughnessMapUv=wuv;\n#endif\n':'')+'}')};m.customProgramCacheKey=()=>'w'+scale+flags;return m}
function pbr(d,n,r,scale,o,flags){o=o||{};const m=new THREE.MeshStandardMaterial(Object.assign({map:TX(IMG[d],1),normalMap:TX(IMG[n]),roughness:1},o));if(r)m.roughnessMap=TX(IMG[r]);if(o.ns)m.normalScale.set(o.ns,o.ns);return worldUV(m,scale,flags)}

/* lights */
const moon=new THREE.DirectionalLight(0x7f95cf,0);scene.add(moon);const hemi=new THREE.HemisphereLight(0xbfdcff,0xc8a56a,.6);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1d6,3.4);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
const sc=sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=22;sc.bottom=-22;sc.near=1;sc.far=160;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.04;
scene.add(sun);scene.add(sun.target);
const SUNDIR=new THREE.Vector3(-0.599,0.750,-0.280).normalize();

/* sky */
const skyTex0=tex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f6fc4');gr.addColorStop(0.45,'#6fa8e0');gr.addColorStop(0.5,'#a9cdee');gr.addColorStop(0.55,'#d6e6f2');gr.addColorStop(1,'#d6e6f2');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const sky=new THREE.Mesh(new THREE.SphereGeometry(1000,24,16),new THREE.MeshBasicMaterial({map:skyTex0,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;sky.visible=false;scene.add(sky);
const HDRI=TX(IMG.sky,1);HDRI.wrapS=THREE.RepeatWrapping;HDRI.wrapT=THREE.ClampToEdgeWrapping;HDRI.mapping=THREE.EquirectangularReflectionMapping;HDRI.anisotropy=1;scene.background=HDRI;
const pmrem=new THREE.PMREMGenerator(ren);scene.environment=pmrem.fromEquirectangular(HDRI).texture;pmrem.dispose();
const sunTex=tex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,240,1)');r.addColorStop(0.18,'rgba(255,245,200,0.95)');r.addColorStop(0.3,'rgba(255,230,160,0.35)');r.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
const sunS=new THREE.Sprite(new THREE.SpriteMaterial({map:sunTex,fog:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sunS.scale.set(260,260,1);sunS.material.opacity=.55;scene.add(sunS);
const cloudTex=tex(256,128,(g,w,h)=>{for(let i=0;i<26;i++){const x=40+Math.random()*176,y=44+Math.random()*40,r=18+Math.random()*30;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,0.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}});
const clouds=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,fog:false,transparent:true,depthWrite:false,opacity:.9}));s.scale.set(260+Math.random()*200,110+Math.random()*60,1);s.userData={a:Math.random()*6.28,r:500+Math.random()*250,h:110+Math.random()*120};scene.add(s);clouds.push(s)}
clouds.forEach(c=>c.visible=false);

/* ---------- world chunks ---------- */
const L=90,NCH=9,RW=11,OFF=15;const RWX=sx=>RW/2+(sx<0?OFF:0);
const markTex=tex(512,1024,(g,w,h)=>{g.clearRect(0,0,w,h);
 g.fillStyle='rgba(236,236,228,.93)';g.fillRect(14,0,8,h);g.fillRect(w-22,0,8,h);
 const lx=[w/3,2*w/3];for(const x of lx){for(let i=0;i<5;i++){g.fillRect(x-4,i*(h/5)+30,8,h/5*0.33)}}
 for(let i=0;i<900;i++){g.clearRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}
 for(const x of [w*0.3,w*0.5,w*0.7]){const gr=g.createLinearGradient(x-26,0,x+26,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(0,0,0,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-26,0,52,h)}},false);markTex.anisotropy=8;
const roadMat=pbr('road_d','road_n','road_r',.32,{ns:1.4});
const markMat=new THREE.MeshStandardMaterial({map:markTex,transparent:true,roughness:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const sandMat=pbr('sand_d','sand_n',null,.12,{ns:1.2,envMapIntensity:.5});
const fieldMat=pbr('grass_d','grass_n',null,.1,{ns:1.2,color:0x86ad66});
const cityMat=pbr('conc_d','conc_n',null,.2,{ns:1.0,color:0xc8c8c8});
const shMat=pbr('conc_d','conc_n',null,.5,{ns:1.0,color:0x9a9a96});
const seaMat=new THREE.MeshStandardMaterial({color:0x0f5470,roughness:.4,metalness:.1});
const nileMat=new THREE.MeshStandardMaterial({color:0x2f6f8c,roughness:.15,metalness:.5});
const gGround=new THREE.PlaneGeometry(500,L);gGround.rotateX(-Math.PI/2);
const gRoad=new THREE.PlaneGeometry(RW,L);gRoad.rotateX(-Math.PI/2);const gMark=gRoad.clone();
const gMed=new THREE.PlaneGeometry(3,L);gMed.rotateX(-Math.PI/2);const gJer=new THREE.BoxGeometry(.6,.9,L);const mJer=pbr('conc_d','conc_n',null,.5,{ns:1.0,color:0xb4b4b0});
const gSh=new THREE.PlaneGeometry(1.4,L);gSh.rotateX(-Math.PI/2);
const gWater=new THREE.PlaneGeometry(1,L);gWater.rotateX(-Math.PI/2);
const gTrunk=new THREE.CylinderGeometry(.17,.32,7.4,10,6);gTrunk.translate(0,3.7,0);{const p=gTrunk.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)+Math.sin(y*.5)*.12*(y/7))}gTrunk.computeVertexNormals()}
const barkTex=tex(64,256,(g,w,h)=>{g.fillStyle='#7d6648';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=7){g.fillStyle='rgba(40,28,15,.55)';g.fillRect(0,y,w,2);g.fillStyle='rgba(190,160,120,.25)';g.fillRect(0,y+3,w,2)}for(let i=0;i<300;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(Math.random()*w,Math.random()*h,1,3)}},true);barkTex.repeat.set(2,3);
const frondTex=tex(128,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let y=250;y>6;y-=3.2){const t=1-y/256;const len=46*Math.sin(Math.PI*Math.pow(t,.75))+4;const gcol=70+Math.floor(Math.random()*50);for(const sd of [-1,1]){g.strokeStyle='rgb('+(30+Math.floor(Math.random()*30))+','+(gcol+30)+','+(25)+')';g.lineWidth=2.2;g.beginPath();g.moveTo(64,y);g.quadraticCurveTo(64+sd*len*.5,y-len*.18,64+sd*len,y+len*.28);g.stroke()}}g.strokeStyle='#5d7a2e';g.lineWidth=3;g.beginPath();g.moveTo(64,256);g.lineTo(64,0);g.stroke()},false);frondTex.anisotropy=4;
const gCrown=(()=>{const pos=[],uv=[],idx=[],F=11,SG=7;for(let f=0;f<F;f++){const ang=f/F*Math.PI*2+(f%2)*.35,len=3.4+((f*37)%10)/10*1.5,lift=.5+((f*13)%7)/18,dx=Math.cos(ang),dz=Math.sin(ang),px=-dz,pz=dx;for(let j=0;j<=SG;j++){const t=j/SG,r=t*len,y=Math.sin(t*1.5+lift)*1.35-t*t*1.9,w=1.05*Math.sin(Math.PI*Math.pow(t,.7))+.06;pos.push(dx*r-px*w,y,dz*r-pz*w,dx*r+px*w,y,dz*r+pz*w);uv.push(0,t,1,t)}const b=f*(SG+1)*2;for(let j=0;j<SG;j++){const i=b+j*2;idx.push(i,i+1,i+2,i+1,i+3,i+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g})();
const mTrunk=new THREE.MeshStandardMaterial({map:barkTex,roughness:1});
const mLeaf=new THREE.MeshStandardMaterial({map:frondTex,alphaTest:.5,roughness:.75,side:THREE.DoubleSide,color:0xdfeed0});
const mPole=new THREE.MeshStandardMaterial({color:0x666a70,metalness:.6,roughness:.5});
const mLampE=new THREE.MeshStandardMaterial({color:0xfff2c0,emissive:0xfff2c0,emissiveIntensity:.8});
const gPole=new THREE.CylinderGeometry(.1,.14,9,6);gPole.translate(0,4.5,0);
const gArm=new THREE.BoxGeometry(3,.12,.12);
const gLamp=new THREE.BoxGeometry(.9,.15,.4);
const mHill=pbr('grass_d','grass_n',null,.05,{ns:1.2,color:0x6f9a58,envMapIntensity:.6});
const gHill=new THREE.IcosahedronGeometry(1,3);{const p=gHill.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=Math.sin(x*3.1+z*1.7)*.12+Math.sin(x*7.3-z*5.1+y*2)*.06+Math.sin(z*11+x*3)*.025;const r=1+n;p.setXYZ(i,x*r,Math.max(y*r,-.2),z*r)}gHill.computeVertexNormals()}
const gRock=new THREE.IcosahedronGeometry(1,2);{const p=gRock.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const r=1+Math.sin(x*5+z*3)*.18+Math.sin(y*7+x*2)*.12;p.setXYZ(i,x*r,Math.max(y*r*.7,-.1),z*r)}gRock.computeVertexNormals()}
const mRock=pbr('conc_d','conc_n',null,.35,{ns:1.6,color:0xb8a88c});
const mRail=new THREE.MeshStandardMaterial({color:0xb9bec5,metalness:.8,roughness:.4});
const gRail=new THREE.BoxGeometry(.14,.34,L);const gPost=new THREE.BoxGeometry(.12,1.0,.12);gPost.translate(0,-.2,0);
/* building styles: one floor tile (6m x 3.2m), repeated by geometry UVs */
function wallBase(g,w,h,c){g.fillStyle=c;g.fillRect(0,0,w,h);g.globalCompositeOperation='multiply';g.globalAlpha=.85;g.drawImage(IMG.wall_d,0,0,w,h);g.globalCompositeOperation='source-over';g.globalAlpha=1}
function btile(type){return tex(192,128,(g,W,H)=>{g.scale(2,2);const w=96,h=64;
 const win=(x,y,ww,hh,c)=>{g.fillStyle=c;g.fillRect(x,y,ww,hh)};
 if(type==='glass'){const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#7a93a8');gr.addColorStop(.5,'#5c768c');gr.addColorStop(1,'#3f5468');g.fillStyle=gr;g.fillRect(0,0,w,h);win(0,0,w,3,'#1c2d40');win(0,0,2,h,'#1c2d40');win(10,8,30,30,'rgba(255,255,255,.12)')}
 else if(type==='conc'){wallBase(g,w,h,'#cfc7b6');for(const x of [8,56])win(x,10,26,34,'#2b3a4c');win(0,50,w,14,'#b9b19f');win(0,50,w,2,'#8e8777')}
 else if(type==='alex'){wallBase(g,w,h,'#efe6d0');for(const x of [10,58]){win(x,10,24,36,'#2e231a');win(x-6,10,6,36,'#2f6b4a');win(x+24,10,6,36,'#2f6b4a')}win(0,52,w,12,'#d9cfb6');win(0,52,w,2,'#a39877')}
 else if(type==='resort'){wallBase(g,w,h,'#f6f4ef');win(6,8,84,34,'#2a6fa8');win(6,8,84,3,'#d6e6f2');win(0,48,w,16,'#e4e1d8')}
 else if(type==='mud'){wallBase(g,w,h,'#b99564');for(const x of [14,40,68])win(x,18,12,18,'#3a291b');win(0,56,w,8,'#a8855a')}
 else{wallBase(g,w,h,'#d6bb8a');for(const x of [18,60])win(x,16,8,26,'#4a3924');win(0,0,w,3,'#c4a874')}
},true)}
const BST={};
['glass','conc','alex','resort','mud','sand'].forEach(t=>{const m=new THREE.MeshStandardMaterial({map:btile(t),roughness:t==='glass'?.25:.88,metalness:t==='glass'?.4:0});if(t!=='glass'){m.normalMap=TX(IMG.wall_n);m.normalMap.repeat.set(2,2);m.normalScale.set(.8,.8)}BST[t]=m});
const roofM=new THREE.MeshStandardMaterial({color:0x6b6a66,roughness:1});
const cornM=new THREE.MeshStandardMaterial({color:0xcfc9ba,roughness:.9}),tankM=new THREE.MeshStandardMaterial({color:0x8d9399,roughness:.6,metalness:.4}),unitM=new THREE.MeshStandardMaterial({color:0xb9bcc0,roughness:.7,metalness:.2});
const gUnit=new THREE.BoxGeometry(1,1,1),gTank=new THREE.CylinderGeometry(.5,.5,1,12);
const BARR={};for(const t in BST)BARR[t]=[BST[t],BST[t],roofM,roofM,BST[t],BST[t]];
const GEOC={};
function bgeo(wn,dn,fl){const key=wn+'_'+dn+'_'+fl;if(GEOC[key])return GEOC[key];
 const w=wn*6,d=dn*6,h=fl*3.2;const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv;
 const spans=[d,d,0,0,w,w];for(let f=0;f<6;f++){if(!spans[f])continue;for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*(spans[f]/6),uv.getY(j)*fl)}}
 uv.needsUpdate=true;g.translate(0,h/2,0);GEOC[key]=g;return g}
/* minaret */
const mMin=new THREE.MeshStandardMaterial({color:0xe5dcc3,roughness:.8}),mMinTop=new THREE.MeshStandardMaterial({color:0x2e8b57,roughness:.5,metalness:.4});
function makeMinaret(){const g=new THREE.Group();
 const a=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.4,18,10),mMin);a.position.y=9;
 const b=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,.5,10),mMin);b.position.y=18;
 const c=new THREE.Mesh(new THREE.CylinderGeometry(.8,1,6,10),mMin);c.position.y=21;
 const d=new THREE.Mesh(new THREE.ConeGeometry(.9,3.5,10),mMinTop);d.position.y=25.7;
 g.add(a,b,c,d);return g}
function rnd(n){let s=n*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}

/* ---------- forests (merged, vertex-coloured trees) ---------- */
function mergeG(list){let nv=0,ni=0;for(const g of list){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni);let vo=0,io=0;
 for(const g of list){const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color,cnt=p.count;P.set(p.array,vo*3);N.set(n.array,vo*3);C.set(c.array,vo*3);
  if(g.index){for(let i=0;i<g.index.count;i++)I[io+i]=g.index.array[i]+vo;io+=g.index.count}else{for(let i=0;i<cnt;i++)I[io+i]=vo+i;io+=cnt}vo+=cnt}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(P,3));o.setAttribute('normal',new THREE.BufferAttribute(N,3));o.setAttribute('color',new THREE.BufferAttribute(C,3));o.setIndex(new THREE.BufferAttribute(I,1));return o}
function tint(g,col,jit,rr){const p=g.attributes.position,n=p.count,a=new Float32Array(n*3);const c=new THREE.Color(col);for(let i=0;i<n;i++){const y=p.getY(i);const k=1+(rr()-.5)*jit+Math.min(.25,Math.max(-.25,(y-g.boundingBox.min.y)/(g.boundingBox.max.y-g.boundingBox.min.y+.01)*.35-.15));a[i*3]=c.r*k;a[i*3+1]=c.g*k;a[i*3+2]=c.b*k}g.setAttribute('color',new THREE.BufferAttribute(a,3))}
function treeParts(type,rr){const out=[];
 const place=(g,x,y,z,sx,sy,sz,col,jit)=>{g.computeBoundingBox();tint(g,col,jit,rr);g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,rr()*6.28,0)),new THREE.Vector3(sx,sy,sz)));out.push(g)};
 const jitter=g=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+(Math.sin(x*5.1+z*3.7+y*2.3)*.5+Math.sin(x*11+y*7)*.25)*.18;p.setXYZ(i,x*n,y,z*n)}g.computeVertexNormals();return g};
 if(type===0){place(new THREE.CylinderGeometry(.18,.3,3.2,6),0,1.6,0,1,1,1,0x4a3826,.2);
  for(let i=0;i<5;i++){const r=2.1-i*.38,h=2.8;place(jitter(new THREE.ConeGeometry(r,h,9,2)),0,2.6+i*1.45,0,1,1,1,i%2?0x2a5a2c:0x23502a,.35)}}
 else if(type===1){place(new THREE.CylinderGeometry(.22,.38,3.6,6),0,1.8,0,1,1,1,0x5a4630,.2);
  const sp=[[0,5.4,0,2.7],[1.5,4.4,.6,2.0],[-1.4,4.6,-.5,2.1],[.3,6.6,-.3,1.8]];for(const q of sp)place(jitter(new THREE.IcosahedronGeometry(q[3],2)),q[0],q[1],q[2],1,.85,1,[0x4f8a3a,0x5c9a40,0x3f7a34,0x69a84a][R(0,4)],.4)}
 else{place(new THREE.CylinderGeometry(.08,.14,5,5),0,2.5,0,1,1,1,0x6b5a40,.2);place(jitter(new THREE.ConeGeometry(1.2,6.5,8,2)),0,5.2,0,1,1,1,0x2f6a34,.3)}
 return out}
function forestGeo(seed){const rr=rnd(seed),parts=[];const nT=13;
 for(let i=0;i<nT;i++){const ty=rr()<.45?0:(rr()<.7?1:2);const tp=treeParts(ty,rr);const sc=.8+rr()*.7,x=rr()*34,z=(rr()-.5)*L;const m=new THREE.Matrix4().compose(new THREE.Vector3(x,0,z),new THREE.Quaternion(),new THREE.Vector3(sc,sc*(.9+rr()*.3),sc));for(const g of tp){g.applyMatrix4(m);parts.push(g)}}
 return mergeG(parts)}
const FOR_G=[11,23,37].map(forestGeo);const mForest=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,envMapIntensity:.7});
const chunks=[];
for(let i=0;i<NCH;i++){
 const g=new THREE.Group();
 const gr=new THREE.Mesh(gGround,sandMat);gr.position.y=-0.05;gr.receiveShadow=true;g.add(gr);
 const rd=new THREE.Mesh(gRoad,roadMat);rd.receiveShadow=true;g.add(rd);const mk=new THREE.Mesh(gMark,markMat);mk.position.y=.012;mk.receiveShadow=true;mk.renderOrder=1;g.add(mk);
 for(const sx of [-1,1]){const sh=new THREE.Mesh(gSh,shMat);sh.position.set(sx*(RWX(sx)+.7),0.01,0);sh.receiveShadow=true;g.add(sh)}
 {const on=new THREE.Mesh(gRoad,roadMat);on.position.x=-(RW/2+3+RW/2);on.receiveShadow=true;g.add(on);const om=new THREE.Mesh(gMark,markMat);om.position.set(-(RW/2+3+RW/2),.012,0);om.renderOrder=1;g.add(om);
  const md=new THREE.Mesh(gMed,shMat);md.position.set(-(RW/2+1.5),.03,0);md.receiveShadow=true;g.add(md);
  const jb=new THREE.Mesh(gJer,mJer);jb.position.set(-(RW/2+1.5),.45,0);jb.castShadow=true;jb.receiveShadow=true;g.add(jb);
  const rl=new THREE.Mesh(gRail,mRail);rl.position.set(-(RW/2+1.5),1.0,0);g.add(rl)}
 const wt=new THREE.Mesh(gWater,seaMat);wt.position.y=.03;wt.visible=false;g.add(wt);
 const c={g,n:-99,gr,wt,palms:[],lamps:[],blds:[],hills:[],mins:[],rails:[],rocks:[],forests:[]};
 for(const sx of [-1,1]){
  const p=new THREE.Group();g.add(p);c.palms.push({m:p,sx});const fm=new THREE.Mesh(FOR_G[0],mForest);fm.castShadow=true;g.add(fm);c.forests.push({m:fm,sx});
  const l=new THREE.Group();const po=new THREE.Mesh(gPole,mPole);const ar=new THREE.Mesh(gArm,mPole);ar.position.set(-sx*1.5,9,0);const lm=new THREE.Mesh(gLamp,mLampE);lm.position.set(-sx*2.8,8.9,0);l.add(po,ar,lm);g.add(l);c.lamps.push({m:l,sx});
  for(let k=0;k<4;k++){const b=new THREE.Mesh(bgeo(2,2,3),BARR.conc);b.castShadow=true;g.add(b);const co=new THREE.Mesh(gUnit,cornM),u1=new THREE.Mesh(gUnit,unitM),u2=new THREE.Mesh(gTank,tankM);b.add(co,u1,u2);c.blds.push({m:b,sx,k,co,u1,u2})}
  const h=new THREE.Mesh(gHill,mHill);g.add(h);c.hills.push({m:h,sx});
  {const ex=sx*(RWX(sx)+1.9);const rail=new THREE.Mesh(gRail,mRail);rail.position.set(ex,.62,0);rail.castShadow=true;g.add(rail);const NP=15,posts=new THREE.InstancedMesh(gPost,mRail,NP),mt=new THREE.Matrix4();for(let q=0;q<NP;q++){mt.setPosition(ex,.5,-L/2+(q+.5)*L/NP);posts.setMatrixAt(q,mt)}g.add(posts);c.rails.push({r:rail,p:posts,sx});
   for(let q=0;q<2;q++){const rk=new THREE.Mesh(gRock,mRock);rk.castShadow=true;g.add(rk);c.rocks.push({m:rk,sx})}}
  const mn=makeMinaret();g.add(mn);c.mins.push({m:mn,sx});
 }
 scene.add(g);chunks.push(c);
}
const STS=1800,ST0=900;
const stzOf=k=>k*STS+ST0;
/* city / theme tables */
const CITY=[
 {n:'القاهرة',la:30.04,lo:31.24,th:'cairo'},{n:'الإسكندرية',la:31.20,lo:29.92,th:'alex'},{n:'بورسعيد',la:31.26,lo:32.30,th:'coast'},
 {n:'المنصورة',la:31.04,lo:31.38,th:'delta'},{n:'طنطا',la:30.79,lo:31.00,th:'delta'},{n:'المنيا',la:28.11,lo:30.75,th:'upper'},
 {n:'أسيوط',la:27.18,lo:31.18,th:'upper'},{n:'سوهاج',la:26.56,lo:31.70,th:'upper'},{n:'قنا',la:26.16,lo:32.72,th:'upper'},
 {n:'الأقصر',la:25.69,lo:32.64,th:'luxor'},{n:'أسوان',la:24.09,lo:32.90,th:'aswan'},{n:'الغردقة',la:27.26,lo:33.81,th:'coast'}];
const TH={
 cairo:{city:{bt:['glass','conc','conc'],h:[6,26],dens:.95,mina:0,palm:.1},rural:{g:'field',water:0,hill:.95,palm:.9,house:.1,fog:.0042}},
 alex:{city:{bt:['alex','alex','conc'],h:[4,12],dens:.95,mina:0,palm:.25},rural:{g:'field',water:'sea',ws:1,hill:.95,palm:.95,house:.15,fog:.0034}},
 coast:{city:{bt:['resort','alex'],h:[3,8],dens:.8,mina:0,palm:.4},rural:{g:'field',water:'sea',ws:1,hill:.95,palm:.9,house:.1,fog:.003}},
 delta:{city:{bt:['conc','alex','conc'],h:[3,9],dens:.9,mina:0,palm:.3},rural:{g:'field',water:0,hill:.95,palm:1,house:.3,fog:.0034}},
 upper:{city:{bt:['alex','conc','alex'],h:[2,5],dens:.85,mina:0,palm:.5},rural:{g:'field',water:0,hill:.95,palm:1,house:.35,fog:.003}},
 luxor:{city:{bt:['resort','alex'],h:[2,4],dens:.8,mina:0,palm:.7},rural:{g:'field',water:'nile',ws:1,hill:.95,palm:1,house:.2,fog:.003}},
 aswan:{city:{bt:['resort','alex'],h:[2,4],dens:.75,mina:0,palm:.6},rural:{g:'field',water:'nile',ws:-1,hill:.95,palm:.95,house:.1,fog:.0028}}};
function zoneAt(d){
 if(job){const rel=d-Z0;if(rel<450)return{t:job.fth,c:1,ci:job.fi};if(rel>job.d-800)return{t:job.tth,c:1,ci:job.ti};return{t:rel<job.d*.5?job.fth:job.tth,c:0}}
 return{t:CITY[S.city].th,c:1,ci:S.city}}
function setupChunk(c,n){c.n=n;const r=rnd(n+7);const zc=n*L+L/2;c.g.position.z=-zc;
 const z=zoneAt(zc),T=TH[z.t],cfg=z.c?T.city:T.rural,ru=T.rural;
 c.gr.material=z.c?cityMat:(ru.g==='field'?fieldMat:sandMat);
 if(ru.water){c.wt.visible=true;c.wt.material=ru.water==='sea'?seaMat:nileMat;const near=ru.water==='sea'?70:60,wd=ru.water==='sea'?330:55;c.wt.scale.x=wd;c.wt.position.x=ru.ws*(near+wd/2)}else c.wt.visible=false;
 for(const p of c.palms){const on=r()<(z.c?cfg.palm:ru.palm);p.m.visible=on;p.m.position.set(p.sx*(RWX(p)+5+r()*14),0,(r()-.5)*L);p.m.rotation.y=r()*6;const s=.8+r()*.5;p.m.scale.set(s,s,s)}
 c.lamps.forEach((l,i)=>{l.m.position.set(l.sx*(RWX(l)+1.4),0,(i?-1:1)*L*.25);l.m.rotation.y=l.sx>0?0:Math.PI});
 for(const b of c.blds){let on,tp,fl,wn,dn,x,zz;const wsd=ru.water&&b.sx===ru.ws;
  if(z.c){on=r()<cfg.dens;tp=cfg.bt[R(0,cfg.bt.length)];const f0=cfg.h[0],f1=cfg.h[1];fl=b.k===3?Math.round(f0+(f1-f0)*(.5+r()*.5)):Math.round(f0+r()*(f1-f0)*.4);wn=R(2,5);dn=R(2,5);
   if(b.k===3){x=b.sx*(RWX(b)+(wsd?30:44)+r()*(wsd?14:26));zz=(r()-.5)*L}else{x=b.sx*(RWX(b)+11+wn*3+r()*5);zz=((b.k+.5)/3-.5)*L+(r()-.5)*4;wn=Math.min(wn,4)}}
  else{on=(b.k===0||b.k===3)&&r()<cfg.house;tp=R(0,2)?'alex':'resort';fl=R(1,3);wn=2;dn=2;x=b.sx*(RWX(b)+14+r()*28);zz=(r()-.5)*L}
  b.m.visible=on;if(!on)continue;b.m.geometry=bgeo(wn,dn,fl);b.m.material=BARR[tp];b.m.position.set(x,0,zz);b.m.rotation.y=0;
  {const w=wn*6,d=dn*6,h=fl*3.2;b.co.scale.set(w+.5,.45,d+.5);b.co.position.set(0,h,0);const tall=fl>=4;b.u1.visible=b.u2.visible=true;b.u1.scale.set(w*.28,1.4,d*.25);b.u1.position.set(-w*.25*(r()>.5?1:-1),h+.7,d*.2*(r()>.5?1:-1));b.u2.scale.set(1.5,1.8,1.5);b.u2.position.set(w*.2,h+1.0,-d*.2);if(!tall&&r()<.4)b.u2.visible=false}}
 for(const f of c.forests){f.m.visible=!z.c||r()<.25;f.m.geometry=FOR_G[R(0,3)];f.m.position.set(f.sx*(RWX(f.sx)+(z.c?18:7)+r()*3),0,0);f.m.rotation.y=f.sx<0?Math.PI:0;f.m.scale.z=r()<.5?1:-1}
 for(const rl of c.rails){const on=!z.c;rl.r.visible=rl.p.visible=on}
 for(const rk of c.rocks){const on=!z.c&&r()<.7;rk.m.visible=on;const sc=.5+r()*1.6;rk.m.scale.set(sc*1.3,sc,sc);rk.m.position.set(rk.sx*(RWX(rk)+4+r()*40),0,(r()-.5)*L);rk.m.rotation.y=r()*6}
 for(const h of c.hills){const s=22+r()*45;const wsd=ru.water&&h.sx===ru.ws;h.m.scale.set(s*1.6,s*.5,s);h.m.position.set(h.sx*(120+r()*160),s*.1,(r()-.5)*L);h.m.visible=!z.c&&!wsd&&r()<ru.hill}
 for(const m of c.mins){const on=z.c&&r()<cfg.mina;m.m.visible=on;const s=.9+r()*.6;m.m.scale.set(s,s,s);m.m.position.set(m.sx*(RWX(m)+20+r()*20),0,(r()-.5)*L)}
 if(nearStation(zc)){c.rails.forEach(q=>{if(q.sx===1)q.r.visible=q.p.visible=false});c.rocks.forEach(q=>{if(q.sx===1)q.m.visible=false});c.palms.forEach(p=>{if(p.sx===1)p.m.visible=false});c.forests.forEach(q=>{if(q.sx===1)q.m.visible=false});c.blds.forEach(b=>{if(b.sx===1&&b.k<3)b.m.visible=false});c.mins.forEach(m=>{if(m.sx===1)m.m.visible=false})}
}
function setupAll(){const cn=Math.floor(Z/L);chunks.forEach((c,i)=>setupChunk(c,cn-1+i))}
chunks.forEach((c,i)=>setupChunk(c,i-1));
/* landmarks */
const stone=new THREE.MeshStandardMaterial({color:0xd8b97a,roughness:1,flatShading:true});
const white=new THREE.MeshStandardMaterial({color:0xe9e4d6,roughness:.8});
function lmPyramids(){const g=new THREE.Group();[[0,0,75],[-120,-70,58],[-200,50,40]].forEach(([x,z,s])=>{const p=new THREE.Mesh(new THREE.ConeGeometry(s*1.1,s,4),stone);p.rotation.y=Math.PI/4;p.position.set(x,s/2,z);g.add(p)});
 const sp=new THREE.Mesh(new THREE.BoxGeometry(14,10,30),stone);sp.position.set(-60,5,80);g.add(sp);g.position.x=210;return g}
function lmTower(){const lt=tex(64,256,(g,w,h)=>{g.fillStyle='#d9d6cd';g.fillRect(0,0,w,h);g.strokeStyle='#8f8b80';g.lineWidth=2;for(let i=-8;i<16;i++){g.beginPath();g.moveTo(i*8,0);g.lineTo(i*8+64,h);g.moveTo(i*8+64,0);g.lineTo(i*8,h);g.stroke()}},true);lt.repeat.set(12,6);
 const pts=[[7,0],[4.5,12],[3,30],[2.7,52],[3.4,62],[8,68],[8,78],[4,84],[1.4,98],[.4,120]].map(p=>new THREE.Vector2(p[0],p[1]));
 const m=new THREE.Mesh(new THREE.LatheGeometry(pts,24),new THREE.MeshStandardMaterial({map:lt,roughness:.6,metalness:.2}));
 const g=new THREE.Group();g.add(m);g.position.x=-70;return g}
function lmLighthouse(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(30,9,30),stone);b.position.y=4.5;
 const t1=new THREE.Mesh(new THREE.CylinderGeometry(6,8,18,12),white);t1.position.y=18;const t2=new THREE.Mesh(new THREE.CylinderGeometry(4.5,6,14,12),white);t2.position.y=34;
 const l=new THREE.Mesh(new THREE.CylinderGeometry(3,3,5,12),mLampE);l.position.y=43.5;const cp=new THREE.Mesh(new THREE.ConeGeometry(3.6,4,12),mPole);cp.position.y=48;
 g.add(b,t1,t2,l,cp);g.position.x=62;return g}
function lmLuxor(){const g=new THREE.Group();
 for(const z of [-9,9]){const p=new THREE.Mesh(new THREE.BoxGeometry(7,20,13),stone);p.position.set(0,10,z);g.add(p);const top=new THREE.Mesh(new THREE.BoxGeometry(8,1.2,14),stone);top.position.set(0,20.6,z);g.add(top)}
 const ob=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.9,26,4),stone);ob.rotation.y=Math.PI/4;ob.position.set(-14,13,18);g.add(ob);const pr=new THREE.Mesh(new THREE.ConeGeometry(1.1,2.6,4),new THREE.MeshStandardMaterial({color:0xe8c35b,metalness:.8,roughness:.3}));pr.rotation.y=Math.PI/4;pr.position.set(-14,27.3,18);g.add(pr);
 for(let i=0;i<8;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.3,10,10),stone);c.position.set(-6,5,-30-i*7);g.add(c);const cp=new THREE.Mesh(new THREE.BoxGeometry(3,.8,3),stone);cp.position.set(-6,10.4,-30-i*7);g.add(cp)}
 g.position.x=30;return g}
function lmFelucca(side){const g=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(0,9);sh.lineTo(4.5,.4);const sailM=new THREE.MeshStandardMaterial({color:0xf5f1e6,side:THREE.DoubleSide,roughness:.9});
 for(let i=0;i<4;i++){const b=new THREE.Group();const h=new THREE.Mesh(new THREE.BoxGeometry(1.4,.7,6),new THREE.MeshStandardMaterial({color:0x6b4a2b,roughness:.9}));h.position.y=.4;const s=new THREE.Mesh(new THREE.ShapeGeometry(sh),sailM);s.rotation.y=Math.PI/2;s.position.set(0,1,-1);b.add(h,s);b.position.set(side*(70+(i%2)*14),0.1,-i*45+30);b.rotation.y=(Math.random()-.5)*.5;g.add(b)}return g}
const lmGroups=[];
function clearLM(){while(lmGroups.length){scene.remove(lmGroups.pop())}}
function addLM(th,dz){const gs=[];if(th==='cairo'){gs.push(lmPyramids(),lmTower())}else if(th==='alex')gs.push(lmLighthouse());else if(th==='luxor'){gs.push(lmLuxor(),lmFelucca(1))}else if(th==='aswan'){gs.push(lmFelucca(-1))}
 for(const g of gs){g.position.z=-dz;scene.add(g);lmGroups.push(g)}}


/* ---------- gas stations ---------- */
const stPrice=k=>+(1.9+((k*37)%7)*0.1).toFixed(1);
function nearStation(zc){const k=Math.round((zc-ST0)/STS);return k>=0&&Math.abs(zc-stzOf(k))<L}
const stRed=new THREE.MeshStandardMaterial({color:0xd32f2f,roughness:.45,metalness:.3});
const stWhite=new THREE.MeshStandardMaterial({color:0xf3f3f3,roughness:.6});
const stDark=new THREE.MeshStandardMaterial({color:0x1d1f23,roughness:.5,metalness:.4});
const stGlow=new THREE.MeshStandardMaterial({color:0xfff4cf,emissive:0xfff0b0,emissiveIntensity:1.3});
const apTex=tex(128,512,(g,w,h)=>{noise(g,w,h,'#6d6c70',40,2500);g.fillStyle='#e8c11a';g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);g.fillStyle='rgba(255,255,255,.55)';for(let y=20;y<h;y+=64)g.fillRect(w/2-2,y,4,28)});
const station=new THREE.Group();scene.add(station);
function sbox(w,h,d,m,x,y,z,cast){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=!!cast;b.receiveShadow=true;station.add(b);return b}
const apron=new THREE.Mesh(new THREE.PlaneGeometry(7.4,46),new THREE.MeshStandardMaterial({map:apTex,roughness:.95}));apron.rotation.x=-Math.PI/2;apron.position.set(10.6,.03,0);apron.receiveShadow=true;station.add(apron);
sbox(1.6,.22,9,stWhite,12.5,.11,0);
for(const pz of [-2.5,2.5]){sbox(.7,1.8,.6,stRed,12.5,1.1,pz,true);sbox(.5,.4,.62,stDark,12.5,1.5,pz);sbox(.2,.5,.2,stDark,12.15,1.0,pz)}
sbox(7.5,.5,10,stWhite,12.5,6.0,0,true);sbox(7.6,.55,10.1,stRed,12.5,6.45,0,true);sbox(7,.08,9.5,stGlow,12.5,5.7,0);
for(const px of [11.2,13.8])for(const pz of [-4,4])sbox(.4,5.8,.4,stWhite,px,2.9,pz,true);
// shop
const shopFront=tex(256,128,(g,w,h)=>{g.fillStyle='#223';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#bfe3f2');gr.addColorStop(1,'#6a9bb8');g.fillStyle=gr;g.fillRect(8,30,w-16,70);g.fillStyle='#d32f2f';g.fillRect(0,0,w,26);g.fillStyle='#fff';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('Jana Market  ☕',w/2,20)});
const shopM=new THREE.MeshStandardMaterial({map:shopFront,roughness:.4});
const shop=new THREE.Mesh(new THREE.BoxGeometry(8,4.6,16),[stWhite,shopM,stWhite,stWhite,stWhite,stWhite]);shop.position.set(20,2.3,0);shop.castShadow=true;shop.receiveShadow=true;station.add(shop);
// pylon price sign
const pyM=[stWhite,stWhite,stWhite,stWhite,null,null];
const pyTex=tex(256,256,(g,w,h)=>{g.fillStyle='#d32f2f';g.fillRect(0,0,w,h)});
const pyMat=new THREE.MeshBasicMaterial({map:pyTex});pyM[4]=pyMat;pyM[5]=pyMat;
function drawPy(price){const g=pyTex.image.getContext('2d');g.fillStyle='#d32f2f';g.fillRect(0,0,256,256);g.fillStyle='#ffd23f';g.fillRect(0,0,256,92);g.fillStyle='#111';g.font='bold 62px sans-serif';g.textAlign='center';g.fillText('⛽ جانا',128,70);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.fillText('بنزين',128,140);g.font='bold 64px sans-serif';g.fillText(price+' ج',128,214);g.font='20px sans-serif';g.fillText('للـ 1%',128,244);pyTex.needsUpdate=true}
sbox(.4,12,.4,stDark,15.5,6,-26,true);
const pySign=new THREE.Mesh(new THREE.BoxGeometry(3.4,3.4,.3),pyM);pySign.position.set(15.5,12.8,-26);station.add(pySign);
for(const pz of [-20,20])sbox(.2,7,.2,stDark,7.3,3.5,pz).castShadow=false;
for(const pz of [-20,20])sbox(.9,.15,.4,stGlow,7.3,7,pz);
// hose
const hose=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,6),stDark);hose.visible=false;scene.add(hose);
// approach signs
const signs=[1000,500,200].map(d=>{const t=tex(256,128,(g,w,h)=>{g.fillStyle='#1a4fa0';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('⛽ محطة وقود',w/2,56);g.font='bold 44px sans-serif';g.fillText(d+' م',w/2,106)});
 const m=new THREE.Group();const board=new THREE.Mesh(new THREE.PlaneGeometry(4.4,2.2),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));board.position.y=4.4;const p1=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,3.4,6),mPole);p1.position.set(-1.6,1.7,0);const p2=p1.clone();p2.position.x=1.6;m.add(board,p1,p2);scene.add(m);return{m,d}});
let stK=-1,fueling=false,lastSt=-1,camSide=1,payAcc=0;
function placeStation(){const z=stzOf(stK);station.position.z=-z;pySign.position.z=-26;drawPy(stPrice(stK).toFixed(1));signs.forEach(s=>{s.m.position.set(8.2,0,-(z-s.d))})}

/* ---------- truck ---------- */
const truck=new THREE.Group();scene.add(truck);
const paint=new THREE.MeshPhysicalMaterial({color:0xc62828,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.06});
const chrome=new THREE.MeshStandardMaterial({color:0xdadde2,metalness:1,roughness:.18});
const dark=new THREE.MeshStandardMaterial({color:0x17181b,roughness:.8,metalness:.3});
const tire=new THREE.MeshStandardMaterial({color:0x151515,roughness:.95});
const hub=new THREE.MeshStandardMaterial({color:0xb9bdc4,metalness:.9,roughness:.3});
const glass=new THREE.MeshStandardMaterial({color:0x1d3552,metalness:.9,roughness:.08,transparent:true,opacity:.38,depthWrite:false});
const lightM=new THREE.MeshStandardMaterial({color:0xfffbe6,emissive:0xfff3b0,emissiveIntensity:1.6});
const brakeM=new THREE.MeshStandardMaterial({color:0x661111,emissive:0xff1111,emissiveIntensity:.15});
function box(w,h,d,m,x,y,z,par,cast){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=cast!==false;b.receiveShadow=true;(par||truck).add(b);return b}
const glassD=new THREE.MeshPhysicalMaterial({color:0x0b1622,metalness:.1,roughness:.04,clearcoat:1,envMapIntensity:1.6,transparent:true,opacity:.88});
const amber=new THREE.MeshStandardMaterial({color:0xffa000,emissive:0xff8a00,emissiveIntensity:.5});
const sil=new THREE.MeshStandardMaterial({color:0x8d9299,metalness:.9,roughness:.35});
const cabShape=new THREE.Shape();
[[-3.2,.95],[-3.2,2.5],[-3.08,2.62],[-2.86,4.02],[-2.7,4.16],[-.2,4.16],[-.05,4.0],[-.05,.95]].forEach((p,i)=>i?cabShape.lineTo(p[0],p[1]):cabShape.moveTo(p[0],p[1]));
const cabGeo=new THREE.ExtrudeGeometry(cabShape,{depth:2.3,bevelEnabled:true,bevelThickness:.1,bevelSize:.1,bevelSegments:3,curveSegments:8});
cabGeo.rotateY(-Math.PI/2);cabGeo.translate(1.15,0,0);
const cabBody=new THREE.Mesh(cabGeo,paint);cabBody.castShadow=true;truck.add(cabBody);
// windshield
{const w=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.46),glassD);const ang=Math.atan2(.14*0+(4.0-2.64),(-2.86+3.08));w.position.set(0,3.33,-2.99);w.rotation.x=-(Math.PI/2-Math.atan2(1.4,.22));w.rotation.x=Math.atan2(-.22,1.4)*-1;w.rotation.set(-.155,0,0);truck.add(w)}
// side windows + door lines + handles
for(const sx of [-1,1]){
 const sh=new THREE.Shape();sh.moveTo(-2.9,2.75);sh.lineTo(-2.78,3.95);sh.lineTo(-1.1,3.95);sh.lineTo(-1.1,2.75);sh.closePath();
 const g=new THREE.ShapeGeometry(sh);const m=new THREE.Mesh(g,glassD);m.rotation.y=sx>0?Math.PI/2:-Math.PI/2;m.position.x=sx*1.262;truck.add(m);
 box(.02,1.9,.04,dark,sx*1.255,3.0,-1.05);box(.02,1.9,.04,dark,sx*1.255,3.0,-2.95);box(.02,.04,1.9,dark,sx*1.255,2.1,-2.0);
 box(.05,.07,.3,chrome,sx*1.27,2.5,-1.25);
 box(.5,.1,.7,dark,sx*1.3,.95,-2.0);box(.45,.08,.6,sil,sx*1.3,1.4,-2.0);
 // mirrors
 box(.06,.06,.55,dark,sx*1.5,3.0,-2.75);box(.05,.62,.32,dark,sx*1.78,3.0,-2.75);box(.02,.55,.26,glassD,sx*(1.78-.03*sx*-1)+0,3.0,-2.75);
 // fenders over front wheels
 const fe=new THREE.Mesh(new THREE.CylinderGeometry(.74,.74,.55,24,1,true,0,Math.PI),paint);fe.rotation.z=Math.PI/2;fe.rotation.y=0;fe.position.set(sx*1.15,.55,-2.3);fe.rotation.set(0,0,Math.PI/2);fe.scale.set(1,1,1);fe.castShadow=true;truck.add(fe);
 // headlight cluster
 const hl=new THREE.Mesh(new THREE.SphereGeometry(.2,14,10),lightM);hl.scale.set(1.5,1,.45);hl.position.set(sx*.95,1.55,-3.3);truck.add(hl);
 box(.55,.32,.06,chrome,sx*.95,1.55,-3.27);const hl2=new THREE.Mesh(new THREE.SphereGeometry(.2,14,10),lightM);hl2.scale.set(1.5,1,.45);hl2.position.set(sx*.95,1.55,-3.31);truck.add(hl2);
 box(.28,.12,.06,amber,sx*1.07,1.27,-3.28);box(.18,.12,.06,lightM,sx*.78,1.27,-3.28);
 // exhaust stacks + tanks
 const ex=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,3.4,10),chrome);ex.position.set(sx*1.38,2.7,-.2);ex.castShadow=true;truck.add(ex);
 const ex2=new THREE.Mesh(new THREE.CylinderGeometry(.14,.1,.35,10),sil);ex2.position.set(sx*1.38,4.45,-.2);truck.add(ex2);
 const tk=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,1.9,18),chrome);tk.rotation.x=Math.PI/2;tk.position.set(sx*1.15,.82,.35);tk.castShadow=true;truck.add(tk);
 for(const dz of [-.55,.55]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.415,.415,.07,18),dark);b.rotation.x=Math.PI/2;b.position.set(sx*1.15,.82,.35+dz);truck.add(b)}
 // roof marker lights
 box(.14,.08,.06,amber,sx*.95,4.28,-2.7,truck,false);
}
// grille, bumper, plate, logo
box(1.5,1.05,.12,dark,0,1.7,-3.32);for(let i=0;i<6;i++)box(1.46,.05,.14,chrome,0,1.3+i*.17,-3.35);
box(.4,.4,.05,chrome,0,1.65,-3.4);
box(2.5,.5,.3,paint,0,.98,-3.3);box(2.62,.28,.34,chrome,0,.7,-3.38);box(1.0,.2,.04,new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.5}),0,.95,-3.5);
for(const sx of [-1,1])box(.2,.14,.06,lightM,sx*.95,.7,-3.56,truck,false);
// roof deflector and light bar
{const sh=new THREE.Shape();sh.moveTo(-2.7,4.16);sh.lineTo(-2.5,5.0);sh.lineTo(-.6,5.05);sh.lineTo(-.3,4.16);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:2.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});g.rotateY(-Math.PI/2);g.translate(1.05,0,0);const d=new THREE.Mesh(g,paint);d.castShadow=true;truck.add(d)}
box(1.4,.1,.12,dark,0,4.25,-2.65,truck,false);for(let i=0;i<4;i++)box(.18,.08,.04,amber,-.5+i*.33,4.25,-2.72,truck,false);
// chassis
box(1.5,.35,15.2,dark,0,.72,5.2);box(1.2,.5,1.6,dark,0,1.0,1.0);box(2.0,.12,1.6,sil,0,1.18,2.0);
for(const sx of [-1,1]){box(.08,.5,5.2,dark,sx*1.2,.6,6.5)}
// air lines
box(.05,.05,3.0,dark,-.3,1.0,-0.4,truck,false);
// trailer
const trTex=tex(512,256,(g,w,h)=>{g.fillStyle='#1f6fb5';g.fillRect(0,0,w,h)});
const trMat=new THREE.MeshStandardMaterial({map:trTex,roughness:.55,metalness:.2});
const trCap=new THREE.MeshStandardMaterial({color:0xcfd2d6,roughness:.6,metalness:.3});
const trailer=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.9,12),[trMat,trMat,trCap,dark,trCap,trMat]);trailer.position.set(0,2.75,8);trailer.castShadow=true;trailer.receiveShadow=true;truck.add(trailer);
for(const sx of [-1,1])box(.06,.5,11.6,chrome,sx*1.33,1.2,8);
for(const sx of [-1,1])for(const dz of [-6,6]){box(.14,2.9,.14,sil,sx*1.3,2.75,8+dz)}
for(const sx of [-1,1]){box(.05,.14,11.6,sil,sx*1.31,1.35,8,truck,false);box(.12,.12,.06,amber,sx*1.32,1.8,2.4,truck,false);box(.12,.12,.06,amber,sx*1.32,1.8,8,truck,false);box(.12,.12,.06,amber,sx*1.32,1.8,13.6,truck,false)}
// rear doors, latches, underrun bar, plate
box(2.5,2.8,.06,dark,0,2.75,14.02,truck,false);box(.04,2.7,.04,sil,0,2.75,14.06,truck,false);for(const sx of [-.6,.6]){box(.05,2.2,.05,chrome,sx,2.75,14.08,truck,false);box(.14,.06,.06,chrome,sx,1.6,14.1,truck,false);box(.14,.06,.06,chrome,sx,3.9,14.1,truck,false)}
box(2.4,.22,.2,sil,0,.9,14.1);box(.7,.2,.03,new THREE.MeshStandardMaterial({color:0xf4f4f4,roughness:.5}),0,1.25,14.1,truck,false);
// mudguards behind wheel groups + landing gear
for(const z of [12.0,13.3,14.6])for(const sx of [-1,1])box(.5,.5,.03,dark,sx*1.4,.55,z-.15*0,truck,false);
for(const sx of [-1,1]){box(.1,1.0,.1,sil,sx*.9,1.0,4.0);}
box(2.2,.12,1.4,dark,0,1.3,2.6);

function drawTrailer(col,name){if(window.__trm)window.__trm.color.set(col);trMat.map.image.getContext('2d');const g=trMat.map.image.getContext('2d'),w=512,h=256;g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,0.13)';for(let x=0;x<w;x+=16)g.fillRect(x,0,6,h);g.fillStyle='#fff';g.font='bold 54px sans-serif';g.textAlign='center';g.direction='rtl';g.fillText('جانا للنقل',w/2,105);g.font='bold 40px sans-serif';g.fillText(name,w/2,175);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,215,w,10);trMat.map.needsUpdate=true}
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
const dash=new THREE.Mesh(new THREE.BoxGeometry(2.3,.5,.9),dark);dash.position.set(0,2.55,-2.85);truck.add(dash);interior.push(dash);

window.__tw=[];window.__trm=null;
(function loadTruckGLB(){if(!window.makeGLTF||!window.TDATA)return;
 const ld=window.makeGLTF(ren);
 ld.parse(window.truckBuf(),'',gl=>{
  const m=gl.scene;const old=truck.children.slice();
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.envMapIntensity=1.0;if(o.material.transmission){o.material.transmission=0;o.material.transparent=true;o.material.opacity=.55}}}
   if(/^(wheel|trailer_wheel)_/.test(o.name)&&!o.isMesh)window.__tw.push(o);
   if(o.name==='trailer_mesh'&&o.material){window.__trm=o.material}});
  const bx=new THREE.Box3().setFromObject(m);
  const holder=new THREE.Group();holder.add(m);
  m.position.set(-(bx.min.x+bx.max.x)/2,-bx.min.y,-bx.min.z);
  holder.rotation.y=Math.PI;holder.position.z=(bx.max.z-bx.min.z)-4.4;
  for(const c of old)c.visible=false;
  window.__dm=[];m.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.name!=='trailer_mesh'){const mt=o.material;if(!mt.__oc){mt.__oc=mt.color.clone();mt.__or=mt.roughness}window.__dm.push(mt)}});
  truck.add(holder);window.__tg=holder;window.__tbx=bx;
 },e=>console.error('glb',e));
})();
const hlS=[];for(const sx of [-1,1]){const l=new THREE.SpotLight(0xfff0cf,0,120,.55,.5,1.2);l.position.set(sx*.95,1.5,-3.4);l.target.position.set(sx*.4,.2,-48);truck.add(l,l.target);hlS.push(l)}
truck.traverse(o=>{if(o.isMesh)o.receiveShadow=true});

const DIRTC=new THREE.Color(0x5b4630);let _dl=-1;
function applyDirt(){const d=S.dirt||0;if(Math.abs(d-_dl)<.01)return;_dl=d;(window.__dm||[]).forEach(mt=>{mt.color.copy(mt.__oc).lerp(DIRTC,Math.min(.75,d*.8));if(mt.__or!==undefined)mt.roughness=Math.min(1,mt.__or+d*.4)})}
setInterval(applyDirt,400);
/* gate */
function mkGate(){const gate=new THREE.Group();gate.visible=false;scene.add(gate);
const gPostG=new THREE.BoxGeometry(.5,9,.5);const mGate=new THREE.MeshStandardMaterial({color:0xf5b400,roughness:.5,metalness:.3});
const gp1=new THREE.Mesh(gPostG,mGate);gp1.position.set(-6.5,4.5,0);const gp2=gp1.clone();gp2.position.x=6.5;
const gBan=new THREE.Mesh(new THREE.BoxGeometry(14,2.6,.4),new THREE.MeshStandardMaterial({color:0x222,roughness:.6}));gBan.position.set(0,8.4,0);
gate.add(gp1,gp2,gBan);return gate}
const gate=mkGate(),gateIn=mkGate();
function gateText(city,gate){const t=tex(512,128,(g,w,h)=>{g.fillStyle='#173a24';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 60px sans-serif';g.textAlign='center';g.direction='rtl';g.fillText(city,w/2,82)});const m=new THREE.MeshBasicMaterial({map:t});if(gate.userData.face)gate.remove(gate.userData.face);const f=new THREE.Mesh(new THREE.PlaneGeometry(13.5,2.4),m);f.position.set(0,8.4,.22);const f2=f.clone();f2.position.z=-.22;f2.rotation.y=Math.PI;gate.add(f);gate.userData.face=f;if(gate.userData.face2)gate.remove(gate.userData.face2);gate.add(f2);gate.userData.face2=f2}

/* traffic */
const carCols=[0xc62828,0x1565c0,0xf9a825,0xeeeeee,0x2e7d32,0x6a1b9a,0x212121,0xe65100];
const gCar=new THREE.BoxGeometry(1.9,.8,4.3),gCab=new THREE.BoxGeometry(1.7,.65,2.3),gW=new THREE.CylinderGeometry(.36,.36,.25,12);gW.rotateZ(Math.PI/2);
const traffic=[];
function makeCar(){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0xc62828,metalness:.5,roughness:.3});
 const b=new THREE.Mesh(gCar,m);b.position.y=.65;b.castShadow=true;const c=new THREE.Mesh(gCab,glass);c.position.set(0,1.28,.15);const cr=new THREE.Mesh(new THREE.BoxGeometry(1.7,.06,2.3),m);cr.position.set(0,1.62,.15);
 const tl=new THREE.Mesh(new THREE.BoxGeometry(1.5,.15,.05),brakeM);tl.position.set(0,.8,2.17);
 g.add(b,c,cr,tl);for(const x of [-.95,.95])for(const z of [-1.4,1.4]){const w=new THREE.Mesh(gW,tire);w.position.set(x,.36,z);g.add(w)}
 g.userData.m=m;scene.add(g);return g}
function placeCar(t,ahead){const cy=zoneAt(Z+ahead).c;if(t.on){t.x=-(RW/2+3+RW/2)+[-3.6,0,3.6][R(0,3)];t.v=-(cy?10+Math.random()*8:16+Math.random()*10);t.g.rotation.y=Math.PI}else{t.x=[-3.6,0,3.6][R(0,3)];t.v=(cy?9+Math.random()*8:13+Math.random()*10)}t.z=Z+ahead+Math.random()*150;t.g.userData.m.color.setHex(carCols[R(0,8)])}
for(let i=0;i<9;i++){const t={g:makeCar()};placeCar(t,60+i*45);traffic.push(t)}
for(let i=0;i<8;i++){const t={g:makeCar(),on:true};placeCar(t,80+i*50);traffic.push(t)}

/* ---------- game state ---------- */
/* ---- post: HDR target + bloom + grade ---- */
let post=!!(ren.capabilities.isWebGL2&&(ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float')));
let rtS=null,rtA=null,rtB=null;
const fsScene=new THREE.Scene(),fsCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mBright=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:VS,depthTest:false,depthWrite:false,toneMapped:false,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85,1.7,l),1.);}'});
const mBlur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:VS,depthTest:false,depthWrite:false,toneMapped:false,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}'});
const mComp=new THREE.ShaderMaterial({uniforms:{t:{value:null},b:{value:null},bi:{value:.55},vig:{value:.28},nt:{value:0}},vertexShader:VS,depthTest:false,depthWrite:false,fragmentShader:'uniform sampler2D t,b;uniform float bi,vig;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*bi;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.08);vec2 q=vUv-.5;c*=1.-vig*dot(q,q)*2.2;gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
const fsQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mBright);fsQuad.frustumCulled=false;fsScene.add(fsQuad);
function mkRT(w,h,ms){return new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:ms,depthBuffer:!!ms,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter})}
function fsPass(m,target){fsQuad.material=m;ren.setRenderTarget(target);ren.setViewport(0,0,target?target.width:cv.width,target?target.height:cv.height);ren.render(fsScene,fsCam)}
function sizePost(){if(!post)return;const W=cv.width,H=cv.height;try{if(rtS)rtS.dispose();if(rtA)rtA.dispose();if(rtB)rtB.dispose();rtS=mkRT(W,H,lowq?0:4);rtA=mkRT(Math.max(2,W>>2),Math.max(2,H>>2),0);rtB=mkRT(Math.max(2,W>>2),Math.max(2,H>>2),0)}catch(e){post=false}}
function resize(){const s=$('s'),w=s.clientWidth,h=s.clientHeight;ren.setPixelRatio(PR);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();sizePost()}
window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe($('s'));resize();
const camIc=['cam','cabv','frontv'];$('cam').innerHTML=ic('cam',24);$('cam').onclick=()=>{view=(view+1)%3;$('cam').innerHTML=ic(camIc[view],24)};$('snd').innerHTML=ic('spk',24);

function mirrorView(cm,sx,vx,vy,vw,vh){
 cm.position.set(X+sx*1.9,3.0,-Z-2.4);cm.lookAt(X+sx*3.2,2.2,-Z+40);
 ren.setViewport(vx,vy,vw,vh);ren.setScissor(vx,vy,vw,vh);ren.setScissorTest(true);ren.clear();ren.render(scene,cm);ren.setScissorTest(false)}

function update(dt){
 const nk=Math.max(0,Math.ceil((Z-ST0-60)/STS));if(nk!==stK){stK=nk;placeStation()}
 const onAp=Math.abs(Z-stzOf(stK))<23;
 const sFuel=S.fuel>0?1:0;
 // speed
 if(k.gas&&S.fuel>0)V+=9*TK().ac*(1-(job?.3*job.tons/TK().cap:0))*(1-V/42)*dt;else V-=1.3*dt;
 if(k.brake)V-=17*dt;
 const off=Math.abs(X)>RW/2+.3&&!(onAp&&X>0);if(off){V-=10*dt;if(V>16)V-=(V-16)*dt*2}
 V=Math.max(0,Math.min(40*TK().vm*(1-(S.dmg||0)*.004),V));
 const st=(k.wh!==undefined?k.wh:(k.r?1:0)-(k.l?1:0));steer+=(st-steer)*Math.min(1,dt*7);
 X+=steer*dt*(2.2+V*.2);X=Math.max(-RW/2-.9,Math.min(onAp?10.6:RW/2+4,X));if(fueling)V=0;
 yaw+=(-steer*.06-yaw)*Math.min(1,dt*5);
 Z+=V*dt;
 S.dirt=Math.min(1,(S.dirt||0)+V*dt*.00006*(1+WX*2.5));if(S.fuel>0)S.fuel=Math.max(0,S.fuel-V*dt*PERM*TK().fc*(1+(job?job.tons/60:0)));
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
  if(dx<1.55&&dz+2.2>front&&dz-2.2<rear&&cool<=0){S.dmg=Math.min(100,(S.dmg||0)+4+Math.max(0,V-t.v)*.7);crash();V=Math.min(V,t.v*.55);cool=1.3;shake=.5;X+=(X>=t.x?1:-1)*.8}
 }
 if(shake>0)shake=Math.max(0,shake-dt);
 // chunks
 const cn=Math.floor(Z/L);
 for(const c of chunks){if(c.n<cn-1){setupChunk(c,c.n+NCH)}}
 // wheels
 const sp=V*dt/.55;for(const w of wheels)w.rotation.x-=sp;for(const w of window.__tw)w.rotation.x-=sp*.8;
 for(const f of fronts)f.rotation.y=-steer*.38;
 steerG.rotation.z=-steer*1.2;
 for(const b of brakes)b.material=k.brake?brakeOn:brakeM;
}
const brakeOn=new THREE.MeshStandardMaterial({color:0xff2020,emissive:0xff1010,emissiveIntensity:1.6});

let frz=false,frzP=null,frzQ=null,envLast=1;
function camUpdate(dt){
 if(frz&&!frzP){frzP=cam.position.clone();frzQ=cam.quaternion.clone()}
 const tx=X,tz=-Z;
 const shk=shake>0?(Math.random()-.5)*.35*shake:0;
 const fov=62+V*.35;if(Math.abs(cam.fov-fov)>.2){cam.fov=fov;cam.updateProjectionMatrix()}
 if(view===0){
  camSide+=((Math.abs(Z-stzOf(stK))<45?-1:1)-camSide)*Math.min(1,dt*2);cam.position.set(tx+6.5*camSide+shk,7+shk,tz+23);cam.lookAt(tx-.5,2.4,tz-10);
 }else if(view===1){
  cam.position.set(tx-.62+shk,3.3+shk*.5,tz-1.35);cam.lookAt(tx-.5+steer*0.5,3.1,tz-40);
 }else{
  cam.position.set(tx+shk*.5,2.0+shk*.3,tz-4.2);cam.lookAt(tx+steer*1.2,1.7,tz-45);
 }
 truck.position.set(tx,0,tz);truck.rotation.y=yaw;truck.rotation.z=steer*.012;
 interior.forEach(o=>o.visible=view===1);
 sun.position.set(tx+SUNDIR.x*70,SUNDIR.y*70,tz+SUNDIR.z*70);sun.target.position.set(tx,0,tz+5);
 sky.position.copy(cam.position);
 sunS.position.set(cam.position.x+SUNDIR.x*800,SUNDIR.y*800,cam.position.z-SUNDIR.z*0+SUNDIR.z*800);
 const tt=performance.now()/1000;
 for(const c of clouds){const a=c.userData.a+tt*.004;c.position.set(cam.position.x+Math.cos(a)*c.userData.r,c.userData.h,cam.position.z+Math.sin(a)*c.userData.r)}

 {const sh=Math.sin((TOD-.25)*6.2832),day=Math.min(1,Math.max(0,(sh+.15)/.5)),dsk=day*day*(3-2*day),w=Math.exp(-Math.pow(sh/.28,2));
  sun.intensity=3.4*dsk;sun.color.setRGB(1,.94-.3*w,.84-.5*w);hemi.intensity=.2+.4*dsk;moon.intensity=1.1*(1-dsk);moon.position.set(X+30,60,-Z-40);
  scene.backgroundIntensity=.03+.97*dsk;
  const ef=.13+.87*dsk;if(Math.abs(ef-envLast)>.01){envLast=ef;scene.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial){const m=o.material;if(m.userData.e0===undefined)m.userData.e0=m.envMapIntensity;m.envMapIntensity=m.userData.e0*ef}})}
  scene.fog.color.setRGB(.04+.58*dsk+.25*w,.06+.62*dsk+.05*w,.11+.69*dsk-.08*w);
  const nl=1-dsk;for(const l of hlS)l.intensity=nl>.3?700*nl:0;
  sunS.visible=dsk>.2;ren.toneMappingExposure=.9+.2*dsk;sun.intensity*=1-.65*WX;hemi.intensity*=1-.25*WX;scene.fog.color.lerp(new THREE.Color(.36,.4,.45).multiplyScalar(.25+.75*dsk),Math.min(1,WX*.8))}
 if(frz){cam.position.copy(frzP);cam.quaternion.copy(frzQ)}
}

/* ---------- weather ---------- */
let WX=0,WXt=0,wxT=70;const RN=1400,rPos=new Float32Array(RN*6),rOff=new Float32Array(RN*3);
for(let i=0;i<RN;i++){rOff[i*3]=(Math.random()-.5)*46;rOff[i*3+1]=Math.random()*26;rOff[i*3+2]=-Math.random()*60+8}
const rGeo=new THREE.BufferGeometry();rGeo.setAttribute('position',new THREE.BufferAttribute(rPos,3));
const rainM=new THREE.LineSegments(rGeo,new THREE.LineBasicMaterial({color:0xcfdcf0,transparent:true,opacity:.0,depthWrite:false,fog:false}));rainM.frustumCulled=false;rainM.renderOrder=5;scene.add(rainM);
const roadR0=roadMat.roughness,roadC0=roadMat.color.clone();
function weatherUpdate(dt){
 wxT-=dt;if(wxT<=0){WXt=WXt>0?0:(Math.random()<.65?.5+Math.random()*.5:0);wxT=WXt>0?60+Math.random()*60:100+Math.random()*120;if(WXt>0)toast('بدأت تمطر');else if(WX>.3)toast('المطر وقف')}
 WX+=(WXt-WX)*Math.min(1,dt*.35);if(WX<.005&&WXt===0)WX=0;
 rainM.visible=WX>.02;
 const wet=Math.min(1,WX*1.6);roadMat.roughness=roadR0*(1-.62*wet);roadMat.color.copy(roadC0).multiplyScalar(1-.35*wet);
 if(!rainM.visible)return;
 rainM.material.opacity=Math.min(.55,WX*.7);rainM.position.set(cam.position.x,cam.position.y-8,cam.position.z);
 const sp=34*dt,dz=V*dt;
 for(let i=0;i<RN;i++){let y=rOff[i*3+1]-sp,z=rOff[i*3+2]+dz;if(y<0){y+=26;rOff[i*3]=(Math.random()-.5)*46}if(z>8)z-=60;rOff[i*3+1]=y;rOff[i*3+2]=z;
  const o=i*6,x=rOff[i*3];rPos[o]=x;rPos[o+1]=y;rPos[o+2]=z;rPos[o+3]=x;rPos[o+4]=y+.9+V*.02;rPos[o+5]=z-V*.04-.1}
 rGeo.attributes.position.needsUpdate=true}
/* ---------- HUD & jobs ---------- */
const hav=(a,b)=>{const t=Math.PI/180,dl=(b.la-a.la)*t,dn=(b.lo-a.lo)*t,x=Math.sin(dl/2)**2+Math.cos(a.la*t)*Math.cos(b.la*t)*Math.sin(dn/2)**2;return 6371*2*Math.asin(Math.sqrt(x))};
function offers(){const idx=[];for(let i=0;i<CITY.length;i++)if(i!==S.city)idx.push(i);
 for(let i=idx.length-1;i>0;i--){const j=R(0,i+1);[idx[i],idx[j]]=[idx[j],idx[i]]}
 const o=[];for(let q=0;q<3;q++){const ti=idx[q],f=CITY[S.city],t=CITY[ti];const km=hav(f,t);const tn=R(4,TK().cap+1);const d=Math.max(1200,Math.min(6500,Math.round(km*10/50)*50));
  o.push({fi:S.city,ti,fth:f.th,tth:t.th,from:f.n,to:t.n,cargo:CARGO[R(0,10)],d,tons:tn,pay:Math.round(d/5*(.45+tn/28)/10)*10+R(0,5)*10,t:Math.round(d/19)+25})}
 return o}
function show(h){const m=$('m');m.innerHTML=strip(h);m.style.display='flex';paused=true}
function hide(){$('m').style.display='none';paused=false;last=performance.now()}
function mapView(){
 const px=c=>((c.lo-25)/10*300).toFixed(1),py=c=>((31.9-c.la)/8*190+6).toFixed(1);
 let s='<svg viewBox="0 0 300 200" width="320" height="213" style="border-radius:12px;background:#e6d5a6"><rect width="300" height="9" fill="#2a78a8"/><polygon points="'+((32.5-25)/10*300)+',60 '+((33.7-25)/10*300)+',110 '+((35-25)/10*300)+',170 300,185 300,60" fill="#2a78a8"/>';
 const nile=[[31.24,30.04],[31.2,29],[30.8,28.1],[31.18,27.18],[31.7,26.56],[32.72,26.16],[32.64,25.69],[32.9,24.09]].map(p=>px({lo:p[0]})+','+py({la:p[1]})).join(' ');
 s+='<polyline points="'+nile+'" fill="none" stroke="#2a78a8" stroke-width="3"/><polyline points="'+px({lo:31.24})+','+py({la:30.04})+' '+px({lo:29.92})+','+py({la:31.2})+'" fill="none" stroke="#2a78a8" stroke-width="2"/><polyline points="'+px({lo:31.24})+','+py({la:30.04})+' '+px({lo:32.3})+','+py({la:31.26})+'" fill="none" stroke="#2a78a8" stroke-width="2"/>';
 CITY.forEach((c,i)=>{const cur=i===S.city;s+='<circle cx="'+px(c)+'" cy="'+py(c)+'" r="'+(cur?6:3.5)+'" fill="'+(cur?'#f5b400':'#c0392b')+'" stroke="#000" stroke-width="1"/><text x="'+px(c)+'" y="'+(+py(c)-7)+'" font-size="10" text-anchor="middle" fill="#111" font-weight="700">'+c.n+'</text>'});
 return s+'</svg>'}
function menu(msg){
 setupAll();clearLM();gate.visible=false;gateIn.visible=false;
 const of=offers();
 const cc=CITY[S.city];
 let h='<h2>🚛 '+cc.n+' — اختار شحنة</h2><p>'+(msg||'')+'</p><p>💰 '+S.money+' جنيه · ⛽ '+Math.round(S.fuel)+'% · 😴 '+Math.round(S.tired)+'%</p>';
 of.forEach((j,i)=>{h+='<button data-j="'+i+'" data-ti="'+j.ti+'">'+j.cargo+' '+j.tons+' طن إلى '+j.to+' · '+j.d+' م · '+j.pay+' جنيه · '+j.t+' ث</button>'});
 const need=Math.ceil((100-S.fuel)*FUELCOST);
 h+='<div class="row"><button class="g" data-f="1">'+ic('fuel',15)+' بنزين ('+need+')</button><button class="g" data-r="1">'+ic('coffee',15)+' قهوة (40)</button><button class="g" data-r="2">'+ic('bed',15)+' نوم (120)</button><button class="g" data-wa="1">🧽 غسيل ('+Math.ceil((S.dirt||0)*100)+'%)</button><button class="g" data-sh="1">🚚 الشاحنات</button><button class="g" data-mp="1">'+ic('map',15)+' الخريطة</button>'+((S.dmg||0)>1?'<button class="g" data-w="1">'+ic('wrench',15)+' ورشة ('+Math.ceil(S.dmg*5)+')</button>':'')+'</div>';
 show(h);
 $('m').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(b.dataset.wa){if((S.dirt||0)<.03){menu('الشاحنة نضيفة ✨');return}const c=Math.ceil((S.dirt||0)*80);if(S.money<c){menu('فلوسك مش كفاية للغسيل ('+c+')');return}S.money-=c;S.dirt=0;save();menu('غسلت الشاحنة 🧽 ('+c+' جنيه)');return}
  if(b.dataset.sh){const own=S.own||[0];let t='<h2>🚚 معرض الشاحنات</h2><p>شاحنتك: '+TK().n+' · '+TK().cap+' طن</p><p>💰 '+S.money+' جنيه</p>';
   TRUCKS.forEach((x,i)=>{const o=own.includes(i);t+='<button data-bt="'+i+'" class="'+((S.tk||0)===i?'g':'')+'">'+x.n+' · '+x.cap+' طن · سرعة '+Math.round(x.vm*100)+'% · '+(o?((S.tk||0)===i?'مستخدمة':'استخدم'):x.p+' جنيه')+'</button>'});
   show(t+'<button class="g" id="bk">رجوع</button>');
   $('m').querySelectorAll('button[data-bt]').forEach(c=>c.onclick=()=>{const i=+c.dataset.bt;S.own=S.own||[0];if(!S.own.includes(i)){if(S.money<TRUCKS[i].p){menu('فلوسك مش كفاية لـ '+TRUCKS[i].n);return}S.money-=TRUCKS[i].p;S.own.push(i)}S.tk=i;save();menu('بقت شاحنتك: '+TRUCKS[i].n+' 🚛')});
   $('bk').onclick=()=>menu();return}
  if(b.dataset.mp){show('<h2>🗺 الخريطة</h2>'+mapView()+'<button class="g" id="bk">رجوع</button>');$('bk').onclick=()=>menu();return}
  if(b.dataset.w){const c=Math.ceil(S.dmg*5);if(S.money<c){menu('فلوسك مش كفاية للورشة');return}S.money-=c;S.dmg=0;save();menu('الشاحنة زي الجديدة 🔧');return}
  if(b.dataset.f){const c=Math.min(S.money,need);S.fuel=Math.min(100,S.fuel+c/FUELCOST);S.money-=c;save();menu(c<need?'فلوسك مش كفاية لتعبئة كاملة':'تم التعبئة ✅');return}
  if(b.dataset.r){const co=b.dataset.r==='1'?40:120;if(S.money<co){menu('فلوسك مش كفاية للراحة');return}S.money-=co;S.tired=b.dataset.r==='1'?Math.max(0,S.tired-35):0;save();menu(b.dataset.r==='1'?'شربت قهوة وارتحت شوية ☕':'نمت كويس 🛏 ');return}
  if(S.fuel<5){menu('البنزين خلص، عبّي الأول ⛽');return}
  job=of[+b.dataset.j];Z0=Z;tleft=job.t;lastZone='';
  drawTrailer(TCOL[R(0,TCOL.length)],job.cargo);
  gateText('وصلت '+job.to,gate);gate.position.set(0,0,-(Z+job.d));gate.visible=true;
  gateText('مرحباً بك في '+job.to,gateIn);gateIn.position.set(0,0,-(Z0+job.d-800));gateIn.visible=true;
  clearLM();addLM(job.fth,Z0+150);addLM(job.tth,Z0+job.d-120);
  setupAll();hide();
  if(!started){started=true;requestAnimationFrame(loop)}});
}

/* ---- engine sound (WebAudio, synthesized) ---- */
let AC=null,eo1,eo2,eg,ef,wg,wf;
function audioInit(){if(AC||!SND)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();
 eg=AC.createGain();eg.gain.value=0;ef=AC.createBiquadFilter();ef.type='lowpass';ef.frequency.value=420;
 eo1=AC.createOscillator();eo1.type='sawtooth';eo2=AC.createOscillator();eo2.type='square';const g2=AC.createGain();g2.gain.value=.35;
 eo1.connect(ef);eo2.connect(g2);g2.connect(ef);ef.connect(eg);eg.connect(AC.destination);eo1.start();eo2.start();
 const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const ns=AC.createBufferSource();ns.buffer=nb;ns.loop=true;wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=600;wg=AC.createGain();wg.gain.value=0;ns.connect(wf);wf.connect(wg);wg.connect(AC.destination);ns.start()}catch(e){AC=null}}
function sndUpdate(){if(!AC)return;if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
 const gears=[0,6,12,19,27,35],gi=Math.min(5,gears.findIndex((g,i)=>V<(gears[i+1]||99)));const lo=gears[gi],hi=gears[gi+1]||45;
 const th=k.gas&&S.fuel>0&&!paused?1:0;const rpm=750+((V-lo)/(hi-lo))*1500*(gi?1:.9)+th*260+(V<1?th*500:0);
 const f=rpm/60*1.5;eo1.frequency.setTargetAtTime(f,t,.05);eo2.frequency.setTargetAtTime(f*.5,t,.05);
 ef.frequency.setTargetAtTime(380+rpm*.25+th*200,t,.08);
 eg.gain.setTargetAtTime(paused||!SND||fueling?(fueling?.025:0):.05+th*.045,t,.1);
 wg.gain.setTargetAtTime(paused||!SND?0:Math.min(.09,V*.0028),t,.15);wf.frequency.setTargetAtTime(400+V*28,t,.2)}
function crash(){if(!AC||!SND)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.35);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.45)}
['pointerdown','keydown'].forEach(e=>window.addEventListener(e,audioInit,{once:false,passive:true}));
$('snd').onclick=()=>{SND=!SND;$('snd').innerHTML=ic(SND?'spk':'spkoff',24);if(SND)audioInit()};
let hudT=0,lastZone='',toastT=0,nap=0,tt=0;
function toast(t){const e=$('toast');e.textContent=strip(t);e.style.opacity=1;toastT=3}
const dbc=$('db'),dg=dbc.getContext('2d'),P2={};
function dIc(n,x,y,sz,col,lw){const p=P2[n]||(P2[n]=ICONS[n].split(' M').map((t,i)=>new Path2D((i?'M':'')+t)));dg.save();dg.translate(x-sz/2,y-sz/2);dg.scale(sz/24,sz/24);dg.strokeStyle=col;dg.lineWidth=lw||2;dg.lineCap='round';dg.lineJoin='round';p.forEach(q=>dg.stroke(q));dg.restore()}
function dial(cx,cy,R,a0,a1,mx,step,major,lab,redFrom,val,sm){
 const rg=dg.createRadialGradient(cx,cy-R*.2,R*.1,cx,cy,R);rg.addColorStop(0,'#1c2128');rg.addColorStop(1,'#07090c');
 dg.fillStyle=rg;dg.beginPath();dg.arc(cx,cy,R,0,7);dg.fill();
 const bz=dg.createLinearGradient(cx-R,cy-R,cx+R,cy+R);bz.addColorStop(0,'#e8ecf2');bz.addColorStop(.5,'#6b727c');bz.addColorStop(1,'#cfd5dd');
 dg.strokeStyle=bz;dg.lineWidth=R*.07;dg.beginPath();dg.arc(cx,cy,R,0,7);dg.stroke();
 for(let v=0;v<=mx+.1;v+=step){const f=v/mx,an=a0+(a1-a0)*f,mj=v%major===0,r1=R*(mj?.78:.84),r2=R*.92;dg.strokeStyle=redFrom!=null&&v>=redFrom?'#ff4d3d':'#d8dde5';dg.lineWidth=mj?(sm?2:3):1.5;dg.beginPath();dg.moveTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);dg.lineTo(cx+Math.cos(an)*r2,cy+Math.sin(an)*r2);dg.stroke();
  if(mj&&lab){dg.fillStyle='#aab2bd';dg.font=(sm?'bold 15px':'bold 19px')+' sans-serif';dg.textAlign='center';dg.textBaseline='middle';dg.fillText(lab(v),cx+Math.cos(an)*R*.62,cy+Math.sin(an)*R*.62)}}
 const fa=a0+(a1-a0)*Math.max(0,Math.min(1,val/mx));
 dg.save();dg.translate(cx,cy);dg.rotate(fa);dg.shadowColor='rgba(255,60,30,.7)';dg.shadowBlur=8;dg.fillStyle='#ff5a3c';dg.beginPath();dg.moveTo(-R*.12,-2.2);dg.lineTo(R*.86,-1);dg.lineTo(R*.86,1);dg.lineTo(-R*.12,2.2);dg.closePath();dg.fill();dg.restore();
 const hb=dg.createRadialGradient(cx,cy,0,cx,cy,R*.1);hb.addColorStop(0,'#f2f4f7');hb.addColorStop(1,'#59606a');dg.fillStyle=hb;dg.beginPath();dg.arc(cx,cy,R*.09,0,7);dg.fill()}
function dashDraw(){const W=dbc.width,H=dbc.height;dg.clearRect(0,0,W,H);
 // base plate
 const pl=dg.createLinearGradient(0,0,0,H);pl.addColorStop(0,'rgba(8,10,14,0)');pl.addColorStop(.45,'rgba(8,10,14,.5)');pl.addColorStop(1,'rgba(8,10,14,.72)');
 const kmh=V*3.6;
 // small gauges: fuel (left) rest (right), sweep 180 over the top
 dial(118,166,70,Math.PI*1.08,Math.PI*1.92,100,25,50,v=>v===0?'E':v===100?'F':'',null,S.fuel,true);
 dial(W-118,166,70,Math.PI*1.08,Math.PI*1.92,100,25,50,v=>v===0?'!':v===100?'OK':'',null,100-S.tired,true);
 dIc('fuel',118,190,24,S.fuel<15?'#ff4d3d':'#7ee2a8',2.2);dIc('bed',W-118,190,24,S.tired>75?'#ff4d3d':'#7fb8ff',2.2);
 // main speedometer
 dial(W/2,140,100,Math.PI*.75,Math.PI*2.25,140,10,20,v=>String(v),110,kmh,false);
 dg.textAlign='center';dg.textBaseline='middle';dg.fillStyle='#fff';dg.font='bold 34px sans-serif';dg.fillText(String(Math.round(kmh)),W/2,158);dg.fillStyle='#8f98a4';dg.font='bold 13px sans-serif';dg.fillText('KM/H',W/2,180);
 const gr=V<1?'N':String(1+Math.min(5,Math.floor(V/6.5)));dg.fillStyle='#ffb000';dg.font='bold 20px sans-serif';dg.fillText(gr,W/2,108);
 const dm=(S.dmg||0);dIc('wrench',W/2-34,214,20,dm>60?'#ff4d3d':dm>20?'#ffb000':'#7a828c',2.2);
 dg.fillStyle='#262b33';dg.fillRect(W/2-18,212,52,5);dg.fillStyle=dm>60?'#ff4d3d':'#ffb000';dg.fillRect(W/2-18,212,52*Math.min(1,dm/100),5);
 const hr=Math.floor(TOD*24),mn=Math.floor((TOD*24-hr)*60);dg.fillStyle='#aab2bd';dg.font='bold 14px sans-serif';dg.fillText((hr<10?'0':'')+hr+':'+(mn<10?'0':'')+mn,W/2,46)}

/* steering wheel + minimap */
(function(){const W=document.getElementById('wheel');if(!W)return;let id=null,ang=0;
 const rot=a=>{W.style.transform='rotate('+a+'deg)'};
 function mv(e){const r=W.parentNode.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;let a=Math.atan2(e.clientX-cx,-(e.clientY-cy))*180/Math.PI;a=Math.max(-100,Math.min(100,a));ang=a;k.wh=a/100;rot(a)}
 W.parentNode.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{W.parentNode.setPointerCapture(id)}catch(_){}mv(e)});
 W.parentNode.addEventListener('pointermove',e=>{if(id===e.pointerId)mv(e)});
 const up=e=>{if(id===e.pointerId){id=null;k.wh=undefined;ang=0;W.style.transition='transform .18s';rot(0);setTimeout(()=>W.style.transition='',200)}};
 ['pointerup','pointercancel'].forEach(t=>W.parentNode.addEventListener(t,up));})();
const MM=document.getElementById('mm');const mx=MM&&MM.getContext('2d');
function drawMM(){if(!mx)return;const w=MM.width,h=MM.height;mx.clearRect(0,0,w,h);
 mx.fillStyle='rgba(18,26,20,.72)';mx.beginPath();mx.arc(w/2,h/2,w/2-1,0,7);mx.fill();
 mx.save();mx.beginPath();mx.arc(w/2,h/2,w/2-3,0,7);mx.clip();
 const cx=w/2,by=h*.78;const sc=job?Math.min(1,(h*.62)/Math.max(60,job.d)):.05;
 mx.strokeStyle='#8a9a90';mx.lineWidth=11;mx.beginPath();mx.moveTo(cx,h);mx.lineTo(cx,0);mx.stroke();
 mx.strokeStyle='#3b4a42';mx.lineWidth=9;mx.beginPath();mx.moveTo(cx,h);mx.lineTo(cx,0);mx.stroke();
 mx.setLineDash([5,6]);mx.strokeStyle='#f3f3f3';mx.lineWidth=1;mx.beginPath();mx.moveTo(cx,h);mx.lineTo(cx,0);mx.stroke();mx.setLineDash([]);
 if(job){const rem=Math.max(0,job.d-(Z-Z0));const dy=Math.max(by-h*.62,by-rem*sc);
  mx.strokeStyle='#ff2d2d';mx.lineWidth=3.5;mx.beginPath();mx.moveTo(cx,by);mx.lineTo(cx,dy);mx.stroke();
  mx.fillStyle='#ff2d2d';mx.beginPath();mx.arc(cx,dy,5,0,7);mx.fill();mx.fillStyle='#fff';mx.font='bold 10px sans-serif';mx.textAlign='center';mx.fillText(rem>999?(rem/1000).toFixed(1)+'km':Math.round(rem)+'m',cx,h-6)}
 mx.restore();
 mx.fillStyle='#3da9ff';mx.beginPath();mx.moveTo(cx,by-8);mx.lineTo(cx+6,by+6);mx.lineTo(cx-6,by+4);mx.closePath();mx.fill();
 mx.strokeStyle='rgba(255,255,255,.6)';mx.lineWidth=1.5;mx.beginPath();mx.arc(w/2,h/2,w/2-1,0,7);mx.stroke();}
setInterval(drawMM,120);

function hud(dt){
 if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
 hudT+=dt;if(hudT<.07)return;hudT=0;
 dashDraw();
 let t='<div class="cash">'+ic('coin',18)+'<b>'+Math.round(S.money).toLocaleString('en')+'</b><i>ج</i></div>';
 if(job){const jd=Z-Z0;t+='<div>'+ic('box',15)+strip(job.cargo)+' '+job.tons+'t'+' &larr; '+job.to+'</div><div>'+ic('pin',15)+Math.max(0,Math.round(job.d-jd))+' م &nbsp; '+ic('clock',15)+Math.max(0,Math.round(tleft))+' ث</div>'}
 const sd=stzOf(stK)-Z;if(sd>-30&&sd<1500)t+='<div class="st">'+ic('fuel',15)+'محطة بعد '+Math.max(0,Math.round(sd))+' م</div>';
 $('h').innerHTML=t;
}
function stationLogic(dt){
 const sz=stzOf(stK),pz=Z+.3;
 const near=Math.abs(Z-sz)<23&&X>7.6&&V<1.3&&Math.min(Math.abs(pz-(sz-2.5)),Math.abs(pz-(sz+2.5)))<3.4;
 const price=stPrice(stK);
 const sd=sz-Z;if(sd<400&&sd>0&&lastSt!==stK){lastSt=stK;toast('⛽ محطة وقود على يمينك')}
 if(fueling){
  if(!near){fueling=false}
  else{const d=Math.min(12*dt,100-S.fuel,S.money/price);S.fuel+=d;S.money-=d*price;payAcc+=d*price;
   if(d<=0.0001||S.fuel>=99.99){fueling=false;S.money=Math.round(S.money);toast('✅ تمت التعبئة · دفعت '+Math.round(payAcc)+' جنيه')}}
  if(!fueling){S.money=Math.round(S.money);save();payAcc=0}
 }
 hose.visible=fueling;
 if(fueling){const a=new THREE.Vector3(12.2,1.0,-(sz+(Math.abs(pz-(sz-2.5))<Math.abs(pz-(sz+2.5))?-2.5:2.5)));const b=new THREE.Vector3(X+1.5,.9,-pz);const dv=b.clone().sub(a),len=dv.length();hose.position.copy(a).addScaledVector(dv,.5);hose.scale.set(1,len,1);hose.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dv.normalize())}
 const p=$('stp');
 if(near&&!paused){p.style.display='flex';
  const html=fueling?'<button data-a="stop">'+ic('fuel',18)+' كفاية · '+Math.round(S.fuel)+'% · '+Math.round(S.money)+' ج</button>':'<button data-a="fuel">'+ic('fuel',18)+' عبّي ('+price.toFixed(1)+' ج/%)</button><button data-a="cof">'+ic('coffee',18)+' قهوة (40)</button>'+((S.dmg||0)>1?'<button data-a="rep">'+ic('wrench',18)+' تصليح ('+Math.ceil(S.dmg*4)+')</button>':'');
  if(p.dataset.h!==html){p.dataset.h=html;p.innerHTML=html}
 }else{p.style.display='none';p.dataset.h=''}
}
$('stp').addEventListener('pointerdown',e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;e.preventDefault();
 if(a==='fuel'){if(S.fuel>=99.9){toast('التانك مليان');return}if(S.money<stPrice(stK)){toast('فلوسك مش كفاية');return}fueling=true;payAcc=0;$('stp').dataset.h=''}
 else if(a==='stop'){fueling=false;S.money=Math.round(S.money);save();toast('✅ دفعت '+Math.round(payAcc)+' جنيه');payAcc=0;$('stp').dataset.h=''}
 else if(a==='rep'){const c=Math.ceil(S.dmg*4);if(S.money<c){toast('فلوسك مش كفاية');return}S.money-=c;S.dmg=0;save();toast('🔧 الشاحنة اتصلحت');$('stp').dataset.h=''}
 else if(a==='cof'){if(S.money<40){toast('فلوسك مش كفاية');return}S.money-=40;S.tired=Math.max(0,S.tired-35);save();toast('☕ ارتحت شوية')}});
function logic(dt){
 tt+=dt;TOD=(TOD+dt/480)%1;stationLogic(dt);
 if(S.dmg>=100){const fee=Math.min(S.money,150);S.money-=fee;S.dmg=40;V=0;job=null;save();menu('الشاحنة باظت! ونش سحبك للورشة وأخد '+fee+' جنيه 🔧');return}
 // fatigue
 S.tired=Math.min(100,S.tired+dt*(V>1?.28:.04));
 const T=S.tired;
 if(T>60){X+=Math.sin(tt*.9)*(T-60)/40*1.3*dt}
 if(nap>0){nap-=dt;X+=Math.sin(tt*2)*dt*1.6}
 else if(T>75&&Math.random()<dt*(T-75)/25*.12){nap=.9;toast('😴 غفلت!')}
 else if(T>60&&T-dt*.28<=60)toast('😴 بدأت تتعب، خد استراحة')
 $('nap').style.opacity=nap>0?.96:0;
 $('vg').style.opacity=T>50?Math.min(.85,(T-50)/50*.85)*(.75+.25*Math.sin(tt*2.2)):0;
 if(T>=100){const fee=Math.min(S.money,80);S.money-=fee;S.tired=50;V=0;job=null;save();menu('نمت وانت سايق! لقوك ونقلوك واخدوا '+fee+' جنيه 😴');return}
 // zone toasts + fog
 const zn=zoneAt(Z+60);const key=(zn.c?'c':'r')+zn.t+(zn.ci||'');
 if(key!==lastZone){if(lastZone!==''&&zn.c)toast('🏙 '+CITY[zn.ci].n);lastZone=key}
 const fd=(zn.c?(zn.t==='cairo'?.0045:.0034):TH[zn.t].rural.fog)*(1+2.2*WX);scene.fog.density+=(fd-scene.fog.density)*Math.min(1,dt*.5);
 if(job){tleft-=dt;const jd=Z-Z0;
  if(jd>=job.d-6){const late=tleft<0;const pay=late?Math.round(job.pay/2):job.pay;S.money+=pay;S.jobs++;S.total+=pay;S.city=job.ti;const m=(late?'وصلت متأخر، نص الأجرة: ':'وصلت في الميعاد 🎉 قبضت: ')+pay+' جنيه ('+job.to+')';job=null;save();menu(m);return}}
 if(S.fuel<=0&&V<1){const fee=Math.min(S.money,100);S.money-=fee;S.fuel=20;job=null;save();menu('البنزين خلص! ونش سحبك وأخد '+fee+' جنيه ⛽')}
}
function loop(now){
 requestAnimationFrame(loop);
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(paused){render();return}
 update(dt);weatherUpdate(dt);logic(dt);camUpdate(dt);hud(dt);sndUpdate();render();
 // adaptive quality
 fpsT+=dt;fpsN++;if(fpsT>2.5){const fps=fpsN/fpsT;fpsT=0;fpsN=0;
  if(fps<40&&post&&!lowq){post=false;ren.setRenderTarget(null)}else if(fps<28&&!lowq){post=false;lowq=true;PR=1;resize();nmir=false;$('ml').style.display=$('mr').style.display='none';ren.shadowMap.enabled=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}
}

function render(){
 const W=cv.width,H=cv.height;
 ren.setViewport(0,0,W,H);ren.setScissorTest(false);
 ren.shadowMap.needsUpdate=true;
 if(post&&rtS){ren.setRenderTarget(rtS);ren.setViewport(0,0,rtS.width,rtS.height);ren.clear();ren.render(scene,cam);
  mBright.uniforms.t.value=rtS.texture;fsPass(mBright,rtA);
  mBlur.uniforms.t.value=rtA.texture;mBlur.uniforms.d.value.set(1.6/rtA.width,0);fsPass(mBlur,rtB);
  mBlur.uniforms.t.value=rtB.texture;mBlur.uniforms.d.value.set(0,1.6/rtA.height);fsPass(mBlur,rtA);
  mComp.uniforms.t.value=rtS.texture;mComp.uniforms.b.value=rtA.texture;fsPass(mComp,null);ren.setViewport(0,0,W,H);
 }else{ren.setRenderTarget(null);ren.clear();ren.render(scene,cam)}
 if(nmir){ren.shadowMap.needsUpdate=false;const a=$('ml'),b=$('mr'),s=$('s'),r=s.getBoundingClientRect();
  const f=cv.width/s.clientWidth;
  for(const [el,cm,sx] of [[a,mirL,-1],[b,mirR,1]]){const q=el.getBoundingClientRect();const vx=(q.left-r.left)*f,vw=q.width*f,vh=q.height*f,vy=cv.height-(q.top-r.top)*f-vh;mirrorView(cm,sx,Math.round(vx),Math.round(vy),Math.round(vw),Math.round(vh))}}
}
$('st').onclick=function(){this.remove();camUpdate(0);menu(S.jobs?'أهلا تاني يا معلم! شغلت '+S.jobs+' شحنة':'أهلا يا سواق، ابدأ أول شحنة')};
window.__g={S,get WX(){return WX},set WX(v){WX=v;WXt=v;wxT=999},get cam(){return cam},set freeze(v){frz=v;if(v){frzP=cam.position.clone();frzQ=cam.quaternion.clone()}},get TOD(){return TOD},set TOD(v){TOD=v},get post(){return post},set post(v){post=v},get X(){return X},set X(v){X=v},stzOf,ren,get Z0(){return Z0},setJobIdx:null,get Z(){return Z},set Z(v){Z=v},get job(){return job},k,setView:v=>{view=v},get V(){return V},set V(v){V=v}};
setInterval(save,5000);
camUpdate(0);render();
}
if(!_n)_boot();else for(const k in AS){const i=new Image();i.onload=i.onerror=()=>{if(--_n===0)_boot()};i.src=AS[k];IMG[k]=i}})();
