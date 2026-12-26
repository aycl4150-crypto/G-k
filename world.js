'use strict';
const T=THREE,$=s=>document.getElementById(s),V=(...a)=>new T.Vector3(...a),scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.045,330),canvas=$('view');
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true})}catch(e){$('start').textContent='WebGL 2 açılamadı. Donanım hızlandırmayı etkinleştir.';throw e}
let seed=31;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const {sin,cos,PI,max,min,abs,pow}=Math,R=(a,b)=>a+(b-a)*rand(),clamp=(x,a,b)=>max(a,min(x,b));
scene.fog=new T.FogExp2(0xf2d7be,.016);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const sun=new T.DirectionalLight(0xffdcab,3.22);sun.position.set(29,24,23);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:.2,far:92});sun.shadow.normalBias=.025;sun.shadow.bias=-.00018;
scene.add(sun,new T.HemisphereLight(0xd7e7ff,0xb89a85,1.38));
const sky=new T.Mesh(new T.SphereGeometry(260,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 v;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(v);float h=max(.001,d.y);vec2 p=d.xz/(h+.07)*vec2(1.4,3.);
float n=0.,a=.52;for(int i=0;i<6;i++){n+=noise(p)*a;p=p*2.13+4.1;a*=.49;}
vec3 c=mix(vec3(1.,.756,.51),vec3(.095,.26,.41),smoothstep(-.04,.66,h));c=mix(c,vec3(1.,.9,.8),smoothstep(.47,.82,n)*.83);
float s=max(0.,dot(d,normalize(vec3(29.,24.,23.))));c+=vec3(1.,.65,.31)*(pow(s,9.)*.46+pow(s,250.)*.6+smoothstep(.99975,.99992,s)*3.);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));
scene.add(sky);
const maps={},loads=[];
for(const id of Object.keys(surfaces)){
 let t=new T.Texture(),img=new Image();maps[id]=t;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;
 loads.push(new Promise(resolve=>{img.onload=()=>{t.image=img;t.needsUpdate=true;resolve()};img.onerror=()=>{console.error('texture',id);resolve()}}));
 img.src='data:image/webp;base64,'+surfaces[id]
}
function texture(type,u=1,v=1){let t=maps[type==='wood'?'timber':type];if(!t)t=maps.timber;t.repeat.set(u,v);return t}
const mat=(color,map=null)=>new T.MeshStandardMaterial({color,map,roughness:.92}),stone=mat(0xfffbf2,maps.stone),wood=mat(0xffffff,maps.timber),plaster=mat(0xfff9f2,maps.plaster),roof=mat(0xbb7760,maps.timber),mud=texture('dirt',48,48);
const bark=mat(0xffffff,maps.bark);
for(let m of [bark,wood,stone,plaster]){m.bumpMap=m.map;m.bumpScale=m===stone?.07:.023}
// Project masonry in metres across differently sized and oriented surfaces.
stone.onBeforeCompile=shader=>shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
 #include <uv_vertex>
 vec3 at=position;
 #ifdef USE_INSTANCING
 at=(instanceMatrix*vec4(at,1.)).xyz;
 #endif
 at=(modelMatrix*vec4(at,1.)).xyz;
 vMapUv=vec2(abs(normal.x)>.5?at.z:at.x,abs(normal.y)>.5?at.z:at.y)/vec2(4.95,3.84);
 vBumpMapUv=vMapUv;
`);
const breeze={value:0};
function windy(m,amount){
 m.onBeforeCompile=s=>{s.uniforms.elapsed=breeze;s.vertexShader='uniform float elapsed;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 vec3 w=position;
 #ifdef USE_INSTANCING
 w=instanceMatrix[3].xyz;
 #endif
 transformed.x+=${amount}*uv.y*(sin(elapsed*1.6+w.x*.83+w.z*.4)+.4*sin(elapsed*3.1+w.z));
 `)};
 m.customProgramCacheKey=()=>String(amount);
}

const dark=mat(0x442c21),teal=mat(0x315450),cream=mat(0xe3c696),iron=mat(0x302b27),glaze=mat(0x273339),brass=mat(0xbf8948),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,12),blob=new T.IcosahedronGeometry(1,0),blocks=[];
function add(geo,m,x,y,z,w=1,h=1,d=1){let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.receiveShadow=o.castShadow=true;scene.add(o);return o}
function box(m,...args){return add(cube,m,...args)}
function post(m,x,y,z,r,h){return add(round,m,x,y,z,r,h,r)}
function beam(m,a,b,r){let p=a.clone().lerp(b,.5),o=post(m,p.x,p.y,p.z,r,a.distanceTo(b));o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}
function block(x,z,w,d){blocks.push([x-w/2-.28,x+w/2+.28,z-d/2-.28,z+d/2+.28])}
function height(x,z){let f=clamp((Math.hypot(x,z)-11)/14,0,1);return (1-clamp((z-12)/5,0,1)*clamp((9-abs(x))/3,0,1))*f*(1.1*sin(x*.35)+.85*cos(z*.38)+.65*sin(x*.37+z*.22)+max(0,Math.hypot(x,z)-26)*.072)-.025}
function road(x,z){return abs(x-2.4*sin(z*.24)-.8)}
function paint(geo,colors){geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()}
let land=new T.PlaneGeometry(170,170,222,222).rotateX(-PI/2),pos=land.attributes.position,colors=[];
for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),v=road(x,z);pos.setY(i,height(x,z));let c=new T.Color(0xffe4c2).lerp(new T.Color(0x9a995d),clamp((v-1.3+rand()*.6)*.75,0,1)).multiplyScalar((R(.83,1.2)+.12*sin(x*2+z))*(1-.28*Math.exp(-((v-.83)**2)*12)));colors.push(c.r,c.g,c.b)}
paint(land,colors);let floor=add(land,new T.MeshStandardMaterial({map:mud,bumpMap:mud,bumpScale:.042,vertexColors:true}),0,0,0);floor.castShadow=false;
// Eroded layers of volcanic tuff. A single mesh covers the horizon.
// Recessed gullies are cut into three continuous valley walls.
const ridges=[],rColors=[],ruv=[],indices=[];
function strip(n,m,point,reverse=false){
 const base=ridges.length/3;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  let [x,y,z,l]=point(i*2*PI/n,j/m,j);
  ridges.push(x,y,z);rColors.push(l,l*(.90+.065*sin(y)),l*(.83+.07*cos(y*.73)));ruv.push(i/n*n/14,y*.093);
  let b=base+j*(n+1)+i;if(i<n&&j<m)indices.push(...(reverse?[b,b+1,b+n+1,b+1,b+n+2,b+n+1]:[b,b+n+1,b+1,b+1,b+n+1,b+n+2]))
 }
}
for(let k=0;k<3;k++)strip(560,25,(a,t)=>{
 const p=a+k*1.936,g=.6*sin(5*p)+.3*cos(9*p)+.13*sin(21*p);
 const ribs=abs(sin(24*p+1.6*sin(p*7)+.6*cos(15*p)))**.57;
 const crest=k===0?6.3+5*g+2.7*ribs:12+k*4.2+g*7+2*cos(16*p)+ribs;
 const y=-3+(crest+3)*t,s=sin(y*2.4+.6*cos(a*4)),fold=cos(51*p)+.5*sin(92*p);
 const radius=40+24*k+6*sin(7*p)+15*t**.59-6*ribs+fold*.8+.35*s+12*max(0,t-.88);
 return [radius*cos(a),y,radius*sin(a),.68+.29*ribs+.07*fold+.045*s+.07*cos(y*.95)]
},true);
// Broad joined pedestals; only a few have a separate slab of harder rock.
function outcrop(x,z,r,h,cap){
 const phase=x*.49+z,lean=sin(phase)*.16;
 function profile(a,t){
 const furrow=abs(sin(5*a+phase+.65*cos(3*a)));
 const f=1+.115*sin(3*a+phase)+.075*cos(a*7)+.16*furrow;
 const w=r*f*(.95*(1-t)**1.44+(cap?.19:.034)+.017*sin(t*25));
 const y=t*h+.19*sin(3*a+phase)*t-.3;
 return [x+w*cos(a)+lean*r*t,y,z+.78*w*sin(a),.77+.19*furrow+.065*cos(3*y)+.055*sin(8*a)]
 }
 strip(32,20,(a,t)=>profile(a,t));
 const width=cap?.33:.034;
 strip(32,5,(a,t,j)=>{
 let b=profile(a,1),f=r*width*[.48,1,1.03,.87,.49,0][j]*(1+.14*sin(3*a)+.09*cos(7*a+phase));
 let dx=f*cos(a),dz=.75*f*sin(a);
 return [x+lean*r+dx,b[1]+(cap?1.1:.42)*[-.53,-.16,.07,.33,.58,.72][j]+dx*.125,z+dz,cap?.27+.12*t+.08*cos(a*3):.85]
 })
}
for(let a of [.34,1.52,2.85,4.04,5.65]){
 const cx=39*cos(a),cz=39*sin(a);
 for(let j=-2;j<=2;j++){
 let x=cx-j*4.6*sin(a),z=cz+j*4.6*cos(a);
 outcrop(x,z,6.1+1.4*cos(j+a),9.1+2.7*cos(j*1.29+a)+1.7*sin(j*5+a*3),j===0||j===-1&&a>3)
 }
}
for(let i=0;i<294;i++)rand();
let rangeGeo=new T.BufferGeometry();rangeGeo.setAttribute('position',new T.Float32BufferAttribute(ridges,3));rangeGeo.setAttribute('uv',new T.Float32BufferAttribute(ruv,2));rangeGeo.setIndex(indices);paint(rangeGeo,rColors);
let rangeObj=add(rangeGeo,new T.MeshLambertMaterial({map:maps.tuff,vertexColors:true}),0,0,0);rangeObj.castShadow=false;

// House facade, roof and joinery
// Local painted materials. Use a separate seed to keep the landscape identical.
function painted(draw,w=768,h=480){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');let seed=701;const random=()=>((seed=16807*seed%2147483647)/2147483647);
 draw(g,random);
 const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){let n=(random()-.5)*28;for(let j=0;j<3;j++)d.data[i+j]+=n}g.putImageData(d,0,0);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return mat(0xffffff,t)
}
function surface(m,x,y,z,w,h,angle=0,flat=true){
 const a=add(new T.PlaneGeometry(w,h),m,x,y,z);a.rotation.order='YXZ';a.rotation.set(flat?-PI/2:0,angle,0);a.castShadow=false;return a
}
function letterModel(x,y,z,lying){
 const root=new T.Group();scene.add(root);root.position.set(x,y,z);
 root.rotation.order='YXZ';root.rotation.set(lying?-PI/2:-1.02,lying?-.21:0,0);
 const paper=painted((g,r)=>{
 let gradient=g.createLinearGradient(0,0,260,480);gradient.addColorStop(0,'#dbbf8a');gradient.addColorStop(.6,'#ffefca');gradient.addColorStop(1,'#ceac75');
 g.fillStyle=gradient;g.fillRect(0,0,768,480);
 for(let i=0;i<2000;i++){g.fillStyle='#92603218';g.fillRect(r()*768,r()*480,r()*14,1.5)}
 function panel(pts,color){
 g.fillStyle=color;g.beginPath();for(const [a,b] of pts)g.lineTo(a,b);g.closePath();g.shadowColor='#47290ca0';g.shadowBlur=14;g.shadowOffsetY=6;g.fill();g.strokeStyle='#af875e';g.lineWidth=2;g.stroke()}
 panel([[0,480],[355,184],[413,184],[768,480]],'#ecd6aa');
 panel([[0,0],[768,0],[399,290],[369,290]],lying?'#f1dfb4':'#fff1d4');
 g.fillStyle='#694831';g.font='italic 54px Georgia';g.fillText('Alperen’e',462,416);
 });
 root.add(box(cream,0,0,0,.223,.139,.004));
 const front=surface(paper,0,0,.0023,.223,.139,0,false);root.add(front);
 let wax=mat(0x932d1b);wax.roughness=.39;
 root.add(post(wax,0,-.013,.0045,.015,.005).rotateX(PI/2));
 root.add(add(new T.TorusGeometry(.011,.0017,6,24),mat(0xb64023),0,-.013,.007));
 return root
}
function fillChest(){
 // Blanket, journals, a parcel of field notes and a rolled survey.
 const rug=painted((g,r)=>{
 g.fillStyle='#703426';g.fillRect(0,0,768,480);
 for(let i=0;i<8;i++){g.strokeStyle=i%2?'#e5b776':'#2c4d4b';g.lineWidth=7;g.strokeRect(8+i*8,8+i*8,752-i*16,464-i*16)}
 for(let i=0;i<6;i++){g.save();g.translate(110+i*110,240);g.rotate(.7854);g.fillStyle='#d9b06d';g.fillRect(-38,-38,76,76);g.fillStyle='#77321e';g.fillRect(-26,-26,52,52);g.restore()}
 for(let i=0;i<480;i+=3){g.fillStyle='#28131130';g.fillRect(0,i,768,1)}
 });
 box(rug,2,.337,-8,1.46,.182,.65);
 const ink=mat(0x1e3937),leather=mat(0x63271b),pages=mat(0xd9bc89);
 function book(x,y,z,w,h,d,m){
 box(m,x,y+.006,z,w,.012,d);box(pages,x,y+h/2,z,w-.018,h-.024,d-.018);box(m,x,y+h-.006,z,w,.012,d);
 box(m,x-w/2+.01,y+h/2,z,.023,h,d);
 for(let side of [-1,1])box(brass,x-w/2+.01,y+h/2,z+side*d*.32,.026,h+.002,.009)
 }
 for(let i=0;i<3;i++)book(1.51,.428+i*.064,-8,.394,.064,.51,[leather,dark,ink][i]);
 const diary=painted(g=>{g.fillStyle='#25413d';g.fillRect(0,0,768,480);g.strokeStyle=g.fillStyle='#c8a365';g.lineWidth=3;g.strokeRect(24,24,720,432);g.strokeRect(36,36,696,408);g.textAlign='center';g.font='bold 62px Georgia';g.fillText('T. ÖZTÜRK',384,194);g.font='50px Georgia';g.fillText('1989',384,305)});
 surface(diary,1.522,.621,-8,.34,.44);
 book(1.977,.428,-8,.48,.085,.55,dark);
 book(1.977,.513,-8,.47,.097,.535,leather);
 for(let j=0;j<8;j++)box(j%2?pages:cream,1.98,.613+j*.006,-8,.413,.006,.45).rotation.y=.022*sin(j*3.6);
 for(let dx of [-.166,.166])box(dark,1.98+dx,.661,-8,.006,.004,.456);
 chestLetter=letterModel(1.98,.663,-7.977,true);
 // Vintage camera with metal lens, viewfinder and leather body
 book(2.424,.428,-8.03,.372,.079,.49,ink);
 box(iron,2.42,.57,-7.96,.263,.126,.169);box(mat(0x948975),2.42,.57,-8.027,.27,.129,.044);
 post(iron,2.42,.643,-7.94,.068,.036);post(brass,2.42,.664,-7.94,.064,.006);post(iron,2.42,.673,-7.94,.058,.014);post(mat(0x203b4a),2.42,.681,-7.94,.042,.004);
 box(glaze,2.426,.64,-8.026,.06,.012,.027);post(iron,2.51,.64,-8.026,.022,.012);
 const photo=painted((g,r)=>{g.fillStyle='#ffefd4';g.fillRect(0,0,768,480);g.fillStyle='#c6bb9f';g.fillRect(32,32,704,390);for(let i=0;i<12;i++){g.beginPath();let x=80+i*52;g.moveTo(x-48,398);g.lineTo(x,70+r()*170);g.lineTo(x+55,398);g.fillStyle=i%2?'#88755e':'#675748';g.fill()}g.fillStyle='#493831';g.fillRect(32,364,704,58)});
 surface(photo,2.43,.508,-8.18,.191,.117,-.09);
 for(let j=0;j<2;j++){
 const x=2.655;post(pages,x,.481+j*.105,-8,.053,.565).rotateX(PI/2);
 for(let s of [-1,1])post(dark,x,.481+j*.105,-8+s*.136,.055,.014).rotateX(PI/2);
 add(new T.TorusGeometry(.032,.005,5,16),cream,x,.481+j*.105,-7.716)
 }
}

let chestLetter;
// Keeper on the lid, sliding bolt and spring catch on the body
const bolt=new T.Group(),buttonPin=new T.Group();
const antique=mat(0x805026),polished=mat(0xd6a458);
polished.metalness=.24;polished.roughness=.43;
const latchParts20=[];function makeLatch(){
 const before=new Set(scene.children);
 scene.add(bolt,buttonPin);
 box(antique,1.897,.568,-7.533,.474,.212,.028);
 box(iron,1.91,.58,-7.509,.398,.071,.019);
 for(let x of [1.69,2.102])for(let y of [.49,.644]){
 post(brass,x,y,-7.509,.01,.018).rotation.x=PI/2;box(dark,x,y,-7.498,.012,.002,.003)
 }
 lid.add(box(antique,.079,-.014,.916,.115,.247,.026));
 lid.add(box(brass,.079,-.13,.947,.116,.114,.065));
 for(let x of [1.765,1.955]){box(antique,x,.58,-7.468,.048,.115,.08);box(brass,x,.58,-7.425,.045,.092,.007)}
 bolt.add(post(polished,1.955,.581,-7.471,.024,.36).rotateZ(PI/2));
 bolt.add(post(antique,1.899,.581,-7.427,.018,.083).rotateX(PI/2));
 bolt.add(post(polished,1.899,.581,-7.381,.043,.021).rotateX(PI/2));
 bolt.add(add(new T.TorusGeometry(.029,.003,6,30),antique,1.899,.581,-7.369));
 box(antique,2.235,.583,-7.523,.124,.142,.03);
 buttonPin.add(post(polished,2.235,.583,-7.485,.051,.054).rotateX(PI/2));
 buttonPin.add(add(new T.TorusGeometry(.036,.0035,6,32),antique,2.235,.583,-7.456));
 for(let i=0;i<8;i++){let a=PI*i/4;buttonPin.add(add(blob,antique,2.235+.02*cos(a),.583+.02*sin(a),-7.454,.006,.013,.004).rotateZ(a-PI/2))}
 for(const o of scene.children)if(!before.has(o)&&o!==bolt&&o!==buttonPin)latchParts20.push(o);
}

const hinge=new T.Group(),lid=new T.Group();scene.add(hinge,lid);hinge.position.set(1.19,0,-2.99);lid.position.set(2,.72,-8.39);
function structure(){
 for(let [x,z,w,d] of [[-.7,-3,3.6,.32],[4.7,-3,3.6,.32],[-2.34,-6,.32,6],[6.34,-6,.32,6],[2,-8.84,9,.32]]){
 box(stone,x,1.45,z,w,3.1,d);block(x,z,w,d)}
 box(stone,2,2.77,-3,1.8,.63,.32);
 for(let x of [1.1,2.9])box(dark,x,1.25,-3,.15,2.55,.42);
 box(dark,2,2.48,-3,1.96,.14,.42);
 hinge.add(box(teal,.81,1.2,0,1.62,2.44,.13));
 for(let j of [.42,1.2])for(let k of [.65,1.78])for(let z of [-.074,.074])hinge.add(box(mat(0x25413e),j,k,z,.65,.98,.04));
 for(let z of [-.15,.15])hinge.add(box(brass,1.43,1.13,z,.24,.06,.11));
 box(cream,2,.012,-2.58,1.85,.12,.75);box(wood,2,2.61,-2.55,2.08,.1,1.05).rotation.x=.17;
 for(let a of [-1,1])beam(dark,V(2+a*.85,2.03,-2.87),V(2+a*.85,2.58,-2.11),.054);
 const parquet=mat(0xcca583,texture('wood',2,2)),wine=mat(0x822c21),gold=mat(0xc69853);
 box(parquet,2,.005,-6,8.5,.085,5.75);
 for(let i=0;i<6;i++)box(dark,-2+i*1.6,2.82,-6,.14,.21,5.65);
 for(let [i,m] of [wine,gold,teal,cream,wine].entries())box(m,2,.052+i*.004,-5.92,3.25-i*.19,.005,3.32-i*.19);
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){box(gold,2+i*.78,.074,-5.92+j*.78,.52,.009,.52).rotation.y=.785;box(teal,2+i*.78,.081,-5.92+j*.78,.32,.009,.32).rotation.y=.785}
 function lamp(x,y,z,power){let light=new T.PointLight(0xffca85,power,6);light.position.set(x,y,z);scene.add(light);return light}
 post(iron,2,2.69,-6,.02,.6);post(brass,2,2.39,-6,.3,.09);
 const bulb=new T.MeshBasicMaterial({color:0xffeaac});post(bulb,2,2.27,-6,.13,.18);lamp(2,2.04,-6,7);
 // Reading desk, calendar and bookcase
 box(wood,-.47,.9,-8.1,2.15,.15,.88);block(-.47,-8.1,2.15,.88);
 for(let x of [-1.35,.39])for(let z of [-8.45,-7.78])box(dark,x,.47,z,.09,.88,.09);
 post(brass,-1.15,1,-8,.18,.06);post(brass,-1.15,1.3,-8,.035,.59);post(teal,-1.15,1.6,-8,.23,.21);post(bulb,-1.15,1.48,-8,.17,.04);lamp(-1.1,1.35,-7.87,2);
 for(let j=0;j<4;j++)box(cream,-.4,.99+j*.009,-8,.55,.007,.38).rotation.y=j*.2;
 box(dark,4.9,1.23,-8.47,1.95,2.4,.3);block(4.9,-8.32,2,.66);
 for(let i=0;i<5;i++){let y=.18+i*.55;box(wood,4.9,y,-8.31,2,.09,.64);
 if(i<4)for(let j=0;j<12;j++){
 let h=R(.26,.44),m=i===2&&[0,3,6,10].includes(j)?mat(0xd52512):[cream,teal,dark][(j+i)%3];
 box(m,4.06+j*.15,y+.04+h/2,-8.22,.133,h,.36);box(brass,4.06+j*.15,y+.12,-8.032,.122,.02,.025)}}
 post(iron,5.32,.49,-4.55,.4,.91);post(dark,5.32,1.82,-4.55,.094,2);post(iron,5.32,.94,-4.55,.44,.09);block(5.32,-4.55,.9,.9);
 // Pendulum clock
 box(dark,-.36,1.94,-8.52,1.12,1.19,.28);let face=document.createElement('canvas');face.width=face.height=384;let pen=face.getContext('2d');
 pen.fillStyle='#e6cb98';pen.beginPath();pen.arc(192,192,183,0,2*PI);pen.fill();pen.fillStyle='#382217';pen.textAlign='center';pen.textBaseline='middle';pen.font='bold 37px Georgia';
 for(let i=1;i<=12;i++){let a=i*PI/6;pen.fillText(i,192+145*sin(a),192-145*cos(a))}
 for(let [i,r] of [[7,103],[12,125]]){pen.lineWidth=i===7?15:7;pen.beginPath();pen.moveTo(192,192);pen.lineTo(192+r*sin(i*PI/6),192-r*cos(i*PI/6));pen.stroke()}
 const dial=new T.CanvasTexture(face);dial.colorSpace=T.SRGBColorSpace;add(new T.PlaneGeometry(1.07,1.07),new T.MeshBasicMaterial({map:dial,transparent:true}),-.36,1.94,-8.37);
 // Chest
 block(2,-8,1.65,.87);
 box(dark,2,.16,-8,1.68,.18,.86);
 for(let x of [1.21,2.79])box(wood,x,.44,-8,.1,.58,.85);
 for(let z of [-8.39,-7.6])box(wood,2,.44,z,1.65,.58,.1);
 lid.add(box(wood,0,.08,.4,1.75,.16,.94));
 for(let x of [-.59,.59]){lid.add(box(brass,x,.086,.4,.09,.19,.96));box(brass,2+x,.44,-7.53,.09,.57,.03)}
 makeLatch();
 fillChest();
 for(let x of [-.88,4.88]){box(dark,x,1.48,-3.19,1.46,1.74,.09);box(bulb,x,1.48,-3.245,1.27,1.58,.06);box(dark,x,1.48,-3.29,.065,1.61,.07);box(dark,x,1.48,-3.29,1.29,.065,.07)}
}

function house(x,z,w,d,main=false){
 let base=height(x,z)-(x<0?1.09:x===18?.51:0),y=base+3.1,front=z+d/2;if(main)structure();else {block(x,z,w,d);
 box(stone,x,base+.05,z,w,5.94,d);}box(plaster,x,y+1.39,z,w+.12,2.96,d+.12);
 for(let b of [y-.14,y+2.81])box(dark,x,b,z,w+.37,.19,d+.37);
 for(let a of [-1,1]){
 let slope=.34,l=(d*.5+.53)/cos(slope);box(roof,x,y+2.94+l*sin(slope)/2,z+a*(d*.5+.53)/2,w+1.05,.18,l).rotation.x=a*slope;
 box(dark,x+a*(w/2-.09),y+1.35,front+.09,.21,2.9,.16);
 let gable=new T.BufferGeometry(),e=d*.5+.17;
 gable.setAttribute('position',new T.Float32BufferAttribute([0,0,-e,0,0,e,0,l*sin(slope),0],3));gable.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));gable.computeVertexNormals();
 add(gable,plaster,x+a*(w/2),y+2.83,z).rotation.y=a===1?PI:0;
 if(!main)for(let side of [-1,1]){
 let sx=x+a*(w*.5+.1),sy=y+1.34,sz=z+side*1.12;
 box(dark,sx,sy,sz,.16,1.8,1.38);box(glaze,sx+a*.1,sy,sz,.06,1.6,1.2);
 box(cream,sx+a*.14,sy,sz,.06,1.6,.045);box(cream,sx+a*.14,sy,sz,.06,.05,1.2)
 }
 }
 box(dark,x,y+2.91,front+.48,w+1.04,.19,.17);box(roof,x,y+3+lTop(d),z,w+1.09,.19,.25);
 box(stone,x+w*.28,y+3.65,z-.5,.65,2.4,.62);box(dark,x+w*.28,y+4.86,z-.5,.82,.16,.8);
 for(let a of [-1,0,1])for(let level of [0,1]){
 let X=x+a*w*.32,Y=base+1.62+2.86*level,Z=front+.13;
 if(a===0&&!level){if(!main){box(dark,X,base+1.23,Z,1.6,2.55,.23);box(teal,X,base+1.17,Z+.14,1.33,2.42,.12)}continue}
 box(dark,X,Y,Z,1.45,1.84,.14);box(glaze,X,Y,Z+.076,1.24,1.61,.06);box(wood,X,Y-.92,Z+.04,1.67,.13,.33);
 if(!main){box(cream,X,Y,Z+.13,.047,1.61,.05);box(cream,X,Y+.19,Z+.13,1.29,.05,.05)}
 if(main){for(let k of [-1,1]){box(teal,X+k*1.055,Y,Z-.01,.58,1.8,.12);for(let t of [-1,1])box(dark,X+k*1.055,Y+t*.61,Z+.07,.57,.068,.04)}
 box(cream,X,Y,Z+.13,.052,1.61,.055);for(let t of [-.22,.36])box(cream,X,Y+t,Z+.13,1.29,.052,.055)}
 }
}
function lTop(d){return (d/2+.53)*Math.tan(.34)}
house(2,-6,9,6,true);house(-15,-14,7,5);house(18,-18,8,6);house(12,24,8,6);house(-19,15,8,6);
for(let [x,z,w,d] of [[-7,4,9,.46],[8,4,11,.46],[-11.25,-2,.45,12],[13.25,-2,.45,12],[-6.75,-8,9,.45],[9.75,-8,6.85,.45]]){
 box(stone,x,.39,z,w,1.03,d);box(cream,x,.94,z,w+.06,.1,d+.06);block(x,z,w,d)}
for(let x of [-2.5,2.5]){box(stone,x,.7,4,.64,1.61,.64);box(cream,x,1.53,4,.78,.14,.78)}
// Enamel post box with a recessed slot, rain lip and brass address plate
const enamel=painted((g,r)=>{
 let a=g.createLinearGradient(0,0,768,480);a.addColorStop(0,'#3a6460');a.addColorStop(.55,'#204641');a.addColorStop(1,'#14322f');g.fillStyle=a;g.fillRect(0,0,768,480);
 for(let i=0;i<530;i++){g.fillStyle=i%2?'#94603a99':'#f0ca8b55';g.fillRect(r()*768,(i%3?480:0)+(i%3?-1:1)*r()**4*100,1+r()*7,1+r()*4)}
});
box(enamel,2.5,1.21,4.399,.46,.37,.158);
box(iron,2.5,1.288,4.486,.34,.041,.012);
box(enamel,2.5,1.152,4.501,.458,.223,.043);
box(enamel,2.5,1.35,4.501,.458,.086,.043);
for(let a of [-1,1]){
 box(enamel,2.5+a*.192,1.286,4.501,.074,.047,.043);
 box(brass,2.5+a*.207,1.16,4.526,.005,.191,.004);
 for(let h of [1.063,1.369])post(brass,2.5+a*.207,h,4.527,.007,.009).rotateX(PI/2)
}
box(enamel,2.5,1.41,4.426,.503,.03,.24).rotation.x=.105;
box(enamel,2.5,1.326,4.544,.344,.014,.069).rotation.x=.23;
box(brass,2.5,1.164,4.528,.214,.058,.008);
const nameplate=painted(g=>{g.fillStyle='#cfb277';g.fillRect(0,0,768,200);g.fillStyle='#372819';g.font='bold 101px Georgia';g.textAlign='center';g.fillText('ÖZTÜRK',384,136);g.strokeStyle='#623e25';g.lineWidth=6;g.strokeRect(10,10,748,180)},768,200);
surface(nameplate,2.5,1.164,4.533,.21,.056,0,false);
post(brass,2.5,1.09,4.53,.017,.017).rotateX(PI/2);box(iron,2.5,1.09,4.54,.004,.019,.003);
const mail=letterModel(2.5,1.275,4.541,false);
const leaf=document.createElement('canvas');leaf.width=leaf.height=256;let ctx=leaf.getContext('2d');
for(let i=0;i<93;i++){
 let a=R(0,6.28),r=R(5,113);ctx.save();ctx.translate(128+r*cos(a),128+r*sin(a));ctx.rotate(a+.56);ctx.fillStyle='hsl(47 32% '+R(54,98)+'%)';
 ctx.beginPath();ctx.moveTo(0,11);for(let k=0;k<10;k++){let l=k%2?6:12;ctx.lineTo(l*sin(k*PI/5),l*cos(k*PI/5))}ctx.fill();ctx.restore()
}
// Keep a warm colour even in transparent texels when downsampling foliage.
function cutout(c){
 const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 for(let i=0;i<data.length;i+=4)if(data[i+3]===0){data[i]=205;data[i+1]=194;data[i+2]=149}
 const t=new T.DataTexture(new Uint8Array(data.buffer),c.width,c.height);
 t.flipY=true;t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
const leafMap=cutout(leaf),leafMaterial=new T.MeshLambertMaterial({map:leafMap,side:T.DoubleSide,alphaTest:.27}),foliage=new T.InstancedMesh(new T.PlaneGeometry(1,1),leafMaterial,4400),dummy=new T.Object3D();
windy(leafMaterial,.058);
let count=0;
function crown(x,y,z,n,h,s){
 for(let i=0;i<n&&count<4400;i++){let a=i*2.4,d=R(-1,1),r=Math.sqrt(1-d*d)*R(.45,1);
 dummy.position.set(x+s*r*cos(a),y+h*d,z+s*r*sin(a));dummy.rotation.set(R(-1.4,1.4),R(0,6.28),R(0,6.28));dummy.scale.setScalar(R(.62,1.32));dummy.updateMatrix();foliage.setMatrixAt(count,dummy.matrix);
 foliage.setColorAt(count++,new T.Color().setHSL(R(.043,.142),R(.64,.94),R(.27,.52)+d*.08))}
}
for(let i=0;i<48;i++){
 let x=R(-33,33),z=R(-30,30);if(abs(x)<12&&abs(z)<15||road(x,z)<2.6)continue;
 let y=height(x,z),h=R(4,10);post(bark,x,y+h*.44,z,.097,h*.88);block(x,z,.4,.4);crown(x,y+h*.72,z,62,h*.32,.74)
}
const stem=new T.CylinderGeometry(.43,.57,3.65,28,12),sp=stem.attributes.position;
for(let i=0;i<sp.count;i++){let y=sp.getY(i),a=Math.atan2(sp.getZ(i),sp.getX(i)),s=1+.058*sin(a*9+y)+.042*sin(a*13)+.52*pow(clamp(-y/1.84,0,1),6);sp.setXYZ(i,sp.getX(i)*s,y,sp.getZ(i)*s)}
stem.computeVertexNormals();add(stem,bark,-4.8,1.7,.4);block(-4.8,.4,1,1);
for(let i=0;i<12;i++){
 let a=i*2.4,b=V(-4.8+cos(a)*1.15,R(3.1,4.45),.4+sin(a)),p=V(-4.8+cos(a)*R(1.9,3.55),R(4.65,7.4),.4+sin(a)*3);
 beam(bark,V(-4.8,2.4,.4),b,.19);beam(bark,b,p,.1);
 for(let j=0;j<4;j++){let c=p.clone().add(V(R(-1,1),R(-.45,1.1),R(-1,1)));beam(bark,p,c,.04);crown(c.x,c.y,c.z,38,.83,.94)}
}
foliage.count=count;foliage.castShadow=true;foliage.receiveShadow=true;scene.add(foliage);
beam(bark,V(-4.8,3.12,.4),V(-1.55,3.83,1.36),.14);

const swing=new T.Group();swing.position.set(-2.48,3.64,1.1);scene.add(swing);
for(let dx of [-.47,.47])swing.add(post(cream,dx,-1.49,0,.018,3.02));swing.add(box(wood,0,-3,0,1.16,.1,.43));block(-2.48,1.1,1.03,.45);
// A concealed compartment on the house-facing side of the tree.
const shelter=new T.Group(),hatch=new T.Group(),spare=new T.Group();
shelter.position.set(-4.8,1.37,-.09);shelter.rotation.y=PI;scene.add(shelter);
shelter.add(hatch,spare);
const cedar=mat(0xc58e5f,wood.map),patina=mat(0x385953),goldKey=mat(0xe7b250);
function plank(m,x,y,z,w,h,d){let a=box(m,x,y,z,w,h,d);shelter.add(a);return a}
plank(dark,0,.04,0,.364,.69,.08);
plank(cedar,0,.168,.151,.355,.33,.29);
for(let a of [-1,1]){
 plank(patina,a*.117,.376,.16,.291,.032,.395).rotation.z=-a*.56;
 plank(wood,.166*a,-.159,.13,.03,.307,.29)
}
for(let i=0;i<11;i++)plank(cedar,0,.339+i*.009,.15,.348-i*.032,.01,.284);
plank(cedar,0,-.306,.145,.39,.024,.34);
plank(wood,0,-.01,.15,.385,.035,.355);
shelter.add(post(iron,0,.194,.299,.068,.011).rotateX(PI/2));
shelter.add(add(new T.TorusGeometry(.069,.008,6,24),dark,0,.194,.309));
shelter.add(post(cedar,0,.065,.344,.013,.13).rotateX(PI/2));
hatch.position.set(-.168,-.16,.293);hatch.add(box(cedar,.169,0,0,.338,.263,.024));
for(let y of [-.09,.09])hatch.add(post(iron,.015,y,.017,.012,.057));
hatch.add(post(brass,.296,0,.026,.018,.041).rotateX(PI/2));
plank(iron,0,-.16,.05,.29,.264,.018);
plank(cedar,0,-.16,.106,.222,.24,.093);
shelter.add(post(dark,0,-.076,.18,.009,.061).rotateX(PI/2));
spare.add(add(new T.TorusGeometry(.03,.006,8,24),goldKey,0,-.1,.194));
spare.add(post(goldKey,0,-.185,.194,.007,.116));
for(let y of [-.235,-.21])spare.add(box(goldKey,.014,y,.194,.032,.015,.012));
block(-4.8,-.265,.39,.3)
// Rural utility lines
for(let i=0;i<4;i++){let x=9.4,z=-13+i*14;post(dark,x,3.4,z,.116,7.8);block(x,z,.24,.24);box(dark,x,6.9,z,2.1,.13,.14);
for(let dx of [-.83,0,.83]){post(iron,x+dx,7.06,z,.065,.26);
if(i<3)scene.add(new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:20},(_,k)=>V(x+dx,7.17-sin(k*PI/19)*.72,z+14*k/19))),new T.LineBasicMaterial({color:0x332b27})))}}
// Dry stems and seed heads.
const spray=document.createElement('canvas');spray.width=spray.height=256;
let pen=spray.getContext('2d');
for(let j=0;j<49;j++){
 let x=R(14,242),y=R(10,185),b=R(84,172);
 pen.lineWidth=R(1.2,2.4);pen.strokeStyle='hsl(40 28% '+R(49,99)+'%)';pen.beginPath();pen.moveTo(b,260);pen.quadraticCurveTo(.6*b+.4*x,y-12,x,y);pen.stroke();
 if(j%6===0)for(let k=0;k<9;k++){pen.fillStyle='#ffe5ae';pen.beginPath();pen.ellipse(x+sin(k*4)*3,y+k*2.8,1.6,4,k%2?.75:-.85,0,PI*2);pen.fill()}
}
let fieldMat=new T.MeshLambertMaterial({map:cutout(spray),side:T.DoubleSide,alphaTest:.16});
windy(fieldMat,.093);let grass=new T.InstancedMesh(new T.PlaneGeometry(1,1),fieldMat,18000),ng=0;
for(let i=0;i<12800;i++){let x=R(-23,23),z=R(-18,23),v=road(x,z);
 if(z<-2.6&&z>-9.2&&x>-2.8&&x<6.7||v<R(1.3,2.35)||x>-3.6&&x<6.7&&z<4.5&&z>-3.6)continue;
 let h=R(.16,.44)*(.9+.4*sin(x*1.83+z)*cos(z)),c=new T.Color().setHSL(R(.092,.165),R(.34,.78),R(.32,.62));
 for(let j=0;j<2&&ng<18000;j++){dummy.position.set(x,height(x,z)+h*.435,z);dummy.rotation.set(0,i*2.399+j*1.57,0);dummy.scale.set(.43,h,1);dummy.updateMatrix();grass.setMatrixAt(ng,dummy.matrix);grass.setColorAt(ng++,c)}
}
grass.count=ng;grass.receiveShadow=true;scene.add(grass);
const litter=new T.InstancedMesh(new T.CircleGeometry(1,5),new T.MeshLambertMaterial({side:T.DoubleSide}),880);
for(let i=0;i<880;i++){
 let a=R(0,6.28),r=R(.4,7.7),x=-4.8+r*cos(a),z=.4+r*sin(a);
 dummy.position.set(x,height(x,z)+.015,z);dummy.rotation.set(-PI*.49,R(-.1,.1),a);dummy.scale.set(R(.025,.073),R(.022,.061),1);dummy.updateMatrix();litter.setMatrixAt(i,dummy.matrix);litter.setColorAt(i,new T.Color().setHSL(R(.04,.119),.72,R(.22,.48)))
}
litter.receiveShadow=true;scene.add(litter);

const peb=new T.InstancedMesh(blob,mat(0x8d7766),1500);
for(let i=0;i<1500;i++){let x=R(-20,20),z=R(-20,20),s=R(.009,.056);if(z<-2.6&&z>-9.2&&x>-2.8&&x<6.7)s=0;dummy.position.set(x,height(x,z),z);dummy.scale.set(s,s*.56,s*1.3);dummy.rotation.set(0,i,0);dummy.updateMatrix();peb.setMatrixAt(i,dummy.matrix)}
scene.add(peb);
// Window joinery, stone door mouldings, roof details and pots.
const ivy=mat(0x4d5d25),bloom=mat(0xba2b19);
const fired=mat(0x994929),aged=mat(0x74513e),bronze=mat(0x594738);
const glass=painted((g,r)=>{
 let grad=g.createLinearGradient(0,0,0,480);grad.addColorStop(0,'#15232a');grad.addColorStop(.4,'#45606a');grad.addColorStop(.6,'#b0926d');grad.addColorStop(.65,'#4d4640');grad.addColorStop(1,'#182226');g.fillStyle=grad;g.fillRect(0,0,768,480);
 for(let i=0;i<768;i++){g.fillStyle='rgba(30,38,35,.68)';g.fillRect(i,311-64*sin(i*.007)-r()*29,1,280)}
 for(let k of [-1,1])for(let i=0;i<125;i++){g.fillStyle='rgba(233,215,183,'+(.35+.15*sin(i*.31))+')';g.fillRect(k>0?i:768-i,0,1,480)}
});
glaze.map=glass.map;glaze.color.setHex(0xffffff);glaze.emissiveMap=glass.map;glaze.emissive.setHex(0x7b8587);
const worn=painted((g,r)=>{
 g.fillStyle='#335b57';g.fillRect(0,0,768,480);
 for(let i=0;i<880;i++){g.fillStyle=r()>.5?'#e3cf9512':'#00000018';g.fillRect(r()*768,r()*480,3,r()*190)}
 for(let i=0;i<560;i++){g.fillStyle='#a485569a';g.fillRect(r()*768,480-r()**3*69,r()*11,r()*6)}
});teal.map=worn.map;teal.color.setHex(0xffffff);
for(let y of [1.595,4.455])for(let x of [-.88,2,4.88]){
 if(y<2&&x===2)continue;
 for(let side of [-1,1]){
 let xx=x+side*1.055;
 for(let k=0;k<12;k++)box(teal,xx,y-.76+k*.135,-2.793,.504,.112,.044).rotation.x=-.45;
 for(let k of [-1,1])box(aged,xx+k*.259,y,-2.783,.044,1.82,.055)
 }
 box(dark,x,y+.958,-2.78,1.74,.1,.29);
}
for(let i=0;i<40;i++)box(fired,-2.85+i*.248,6.01,-2.47,.226,.086,.27).rotation.x=.33;
for(let i=0;i<20;i++)box(aged,-2.63+i*.49,5.81,-2.72,.104,.15,.75);
for(let sign of [-1,1]){
 for(let i=0;i<7;i++)box(stone,2+sign*1.06,.177+i*.345,-2.834,.252,.338,.15);
 box(aged,2+sign*4.38,1.48,-2.81,.14,2.95,.13)
}
box(wood,2,2.57,-2.77,2.58,.21,.2);
for(let k=0;k<12;k++)box(fired,.94+k*.193,2.68,-2.55,.18,.074,1.19).rotation.x=.17;
for(let i=0;i<3;i++)box(aged,2,2.812+i*.078,-2.73,2.21-i*.25,.061,.14);
post(bronze,6.1,2.92,-2.66,.052,5.87);
for(let y of [.4,2.65,3.65,5.53])post(iron,6.1,y,-2.66,.066,.09);
for(let x of [-.88,4.88]){
 box(fired,x,.836,-2.57,1.32,.216,.27);box(fired,x,.942,-2.57,1.39,.066,.318);box(dark,x,.973,-2.57,1.3,.023,.26);
 for(let j=0;j<60;j++){
 let X=x+R(-.61,.61),Y=R(.99,1.21),Z=-2.57+R(-.108,.108);
 add(blob,j%5===0?bloom:ivy,X,Y,Z,.081,.085,.089).rotation.z=j;
 }
}
for(let x of [.435,3.55]){
 post(fired,x,.245,-2.364,.246,.52);post(fired,x,.478,-2.364,.28,.093);post(dark,x,.528,-2.364,.229,.027);block(x,-2.364,.51,.51);
 for(let j=0;j<19;j++){
 let tip=V(x+R(-.26,.26),R(.65,1.05),R(-2.6,-2.13));
 beam(ivy,V(x,.53,-2.36),tip,.012);add(blob,ivy,tip.x,tip.y,tip.z,.105,.069,.103);if(j%4===0)add(blob,bloom,tip.x,tip.y+.083,tip.z,.08,.068,.07)
 }
}

// The teacher’s old rooftop antenna, stovepipe and stacked logs.
post(bronze,4.25,7.56,-5.51,.027,2.27);beam(iron,V(3.47,8.58,-5.66),V(5.14,8.58,-5.47),.016);
for(let i=0;i<6;i++)beam(iron,V(3.53+i*.3,8.58,-6.15+i*.055),V(3.53+i*.3,8.58,-5.12+i*.02),.012);
for(let j=0;j<4;j++)for(let i=0;i<6-j;i++){
 let x=7.9+i*.31+j*.155,y=.121+j*.265;
 post(bark,x,y,3.18,.15,.87).rotation.x=PI/2;
 post(aged,x,y,2.74,.13,.013).rotation.x=PI/2
}
block(8.66,3.16,1.87,.87);
const dryIvy=mat(0x73633b),dryBloom=mat(0x6b4226);
// Damage is confined to the 2006 house and its garden.
if(!$('speed11')){
 const chalk=painted((g,r)=>{
  g.fillStyle='#56675b';g.fillRect(0,0,768,480);
  for(let j=0;j<2900;j++){
   const x=r()*768,y=r()*480;
   g.fillStyle=j%2?'#281e1b21':'#baa78c30';g.fillRect(x,y,r()*4,7+r()*150);
   if(j%7)continue;
   let a=j%3?480-r()**3*112:r()**3*48;
   for(let i=0;i<30;i++){g.fillStyle=i%2?'#806042ad':'#b09c7aa6';g.fillRect(x+r()*18,a+r()*23,1+r()*6,2+r()*13)}
  }
 });
 for(const o of [...scene.children,...hinge.children]){
  if(!o.isMesh)continue;
  const {x,y,z}=o.position;
  if(o.parent!==hinge&&(x< -3||x>7||z> -2.05||z< -9.5))continue;
  if(o.material===teal&&(z> -3||o.parent===hinge))o.material=chalk;
  if(o.parent===hinge&&o.material!==brass)o.material=chalk;
  if(o.material===glaze||o.material===plaster||o.material===wood||o.material===stone||o.material===fired||o.material===cream){
   const old=o.material;o.material=old.clone();o.material.color.multiplyScalar(old===glaze?.44:old===stone?.68:.56);o.material.emissive.multiplyScalar(.19)
  }
  if(z> -2.85&&z< -2.68&&abs(x+1.935)<.34&&y<2.55){
   o.rotation.z-=.114;o.position.x+=.114*(y-1.6);o.position.y-=.094;
   if(o.scale.x===.504&&y>1.3&&y<1.59)o.position.y-=.16
  }
  if(o.material===bloom||o.material===ivy){o.material=o.material===bloom?dryBloom:dryIvy;o.scale.multiplyScalar(.64)}
 }
 function patina20(x,y,z,w,h,base){
  const m=painted((g,r)=>{
   g.clearRect(0,0,768,480);
   for(let i=0;i<160;i++){
    const u=r()*768,v=base?480:0,sz=30+110*r();
    g.save();g.translate(u,v);g.scale(.47,1.8);let gd=g.createRadialGradient(0,0,0,0,0,sz);gd.addColorStop(0,base?'#322f1d32':'#37241626');gd.addColorStop(1,'#50391c00');g.fillStyle=gd;g.fillRect(-sz,-sz,sz*2,sz*2);g.restore()
   }
   for(let i=0;i<7;i++){
    let a=r()*768,b=i%2?0:480;
    for(let j=0;j<22;j++){let dx=(r()-.54)*25,dy=(i%2?1:-1)*r()*15;
     g.strokeStyle='#392a1ec2';g.lineWidth=2.8-j*.111;g.beginPath();g.moveTo(a,b);g.lineTo(a+dx,b+dy);g.stroke();a+=dx;b+=dy
    }
   }
  });m.transparent=true;m.depthWrite=false;
  const wall=add(new T.PlaneGeometry(w,h),m,x,y,z);wall.castShadow=false
 }
 for(const x of [-.7,4.7])patina20(x,1.46,-2.836,3.58,2.91,true);
 patina20(2,4.49,-2.934,8.98,2.72,false);
 for(let i=0;i<2;i++){
  const slat=box(aged,4.88,4.39+i*.41,-2.672,1.56,.133,.048);slat.rotation.z=i?.19:-.27
 }
 for(let i=0;i<94;i++){
  const x=i%2?4+2.3*sin(i*5):-.86+1.45*cos(i*3);
  if(x>.91&&x<3.1)continue;
  const leaf=add(blob,i%3?dryIvy:dryBloom,x,.025,-2.7+.7*(.5+.5*sin(i*21)),.07,.011,.037);leaf.rotation.y=i*3.81
 }
}

function batch(parent){
let batches=new Map();
for(let o of [...parent.children]){
 if(![cube,round,blob].includes(o.geometry)||o===mail||o===chestLetter||o.isInstancedMesh)continue;
 let id=o.geometry.uuid+o.material.uuid+o.castShadow;if(!batches.has(id))batches.set(id,[]);batches.get(id).push(o)
}
for(let arr of batches.values()){if(arr.length<2)continue;let first=arr[0],b=new T.InstancedMesh(first.geometry,first.material,arr.length);b.receiveShadow=true;b.castShadow=first.castShadow;arr.forEach((o,i)=>{o.updateMatrix();b.setMatrixAt(i,o.matrix);parent.remove(o)});parent.add(b)}
}
const village=new T.Group(),ravine=new T.Group(),villageBlocks=blocks.splice(0);
for(let o of [...scene.children])if(![sky,rangeObj,floor,grass,sun,peb].includes(o)&&!o.isHemisphereLight)village.add(o);
batch(village);scene.add(village);const existing=new Set(scene.children);
// Kuru Dere, south of the courtyard
const shepherd=new T.Group(),flock=[],salihHead=new T.Group();let salihLip;
{
const wool=mat(0xe4d8bb),coat=mat(0x645142),trousers=mat(0x343235),skin=mat(0xad7552),felt=mat(0x342d25);
const sphere=new T.SphereGeometry(1,16,12);
function oval(group,m,x,y,z,a,b,c){let p=add(sphere,m,x,y,z,a,b,c);group.add(p);return p}
scene.add(shepherd);shepherd.position.set(-3.45,-.025,20);shepherd.rotation.y=.75;
function part(...args){return oval(shepherd,...args)}
part(coat,0,1.08,0,.27,.42,.19);part(coat,0,.94,0,.286,.26,.2);
part(skin,0,1.53,0,.116,.161,.125);part(wool,0,1.455,.052,.119,.128,.106);
part(felt,0,1.658,-.022,.153,.069,.154);part(felt,0,1.633,.105,.126,.015,.111);
part(skin,0,1.52,.129,.026,.042,.034);
part(teal,0,1.344,0,.171,.069,.155);
for(let i of [-1,1]){
 part(skin,.114*i,1.535,0,.024,.04,.026);
 part(iron,.049*i,1.56,.111,.015,.008,.008);
 part(wool,.05*i,1.58,.109,.036,.009,.012);
 part(trousers,.126*i,.48,0,.119,.457,.122);
 part(felt,.13*i,.085,.052,.113,.091,.19);
 part(coat,.246*i,1.157,.04,.099,.218,.108).rotation.x=-.33;
 part(coat,.21*i,1.01,.201,.081,.09,.189).rotation.y=-i*.48;
 part(skin,.113*i,1.018,.338,.077,.055,.061)
}
salihLip=part(mat(0x49211c),0,1.456,.157,.038,.006,.005);
salihHead.position.y=1.4;
for(const o of [...shepherd.children])if(o.position.y>1.4){o.position.y-=1.4;salihHead.add(o)}
shepherd.add(salihHead);
shepherd.add(beam(wood,V(.24,0,.42),V(.074,1.19,.34),.023));block(-3.45,20,.53,.53);
for(let [x,z] of [[-5,22],[-4,23],[-5.68,24],[-4.8,25],[4.6,23],[5,24.1]]){
 let s=new T.Group(),head=new T.Group();scene.add(s);s.add(head);s.position.set(x,height(x,z),z);s.rotation.y=R(-3,3);head.position.set(0,.55,.36);flock.push(head);
 oval(s,wool,0,.52,0,.237,.256,.426);oval(head,coat,0,-.04,.09,.119,.144,.18);
 for(let i of [-1,1]){oval(head,coat,.124*i,.024,.03,.088,.034,.047);for(let j of [-1,1])s.add(post(coat,.115*i,.2,.216*j,.037,.415))}
 block(x,z,.41,.6)
}
const rock=mat(0xc9b297,maps.tuff),brick=mat(0x9c7256,maps.stone);
for(let i=-6;i<=6;i++){
 let x=i*1.45;add(new T.IcosahedronGeometry(1,2),rock,x,1,34.6+R(-.5,.5),2.65,R(3.4,6.1),2.42).rotation.z=.31*sin(i);
}
for(let i=0;i<470;i++){
 let x=R(-7,7),z=R(22,31),r=R(.025,.155);add(blob,rock,x,height(x,z),z,r,r*.56,r*.82).rotation.y=R(0,6)
}
box(stone,0,1.35,31.55,14,3.1,.69);box(cream,0,2.93,31.5,14.2,.18,.96);
for(let x of [-2.8,2.8]){
 box(iron,x,.68,31.12,1.98,1.59,.16);
 for(let i=-1;i<=1;i+=2)box(stone,x+i*1.16,.68,30.88,.38,1.56,.86);
 for(let i=0;i<15;i++){
 let a=PI*(i+.5)/15;
 box(stone,x+1.143*cos(a),1.42+1.143*sin(a),30.88,.4,.274,.84).rotation.z=a;
 box(iron,x+.48*cos(a),1.42+.48*sin(a),31.12,1,.23,.16).rotation.z=a
 }
 if(x>0){
 for(let j=0;j<8;j++)for(let i=-2;i<=2;i++){
 let dx=i*.438+(j%2)*.18;if(dx*dx+max(0,j*.29-1.23)**2>1.18)continue;
 box(brick,x+dx,.13+j*.29,30.948+R(-.022,.022),.427,.277,.22)}
 const mark=painted(g=>{
 g.clearRect(0,0,768,480);g.strokeStyle='#731b0d';g.lineWidth=21;g.beginPath();g.moveTo(95,94);g.lineTo(323,389);g.moveTo(303,69);g.lineTo(82,365);g.stroke();g.fillStyle='#691907';g.font='italic bold 155px Georgia';g.fillText('89',369,312)
 });mark.transparent=true;mark.depthWrite=false;surface(mark,x,1.29,30.78,.8,.5,PI,false)
 }else{
 for(let i=-4;i<=4;i++)post(iron,x+i*.21,1,30.775,.025,2.1);
 box(stone,x,.17,30.18,2.45,.39,.26);block(x,30.18,2.45,.26);
 for(let i of [-1,1])box(stone,x+i*1.1,.17,30.6,.25,.39,.72)
 }
}
block(0,31,14,.99);
}


let rangeSide;for(let i=0;i<38;i++){
 let z=6+i%19*1.48,x=(i<19?1:-1)*R(10.8,14);
 add(new T.IcosahedronGeometry(1,1),rockSide(),x,0,z,3.8,R(3,8),4.1).rotation.z=R(-.32,.32)
}
function rockSide(){return rangeSide??=mat(0xd2b8a0,maps.tuff)}
for(let o of [...scene.children])if(!existing.has(o))ravine.add(o);
batch(ravine);scene.add(ravine);
const creekBlocks=blocks.splice(0);blocks.push(...villageBlocks);
const torch=new T.SpotLight(0xffe4b6,0,22,.42,.63);scene.add(torch,torch.target);
const motes=new T.BufferGeometry(),dust=new T.Points(motes,new T.PointsMaterial({size:.028,color:0xffebb8,transparent:true,opacity:.41}));
motes.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1450*3},()=>R(-11,11)),3));scene.add(dust);
const sedan=new T.Group(),wheels=[],passenger=new T.Group(),driver=new T.Group();
scene.add(sedan);sedan.add(passenger,driver);
{
const paintCar=new T.MeshStandardMaterial({color:0x2e555a,metalness:.19,roughness:.38}),rubber=mat(0x18191a),trim=mat(0xb6afa1),seat=mat(0x493d33),tail=mat(0xbc3121),lampCover=mat(0xffe1ab),ball=new T.SphereGeometry(1,16,12);
function mesh(geo,m,x,y,z,w,h,d,parent=sedan){let o=add(geo,m,x,y,z,w,h,d);parent.add(o);return o}
function panel(...p){return mesh(cube,...p)}
function rod(a,b,r,m=paintCar){sedan.add(beam(m,V(...a),V(...b),r))}
panel(paintCar,0,.584,0,1.78,.535,4.29);
panel(paintCar,0,.858,-1.49,1.73,.071,1.26).rotation.x=-.045;
panel(paintCar,0,.877,1.67,1.73,.095,.915);
panel(paintCar,0,1.446,.176,1.52,.073,1.76);
panel(seat,0,1.394,.176,1.45,.034,1.68);
panel(rubber,0,.912,-.922,1.64,.135,.36);
panel(rubber,0,1.32,-.66,.265,.083,.045);
const windowGlass=new T.MeshStandardMaterial({color:0xacc7cc,transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide});
panel(windowGlass,0,1.163,-.846,1.55,.638,.012).rotation.x=.61;
panel(windowGlass,0,1.175,1.232,1.55,.63,.014).rotation.x=-.64;
const plate=painted(g=>{g.fillStyle='#f6eed3';g.fillRect(0,0,512,116);g.fillStyle='#15181a';g.font='bold 89px Arial';g.fillText('38 AT 204',36,92,451)},512,116);
for(let side of [-1,1]){
 let x=.84*side;
 rod([x,.85,-1.11],[.73*side,1.45,-.693],.053);
 rod([x,.85,1.53],[.73*side,1.45,1.011],.081);
 rod([x,.85,.2],[.73*side,1.45,.2],.053,rubber);
 panel(trim,x,.885,.13,.04,.034,2.5);
 panel(rubber,.897*side,.474,0,.03,.054,4.13);
 panel(paintCar,.97*side,.953,-.827,.213,.11,.145);
 for(let z of [.03,1.09])panel(trim,.9*side,.772,z,.029,.03,.174);
 panel(rubber,0,.407,2.154*side,1.808,.15,.117);
 panel(trim,0,.445,2.219*side,1.788,.023,.015);
 panel(tail,.619*side,.664,2.153,.459,.192,.043);
 panel(lampCover,.65*side,.67,-2.154,.411,.17,.047);
 panel(trim,.49*side,.661,2.181,.12,.094,.02);
 panel(seat,.406*side,1,.425,.575,.584,.156);
 panel(seat,.406*side,1.251,.424,.339,.233,.179);
 for(let z of [-1.34,1.335]){
 let wheel=new T.Group();sedan.add(wheel);wheel.position.set(.828*side,.313,z);wheels.push(wheel);
 for(let [r,l,m] of [[.318,.211,rubber],[.198,.216,trim],[.089,.222,rubber]])mesh(new T.CylinderGeometry(r,r,l,28),m,0,0,0,1,1,1,wheel).rotation.z=PI/2;
 for(let j=0;j<6;j++)mesh(ball,rubber,.113*side,.14*cos(j*PI/3),.14*sin(j*PI/3),.011,.027,.027,wheel)
 }
 let person=side<0?driver:passenger;person.position.set(.406*side,0,.044);
 const skin=mat(0xbc8966),shirt=side<0?teal:aged;
 function oval(m,...p){return mesh(ball,m,...p,person)}
 oval(shirt,0,.972,.048,.242,.319,.182);
 oval(skin,0,1.224,0,.112,.152,.123);oval(rubber,0,1.313,.015,.121,.087,.131);
 oval(rubber,0,1.249,.077,.117,.104,.072);oval(skin,0,1.215,-.12,.023,.032,.024);
 for(let i of [-1,1]){
 oval(skin,.111*i,1.219,.013,.02,.04,.022);oval(rubber,.045*i,1.245,-.109,.014,.009,.009);
 if(side<0){person.add(beam(shirt,V(.217*i,1.083,0),V(.142*i,1.005,-.535),.065));oval(skin,.142*i,1.005,-.535,.056,.06,.068)}
 }
}
mesh(new T.TorusGeometry(.174,.019,8,32),rubber,-.41,1,-.528,1,1,1).rotation.x=-.41;
panel(rubber,0,.665,-2.155,.84,.173,.036);
for(let i=-2;i<=2;i++)panel(trim,0,.67+i*.033,-2.18,.82,.01,.011);
for(let i of [-1,1])mesh(new T.PlaneGeometry(.52,.118),plate,0,i===1?.665:.406,i*2.225,1,1,1).rotation.y=i===1?0:PI;
const shadow=painted(g=>{let p=g.createRadialGradient(256,256,60,256,256,254);p.addColorStop(0,'#160e08d0');p.addColorStop(1,'#160e0800');g.fillStyle=p;g.fillRect(0,0,512,512)},512,512);shadow.transparent=true;shadow.depthWrite=false;
const shade=mesh(new T.PlaneGeometry(3.45,6.55),shadow,0,.032,0,1,1,1);shade.rotation.x=-PI/2;shade.castShadow=false;
}
const highway=new T.Group();scene.add(highway);highway.visible=false;
const bend=s=>7*sin(s*.046)+3.3*sin(s*.087);
{
const geo=new T.PlaneGeometry(130,480,130,$("speed11")?960:320).rotateX(-PI/2),p=geo.attributes.position,cs=[];
for(let i=0;i<p.count;i++){
 const s=180-p.getZ(i),x=p.getX(i),v=abs(x-bend(s)),f=clamp((v-3)/4,0,1);
 p.setY(i,f*(.28*sin(x*3+s)+.9*cos(x*.48+s*.08)+max(0,v-7)*(.35+.17*sin(s*.1+x*.09))));
 let c=new T.Color(0xf7d5a4).lerp(new T.Color(0x9c985e),clamp(v-2.4,0,1)).multiplyScalar(R(.8,1.12)-.21*Math.exp(-((v-1)**2)*4));cs.push(c.r,c.g,c.b)
}
paint(geo,cs);const lane=meshRoad(geo,new T.MeshLambertMaterial({map:mud,vertexColors:true}));lane.position.z=-180;
function meshRoad(geometry,m){let a=new T.Mesh(geometry,m);highway.add(a);return a}
function scatter(geometry,m,n,place){
 let b=new T.InstancedMesh(geometry,m,n),o=new T.Object3D();highway.add(b);
 for(let i=0;i<n;i++){place(o,i);o.updateMatrix();b.setMatrixAt(i,o.matrix)}
}
scatter(new T.IcosahedronGeometry(1,1),mat(0xd4bda2,maps.tuff),235,(o,i)=>{
 let s=R(-10,395);o.position.set(bend(s)+(i%2?1:-1)*R(12,31),.2,-s);o.scale.set(R(3,8),R(5,16),R(4,9));o.rotation.z=R(-.34,.34)
});
scatter(blob,mat(0x8d8648),1800,(o,i)=>{let s=R(0,374);o.position.set(bend(s)+(i%2?1:-1)*R(3.65,8),0,-s);o.scale.set(R(.1,.61),R(.21,1.08),R(.2,.66))});
scatter(cube,cream,53,(o,i)=>{let s=i*6;o.position.set(bend(s)+(i%2?1:-1)*3.24,.33,-s);o.scale.set(.13,.89,.13)});
scatter(cube,mat(0xbc3121),53,(o,i)=>{let s=i*6;o.position.set(bend(s)+(i%2?1:-1)*3.24,.61,-s);o.scale.set(.133,.128,.134)});
}
// The old scales and the west gallery share the village coordinate system.
const depot=new T.Group(),gallery=new T.Group(),family=new T.Group(),falling=new T.Group();
scene.add(depot,gallery,family);gallery.add(falling);
depot.visible=gallery.visible=family.visible=false;
const storyFog=scene.fog.color.clone(),ambient9=scene.children.find(o=>o.isHemisphereLight);
const friend9=new T.Group();
scene.add(friend9);friend9.visible=false;
{
 const sphere=new T.SphereGeometry(1,16,12),skin=mat(0xb67c55),hair=mat(0x241e1a),jean=mat(0x343840);
 function oval(root,m,...args){let o=add(sphere,m,...args);root.add(o);return o}
 function actor(root,coat,grey=false){
 let p=new T.Group();root.add(p);
 oval(p,coat,0,1.083,0,.249,.37,.161);
 oval(p,skin,0,1.54,0,.117,.159,.122);
 oval(p,grey?cream:hair,0,1.638,-.023,.132,.086,.134);
 oval(p,grey?cream:hair,0,1.56,-.073,.12,.122,.077);
 oval(p,skin,0,1.507,.115,.024,.035,.028);
 oval(p,skin,0,1.387,0,.076,.074,.067);
 oval(p,jean,0,.812,0,.224,.105,.154);
 oval(p,hair,0,1.47,.111,.036,.006,.005);
 for(let i of [-1,1]){
 oval(p,skin,i*.114,1.54,0,.021,.039,.024);
 oval(p,hair,i*.045,1.558,.113,.013,.008,.007);
 oval(p,hair,i*.05,1.584,.112,.033,.007,.006);
 oval(p,jean,i*.114,.463,0,.107,.424,.117);
 oval(p,hair,i*.122,.068,.046,.099,.068,.169);
 oval(p,coat,i*.235,1.056,.014,.078,.298,.093).rotation.z=i*.095;
 oval(p,skin,i*.26,.779,.026,.054,.083,.057);
 }
 p.add(box(cream,0,1.157,.152,.011,.505,.014));return p
 }
 actor(friend9,teal);
 for(let i=0;i<6;i++){
 let a=actor(family,[aged,teal,bronze,patina,fired,iron][i],i>=2);
 a.position.set((i-2.5)*.59,0,-.27+abs(i-2.5)*.13);a.rotation.y=(2.5-i)*.13;a.scale.setScalar([.98,1,.96,.93,.92,.99][i])
 }
 family.position.set(1,0,1.5);
 function label(root,str,x,y,z,w,h,bg='#24433f',ink='#f2dbc0'){
 const m=painted(g=>{g.fillStyle=bg;g.fillRect(0,0,768,170);g.strokeStyle=g.fillStyle=ink;g.lineWidth=4;g.strokeRect(8,8,752,154);g.textAlign='center';g.font='bold 86px Georgia';g.fillText(str,384,114,714)},768,170);
 root.add(surface(m,x,y,z,w,h,0,false))
 }
 function b(...args){depot.add(box(...args))}
 b(stone,0,1.72,-5,13,3.7,.45);
 for(let x of [-6.28,6.28])b(stone,x,1.72,-1,.44,3.7,8);
 b(wood,0,3.56,-1,13.4,.26,8.6);
 for(let x of [-5.76,-1.95,1.95,5.76]){b(wood,x,1.7,2.8,.19,3.55,.19);b(wood,x,3.3,-1,.2,.26,8.2)}
 label(depot,'AKÇEÖREN   •   KANTAR',0,3.05,3.04,3.72,.72);
 b(iron,0,.021,5.37,3.38,.09,5);
 for(let i=0;i<18;i++)b(aged,0,.072,3.05+i*.269,3.32,.02,.024);
 for(let x of [-3.72,3.72]){
 b(wood,x,.83,-3.64,3.5,.112,1.24);
 for(let i of [-1,1])for(let j of [-1,1])b(aged,x+1.51*i,.4,-3.64+j*.45,.14,.83,.14);
 for(let i=0;i<4;i++){b(wood,x,.99+i*.45,-4.46,3.59,.07,.44);
 for(let j=0;j<8;j++){b([teal,aged,dark,bronze][(i+j)%4],x-1.48+j*.418,1.208+i*.45,-4.41,.39,.35,.33);b(cream,x-1.48+j*.418,1.23+i*.45,-4.238,.22,.076,.012)}}
 label(depot,x<0?'KANTAR FİŞLERİ':'SEVK DEFTERİ',x,2.98,-4.39,2.45,.51);
 b(x<0?teal:fired,x,.933,-3.45,.79,.099,.53);b(cream,x,.989,-3.45,.725,.016,.476);
 for(let i=0;i<7;i++)b(aged,x,.998,-3.61+i*.048,.58,.002,.006);
 }
 b(dark,0,1.38,-4.7,2.93,2.85,.12);b(cream,0,1.65,-4.59,2.57,1.72,.06);
 for(let i=0;i<11;i++)b(aged,0,1.06+i*.116,-4.55,2.15,.007,.01);
 label(depot,'1989',0,2.82,-4.46,1.1,.26);
 batch(depot);
 const caveRock=mat(0x9f8569,maps.tuff),plank=mat(0x72573e,maps.timber),geo=new T.IcosahedronGeometry(1,1);
 function rock(x,y,z,w,h,d,root=gallery){let a=add(geo,caveRock,x,y,z,w,h,d);root.add(a);a.rotation.z=R(-.18,.18)}
 gallery.add(box(caveRock,0,4.79,0,14,1,27),box(caveRock,0,2,-10,13,7,1));
 if($('speed11')){
 const daylight=new T.PointLight(0xffe0a6,95,17);daylight.position.set(0,2.1,16);gallery.add(daylight);
 for(let i=12;i<30;i+=2){
 let x=max(0,(i-13)*.42);
 rock(x,4.96,i,6.23,1.5,3.28);
 for(let j of [-1,1])rock(x+j*5.01,1.3,i,2.13,3.61,3.1);
 }
 for(let z of [11.5,16,20.5,25]){
 let x=max(0,(z-13)*.42);
 for(let j of [-1,1])gallery.add(box(plank,x+j*2.3,1.64,z,.231,3.42,.28));
 gallery.add(box(plank,x,3.18,z,5.55,.301,.4))
 }
 for(let i=11;i<29;i++){
 let x=max(0,(i-13)*.42);
 gallery.add(box(wood,x,-.04,i,1.93,.079,.21));
 for(let j of [-1,1])gallery.add(beam(iron,V(x+j*.72,.018,i-.5),V(x+j*.72+(i>=13?.42:0),.018,i+.5),.042))
 }
 gallery.add(box(caveRock,3,-.31,19,17,.52,24));
 gallery.add(box(new T.MeshBasicMaterial({color:0xffebba}),6,1,30,14,9,.2))
 }else gallery.add(box(caveRock,0,2,11,13,7,1))

 for(let i=-10;i<=11;i+=2){
 rock(0,4.93,i,6.2,1.51,3.2);
 for(let j of [-1,1]){
 rock(j*5.02,1.19,i,2.12,R(3,4),2.85);
 for(let n=0;n<7;n++)rock(j*R(2.21,3.2),.02,i+R(-1,1),R(.1,.58),R(.1,.47),.42)
 }}
 for(let z of [7,2,-3,-7]){
 for(let j of [-1,1])gallery.add(box(plank,j*2.35,1.65,z,.246,3.54,.31));
 if(z!==-3||!$('speed11'))gallery.add(box(plank,0,3.16,z,5.34,.32,.38))
 }
 for(let i of [-1,1])gallery.add(box(iron,i*.72,.007,0,.079,.077,21));
 for(let i=-10;i<11;i++)gallery.add(box(wood,0,-.04,i,1.93,.079,.21));
 label(gallery,'BATI   /   2',0,3.12,2.22,1.86,.37,'#5b311e');
 for(let i=0;i<52;i++)rock(R(-3,3),R(.1,1.47),R(-9.7,-8.2),R(.45,1.22),R(.34,1.03),R(.51,1.18));
 for(let i=0;i<33;i++)rock(R(-2.7,2.7),R(.1,2.61),R(-4.2,-3.5),.94,1.11,.98,falling);
 falling.position.y=8;
 if(!$('speed11'))gallery.add(box(teal,0,.26,-6.94,.78,.51,.52),box(aged,0,.535,-6.94,.83,.075,.56),box(brass,0,.38,-6.65,.135,.119,.041));
 const light=new T.PointLight(0xffb867,32,9);light.position.set(.58,1.97,-6.15);gallery.add(light);
 const blue=new T.PointLight(0x91b6db,42,12);blue.position.set(-1,2.46,7.2);gallery.add(blue);
 batch(gallery)
}
