'use strict';
const T=THREE,$=s=>document.getElementById(s),V=(...a)=>new T.Vector3(...a),scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.045,330),canvas=$('view');
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true})}catch(e){$('start').textContent='WebGL 2 açılamadı. Donanım hızlandırmayı etkinleştir.';throw e}
let seed=31;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const {sin,cos,PI,max,min,abs,pow}=Math,R=(a,b)=>a+(b-a)*rand(),clamp=(x,a,b)=>max(a,min(x,b));
scene.fog=new T.FogExp2(0xedd1b1,.012);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const sun=new T.DirectionalLight(0xffdda0,2.9);sun.position.set(35,21,13);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:.2,far:92});sun.shadow.normalBias=.025;sun.shadow.bias=-.00018;
scene.add(sun,new T.HemisphereLight(0xfff5ec,0xa18d8b,1.44));
const sky=new T.Mesh(new T.SphereGeometry(260,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
varying vec3 v;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(v);float h=max(.001,d.y);vec2 p=d.xz/(h+.07)*vec2(1.4,3.);
float n=0.,a=.52;for(int i=0;i<6;i++){n+=noise(p)*a;p=p*2.13+4.1;a*=.49;}
vec3 c=mix(vec3(1.,.756,.51),vec3(.095,.26,.41),smoothstep(-.04,.66,h));c=mix(c,vec3(1.,.9,.8),smoothstep(.47,.82,n)*.83);
float s=max(0.,dot(d,normalize(vec3(35.,21.,13.))));c+=vec3(1.,.65,.31)*(pow(s,9.)*.46+pow(s,250.)*.6+smoothstep(.99975,.99992,s)*3.);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));
scene.add(sky);
function texture(type,u=1,v=1){
 let c=document.createElement('canvas');c.width=c.height=512;let g=c.getContext('2d');
 g.fillStyle=({stone:'#736451',dirt:'#afa18b',plaster:'#dfd0af',wood:'#77513c',roof:'#894630'})[type];g.fillRect(0,0,512,512);
 if(type==='stone')for(let y=0;y<512;y+=32){
 let x=y%64?-32:0;while(x<512){let w=[48,64,80][Math.floor(rand()*3)];g.fillStyle='hsl('+R(28,41)+' 24% '+R(53,76)+'%)';g.beginPath();g.roundRect(x,y,w-1.8,30,R(1,5));g.fill();g.fillStyle='#fff3';g.fillRect(x+4,y,w-8,1.6);x+=w}}
 if(type==='roof'||type==='wood')for(let i=0;i<512;i+=32){let a=g.createLinearGradient(i,0,i+32,0);a.addColorStop(0,'#1b0a07ac');a.addColorStop(.33,'#ffe4be26');a.addColorStop(1,'#230d0a44');g.fillStyle=a;g.fillRect(i,0,32,512)}
 for(let k=0;k<14000;k++){g.fillStyle=rand()<.45?'#2915070d':'#ffffee0f';let a=R(.3,5);g.fillRect(rand()*512,rand()*512,a,type==='wood'?R(2,85):a)}
 const data=g.getImageData(0,0,512,512);for(let i=0;i<data.data.length;i+=4){let p=R(-21,21);for(let j=0;j<3;j++)data.data[i+j]+=p}g.putImageData(data,0,0);
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);t.anisotropy=4;return t
}
const mat=(color,map=null)=>new T.MeshStandardMaterial({color,map,roughness:.92}),stone=mat(0xffffff,texture('stone',2,1)),wood=mat(0xffffff,texture('wood')),plaster=mat(0xffffff,texture('plaster')),roof=mat(0xffffff,texture('roof',3,1)),mud=texture('dirt',36,36);
const dark=mat(0x442c21),teal=mat(0x315450),cream=mat(0xe3c696),iron=mat(0x302b27),glaze=mat(0x273339),brass=mat(0xbf8948),cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,12),blob=new T.IcosahedronGeometry(1,0),blocks=[];
function add(geo,m,x,y,z,w=1,h=1,d=1){let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.receiveShadow=o.castShadow=true;scene.add(o);return o}
function box(m,...args){return add(cube,m,...args)}
function post(m,x,y,z,r,h){return add(round,m,x,y,z,r,h,r)}
function beam(m,a,b,r){let p=a.clone().lerp(b,.5),o=post(m,p.x,p.y,p.z,r,a.distanceTo(b));o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o}
function block(x,z,w,d){blocks.push([x-w/2-.28,x+w/2+.28,z-d/2-.28,z+d/2+.28])}
function height(x,z){let f=clamp((Math.hypot(x,z)-11)/14,0,1);return f*(1.1*sin(x*.35)+.85*cos(z*.38)+.65*sin(x*.37+z*.22)+max(0,Math.hypot(x,z)-26)*.072)-.025}
function road(x,z){return abs(x-2.4*sin(z*.24)-.8)}
function paint(geo,colors){geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()}
let land=new T.PlaneGeometry(170,170,320,320).rotateX(-PI/2),pos=land.attributes.position,colors=[];
for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),v=road(x,z);pos.setY(i,height(x,z));let c=new T.Color(0xffe4c2).lerp(new T.Color(0x908946),clamp((v-1.3+rand()*.6)*.75,0,1)).multiplyScalar(R(.72,1.18)+.15*sin(x*2+z));colors.push(c.r,c.g,c.b)}
paint(land,colors);let floor=add(land,new T.MeshStandardMaterial({map:mud,vertexColors:true}),0,0,0);floor.castShadow=false;
// Volcanic tuff ridges
const tuff=texture('dirt',3,4),rockMat=new T.MeshLambertMaterial({map:tuff,vertexColors:true});
function spire(x,z,r,h){
 let geo=new T.CylinderGeometry(.18,1,1,15,12,true),p=geo.attributes.position,c=[],shade=R(.83,1.18);
 for(let i=0;i<p.count;i++){let t=p.getY(i)+.5,a=i%16*PI*2/15,k=(1+.12*sin(5*a+x)+.06*cos(7*a))*(1+.07*sin(t*14)+.16*cos(t*32)*t*t);
 p.setXYZ(i,k*p.getX(i)+t*t*.18*sin(x),p.getY(i),p.getZ(i)*k);let f=shade*(.95+.08*sin(t*28)+.08*cos(5*a)+R(-.05,.05));c.push(f,f*.88,f*.81)}
 paint(geo,c);add(geo,rockMat,x,h*.5-3,z,r,h,r*.85).castShadow=false;
 let cap=add(blob,dark,x+r*.18*sin(x),h-3,z,r*.24,h*.047,r*.25);cap.castShadow=false
}
for(let i=0;i<95;i++){let a=i*2.4,r=R(45,91);spire(r*sin(a),r*cos(a),R(6,17),R(8,26))}
for(let i=0;i<13;i++)spire(-23+i*3.6,-R(30,45),R(3,6),R(8,16));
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
 box(brass,2,.59,-7.51,.31,.24,.046);box(iron,2,.59,-7.48,.045,.1,.04);
 fillChest();
 for(let x of [-.88,4.88]){box(dark,x,1.48,-3.19,1.46,1.74,.09);box(bulb,x,1.48,-3.245,1.27,1.58,.06);box(dark,x,1.48,-3.29,.065,1.61,.07);box(dark,x,1.48,-3.29,1.29,.065,.07)}
}

function house(x,z,w,d,main=false){
 let base=height(x,z),y=base+3.1,front=z+d/2;if(main)structure();else {block(x,z,w,d);
 box(stone,x,base+1.13,z,w,3.8,d);}box(plaster,x,y+1.39,z,w+.12,2.96,d+.12);
 for(let b of [y-.14,y+2.81])box(dark,x,b,z,w+.37,.19,d+.37);
 for(let a of [-1,1]){
 let slope=.34,l=(d*.5+.53)/cos(slope);box(roof,x,y+2.94+l*sin(slope)/2,z+a*(d*.5+.53)/2,w+1.05,.18,l).rotation.x=a*slope;
 box(dark,x+a*(w/2-.09),y+1.35,front+.09,.21,2.9,.16);
 let g=new T.ConeGeometry(1,1,4);let side=add(g,plaster,x+a*(w/2-.05),y+2.89+l*sin(slope)/2,z,.11,l*sin(slope),d*.58);side.rotation.y=0;
 }
 box(dark,x,y+2.91,front+.48,w+1.04,.19,.17);box(roof,x,y+3+lTop(d),z,w+1.09,.19,.25);
 box(stone,x+w*.28,y+3.65,z-.5,.65,2.4,.62);box(dark,x+w*.28,y+4.86,z-.5,.82,.16,.8);
 for(let a of [-1,0,1])for(let level of [0,1]){
 let X=x+a*w*.32,Y=base+1.62+2.86*level,Z=front+.13;
 if(a===0&&!level){if(!main){box(dark,X,base+1.23,Z,1.6,2.55,.23);box(teal,X,base+1.17,Z+.14,1.33,2.42,.12)}continue}
 box(dark,X,Y,Z,1.45,1.84,.14);box(glaze,X,Y,Z+.076,1.24,1.61,.06);box(wood,X,Y-.92,Z+.04,1.67,.13,.33);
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
// Autumn foliage: individual coloured leaf clusters with cutout edges
const leaf=document.createElement('canvas');leaf.width=leaf.height=128;let ctx=leaf.getContext('2d');
for(let i=0;i<570;i++){let a=R(0,6.28),r=R(0,60);ctx.fillStyle='hsl(42 25% '+R(49,100)+'%)';ctx.beginPath();ctx.ellipse(64+r*cos(a),64+r*sin(a),R(1,3),R(3,6),a,0,6.29);ctx.fill()}
const leafMap=new T.CanvasTexture(leaf),leafMaterial=new T.MeshLambertMaterial({map:leafMap,side:T.DoubleSide,alphaTest:.45}),foliage=new T.InstancedMesh(new T.PlaneGeometry(1,1),leafMaterial,5500),dummy=new T.Object3D();
let count=0;
function crown(x,y,z,n,h,s){
 for(let i=0;i<n&&count<5500;i++){dummy.position.set(x+R(-s,s),y+R(-h,h),z+R(-s,s));dummy.rotation.set(R(-1,1),R(0,6.28),R(0,6.28));dummy.scale.setScalar(R(1.1,2.35));dummy.updateMatrix();foliage.setMatrixAt(count,dummy.matrix);foliage.setColorAt(count++,new T.Color().setHSL(R(.058,.142),R(.56,.95),R(.25,.56)))}
}
for(let i=0;i<52;i++){
 let x=R(-33,33),z=R(-30,30);if(abs(x)<12&&abs(z)<15||road(x,z)<2.6)continue;
 let y=height(x,z),h=R(4,10);post(wood,x,y+h*.38,z,.13,h*.82);block(x,z,.4,.4);crown(x,y+h*.72,z,58,h*.32,.43)
}
post(wood,-4.8,1.67,.4,.54,3.5);block(-4.8,.4,1,1);
for(let i=0;i<10;i++){let a=i*2.4,p=V(-4.8+cos(a)*R(1.6,3.6),R(4.6,7.3),.4+sin(a)*3.25),b=V(-4.8+cos(a)*1.27,3.5,.4+sin(a));beam(wood,V(-4.8,2.2,.4),b,.235);beam(wood,b,p,.14);crown(p.x,p.y,p.z,98,1.13,1.5)}
foliage.count=count;foliage.castShadow=true;foliage.receiveShadow=true;scene.add(foliage);
beam(wood,V(-4.8,3.12,.4),V(-1.55,3.83,1.36),.14);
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
// Dry meadow
let verts=[],tints=[];
for(let i=0;i<25000;i++){let x=R(-25,25),z=R(-23,24),v=road(x,z);
 if(z<-2.6&&z>-9.2&&x>-2.8&&x<6.7||v<R(1.3,2.35)||x>-3.6&&x<6.7&&z<4.5&&z>-3.6)continue;
 let y=height(x,z),h=R(.055,.37),c=new T.Color().setHSL(R(.09,.18),R(.25,.65),R(.31,.61));
 for(let j=0;j<3;j++){let a=i+j*2,l=R(.016,.057),dx=l*cos(a),dz=l*sin(a);verts.push(x-dx,y-.032,z-dz,x+dx,y-.032,z+dz,x+.14*cos(a+1),y+h,z+.11*sin(a+1));for(let f of [.32,.32,1.4])tints.push(c.r*f,c.g*f,c.b*f)}
}
let blades=new T.BufferGeometry();blades.setAttribute('position',new T.Float32BufferAttribute(verts,3));paint(blades,tints);
let grass=add(blades,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),0,0,0);grass.castShadow=false;
const peb=new T.InstancedMesh(blob,mat(0x95826c),1500);
for(let i=0;i<1500;i++){let x=R(-20,20),z=R(-20,20),s=R(.015,.085);if(z<-2.6&&z>-9.2&&x>-2.8&&x<6.7)s=0;dummy.position.set(x,height(x,z),z);dummy.scale.set(s,s*.56,s*1.3);dummy.rotation.set(0,i,0);dummy.updateMatrix();peb.setMatrixAt(i,dummy.matrix)}
scene.add(peb);
// Batch repeated static objects
let batches=new Map();
for(let o of [...scene.children]){
 if(![cube,round,blob].includes(o.geometry)||o===mail||o===chestLetter||o.isInstancedMesh)continue;
 let id=o.geometry.uuid+o.material.uuid+o.castShadow;if(!batches.has(id))batches.set(id,[]);batches.get(id).push(o)
}
for(let arr of batches.values()){if(arr.length<2)continue;let first=arr[0],b=new T.InstancedMesh(first.geometry,first.material,arr.length);b.receiveShadow=true;b.castShadow=first.castShadow;arr.forEach((o,i)=>{o.updateMatrix();b.setMatrixAt(i,o.matrix);scene.remove(o)});scene.add(b)}
const torch=new T.SpotLight(0xffe4b6,0,22,.42,.63);scene.add(torch,torch.target);
const motes=new T.BufferGeometry(),dust=new T.Points(motes,new T.PointsMaterial({size:.028,color:0xffde94,transparent:true,opacity:.66}));
motes.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1450*3},()=>R(-11,11)),3));scene.add(dust);
