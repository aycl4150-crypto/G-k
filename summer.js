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
function look(dx,dy,touch=false){let scale=sens*(touch?clamp(3.45/min(innerWidth,innerHeight),.0055,.011):.0025);yaw-=dx*scale;pitch=clamp(pitch-dy*scale*.86,-1.38,1.38)}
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
const save10='gocuk-summer-1',landmarks=[0,64,139,218,294];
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
const hammer10=group(chest10,.28,.993,0);
plank10(hammer10,wood,0,0,0,.49,.043,.049);plank10(hammer10,iron,.199,0,0,.068,.098,.2);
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
 for(let i=0;i<3;i++)plank10(yard,wood,x,.222+.421*i,1.18,1.29,.413,.872);
 for(let i of [-1,1])plank10(yard,aged,x+i*.512,.666,1.63,.063,1.37,.046);
 block(x,1.18,1.29,.87)
}
for(let x of [-1.1,1.1]){put(yard,post(aged,x,.25,2.85,.042,.55));plank10(yard,cherry,x+.14,.454,2.85,.29,.172,.012)}

highway.children.slice(-2).forEach(o=>o.visible=false);
const stone10=mat(0xb29978,maps.tuff),geo10=new T.IcosahedronGeometry(1,1);
function boulder(root,x,y,z,w,h,d){let o=put(root,add(geo10,stone10,x,y,z,w,h,d));o.rotation.z=R(-.19,.19);return o}
for(let s of [64,139,218]){
 let x=bend(s);
 boulder(path10,x+2.14,.48,-s,.83,1.35,.84);
 for(let j of [-1,1])plank10(path10,cherry,x+2.11,1.23,-s+.884,.394,.073,.057).rotation.z=j*.53;
}
for(let i=0;i<28;i++){
 const s=8+i*10.1,x=bend(s)+(i%2?-1:1)*R(4.6,6.8);
 put(path10,post(bark,x,1.91,-s,.12,5.3));put(path10,add(geo10,ivy,x,4.06,-s,1.2,R(1.66,3.32),1.22))
}
for(let i=0;i<14;i++){
 let x=bend(139)+i*.04;
 plank10(path10,wood,x,.054,-137.34-i*.265,1.828,.117,.235)
}
for(let i of [-1,1]){boulder(path10,bend(139)+i*2.4,.12,-139,1.29,.64,2.24);boulder(path10,bend(64)+i*2.71,.34,-64,1.16,1.35,1.82)}
for(let j=0;j<7;j++)for(let i of [-1,1])boulder(path10,bend(294)+i*(4.1+j*2.93),1.86,-297+R(-1,1),3.18,R(4.88,9.11),4.21);
boulder(path10,bend(294),5.45,-297,5.27,3.35,3.43);
egg(path10,new T.MeshBasicMaterial({color:0x0c0907}),bend(294),0,-296.6,2.71,3.41,1.52);
for(let i=0;i<12;i++){
 let a=i*PI/11;
 boulder(path10,bend(294)+2.73*cos(a),3.13*sin(a),-295.73,.762+R(0,.41),.99,1.066)
}
for(let i of [-1,1])put(path10,post(wood,bend(294)+i*1.58,1.11,-294.91,.117,2.31));
plank10(path10,wood,bend(294),2.24,-294.91,3.47,.223,.249).rotation.z=.033;
for(let i=0;i<70;i++){
 let s=R(276,296),x=bend(s)+R(-3.5,3.5);boulder(path10,x,0,-s,.22,R(.09,.29),.19)
}
for(let i=0;i<520;i++){
 let s=R(0,294),x=bend(s)+(i%2?-1:1)*R(1.79,3.92);put(path10,add(blob,ivy,x,.036,-s,.15,.243,.156))
}
batch(path10);
const flood10=new T.PointLight(0xffc273,17,9);gallery.add(flood10);
const marb=egg(gallery,mat(0xffbf28),-.36,.15,1.39,.064,.064,.064);
const tumble=group(gallery);for(let i=0;i<29;i++)boulder(tumble,R(-2.71,2.71),R(.2,3.47),R(-3.11,-1.43),.23,.253,.22);
tumble.position.y=9;
const feet=new T.Group();scene.add(feet);
for(let i of [-1,1]){egg(feet,jean10,.144*i,-.422,-.388,.092,.115,.343);egg(feet,coal,.144*i,-.391,-.706,.108,.093,.148)}
feet.visible=false;
sun.intensity=3.58;scene.fog.density=.011;
let stageTime=0,catches=0,pass=null,ride=false,pushes=0,amp=.21,lastPump=-9,dir=0,pumpTimer=0,secret=0,signal=0,beat=[],lastHint=-80,breath=0;
const tasks=[
'Yücel’le konuş.','Çınar ağacına yaslanıp say.','Yücel’i bul.','Ağaca dön. Bir el daha.','Yücel bu kez nerede?','Kırmızı beyaz topu bul.','Topa yaklaş, iki bayrağın arasına nişan al.','Salıncağa bin.','Dedenin tamir ettiği sandığa bak.','Kasaların yanında pirinç pimi ara.','Pimi sandığa götür.','Yücel çınarın yanında seni bekliyor.','Annen arkasını dönünce bahçe kapısından çık.','Yücel’le kırmızı işaretli kayaya git.','Tahta köprünün başında Yücel’i bekle.','Kırmızı işaretleri takip et.','Patikanın sonundaki mağaraya ulaş.','Mağaranın önünde Yücel’le konuş.'];
const spots=[[.03,1.46],[-4.48,1],[-9.61,.238],[-4.48,1],[10.72,.27],[7.24,2.68],[.04,-.949],[-2.48,1.1],[-7.37,-1.7],[-8.91,1.62],[-7.37,-1.7],[-3.96,1.98],[0,3.82]];
const hideHint=['','', 'Tahta kasaların arkasından bir kıkırtı geliyor.','', 'Çamaşırlar rüzgâr kesilince de kıpırdıyor.','Top kesilmiş odunlara çarpmıştı.','','','Evin solundaki sandığın başında.','Pim soldaki kasanın önünde parlıyor.'];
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
 const s=landmarks[min(4,phase-12)];return [bend(s),-s]
}
function face(x,z){yaw=Math.atan2(user.x-x,user.z-z);pitch=-.073}
function spawn10(n,restore=false){
 phase=n;stageTime=0;lastHint=-80;const old=outside;outside=n>=13;
 village.visible=yard.visible=rangeObj.visible=floor.visible=peb.visible=mom.visible=grand.visible=!outside;
 grass.visible=!outside&&level>0;highway.visible=path10.visible=outside;
 gallery.visible=me.visible=false;sky.visible=bro.visible=true;sun.intensity=3.58;ambient9.intensity=1.38;scene.fog.color.copy(storyFog);scene.fog.density=outside?.022:.011;
 if(outside){
 if(!old||restore){let s=n===17?288:landmarks[n-13]+1;user.set(bend(s),0,-s);bro.position.set(bend(s+3),0,-s-3);face(bend(s+8),-s-8)}
 }else{
 let pos=({0:[.04,.23],1:[-2.91,.04],2:spots[2],3:[-6.42,1.11],4:spots[4],5:[6.13,2.45],6:[0,3.41],7:[-1.48,1.8],8:[-5.91,-.89],9:[-6.17,-1.06],10:[-6.17,-1.06],11:spots[11],12:[.84,3.46]})[n];bro.position.set(pos[0],0,pos[1]);
 if(restore){user.set(1.25,0,2.62);face(...target10())}
 }
 if(n===6){catches=0;user.set(0,0,-1.49);face(0,2.83);pitch=-.22;ball.position.set(0,.127,-.65)}
 else ball.position.set(n<5?1.37:7.29,.13,n<5?1.28:2.74);
 ball.visible=n<=6;pin10.visible=n===9;renderer.shadowMap.needsUpdate=true;
 if(n===12){user.set(-3.78,0,2.52);face(0,4)}
 if(n===17){bro.position.set(bend(294)+.54,0,-293.78)}
 if(old!==outside)fade10();save()
}
function state(s){
 mode=s;playing=s==='walk';clearKeys();
 for(let [name,k] of [['play','walk'],['menu','menu'],['lines','talk'],['cinema','film'],['ending','end']])$(name).hidden=s!==k;
 if(s==='count')$('lines').hidden=false;
 $('toast').hidden=true;
 if(s==='menu'&&beforePause==='count')$('fade').style.opacity=0;if(s==='count')$('fade').style.opacity=1;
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
function count10(){
 state('count');$('fade').style.opacity=1;$('lines').hidden=false;$('who').textContent='Alperen';$('answers').replaceChildren();clock=0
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
 lines10([['Yücel','Az daha göğe değiyordun! Bir daha, abi!'],['Tamer','Alperen! Şu sandığın kapağını tutar mısın evlat?']],()=>advance(8))
 }
}
function shoot10(){
 if(pass)return;
 let facing=-cos(yaw),tx=facing>.08?ball.position.x-sin(yaw)*(2.85-ball.position.z)/facing:99;
 let ok=abs(tx)<1.19;pass={t:0,ok,from:ball.position.clone(),x:ok?tx:clamp(tx,-1.92,1.92)};
 fx(148,.192,.14)
}
function updateBall(dt){
 if(!pass)return;
 pass.t+=dt;let t=min(1,pass.t),back=pass.t>1,origin=pass.from.clone(),dest=V(pass.x,.135,2.86);
 if(back){t=min(1,(pass.t-1)/1.27);ball.position.lerpVectors(dest,V([-.61,.56,0][catches],.138,-.66),t)}
 else ball.position.lerpVectors(origin,dest,t);
 ball.position.y+=4*t*(1-t)*(back?.33:.57);ball.rotation.x+=dt*(back?-13:15);
 if(pass.t>=2.27){
 if(pass.ok)catches++;
 if(catches===3){
 lines10([['Yücel','Üçte üç! Dedeme söylemeyelim, geçen sefer camı ben kırdım sanıyor.'],['Alperen','Öyle değil mi zaten?'],['Yücel','Sen salıncağa bin de iteyim seni.']],()=>advance(7))
 }else toast(pass.ok?'Yücel  ·  Bir daha!':'Yücel  ·  İki bayrağın ortasına bak, abi!')
 pass=null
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
 advance(13,'Köyün ardı  ·  Bağ yolu')
}
function trailEvent(){
 if(phase===13)line10('Yücel','Dur, ayakkabımın bağı çözüldü. Sen de hep önden gidiyorsun.',[
 ['Bağını bağla.',()=>{choice.help=true;lines10([['Yücel','İki düğüm at. Bir daha açılmasın.'],['Alperen','Tamam. Köprüye kadar yan yana.']],()=>advance(14))}],
 ['Seni köprüde beklerim.',()=>{choice.help=false;advance(14,'Yücel  ·  O zaman ben de koşarım!')}]
 ]);
 else if(phase===14){
 if(-user.z<139.94){toast('Tahtaların üzerinden karşıya geç.');return}
 lines10([['Yücel',choice.help?'İyi ki bağladın. Tahtaya dolanacaktı.':'Beni bekleyecektin hani?'],['Alperen','Dur. Birbirimizi kaybedersek nasıl haberleşeceğiz?'],['Yücel','Bizim işaretle. İki kısa, bir uzun.']],()=>{advance(15,'Yücel  ·  Kayaların orada deneyelim.');taps()})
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
 if(!playing||pass||signal)return;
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
 case 5:lines10([['Yücel','Sen vur, ben geri atarım. Şu iki bayrağın arasından üç kere geçir.']],()=>advance(6));break;
 case 6:shoot10();break;
 case 7:climb10();break;
 case 8:chestHelp();break;
 case 9:fx(995,.18,.039);advance(10,'Pirinç pimi aldın.');break;
 case 10:lines10([['Tamer',choice.lid?'Şimdi kapağı bırakabilirsin.':'Şu pimi çiçekli parçanın arkasına oturtalım.'],['Tamer','Önce çiçeğe bastırıyorsun. Sonra sola çekiyorsun. Sakın unutma.'],['Yücel','Abi! Gelsene, sana bir şey söyleyeceğim.']],()=>advance(11,'Çınar ağacına dön.'));break;
 case 11:trailTalk();break;
 case 12:gate();break;
 default:trailEvent()
 }
}
const interactions=['Yücel’le konuş','Gözlerini kapat','Buldum!','Saymaya başla','Buldum!','Topu al','Şut çek','Salıncağa bin','Sandığı incele','Pimi al','Pimi ver','Yücel’i dinle','Sessizce çık','Yücel’i bekle','Yücel’e seslen','İşareti dene','Girişi incele','İçeri bak'];
function scan10(){
 const [x,z]=target10(),d=Math.hypot(user.x-x,user.z-z);
 near=d<(outside?3.45:phase===6?1.96:phase===12?1.38:1.72);
 let g=tasks[phase],text=interactions[phase];
 if(outside){
 let remain=Math.round(d);if(remain>5)g+='  ·  '+remain+' m';
 if(phase===14&&-user.z<139.94&&remain<6)g='Tahta köprüyü ortasından geç.';
 if(phase===16&&near){spawn10(17);return}
 if(phase===13&&-user.z>23&&!choice.trail1){choice.trail1=true;toast('Yücel  ·  Tarladan geçmeyelim. Diken dolu!')}
 if(phase===14&&-user.z>102&&!choice.trail2){choice.trail2=true;toast('Yücel  ·  Su çekilince babamla o köprüyü yaptık.')}
 if(phase===15&&-user.z>171&&!choice.trail3){choice.trail3=true;toast('Yücel  ·  Burada bağırınca dağ cevap veriyor!');fx(612,.43,.025,false,.7)}
 if(phase===16&&-user.z>251&&!choice.trail4){choice.trail4=true;toast('Yücel  ·  Orada! Şu iri kayanın altında.')}
 }
 if(ride){near=true;text='Hız al';g='Geriye gelirken hız al.  '+pushes+' / 4'}
 if(signal){near=true;text='Taşa vur';g='İki kısa dokunuş, bir uzun basış.  '+beat.length+' / 3'}
 if(phase===6){g+='  '+catches+' / 3';$('dot').style.setProperty('display','block','important')}else $('dot').style.display='';
 if(phase===12)g=guarded()?'Annen kapıya bakıyor. Saklan.':'Şimdi! Kapıdan sessizce çık.';
 if(phase===12&&near)text=guarded()?'Bekle…':'Dışarı çık';
 if(stageTime>22&&time-lastHint>18&&hideHint[phase]){toast(hideHint[phase]);lastHint=time}
 if($('goal').textContent!==g)$('goal').textContent=g;
 $('use').hidden=!near||!!pass;let label=(mobile?'':'E  ·  ')+text;if($('use').textContent!==label)$('use').textContent=label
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
 if(ride||signal||pass)return;
 let a=+!!keys.KeyD-!!keys.KeyA+mx,b=+!!keys.KeyS-!!keys.KeyW+mz,l=Math.hypot(a,b),s=(keys.ShiftLeft?3.24:outside?1.89:2.24)*dt/max(1,l);
 let dx=(a*cos(yaw)+b*sin(yaw))*s,dz=(b*cos(yaw)-a*sin(yaw))*s;
 if(allowed(user.x+dx,user.z))user.x+=dx;
 if(allowed(user.x,user.z+dz))user.z+=dz;
 fall-=11*dt;user.y=max(0,user.y+fall*dt);if(user.y===0)fall=0;
 let prev=step;step+=s*min(l,1)*4.65;walk+=(min(l,1)-walk)*min(dt*9,1);
 if(Math.floor(prev/PI)!==Math.floor(step/PI)&&!user.y)fx(outside&&abs(user.z+139)<2?370:1350,.138,.082,true);
}
function jump10(){if(playing&&!ride&&!user.y&&!signal)fall=3.62}
let held=null;
function down10(){if(signal&&playing)held=performance.now();else act10()}
function up10(){if(held!==null&&playing&&signal)knock10(performance.now()-held>355);held=null}
$('use').onpointerdown=e=>{if(signal){$('use').setPointerCapture(e.pointerId);down10()}};
$('use').onpointerup=e=>{if(held!==null){up10();$('use').ignore=performance.now()}};
$('use').onclick=()=>{if(!signal&&performance.now()-($('use').ignore||-1000)>240)act10()};
$('jump').onpointerdown=jump10;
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
 grand.userData.head.rotation.x=.28;hammer10.rotation.z=.19+.19*sin(time*5);
 pin10.position.y=.122+.013*sin(time*4);
 if(phase===6){bro.position.x=pass?pass.x*.72:.07;bro.userData.arms[0].rotation.z=-.85;bro.userData.arms[1].rotation.z=.85}else{bro.userData.arms[0].rotation.z=-.13;bro.userData.arms[1].rotation.z=.13}
 }
 let speed=0;
 if(outside&&phase<17){
 let s=min(-user.z+3.36,landmarks[phase-12]-.94),tx=bend(s)+.64,tz=-s;
 let dx=tx-bro.position.x,dz=tz-bro.position.z,dist=Math.hypot(dx,dz);
 if(dist>.125){let v=min(dt*3.32,dist);speed=min(1,dist*4);bro.position.x+=dx*v/dist;bro.position.z+=dz*v/dist;bro.rotation.y=Math.atan2(dx,dz)}
 else bro.rotation.y=Math.atan2(user.x-bro.position.x,user.z-bro.position.z)
 }else bro.rotation.y=Math.atan2(user.x-bro.position.x,user.z-bro.position.z);
 animatePerson(bro,speed);
 if(phase===2||phase===4)bro.userData.body.position.y=-.237;
 if(phase===6&&pass&&abs(pass.t-1)<.24)bro.userData.legs[1].rotation.x=-.76;
 if(ride){
 pumpTimer+=dt;dir=Math.floor((pumpTimer*1.68+PI)/(2*PI));let a=amp*cos(pumpTimer*1.68);
 swing.rotation.x=a;cam.position.set(-2.48,4.28-3*cos(a),1.1-3*sin(a));
 cam.rotation.set(-.09-a*.63,PI,0,'YXZ');feet.visible=true;feet.position.copy(cam.position);feet.quaternion.copy(cam.quaternion);
 }else{
 swing.rotation.x=sin(air)*.057;
 cam.position.set(user.x,1.202+user.y+.021*sin(step)*walk,user.z);
 cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')
 }
 if(mode==='talk'){
 const actor=$('who').textContent==='Tamer'?grand:$('who').textContent==='Ahsen'?mom:bro;
 const pos=actor.position,dy=actor===bro?.942:1.51;
 let ax=actor===grand?.83:actor===mom?-.51:sin(actor.rotation.y),az=actor===grand?1.71:actor===mom?-.92:cos(actor.rotation.y);
 if(phase===2||phase===4){ax=1;az=-.41}
 if(actor===grand){ax=.92;az=.48}
 if(actor===bro&&phase===6){ax=.4;az=-1}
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
let script=[],lastShot=-1,fallSound=false;
function movieStart(){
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
 let tunnel=t>=31;gallery.visible=tunnel;sky.visible=path10.visible=highway.visible=!tunnel;floor.visible=tunnel;
 ambient9.intensity=tunnel?.51:1.38;sun.intensity=tunnel?0:3.58;scene.fog.density=tunnel?.076:.024;
 if(tunnel)scene.fog.color.set(0x181515);
 if(!tunnel){
 const x=bend(294),a=clamp((t-23)/8,0,1);
 bro.position.set(x+.52,0,-293.62-2.24*a);me.position.set(x-.52,0,-292.32-2.53*a);
 bro.rotation.y=t<7||t>24?PI:-.68;me.rotation.y=2.58+.48*a;
 animatePerson(bro,a>0?.72:0);animatePerson(me,a>0?.83:0);
 if(t<12){cam.position.set(x-2.42+u*.46,1.32+.31*u,-287.49-t*.23);cam.lookAt(x,1.04,-294.28)}
 else if(t<19){cam.position.set(x+1.2,1.11,-294.71);cam.lookAt(x-.52,1,-292.32)}
 else if(t<25){cam.position.set(x-.61,1.19,-292.33-.28*u);cam.lookAt(x+.52,.862,-293.62)}
 else{cam.position.set(x-1.97,1.51,-291-.86*u);cam.lookAt(x,1.04,-295)}
 }else{
 let s=clamp((t-31)/24,0,1),r=clamp((t-70)/11,0,1),danger=clamp((t-138)/9,0,1);
 bro.position.set(.56-.28*r,0,7.42-s*5.94-r*6.67+danger*1.3);
 me.position.set(-.56,0,8.9-s*5.98-r*2.62-danger*1.22);
 bro.rotation.y=t<53||t>=70&&t<81?PI:.06;me.rotation.y=PI-.17;
 animatePerson(bro,s<1?.59:r>0&&r<1?1:danger>0?.53:0);animatePerson(me,s<1?.6:r>0&&r<1?.61:0);
 let z=bro.position.z,m=me.position.z;
 flood10.position.set(.13,2.1,z+.64);flood10.intensity=t<145?16:5;
 marb.visible=t>79;marb.position.set(.26+.35*sin(t*2)*max(0,1-abs(t-82)/3),.107+.18*max(0,1-abs(t-81)/2)*abs(sin(t*6)),z+.66+.58*clamp((t-79)/5,0,1));
 if(t<38){cam.position.set(1.49,.57,9.92);cam.lookAt(.19,.72,z)}
 else if(t<45){cam.position.set(-1.52,.32,z-2);cam.lookAt(.33,.62,z)}
 else if(t<53){cam.position.set(.94,1.29,m+1.91);cam.lookAt(.12,.93,z)}
 else if(t<64){cam.position.set(-.55,1.13,z+1.95-.52*u);cam.lookAt(.52,.831,z)}
 else if(t<70){cam.position.set(1.11,1.23,m-1.19);cam.lookAt(-.5,1,m)}
 else if(t<80){cam.position.set(-1.84,.86,z+2.65);cam.lookAt(.12,.73,z)}
 else if(t<85){cam.position.set(.07,.252,z+2.23);cam.lookAt(marb.position)}
 else if(t<123){
 if(who==='Yücel'){cam.position.set(-.48,.936,z+1.89-.23*u);cam.lookAt(.23,.768,z)}
 else{cam.position.set(.81,1.17,m-1.65+.19*u);cam.lookAt(-.53,.99,m)}
 }else if(t<134){cam.position.set(.61,1.09,-.74);cam.lookAt(.15,3.21-1.9*clamp((t-126)/6,0,1),-3.21)}
 else if(t<140){cam.position.set(.51,1.02,m-1.62);cam.lookAt(-.52,1.07,m)}
 else{
 me.visible=false;let f=clamp((t-148)/4,0,1);
 cam.position.set(-.44,1.23-f*f*1.04,m-.32);cam.lookAt(.24,.84-f*.45,z);cam.rotateZ(-1.32*f*f);
 bro.userData.arms[0].rotation.x=-1.63;
 if(!fallSound){fallSound=true;fx(163,10,.9,true);for(let i=0;i<16;i++)fx(R(100,400),R(.34,2),.34,true,R(1,10))}
 }
 tumble.position.y=t<123?8:7-8*((t-123)*.44%1)**2;
 tumble.scale.setScalar(t<140?.18:.85);falling.position.y=max(0,8-6*max(0,t-146.48)**2);
 if(t>140&&t<154){cam.position.x+=sin(t*80)*.065;cam.position.y+=.047*cos(t*60)}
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
 clock+=dt;$('words').textContent=clock<5?String(Math.floor(clock*2)+1):'Önüm, arkam, sağım, solum ebe!';
 if(clock>=7){$('fade').style.opacity=0;fade10();advance(phase+1)}else return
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
 sky.position.copy(cam.position);dust.position.copy(cam.position);renderer.render(scene,cam)
}
window.summerReady=true;
Promise.all(loads).then(()=>{load10();$('start').disabled=false;$('start').innerHTML=(phase?'Devam et':'Oyuna başla')+' <b>→</b>';loop(performance.now())})
