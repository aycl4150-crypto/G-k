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
const ballRadius24=.095,ball=group(scene);
egg(ball,linen,0,0,0,ballRadius24,ballRadius24,ballRadius24);
for(let i=0;i<12;i++){
 const a=i*2.4,y=1-2*(i+.5)/12,r=Math.sqrt(1-y*y);
 const patch=put(ball,add(new T.RingGeometry(0,.0315,40,6),cherry,.0952*r*cos(a),.0952*y,.0952*r*sin(a)));
 const pts=patch.geometry.attributes.position;for(let j=0;j<pts.count;j++){const f=Math.cos(PI/5)/Math.cos(((j%41)%8-4)*PI/20),x=f*pts.getX(j),y=f*pts.getY(j);pts.setXYZ(j,x,y,Math.sqrt(.09535**2-x*x-y*y)-.0952)}
 patch.quaternion.setFromUnitVectors(V(0,0,1),patch.position.clone().normalize())
}
const chest10=group(yard,-7.34,0,-1.84);
function plank10(root,m,...a){return put(root,box(m,...a))}
plank10(chest10,wood,0,.396,0,1.59,.714,.84);
const lid20=group(chest10,0,.754,-.45);plank10(lid20,wood,0,.069,.45,1.66,.136,.91);plank10(chest10,dark,0,.75,0,1.52,.02,.82);
for(let i of [-1,1]){plank10(chest10,brass,i*.569,.397,0,.069,.71,.86);plank10(lid20,brass,i*.569,.072,.45,.069,.149,.943)}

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
// The pin rests on the soil by the crate, just clear of its front plank.
const pin10=group(scene,-8.83,.028,1.753);
pin10.rotation.set(.04,-.49,-.061);
const brass21=new T.MeshStandardMaterial({color:0xeab356,metalness:.53,roughness:.31,emissive:0x361f04});
const shaft21=put(pin10,add(new T.LatheGeometry([
 [0,-.115],[.023,-.115],[.027,-.111],[.027,-.101],[.024,-.097],[.015,-.095],[.014,-.082],[.013,.058],[.009,.062],[.009,.07],[.013,.074],[.013,.093],[.007,.108],[0,.108]
].map(q=>new T.Vector2(...q)),24),brass21,0,0,0));
shaft21.rotation.z=-PI/2;
for(const x of [-.096,-.084,.065])put(pin10,add(new T.TorusGeometry(x>0?.01:.015,.0017,7,20),antique,x,0,0)).rotation.y=PI/2;
plank10(pin10,bronze,-.116,0,0,.003,.006,.038);
put(pin10,add(new T.CircleGeometry(.005,14),iron,.084,.012,0)).rotation.x=-PI/2;
const shadowPin=put(pin10,add(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x241607,transparent:true,opacity:.44,depthWrite:false}),0,-.021,0,.128,.03,1));
shadowPin.rotation.x=-PI/2;
let return21=null,cut21=null;
function turn21(o,x,z,dt){
 const d=Math.atan2(x,z)-o.rotation.y;
 o.rotation.y+=Math.atan2(sin(d),cos(d))*min(1,dt*10)
}
function afterHide21(){
 const pos=bro.position.clone();advance(3);bro.position.copy(pos);
 return21={t:0,path:[[-10.5,2.12],[-8.66,2.14],[-6.42,1.11]]}
}
function back21(dt){
 const r=return21;r.t+=dt;
 const p=bro.position,[x,z]=r.path[0],d=Math.hypot(x-p.x,z-p.z);
 const stand=ease12(r.t/.36),v=min(d,dt*1.79*ease12((r.t-.22)/.37));
 p.x+=(x-p.x)*v/max(.001,d);p.z+=(z-p.z)*v/max(.001,d);
 turn21(bro,x-p.x,z-p.z,dt);animatePerson(bro,v/max(.001,dt)*.48);
 bro.userData.body.position.y-=.144*(1-stand);
 bro.userData.body.rotation.x=.16*(1-stand);
 if(d<.05){r.path.shift();if(!r.path.length)return21=null}
}
function cinema21(type){
 state('scene21');$('cinema').hidden=false;
 $('speaker').textContent=$('subtitleLine').textContent='';$('place').style.opacity=0;
 $('skip').textContent='Atla ›';$('skip').onclick=end21;
 cut21={type,t:0}
}
function walkToGrand21(){
 const from=me.position.clone();reset14();me.rotation.y=PI;me.userData.head.rotation.z=bro.userData.head.rotation.z=0;phase=8;me.visible=true;ball.visible=true;
 cinema21('garden');
 cut21.start=from;cut21.other=bro.position.clone();
 cut21.route=[from,V(from.x*.65,0,1.86),V(-.64,0,.45),V(-2,0,-.78),V(-4.3,0,-1.32),V(-6.56,0,-.53)];
 cut21.path=[cut21.other,V(-1.44,0,-1.55),V(-3.6,0,-1.92),V(-5.49,0,-1.61),V(-5.91,0,-.89)]
}
function follow21(k,path,age,duration,dt){
 let dist=0;for(let i=1;i<path.length;i++)dist+=path[i].distanceTo(path[i-1]);
 const f=clamp(age/duration,0,1);
 let rest=dist*(f-sin(2*PI*f)*.26/(2*PI));
 for(let i=1;i<path.length;i++){
  let a=path[i-1],b=path[i],l=b.distanceTo(a);
  if(rest>l&&i<path.length-1){rest-=l;continue}
  k.position.lerpVectors(a,b,min(1,rest/l));
  if(f<.96)turn21(k,b.x-a.x,b.z-a.z,dt);
  else turn21(k,grand.position.x-k.position.x,grand.position.z-k.position.z,dt);
  break
 }
 animatePerson(k,f<1?.73:0)
}
function garden21(c,dt){
 const t=c.t+=dt;
 follow21(me,c.route,t,6.4,dt);follow21(bro,c.path,t-.82,5.52,dt);
 animatePerson(grand,0);hammerStroke();animatePerson(mom,0);
 const mid=me.position.clone().lerp(bro.position,.5);
 if(t<3.48){cam.position.set(2.31-t*.78,1.41,2.98-t*.66);cam.lookAt(mid.x,.84,mid.z)}
 else{cam.position.set(-6.13-.23*(t-3.48),1.41,2.18-.27*(t-3.48));cam.lookAt(mid.x-.45,.95,mid.z)}
 if(t>7.05)end21()
}
function end21(){
 const c=cut21;if(!c)return;
 cut21=null;
 if(c.type==='travel'){finishTravel22(c);return}
 if(c.type==='garden'){
  user.set(-6.56,0,-.53);me.visible=false;walk=0;face(-7.34,-1.84);pitch=-.27;advance(8)
 }else{
  lace21.visible=false;
  for(const bike of [bikeA,bikeY]){bike.mount(true);bike.kid.rotation.set(0,0,0);bike.kid.userData.head.rotation.set(0,0,0);bike.kid.userData.body.rotation.set(0,0,0)}
  steering=lean=pace11=cruise=camPan=camTilt=0;advance(14);bikesView(0)
 }
}
function keeper21(g,k,dt){
 const d=g.dive,u=d?.age||0,dir=d?.dir||0;
 const push=d?ease12(u/.16)*(1-ease12((u-.46)/.42)):0;
 const high=d?clamp(((d.high??1.25)-.87)/.56,0,1):0;
 const reach=dir*push;
 const lift=(g.def?.128:.066)*high*max(0,1-((u-.31)/.18)**2);
 k.rotation.set(0,PI,0);k.position.set(g.kx,lift,3.54);
 const body=k.userData.body;body.position.y=-.069-.046*push*(1-high)+.008*sin(time*4.24);
 body.rotation.set(.18+.22*push*(1-high),0,reach*.34);
 k.userData.head.rotation.z=-reach*.16;
 const st=g.shuffle??={feet:[-.224,.224],next:0};
 const gap=g.kx-(st.feet[0]+st.feet[1])*.5;
 if(!st.step&&(abs(gap)>.066||max(abs(st.feet[0]-g.kx+.224),abs(st.feet[1]-g.kx-.224))>.062)){
  let j=st.next;
  if(abs(st.feet[1]-st.feet[0])<.47)j=gap>0?1:0;
  else j=abs(st.feet[0]-g.kx+.224)>abs(st.feet[1]-g.kx-.224)?0:1;
  st.step={j,x:st.feet[j],t:0};st.next=1-j
 }
 st.rise=[0,0];
 if(st.step){
  let l=st.step;l.t=min(1,l.t+dt/(d?.112:.142));
  const sign=l.j?1:-1,target=g.kx+sign*.222;
  st.feet[l.j]=l.x+(target-l.x)*ease12(l.t);st.rise[l.j]=.083*sin(l.t*PI);
  if(l.t>=1)st.step=null
 }
 g.reach21={reach,push,high};
 for(let j=0;j<2;j++){
  const sign=j?1:-1;
  k.userData.arms[j].rotation.set(-.49-push*.51,0,sign*(.55+push*(.43+high*.88)))
 }
}
function keeperBones21(a,g){
 const {p,b}=a,{reach,push,high}=g.reach21,st=g.shuffle;
 for(let j=0;j<2;j++){
  let side=j?'Left':'Right',i=1-j;
  const ankle=V(st.feet[i],p.position.y+.056*1.7*p.scale.x+st.rise[i],3.54);
  GocukCast.reach(b[side+'UpperLeg'],b[side+'LowerLeg'],b[side+'Foot'],ankle,ankle.clone().add(V((i?1:-1)*.16,.45,-.65)),p.quaternion);
  b[side+'LowerArm'].rotation.x=-.42+.29*push;
  if(push>.01){
   const goal=V(g.kx+reach*.46+(i?1:-1)*.127,clamp(g.dive.high??1.15,.41,1.52),3.23);
   const palm=b[side+'Hand'].getWorldPosition(V()).lerp(goal,push);
   GocukCast.reach(b[side+'UpperArm'],b[side+'LowerArm'],b[side+'Hand'],palm,V(g.kx+(i?1:-1)*.31,.55,3.46))
  }
 }
}
const lace21=group(scene);lace21.visible=false;
const thread21=mat(0xd9c797),tip21=mat(0x745434);
const strings21=Array.from({length:2},()=>Array.from({length:26},(_,j)=>put(lace21,post(j===25?tip21:thread21,0,0,0,.00245,1))));
function stringsAt21(t){
 const cross=ease12((t-5.6)/.9),loop=ease12((t-6.8)/1.51),tight=ease12((t-8.36)/.83);
 const ends=[];
 for(let i=0;i<2;i++){
  const s=i?1:-1;
  let prev=V(s*.005,0,0);
  for(let j=0;j<26;j++){
   const f=(j+1)/26,u=min(1,f*1.5),r=sin(u*PI),tail=max(0,f*3-2);
   const start=V(s*(.089*f+.009*sin(f*6)),.008*sin(PI*f)-.057*f,.092*f);
   const gather=V(s*(.034*f-.038*sin(f*PI)),.053*f,.008*f);
   const bow=V(s*((.044+.018*tight)*r+.052*tail),(.041-.03*tight)*r+.006-.031*tail,.014*sin(2*PI*u)+.05*tail);
   const p=start.lerp(gather,cross).lerp(bow,loop);
   const part=strings21[i][j],v=p.clone().sub(prev);
   part.position.lerpVectors(p,prev,.5);part.scale.y=v.length()+.001;
   part.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());prev=p
  }
  ends.push(lace21.localToWorld(V(s*(.051-.032*cross+.045*loop),.016+.039*cross-.031*tight,.026)))
 }
 return ends
}
function startLace21(){
 pace11=cruise=steering=lean=0;bikesView(0);
 cinema21('laces');
 cut21.bikes=[bikeA,bikeY].map(bike=>({bike,dir:bike.root.rotation.y}));
}
function laceTick21(c,dt){
 const t=c.t+=dt;
 if(t>=15.2){end21();return}
 for(const [i,r] of c.bikes.entries()){
  const {bike,dir}=r,k=bike.kid;
  let progress=clamp((t-i*.19)/1.88,0,1);
  if(t>=12.9){
   if(!k.userData.contact){bike.mount(true);k.rotation.set(0,0,0);k.userData.head.rotation.set(0,0,0)}
   progress=1-clamp((t-12.9-i*.17)/1.85,0,1)
  }
  if(k.userData.contact){
   bike.off(.32+progress*1.84999,true);
   if(progress===1&&t<12.9){
    r.park=k.getWorldPosition(V());r.park.y=0;
    bike.mount(false);bike.root.visible=true;k.position.copy(r.park);k.rotation.set(0,dir,0)
   }
  }
 }
 const ref=bikeY.root.position;
 const footAt=()=>bro.localToWorld(V(.119,.089,.119));
 if(t>=2.09&&t<12.9){
  const [a,y]=c.bikes;
  const go=ease12((t-2.1)/2.13),back=ease12((t-10.55)/2.27);
  const turn=ease12((t-2.1)/.92)*(1-ease12((t-11.49)/1.32));
  const yYaw=-.64;
  bro.rotation.y=y.dir+Math.atan2(sin(yYaw-y.dir),cos(yYaw-y.dir))*turn;
  bro.position.copy(y.park);animatePerson(bro,0);bro.userData.head.rotation.x=.47*turn;
  bro.userData.body.position.y=0;
  const shoe=footAt(),target=shoe.clone().add(V(-.34,0,.411));target.y=0;
  const f=go*(1-back);me.position.copy(a.park).lerp(target,f);
  me.position.x-=.31*sin(f*PI);
  let heading=Math.atan2(target.x-a.park.x,target.z-a.park.z);if(heading<-.69)heading+=2*PI;
  const towards=Math.atan2(.34,-.411);
  me.rotation.y=heading+(towards-heading)*ease12((t-3.55)/.79)+PI*ease12((t-10.26)/.66);
  if(t>12)me.rotation.y+=(a.dir-me.rotation.y)*ease12((t-12)/.82);
  animatePerson(me,.72*sin(f*PI));
  c.bend=ease12((t-4.12)/1.23)*(1-ease12((t-9.35)/1.11));
  me.userData.body.position.y=-.613*c.bend;me.userData.body.rotation.x=1.16*c.bend;
  me.userData.head.rotation.x=.19*c.bend;
  lace21.visible=turn>.05;lace21.position.copy(shoe);lace21.rotation.y=bro.rotation.y;
  c.ends=stringsAt21(t)
 }else{lace21.visible=false;c.bend=0}
 if(t>6.91&&!c.pull){c.pull=true;fx(975,.15,.039,true)}
 if(t>8.72&&!c.tie){c.tie=true;fx(721,.21,.047,true)}
 const look=ref.clone().add(V(-.51,.68,.54));
 if(t<2.24||t>=10.49){
  const pair=bikeA.root.position.clone().lerp(ref,.5);
  cam.position.copy(pair).add(V(-3.15,1.14+.015*t,-1.21));
  cam.lookAt(pair.add(V(-.35,.68,0)))
 }else if(t<5.5||t>9.23){
  cam.position.copy(ref).add(V(-2.21,1.01,-.68));
  cam.lookAt(look.add(V(-.19,-.19*c.bend,0)))
 }else{
  const p=lace21.position;
  cam.position.copy(p).add(V(.326,.136+.009*(t-5.5),.088));
  cam.lookAt(p.x,p.y+.036,p.z)
 }
 const line=t<2.3?['Alperen','İn bakalım. Bisikleti tut.']:t<5.3?['Yücel','İki düğüm at abi.']:t<9.23?['','']:t<11.99?['Alperen','Oldu. Şimdi kolay kolay çözülmez.']:['Yücel','Hadi, köprüye kadar yan yana!'];
 if($('subtitleLine').textContent!==line[1]){$('speaker').textContent=line[0];$('subtitleLine').textContent=line[1]}
}
function laceBones21(a,c){
 if(!c.bend||a.p!==me)return;
 const {b,p}=a,w=c.bend;
 for(let j=0;j<2;j++){
  const side=j?'Left':'Right',s=j?1:-1;
  const local=(x,y,z)=>p.localToWorld(V(x,y,z));
  const ankle=local(s*.105,.094,j?.31*w:-.336*w);
  GocukCast.reach(b[side+'UpperLeg'],b[side+'LowerLeg'],b[side+'Foot'],ankle,local(s*.39,.17,.88),p.quaternion);
  const wrist=b[side+'Hand'].getWorldPosition(V());
  const end=c.ends[1-j].clone().add(V(-.019,.019,.026));
  end.y+=.011*sin(c.t*10+j*2.8);
  GocukCast.reach(b[side+'UpperArm'],b[side+'LowerArm'],b[side+'Hand'],wrist.lerp(end,w),local(s*.47,.61,.21));
  b[side+'Hand'].rotation.x=-.09
 }
}
function pose21(){
 light23();GocukCast.pose(time);
 for(const a of GocukCast.kids){
  if(a.p===grand&&grand.visible)tamer23(a);
  if(!cut21&&phase===6&&game14?.keeper===a.p&&game14?.reach21)keeperBones21(a,game14);
  if(cut21?.type==='laces')laceBones21(a,cut21)
 }
}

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
 let suspension23=0,spring23=0;
 function update(s,side,v,steer,y,dt){
 const deck=abs(s-spanCentre)<6.9;
 const input=min(1,v/4)*(deck?.015*sin(17.95*s):.012*sin(5*s)+.006*cos(12*s+side));
 for(let n=0;n<dt;n+=1/120){
  const h=min(dt-n,1/120);spring23+=(690*(input-suspension23)-31*spring23)*h;suspension23+=spring23*h
 }
 const angle=PI-Math.atan(slopeAt(s))-steer;
 root.position.set(track(s)+side,roadHeight(s)+.009,-s);root.rotation.y=angle;root.scale.setScalar(size);
 trail(V(0,0,-.462*size).applyQuaternion(root.quaternion).add(root.position));rig.rotation.z=y;fork.rotation.y=-steer*.5;
 roll+=dt*v/(.269*size);turn+=dt*v/(.635*size);
 rims.forEach(r=>r.rotation.x=roll);pedals.forEach(r=>r.rotation.x=turn);
 const bob=.006*sin(2*turn)+suspension23;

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
 function off(t,lace=false){
 const k=ease12((t-.32)/1.85),side=lace?1:kid===bro?-1:lane11<-.89?-1:1;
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
 if(k<1||lace)return;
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
 data.contact=on?limbs:null;rider.visible=on&&!data.cast;kid.scale.setScalar(on?.76:.76*size);if(on){parked=false;trail(null);rig.add(kid)}else{scene.add(kid);kid.rotation.set(0,0,0);data.head.rotation.x=0}
 }
 root.visible=false;return {root,kid,update,mount,off}
}
const bikeA=bicycle11(me,0x168b9d),bikeY=bicycle11(bro,0xe0a037);
let pedalling=false,pace11=0,cruise=0,lead=0,lane11=-.34,lean=0,steering=0,waiting=false,lockedStop=false,braking=false,camPan=0,camTilt=0,rolling11=0;
const stop11=()=>landmarks[min(4,phase-12)];
function initRide(n,restore){
 if(!pedalling||restore){
 const s=n===16?348.86:n===17?landmarks[4]-2:landmarks[n-13]+2;
 lane11=-.34;user.set(track(s)+lane11,0,-s);lead=min(stop11(),s+4);
 pace11=steering=lean=camPan=camTilt=cruise=0;waiting=braking=false;
 bikeA.mount(true);bikeY.mount(true);pedalling=true;
 }
 lockedStop=n===17;waiting=false;
 if(n===16){rear15=0;for(const d of dogs15){d.distance=d.s;d.speed=0;d.lane=d.x;d.running=false}choice.sprint15=false;choice.safe16=false}
 if(n===16&&restore){lead=350.85;sprint15=0;next15=0}
 if(n===17){pack15.visible=false;if(audio10)audio10.wind.gain.value=.044}
 $('jump').innerHTML='FREN';$('jump').style.fontSize='12px';$('jump').setAttribute('aria-label','Fren');$('speed11').hidden=false;
 if(n===17){lead=stop11();cruise=pace11=0}
}
function bikeStep(dt){
 let s=-user.z,goal=phase===14?347.88:stop11(),gap=lead-s;
 const gas=clamp((keys.KeyW?1:0)-mz,0,1),brake=braking||keys.KeyS||keys.Space||mz>.31;
 let cmd=clamp(mx+(keys.KeyD?1:0)-(keys.KeyA?1:0),-1,1);
 steering+=(cmd-steering)*(1-Math.exp(-5.7*dt));
 const curve=(slopeAt(s+2)-slopeAt(s-2))*.25;
 const race=phase===16,slow=race&&choice.packBoth&&s<354.45;
 if(race){
 const alert=ease12((s-369)/11)*(1-ease12((s-632)/25));
 const speed=brake?(s>=655?0:2.5):slow?1.95:5.1+gas*2.42+alert*(3.54+gas*1.33);
 pace11+=clamp(speed-pace11,-10*dt,6.25*dt)
 }else pace11=clamp(pace11+dt*(gas*(keys.ShiftLeft?4.6:3.65)-.45-.048*pace11*pace11-(brake?10:0)),0,8.3);
 if((!race||s>=655)&&brake&&pace11<.5)pace11=0;
 const end=max(0,goal-1.72-s);
 pace11=min(pace11,Math.sqrt(end*7.9),max(0,(gap-1.61)*(race?6.8:3)));
 if(signal||phase===17)pace11=0;
 s+=min(end,pace11*dt/Math.hypot(1,slopeAt(s)));
 const width=1.58-.86*clamp((13-abs(s-spanCentre))/6,0,1);
 lane11+=steering*dt*pace11*.43;
 if(abs(lane11)>width)pace11*=Math.exp(-dt*1.45);
 lane11=clamp(lane11,-width,width);
 lean+=((steering*.29+curve*2.12)*min(1,pace11/4)-lean)*(1-Math.exp(-6*dt));
 user.set(track(s)+lane11,roadHeight(s),-s);
 if(!lockedStop){
 if(!race&&!waiting&&lead-s>=11.3){waiting=true;fx(986,.31,.06);toast('Yücel  ·  Buradayım abi!')}
 if(waiting&&lead-s<=4.65)waiting=false;
 const target=race?min(Math.sqrt(max(0,goal-lead)*8.8),max(.8,pace11+(choice.packBoth?2.01+2.38*ease12((s-354)/14)-gap:9.67-gap)*1.82),13.6):waiting?0:min(5.42+.42*sin(time*.85),Math.sqrt(max(0,goal-lead)*7.6));
 cruise+=clamp(target-cruise,-6.1*dt,(race?8.3:3.32)*dt);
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
 bro.userData.head.rotation.y=0;const x=track(s),a=Math.atan(slopeAt(s)),pull=cam.aspect<1?3.6:2.97;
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
varying vec2 v;varying vec3 wp;uniform float tick;
void main(){
 vec3 p=position;v=p.xy;
 p.z+=.041*sin(p.x*1.8+p.y*.73-tick*2.7)+.019*cos(p.x*2.3-p.y*3.6-tick*3.3);
 wp=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,fragmentShader:`
varying vec2 v;varying vec3 wp;uniform float tick;
float hash23(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float grain23(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
return mix(mix(hash23(i),hash23(i+vec2(1,0)),u.x),mix(hash23(i+vec2(0,1)),hash23(i+1.),u.x),u.y);}
void main(){
 float t=tick;vec2 uv=v-vec2(1.13*t,.09*sin(t+v.x));
 float swell=grain23(uv*vec2(1.,3.8));
 float rip=grain23(uv*vec2(4.,17.)+swell*2.2);
 float h=swell+.41*rip+.13*grain23(uv*vec2(12.,44.)+rip);
 vec3 n=normalize(vec3(.16*(rip-.5)+.07*cos(uv.x*3.),1.,.42*(h-.7)));
 vec3 eye=normalize(cameraPosition-wp),ray=reflect(-eye,n);
 float fr=.06+.9*pow(1.-clamp(dot(eye,n),0.,1.),4.);
 float shoal=smoothstep(3.4,6.,abs(v.y)+swell);
 vec3 bed=mix(vec3(.017,.085,.073),vec3(.145,.185,.11),shoal);
 vec3 skyCol=mix(vec3(.81,.66,.45),vec3(.22,.45,.63),smoothstep(.04,.8,ray.y));
 vec3 c=mix(bed*(.76+h*.46),skyCol,fr);
 float gloss=max(dot(ray,normalize(vec3(29.,24.,23.))),0.);
 c+=vec3(1.,.77,.43)*(2.6*pow(gloss,140.)+.22*pow(gloss,14.));
 float wake=exp(-abs(mod(v.y+.875,1.75)-.875)*6.)*smoothstep(1.,1.5,v.x)*(1.-smoothstep(1.5,4.,v.x));
 c=mix(c,vec3(.85,.89,.75),smoothstep(1.17,1.49,h+.28*shoal+.52*wake)*.81);
 c*=.52+.48*smoothstep(1.,2.15,abs(v.x+.6));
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
 const tangent=c.v.clone().sub(b.v);tangent.addScaledVector(n,-tangent.dot(n));
 const friction=min(.28,.44*impulse/max(.001,tangent.length()));
 c.v.addScaledVector(tangent,-f*friction);b.v.addScaledVector(tangent,(1-f)*friction);
 const torque=n.x*tangent.y-n.y*tangent.x;
 c.spin=c.spin*.96-torque*friction*f/c.r;b.spin=b.spin*.96-torque*friction*(1-f)/b.r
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
'Yücel’le konuş.','Çınar ağacına yaslanıp say.','Yücel’i bul.','Ağaca dön. Bir el daha.','Yücel bu kez nerede?','Kırmızı beyaz topu bul.','Kolonların arasına nişan al.','Salıncağa bin.','Dedenin tamir ettiği sandığa bak.','Kasaların yanında pirinç pimi ara.','Pimi sandığa götür.','Yücel çınarın yanında seni bekliyor.','Annen arkasını dönünce bahçe kapısından çık.','Yücel’i takip et. İlk kayada dur.','Yücel’le köprüye sür.','Kırmızı işaretleri takip et.','Patikanın sonundaki mağaraya ulaş.','Mağaranın önünde Yücel’le konuş.'];
const spots=[[.03,1.46],[-4.48,1],[-10.573,1.18],[-4.48,1],[11.593,1.18],[7.24,2.68],[.04,-.949],[-2.48,1.1],[-7.37,-1.7],[-8.83,1.753],[-7.37,-1.7],[-3.96,1.98],[0,3.82]];
const hideHint=['','', 'Tahta kasaların arkasından bir kıkırtı geliyor.','', 'Çamaşırların yanındaki kasaların arkasına bak.','Top kesilmiş odunlara çarpmıştı.','','','Evin solundaki sandığın başında.','Pim soldaki kasanın önünde parlıyor.'];
const guarded=()=>cos(time*1.05)>.12;
function sound(){
 try{
 if(!audio10){
 const a=audio10=new (window.AudioContext||window.webkitAudioContext)(),buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=buf.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const src=a.createBufferSource(),f=a.createBiquadFilter(),vol=a.createGain();src.buffer=buf;src.loop=true;f.type='bandpass';f.frequency.value=5300;f.Q.value=9;vol.gain.value=.044;src.connect(f).connect(vol).connect(a.destination);src.start();a.wind=vol;a.noise=buf
 }
 if(!audio10.barkLoading){
 audio10.barkLoading=true;
 audio10.decodeAudioData(Uint8Array.from(atob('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'),c=>c.charCodeAt(0)).buffer,b=>bark15=b,()=>{})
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
// Live yard transitions start at the actors' actual transforms. Only load/restore
// places actors directly. Reuse travel22(actor,...) for any walking cast member.
const journeys22=new Map();
let seat22=null;
function route22(start,end){
 const rects=blocks.filter(([l,r,b,t])=>r>-11&&l<13&&b<4&&t>-3.5);
 const nodes=[start.clone(),end.clone()];
 function clear(a,b){
  for(const [l,r,z,h] of rects){
   let lo=0,hi=1;
   for(const [x,v,m,M] of [[a.x,b.x-a.x,l,r],[a.z,b.z-a.z,z,h]]){
    if(abs(v)<1e-6){if(x<=m||x>=M){hi=-1;break}continue}
    const u=(m-x)/v,w=(M-x)/v;lo=max(lo,min(u,w));hi=min(hi,max(u,w))
   }
   if(lo<hi-1e-6)return false
  }
  return true
 }
 if(clear(start,end))return [end];
 for(const [l,r,b,h] of rects)for(const x of [l-.08,r+.08])for(const z of [b-.08,h+.08]){
  if(x>=-10.72&&x<12.8&&z>=-3.35&&z<=3.87&&!rects.some(([L,R,B,H])=>x>L&&x<R&&z>B&&z<H))nodes.push(V(x,0,z))
 }
 const cost=nodes.map(()=>Infinity),prev=[],seen=new Set();cost[0]=0;
 for(;;){
  let j=-1;for(let i=0;i<nodes.length;i++)if(!seen.has(i)&&cost[i]<(j<0?Infinity:cost[j]))j=i;
  if(j<0||j===1)break;
  seen.add(j);
  for(let i=0;i<nodes.length;i++){
   if(seen.has(i))continue;
   const n=cost[j]+nodes[j].distanceTo(nodes[i]);
   if(n<cost[i]&&clear(nodes[j],nodes[i])){cost[i]=n;prev[i]=j}
  }
 }
 const points=[end];for(let j=prev[1];j>0;j=prev[j])points.unshift(nodes[j]);
 return points
}
function travel22(actor,marks,rate=1.73,delay=0,look=null,rise=false){
 const points=[];let p=actor.position.clone();
 for(const [x,z] of marks){
  const dest=V(x,0,z);
  if(p.distanceTo(dest)>.001)points.push(...route22(p,dest));p=dest
 }
 journeys22.set(actor,{points,rate,delay,look,rise,t:0,speed:0})
}
function step22(dt){
 for(const [a,r] of journeys22){
  r.t+=dt;const p=a.position,q=r.points[0];
  let d=q?p.distanceTo(q):0;
  const target=r.t<r.delay?0:min(r.rate,r.points.length>1?r.rate:Math.sqrt(10*d));
  r.speed+=clamp(target-r.speed,-dt*8,dt*6);
  const move=min(d,r.speed*dt);
  if(q){
   turn21(a,q.x-p.x,q.z-p.z,dt);
   if(d<=move+.00001){p.copy(q);r.points.shift()}else p.lerp(q,move/d)
  }else{
   if(r.look)turn21(a,r.look.x-p.x,r.look.z-p.z,dt);
   if((r.stop=(r.stop||0)+dt)>.32)journeys22.delete(a)
  }
  animatePerson(a,min(.98,move/max(.001,dt)*.47));
  const f=r.rise?1-ease12(r.t/.34):0;
  a.userData.body.position.y-=.144*f;a.userData.body.rotation.x=.16*f
 }
}
function walkScene22(kind){
 cinema21('travel');const c=cut21;c.kind=kind;
 const swap=kind==='swap',swinging=kind==='swing';
 if(!me.visible){me.position.copy(user);me.rotation.set(0,yaw+PI,0);me.visible=true}
 if(kind==="soccer")c.ball=ball.position.clone();
 if(swap){game14.reach21=null;game14.stage='return'}
 for(const a of [me,bro]){
  a.rotation.x=a.rotation.z=a.userData.head.rotation.z=0;
  a.userData.body.rotation.set(0,0,0);
  a.userData.arms.forEach((arm,i)=>arm.rotation.z=i?.12:-.12)
 }
 if(swinging){
  travel22(bro,[[-5.74,1.44],[-4.08,1.73],[-2.12,1.92],[-1.48,1.8]],1.89,0,V(-2.48,0,1.1));
  travel22(me,[[-6.17,1.62],[-4.62,2.53],[-2.52,2.06]],1.74,.28,V(-2.48,0,1.1))
 }else if(swap){
  travel22(me,[[-.85,-.62],[-.83,1.86],[0,3.54]],2.13,.08,spot14);
  travel22(bro,[[.72,-.71],[.41,-1.91]],1.55,0,spot14)
 }else{
  travel22(me,[[3.19,1.06],[0,-2.25]],2.39,.13,spot14);
  travel22(bro,[[3.12,3.23],[0,3.54]],2.09,0,spot14)
 }
}
function tickTravel22(c,dt){
 c.t+=dt;step22(dt);
 if(c.ball){const f=ease12((c.t-.12)/2.96);ball.position.copy(c.ball).lerp(spot14,1-(1-f)**2);ball.rotation.z=(c.ball.x-ball.position.x)/ballRadius24}animatePerson(mom,0);animatePerson(grand,0);hammerStroke();
 const mid=me.position.clone().lerp(bro.position,.5),dist=me.position.distanceTo(bro.position);
 const wide=max(1,1.44/cam.aspect);
 if(c.kind==='swing'){
  swing.rotation.x=.057*sin(time*1.68);
  cam.position.set(mid.x-.84,2.09,min(3.78,mid.z+wide*2.65));
 }else{
  cam.position.set(mid.x+(c.kind==='swap'?1:-1)*wide*(3.18+.59*dist),2.08,mid.z+1.97)
 }
 cam.lookAt(mid.x,.76,mid.z);
 if(!journeys22.size)end21()
}
function finishTravel22(c){
 for(const [a,r] of journeys22){
  if(r.points.length)a.position.copy(r.points.at(-1));
  if(r.look)a.rotation.y=Math.atan2(r.look.x-a.position.x,r.look.z-a.position.z);
  animatePerson(a,0)
 }
 journeys22.clear();user.copy(me.position);fall=walk=0;
 if(c.kind==='swap'){state('walk');ready14()}
 else if(c.kind==='swing'){face(-2.48,1.1);pitch=-.24;advance(7)}
 else advance(6)
}

function spawn10(n,restore=false){
 if(restore){journeys22.clear();seat22=null}

 if(n===15)n=14;
 if(n===16&&restore&&choice.packBoth==null)n=14;
 return21=null;phase=n;stageTime=0;lastHint=-80;const old=outside;outside=n>=13;
 village.visible=yard.visible=rangeObj.visible=floor.visible=peb.visible=mom.visible=grand.visible=!outside;
 grass.visible=!outside&&level>0;highway.visible=path10.visible=outside;
 gallery.visible=me.visible=false;sky.visible=bro.visible=true;sun.intensity=3.58;ambient9.intensity=1.38;scene.fog.color.copy(storyFog);scene.fog.density=outside?.022:.011;
 if(!outside&&bikeA.root.visible){bikeA.mount(false);bikeY.mount(false);pedalling=false}
 if(outside){
 me.visible=true;initRide(n,restore);
 }else{
 let pos=({0:[.04,.23],1:[-2.91,.04],2:spots[2],3:[-6.42,1.11],4:spots[4],5:[6.13,2.45],6:[0,3.41],7:[-1.48,1.8],8:[-5.91,-.89],9:[-6.17,-1.06],10:[-6.17,-1.06],11:spots[11],12:[.84,3.46]})[n];if(restore)bro.position.set(pos[0],0,pos[1]);
 else if(![2,3,4,6,7,8,9,10].includes(n)&&bro.position.distanceTo(V(pos[0],0,pos[1]))>.02){
  const path=n===5?[[11.63,2.18],[9.93,2.41],pos]:n===12?[[-2.14,2.84],pos]:[pos];
  travel22(bro,path,n===12?2.37:1.88,n===5?.27:0,user,n===5)
 }
 if(restore){user.set(1.25,0,2.62);face(...target10())}
 }
 if(n===6)start14();
 else ball.position.set(7.29,ballRadius24,2.74);
 ball.visible=n<=6;pin10.visible=n===9;renderer.shadowMap.needsUpdate=true;
 if(n===12&&restore){user.set(-3.78,0,2.52);face(0,4)}
 if(old!==outside)fade10();save()
}
function state(s){braking=false;
 mode=s;playing=s==='walk';clearKeys();
 for(let [name,k] of [['play','walk'],['menu','menu'],['lines','talk'],['cinema',s==='scene21'?'scene21':'film'],['ending','end']])$(name).hidden=s!==k;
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
 step22(max(0,t-hideClock22));hideClock22=t;
 if(!journeys22.size){animatePerson(bro,0);bro.userData.body.position.y=-.144;bro.userData.body.rotation.x=.16}
 $('words').textContent=t<.74?'':t<5.74?String(1+Math.floor((t-.74)*2)):'Önüm, arkam, sağım, solum ebe!';
 sky.position.copy(cam.position);dust.position.copy(cam.position);pose21();renderer.render(scene,cam);
 peek13(t,lean)
}
let hideClock22=0;
function count10(){
 hideClock22=0;
 travel22(bro,phase===1?[[-8.32,2.13],[-10.59,2.13],spots[2]]:[[-3.86,2.29],[9.47,2.21],[11.61,2.13],spots[4]],phase===1?2.25:3.31,.14);

 peek13??=makePeek13();origin13=cam.position.clone();rot13=cam.quaternion.clone();
 treeYaw13=Math.atan2(user.x+4.8,user.z-.4);
 $('fade').getAnimations().forEach(v=>v.cancel());$('fade').style.opacity=0;
 state('count');$('lines').hidden=false;$('who').textContent='Alperen';$('answers').replaceChildren();clock=0
}
function climb10(){
 seat22={t:0,from:cam.position.clone(),rot:cam.quaternion.clone(),angle:swing.rotation.x};ride=true;pushes=0;amp=.22;lastPump=-9;pumpTimer=0;clearKeys();$('jump').hidden=true;toast('Salıncak geriye geldiğinde hız al.')
}
function push10(){
 if(seat22||lastPump===dir)return;
 if(Math.cos(pumpTimer*1.68)<.12){toast('Biraz daha geriye gelmesini bekle.');return}
 lastPump=dir;amp+=.134;pushes++;fx(430,.35,.04);
 if(pushes===4){
 seat22={t:0,out:true,angle:swing.rotation.x,velocity:-1.68*(amp-.134)*sin(pumpTimer*1.68)}
 }
}
function leave22(){
 seat22=null;ride=feet.visible=false;$('jump').hidden=false;
 lines10([['Yücel','Az daha göğe değiyordun! Bir daha, abi!'],['Yücel','Abi! Gelsene, sana bir şey söyleyeceğim.']],()=>advance(11,'Çınar ağacına dön.'))
}
// The gate is 4.36 m wide between its stone faces. +Z points out of the yard.
const spot14=V(0,ballRadius24,-.46),shade14=egg(scene,new T.MeshBasicMaterial({color:0x301902,transparent:true,opacity:.45,depthWrite:false}),0,.012,0,.126,.008,.101);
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
 ball.traverse(o=>{if(o.isMesh)o.castShadow=true});
 game14={n:0,score:[0,0],called:false};
 $('jump').hidden=true;fall=walk=0;shade14.visible=true;ready14()
}
function ready14(){
 const g=game14,def=g.n>=3,keep=def&&g.def,kx=keep?g.kx:0;
 Object.assign(g,{def,stage:def?'set':'aim',t:0,kx,dive:null,keeper:def?me:bro,angle:0,vSide:0,shuffle:keep?g.shuffle:null,reach21:null});
 me.visible=def;user.set(0,0,def?3.54:-2.25);yaw=PI;pitch=-.098;
 ball.position.copy(spot14);g.keeper.position.set(kx,0,3.54);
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
 vx:x/Tf,vz:4.46/Tf,vy:(h-ballRadius24)/Tf+4.905*Tf,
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
 g.kx=clamp(d.start+d.dir*(g.def?.93:.69)*ease12(d.age/.51),-1.76,1.76);
 if(d.age>1.15)g.dive=null
 }else if(g.def&&['set','run','flight'].includes(g.stage)){
 const target=side14()*1.98;
 g.vSide=(g.vSide||0)+clamp(target-(g.vSide||0),-dt*12,dt*12);
 g.kx=clamp(g.kx+g.vSide*dt,-1.76,1.76)
 }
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
 const want=g.tx-g.kx;g.dive={age:0,start:g.kx,high:g.th,dir:abs(want)<.68?0:Math.sign(want)}
 }
 const prev=p.z;
 g.vy-=9.81*dt;p.y+=g.vy*dt;p.z+=g.vz*dt;p.x+=g.vx*dt;
 ball.rotation.x+=dt*g.vz/ballRadius24;ball.rotation.z-=dt*g.vx/ballRadius24;
 if(p.y<ballRadius24){p.y=ballRadius24;if(g.vy<-.86)fx(126,.065,.041);g.vy=g.vy<-.65?-g.vy*.32:0}
 if(g.stage==='flight'){
 if(prev<3.48&&p.z>=3.48){
 const d=g.dive,reach=d?sin(PI*clamp((d.age-.04)/.77,0,1)):0;
 const center=g.kx+(d?.dir||0)*.28*reach;
 const top=(g.def?1.18:1.01)+reach*(g.def?.41:.29);
 if(abs(p.x-center)<.303+.155*reach&&p.y<top-.047&&p.y>.12*reach-.16){
 g.vz*=-.39;g.vx*=.4;g.vy=1.3;result14('Kurtarış!')
 }
 }
 if(g.stage==='flight'&&p.z>=3.54&&abs(p.x)>=(2.18-ballRadius24)&&p.y<1.69){
 g.vz*=-.34;g.vx*=-.53;g.vy=.74;result14('Direkten döndü!')
 }else if(g.stage==='flight'&&p.z>=4){
 result14(abs(g.tx)<=(2.18-ballRadius24)&&g.th<=1.6?'Gol!':'Dışarı!');
 g.vz*=.74;g.vx*=.25
 }
 }else{
 const drag=Math.exp(-dt*(p.y<=ballRadius24+.002?5:2.9));g.vx*=drag;g.vz*=drag;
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
 lines10([['Yücel',a===y?'Berabere kaldık. Yarın yine oynayalım mı?':a>y?'Yarın ilk ben vuracağım ama!':'Bu sefer ben kazandım abi!'],['Alperen','Hadi, dedemi bekletmeyelim.']],walkToGrand21)
 }else if(g.n===3){
 lines10([['Yücel','Şimdi sen geç kaleye. Bak bakalım bunu tutabilecek misin?']],()=>walkScene22('swap'))
 }else{g.stage='return';g.path=[g.n<3?V(0,0,3.54):V(.41,0,-1.91)]}
 }else if(g.stage==='return'){
 if(g.path.length){const q=g.path[0],v=q.clone().sub(b);bro.rotation.y=Math.atan2(v.x,v.z);b.lerp(q,min(1,dt*3.22/max(.01,v.length())));if(b.distanceTo(q)<.02)ready14()}
 }
 if(['pick','carry','place'].includes(g.stage)){
 const lift=g.stage==='pick'?ease12(t/.53):g.stage==='place'?1-ease12(t/.5):1;
 if(g.stage==='place')bro.rotation.y=PI;
 p.set(b.x+.29*sin(bro.rotation.y),ballRadius24+.527*lift,b.z+.29*cos(bro.rotation.y))
 }
}
function pose14(dt){
 const g=game14,k=g.keeper,s=g.stage,t=g.t,b=bro.userData;
 const chasing=['fetch','carry','return','pick','place'].includes(s);
 for(let o of [bro,me]){
 o.position.y=0;o.rotation.z=0;o.userData.head.rotation.z=0;o.userData.body.rotation.set(0,0,0);
 o.userData.arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*.13);
 o.userData.legs.forEach(l=>l.rotation.z=0);
 animatePerson(o,0)
 }
 g.reach21=null;
 if(g.def||!chasing)keeper21(g,k,dt);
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
// One mechanism, two eras. Copy the actual lock before the scene is batched.
const clasp20=group(chest10,-2,.029,7.976);
for(const piece of latchParts20)clasp20.add(piece.clone());
for(const piece of lid.children.slice(-2)){
 const o=piece.clone();o.position.y-=.005;o.position.z+=.036;lid20.add(o)
}
const button20=buttonPin.clone(),slide20=bolt.clone();
clasp20.add(button20,slide20);
const flower20=button20.children[0],handle20=slide20.children[2];
const guide20=new T.Mesh(new T.TorusGeometry(.068,.0023,6,48),new T.MeshBasicMaterial({color:0xffdf8c,transparent:true,depthTest:false}));
guide20.visible=false;guide20.renderOrder=20;chest10.add(guide20);
let lesson20=null;
const lips20=egg(grand.userData.head,mat(0x421b13),0,.046,.144,.041,.005,.009);
function teach20(){
 lesson20={stage:'show',age:0,drag:null};
 $('lines').style.touchAction='none';
 line10('Tamer','Pimi yerine taktım. Bak, sağdaki çiçeğe basınca içerideki yay geri çekiliyor.',[]);
}
function closeLesson20(){
 lesson20=null;guide20.visible=false;hammer10.visible=true;
 $('lines').style.touchAction='';button20.position.z=slide20.position.x=0;
 lid20.rotation.x=0;
 lines10([['Tamer','İşte böyle. Sıkışırsa zorlama. Önce çiçek, sonra sürgü.'],['Yücel','Hadi abi, sen salıncağa bin de iteyim seni.']],()=>walkScene22('swing'))
}
function turn20(stage,words){
 Object.assign(lesson20,{stage,age:0,drag:null});
 $('words').textContent=words;$('answers').replaceChildren()
}
function press20(){
 if(lesson20.stage!=='press')return;
 button20.position.z=-.025;fx(866,.08,.05);fx(262,.1,.03,false,.035);
 turn20('pull','Çıtı duydun mu? Şimdi yuvarlak kulpu sola sürükle.')
}
function pull20(amount){
 slide20.position.x=-clamp(amount,0,.136);
 if(amount<.122)return;
 slide20.position.x=-.136;fx(216,.14,.07);fx(107,.18,.05,false,.065);
 turn20('open','Açıldı! Şimdi kapağı yavaşça kaldır bakalım.')
}
function lessonTick20(dt){
 const g=lesson20,t=g.age+=dt;
 hammer10.visible=false;grand.userData.arms[1].rotation.x=-.48;
 const ease=(start,span)=>ease12((t-start)/span);
 let intro=g.stage==='show'?ease(.6,1.32):1;
 const center=chest10.position;
 cam.position.set(center.x+(.46-.46*intro),1.62-.94*intro,center.z+2.18+intro*(max(.47,.72/cam.aspect)-1.60));
 cam.lookAt(center.x,1.03-.534*intro,center.z-.23+.73*intro);
 if(g.stage==='show'){
  button20.position.z=-.025*ease(2.36,.36);
  if(t>=2.36&&!g.click){fx(856,.09,.04);g.click=true}
  if(t>=4.4)turn20('showPull','Çiçek içeride kalınca kulpu sola çekiyorum. Şu dil kapaktan kurtuluyor.')
 }else if(g.stage==='showPull'){
  slide20.position.x=-.136*ease(1.05,1.19);lid20.rotation.x=-.13*ease(2.4,.48);
  if(t>=2.1&&!g.clack){fx(219,.18,.067);g.clack=true}
  if(t>=4.6)turn20('reset','Tekrar kilitledim. Bu sefer sen aç.')
 }else if(g.stage==='reset'){
  lid20.rotation.x=-.13*(1-ease(0,.38));slide20.position.x=-.136*(1-ease(.38,.48));button20.position.z=-.025*(1-ease(.86,.18));
  if(t>1.45)turn20('press','Önce sağdaki çiçeğin ortasına bas.')
 }else if(g.stage==='open'){
  lid20.rotation.x=-.46*ease(.2,1.15);
  if(t>2.6){closeLesson20();return}
 }
 const flower=['show','press'].includes(g.stage);
 guide20.visible=intro===1&&!['reset','open'].includes(g.stage);
 guide20.position.copy(chest10.worldToLocal((flower?flower20:handle20).getWorldPosition(V())));
 guide20.material.opacity=.64+.28*sin(t*5);
 guide20.scale.setScalar(1+.072*sin(t*5));
}
function hit20(o){let v=o.getWorldPosition(V()).project(cam);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}
$('lines').addEventListener('pointerdown',e=>{
 const g=lesson20;if(!g||!['press','pull'].includes(g.stage))return;
 const dist=o=>{const [x,y]=hit20(o);return Math.hypot(x-e.clientX,y-e.clientY)};
 let span=abs(hit20(flower20)[0]-hit20(handle20)[0]),limit=max(26,span*.24);
 if(g.stage==='press'){
  if(dist(flower20)<limit)press20();
  else $('words').textContent='Bak, sağda yaprakları olan küçük düğme. Tam ortasına bas.'
 }else if(dist(handle20)<limit){
  g.drag={x:e.clientX,id:e.pointerId,start:-slide20.position.x,span:max(32,span*.39)};
  $('lines').setPointerCapture(e.pointerId)
 }
});
$('lines').addEventListener('pointermove',e=>{
 const d=lesson20?.drag;if(d&&d.id===e.pointerId)pull20(d.start+.136*(d.x-e.clientX)/d.span)
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])$('lines').addEventListener(ev,()=>{if(lesson20)lesson20.drag=null});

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
// Local +Z runs from the dog's hips to its nose.
const pack15=group(scene),dogs15=[];
pack15.visible=false;
const fur15=painted((g,r)=>{
 g.fillStyle='#ece4d9';g.fillRect(0,0,512,512);
 for(let i=0;i<26000;i++){
 const x=r()*512,y=r()*512;
 g.strokeStyle=r()<.5?'#36180638':'#fffbed88';g.lineWidth=r()*1.3;
 g.beginPath();g.moveTo(x,y);g.lineTo(x+2*r()-1,y+r()*15);g.stroke()
 }
},512,512);
fur15.vertexColors=true;fur15.side=T.DoubleSide;
const nose15=mat(0x1c1613),eye15=mat(0x351907),tongue15=mat(0xb0514e);
const spot15=painted(g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#190f09cc');a.addColorStop(1,'#13060100');g.fillStyle=a;g.fillRect(0,0,128,128)},128,128);
spot15.transparent=true;spot15.depthWrite=false;
function dog15(id){
 const root=group(pack15),body=group(root,0,.495,0),neck=group(body,0,.07,.229),head=group(neck,0,.178,.124),jaw=group(head,0,-.058,.04);
 const base=new T.Color([0xb68b5d,0x58463b,0xe6c692,0x98562d][id]),tan=new T.Color([0xe3cfa9,0xab7d4c,0xffeedb,0xf3e4c9][id]),mask=new T.Color([0x342a26,0x231c18,0xb49061,0x48291d][id]);
 const coat=mat(base),darkfur=mat(mask),sock=mat(tan),legs=[],ears=[];
 function shape(parent,rows,style){
 const pos=[],uv=[],colors=[],ix=[],geo=new T.BufferGeometry();
 rows.forEach(([z,y,w,h],j)=>{
 for(let i=0;i<=20;i++){
 const a=i*PI/10,x=sin(a),u=cos(a);
 pos.push(x*w,y+u*h,z);uv.push(i/20,j/(rows.length-1));
 const c=base.clone().lerp(tan,clamp(-u*1.4-.22,0,1));
 if(style===1)c.lerp(mask,clamp((u-.38)*1.9,0,1)*(id===1||id===3?.96:.34));
 if(style===2)c.lerp(mask,clamp((z-.018)*10+.19,0,1));
 if(style===3)c.copy(mask);
 colors.push(c.r,c.g,c.b);
 if(i*j){let n=j*21+i;ix.push(n-22,n,n-21,n-22,n-1,n)}
 }
 });
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(ix);geo.computeVertexNormals();
 return put(parent,add(geo,fur15,0,0,0))
 }
 shape(body,[[-.415,.022,.01,.02],[-.36,.016,.105,.113],[-.27,.005,.145,.153],[-.16,.026,.119,.127],[-.06,.012,.127,.14],[.084,-.003,.154,.18],[.19,-.012,.166,.207],[.265,.012,.145,.186],[.334,.027,.104,.145],[.37,.05,.018,.036]],1);
 shape(neck,[[-.127,.012,.065,.081],[-.051,.037,.145,.171],[.015,.058,.148,.177],[.096,.096,.12,.145],[.174,.132,.085,.083],[.2,.145,.016,.02]],0);
 shape(head,[[-.134,0,.01,.012],[-.096,.006,.107,.105],[-.035,.013,.135,.126],[.037,.007,.128,.116],[.082,-.008,.102,.086],[.118,-.022,.081,.056],[.184,-.027,.067,.045],[.214,-.032,.052,.033],[.217,-.032,.004,.004]],2);
 egg(head,nose15,0,-.013,.208,.053,.034,.032);
 egg(jaw,nose15,0,-.007,.084,.066,.021,.092);
 egg(jaw,darkfur,0,-.024,.081,.059,.02,.091);
 egg(jaw,tongue15,0,.004,.134,.035,.012,.072);
 for(const side of [-1,1]){
 const ear=group(head,.105*side,.081,-.042);ears.push(ear);
 const point=id===1||id===3;
 shape(ear,[[-.049,.002,.039,.025],[-.02,.008,.055,.055],[.007,point?.054:-.029,.052,point?.09:.072],[.031,point?.097:-.072,.03,.06],[.05,point?.143:-.126,.005,.009]],3).rotation.z=side*(point?-.34:.51);
 egg(head,darkfur,.069*side,.032,.077,.038,.026,.023);
 egg(head,eye15,.068*side,.03,.095,.019,.016,.013);
 egg(head,linen,.064*side,.035,.106,.004,.004,.003);
 egg(head,id===1?sock:coat,.071*side,.058,.074,.036,.012,.015).rotation.z=side*.18;
 for(const front of [true,false]){
 const upper=group(body,side*.102,-.008,front?.214:-.262),lower=group(upper,0,-.215,0),ankle=group(lower,0,-.158,0),paw=group(ankle,0,-.09,0);
 egg(upper,coat,0,-.075,0,front?.059:.073,.173,front?.074:.104);
 egg(lower,coat,0,-.063,0,.038,.114,.046);
 egg(ankle,id===2||id===3?sock:coat,0,-.035,0,.028,.078,.028);
 egg(paw,id===0?coat:sock,0,.002,.021,.04,.031,.063);
 legs.push({upper,lower,ankle,paw,side,front})
 }
 }
 const tail=group(body,0,.059,-.342),tip=group(tail,0,0,-.254);
 egg(tail,coat,0,0,-.125,.042,.042,.178);
 egg(tip,id===1?darkfur:coat,0,0,-.096,.033,.034,.146);
 const shadow=put(root,surface(spot15,0,.018,0,.67,1.58));shadow.castShadow=false;
 root.scale.setScalar([1.06,.94,.88,1][id]);
 let stride=id*1.57;
 function pose(dt,v,alert){
 const run=clamp(v/5,0,1);
 stride+=dt*(3.1+run*(13.1+id*.47));
 const f=stride;
 body.position.y=.508+run*(.047*cos(f)+.046)+.006*sin(time*4+id);
 body.rotation.x=-.13*run*sin(f);
 neck.rotation.x=.12*run+.056*cos(f);
 head.rotation.y=.18*sin(time*2.7+id)*(1-run);
 head.rotation.x=-.13+.11*sin(f+.7);
 jaw.rotation.x=.12+run*.22+alert*.32*max(0,sin(time*15+id));
 tail.rotation.x=.14+.21*sin(f)+.42*alert;tail.rotation.y=.28*sin(f*.71);tip.rotation.x=.73+.22*cos(f);
 ears.forEach((e,i)=>e.rotation.x=.37*run*sin(f+.45*i));
 for(const {upper,lower,ankle,paw,front,side} of legs){
 const r=f+side*.49+(front?0:PI),a=front?1:-1;
 upper.rotation.x=a*.34+run*.88*sin(r);
 lower.rotation.x=-a*(.71+run*.65*max(0,cos(r)));
 ankle.rotation.x=a*.38+run*.33*cos(r-.45);
 paw.rotation.x=-(upper.rotation.x+lower.rotation.x+ankle.rotation.x);
 const y=.215*cos(upper.rotation.x)+.158*cos(upper.rotation.x+lower.rotation.x)+.09*cos(-paw.rotation.x);
 upper.position.y=max(-.064,y+.032-body.position.y+.105*run*max(0,cos(r))+.07*run*max(0,cos(f))+(front?.214:-.262)*body.rotation.x);
 }
 }
 return {root,pose,id,s:356.3+[0,1.32,1.95,.54][id],x:[-.46,.39,-1.43,1.48][id],heading:0}
}
for(let i=0;i<4;i++)dogs15.push(dog15(i));
let rear15=0,bark15,amb15=null,next15=0,sprint15=0;
function woof15(duration=1.2,volume=.58){
 if(!audio10||!bark15)return;
 const src=audio10.createBufferSource(),gain=audio10.createGain(),now=audio10.currentTime;
 src.buffer=bark15;src.playbackRate.value=R(.89,1.12);src.connect(gain);gain.connect(audio10.destination);
 gain.gain.setValueAtTime(.001,now);gain.gain.linearRampToValueAtTime(volume,now+.035);gain.gain.setValueAtTime(volume,now+duration*.69);gain.gain.linearRampToValueAtTime(0,now+duration);
 src.start(now,R(0,3));src.stop(now+duration)
}
function rush15(){
 sprint15=0;amb15=null;next15=0;advance(16);
 cruise=choice.packBoth?1.4:6.8;pace11=choice.packBoth?1.38:.52;
 waiting=lockedStop=false;camPan=camTilt=0;
 
}
function decide15(both){
 choice.packBoth=both;
 lines10([['Yücel',both?'Tamam abi. Seninle yan yana… Yavaşça.':'Hayır! O kadar yolu boşuna mı geldik? Ben geçerim!']],rush15)
}
function stopPack15(){
 amb15={t:0,y:lead,s:-user.z,x:lane11,braked:false};
 state('ambush')
}
function bridge15(dt){
 const a=amb15;
 if(mode!=='ambush')return;
 a.t+=dt;
 const t=a.t;
 const brake=(v)=>1-(1-clamp(v,0,1))**2;
 lead=a.y+(350.85-a.y)*brake(t/1.18);
 let m=a.s+(348.86-a.s)*brake(t/1.71);
 lane11=a.x+(-.32-a.x)*ease12(t/1.7);
 user.set(track(m)+lane11,roadHeight(m),-m);cruise=(350.85-a.y)*2*max(0,1-t/1.18)/1.18;pace11=(348.86-a.s)*2*max(0,1-t/1.71)/1.71;
 if(t>.38&&!a.braked){a.braked=true;fx(1270,.49,.094,false,0,440);fx(1520,.76,.16,true);woof15(1.94)}
 if(t>4.95)line10('Yücel','Abi… Yolu kapattılar. Ne yapacağız?',[
 ['Geri dönelim.',()=>decide15(false)],['Yavaş yavaş geçelim.',()=>decide15(true)]])
}
const dust15=Array.from({length:22},()=>{
 let s=new T.Sprite(new T.SpriteMaterial({map:haze12,color:0xdbb47d,transparent:true,depthWrite:false}));
 pack15.add(s);return s
});
function view15(dt){
 const s=-user.z,chase=phase===16,nearBridge=phase===14&&s>312;
 pack15.visible=nearBridge||chase&&s<670;
 if(chase&&audio10)audio10.wind.gain.value=.044+.087*pace11/11*(1-ease12((s-632)/25));
 if(!pack15.visible)return;
 const both=choice.packBoth,run=chase?ease12((s-366)/14):0,away=chase?ease12((s-629)/26):0;
 if(chase){
 sprint15+=dt;
 if(s>370&&time>next15&&s<624){woof15(R(.84,2.55),.69-.39*away);next15=time+R(2,4.21)}
 
 const back=3.14+run*8.8-away*8.8,ang=Math.atan(slopeAt(s))+camPan*.24+.068*cos(time*.89);
 cam.position.set(track(s)+lane11*.38-sin(ang)*back,1.88+run*2.06-away*2.06+.021*sin(time*24)*run+roadHeight(s),-s+back*cos(ang));
 cam.lookAt(track(s+2)+lane11*.31,.74+roadHeight(s),-s-2);
 cam.rotateZ(-lean*.25+.008*sin(time*11)*run);
 if(rear15>0&&s<649){
 rear15=max(0,rear15-dt);
 const ahead=both?lead+2.35:s+1.54;
 cam.position.set(track(ahead)+clamp(both?-1.34:lane11+.89,-1.42,1.36),both?1.66:1.27,-ahead);
 cam.lookAt(track(s-2.6)+lane11*.52,.67,-s+2.6)
 }else rear15=0;
 }
 for(const d of dogs15){
 const i=d.id,side=i%2?1:-1,other=both&&i>=2;
 let m=d.s,x=d.x,angle=-Math.atan(slopeAt(m)),velocity=0;
 if(chase){
 const split=ease12((lead-350.85)/4.38);
 const start=370+i*1.38,turn=ease12((s-start+4)/4);
 const shoulder=side*(1.88+.12*(i>1));
 if(s<start){
 d.lane=d.x+(shoulder-d.x)*split;
 velocity=3*sin(split*PI)
 }else{
 // Each animal accelerates independently. The trailing bicycle limits all four.
 const target=other?lead:s;
 const gap=[4.65,5.9,6.45,7.48][i]+(other?4.24:0)+.79*sin(time*1.53+i*2.16)+.46*sin(time*.75+i);
 const error=target-gap-d.distance;
 const retire=ease12((s-627-i*1.66)/16);
 const wish=clamp((other?cruise:pace11)+error*1.43,0,15.55-i*.19)*(1-retire);
 d.speed=max(0,d.speed+clamp(wish-d.speed,-10*dt,(7.4+i*.46)*dt));
 const previous=d.distance;
 d.distance=min(d.distance+d.speed*dt,s-3.58-.37*i);
 velocity=dt>0?(d.distance-previous)/dt:d.speed;
 const line=other?.32+.19*sin(lead*.124):lane11*.61;
 const goal=clamp(line+side*((other?1.14:.76)+.26*sin(time*2+i)+(!both&&i>1?.54:0))+.16*cos(time*1.65+i),-1.81,1.81);
 d.lane+=((goal+(shoulder-goal)*retire)-d.lane)*(1-Math.exp(-dt*2.14));
 }
 x=d.lane;m=d.distance;
 angle=-Math.atan(slopeAt(m))+side*PI*(turn-away*.67)+.04*sin(time*2+i);
 }
 d.speedPose=velocity;
 d.root.position.set(track(m)+x,roadHeight(m)+.006,-m);d.root.rotation.y=angle;
 d.pose(dt,velocity,amb15||chase&&s>368&&s<643?1:0)
 }
 dust15.forEach((o,i)=>{
 o.visible=chase&&run>.08;
 if(!o.visible)return;
 const u=(time*1.68+i*.341)%1,d=dogs15[i%4],p=d.root.position;
 o.position.set(p.x+.29*sin(i*4),.09+u*.46,p.z+u*1.97);o.scale.setScalar(.24+u*.96);o.material.opacity=(1-u)*.24*run*min(d.speedPose/5,1)
 });
 if(!amb15)return;
 const t=amb15.t;
 bro.userData.head.rotation.y=1.04*ease12((t-3.7)/.8);
 bro.rotation.x=.24+.17*sin(PI*clamp((t-.21)/1.23,0,1));
 if(t<1.6){
 cam.position.set(track(s)-.68,1.66+roadHeight(s),-s+2.2);
 cam.lookAt(track(lead)+.27,.99,-lead-.8);
 cam.rotateZ(.045*sin(PI*t/1.6))
 }else if(t<3.88){
 const m=353.83+(t-1.6)*.35;
 cam.position.set(track(m)-.48,.54+roadHeight(m),-m);
 cam.lookAt(track(356.5)-.17,.566,-356.5)
 }else{
 cam.position.set(track(lead)-.77,1.14+roadHeight(lead),-lead-.79);
 cam.lookAt(track(lead)+.34,.92+roadHeight(lead),-lead+.09)
 }
}

function gate(){
 if(guarded()){fx(290,.12,.03);lines10([['Ahsen','Alperen! Yola çıkmak yok. Kardeşine de göz kulak ol.'],['Yücel','Bize bakarken geçme, abi!']],()=>advance(12));return}
 advance(13,'İleri sür, sağa sola yön ver. Geri çekerek veya frenle yavaşla.')
}
function trailEvent(){
 if(phase===13)line10('Yücel','Dur, ayakkabımın bağı çözüldü. Bir el atar mısın?',[
 ['Bağcığını bağla.',()=>{choice.help=true;startLace21()}],
 ['Seni köprüde beklerim.',()=>{choice.help=false;lines10([['Yücel','Abi, benim bağladığım hemen çözülüyor. Geçen sefer zincire dolandı ya…'],['Yücel','Ne olur sen bağla. Bir dakika sürmez.'],['Alperen','Tamam, tamam. Ver bakalım şu ayağını.']],startLace21)}]
 ]);
 else if(phase===16){
 if(!lockedStop){rear15=rear15>0?0:2.25;return}
 advance(17)
 }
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
 case 2:lines10([['Yücel',choice.fair?'Nereden anladın burada olduğumu?':'Sen kesin baktın!'],['Alperen','Gülerken kasalar bile titriyor.'],['Yücel','Bir daha! Bu sefer bulamazsın.']],afterHide21);break;
 case 4:lines10([['Ahsen','Yücel, temiz çamaşıra elini sürme!'],['Yücel','Aa! Top nereye gitti? Az önce odunların oradaydı.']],()=>advance(5));break;
 case 5:lines10([['Yücel','Kapının direkleri kale, boyunu geçerse dışarı! Üç sen vur, üç ben.']],()=>walkScene22('soccer'));break;
 case 6:shoot10();break;
 case 7:climb10();break;
 case 8:chestHelp();break;
 case 9:fx(995,.18,.039);advance(10,'Pirinç pimi aldın.');break;
 case 10:teach20();break;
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
 if(phase===14&&-user.z>=345.52){stopPack15();return}
 if(phase===16&&-user.z<370)g='Köprüyü geç, yola devam et.';
 if(phase===16&&-user.z>=370&&-user.z<650)g=(choice.packBoth?'Birlikte kaçın':'Mağaraya kaç')+'  ·  '+remain+' m';
 near=phase!==14&&lockedStop&&stop11()+user.z<3.38;
 if(near){pace11=0;g=phase===16?'Bisikletleri bırak, girişi incele.':'Yücel seni bekliyor.'}
 if(phase===16&&near)text='Girişi incele';
 if(phase===16&&-user.z>370&&-user.z<649){near=true;text=rear15>0?'Öne bak':'Arkaya bak'}
 if(phase===13&&-user.z>57.5&&!choice.trail1){choice.trail1=true;toast('Yücel  ·  Tarladan geçmeyelim. Diken dolu!')}
 if(phase===14&&-user.z>255.0&&!choice.trail2){choice.trail2=true;toast('Yücel  ·  Su çekilince babamla o köprüyü yaptık.')}
 if(phase===14&&-user.z>292&&!choice.bell15){choice.bell15=true;toast('Yücel  ·  Kaybolursak işaretimiz bu. İki kısa, bir uzun!');for(let a of [0,.35,.71]){fx(1090,a>.6?1:.23,.068,false,a,1080);fx(2630,.32,.036,false,a,2620)}}
 if(phase===16&&-user.z>=370&&!choice.sprint15){choice.sprint15=true;toast(choice.packBoth?'Yücel  ·  Abi, ikimizin de peşindeler! Bas!':'Alperen  ·  Yücel! Hepsi benim peşimde!')}
 if(phase===16&&-user.z>=650&&!choice.safe16){choice.safe16=true;toast('Yücel  ·  Durmuşlar abi… Artık gelmiyorlar.')}
 if(phase===16&&-user.z>697.5&&!choice.trail4){choice.trail4=true;toast('Yücel  ·  Orada! Şu iri kayanın altında.')}
 }
 if(return21||journeys22.size||seat22)near=false;
 if(phase===2||phase===4)near=d<1.41&&(phase===2?user.x<-9.97:user.x>10.99);
 if(ride){near=!seat22;text='Hız al';g='Geriye gelirken hız al.  '+pushes+' / 4'}
 if(signal){near=true;text='Taşa vur';g='İki kısa dokunuş, bir uzun basış.  '+beat.length+' / 3'}
 if(phase===6){
 const m=game14,aim=m.stage==='aim';
 near=aim||m.def&&!m.dive&&['set','run','flight'].includes(m.stage);
 text=m.def?'Uzan':'Şut çek';
 const help=m.def?(mobile?'Yan adım at, uzan':'A/D ile yan adım, boşlukla uzan'):'İki kolon arasına nişan al';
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
 if(lesson20&&mode==='talk'&&e.code!=='Escape'){
 if(lesson20.stage==='press'&&['KeyE','Space','Enter'].includes(e.code))press20();
 else if(lesson20.stage==='pull'&&['ArrowLeft','KeyA'].includes(e.code))pull20(.136);
 return
}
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
 grand.userData.head.rotation.set(.28,0,0);hammerStroke();
 if(pin10.visible)brass21.emissiveIntensity=.86+.53*sin(time*3.1);
 {bro.userData.arms[0].rotation.z=-.13;bro.userData.arms[1].rotation.z=.13}
 }
 if(outside){water11.uniforms.tick.value=time;if(amb15)bridge15(dt);bikesView(dt);view15(dt);return}
 let speed=0;
 if(phase===7&&ride)turn21(bro,-2.48-bro.position.x,1.1-bro.position.z,dt);
 else if(phase!==6&&!return21&&!journeys22.has(bro)&&!(phase>=8&&phase<=10))turn21(bro,user.x-bro.position.x,user.z-bro.position.z,dt);
 animatePerson(bro,speed);
 if(phase===2||phase===4){
 bro.userData.body.position.y=-.144;bro.userData.body.rotation.x=.16;
 bro.userData.legs.forEach(leg=>leg.rotation.x=-.54)
 }else bro.userData.body.rotation.x=0;
 if(return21)back21(dt);if(journeys22.size)step22(dt);
 if(phase>=8&&phase<=10)turn21(bro,grand.position.x-bro.position.x,grand.position.z-bro.position.z,dt);

 if(ride){
 if(!seat22)pumpTimer+=dt;dir=Math.floor((pumpTimer*1.68+PI)/(2*PI));let a=amp*cos(pumpTimer*1.68);
 let blend=0;
 if(seat22){
  const q=seat22;q.t+=dt;
  if(q.out){
   const t=q.t;
   a=(q.angle*cos(1.68*t)+q.velocity/1.68*sin(1.68*t))*(1-ease12(t/2.54))+.057*sin(air)*ease12(t/2.54);
   blend=ease12((t-2.33)/1.07);
   if(!q.dst){user.set(-2.45,0,2.12);face(-1.48,1.8);q.dst=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'))}
  }else a=q.angle+(a-q.angle)*ease12(q.t/1.14)
 }
 swing.rotation.x=a;cam.position.set(-2.48,4.28-3*cos(a),1.1-3*sin(a));
 cam.rotation.set(-.09-a*.63,PI,0,'YXZ');let foot=1;
 if(seat22){
  const q=seat22;
  if(q.out){
   cam.position.lerp(V(user.x,1.202,user.z),blend);cam.quaternion.slerp(q.dst,blend);
   foot=1-blend;if(blend>=1)leave22()
  }else{
   foot=ease12(q.t/1.14);cam.position.lerp(q.from,1-foot);cam.quaternion.slerp(q.rot,1-foot);
   if(foot>=1)seat22=null
  }
 }
 feet.visible=foot>.01;feet.position.copy(cam.position);feet.position.y-=(1-foot)*.61;feet.quaternion.copy(cam.quaternion);
 }else{
 swing.rotation.x=sin(air)*.057;
 cam.position.set(user.x,1.202+user.y+.021*sin(step)*walk,user.z);
 cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')
 }
 if(phase===6)pose14(dt);
 Motion20.speech(time);
 lips20.scale.y=.004+.015*Motion20.jaw;grand.userData.head.rotation.x+=.047*Motion20.jaw*sin(time*6);
 if(lesson20){lessonTick20(dt);return}
 if(mode==='talk'){
 const actor=$('who').textContent==='Tamer'?grand:$('who').textContent==='Ahsen'?mom:bro;
 let pos=actor.position,dy=actor===bro?.942:1.51;
 let ax=actor===grand?.83:actor===mom?-.51:sin(actor.rotation.y),az=actor===grand?1.71:actor===mom?-.92:cos(actor.rotation.y);
 if(actor===mom){ax=-.46;az=-.87;mom.rotation.y=Math.atan2(ax,az);mom.userData.arms[0].rotation.x=-.28;dy=1.51}
 else if(phase===2||phase===4){ax=0;az=-.84;dy=.765}
 if(actor===grand){ax=.84;az=1.13;dy=1.455;grand.userData.head.rotation.y=.39}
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
 pack15.visible=false;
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
 if(bro.userData.contact||me.userData.contact){bikeA.mount(false);bikeY.mount(false)}
 let s=ease12((t-31)/24),r=ease12((t-70)/11),danger=clamp((t-138)/9,0,1);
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
 if(mode==='scene21'){if(cut21.type==='travel')tickTravel22(cut21,dt);else if(cut21.type==='garden')garden21(cut21,dt);else laceTick21(cut21,dt)}
 else if(mode==='film'){movie10(document.hidden?0:dt)}
 else if(mode==='menu'){
 bro.position.set(.04,0,.23);bro.rotation.y=-.34;animatePerson(bro,0);animatePerson(mom,0);animatePerson(grand,0);
 cam.position.set(-3.62+.179*sin(.27*time),1.126,7.93);cam.lookAt(-1.91,1.59,.32);swing.rotation.x=.12*sin(time*1.6);breeze.value=time
 }else{
 if(mode==='count'){
 clock+=dt;
 if(clock<7||journeys22.size){counting13(clock);return}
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
 sky.position.copy(cam.position);dust.position.copy(cam.position);pose21();renderer.render(scene,cam)
}
// Sun follows the playable area instead of leaving the shadow map in the village.
scene.add(sun.target);
sun.shadow.mapSize.setScalar(mobile?1024:2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.normalBias=.014;
ambient9.color.setHex(0xc7deff);ambient9.groundColor.setHex(0xc59270);
sun.color.setHex(0xffdda9);
stone10.bumpMap=maps.tuff;stone10.bumpScale=.085;
iron.metalness=.39;iron.roughness=.47;brass.metalness=.44;brass.roughness=.36;
const road23=highway.children[0],grit23=mud.clone();
grit23.repeat.set(41,320);grit23.needsUpdate=true;
road23.material=new T.MeshStandardMaterial({map:grit23,bumpMap:grit23,bumpScale:.038,vertexColors:true,roughness:.94});
road23.receiveShadow=true;
highway.children[2].visible=false;
const detail23=group(path10);
function patch23(parent,mat,count,fn){
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(),mat,count),o=new T.Object3D();
 parent.add(mesh);mesh.receiveShadow=true;
 for(let i=0;i<count;i++){const color=fn(o,i);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,color)}
 return mesh
}
const crowns23=[];
for(let i=0;i<70;i++){
 const s=8+i*10.1,x=track(s)+(i%2?-1:1)*R(4.2,5.33);
 if(abs(s-spanCentre)<10)continue;
 put(path10,post(bark,x,1.93,-s,.105,5.42));
 crowns23.push([x,s,R(2.1,3.52)]);
 for(let j=0;j<5;j++)pipe11(path10,bark,[x,1.96+j*.42,-s],[x+.68*sin(j*4),3.25+j*.46,-s+.68*cos(j*4)],.047)
}
batch(path10);
for(let k=0;k<crowns23.length;k+=6){
 const n=mobile?65:106;
 patch23(path10,leafMaterial,n*min(6,crowns23.length-k),(o,i)=>{
  const [x,s,h]=crowns23[k+Math.floor(i/n)],a=i*2.4,u=R(-1,1),r=Math.sqrt(1-u*u)*R(.39,1.23);
  o.position.set(x+r*cos(a),4.46+h*u,-s+r*sin(a));o.rotation.set(R(-.9,.9),a,R(-.5,.5));o.scale.set(1.67,1.71,1);
  return new T.Color().setHSL(.17+.042*sin(s),.46,R(.28,.47)+u*.081)
 }).castShadow=true
}
for(let k=0;k<735;k+=35){
 if(abs(k+17-spanCentre)<10)continue;
 patch23(detail23,fieldMat,mobile?385:770,(o,i)=>{
  let s=k+R(0,35),d=(i%2?1:-1)*R(2.03,4.78),h=R(.125,.58);
  if(abs(s-spanCentre)<7)h=0;
  o.position.set(track(s)+d,h*.39,-s);o.scale.set(.59,h,1);o.rotation.y=i*2.4;
  return new T.Color().setHSL(.117+.027*sin(s*.7),.51,R(.31,.65))
 })
}
const fill23=new T.DirectionalLight(0xffecda,.42);fill23.position.set(-5,3,9);scene.add(fill23);
const cave23=new T.SpotLight(0xffdb9e,21,10,.81,.74,2);
gallery.add(cave23,cave23.target);
cave23.shadow.mapSize.setScalar(mobile?512:1024);cave23.shadow.normalBias=.019;
const sparks23=new T.BufferGeometry(),motes23=new Float32Array(810);
for(let j=0;j<motes23.length;j+=3){motes23[j]=R(-2.4,2.4);motes23[j+1]=R(.09,3.16);motes23[j+2]=R(-6,10)}
sparks23.setAttribute('position',new T.BufferAttribute(motes23,3));
const air23=new T.Points(sparks23,new T.PointsMaterial({color:0xffdb9e,transparent:true,opacity:.39,size:.026,map:haze12,depthWrite:false,blending:T.AdditiveBlending}));
gallery.add(air23);
let shadow23=-100;
function light23(){
 const cave=mode==='film'&&elapsed>=31;
 detail23.visible=level>0;air23.visible=level>0;
 fill23.intensity=cave?0:.81;
 sun.castShadow=!cave;cave23.castShadow=cave&&level===2;
 if(cave){
  floor.material=shaftEarth23;
  cave23.position.set(-1.58,2.84,flood10.position.z+1.31);
  cave23.target.position.set(.3,.25,flood10.position.z-1.02);
  cave23.intensity=flood10.intensity*1.06;
  air23.position.set(.23*sin(time*.5),.11*cos(time*.72),.43*sin(time*.31));
  ambient9.intensity=.39;
 }else{
  floor.material=oldEarth23;
  const x=outside?Math.round(cam.position.x*2)*.5:0,z=outside?Math.round(cam.position.z-4):0;
  sun.target.position.set(x,0,z);sun.position.set(x+29,24,z+23);
  ambient9.intensity=1.13;sun.intensity=3.24;scene.fog.density=outside?.017:.009;
 }
 if(level&&time-shadow23>1/(level===2?30:14)){shadow23=time;renderer.shadowMap.needsUpdate=true}
}
function tamer23(a){
 const b=a.b,p=grand;const swing=lesson20?0:(1-cos(time*4.74))*.5;
 b.Spine.rotation.x=.12-.07*swing;
 const grip=p.localToWorld(V(.20,1.0+.24*swing,.435-.064*swing));
 const wrist=grip.clone().add(V(0,.059,-.078));
 GocukCast.reach(b.LeftUpperArm,b.LeftLowerArm,b.LeftHand,wrist,p.localToWorld(V(.46,1,.06)));
 const hand=b.LeftHand.getWorldPosition(V());
 b.LeftHand.quaternion.copy(b.LeftLowerArm.getWorldQuaternion(new T.Quaternion()).invert()).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-.94));
 hammer10.position.copy(p.worldToLocal(hand)).add(V(0,-.057,.078));hammer10.rotation.x=-.86*swing;
 b.RightUpperArm.rotation.x=-.22;b.RightLowerArm.rotation.x=-.32;
}
// Draw static river and cave stones in spatial batches. Moving debris stays individual.
for(const zone of [spanCentre,735]){
 const pieces=path10.children.filter(o=>o.geometry===geo10&&o.material===stone10&&abs(o.position.z+zone)<26);
 if(!pieces.length)continue;
 const cluster=new T.InstancedMesh(geo10,stone10,pieces.length);
 pieces.forEach((o,i)=>{o.updateMatrix();cluster.setMatrixAt(i,o.matrix);path10.remove(o)});
 cluster.castShadow=cluster.receiveShadow=true;path10.add(cluster)
}
const oldEarth23=floor.material;
const shaftEarth23=new T.MeshStandardMaterial({color:0x967052,map:mud,bumpMap:mud,bumpScale:.058,roughness:1});
// Broken tuff along uneven fracture planes; preserve each body's contact radius.
for(const [i,c] of chunks12.entries()){
 const geo=new T.IcosahedronGeometry(1,i<24?1:0),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j);
  const k=1+.135*sin(4*x+i)*cos(3*z-2*y+i);
  p.setXYZ(j,k*clamp(x+.13*z,-.87,.85),k*clamp(y-.14*x,-.86,.77),k*clamp(z+.19*y,-.88,.83))
 }
 geo.computeVertexNormals();c.o.geometry=geo;
 c.o.scale.set(c.r*(1.32+.21*cos(i)),c.r*(1.14+.15*sin(i)),c.r*1.21)
}

window.summerReady=true;
loads.push(GocukCast.summer(me,bro,mom,grand));
Promise.all(loads).then(()=>{if(grand.userData.cast)grand.add(hammer10);grit23.needsUpdate=true;load10();$('start').disabled=false;$('start').innerHTML=(phase?'Devam et':'Oyuna başla')+' <b>→</b>';loop(performance.now())})
