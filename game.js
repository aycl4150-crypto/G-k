'use strict';
const user=V(0,0,11),keys={},mobile=matchMedia('(pointer:coarse)').matches,pad=$('pad');
let playing=false,started=false,yaw=0,pitch=0,fall=0,step=0,walk=0,level=mobile?1:2,mx=0,mz=0,lit=false,time=0;
let mailRead=false,hatchOpen=false,hatchAngle=0,hasKey=false,opened=false,unlocked=false,done=false,doorAngle=0,lidAngle=0,stick=null,drag=null,near=null;
let sens=1.2;
try{sens=Number(localStorage.gocukLook)||1.2}catch{}
$('sensitivity').value=sens*100;
function sensitivity(){sens=Number($('sensitivity').value)/100;$('percent').textContent='%'+$('sensitivity').value;try{localStorage.gocukLook=sens}catch{}}
$('sensitivity').oninput=sensitivity;sensitivity();
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3300)}
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:65;cam.updateProjectionMatrix();
 renderer.setPixelRatio(min(devicePixelRatio,[.72,1,1.5][level]));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=level>0;renderer.shadowMap.needsUpdate=true;grass.visible=level>0;dust.visible=level>0;
 $('quality').textContent='Grafik · '+['Düşük','Orta','Yüksek'][level];clearKeys();if(window.storyLoaded&&dialogue)renderer.render(scene,cam);if(typeof inspectingState==='function'&&inspectingState())inspect()
}
function clearStick(){stick=null;mx=mz=0;pad.classList.remove('drag');pad.style.transform=$('nub').style.transform=''}
function clearKeys(){for(let k in keys)keys[k]=false;clearStick();drag=null}
onresize=resize;resize();
function release(){playing=false;clearKeys();if(document.pointerLockElement)document.exitPointerLock();$('play').hidden=true;$('toast').hidden=true}
function pause(){if(!playing)return;release();$('menu').hidden=false;$('start').innerHTML='Devam et <b>→</b>';$('reset').hidden=false}
function begin(){let first=!started;started=playing=true;$('menu').hidden=true;$('play').hidden=false;if(!mobile)canvas.requestPointerLock?.()?.catch(()=>{});if(first){if(mobile)toast('Sol altta yürü, sağda etrafa bak.');setTimeout(()=>$('hint').style.opacity=0,8200)}scan()}
$('quality').onclick=()=>{level=(level+2)%3;resize()};
$('full').hidden=!document.documentElement.requestFullscreen;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').textContent='Tam ekran desteklenmiyor'}};
document.onfullscreenchange=()=>{$('full').textContent=document.fullscreenElement?'Tam ekrandan çık':'Tam ekran'};
$('reset').onclick=()=>{try{localStorage.removeItem(saveKey)}catch{}location.reload()};
$('start').onclick=begin;$('pause').onclick=pause;
// The print is developed from the actual chest with the latch in its open position.
function inspectingState(){return window.readyToInspect&&inspecting}
window.readyToInspect=true;let inspecting=false,pressed=false,grab=null,slide=0,seenPhoto=false;
function printPhoto(){
 const lens=new T.PerspectiveCamera(39,1.55,.05,8);
 lens.position.set(2.24,.94,-6.48);lens.lookAt(1.97,.605,-7.53);
 let saveX=bolt.position.x;
 bolt.position.x=-.136;buttonPin.position.z=-.026;
 const dim=new T.Vector2();renderer.getSize(dim);
 const oldAspect=lens.aspect;lens.aspect=dim.x/dim.y;
 lens.fov=2*Math.atan(Math.tan(39*PI/360)*max(1,oldAspect/lens.aspect))*180/PI;lens.updateProjectionMatrix();
 renderer.render(scene,lens);
 const photo=$('print'),g=photo.getContext('2d'),w=canvas.width,h=canvas.height,s=min(w/1.55,h);
 g.drawImage(canvas,(w-s*1.55)/2,(h-s)/2,s*1.55,s,0,0,930,600);
 let pixels=g.getImageData(0,0,930,600),data=pixels.data;
 for(let i=0;i<data.length;i+=4){let q=(data[i]*.32+data[i+1]*.59+data[i+2]*.09)*1.08+Math.random()*19;data[i]=q+22;data[i+1]=q+12;data[i+2]=q*.89}
 g.putImageData(pixels,0,0);bolt.position.x=saveX;buttonPin.position.z=0;
 renderer.render(scene,cam);
 const tex=new T.CanvasTexture(photo);tex.colorSpace=T.SRGBColorSpace;
 surface(mat(0xffffff,tex),-.36,1.043,-7.94,.28,.18,-.16);
}
function photoView(){
 release();seenPhoto=true;$('printView').hidden=false;
}
function inspect(){
 release();inspecting=true;$('inspect').hidden=false;pressed=false;
 $('caption').textContent=seenPhoto?'Fotoğrafta sürgü soldaydı.':'Tamer’in sandığı';
 cam.position.set(2,.76,-7.47+max(.57,.68/cam.aspect));cam.lookAt(1.99,.592,-7.49);
 torch.intensity=0;drawLatch()
}
function drawLatch(){
 buttonPin.position.z=pressed?-.025:0;bolt.position.x=-slide;
 renderer.render(scene,cam)
}
function leave(){
 if(!inspecting&&$('printView').hidden)return;
 inspecting=false;grab=null;pressed=false;if(!unlocked)slide=0;
 $('printView').hidden=$('inspect').hidden=true;
 drawLatch();begin()
}
$('backWorld').onclick=$('backPrint').onclick=leave;
const focusArea=$('inspect');
function projected(o){
 const pt=o.getWorldPosition(V()).project(cam);
 return [(1+pt.x)*innerWidth/2,(1-pt.y)*innerHeight/2]
}
focusArea.onpointerdown=e=>{
 if(!inspecting||e.target.closest('button'))return;
 const dist=o=>{let [x,y]=projected(o);return Math.hypot(e.clientX-x,e.clientY-y)};
 const size=max(29,min(innerWidth,innerHeight)*.119);
 if(dist(buttonPin.children[0])<size){pressed=true;drawLatch();$('caption').textContent='Çıt.'}
 else if(dist(bolt.children[2])<size*1.33){
 if(!pressed){$('caption').textContent='Sürgü takılıyor. Sağdaki çiçekli parça oynuyor.';return}
 focusArea.setPointerCapture(e.pointerId);grab={id:e.pointerId,x:e.clientX,initial:slide,span:max(31,(projected(buttonPin.children[0])[0]-projected(bolt.children[2])[0])*.385)};
 }else $('caption').textContent='Pirinç parçaların üzerinde aşınma izleri var.'
};
focusArea.onpointermove=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 slide=clamp(grab.initial+(grab.x-e.clientX)/grab.span*.136,0,.136);
 if(slide>=.123){slide=.136;unlocked=true;grab=null;leave();toast('Sürgü açıldı.');return}
 drawLatch()
};
focusArea.onpointercancel=focusArea.onlostpointercapture=focusArea.onpointerup=()=>{if(grab){grab=null;$('caption').textContent='Sürgüyü sola çek.'}};

// Envelope and creased sheets. All fonts and paper fibres are local.
const reader=$('letter'),rig=$('mailRig');
const notes=[
 ['Alperen, oğlum,','Eski çınarın eve bakan yüzüne bak.','Yedek anahtarı kuş evinin altındaki','küçük bölmeye koydum.','Annen'],
 ['Alperen,','O gün kardeşini yanlış yerde aradık.','Bu yol Kuru Dere’ye çıkıyor. Salih’in','o sabah vadide ne gördüğünü sor.','Deden, Tamer']
];
const stationery=[],frames=[];
let currentLetter=0,reading=false,startedReading=0;
function makePaper(id){
 const c=document.createElement('canvas');c.width=1400;c.height=1000;
 const g=c.getContext('2d');let s=70121;
 function rnd(){s=16807*s%2147483647;return s/2147483647}
 let bg=g.createRadialGradient(658,420,170,630,460,878);
 bg.addColorStop(0,id?'#f5e6c8':'#fff8e4');bg.addColorStop(.74,id?'#edd9b3':'#f9edcf');bg.addColorStop(1,id?'#c8a26c':'#dfc59b');
 g.fillStyle=bg;g.fillRect(0,0,1400,1000);
 for(let i=0;i<130;i++){
 let x=rnd()*1400,y=rnd()*1000,r=rnd()*88+2,a=g.createRadialGradient(x,y,0,x,y,r);
 a.addColorStop(0,'#86521f0e');a.addColorStop(1,'#89491600');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 }
 for(let i=0;i<25000;i++){g.fillStyle=rnd()<.5?'#72401114':'#ffffff88';g.fillRect(rnd()*1400,rnd()*1000,rnd()*6,1)}
 let d=g.getImageData(0,0,1400,1000);for(let i=0;i<d.data.length;i+=4){let n=(rnd()-.5)*22;for(let j=0;j<3;j++)d.data[i+j]+=n}g.putImageData(d,0,0);
 if(!id){g.fillStyle='#5777992a';for(let i=0;i<9;i++)g.fillRect(0,90+i*110,1400,2);g.fillStyle='#b8686033';g.fillRect(85,0,2,1000)}
 let crease=g.createLinearGradient(0,445,0,558);for(let [p,a] of [[0,'#56341400'],[.45,'#653d1826'],[.49,'#62390955'],[.51,'#fffdf2a8'],[.55,'#fff3d93a'],[1,'#fffbf100']])crease.addColorStop(p,a);g.fillStyle=crease;g.fillRect(0,445,1400,113);
 const family=id?'Caveat':'Bad Script',ink=id?'#3b291b':'#1e3c68';
 function line(str,x,y,size,angle,limit){
 g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=ink;g.font=size+'px "'+family+'", cursive';g.fillText(str,0,0,limit);g.restore()
 }
 let msg=notes[id];line(id?'Akçeören':'Ekim 2006',1008,108,52,-.035,292);line(msg[0],123,205,id?89:68,-.014,1130);
 for(let j=0;j<3;j++)line(msg[j+1],j===0?158:119,[415,635,746][j],id?77:63,[-.012,-.009,.004][j],j===0?1140:1180);
 line(msg[4],id?865:975,913,id?88:77,-.055,442);
 g.beginPath();g.moveTo(931,937);g.quadraticCurveTo(1219,882,1291,923);g.strokeStyle=ink;g.lineWidth=2;g.stroke();
 return 'url('+c.toDataURL('image/jpeg',.92)+')'
}
const fontReady=Promise.allSettled(['Caveat','Bad Script'].map(f=>document.fonts.load('64px "'+f+'"','Çınar Öztürk İğşü')));
function fibres(){
 let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');
 g.fillStyle='white';g.fillRect(0,0,256,256);
 for(let i=0;i<27000;i++){g.fillStyle='rgba(69,33,18,'+Math.random()*.18+')';g.fillRect(Math.random()*256,Math.random()*256,Math.random()*3,1)}
 reader.style.setProperty('--grain','url('+c.toDataURL()+')')
}
fibres();
function openMail(id){
 release();reading=true;currentLetter=id;
 reader.className=id?'tamer':'ahsen';reader.hidden=false;
 $('seal').textContent=id?'T':'A';rig.setAttribute('aria-label',notes[id].join(' '));
 let src=id?chestLetter:mail;src.visible=false;
 const p=src.getWorldPosition(V()).project(cam),x=clamp(p.x,-.9,.9)*innerWidth*.5,y=-clamp(p.y,-.9,.9)*innerHeight*.5;
 renderer.render(scene,cam);
 fontReady.then(()=>{stationery[id]??=makePaper(id);if(currentLetter===id)reader.style.setProperty('--sheet',stationery[id])});
 startedReading=performance.now();let total=2700;
 function animate(o,k){if(k[0].offset>0)k.unshift({...k[0],offset:0});if(k[k.length-1].offset<1)k.push({...k[k.length-1],offset:1});frames.push($(o).animate(k,{duration:total,fill:'both',easing:'linear'}))}
 const at=(offset,transform,extras={})=>({offset,transform,easing:'ease-in-out',...extras});
 animate('mailRig',[at(0,'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale(.09) rotate(-16deg)'),at(.22,'translate(-50%,-50%) scale(.72) rotate(-4deg)'),at(.45,'translate(-50%,-39%) scale(.62) rotate(2deg)'),at(.72,'translate(-50%,-50%) scale(.66) rotate(-2deg)'),at(1,'translate(-50%,-50%) scale(1) rotate(-.6deg)')]);
 animate('flapPivot',[at(.21,'perspective(950px) rotateX(0deg)',{zIndex:5}),at(.339,'perspective(950px) rotateX(89deg)',{zIndex:5}),at(.34,'perspective(950px) rotateX(91deg)',{zIndex:1}),at(.48,'perspective(950px) rotateX(178deg)',{zIndex:1}),at(.52,'translateY(0) rotateX(178deg)',{zIndex:1}),at(.86,'translateY(440%) rotateX(178deg)',{zIndex:1})]);
 animate('seal',[{offset:.2,opacity:1},{offset:.32,opacity:0}]);
 for(let o of ['envBack','pocket'])animate(o,[at(.52,'translateY(0)'),at(.86,'translateY(294%)')]);
 animate('fold',[at(.48,'translateY(25%)'),at(.73,'translateY(-15%) rotate(2deg)'),at(.89,'translateY(0%)'),at(1,'translateY(0%)')]);
 for(let [o,a] of [['lower',0],['reverse',-180]])animate(o,[at(.72,'perspective(1200px) rotateX('+(179+a)+'deg)'),at(.97,'perspective(1200px) rotateX('+a+'deg)')]);
 frames[frames.length-1].onfinish=()=>{if(!reading||currentLetter!==id)return;reader.classList.add('ready');if(id)done=true}
}
function closeMail(){
 if(!reading)return;
 if(!reader.classList.contains('ready')){frames.forEach(a=>a.finish());reader.classList.add('ready');if(currentLetter)done=true;return}
 if(currentLetter===0)mailRead=true;else if(!chapter)recordStage(1);
 reading=false;reader.hidden=true;frames.splice(0).forEach(a=>a.cancel());(currentLetter?chestLetter:mail).visible=true;rig.style.scale='';begin()
}
$('putAway').onclick=closeMail;
reader.onclick=e=>{
 if(e.target.closest('button'))return;
 if(!reader.classList.contains('ready')){frames.forEach(a=>a.finish());reader.classList.add('ready');if(currentLetter)done=true;return}
 if(!rig.contains(e.target)){closeMail();return}
 reader.classList.toggle('large');rig.style.scale=reader.classList.contains('large')?'1.1':'1'
};

window.storyLoaded=true;let chapter=0,dialogue=false,saveKey='gocuk-kuru-1';
function recordStage(n){
 chapter=n;try{localStorage.setItem(saveKey,String(n))}catch{}
}
function resumeStory(){
 let n=0;try{n=Number(localStorage.getItem(saveKey))}catch{}
 if(![1,2,3].includes(n))return;
 chapter=n;mailRead=hasKey=opened=unlocked=done=hatchOpen=true;
 hatchAngle=1.8;hatch.rotation.y=-1.8;spare.visible=false;doorAngle=hinge.rotation.y=PI/2;
 slide=.136;bolt.position.x=-slide;lidAngle=1.48;lid.rotation.x=-lidAngle;
 user.set(0,0,n===1?6:17);yaw=PI;renderer.shadowMap.needsUpdate=true;
 $('reset').hidden=false
}
function dialogueShot(x,y,z,tx,ty,tz){
 release();dialogue=true;$('lines').hidden=false;
 cam.position.set(x,y,z);cam.lookAt(tx,ty,tz);sky.position.copy(cam.position);torch.intensity=0;
 renderer.render(scene,cam)
}
function say(who,line,options){
 $('who').textContent=who;$('words').textContent=line;
 const row=$('answers');row.replaceChildren();
 for(let [label,fn] of options){
 let b=document.createElement('button');b.textContent=label;b.onclick=fn;row.append(b)
 }
}
function endTalk(){
 dialogue=false;$('lines').hidden=true;begin()
}
function sequence(lines,finish){
 let next=()=>{let [name,line]=lines.shift();say(name,line,[[lines.length?'Devam  ›':'Tamam',lines.length?next:finish]])};next()
}
function salihTalk(){
 let heard=chapter>=2;
 dialogueShot(-1.76,1.53,21.86,-3.45,1.05,20);
 const finish=()=>{if(chapter<2)recordStage(2);endTalk();yaw=PI;pitch=0};
 function ask(){
 say('Salih','Şu iki kemeri görüyor musun? Çocukken koyunları orada sulardık.',[
 ['O sabah ne gördün?',()=>{heard=true;sequence([
 ['Salih','Sürü birden dağıldı. Bir kamyon, derenin içinde farlarını yakmış, öylece duruyor.'],
 ['Alperen','Şoförü gördün mü?'],
 ['Salih','Yola eğilmişti. Ben aşağı inene kadar çoktan gitmişti. Bir de o ses kesilmişti.'],
 ['Alperen','Ne sesi?'],
 ['Salih','Taşa taş vurur gibi. İki kısa, bir uzun. İçeriden geliyordu.']
 ],ask)}],
 ['Dedem ne buldu?',()=>sequence([
 ['Salih','Arama bitince kemerlerden birini ördüler. Deden günlerce gelip o duvarın dibinde oturdu.'],
 ['Salih','Bir sabah elinde kırmızı boyayla geldi. “Bir daha burayı kazarlarsa nereden başlayacaklarını bilsinler,” dedi.']
 ],ask)],
 ...(heard?[[ 'Kemerlere bakacağım.',finish]]:[])])
 }
 if(chapter>=2)return ask();
 sequence([['Alperen','Salih amca? Ben Alperen. Tamer Öztürk’ün torunu.'],['Salih','Biliyorum oğlum. Daha yokuşun başında tanıdım seni. Deden gibi yürüyorsun.'],['Alperen','Yücel’in kaybolduğu sabahı sormaya geldim. Dedem beni buraya niye gönderdi?']],ask)
}
function takeFrame(){
 if(!lit){toast('Kemer gölgede kalıyor. Feneri aç.');return}
 let target=V(2.8,1.29,30.78).project(cam);
 if(target.z>1||target.z< -1||abs(target.x)>.26||abs(target.y)>.32){toast('Kırmızı işareti kadrajın ortasına getir.');return}
 renderer.render(scene,cam);
 const c=$('evidence');c.width=canvas.width;c.height=canvas.height;c.getContext('2d').drawImage(canvas,0,0);
 release();dialogue=true;$('lines').hidden=c.hidden=false;
 c.animate([{filter:'brightness(6)'},{filter:'brightness(1)'}],{duration:460});
 say('Alperen  ·  Kare 01','İki kısa, bir uzun… Yücel’le saklambaç oynarken birbirimize böyle haber verirdik.',[['Çınar’ı ara',()=>{
 c.hidden=true;sequence([
 ['Çınar Atmaca  ·  Telefon','Alo? Alperen, iyi misin?'],
 ['Alperen','Çınar, o sabah burada bir kamyon durmuş. Derenin eski yolunu bulabilir misin?'],
 ['Çınar Atmaca  ·  Telefon','Dur, babamın haritasını açıyorum… Köprü yapılmadan önce mi?'],
 ['Alperen','Evet. Seksen dokuz yazı.'],
 ['Çınar Atmaca  ·  Telefon','Burada bir kantar varmış. Köyden çıkan her kamyon oradan geçiyorsa…'],
 ['Alperen','…plakaları bir yere yazmışlardır. Sabah kantarda buluşalım.']
 ],()=>{recordStage(3);endTalk();toast('Kuru Dere tamamlandı  ·  Sıradaki durak, eski kantar.')})
 }],['Yeniden çek',()=>{c.hidden=true;endTalk()}]])
}
function valleyScan(item){
 item(-3.45,20,3.25,'Salih’le konuş',salihTalk);
 if(chapter===2){
 item(-2.8,30.43,3.65,'Kemeri incele',()=>toast('Su yalakları hâlâ burada. Bu kemerin arkası açık.'));
 item(2.8,30.65,4.2,'Fotoğraf çek',takeFrame)
 }
}

function scan(){
 let items=[],indoor=user.z<-3&&user.z>-9&&user.x>-2.5&&user.x<6.5;
 function item(x,z,r,label,action){let d=Math.hypot(user.x-x,user.z-z);if(d<r)items.push({d,label,action})}
 if(done)valleyScan(item);
 if(!indoor){
 if(user.z>4.35)item(2.5,4.52,1.9,mailRead?'Mektubu tekrar oku':'Zarfı aç',()=>openMail(0));
 if(mailRead&&!hasKey&&user.z<-.53){
  if(!hatchOpen)item(-4.8,-.38,1.48,'Gizli bölmeyi aç',()=>{hatchOpen=true});
  else if(hatchAngle>1.38)item(-4.8,-.38,1.48,'Anahtarı al',()=>{hasKey=true;spare.visible=false;renderer.shadowMap.needsUpdate=true;toast('Yedek anahtar alındı.')});
 }
 if(!opened)item(2,-2.8,1.95,hasKey?'Kapıyı aç':'Kapıyı dene',()=>{if(hasKey)opened=true;else toast(mailRead?'Annem anahtarın yerini mektuba yazmıştı.':'Kilitli. Annem posta kutusuna bir şey bırakacaktı.')})
 }else{
 item(-.36,-7.78,1.65,'Fotoğrafı incele',photoView);
 if(!unlocked||lidAngle>1.2)item(2,-7.52,1.95,!unlocked?'Sandığa yaklaş':done?'Mektubu tekrar oku':'Zarfı al',!unlocked?inspect:()=>openMail(1));
 }
 near=items.sort((a,b)=>a.d-b.d)[0];$('use').hidden=!near;if(near)$('use').textContent=(mobile?'':'E  ·  ')+near.label;
 document.querySelector('#task small').textContent=done?'KURU DERE':'İLK İZ';let g=done?(chapter===3?'Bölüm sonu · Sıradaki durak, eski kantar.':chapter===2?'Örülü kemerdeki izi fotoğrafla.':indoor?'Avlu kapısından yola çık.':'Tabelaları izle, Salih’i bul.'):unlocked?'Sandıkta bir zarf var.':opened?'Tamer’in araştırmasını çöz.':hasKey?'Dedenin evine gir.':mailRead?'Annenin tarif ettiği yeri bul.':'Dedenin evine gir.';
 if($('goal').textContent!==g)$('goal').textContent=g
}
function interact(){if(playing){scan();near?.action();if(playing)scan()}}
$('use').onclick=interact;
function jump(){if(playing&&user.y<=0)fall=4.25}
function flash(){lit=!lit;$('flash').classList.toggle('active',lit)}
$('jump').onpointerdown=jump;$('flash').onclick=flash;
onkeydown=e=>{if(e.repeat)return;if(dialogue){if(e.code==='Escape'){$('evidence').hidden=true;endTalk()}else if(e.code==='KeyE')$('answers').firstChild.click();return}if(reading){if(['Escape','KeyE','Enter'].includes(e.code))closeMail();return}if(!playing){if(['Escape','KeyE'].includes(e.code))leave();return}keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyF')flash();if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='Escape')pause()};
onkeyup=e=>keys[e.code]=false;onblur=pause;document.onpointerlockchange=()=>{if(!document.pointerLockElement&&playing)pause()};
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
function openAt(x,z){
 if(doorAngle<1.4&&abs(z+3)<.36&&abs(x-2)<.96)return false;
 if(doorAngle>=1.4&&abs(x-1.21)<.35&&z<-2.75&&z>-4.85)return false;
 return ((abs(x)<21&&abs(z)<21)||(abs(x)<6.75&&z>=20&&z<30.2))&&!blocks.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])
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
 if(dialogue||inspecting){then=now;requestAnimationFrame(render);return}
 if(started&&!playing&&!renderer.shadowMap.needsUpdate){then=now;requestAnimationFrame(render);return}
 let dt=min(.09,(now-then)*.001);then=now;if(playing||!started)time+=dt;
 if(playing){
 if(hatchOpen&&hatchAngle<1.8){hatchAngle=min(1.8,hatchAngle+dt*2.75);hatch.rotation.y=-hatchAngle;if(hatchAngle===1.8)renderer.shadowMap.needsUpdate=true}
 if(opened&&doorAngle<PI/2){doorAngle=min(PI/2,doorAngle+dt*2.16);hinge.rotation.y=doorAngle;if(doorAngle===PI/2)renderer.shadowMap.needsUpdate=true}
 if(unlocked&&lidAngle<1.48){lidAngle=min(1.48,lidAngle+dt*2.25);lid.rotation.x=-lidAngle;if(lidAngle===1.48)renderer.shadowMap.needsUpdate=true}
 for(let i=0;i<3;i++)move(dt/3);scan()
 }
 if(started){cam.position.set(user.x,1.61+user.y+height(user.x,user.z)+sin(step)*.032*walk,user.z);cam.rotation.set(pitch,yaw,.006*cos(step*.5)*walk,'YXZ')}
 else{cam.position.set(-4.1+.26*sin(time*.16),1.67,13.1);cam.lookAt(-1.95,2.48,0)}
 flock.forEach((h,i)=>h.rotation.x=.62+.58*sin(time*1.7+i));shepherd.scale.y=1+.003*sin(time*2);breeze.value=time;sky.position.copy(cam.position);swing.rotation.x=.105*sin(time*1.8);dust.rotation.y=time*.023;dust.position.y=sin(time*.45);
 torch.position.copy(cam.position);torch.target.position.copy(cam.position).add(cam.getWorldDirection(V()));torch.intensity=lit?52:0;
 renderer.render(scene,cam);requestAnimationFrame(render)
}
Promise.all(loads).then(()=>{printPhoto();resumeStory();render(performance.now());$('start').innerHTML=(chapter?'Devam et':'Oyuna başla')+' <b>→</b>';$('start').disabled=false;});
