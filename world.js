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
 chestLetter=box(cream,2,.651,-8,.78,.024,.49);chestLetter.rotation.y=.12;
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
// Mailbox and folded envelope
box(teal,2.5,1.21,4.42,.56,.43,.2);box(iron,2.5,1.32,4.53,.44,.05,.04);box(dark,2.5,1.45,4.42,.62,.06,.29);
const mail=box(cream,2.5,1.315,4.59,.34,.13,.02);mail.rotation.x=-.8;
function envelopeDetail(parent,top){
 const c=document.createElement('canvas');c.width=512;c.height=320;let g=c.getContext('2d');
 g.fillStyle='#eac99a';g.fillRect(0,0,512,320);g.strokeStyle='#98633a';g.lineWidth=4;
 g.beginPath();g.moveTo(0,320);g.lineTo(255,100);g.lineTo(512,320);g.stroke();
 g.beginPath();g.moveTo(0,0);g.lineTo(255,202);g.lineTo(512,0);g.fillStyle='#ffebc7';g.fill();g.stroke();
 g.beginPath();g.arc(256,191,26,0,PI*2);g.fillStyle='#892c22';g.fill();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 let face=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshLambertMaterial({map:tex}));
 if(top){face.rotation.x=-PI/2;face.position.y=.51}else face.position.z=.51;
 parent.add(face)
}
envelopeDetail(chestLetter,true);envelopeDetail(mail,false);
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
const key=box(brass,0,-2.922,0,.32,.043,.058);swing.add(key);swing.add(add(new T.TorusGeometry(.069,.016,6,14),brass,.17,-2.917,0).rotateX(PI*.5));swing.add(box(brass,-.134,-2.925,.045,.033,.038,.08));
const keyBits=swing.children.slice(3);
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
