'use strict';
let playing=false,stage=0,started=false,yaw=0,pitch=0,fall=0,step=0,walk=0,level=2,mx=0,mz=0,lit=false,near=false,time=0;
const user=V(0,0,11),keys={},goals=['Sağdaki taş direğin posta kutusuna bak.','Bahçedeki salıncağın oturağını incele.','Anahtarı evin yeşil kapısında dene.','İlk iz bulundu. Bahçeyi keşfetmeye devam et.'],targets=[[2.5,4.7],[-2.48,1.1],[2,-2.5]],verbs=['Zarfı aç','Anahtarı al','Kapıdaki notu oku'];
function update(){ $('goal').textContent=goals[stage];mail.visible=stage===0;keyBits.forEach(o=>o.visible=stage<2);renderer.shadowMap.needsUpdate=true}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,[.75,1,1.5][level]));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=level>0;renderer.shadowMap.needsUpdate=true;grass.visible=level>0;dust.visible=level>0}
onresize=resize;resize();update();
function clearKeys(){for(let k in keys)keys[k]=false;mx=mz=0;$('nub').style.transform=''}
function release(){playing=false;clearKeys();if(document.pointerLockElement)document.exitPointerLock();$('play').hidden=true}
function pause(){if(!playing)return;release();$('menu').hidden=false;$('start').innerHTML='Devam et <b>→</b>';$('reset').hidden=false}
function begin(){started=playing=true;$('menu').hidden=$('paper').hidden=true;$('play').hidden=false;if(matchMedia('(pointer:fine)').matches)canvas.requestPointerLock?.()?.catch(()=>{});$('hint').style.opacity=1;clearTimeout(begin.t);begin.t=setTimeout(()=>$('hint').style.opacity=0,8500)}
$('quality').onclick=()=>{level=(level+2)%3;$('quality').textContent='Grafik · '+['Düşük','Orta','Yüksek'][level];resize()};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Tam ekran desteklenmiyor'}};
document.onfullscreenchange=()=>{$('full').textContent=document.fullscreenElement?'Tam ekrandan çık':'Tam ekran'};
$('reset').onclick=()=>{stage=yaw=pitch=fall=step=0;lit=false;user.set(0,0,11);update();begin()};
$('start').onclick=$('closeNote').onclick=begin;$('pause').onclick=pause;
function interact(){if(!near||!playing||stage>2)return;release();$('author').textContent=['AHSEN ÖZTÜRK  /  EKİM 2006','PASLANMIŞ ANAHTAR','TAMER ÖZTÜRK  /  SON NOT'][stage];
$('note').innerHTML=['Alperen, oğlum,<br><br>Yedek anahtarı her zamanki yere bıraktım. Hani küçükken ayağını yere değdirmeden gökyüzüne çıkmaya çalıştığın yere.<br><br>Annen','Ahşap oturağın üzerinde eski bir anahtar buldun. Sapına küçük bir çentik atılmış. Deden, evin anahtarını böyle ayırt ederdi.','Alperen,<br><br>O gün kardeşini yanlış yerde aradık. Eski haritada vadiye açılan ikinci bir yol var. Çalışma odamdaki sandığa bak.<br><br>Deden<br><br><small>İLK İZ TAMAMLANDI · ALFA 0.0.1</small>'][stage];$('paper').hidden=false;near=false;$('use').hidden=true;stage++;update()}
$('use').onclick=interact;
function jump(){if(playing&&user.y<=0)fall=4.25}
$('jump').onpointerdown=jump;
onkeydown=e=>{if(e.repeat)return;if(!playing){if(!$('paper').hidden&&['Escape','Enter','KeyE'].includes(e.code))begin();return}keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyF')lit=!lit;if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='Escape')pause()};
onkeyup=e=>keys[e.code]=false;onblur=pause;document.onpointerlockchange=()=>{if(!document.pointerLockElement&&playing)pause()};
function look(dx,dy){yaw-=dx*.003;pitch=clamp(pitch-dy*.003,-1.38,1.38)}
document.onmousemove=e=>{if(playing&&document.pointerLockElement&&Math.hypot(e.movementX,e.movementY)<240)look(e.movementX,e.movementY)};
let drag=null;canvas.onpointerdown=e=>{if(!playing)return;canvas.setPointerCapture(e.pointerId);drag=e};
canvas.onpointermove=e=>{if(playing&&!document.pointerLockElement&&drag?.pointerId===e.pointerId){look(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e}};
canvas.onlostpointercapture=()=>drag=null;
let pad=$('pad');pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)};
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect(),a=e.clientX-r.x-53,b=e.clientY-r.y-53,l=max(36,Math.hypot(a,b));mx=a/l;mz=b/l;$('nub').style.transform='translate('+mx*34+'px,'+mz*34+'px)'};
pad.onlostpointercapture=()=>{mx=mz=0;$('nub').style.transform=''};
function openAt(x,z){return abs(x)<21&&abs(z)<21&&!blocks.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])}
function move(dt){
 let a=(+!!keys.KeyD)-(+!!keys.KeyA)+mx,b=(+!!keys.KeyS)-(+!!keys.KeyW)+mz,l=Math.hypot(a,b),s=(keys.ShiftLeft||keys.ShiftRight?5.5:3.1)*dt/max(1,l);
 let dx=(a*cos(yaw)+b*sin(yaw))*s,dz=(b*cos(yaw)-a*sin(yaw))*s;
 if(openAt(user.x+dx,user.z))user.x+=dx;if(openAt(user.x,user.z+dz))user.z+=dz;
 fall-=11*dt;user.y=max(0,user.y+fall*dt);if(user.y===0)fall=0;
 step+=s*min(l,1)*3.1;walk+=(min(l,1)-walk)*min(dt*9,1);
 let target=targets[stage];near=target&&Math.hypot(user.x-target[0],user.z-target[1])<2.22;
 $('use').hidden=!near;if(near)$('use').textContent='E  ·  '+verbs[stage];
}
let then=performance.now();
function render(now){
 let dt=min(.09,(now-then)*.001);then=now;if(playing||!started)time+=dt;
 if(playing){for(let i=0;i<3;i++)move(dt/3)}
 if(started){cam.position.set(user.x,1.61+user.y+height(user.x,user.z)+sin(step)*.032*walk,user.z);cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')}
 else{cam.position.set(-4.1+.26*sin(time*.16),1.67,13.1);cam.lookAt(-1.95,2.48,0)}
 sky.position.copy(cam.position);swing.rotation.x=.105*sin(time*1.8);dust.rotation.y=time*.023;dust.position.y=sin(time*.45);
 torch.position.copy(cam.position);torch.target.position.copy(cam.position).add(cam.getWorldDirection(V()));torch.intensity=lit?52:0;
 renderer.render(scene,cam);requestAnimationFrame(render)
}
render(then);$('start').innerHTML='Oyuna başla <b>→</b>';$('start').disabled=false;
