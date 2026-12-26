'use strict';
const user=V(0,0,11),keys={},mobile=matchMedia('(pointer:coarse)').matches,pad=$('pad');
let playing=false,started=false,yaw=0,pitch=0,fall=0,step=0,walk=0,level=mobile?1:2,mx=0,mz=0,lit=false,time=0;
let stick=null,drag=null,near=null;let sens=1.2;
try{sens=Number(localStorage.gocukLook)||1.2}catch{}
$('sensitivity').value=sens*100;
function sensitivity(){sens=Number($('sensitivity').value)/100;$('percent').textContent='%'+$('sensitivity').value;try{localStorage.gocukLook=sens}catch{}}
$('sensitivity').oninput=sensitivity;sensitivity();
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3300)}
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:65;cam.updateProjectionMatrix();
 renderer.setPixelRatio(min(devicePixelRatio,[.72,1,1.5][level]));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=level>0;renderer.shadowMap.needsUpdate=true;grass.visible=level>0;dust.visible=level>0;
 $('quality').textContent='Grafik · '+['Düşük','Orta','Yüksek'][level];clearKeys();if(window.summerReady)grass.visible=level>0&&!outside
}
function clearStick(){stick=null;mx=mz=0;pad.classList.remove('drag');pad.style.transform=$('nub').style.transform=''}
function clearKeys(){for(let k in keys)keys[k]=false;clearStick();drag=null}
onresize=resize;resize();
$('quality').onclick=()=>{level=(level+2)%3;resize()};
$('full').hidden=!document.documentElement.requestFullscreen;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Tam ekran desteklenmiyor'}};
document.onfullscreenchange=()=>{$('full').textContent=document.fullscreenElement?'Tam ekrandan çık':'Tam ekran'};
function look(dx,dy,touch=false){if(phase===6){
 if(game14?.stage==='aim'){const v=sens*(touch?.0022:.0014);yaw=clamp(yaw-dx*v,PI-.43,PI+.43);pitch=clamp(pitch-dy*v*.62,-.18,.115)}return}if(outside){camPan=clamp(camPan-dx*.008*sens,-1.28,1.28);camTilt=clamp(camTilt+dy*.007,-.34,1.02);return}let scale=sens*(touch?clamp(3.45/min(innerWidth,innerHeight),.0055,.011):.0025);yaw-=dx*scale;pitch=clamp(pitch-dy*scale*.86,-1.38,1.38)}
document.onmousemove=e=>{if(playing&&document.pointerLockElement&&Math.hypot(e.movementX,e.movementY)<240)look(e.movementX,e.movementY)};
function drawPad(dx,dy){
 const x=clamp(stick.x-53,stick.left,stick.right),y=clamp(stick.y-53,stick.top,stick.bottom);
 pad.style.transform='translate('+x+'px,'+y+'px)';
 $('nub').style.transform='translate('+dx+'px,'+dy+'px)'
}
canvas.onpointerdown=e=>{
 if(!playing||document.pointerLockElement)return;
 let p={id:e.pointerId,x:e.clientX,y:e.clientY};
 canvas.setPointerCapture(p.id);
 if(e.pointerType!=='mouse'&&p.x<innerWidth*.48&&p.y>=innerHeight*.5&&!stick){
 const safe=pad.getBoundingClientRect();
 stick={...p,left:safe.x,right:max(safe.x,min(innerWidth*.46-106,safe.x+155)),top:min(safe.y,max(innerHeight*.52,safe.y-100)),bottom:safe.y};
 pad.classList.add('drag');drawPad(0,0)}
 else if(!drag)drag=p
};
canvas.onpointermove=e=>{
 if(!playing||document.pointerLockElement)return;
 if(stick?.id===e.pointerId){
 let x=e.clientX-stick.x,y=e.clientY-stick.y,len=Math.hypot(x,y),r=36;
 if(len>r){x*=r/len;y*=r/len;stick.x=e.clientX-x;stick.y=e.clientY-y}
 let power=clamp((len-2)/30,0,1);
 mx=x/max(1,min(len,r))*power;mz=y/max(1,min(len,r))*power;drawPad(x,y)
 }else if(drag?.id===e.pointerId){look(e.clientX-drag.x,e.clientY-drag.y,e.pointerType!=='mouse');drag.x=e.clientX;drag.y=e.clientY}
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===drag?.id)drag=null;if(e.pointerId===stick?.id)clearStick()};
const save10='gocuk-summer-1',landmarks=[0,160,355,545,735];
let outside=false,phase=0,dialog=false,shot=-1,elapsed=0,mode='menu',beforePause='',clock=0,choice={},audio10=null;
const yard=new T.Group(),path10=new T.Group(),set10=new T.Group();
scene.add(yard,path10,set10);
sedan.visible=mail.visible=ravine.visible=shelter.visible=false;
const summerSphere=new T.SphereGeometry(1,16,12),linen=mat(0xffefcd),ocean=mat(0x256269),cherry=mat(0xb54b32),clay=mat(0x9e6c41),coal=mat(0x352720);
function put(root,o){root.add(o);return o}
function egg(root,m,x,y,z,a,b,c){return put(root,add(summerSphere,m,x,y,z,a,b,c))}
function group(root,x=0,y=0,z=0){const g=new T.Group();root.add(g);g.position.set(x,y,z);return g}
function person(shirt,size,elder=false,scarf=false){
 const p=group(scene),body=group(p),head=group(body,0,1.405,0),skin=mat(0xd89965),hair=elder?mat(0xc7b59e):coal,legs=[],arms=[];
 p.scale.setScalar(size);
 egg(body,shirt,0,1.017,0,.235,.339,.158);egg(body,jean10,0,.795,0,.215,.115,.135);
 for(let j of [-1,1]){
 const leg=group(body,j*.113,.806,0),arm=group(body,j*.222,1.24,0);
 legs.push(leg);arms.push(arm);
 egg(leg,jean10,0,-.365,0,.102,.438,.113);egg(leg,coal,0,-.737,.041,.107,.073,.169);
 egg(arm,skin,0,-.295,0,.059,.258,.068);egg(arm,shirt,0,-.102,0,.084,.178,.097);egg(arm,skin,0,-.527,0,.065,.091,.066);arm.rotation.z=.13*j;
 }
 if(scarf){put(body,add(new T.CylinderGeometry(.206,.321,.705,20),ocean,0,.54,0));egg(head,cherry,0,.07,-.074,.193,.259,.145)}
 else for(let i=0;i<3;i++)egg(body,linen,0,1.02+i*.07,.006,.234-i*i*.008,.016,.159-i*i*.006);
 egg(body,skin,0,1.345,0,.075,.115,.071);
 egg(head,skin,0,.102,0,.148,.181,.147);egg(head,hair,0,.229,-.028,.159,.111,.162);
 egg(head,hair,0,.137,-.084,.151,.161,.086);
 if(scarf)egg(head,cherry,0,.247,-.044,.175,.124,.181);
 if(elder){egg(head,coal,0,.279,0,.18,.08,.179);egg(head,coal,0,.259,.117,.15,.019,.116);egg(head,hair,0,.035,.132,.074,.022,.025)}
 for(let j of [-1,1]){
 egg(head,skin,.145*j,.094,0,.028,.045,.026);
 egg(head,linen,.056*j,.115,.132,.028,.016,.013);egg(head,coal,.055*j,.114,.142,.012,.015,.009);
 egg(head,hair,.054*j,.145,.133,.034,.008,.011).rotation.z=.1*j;
 }
 egg(head,skin,0,.077,.143,.021,.032,.026);egg(head,coal,0,.011,.124,.034,.005,.009);
 p.userData={body,head,legs,arms};return p
}
const jean10=mat(0x39475a),bro=person(cherry,.626),me=person(ocean,.76),mom=person(aged,.968,false,true),grand=person(patina,1,true);
me.visible=false;mom.position.set(8,0,-.81);grand.position.set(-7.33,0,-2.96);
const ball=group(scene);
egg(ball,linen,0,0,0,.142,.142,.142);
for(let i=0;i<12;i++){
 const a=i*2.4,y=1-2*(i+.5)/12,r=Math.sqrt(1-y*y);
 const patch=put(ball,add(new T.CircleGeometry(.049,5),cherry,.143*r*cos(a),.143*y,.143*r*sin(a)));
 patch.quaternion.setFromUnitVectors(V(0,0,1),patch.position.clone().normalize())
}
const chest10=group(yard,-7.34,0,-1.84);
function plank10(root,m,...a){return put(root,box(m,...a))}
plank10(chest10,wood,0,.396,0,1.59,.714,.84);
plank10(chest10,wood,0,.823,0,1.66,.136,.91);
for(let i of [-1,1])plank10(chest10,brass,i*.569,.473,0,.069,.859,.943);
plank10(chest10,iron,0,.661,.441,.227,.262,.047);
const hammer10=group(grand.userData.arms[1],0,-.526,0);
plank10(hammer10,wood,0,0,.115,.041,.045,.431);
plank10(hammer10,iron,0,0,.319,.084,.132,.085);
put(hammer10,post(iron,0,-.061,.319,.043,.035));
let lastHammer=false;
function hammerStroke(){
 const a=1.02+.68*(1-cos(time*4.74))*.5;
 grand.userData.arms[1].rotation.set(-a,0,0);
 hammer10.rotation.x=1.02;
 if(!lastHammer&&a<1.035&&playing&&abs(user.x+7.3)<6)fx(251,.096,.089);
 lastHammer=a<1.035
}
block(-7.34,-1.84,1.59,.84);
const pin10=egg(scene,brass,-8.9,.13,1.63,.112,.094,.1);
for(let x of [7.13,12.13]){put(yard,post(wood,x,1.14,-.28,.065,2.39));block(x,-.28,.12,.12)}
put(yard,beam(cream,V(7.13,1.98,-.28),V(12.13,1.98,-.28),.012));
const cloth=[];
for(let j=0;j<4;j++){
 let x=7.82+j*1.21,g=group(yard,x,1.98,-.28);cloth.push(g);
 let sheet=put(g,add(new T.PlaneGeometry(1.128,1.51,12,15),[linen,ocean,cream,linen][j],0,-.75,0));sheet.material.side=T.DoubleSide;
 for(let i of [-1,1])plank10(g,aged,i*.43,0,0,.027,.124,.042)
}
for(let x of [-9.62,10.55]){
 for(let i of [-1,1]){
 let k=i*(x<0?1:-1);
 plank10(yard,aged,x,.622,1.18+i*.433,1.34,1.256,.054);
 for(let h of [.14,.56,1.01])plank10(yard,wood,x,.05+h,1.18+i*.472,1.326,.094,.053)
 }

 for(let i=0;i<3;i++)plank10(yard,wood,x,.222+.421*i,1.18,1.29,.413,.872);
 for(let i of [-1,1])plank10(yard,aged,x+i*.512,.666,1.63,.063,1.37,.046);
 block(x,1.18,1.29,.87)
}


highway.children.slice(-2).forEach(o=>o.visible=false);
const stone10=mat(0xb29978,maps.tuff),geo10=new T.IcosahedronGeometry(1,1);
function boulder(root,x,y,z,w,h,d){let o=put(root,add(geo10,stone10,x,y,z,w,h,d));o.rotation.z=R(-.19,.19);return o}
// Coordinates in metres. The local forward direction of both bicycles is +Z.
const routeScale=2.5,track=s=>bend(s/routeScale),spanCentre=347.5;
const slopeAt=s=>(track(s+.5)-track(s-.5));
const roadHeight=s=>.29*Math.max(0,1-((s-spanCentre)/7)**2);
const tire11=mat(0x252125),chrome11=new T.MeshStandardMaterial({color:0xd4d5cb,metalness:.36,roughness:.35});
const joint11=mat(0xca8f5c);
function pipe11(o,m,a,b,r){return put(o,beam(m,V(...a),V(...b),r))}
const tread12=painted((g,r)=>{
 const grad=g.createLinearGradient(0,0,128,0);
 ['#b8804200','#dbad6955','#57371c88','#301901e0','#57371c88','#dbad6955','#b8804200'].forEach((v,i)=>grad.addColorStop(i/6,v));
 g.fillStyle=grad;g.fillRect(0,0,128,512);
 for(let y=-32;y<544;y+=64)for(let i of [-1,1]){
 g.strokeStyle='#331e10ba';g.lineWidth=15;g.beginPath();g.moveTo(64+i*3,y);g.lineTo(64+i*33,y+22);g.stroke()
 }
 for(let i=0;i<2200;i++)g.clearRect(128*r(),512*r(),r()*6,r()*7)
},128,512);
tread12.transparent=true;tread12.depthWrite=false;tread12.opacity=.98;tread12.side=T.DoubleSide;
tread12.map.wrapT=T.RepeatWrapping;
function trail12(){
 const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(6*8192),3),uv=new T.BufferAttribute(new Float32Array(4*8192),2);
 const idx=[];for(let j=0;j<16382;j+=2)idx.push(j,j+1,j+2,j+2,j+1,j+3);
 geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('uv',uv);geo.setDrawRange(0,0);
 let mesh=new T.Mesh(geo,tread12);path10.add(mesh);mesh.frustumCulled=false;
 let prev=null,n=0,l=0;
 return p=>{
 if(!p){prev=null;n=l=0;geo.setDrawRange(0,0);return}
 if(!prev){prev=p;return}
 const dist=prev.distanceTo(p);if(dist<.14||n>=16384)return;
 const dx=(p.z-prev.z)/dist,dz=(prev.x-p.x)/dist;
 l+=dist;
 const w=abs(p.z+spanCentre)<7.3||dist>3?0:.061+.005*sin(l*4);
 for(let i of [-1,1]){
 pos.setXYZ(n,p.x+i*w*dx,.006,p.z+i*w*dz);uv.setXY(n++,(i+1)/2,l/.38)
 }
 geo.setDrawRange(0,(n-2)*3);pos.needsUpdate=uv.needsUpdate=true;prev=p
 }
}
const ease12=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
function bicycle11(kid,color){
 const root=group(scene),rig=group(root),frame=group(rig),fork=group(rig,0,.49,.336);
 const rims=[],pedals=[],limbs=[];
 const enamel11=new T.MeshStandardMaterial({color,roughness:.36,metalness:.18});
 function circle(parent,m,r,w,x,y,z){
 const o=put(parent,add(new T.TorusGeometry(r,w,7,34),m,x,y,z));o.rotation.y=PI/2;return o}
 for(let i of [-1,1]){
 let hub=group(i===1?fork:rig,0,i===1?-.22:.27,i===1?.133:-.462);rims.push(hub);
 circle(hub,tire11,.246,.026,0,0,0);circle(hub,chrome11,.218,.011,0,0,0);
 pipe11(hub,chrome11,[-.068,0,0],[.068,0,0],.026);
 for(let k=0;k<10;k++)pipe11(hub,chrome11,[-.021,-.218*sin(k*PI/10),-.218*cos(k*PI/10)],[.021,.218*sin(k*PI/10),.218*cos(k*PI/10)],.0022);
 batch(hub);
 pipe11(frame,enamel11,[i*.054,.27,-.462],[i*.014,.568,-.092],.012);
 pipe11(frame,enamel11,[i*.054,.27,-.462],[i*.014,.264,0],.012);
 pipe11(fork,enamel11,[i*.052,-.22,.133],[i*.019,.12,-.014],.015);
 pipe11(fork,tire11,[i*.158,.278,-.087],[i*.267,.278,-.087],.025);
 pipe11(fork,chrome11,[0,.28,-.033],[i*.227,.278,-.087],.012);
 const crank=group(rig,0,.264,0);pedals.push(crank);
 pipe11(crank,chrome11,[i*.072,0,0],[i*.072,-i*.109,0],.011);
 plank10(crank,tire11,i*.114,-i*.109,0,.099,.027,.057);
 }
 pipe11(frame,enamel11,[0,.263,0],[0,.61,-.109],.022);
 pipe11(frame,enamel11,[0,.263,0],[0,.51,.334],.022);
 pipe11(frame,enamel11,[0,.55,-.1],[0,.607,.316],.019);
 pipe11(fork,chrome11,[0,.03,0],[0,.28,-.033],.016);
 pipe11(frame,chrome11,[0,.54,-.096],[0,.668,-.126],.018);
 egg(frame,tire11,0,.671,-.148,.091,.034,.142);
 circle(frame,tire11,.091,.011,.059,.264,0);
 for(let y of [.19,.34])pipe11(frame,tire11,[.061,.27+(y-.264)*.52,-.462],[.061,y,0],.005);
 plank10(frame,cherry,0,.56,-.194,.074,.053,.03);
 egg(fork,brass,.116,.307,-.05,.033,.03,.033);
 egg(fork,chrome11,0,.148,.066,.063,.061,.066);
 egg(fork,linen,0,.148,.104,.054,.052,.029);
 batch(frame);
 const shad=painted(g=>{let c=g.createRadialGradient(64,64,2,64,64,63);c.addColorStop(0,'#261807aa');c.addColorStop(1,'#251a0900');g.fillStyle=c;g.fillRect(0,0,128,128)},128,128);shad.transparent=true;shad.depthWrite=false;
 put(root,surface(shad,0,.013,0,.89,1.81));
 const rider=group(rig);const size=kid.scale.x/.76,trail=trail12();
 // Independent articulated limbs keep shoes and hands on moving contact points.
 function link(m,r){return put(rider,add(round,m,0,0,0,r,1,r))}
 for(let i of [-1,1])limbs.push([link(jean10,.065),link(jean10,.054),egg(rider,jean10,0,0,0,.067,.067,.067),egg(rider,coal,0,0,0,.058,.051,.103),link(kid===me?ocean:cherry,.052),link(joint11,.04),egg(rider,joint11,0,0,0,.047,.045,.05)]);
 function stretch(o,a,b){let v=b.clone().sub(a);o.position.lerpVectors(a,b,.5);o.scale.y=v.length();o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}
 let roll=0,turn=0;
 function update(s,side,v,steer,y,dt){
 const angle=PI-Math.atan(slopeAt(s))-steer;
 root.position.set(track(s)+side,roadHeight(s)+.009,-s);root.rotation.y=angle;root.scale.setScalar(size);
 trail(V(0,0,-.462*size).applyQuaternion(root.quaternion).add(root.position));rig.rotation.z=y;fork.rotation.y=-steer*.5;
 roll+=dt*v/(.269*size);turn+=dt*v/(.635*size);
 rims.forEach(r=>r.rotation.x=roll);pedals.forEach(r=>r.rotation.x=turn);
 const bob=.006*sin(2*turn);
 kid.rotation.set(.24,0,0);kid.position.set(0,.153+bob,-.284);
 kid.userData.body.position.y=0;kid.userData.head.rotation.x=-.19;
 for(let j=0;j<2;j++){
 const i=j*2-1,[thigh,shin,knee,shoe,sleeve,arm,hand]=limbs[j];
 const hip=V(i*.091,.744+bob,-.14),ankle=V(i*.127,.328-i*.109*cos(turn),-i*.109*sin(turn)-.015);
 let d=ankle.clone().sub(hip),h=Math.sqrt(max(0,.283**2-d.lengthSq()/4));
 knee.position.lerpVectors(hip,ankle,.5).addScaledVector(V(0,d.z,-d.y).normalize(),h);
 stretch(thigh,hip,knee.position);stretch(shin,knee.position,ankle);shoe.position.copy(ankle);shoe.position.z+=.028;
 const shoulder=V(i*.17,1.064+bob,-.052),grip=V(i*.211,.278,-.087).applyQuaternion(fork.quaternion).add(fork.position);
 const elbow=V(i*.185,.859,.064);
 stretch(sleeve,shoulder,elbow);stretch(arm,elbow,grip);hand.position.copy(grip)
 }
 }
 let parked=false,base,heading;
 function off(t){
 const k=ease12((t-.32)/1.85),side=kid===bro?-1:lane11<-.89?-1:1;
 if(!parked){
 const lift=sin(PI*k),release=ease12((k-.25)/.75);
 rig.rotation.z=-side*.14*k;
 kid.position.set(side*.57*k,.153*(1-k)+.071*lift,-.284+.11*k);
 kid.rotation.x=.24*(1-k);
 kid.rotation.z=side*.14*k;
 for(let j=0;j<2;j++){
 const i=j*2-1,[thigh,shin,knee,shoe,sleeve,arm,hand]=limbs[j];
 const joint=(x,y,z)=>V(x*.76,y*.76,z*.76).applyQuaternion(kid.quaternion).add(kid.position);
 const hip=joint(i*.113,.806,0),ankle=V(i*.127,.328-i*.109*cos(turn),-i*.109*sin(turn)-.015);
 ankle.lerp(joint(i*.113,.07,.04),k);
 if(i!==side){ankle.y+=.62*lift;ankle.z-=.39*lift}
 else ankle.x+=side*.18*lift;
 knee.position.lerpVectors(hip,ankle,.5);knee.position.z+=Math.sqrt(max(0,.283**2-ankle.distanceToSquared(hip)/4))*(1-k);
 stretch(thigh,hip,knee.position);stretch(shin,knee.position,ankle);shoe.position.copy(ankle);
 const shoulder=joint(i*.222,1.24,0),grip=V(i*.211,.278,-.087).applyQuaternion(fork.quaternion).add(fork.position);
 grip.lerp(joint(i*.29,.713,0),release);
 const elbow=shoulder.clone().lerp(grip,.5);elbow.y-=.057*(1-release);elbow.z-=.034*(1-release);
 stretch(sleeve,shoulder,elbow);stretch(arm,elbow,grip);hand.position.copy(grip)
 }
 if(k<1)return;
 base=kid.getWorldPosition(V());base.y=0;heading=root.rotation.y;mount(false);root.visible=true;parked=true
 }
 const a=ease12((t-2.17)/2.7),b=ease12((t-23)/7.9),x=track(735);
 const dest=V(x+(kid===bro?.53:-.53),0,kid===bro?-735.44:-734.21);
 kid.position.copy(base).lerp(dest,a);if(kid===me)kid.position.x-=.23*sin(a*PI);kid.position.z-=b*(kid===bro?1.32:2.14);
 let angle=Math.atan2(dest.x-base.x,dest.z-base.z);
 if(angle<0)angle+=2*PI;
 const talk=kid===bro?5.57:2.44;
 kid.rotation.y=heading+(angle-heading)*ease12((t-2.14)/.54)+(PI-angle)*ease12((t-4.27)/.73)+(talk-PI)*(ease12((t-6)/1.2)-ease12((t-22)/1));
 animatePerson(kid,.85*(sin(a*PI)+sin(b*PI)))
 }
 function mount(on){
 root.visible=on;const data=kid.userData;
 for(let o of [...data.legs,...data.arms])o.visible=!on;
 rider.visible=on;kid.scale.setScalar(on?.76:.76*size);if(on){parked=false;trail(null);rig.add(kid)}else{scene.add(kid);kid.rotation.set(0,0,0);data.head.rotation.x=0}
 }
 root.visible=false;return {root,kid,update,mount,off}
}
const bikeA=bicycle11(me,0x168b9d),bikeY=bicycle11(bro,0xe0a037);
let pedalling=false,pace11=0,cruise=0,lead=0,lane11=-.34,lean=0,steering=0,waiting=false,lockedStop=false,braking=false,camPan=0,camTilt=0,rolling11=0;
const stop11=()=>landmarks[min(4,phase-12)];
function initRide(n,restore){
 if(!pedalling||restore){
 const s=n===17?landmarks[4]-2:landmarks[n-13]+2;
 lane11=-.34;user.set(track(s)+lane11,0,-s);lead=min(stop11(),s+4);
 pace11=steering=lean=camPan=camTilt=cruise=0;waiting=braking=false;
 bikeA.mount(true);bikeY.mount(true);pedalling=true;
 }
 lockedStop=n===17;waiting=false;
 $('jump').innerHTML='FREN';$('jump').style.fontSize='12px';$('jump').setAttribute('aria-label','Fren');$('speed11').hidden=false;
 if(n===17){lead=stop11();cruise=pace11=0}
}
function bikeStep(dt){
 let s=-user.z,goal=stop11(),gap=lead-s;
 const gas=clamp((keys.KeyW?1:0)-mz,0,1),brake=braking||keys.KeyS||keys.Space||mz>.31;
 let cmd=clamp(mx+(keys.KeyD?1:0)-(keys.KeyA?1:0),-1,1);
 steering+=(cmd-steering)*(1-Math.exp(-5.7*dt));
 const curve=(slopeAt(s+2)-slopeAt(s-2))*.25;
 pace11=clamp(pace11+dt*(gas*(keys.ShiftLeft?4.6:3.65)-.45-.048*pace11*pace11-(brake?10:0)),0,8.3);
 if(brake&&pace11<.5)pace11=0;
 const end=max(0,goal-1.72-s);
 pace11=min(pace11,Math.sqrt(end*7.9),max(0,(gap-1.61)*3));
 if(signal||phase===17)pace11=0;
 s+=min(end,pace11*dt/Math.hypot(1,slopeAt(s)));
 const width=1.58-.86*clamp((13-abs(s-spanCentre))/6,0,1);
 lane11+=steering*dt*pace11*.43;
 if(abs(lane11)>width)pace11*=Math.exp(-dt*1.45);
 lane11=clamp(lane11,-width,width);
 lean+=((steering*.29+curve*2.12)*min(1,pace11/4)-lean)*(1-Math.exp(-6*dt));
 user.set(track(s)+lane11,roadHeight(s),-s);
 if(!lockedStop){
 if(!waiting&&lead-s>=11.3){waiting=true;fx(986,.31,.06);toast('Yücel  ·  Buradayım abi!')}
 if(waiting&&lead-s<=4.65)waiting=false;
 const target=waiting?0:min(5.42+.42*sin(time*.85),Math.sqrt(max(0,goal-lead)*7.6));
 cruise+=clamp(target-cruise,-5.65*dt,3.32*dt);
 lead=min(goal,lead+cruise*dt/Math.hypot(1,slopeAt(lead)));
 if(goal-lead<.055){lead=goal;cruise=0;lockedStop=true;waiting=false}
 }
 rolling11+=dt*pace11;
 if(rolling11>1.53){rolling11=0;fx(abs(s-spanCentre)<6?420:1500,.122,.048,true)}
}
function bikesView(dt){
 const s=-user.z;
 bikeA.update(s,lane11,pace11,steering*min(1,pace11/3)*.26,lean,dt);
 bikeY.update(lead,.32+.19*sin(lead*.124),cruise,0,(slopeAt(lead+2)-slopeAt(lead-2))*.5*min(cruise/4,1),dt);
 const x=track(s),a=Math.atan(slopeAt(s)),pull=cam.aspect<1?3.6:2.97;
 camPan*=Math.exp(-1.66*dt);camTilt*=Math.exp(-2.2*dt);
 const camAngle=a+camPan+.27+.086*sin(s*.045);
 cam.position.set(x+lane11*.72-sin(camAngle)*pull,1.73+roadHeight(s)+camTilt+.012*sin(s*3.4)*pace11*.14,-s+cos(camAngle)*pull);
 cam.lookAt(x+lane11*.68+sin(a)*1.51+.07,roadHeight(s)+.86,-s-cos(a)*1.51);
 cam.rotateZ(-lean*.14);
 if(mode==='talk'){
 cam.position.set(track(lead)-1.33,1.23,-lead-1.32);
 cam.lookAt(track(lead)+.38,.82,-lead)
 }
 $('speed11').textContent=Math.round(pace11*3.6)+' km/sa'+(waiting?'  ·  Yücel bekliyor':lockedStop?'  ·  Durak':'');
}
// Paint on the actual rock surface using its local normal and position.
function waymark(s){
 const geo=new T.IcosahedronGeometry(1,4),p=geo.attributes.position,uv=[];
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 let r=1+.043*sin(x*6+y*3)*cos(z*5)+.014*sin(y*22+z*5);
 p.setXYZ(i,x*r,y*r,min(.77,z)*r);uv.push((x+.99)/2,(y+1)*.5)
 }
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
 let ink=painted((g,r)=>{
 g.fillStyle='#aa9173';g.fillRect(0,0,512,512);
 for(let i=0;i<3500;i++){
 g.fillStyle=r()<.5?'#4b34251c':'#fcdba936';g.fillRect(r()*512,r()*512,2+r()*13,1+r()*4)
 }
 g.translate(256,224);g.rotate(-.094);
 for(let j=0;j<2;j++)for(let i=0;i<34;i++){
 g.strokeStyle=j?'#932411aa':'#ffedc991';g.lineWidth=1+r()*3;
 let v=j*39+i-33;
 g.beginPath();g.moveTo(-87+r()*11,v+19+r()*4);g.lineTo(0,v-13+r()*3);g.lineTo(79+r()*13,v+18+r()*3);g.stroke()
 }
 for(let i=0;i<1800;i++){g.fillStyle='#a38968a0';g.fillRect(r()*200-100,r()*134-67,r()*3,r()*3)}
 },512,512);ink.bumpMap=maps.tuff;ink.bumpScale=.055;
 const o=put(path10,add(geo,ink,track(s)+2.24,.64,-s,.98,1.32,1.12));o.rotation.y=-.5;
}
highway.scale.z=routeScale;
for(let s of [160,355,545])waymark(s);
const water11=new T.ShaderMaterial({uniforms:{tick:{value:0}},vertexShader:`
varying vec2 v;uniform float tick;
void main(){vec3 p=position;v=p.xy;p.z+=.024*sin(p.x*3.+p.y*7.-tick*3.)+.017*cos(p.x*5.-p.y*5.-tick*4.);
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
varying vec2 v;uniform float tick;
void main(){
 float t=tick;float a=sin(v.y*9.+1.7*sin(v.x*1.2-t*2.)+.91*cos(v.x*4.-t*3.));
 float b=cos(v.y*31.+4.*sin(v.x*2.4-t*4.+v.y*3.)+sin(v.y*15.));
 vec3 c=mix(vec3(.025,.117,.126),vec3(.107,.326,.338),a*.38+.5);
 c+=vec3(.39,.44,.44)*smoothstep(.84,1.,a*b);
 c*=.68+.32*smoothstep(.75,2.15,abs(v.x));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`});
{
 const mid=spanCentre,center=track(mid),lane=highway.children[0].geometry,p=lane.attributes.position;
 for(let i=0;i<p.count;i++){
 let d=abs((180-p.getZ(i))*routeScale-mid);
 let depth=clamp((6.45-d)/2.46,0,1);
 p.setY(i,p.getY(i)*(1-depth)-depth*2.24)
 }
 lane.computeVertexNormals();p.needsUpdate=true;
 for(let b of highway.children.slice(1,3)){
 let m=new T.Matrix4();for(let i=0;i<b.count;i++){b.getMatrixAt(i,m);if(abs(-m.elements[14]*routeScale-mid)<10.6)b.setMatrixAt(i,m.makeScale(0,0,0))}b.instanceMatrix.needsUpdate=true
 }
 const river=put(path10,add(new T.PlaneGeometry(113,16,144,30),water11,center,-1.09,-mid));river.rotation.x=-PI/2;
 for(let i=-28;i<=28;i++)for(let side of [-1,1]){
 let x=center+i*.97,z=-mid+side*R(5.6,7.4);
 if(abs(x-track(-z))>1.83)boulder(path10,x,-.97,z,R(.37,1.18),R(.26,1.23),1.29)
 }
 for(let j=0;j<40;j++){
 let s=mid-6.825+j*.35;
 let q=plank10(path10,wood,track(s),roadHeight(s)-.055,-s,2.95,.124,.338);q.rotation.y=-Math.atan(slopeAt(s));q.rotation.z=R(-.006,.006);
 for(let side of [-1,1]){
 let x=track(s)+side*1.24;
 put(path10,post(iron,x,roadHeight(s)+.011,-s,.021,.015))
 }
 }
 for(let side of [-1,1])for(let i=0;i<=8;i++){
 const s=mid-7+i*1.75,x=track(s)+side*1.29,y=roadHeight(s);
 plank10(path10,aged,x,y-.53,-s,.166,2.98,.169);
 if(i===8)continue;
 let xx=track(s+1.75)+side*1.29,yy=roadHeight(s+1.75);
 for(let h of [-.18,.432,.911])pipe11(path10,h<0?bronze:wood,[x,y+h,-s],[xx,yy+h,-s-1.75],h<0?.129:.067);
 pipe11(path10,aged,[x,y-.87,-s],[xx,yy-.21,-s-1.75],.063)
 }
}
for(let i=0;i<70;i++){
 const s=8+i*10.1,x=track(s)+(i%2?-1:1)*R(4.6,6.8);
 if(abs(s-spanCentre)<10)continue;put(path10,post(bark,x,1.91,-s,.12,5.3));put(path10,add(geo10,ivy,x,4.06,-s,1.2,R(1.66,3.32),1.22))
}
for(let j=0;j<7;j++)for(let i of [-1,1])boulder(path10,track(735)+i*(4.1+j*2.93),1.86,-738.0+R(-1,1),3.18,R(4.88,9.11),4.21);
boulder(path10,track(735),5.45,-738.0,5.27,3.35,3.43);
egg(path10,new T.MeshBasicMaterial({color:0x0c0907}),track(735),0,-737.6,2.71,3.41,1.52);
for(let i=0;i<12;i++){
 let a=i*PI/11;
 boulder(path10,track(735)+2.73*cos(a),3.13*sin(a),-736.73,.762+R(0,.41),.99,1.066)
}
for(let i of [-1,1])put(path10,post(wood,track(735)+i*1.58,1.11,-735.91,.117,2.31));
plank10(path10,wood,track(735),2.24,-735.91,3.47,.223,.249).rotation.z=.033;
for(let i=0;i<70;i++){
 let s=R(717,737),x=track(s)+R(-3.5,3.5);if(abs(x-track(s))<1.94)continue;boulder(path10,x,0,-s,.22,R(.09,.29),.19)
}
for(let i=0;i<1200;i++){
 let s=R(0,735),x=track(s)+(i%2?-1:1)*R(1.79,3.92);if(abs(s-spanCentre)<10)continue;put(path10,add(blob,ivy,x,.036,-s,.15,.243,.156))
}
batch(path10);
const flood10=new T.PointLight(0xffc273,17,9);gallery.add(flood10);
const marb=group(gallery),marbleShadow=egg(gallery,new T.MeshBasicMaterial({color:0x191007,transparent:true,opacity:.52}),0,.014,0,.035,.001,.028);
{
 const shell=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
 varying vec3 n;varying vec3 v;void main(){
 vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}`,
 fragmentShader:`varying vec3 n;varying vec3 v;void main(){
 vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
 float f=pow(1.-clamp(dot(N,V),0.,1.),2.);
 float glint=pow(max(0.,dot(R,normalize(vec3(-.48,.71,.41)))),58.)+pow(max(0.,dot(R,normalize(vec3(.71,.45,.21)))),110.);
 vec3 c=mix(vec3(.65,.32,.018),vec3(.99,.86,.43),f)+vec3(.22,.17,.07)*max(0.,R.y)+glint*2.;
 gl_FragColor=vec4(c,.29+.61*f+glint);
 #include <colorspace_fragment>
 }`});
 put(marb,add(new T.SphereGeometry(.026,36,28),shell,0,0,0));
 for(let i=0;i<3;i++){
 let pts=[];for(let j=0;j<=24;j++){let a=j/24,q=a*4.2+i*2.094,r=.013*sin(a*PI);pts.push(V(r*cos(q),.044*(a-.5),r*sin(q)))}
 let m=new T.MeshPhongMaterial({color:[0xffb900,0xffdd57,0xff8c0a][i],emissive:0x884100,shininess:82});
 put(marb,add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),32,.0056,9,false),m,0,0,0))
 }
}
function marbleDrop(t,z){
 marb.visible=marbleShadow.visible=t>=79.6;
 let u=max(0,t-79.6),r=min(1,u/3.08),k=1-(1-r)**2;
 let y=.027;
 if(u<.31)y+=.47*(1-(u/.31)**2);
 else if(u<.57)y+=.08*sin((u-.31)*PI/.26);
 else if(u<.71)y+=.023*sin((u-.57)*PI/.14);
 marb.position.set(.345-.321*k,y,-5.18+1.465*k);
 marb.rotation.set(k*56,0,k*11);
 marbleShadow.position.set(marb.position.x,.006,marb.position.z);
}
// Fixed-step granular slide. Each slab uses a bounding sphere for contact.
falling.visible=false;
const roof12=group(gallery),chunks12=[],cloud12=[],braces12=[];
for(let i of [-1,1]){
 const pivot=group(roof12,2.35*i,3.16,-3);
 plank10(pivot,wood,-1.19*i,0,0,2.4,.305,.39);
 braces12.push(pivot)
}
for(let j=0;j<4;j++)for(let i=0;i<6;i++){
 const r=R(.405,.49),x=(i-2.5)*.92+R(-.08,.08),z=-2.72+(j%2-.5)*.85;
 const o=boulder(roof12,x,3.81+Math.floor(j/2)*1.01,z,r*1.33,r*1.16,r*1.22);
 chunks12.push({o,r,release:.054*abs(x)+j*.074,v:V(R(-.68,.68),-.22,R(-.39,.48)),spin:R(-1.68,1.68)})
}
for(let i=0;i<41;i++){
 const r=R(.05,.176),o=boulder(roof12,R(-2.3,2.3),R(3.32,3.64),R(-3.14,-2.14),r,r*.82,r*1.43);
 chunks12.push({o,r,release:R(-.09,.23),v:V(R(-2,2),R(-2,0),R(-1,2)),spin:R(-5,5)})
}
const haze12=painted(g=>{
 let gr=g.createRadialGradient(64,64,0,64,64,64);
 gr.addColorStop(0,'#fff8e6ed');gr.addColorStop(.43,'#ffe7cc88');gr.addColorStop(1,'#ffe7cc00');
 g.fillStyle=gr;g.fillRect(0,0,128,128)
},128,128).map;
for(let j=0;j<36;j++){
 const sp=new T.Sprite(new T.SpriteMaterial({map:haze12,color:0xb39070,depthWrite:false,transparent:true,rotation:R(0,PI)}));
 roof12.add(sp);cloud12.push({sp,x:R(-2.3,2.3),speed:R(.28,1.18),delay:j<7?R(-.38,.07):R(.66,1.24),top:j<7})
}
let sim12=-.4;
function slide12(t){
 const a=t-146.38,dt=1/60;
 while(sim12<min(4,a)){
 sim12+=dt;
 for(let c of chunks12){
 if(sim12<c.release)continue;
 c.v.y-=9.81*dt;c.o.position.addScaledVector(c.v,dt);
 c.o.rotation.z+=dt*c.spin;c.o.rotation.x+=dt*c.v.z
 }
 for(let pass=0;pass<3;pass++)for(let i=0;i<chunks12.length;i++){
 const c=chunks12[i],p=c.o.position;
 if(sim12<c.release)continue;
 for(let j=0;j<i;j++){
 const b=chunks12[j],q=b.o.position,d=p.distanceToSquared(q),sum=b.r+c.r;
 if(d>=sum*sum||d<1e-9||sim12<b.release)continue;
 const n=p.clone().sub(q).normalize(),f=b.r**3/(b.r**3+c.r**3),push=sum-Math.sqrt(d);
 p.addScaledVector(n,push*f);q.addScaledVector(n,-push*(1-f));
 const impulse=max(0,1.16*(b.v.dot(n)-c.v.dot(n)));
 c.v.addScaledVector(n,f*impulse);b.v.addScaledVector(n,-(1-f)*impulse);
 c.spin*=.96;b.spin*=.96
 }
 if(p.y<c.r){p.y=c.r;c.v.y=abs(c.v.y)*.22;c.v.x*=.77;c.v.z*=.72;c.spin*=.63}
 p.x=clamp(p.x,-2.84+c.r,2.84-c.r);
 p.z=clamp(p.z,-3.72+c.r,-1.76+c.r*-.95)
 }
 }
 braces12.forEach((o,i)=>o.rotation.z=(i?1:-1)*(.044*ease12((t-123)/4)+1.16*ease12((a+.24+i*.1)/.69)));
 for(let {sp,x,speed,delay,top} of cloud12){
 const u=a-delay;sp.visible=u>0&&u<7;if(!sp.visible)continue;
 sp.position.set(x+.21*sin(u*speed+x),top?3.16-u*1.48:.18+u*speed,-2.2+min(.97,u*speed));
 sp.scale.setScalar(.32+Math.sqrt(u)*1.75);sp.material.opacity=.45*ease12(u/.36)*(1-ease12(u/7))
 }
 if(a>-.5&&a<4){
 const hit=.087*Math.exp(-abs(a-.79)*2)+.024*Math.exp(-abs(a)*2);
 cam.position.x+=sin(a*63)*hit;cam.position.y+=cos(a*45)*hit
 }
}

const feet=new T.Group();scene.add(feet);
for(let i of [-1,1]){egg(feet,jean10,.144*i,-.422,-.388,.092,.115,.343);egg(feet,coal,.144*i,-.391,-.706,.108,.093,.148)}
feet.visible=false;
sun.intensity=3.58;scene.fog.density=.011;
let stageTime=0,ride=false,pushes=0,amp=.21,lastPump=-9,dir=0,pumpTimer=0,secret=0,signal=0,beat=[],lastHint=-80,breath=0;
const tasks=[
'Yücel’le konuş.','Çınar ağacına yaslanıp say.','Yücel’i bul.','Ağaca dön. Bir el daha.','Yücel bu kez nerede?','Kırmızı beyaz topu bul.','Kolonların arasına nişan al.','Salıncağa bin.','Dedenin tamir ettiği sandığa bak.','Kasaların yanında pirinç pimi ara.','Pimi sandığa götür.','Yücel çınarın yanında seni bekliyor.','Annen arkasını dönünce bahçe kapısından çık.','Yücel’i takip et. İlk kayada dur.','Köprüden geçip Yücel’e yetiş.','Kırmızı işaretleri takip et.','Patikanın sonundaki mağaraya ulaş.','Mağaranın önünde Yücel’le konuş.'];
const spots=[[.03,1.46],[-4.48,1],[-10.573,1.18],[-4.48,1],[11.593,1.18],[7.24,2.68],[.04,-.949],[-2.48,1.1],[-7.37,-1.7],[-8.91,1.62],[-7.37,-1.7],[-3.96,1.98],[0,3.82]];
const hideHint=['','', 'Tahta kasaların arkasından bir kıkırtı geliyor.','', 'Çamaşırların yanındaki kasaların arkasına bak.','Top kesilmiş odunlara çarpmıştı.','','','Evin solundaki sandığın başında.','Pim soldaki kasanın önünde parlıyor.'];
const guarded=()=>cos(time*1.05)>.12;
function sound(){
 try{
 if(!audio10){
 const a=audio10=new (window.AudioContext||window.webkitAudioContext)(),buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=buf.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const src=a.createBufferSource(),f=a.createBiquadFilter(),vol=a.createGain();src.buffer=buf;src.loop=true;f.type='bandpass';f.frequency.value=5300;f.Q.value=9;vol.gain.value=.044;src.connect(f).connect(vol).connect(a.destination);src.start();a.wind=vol;a.noise=buf
 }
 audio10.resume()
 }catch{}
}
function fx(hz,duration,vol=.067,noise=false,offset=0,end=hz*.59){
 let a=audio10;if(!a)return;
 let s=noise?a.createBufferSource():a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+offset;
 if(noise){s.buffer=a.noise;s.loop=true;f.frequency.value=hz}else{s.frequency.value=hz;s.frequency.exponentialRampToValueAtTime(end,t+duration);f.frequency.value=7000}
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 s.connect(f).connect(g).connect(a.destination);s.start(t);s.stop(t+duration+.03)
}
function taps(){fx(302,.119,.13);fx(302,.119,.13,false,.289);fx(270,.46,.13,false,.58)}
function save(){try{localStorage.setItem(save10,JSON.stringify({phase,choice}))}catch{}}
function load10(){try{let a=JSON.parse(localStorage.getItem(save10));if(a&&Number.isInteger(a.phase)&&tasks[a.phase]){choice=a.choice||{};phase=a.phase;$('reset').hidden=false}}catch{}}
function fade10(){ $('fade').animate([{opacity:1},{opacity:0}],{duration:870,easing:'ease-out'})}
function target10(){
 if(phase===6)return [ball.position.x,ball.position.z];
 if(!outside)return spots[phase];
 const s=landmarks[min(4,phase-12)];return [track(s),-s]
}
function face(x,z){yaw=Math.atan2(user.x-x,user.z-z);pitch=-.073}
function spawn10(n,restore=false){
 phase=n;stageTime=0;lastHint=-80;const old=outside;outside=n>=13;
 village.visible=yard.visible=rangeObj.visible=floor.visible=peb.visible=mom.visible=grand.visible=!outside;
 grass.visible=!outside&&level>0;highway.visible=path10.visible=outside;
 gallery.visible=me.visible=false;sky.visible=bro.visible=true;sun.intensity=3.58;ambient9.intensity=1.38;scene.fog.color.copy(storyFog);scene.fog.density=outside?.022:.011;
 if(!outside&&bikeA.root.visible){bikeA.mount(false);bikeY.mount(false);pedalling=false}
 if(outside){
 me.visible=true;initRide(n,restore);
 }else{
 let pos=({0:[.04,.23],1:[-2.91,.04],2:spots[2],3:[-6.42,1.11],4:spots[4],5:[6.13,2.45],6:[0,3.41],7:[-1.48,1.8],8:[-5.91,-.89],9:[-6.17,-1.06],10:[-6.17,-1.06],11:spots[11],12:[.84,3.46]})[n];bro.position.set(pos[0],0,pos[1]);
 if(restore){user.set(1.25,0,2.62);face(...target10())}
 }
 if(n===6)start14();
 else ball.position.set(n<5?1.37:7.29,.13,n<5?1.28:2.74);
 ball.visible=n<=6;pin10.visible=n===9;renderer.shadowMap.needsUpdate=true;
 if(n===12){user.set(-3.78,0,2.52);face(0,4)}
 if(old!==outside)fade10();save()
}
function state(s){braking=false;
 mode=s;playing=s==='walk';clearKeys();
 for(let [name,k] of [['play','walk'],['menu','menu'],['lines','talk'],['cinema','film'],['ending','end']])$(name).hidden=s!==k;
 if(s==='count')$('lines').hidden=false;
 $('toast').hidden=true;
 $('lines').classList.toggle('counting13',s==='count');
 if(!playing&&document.pointerLockElement)document.exitPointerLock();
 if(playing&&!mobile)canvas.requestPointerLock?.()?.catch(()=>{})
}
function begin10(){
 sound();
 if(!started){started=true;spawn10(phase,true);fade10();$('reset').hidden=false;$('start').innerHTML='Devam et <b>→</b>';state('walk');toast(phase?'Son Yaz · Kaldığın yerden':'Akçeören, Nevşehir  ·  17 Ağustos 1989');setTimeout(()=>$('hint').style.opacity=0,7800)}
 else state(beforePause||'walk')
}
function pause10(){if(!started||mode==='menu'||mode==='end')return;beforePause=mode;state('menu');audio10?.suspend()}
$('start').onclick=begin10;$('pause').onclick=pause10;$('reset').onclick=$('again').onclick=()=>{try{localStorage.removeItem(save10)}catch{}location.reload()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause10()});
onblur=pause10;
function line10(who,text,options){
 state('talk');$('who').textContent=who;$('words').textContent=text;$('answers').replaceChildren();
 for(let [name,fn] of options){let b=document.createElement('button');b.textContent=name;b.onclick=fn;$('answers').append(b)}
}
function lines10(lines,done){function next(){let [who,text]=lines.shift();line10(who,text,[[lines.length?'Devam  ›':'Tamam',lines.length?next:done]])}next()}
function advance(n,tip){state('walk');spawn10(n);if(tip)toast(tip)}
// Local relief for the plane tree only. Keep the original colour map.
const tree13=village.children.find(o=>o.geometry===stem);
if(tree13){
 const detail=painted((g,r)=>{
 g.fillStyle='#a4a4a4';g.fillRect(0,0,1536,1536);
 for(let i=0;i<1850;i++){
 let x=r()*1536,y=r()*1536,w=1+r()**3*11,h=8+r()**3*156,angle=r()*.19-.095;
 g.beginPath();g.moveTo(x,y);
 for(let j=0;j<h;j+=3){x+=angle*3+(r()-.5)*3.7;y+=3;g.lineTo(x,y)}
 for(const [a,col,off] of [[1.45,'#f4f4f471',-w*.6],[1,'#444444a0',0],[.4,'#11111199',0]]){
 g.save();g.translate(off,0);g.strokeStyle=col;g.lineWidth=w*a;g.stroke();g.restore()
 }
 }
 },1536,1536).map;
 detail.colorSpace=T.NoColorSpace;
 const m=bark.clone();m.bumpMap=detail;m.bumpScale=.008;
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float ridge=texture2D(bumpMap,vBumpMapUv).r;
 diffuseColor.rgb*=.53+ridge*.95;
 diffuseColor.rgb*=.7+texture2D(map,vMapUv*vec2(6.,3.)).r*2.8;`);
 };
 tree13.material=m;
}

// Eye-space foreground, rendered separately to keep the tree in focus.
function makePeek13(){
 const hands=new T.Scene(),eye=new T.OrthographicCamera(-2,2,1,-1,.01,12);
 eye.position.z=5;
 const rt=new T.WebGLRenderTarget(512,256),sides=[];
 const skin=new T.ShaderMaterial({
 vertexShader:`varying vec3 N;varying vec2 st;void main(){
 st=uv;N=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 N;varying vec2 st;
 float crease(float x,float w){return exp(-abs(x)/w);}
 void main(){
 vec3 n=normalize(N);float rim=pow(1.-abs(n.z),1.8);
 float light=clamp(.52+.37*n.y-.12*n.x,0.,1.);
 float x=st.x+.008*sin(9.*st.y)+.003*sin(34.*st.y);
 float folds=crease(x-.393,.008)+crease(x-.416,.006)+crease(x-.682,.006)+.5*crease(x-.698,.005);
 float grain=fract(sin(dot(floor(st*vec2(460.,240.)),vec2(14.44,48.87)))*4487.);
 vec3 skin=mix(vec3(.033,.009,.006),vec3(.33,.105,.044),light*light);
 skin+=vec3(.45,.087,.019)*rim+vec3(.078,.019,.009)*smoothstep(.69,1.,x);
 skin*=.28+.62*smoothstep(.03,.61,x);
 skin*=1.-.45*folds+.07*(grain-.5)+.029*sin(620.*st.y+38.*sin(st.x*5.));
 gl_FragColor=vec4(skin,1.);}`
 });
 for(const side of [-1,1]){
 const hand=group(hands),digits=[];
 const flesh=new T.MeshBasicMaterial({color:0x37160c});
 for(const [x,y,w,h] of [[2.1,-.05,1.09,1.24],[2.55,-.76,1.14,1.25],[1.66,.68,.84,.61]]){
 const pad=new T.Mesh(new T.SphereGeometry(1,24,16),flesh);pad.position.set(x,y,-.19);pad.scale.set(w,h,.34);hand.add(pad)
 }
 for(let j=0;j<4;j++){
 const len=[1.85,2.05,1.97,1.64][j]+(side===1?.085:0),radius=[.26,.255,.244,.224][j];
 const geo=new T.PlaneGeometry(1,1,66,36),pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<pos.count;i++){
 const u=uv.getX(i),v=uv.getY(i),a=2*PI*v;
 const tip=Math.sqrt(max(.00001,1-pow(max(0,(u-.87)/.13),2)));
 const r=radius*tip*(1.19-.28*u+.04*cos(5*PI*u)-.023*cos(12*PI*u));
 pos.setXYZ(i,-u*len,cos(a)*r-.068*u*u+.018*sin(5*u+j),sin(a)*r*.91+.16*sin(PI*u)+.065*u);
 }
 geo.computeVertexNormals();skin.side=T.DoubleSide;
 const finger=new T.Mesh(geo,skin);finger.position.set(1.55,[.877,.362,-.339,-.86][j],.16);
 hand.add(finger);digits.push(finger)
 }
 sides.push({hand,digits,side});
 }
 const overlay=new T.Scene(),mixMat=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,
 uniforms:{tex:{value:rt.texture},delta:{value:new T.Vector2()},amount:{value:0}},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D tex;uniform vec2 delta;uniform float amount;
 void main(){
 vec4 c=vec4(0.);
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
 vec2 p=vec2(float(i),float(j));c+=texture2D(tex,v+p*delta)*(3.-abs(p.x))*(3.-abs(p.y))/81.;
 }
 float edge=smoothstep(.12,.69,length((v-.5)*vec2(1.,1.13)));
 vec3 col=c.rgb/max(.001,c.a)*(1.-.79*edge);
 float shadow=amount*(.05+.8*edge)*(1.-c.a);
 gl_FragColor=vec4(col*c.a/max(.001,c.a+shadow),min(1.,c.a+shadow));
 #include <colorspace_fragment>
 }`});
 overlay.add(new T.Mesh(new T.PlaneGeometry(2,2),mixMat));
 return (t,k)=>{
 const aspect=cam.aspect,wide=clamp(aspect,1.05,2.65);
 eye.left=-wide;eye.right=wide;eye.updateProjectionMatrix();
 const peek=.14*ease12((t-2.5)/.5)*(1-ease12((t-3.33)/.58))+.09*ease12((t-4.56)/.54);
 for(const {hand,digits,side} of sides){
 const f=ease12((t-(side>0?.56:.45))/.77)*(1-ease12((t-(side>0?6.07:6.16))/.72));
 hand.position.set(side*(.065+(1-f)*1.38+.023*sin(t*3.3+side)),(f-1)*2.31+.025*sin(t*2.4+side),side*.32);
 hand.scale.x=side*max(.68,wide/2.28);
 hand.rotation.z=side*(.42*(1-f)+.033*sin(2.28*t+side)+.044)+.089;
 digits.forEach((digit,j)=>{
 digit.rotation.z=(j<2?-1:1)*(peek*.48+.014*sin(3*t+j+side))+.012*cos(t*5+j)+.022*(j-1.5);
 digit.rotation.y=.038*sin(3*t+j*.47);
 })
 }
 const prev=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
 renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.render(hands,eye);
 renderer.setRenderTarget(null);renderer.setClearColor(prev,alpha);
 mixMat.uniforms.delta.value.set(.011/wide,.011);mixMat.uniforms.amount.value=k;
 renderer.autoClear=false;renderer.render(overlay,eye);renderer.autoClear=true
 }
}
let peek13,origin13,rot13,treeYaw13;
function counting13(t){
 const lean=ease12(t/.97)*(1-ease12((t-6.09)/.91)),breath=sin(t*2.52);
 const a=treeYaw13+.026*lean*sin(t*1.69);
 cam.position.copy(origin13).lerp(V(-4.8+.805*sin(a),1.19+.009*breath,.4+.805*cos(a)),lean);
 cam.rotation.set(-.052+.016*breath*lean,a,.018*lean*sin(t*1.93),'YXZ');
 cam.quaternion.slerp(rot13,1-ease12(t/.69));
 bro.visible=t<.18;
 $('words').textContent=t<.74?'':t<5.74?String(1+Math.floor((t-.74)*2)):'Önüm, arkam, sağım, solum ebe!';
 sky.position.copy(cam.position);dust.position.copy(cam.position);renderer.render(scene,cam);
 peek13(t,lean)
}
function count10(){
 peek13??=makePeek13();origin13=cam.position.clone();rot13=cam.quaternion.clone();
 treeYaw13=Math.atan2(user.x+4.8,user.z-.4);
 $('fade').getAnimations().forEach(v=>v.cancel());$('fade').style.opacity=0;
 state('count');$('lines').hidden=false;$('who').textContent='Alperen';$('answers').replaceChildren();clock=0
}
function climb10(){
 ride=true;pushes=0;amp=.22;lastPump=-9;pumpTimer=0;clearKeys();$('jump').hidden=true;toast('Salıncak geriye geldiğinde hız al.')
}
function push10(){
 if(lastPump===dir)return;
 if(Math.cos(pumpTimer*1.68)<.12){toast('Biraz daha geriye gelmesini bekle.');return}
 lastPump=dir;amp+=.134;pushes++;fx(430,.35,.04);
 if(pushes===4){
 ride=feet.visible=false;$('jump').hidden=false;swing.rotation.x=0;user.set(-1.62,0,1.86);face(-2.75,1.1);
 lines10([['Yücel','Az daha göğe değiyordun! Bir daha, abi!'],['Yücel','Abi! Gelsene, sana bir şey söyleyeceğim.']],()=>advance(11,'Çınar ağacına dön.'))
 }
}
// The gate is 4.36 m wide between its stone faces. +Z points out of the yard.
const spot14=V(0,.142,-.46),shade14=egg(scene,new T.MeshBasicMaterial({color:0x301902,transparent:true,opacity:.45,depthWrite:false}),0,.012,0,.19,.008,.15);
shade14.visible=false;shade14.castShadow=false;
let game14=null;
function reset14(){
 for(const k of [me,bro]){
 k.rotation.set(0,0,0);k.position.y=0;k.userData.body.rotation.set(0,0,0);
 k.userData.body.position.y=0;
 for(const limb of [...k.userData.arms,...k.userData.legs])limb.rotation.set(0,0,0)
 }
 me.visible=shade14.visible=false;game14=null;
 for(let root of [ball,me,bro])root.traverse(o=>{if(o.isMesh)o.castShadow=true});
 $('jump').hidden=false;$('dot').style.display='';
}
function start14(){
 ball.traverse(o=>o.castShadow=false);bro.traverse(o=>o.castShadow=false);me.traverse(o=>o.castShadow=false);
 game14={n:0,score:[0,0],called:false};
 $('jump').hidden=true;fall=walk=0;shade14.visible=true;ready14()
}
function ready14(){
 const g=game14,def=g.n>=3;
 Object.assign(g,{def,stage:def?'set':'aim',t:0,kx:0,dive:null,keeper:def?me:bro,angle:0});
 me.visible=def;user.set(0,0,def?3.54:-2.25);yaw=PI;pitch=-.098;
 ball.position.copy(spot14);g.keeper.position.set(0,0,3.54);
 if(def)bro.position.set(.41,0,-1.91);

}
const side14=()=>clamp(mx+Number(!!keys.KeyD)-Number(!!keys.KeyA),-1,1);
function dive14(){
 const g=game14;if(!g?.def||!['set','run','flight'].includes(g.stage)||g.dive)return;
 const x=side14();g.dive={age:0,start:g.kx,dir:abs(x)<.16?0:Math.sign(x)}
}
function shoot10(){
 const g=game14;
 if(g.def)return dive14();
 if(g.stage!=='aim')return;
 const x=6.25*Math.tan(yaw-PI),h=1.202+6.25*Math.tan(pitch)/cos(yaw-PI);
 launch14(x,clamp(h,.15,2.05))
}
function launch14(x,h){
 const g=game14,Tf=g.def?.88:.72;
 Object.assign(g,{stage:'flight',t:0,travel:Tf,tx:x,th:h,blocked:false,
 vx:x/Tf,vz:4.46/Tf,vy:(h-.142)/Tf+4.905*Tf,
 reaction:.212+Math.random()*.192});
 fx(122,.16,.17);fx(670,.086,.075,true)
}
function result14(kind){
 const g=game14;
 if(kind==='Gol!')g.score[+g.def]++;
 g.stage='loose';g.t=0;
 toast(kind+'   ·   Alperen '+g.score[0]+' – '+g.score[1]+' Yücel');
 if(kind==='Gol!'){fx(282,.14,.06);fx(415,.17,.06,false,.126)}
 else fx(171,.14,.11,true)
}
function chase14(){
 const g=game14,p=ball.position;
 g.stage='fetch';g.t=0;g.path=[];bro.position.y=0;
 if(p.z>4.16&&bro.position.z<3.65)g.path.push(V(clamp(p.x,-1.45,1.45),0,3.8));
 g.path.push(V(p.x,0,p.z-.29));
 g.dive=null
}
function run14(dt){
 const g=game14,b=bro.position,target=g.path[0],dx=target.x-b.x,dz=target.z-b.z,d=Math.hypot(dx,dz);
 if(d>.018){
 const f=min(1,dt*min(3.12,.93+3*d)/d);
 b.x+=dx*f;b.z+=dz*f;bro.rotation.y=Math.atan2(dx,dz);
 }else{
 g.path.shift();
 if(!g.path.length){
 if(g.stage==='fetch')bro.rotation.y=0;
 if(g.stage==='fetch'){g.stage='pick';g.t=0;bro.rotation.z=0;bro.position.y=0}
 else {g.stage='place';g.t=0}
 }
 }
}
function updateBall(dt){
 if(phase!==6||!game14)return;
 const steps=Math.ceil(dt*120);
 for(let i=0;i<steps&&playing&&game14;i++)tick14(dt/steps)
}
function tick14(dt){
 const g=game14,p=ball.position,b=bro.position;
 g.t+=dt;
 const t=g.t;
 if(g.dive){
 const d=g.dive;d.age+=dt;
 g.kx=clamp(d.start+d.dir*1.22*ease12(d.age/.54),-1.62,1.62);
 if(d.age>1.15)g.dive=null
 }else if(g.def&&['set','run','flight'].includes(g.stage))g.kx=clamp(g.kx+side14()*dt*2.6,-1.76,1.76);
 if(g.def||!['pick','place','fetch','carry','return'].includes(g.stage))g.keeper.position.x=g.kx;
 if(g.stage==='aim'){
 yaw=clamp(yaw+side14()*dt*.53,PI-.43,PI+.43);
 pitch=clamp(pitch+((keys.KeyW?1:0)-(keys.KeyS?1:0)-mz)*dt*.32,-.18,.115);
 g.kx=.17*sin(2.9*t);
 }else if(g.stage==='set'&&t>1.48){
 g.stage='run';g.t=0;g.goal=(Math.random()<.5?-1:1)*R(.42,1.97);g.height=R(.21,1.41)
 }else if(g.stage==='run'){
 const f=ease12(t/.74);
 b.set(.41-.24*f,0,-1.91+1.13*f);
 if(g.n===5&&!g.called&&t>=.57){
 g.called=true;
 lines10([['Tamer','Alperen! Şu sandığın kapağını tutar mısın evlat?'],['Yücel','Dede, bir tane kaldı!'],['Tamer','Hadi son bir tane. Sonra ikiniz de yanıma gelin.']],()=>{state('walk');g.t=.57})
 }else if(t>=.74)launch14(g.goal,g.height)
 }else if(g.stage==='flight'||g.stage==='loose'){
 if(g.stage==='flight'&&!g.def&&!g.dive&&t>=g.reaction){
 const want=g.tx-g.kx;g.dive={age:0,start:g.kx,dir:abs(want)<.68?0:Math.sign(want)}
 }
 const prev=p.z;
 g.vy-=9.81*dt;p.y+=g.vy*dt;p.z+=g.vz*dt;p.x+=g.vx*dt;
 ball.rotation.x+=dt*g.vz/.142;ball.rotation.z-=dt*g.vx/.142;
 if(p.y<.142){p.y=.142;if(g.vy<-.86)fx(126,.065,.041);g.vy=g.vy<-.65?-g.vy*.32:0}
 if(g.stage==='flight'){
 if(prev<3.48&&p.z>=3.48){
 const d=g.dive,reach=d?sin(PI*clamp((d.age-.04)/.77,0,1)):0;
 const center=g.kx+(d?.dir||0)*.17*reach;
 const top=(g.def?1.23:1.04)+reach*(d?.dir ? .22 : .55);
 if(abs(p.x-center)<.35+.155*reach&&p.y<top&&p.y>.36*reach-.16){
 g.vz*=-.39;g.vx*=.4;g.vy=1.3;result14('Kurtarış!')
 }
 }
 if(g.stage==='flight'&&p.z>=3.54&&abs(p.x)>=2.038&&p.y<1.69){
 g.vz*=-.34;g.vx*=-.53;g.vy=.74;result14('Direkten döndü!')
 }else if(g.stage==='flight'&&p.z>=4){
 result14(abs(g.tx)<=2.038&&g.th<=1.6?'Gol!':'Dışarı!');
 g.vz*=.74;g.vx*=.25
 }
 }else{
 const drag=Math.exp(-dt*(p.y<=.144?5:2.9));g.vx*=drag;g.vz*=drag;
 p.x=clamp(p.x,-2.28,2.28);
 if(t>1.17)chase14()
 }
 }else if(g.stage==='fetch'||g.stage==='carry'){
 run14(dt)
 }else if(g.stage==='pick'){
 if(t>.53){
 g.stage='carry';g.t=0;g.path=[];
 if(b.z>4.11)g.path.push(V(clamp(b.x,-1.55,1.55),0,3.81));
 g.path.push(V(0,0,-.17))
 }
 }else if(g.stage==='place'&&t>.5){
 p.copy(spot14);g.n++;g.t=0;
 if(g.n===6){
 const [a,y]=g.score;
 lines10([['Yücel',a===y?'Berabere kaldık. Yarın yine oynayalım mı?':a>y?'Yarın ilk ben vuracağım ama!':'Bu sefer ben kazandım abi!'],['Alperen','Hadi, dedemi bekletmeyelim.']],()=>{reset14();user.set(0,0,3.18);face(-7.34,-1.84);advance(8)})
 }else if(g.n===3){
 lines10([['Yücel','Şimdi sen geç kaleye. Bak bakalım bunu tutabilecek misin?']],()=>{state('walk');ready14()})
 }else{g.stage='return';g.path=[g.n<3?V(0,0,3.54):V(.41,0,-1.91)]}
 }else if(g.stage==='return'){
 if(g.path.length){const q=g.path[0],v=q.clone().sub(b);bro.rotation.y=Math.atan2(v.x,v.z);b.lerp(q,min(1,dt*3.22/max(.01,v.length())));if(b.distanceTo(q)<.02)ready14()}
 }
 if(['pick','carry','place'].includes(g.stage)){
 const lift=g.stage==='pick'?ease12(t/.53):g.stage==='place'?1-ease12(t/.5):1;
 if(g.stage==='place')bro.rotation.y=PI;
 p.set(b.x+.29*sin(bro.rotation.y),.142+.48*lift,b.z+.29*cos(bro.rotation.y))
 }
}
function pose14(){
 const g=game14,k=g.keeper,s=g.stage,t=g.t,b=bro.userData;
 const chasing=['fetch','carry','return','pick','place'].includes(s);
 for(let o of [bro,me]){
 o.position.y=0;o.rotation.z=0;o.userData.body.rotation.x=0;
 o.userData.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*.13);
 o.userData.legs.forEach(l=>l.rotation.z=0);
 animatePerson(o,0)
 }
 if(g.def||!chasing){
 const d=g.dive,u=d?.age||0,v=d?sin(PI*clamp((u-.035)/.78,0,1)):0;
 const tilt=(d?.dir||0)*(ease12(u/.43)-ease12((u-.74)/.39));
 const crouch=.079+.017*sin(time*5);
 k.rotation.y=PI;k.rotation.z=tilt*1.21;
 k.position.x=g.kx-.46*sin(k.rotation.z);
 k.userData.body.rotation.x=.18*(1-v);
 k.position.y=v*(d?.dir ? .54 : .49)+.066*abs(tilt)-crouch*(1-v)*(1-abs(tilt));
 for(let j=0;j<2;j++){
 const i=j?1:-1;
 k.userData.legs[j].rotation.z=i*(.43-.24*v);
 k.userData.arms[j].rotation.set(-.4-.47*v,0,i*(.87+1.71*v))
 }
 }
 if(chasing){
 animatePerson(bro,['pick','place'].includes(s)?0:.92,1.48);
 if(s==='pick'||s==='place'){
 const a=sin(PI*min(1,t/.53));b.body.rotation.x=.65*a;b.body.position.y=-.11*a
 }
 if(['carry','place','pick'].includes(s))b.arms.forEach((arm,j)=>arm.rotation.set(-1.14,0,j?-.18:.18));
 }else if(g.def){
 bro.rotation.y=0;
 if(s==='run')animatePerson(bro,.89,1.6);
 if(s==='run'||s==='flight'){
 const swing=s==='run'?ease12((t-.43)/.31):1-ease12(t/.4);
 b.legs[0].rotation.x=s==='run'?sin(PI*swing)*.74-.85*swing:-.85*swing;
 b.arms[1].rotation.z=.19+.95*swing;b.body.rotation.x=.19*swing
 }
 }
 shade14.position.set(ball.position.x,.014,ball.position.z);shade14.material.opacity=.48/(1+ball.position.y*1.5);
 if(mode==='talk')return;
 if(g.def){
 cam.position.set(g.kx*.34,1.69,cam.aspect<1?8.03:6.49);cam.lookAt(0,.56,1.3)
 }else{
 cam.position.set(0,1.202,-2.25);cam.rotation.set(pitch,yaw,0,'YXZ');
 if(s!=='aim'){
 let w=s==='flight'?ease12(t/.27):s==='return'?min(1,bro.position.distanceTo(g.path[0]||bro.position)/1.45):1;
 const a=cam.quaternion.clone();cam.lookAt(ball.position.x*.48,.57+.24*ball.position.y,max(1,ball.position.z));cam.quaternion.slerp(a,1-w)
 }
 }
}
function chestHelp(){
 line10('Tamer','Sürgü gene tutukluk yapıyor. Sence neresi takılıyor?',[
 ['Kapağı tutayım.',()=>{choice.lid=true;lines10([['Tamer','Aferin. Şimdi ağırlık kalktı. Çiçekli parça yerine oturmuyor.'],['Tamer','Pirinç pim kasaların oraya yuvarlandı. Bulabilir misin?']],()=>advance(9))}],
 ['Çiçeğe bastın mı?',()=>{choice.lid=false;lines10([['Tamer','Gözünden de bir şey kaçmıyor. Pimi kayıp bunun.'],['Tamer','Şu tahta kasaların dibinde parlayan bir şey var. Bir baksana.']],()=>advance(9))}]
 ])
}
function trailTalk(){
 line10('Yücel','Yokuşun arkasında bir delik buldum. İçeriden rüzgâr geliyor. Gidelim mi?',[
 ['Annem kızar.',()=>{choice.promise=true;lines10([['Yücel','Sadece kapısından bakarız. Söz. Annem çamaşıra dönünce çıkalım.']],()=>advance(12))}],
 ['Kim önce varırsa!',()=>{choice.promise=false;lines10([['Yücel','Şşş! Annem bakıyor. Arkasını dönünce koş.']],()=>advance(12))}]
 ])
}
function gate(){
 if(guarded()){fx(290,.12,.03);lines10([['Ahsen','Alperen! Yola çıkmak yok. Kardeşine de göz kulak ol.'],['Yücel','Bize bakarken geçme, abi!']],()=>advance(12));return}
 advance(13,'İleri sür, sağa sola yön ver. Geri çekerek veya frenle yavaşla.')
}
function trailEvent(){
 if(phase===13)line10('Yücel','Dur, ayakkabımın bağı çözüldü. Bir el atar mısın?',[
 ['Bağını bağla.',()=>{choice.help=true;lines10([['Yücel','İki düğüm at. Bir daha açılmasın.'],['Alperen','Tamam. Köprüye kadar yan yana.']],()=>advance(14))}],
 ['Seni köprüde beklerim.',()=>{choice.help=false;advance(14,'Yücel  ·  O zaman ben de pedala basarım!')}]
 ]);
 else if(phase===14){
 if(-user.z<352){toast('Tahtaların üzerinden karşıya geç.');return}
 lines10([['Yücel',choice.help?'İyi ki bağladın. Zincire dolanacaktı.':'Beni bekleyecektin hani?'],['Alperen','Dur. Birbirimizi kaybedersek nasıl haberleşeceğiz?'],['Yücel','Bizim işaretle. İki kısa, bir uzun.']],()=>{advance(15,'Yücel  ·  Kayaların orada deneyelim.');taps()})
 }
 else if(phase===15){signal=1;beat=[];taps();toast('Taşa iki kez dokun, üçüncüsünde basılı tut.')}
 else if(phase===16)advance(17);
 else movieStart()
}
function knock10(long){
 if(!signal)return;beat.push(long);fx(275,long?.48:.127,.152);
 if(beat.length===3){
 if(!beat[0]&&!beat[1]&&beat[2]){signal=0;lines10([['Yücel','Duydum! Bir daha kaybolursan böyle vur, tamam mı?'],['Alperen','Ben mi kaybolacağım? Sen önümden ayrılma da.']],()=>advance(16))}
 else{beat=[];toast('Yücel  ·  İlk ikisi kısa. Sonuncuyu biraz tut.')}
 }
}
function act10(){
 if(!playing||signal)return;
 if(ride)return push10();
 scan10();if(!near)return;
 switch(phase){
 case 0:line10('Yücel','Abi! Saklambaç oynayalım mı? Ama bu sefer gözünü açmak yok.',[
 ['Tamam, ben ebeyim.',()=>{choice.fair=true;advance(1,'Yücel  ·  Ağacın orada say!')}],
 ['Seni hemen bulurum.',()=>{choice.fair=false;lines10([['Yücel','Öyle mi? İki kere bulursan topu sana veririm.']],()=>advance(1))}]
 ]);break;
 case 1:case 3:count10();break;
 case 2:lines10([['Yücel',choice.fair?'Nereden anladın burada olduğumu?':'Sen kesin baktın!'],['Alperen','Gülerken kasalar bile titriyor.'],['Yücel','Bir daha! Bu sefer bulamazsın.']],()=>advance(3));break;
 case 4:lines10([['Ahsen','Yücel, temiz çamaşıra elini sürme!'],['Yücel','Aa! Top nereye gitti? Az önce odunların oradaydı.']],()=>advance(5));break;
 case 5:lines10([['Yücel','Kapının direkleri kale, boyunu geçerse dışarı! Üç sen vur, üç ben.']],()=>advance(6));break;
 case 6:shoot10();break;
 case 7:climb10();break;
 case 8:chestHelp();break;
 case 9:fx(995,.18,.039);advance(10,'Pirinç pimi aldın.');break;
 case 10:lines10([['Tamer',choice.lid?'Şimdi kapağı bırakabilirsin.':'Şu pimi çiçekli parçanın arkasına oturtalım.'],['Tamer','Önce çiçeğe bastırıyorsun. Sonra sola çekiyorsun. Sakın unutma.'],['Yücel','Hadi abi, sen salıncağa bin de iteyim seni.']],()=>advance(7));break;
 case 11:trailTalk();break;
 case 12:gate();break;
 default:trailEvent()
 }
}
const interactions=['Yücel’le konuş','Gözlerini kapat','Buldum!','Saymaya başla','Buldum!','Topu al','Şut çek','Salıncağa bin','Sandığı incele','Pimi al','Pimi ver','Yücel’i dinle','Bisiklete bin','Yücel’i bekle','Yücel’e seslen','İşareti dene','Girişi incele','İçeri bak'];
function scan10(){
 const [x,z]=target10(),d=Math.hypot(user.x-x,user.z-z);
 near=d<(outside?3.45:phase===6?1.96:phase===12?1.38:1.72);
 let g=tasks[phase],text=interactions[phase];
 if(outside){
 let remain=Math.round(d);if(remain>5)g+='  ·  '+remain+' m';
 if(phase===14&&-user.z<352&&remain<6)g='Tahta köprüyü ortasından geç.';
 near=lockedStop&&stop11()+user.z<3.38;
 if(near){pace11=0;g=phase===16?'Bisikletleri bırak, girişi incele.':'Yücel seni bekliyor.'}
 if(phase===16&&near)text='Girişi incele';
 if(phase===13&&-user.z>57.5&&!choice.trail1){choice.trail1=true;toast('Yücel  ·  Tarladan geçmeyelim. Diken dolu!')}
 if(phase===14&&-user.z>255.0&&!choice.trail2){choice.trail2=true;toast('Yücel  ·  Su çekilince babamla o köprüyü yaptık.')}
 if(phase===15&&-user.z>427.5&&!choice.trail3){choice.trail3=true;toast('Yücel  ·  Burada bağırınca dağ cevap veriyor!');fx(612,.43,.025,false,.7)}
 if(phase===16&&-user.z>627.5&&!choice.trail4){choice.trail4=true;toast('Yücel  ·  Orada! Şu iri kayanın altında.')}
 }
 if(phase===2||phase===4)near=d<1.41&&(phase===2?user.x<-9.97:user.x>10.99);
 if(ride){near=true;text='Hız al';g='Geriye gelirken hız al.  '+pushes+' / 4'}
 if(signal){near=true;text='Taşa vur';g='İki kısa dokunuş, bir uzun basış.  '+beat.length+' / 3'}
 if(phase===6){
 const m=game14,aim=m.stage==='aim';
 near=aim||m.def&&!m.dive&&['set','run','flight'].includes(m.stage);
 text=m.def?'Atla':'Şut çek';
 const help=m.def?(mobile?'Sağa sola kay, atla':'A/D ile kay, boşlukla atla'):'İki kolon arasına nişan al';
 g=(near?help:m.stage==='flight'?'Şut':'Top oyunda')+'  ·  '+(m.n%3+1)+'/3   |   '+m.score.join(' – ');
 $('dot').style.setProperty('display',aim?'block':'none','important')
 }else $('dot').style.display='';
 if(phase===12)g=guarded()?'Annen kapıya bakıyor. Saklan.':'Şimdi! Kapıdan sessizce çık.';
 if(phase===12&&near)text=guarded()?'Bekle…':'Bisiklete bin';
 if(stageTime>22&&time-lastHint>18&&hideHint[phase]){toast(hideHint[phase]);lastHint=time}
 if($('goal').textContent!==g)$('goal').textContent=g;
 $('use').hidden=!near;let label=(mobile?'':'E  ·  ')+text;if($('use').textContent!==label)$('use').textContent=label
}
function allowed(x,z){
 if(outside){
 let s=-z;
 if(s<.05||s>landmarks[min(4,phase-12)]+(phase>=16?.37:1.91))return false;
 if(phase===14&&abs(s-139)<1.62)return abs(x-bend(139)-.24)<.9;
 return abs(x-bend(s))<(abs(s-64)<1.74?1.59:3.41)
 }
 return x>-10.7&&x<12.75&&z>-7.43&&z<3.88&&!(abs(x-2)<4.78&&z< -2.62)&&!villageBlocks.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])
}
function move10(dt){
 if(outside){bikeStep(dt);return}
 if(ride||signal||phase===6)return;
 let a=+!!keys.KeyD-!!keys.KeyA+mx,b=+!!keys.KeyS-!!keys.KeyW+mz,l=Math.hypot(a,b),s=(keys.ShiftLeft?3.24:outside?1.89:2.24)*dt/max(1,l);
 let dx=(a*cos(yaw)+b*sin(yaw))*s,dz=(b*cos(yaw)-a*sin(yaw))*s;
 if(allowed(user.x+dx,user.z))user.x+=dx;
 if(allowed(user.x,user.z+dz))user.z+=dz;
 fall-=11*dt;user.y=max(0,user.y+fall*dt);if(user.y===0)fall=0;
 let prev=step;step+=s*min(l,1)*4.65;walk+=(min(l,1)-walk)*min(dt*9,1);
 if(Math.floor(prev/PI)!==Math.floor(step/PI)&&!user.y)fx(outside&&abs(user.z+139)<2?370:1350,.138,.082,true);
}
function jump10(){if(phase===6){if(playing)dive14();return}if(outside)return;if(playing&&!ride&&!user.y&&!signal)fall=3.62}
let held=null;
function down10(){if(signal&&playing)held=performance.now();else act10()}
function up10(){if(held!==null&&playing&&signal)knock10(performance.now()-held>355);held=null}
$('use').onpointerdown=e=>{if(signal){$('use').setPointerCapture(e.pointerId);down10()}};
$('use').onpointerup=e=>{if(held!==null){up10();$('use').ignore=performance.now()}};
$('use').onclick=()=>{if(!signal&&performance.now()-($('use').ignore||-1000)>240)act10()};
$('jump').onpointerdown=e=>{if(outside){e.preventDefault();$('jump').setPointerCapture(e.pointerId);braking=true}else jump10()};
$('jump').onlostpointercapture=$('jump').onpointercancel=$('jump').onpointerup=()=>braking=false;
onkeydown=e=>{
 if(e.repeat)return;
 if(e.code==='Escape'){if(mode==='menu'&&started)begin10();else pause10();return}
 if(mode==='talk'){let b=$('answers').children[e.code==='KeyE'?0:Number(e.key)-1];b?.click();return}
 if(!playing)return;
 keys[e.code]=true;if(e.code==='KeyE')down10();if(e.code==='Space'){e.preventDefault();jump10()}
};
onkeyup=e=>{keys[e.code]=false;if(e.code==='KeyE')up10()};
function animatePerson(p,v,pace=1){
 const {body,head,legs,arms}=p.userData;
 const stride=sin(time*8.5*pace)*v;
 body.position.y=.009*sin(time*2.38)+.027*abs(stride);
 head.rotation.y=.094*sin(time*1.62);head.rotation.x=.049*cos(time*1.91);
 for(let i=0;i<2;i++){legs[i].rotation.x=(i?1:-1)*stride*.51;arms[i].rotation.x=(i?-1:1)*stride*.57-.056}
}
function worldTick(dt){
 const air=time*1.68;
 breeze.value=time;dust.rotation.y=time*.021;
 if(!outside){
 cloth.forEach((o,i)=>o.rotation.x=.16*sin(time*2+i)+.04*sin(time*4+i));
 animatePerson(mom,0);animatePerson(grand,0);
 mom.rotation.y=phase===12?(guarded()?-1.18:1.19):.66+sin(time*.6)*.65;
 mom.userData.arms[0].rotation.x=-1.58+sin(time*1.44)*.8;
 grand.userData.arms[1].rotation.x=-.71+.31*sin(time*5);
 grand.userData.head.rotation.x=.28;hammerStroke();
 pin10.position.y=.122+.013*sin(time*4);
 {bro.userData.arms[0].rotation.z=-.13;bro.userData.arms[1].rotation.z=.13}
 }
 if(outside){water11.uniforms.tick.value=time;bikesView(dt);return}
 let speed=0;
 if(phase!==6)bro.rotation.y=Math.atan2(user.x-bro.position.x,user.z-bro.position.z);
 animatePerson(bro,speed);
 if(phase===2||phase===4){
 bro.userData.body.position.y=-.144;bro.userData.body.rotation.x=.16;
 bro.userData.legs.forEach(leg=>leg.rotation.x=-.54)
 }else bro.userData.body.rotation.x=0;
 if(phase>=8&&phase<=10)bro.rotation.y=Math.atan2(grand.position.x-bro.position.x,grand.position.z-bro.position.z);

 if(ride){
 pumpTimer+=dt;dir=Math.floor((pumpTimer*1.68+PI)/(2*PI));let a=amp*cos(pumpTimer*1.68);
 swing.rotation.x=a;cam.position.set(-2.48,4.28-3*cos(a),1.1-3*sin(a));
 cam.rotation.set(-.09-a*.63,PI,0,'YXZ');feet.visible=true;feet.position.copy(cam.position);feet.quaternion.copy(cam.quaternion);
 }else{
 swing.rotation.x=sin(air)*.057;
 cam.position.set(user.x,1.202+user.y+.021*sin(step)*walk,user.z);
 cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')
 }
 if(phase===6)pose14();
 if(mode==='talk'){
 const actor=$('who').textContent==='Tamer'?grand:$('who').textContent==='Ahsen'?mom:bro;
 let pos=actor.position,dy=actor===bro?.942:1.51;
 let ax=actor===grand?.83:actor===mom?-.51:sin(actor.rotation.y),az=actor===grand?1.71:actor===mom?-.92:cos(actor.rotation.y);
 if(phase===2||phase===4){ax=0;az=-.84;dy=.765}
 if(actor===grand){ax=1.21;az=1.59;dy=1.398}
 if(actor===bro&&phase===6){ax=.47;az=game14.def&&game14.stage!=='place'?1:-1}
 cam.position.set(pos.x+ax*1.63,dy+.21,pos.z+az*1.63);cam.lookAt(pos.x,dy-.259,pos.z)
 }
}
// Continuous 180-second sequence, cut on the time marks below.
function script10(){return [
 [0,'',''],
 [5,'Yücel','İşte burası. Taşın arkasından eğilince görünüyor.'],
 [12,'Alperen',choice.promise?'Hani sadece kapısından bakacaktık?':'Eee, hangimiz önce geldik şimdi?'],
 [19,'Yücel','Abi, korkuyorsan sen burada bekle.'],
 [25,'Alperen','Ne korkacağım, senden küçük velet.'],
 [31,'',''],
 [38,'Yücel','Toprağa bak. Şu iki çizgi nereye gidiyor dersin?'],
 [45,'Alperen','Eskiden buradan taş taşırmışlar. Dedem anlattı.'],
 [52,'',''],
 [57,'Yücel','Baksana, hava geliyor. Tam şuradan.'],
 [64,'Alperen','Demek başka bir kapısı daha var.'],
 [70,'Yücel','O zaman yarışalım. Öbür kapıyı ilk bulan…'],
 [75,'Alperen','Dur, koşma!'],
 [80,'',''],
 [85,'Yücel','Eyvah! Cebim yine delinmiş.'],
 [92,'Alperen','Sarıyı mı düşürdün?'],
 [97,'Yücel','Hani sen bana vermiştin ya. Onu kaybedemem.'],
 [104,'Alperen','Ben cebini dikerim. Annemin dikiş kutusunu nerede sakladığını biliyorum.'],
 [112,'Yücel','Sen dikiş biliyor musun ki?'],
 [117,'Alperen','Öğrenirim. Ver bakayım.'],
 [123,'',''],
 [128,'Yücel','Abi… O sen miydin?'],
 [134,'Alperen','Yücel, yanıma gel. Yavaş yavaş.'],
 [140,'',''],
 [144,'Alperen','Elimi tut!'],
 [149,'Yücel','Abi!'],
 [154,'',''],
 [158,'Alperen','YÜCEL!'],
 [163,'',''],
 [168,'Alperen','Sesimi duyuyor musun?'],
 [174,'','']
]}
let startCam12,startRot12;let script=[],lastShot=-1,fallSound=false;
function movieStart(){
 bikesView(0);startCam12=cam.position.clone();startRot12=cam.quaternion.clone();pedalling=false;
 state('film');shot=elapsed=0;lastShot=-1;script=script10();me.visible=true;fallSound=false;
 $('place').textContent='AKÇEÖREN  ·  17 AĞUSTOS 1989';$('place').style.opacity=1;$('skip').textContent='Atla ›';
 $('skip').onclick=finish10;save();fade10()
}
function finish10(){state('end');$('fade').style.opacity=0;audio10?.suspend();save()}
function movie10(dt){
 elapsed+=dt;let t=elapsed;
 if(t>=180){finish10();return}
 while(shot<script.length-1&&t>=script[shot+1][0])shot++;
 let [t0,who,words]=script[shot],u=(t-t0)/((script[shot+1]?.[0]||180)-t0);
 if(shot!==lastShot){
 lastShot=shot;$('speaker').textContent=who;$('subtitleLine').textContent=words;$('place').style.opacity=t<6?1:0;
 if(t0===31){renderer.shadowMap.needsUpdate=true;fade10();if(audio10)audio10.wind.gain.value=.004;fx(370,4,.17,true)}
 if(t0===80){fx(836,.093,.055);fx(705,.19,.045,false,.23);fx(579,.17,.038,false,.59)}
 if(t0===123||t0===140){fx(110,3,.56,true);fx(258,1,.25,true,.456)}
 if(t0===154)fx(1060,7,.027,false,0,820)
 }
 bro.visible=me.visible=true;let tunnel=t>=31;gallery.visible=tunnel;sky.visible=path10.visible=highway.visible=!tunnel;floor.visible=tunnel;
 ambient9.intensity=tunnel?.51:1.38;sun.intensity=tunnel?0:3.58;scene.fog.density=tunnel?.076:.024;
 if(tunnel)scene.fog.color.set(0x181515);
 if(!tunnel){
 const x=track(735);
 bikeA.off(t);bikeY.off(t-.18);
 if(t<12){
 const f=ease12(t/3.7);
 cam.position.copy(startCam12).lerp(V(x-2.48+.08*t,1.32+t*.036,-729.25-t*.13),f);
 cam.lookAt(x,.94,-734.69);cam.quaternion.slerp(startRot12,1-f)
 }else if(t<19){cam.position.set(x+.97,1.14,-735.13);cam.lookAt(me.position.x,1,me.position.z)}
 else if(t<23){cam.position.set(x-.16,1.16,-734.02);cam.lookAt(x+.53,.862,-735.44)}
 else{cam.position.set(x-1.97,1.51,-731.61-.86*u);cam.lookAt(x,1.04,-736.0)}
 }else{
 let s=clamp((t-31)/24,0,1),r=clamp((t-70)/11,0,1),danger=clamp((t-138)/9,0,1);
 bro.position.set(.56-.28*r,0,7.42-s*5.94-r*6.67+danger*1.3);
 me.position.set(-.56,0,8.9-s*5.98-r*2.62-danger*1.22);
 bro.rotation.y=PI+(.06-PI)*(ease12((t-55)/.86)-ease12((t-69)/.95)+ease12((t-81)/.86))+.042*(ease12(t-69)-ease12(t-81));
 me.rotation.y=PI-.17;
 animatePerson(bro,s<1?.59:r>0&&r<1?1:danger>0&&danger<1?.53:0);animatePerson(me,s<1?.6:r>0&&r<1?.61:danger>0&&danger<1?.52:0);
 let z=bro.position.z,m=me.position.z;
 flood10.position.set(.13,2.1,z+.64);flood10.intensity=16-10*ease12((t-147.32)/1.9);
 marbleDrop(t,z);
 if(t<38){cam.position.set(1.49,.57,9.92);cam.lookAt(.19,.72,z)}
 else if(t<45){cam.position.set(-1.52,.32,z-2);cam.lookAt(.33,.62,z)}
 else if(t<53){cam.position.set(.94,1.29,m+1.91);cam.lookAt(.12,.93,z)}
 else if(t<64){cam.position.set(-.074,1.17,z+1.08-.14*u);cam.lookAt(.52,.831,z)}
 else if(t<70){cam.position.set(.26,1.23,m-.88);cam.lookAt(-.5,1,m)}
 else if(t<80){cam.position.set(-1.54,.86,z+2.65);cam.lookAt(.12,.73,z)}
 else if(t<85){cam.position.set(marb.position.x-.201,.126,marb.position.z+.287);cam.lookAt(marb.position)}
 else if(t<123){
 if(who==='Yücel'){cam.position.set(-.48,.936,z+1.89-.23*u);cam.lookAt(.23,.768,z)}
 else{cam.position.set(.81,1.17,m-1.65+.19*u);cam.lookAt(-.53,.99,m)}
 }else if(t<134){cam.position.set(.61,1.09,-.74);cam.lookAt(.15,3.21-1.9*clamp((t-126)/6,0,1),-3.21)}
 else if(t<140){cam.position.set(.51,1.02,m-1.62);cam.lookAt(-.52,1.07,m)}
 else{
 me.visible=false;let f=clamp((t-148)/4,0,1);
 cam.position.set(-.44,1.23-f*f*1.04,m-.32);cam.lookAt(.24,.84-f*.45,z);cam.rotateZ(-1.32*f*f);
 bro.userData.arms[0].rotation.x=-1.63;
 if(!fallSound){fallSound=true;fx(163,10,.9,true);fx(485,.37,.31,true,6.02);fx(94,2.18,.8,true,6.45);fx(62,2.7,.9,true,7.12);for(let i=0;i<10;i++)fx(R(130,490),R(.24,.84),.18,true,R(6.9,8.45))}
 }
 if(t>=145.84){
 const drop=ease12((t-147.29)/1.28);
 cam.position.set(-1.48+.21*drop,1.14-.91*drop,1.34-.24*drop);
 cam.lookAt(.12,1.54-.88*drop,-2.84);
 cam.rotateZ(-.63*drop);
 }
 slide12(t);
  $('fade').style.opacity=clamp((t-155)/10,0,1)
 }
}
let last=performance.now();
function loop(now){
 requestAnimationFrame(loop);
 let dt=document.hidden?0:clamp((now-last)/1000,0,.28);last=now;
 if(document.hidden||mode==='end'||mode==='menu'&&started)return;
 time+=dt;
 if(mode==='film'){movie10(document.hidden?0:dt)}
 else if(mode==='menu'){
 bro.position.set(-.21,0,1.93);bro.rotation.y=-.34;animatePerson(bro,0);animatePerson(mom,0);animatePerson(grand,0);
 cam.position.set(-3.62+.179*sin(.27*time),1.126,7.93);cam.lookAt(-1.91,1.59,.32);swing.rotation.x=.12*sin(time*1.6);breeze.value=time
 }else{
 if(mode==='count'){
 clock+=dt;
 if(clock<7){counting13(clock);return}
 yaw=treeYaw13;pitch=-.052;walk=0;advance(phase+1)
 }
 if(playing){
 stageTime+=dt;
 for(let i=0;i<6;i++)move10(dt/6);
 updateBall(dt);
 if(playing)scan10();
 if(time>breath){breath=time+R(5,12);fx(2230,.19,.016,false,0,3490);fx(2820,.17,.014,false,.27,1810)}
 }
 worldTick(dt)
 }
 if(mode==='film')for(let kid of [bro,me]){
 const head=kid.userData.head.getWorldPosition(V());head.y+=.085;
 if(cam.position.distanceTo(head)<.415)kid.visible=false
 }
 sky.position.copy(cam.position);dust.position.copy(cam.position);renderer.render(scene,cam)
}
window.summerReady=true;
Promise.all(loads).then(()=>{load10();$('start').disabled=false;$('start').innerHTML=(phase?'Devam et':'Oyuna başla')+' <b>→</b>';loop(performance.now())})
