'use strict';
const user=V(0,0,11),keys={},mobile=matchMedia('(pointer:coarse)').matches,pad=$('pad');
let playing=false,started=false,yaw=0,pitch=0,fall=0,step=0,walk=0,level=mobile?1:2,mx=0,mz=0,lit=false,time=0;
let hasKey=false,opened=false,unlocked=false,done=false,doorAngle=0,lidAngle=0,stick=null,drag=null,near=null;
let digits=[0,0,0],tiles=[1,3,1,2,1,3],sens=1.2;
try{sens=Number(localStorage.gocukLook)||1.2}catch{}
$('sensitivity').value=sens*100;
function sensitivity(){sens=Number($('sensitivity').value)/100;$('percent').textContent='%'+$('sensitivity').value;try{localStorage.gocukLook=sens}catch{}}
$('sensitivity').oninput=sensitivity;sensitivity();
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3300)}
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:65;cam.updateProjectionMatrix();
 renderer.setPixelRatio(min(devicePixelRatio,[.72,1,1.5][level]));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=level>0;renderer.shadowMap.needsUpdate=true;grass.visible=level>0;dust.visible=level>0;
 $('quality').textContent='Grafik · '+['Düşük','Orta','Yüksek'][level];clearKeys()
}
function clearStick(){stick=null;mx=mz=0;pad.classList.remove('drag');pad.style.transform=$('nub').style.transform=''}
function clearKeys(){for(let k in keys)keys[k]=false;clearStick();drag=null}
onresize=resize;resize();
function release(){playing=false;clearKeys();if(document.pointerLockElement)document.exitPointerLock();$('play').hidden=true;$('toast').hidden=true}
function pause(){if(!playing)return;release();$('menu').hidden=false;$('start').innerHTML='Devam et <b>→</b>';$('reset').hidden=false}
function begin(){let first=!started;started=playing=true;$('menu').hidden=$('paper').hidden=true;$('play').hidden=false;if(!mobile)canvas.requestPointerLock?.()?.catch(()=>{});if(first){if(mobile)toast('Sol tarafla yürü, sağ tarafla etrafa bak.');setTimeout(()=>$('hint').style.opacity=0,8200)}scan()}
$('quality').onclick=()=>{level=(level+2)%3;resize()};
$('full').hidden=!document.documentElement.requestFullscreen;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Tam ekran desteklenmiyor'}};
document.onfullscreenchange=()=>{$('full').textContent=document.fullscreenElement?'Tam ekrandan çık':'Tam ekran'};
$('reset').onclick=()=>{location.reload()};
$('start').onclick=$('closeNote').onclick=begin;$('pause').onclick=pause;
function modal(title,body){release();$('author').textContent=title;$('note').innerHTML=body;$('note').scrollTop=0;$('paper').hidden=false}
function lock(){
 modal('TAMER ÖZTÜRK  /  PİRİNÇ KİLİT','Duran saatin gösterdiği saat, kırmızı kitapların sayısı ve tavandaki kirişlerin sayısı. <div id="wheels"></div><button id="unlock">Kilidi dene</button><div id="error" role="status"></div>');
 digits.forEach((d,i)=>{let b=document.createElement('button');b.textContent=d;b.setAttribute('aria-label',['Saat','Kırmızı kitaplar','Kirişler'][i]);b.onclick=()=>{digits[i]=(digits[i]+1)%10;b.textContent=digits[i];$('error').textContent=''};$('wheels').append(b)});
 $('unlock').onclick=()=>{if(digits.join('')!=='746'){$('error').textContent='Mandal kıpırdamıyor. Rakamları dokunarak değiştir.';return}
 unlocked=true;begin();toast('Kilit açıldı.')}
}
function puzzle(){
 modal('1989  /  YER ALTI PLANI','Parçaları çevir. Sol üstteki girişten sağ alttaki çıkışa kesintisiz bir yol kur.<div id="map"></div>');
 const ends=['0,50 50,50 50,100','50,100 50,50 100,50','0,50 50,50 50,100','50,0 50,50 100,50','0,50 50,50 50,0','50,0 50,50 100,50'];
 tiles.forEach((v,i)=>{
 let b=document.createElement('button');b.setAttribute('aria-label','Parça '+(i+1));b.innerHTML='<svg viewBox="0 0 100 100"><g fill="none" stroke="#a58d69" opacity=".63"><ellipse cx="15" cy="10" rx="46" ry="33"/><ellipse cx="15" cy="10" rx="36" ry="24"/><ellipse cx="15" cy="10" rx="26" ry="15"/><path d="M0 86 Q40 60 100 84 M0 93 Q40 67 100 91"/></g><polyline points="'+ends[i]+'" stroke="#4b3925" stroke-width="14" fill="none"/><polyline points="'+ends[i]+'" stroke="#efbc66" stroke-width="4" fill="none"/></svg>';
 function turn(){b.firstChild.style.transform='rotate('+tiles[i]*90+'deg)'}
 turn();b.onclick=()=>{tiles[i]++;turn();if(tiles.every(t=>t%4===0)){done=true;modal('KURU DERE  /  İKİNCİ ÇIKIŞ','<i>Alperen,</i><br><br>O gün kardeşini yanlış yerde aradık. Bu yol Kuru Dere’ye çıkıyor. Salih’in o sabah vadide ne gördüğünü sor.<br><br>Deden, Tamer<br><br><small>ARAŞTIRMA TAMAMLANDI · 0.0.2</small>')}};$('map').append(b)
 })
}
function scan(){
 let items=[],indoor=user.z<-3&&user.z>-9&&user.x>-2.5&&user.x<6.5;
 function item(x,z,r,label,action){let d=Math.hypot(user.x-x,user.z-z);if(d<r)items.push({d,label,action})}
 if(!indoor){
 item(2.5,4.52,1.9,'Zarfı oku',()=>modal('AHSEN ÖZTÜRK  /  EKİM 2006','Alperen, oğlum,<br><br>Yedek anahtarı her zamanki yere bıraktım. Hani küçükken ayağını yere değdirmeden gökyüzüne çıkmaya çalıştığın yere.<br><br>Annen'));
 if(!hasKey)item(-2.48,1.1,1.65,'Anahtarı al',()=>{hasKey=true;keyBits.forEach(o=>o.visible=false);toast('Yedek anahtar alındı.')});
 if(!opened)item(2,-2.8,1.95,hasKey?'Kapıyı aç':'Kapıyı dene',()=>{if(hasKey)opened=true;else toast('Kilitli. Annem postaya bir şey bırakacaktı.')})
 }else{
 if(!unlocked||lidAngle>1.2)item(2,-7.52,1.95,!unlocked?'Kilidi incele':done?'Haritaya bak':'Haritayı birleştir',!unlocked?lock:puzzle);
 }
 near=items.sort((a,b)=>a.d-b.d)[0];$('use').hidden=!near;if(near)$('use').textContent=(mobile?'':'E  ·  ')+near.label;
 let g=done?'Kuru Dere yolunu keşfettin.':unlocked?'Sandığın içinde bir geçit planı var.':opened?'Tamer’in araştırmasını çöz.':'Dedenin evine gir.';
 if($('goal').textContent!==g)$('goal').textContent=g
}
function interact(){if(playing){scan();near?.action();if(playing)scan()}}
$('use').onclick=interact;
function jump(){if(playing&&user.y<=0)fall=4.25}
function flash(){lit=!lit;$('flash').classList.toggle('active',lit)}
$('jump').onpointerdown=jump;$('flash').onclick=flash;
onkeydown=e=>{if(e.repeat)return;if(!playing){if(!$('paper').hidden&&['Escape','KeyE'].includes(e.code))begin();return}keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyF')flash();if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='Escape')pause()};
onkeyup=e=>keys[e.code]=false;onblur=pause;document.onpointerlockchange=()=>{if(!document.pointerLockElement&&playing)pause()};
function look(dx,dy,touch=false){let scale=sens*(touch?clamp(3.45/min(innerWidth,innerHeight),.0055,.011):.0025);yaw-=dx*scale;pitch=clamp(pitch-dy*scale*.86,-1.38,1.38)}
document.onmousemove=e=>{if(playing&&document.pointerLockElement&&Math.hypot(e.movementX,e.movementY)<240)look(e.movementX,e.movementY)};
function drawPad(dx,dy){
 pad.style.transform='translate('+(stick.x-53)+'px,'+(stick.y-53)+'px)';
 $('nub').style.transform='translate('+dx+'px,'+dy+'px)'
}
canvas.onpointerdown=e=>{
 if(!playing||document.pointerLockElement)return;
 let p={id:e.pointerId,x:e.clientX,y:e.clientY};
 canvas.setPointerCapture(p.id);
 if(e.pointerType!=='mouse'&&p.x<innerWidth*.48&&!stick){stick=p;pad.classList.add('drag');drawPad(0,0)}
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
function openAt(x,z){
 if(doorAngle<1.4&&abs(z+3)<.36&&abs(x-2)<.96)return false;
 if(doorAngle>=1.4&&abs(x-1.21)<.35&&z<-2.75&&z>-4.85)return false;
 return abs(x)<21&&abs(z)<21&&!blocks.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])
}
function move(dt){
 let a=(+!!keys.KeyD)-(+!!keys.KeyA)+mx,b=(+!!keys.KeyS)-(+!!keys.KeyW)+mz,l=Math.hypot(a,b),s=(keys.ShiftLeft||keys.ShiftRight?5.5:3.1)*dt/max(1,l);
 let dx=(a*cos(yaw)+b*sin(yaw))*s,dz=(b*cos(yaw)-a*sin(yaw))*s;
 if(openAt(user.x+dx,user.z))user.x+=dx;if(openAt(user.x,user.z+dz))user.z+=dz;
 fall-=11*dt;user.y=max(0,user.y+fall*dt);if(user.y===0)fall=0;
 step+=s*min(l,1)*3.1;walk+=(min(l,1)-walk)*min(dt*9,1);

}
let then=performance.now();
function render(now){
 if(started&&!playing&&!renderer.shadowMap.needsUpdate){then=now;requestAnimationFrame(render);return}
 let dt=min(.09,(now-then)*.001);then=now;if(playing||!started)time+=dt;
 if(playing){
 if(opened&&doorAngle<PI/2){doorAngle=min(PI/2,doorAngle+dt*2.16);hinge.rotation.y=doorAngle;if(doorAngle===PI/2)renderer.shadowMap.needsUpdate=true}
 if(unlocked&&lidAngle<1.48){lidAngle=min(1.48,lidAngle+dt*2.25);lid.rotation.x=-lidAngle;if(lidAngle===1.48)renderer.shadowMap.needsUpdate=true}
 for(let i=0;i<3;i++)move(dt/3);scan()
 }
 if(started){cam.position.set(user.x,1.61+user.y+height(user.x,user.z)+sin(step)*.032*walk,user.z);cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')}
 else{cam.position.set(-4.1+.26*sin(time*.16),1.67,13.1);cam.lookAt(-1.95,2.48,0)}
 sky.position.copy(cam.position);swing.rotation.x=.105*sin(time*1.8);dust.rotation.y=time*.023;dust.position.y=sin(time*.45);
 torch.position.copy(cam.position);torch.target.position.copy(cam.position).add(cam.getWorldDirection(V()));torch.intensity=lit?52:0;
 renderer.render(scene,cam);requestAnimationFrame(render)
}
render(then);$('start').innerHTML='Oyuna başla <b>→</b>';$('start').disabled=false;
