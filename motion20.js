'use strict';
// Coordinates are in the original portrait atlases, in pixels.
const Motion20=(()=>{
 const face={Tamer_1989:[887,887,442,610,350,115,91],
 Alperen_1989:[1774,887,452,574,382,98,71],
 Alperen_2006:[1774,887,1332,586,370,98,78],
 Yucel_1989:[887,887,465,648,446,98,69],
 Cinar_2006:[887,887,448,627,391,98,78],
 Ahsen_1989:[1254,1254,654,730,489,116,100],
 Ahsen_2006:[1254,1254,658,775,509,130,106]};
 const who={Tamer:'Tamer',Yucel:'Yücel',Cinar:'Çınar',Alperen:'Alperen',Ahsen:'Ahsen'};
 let phrase='',speaker='',onset=0,beats=[],mood=0,last=-1,voice=0,round=0,stress=0;
 function speech(t){
  if(last===t)return;last=t;
  const film=!$('cinema').hidden,talk=!$('lines').hidden;
  const name=film?$('speaker').textContent:talk?$('who').textContent:'';
  const line=film?$('subtitleLine').textContent:talk?$('words').textContent:'';
  if(name!==speaker||line!==phrase){
   phrase=line;speaker=name;onset=t;beats=[];let clock=0;
   mood=/kork|düş|dikkat|kaç|dur|kaybol|ses|yardım|yıkıl/i.test(line)?-1:/gül|aferin|hadi|gol|oyna|güzel/i.test(line)?1:0;
   for(let c of line.toLocaleLowerCase('tr-TR')){
    const vowel='aeıioöuü'.includes(c),gap=/[.,!?…:]/.test(c);
    const duration=gap?.24:c===' '?.057:vowel?.113:.062;
    beats.push([clock,duration,/[ae]/.test(c)?.95:/[oö]/.test(c)?.79:vowel?.54:/[bmp\s.!?,…]/.test(c)?0:.22,/[oöuü]/.test(c)?1:0]);
    clock+=duration
   }
  }
  voice=round=stress=0;
  let age=t-onset;
  for(const [s,d,v,r] of beats){
   if(s>age+.11)break;
   let weight=max(0,1-abs(age-s-d*.5)/(d*.53+.048));
   voice=max(voice,v*weight);round=max(round,r*weight);
   if(v>.5)stress=max(stress,max(0,1-abs(age-s-.04)/.23))
  }
 }
 function setup(a,id){
  a.actor=who[id.split('_')[0]];a.offset=Object.keys(face).indexOf(id)*1.74+.21;
  const [w,h,x,y,eye,dx,l]=face[id],f=a.expression=new T.Vector4();
  a.obj.traverse(o=>{
   if(!o.isSkinnedMesh||o.material.name!=='Face')return;
   o.material=o.material.clone();
   o.material.customProgramCacheKey=()=> 'expression20';
   o.material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{atlas20:{value:new T.Vector4(w,h,x,y)},eyes20:{value:V(eye,dx,l)},act20:{value:f}});
    shader.fragmentShader='uniform vec4 atlas20,act20;uniform vec3 eyes20;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 uv20=vMapUv*atlas20.xy;
    vec2 lip=(uv20-atlas20.zw)/eyes20.z;
    vec2 eye=vec2(abs(uv20.x-atlas20.z)-eyes20.y,uv20.y-eyes20.x)/eyes20.z;
    float region=1.-smoothstep(.44,1.04,abs(eye.x));
    float shut=act20.z*region*(1.-smoothstep(.06,.4,abs(eye.y)));
    uv20.y+=eyes20.z*(shut*(eye.y<.035?-.31:.27)+act20.w*.09*region*exp(-9.*pow(abs(eye.y+.68),2.)));
    float corner=act20.w*.09*lip.x*lip.x;
    float oval=1.-smoothstep(.0,1.,abs(lip.x)*(1.+.31*act20.y));
    float aperture=act20.x*.186*oval;
    float ly=lip.y+corner-.03*lip.x*lip.x;
    float faceMask=1.-smoothstep(.8,1.36,length(lip));
    uv20.x+=eyes20.z*act20.y*.16*lip.x*faceMask;
    uv20.y+=eyes20.z*faceMask*(corner+aperture*(ly<.0?.42:-1.52));
    vec4 col20=texture2D(map,uv20/atlas20.xy);
    float gap=1.-smoothstep(aperture-.013,aperture+.012,abs(ly-.52*aperture));
    vec3 inside20=mix(vec3(.036,.006,.005),vec3(.19,.042,.032),smoothstep(.05,.24,ly));
    inside20=mix(inside20,vec3(.49,.39,.31),(.85-.65*act20.y)*(1.-smoothstep(-.003,.033,ly))*smoothstep(.06,.15,aperture));
    col20.rgb=mix(col20.rgb,inside20,gap*smoothstep(.004,.028,aperture));
    diffuseColor*=col20;`);
   }
  })
 }
 function express(a,t){
  speech(t);
  const active=speaker.startsWith(a.actor)||a.actor==='Çınar'&&speaker.startsWith('Yücel')&&a.kind==='walk',v=active?voice:0,s=active?stress:0,off=a.offset;
  const blink=max(0,1-abs(((t+off)%3.94)-2.77)/.104);
  a.expression.set(v,active?round:0,blink,active?mood*.62+s*.32:.09*sin(t+off));
  const head=a.b.Head.rotation;
  head.x+=.021*sin(2.1*t+off)+s*.057*sin((t-onset)*6.6);
  head.y+=.035*sin(t*1.54+off)+(active?.061*sin(t*3.3):0);
  head.z+=.019*cos(t*1.37+off)+(active?.036*sin(t*2.6):0)
 }
 function walk(a,t,reach){
  const {p,b,obj}=a,now=p.position,prev=a.previous||(a.previous=now.clone());
  let diff=now.clone().sub(prev);diff.y=0;prev.copy(now);
  const d=diff.length(),dt=t-(a.tick??t);a.tick=t;
  b.Hips.rotation.set(0,0,0);b.Chest.rotation.set(0,0,0);obj.position.x=0;
  if(p.userData.contact||!p.visible||dt<=0||dt>.34||d>.89||phase===6&&game14?.stage!=='fetch'&&game14?.stage!=='return'&&game14?.stage!=='carry'){a.stride=null;return}
  let st=a.stride;
  if(!st&&d<.0002)return;
  const h=1.7*p.scale.x,dir=diff.lengthSq()>.000001?diff.normalize():V(0,0,1).applyQuaternion(p.quaternion);
  if(!st)st=a.stride={s:0,weight:0,speed:0,feet:[]};
  st.speed+=(d/dt-st.speed)*(1-Math.exp(-dt*14));
  st.weight=clamp(st.weight+(d>.0001?dt*7:-dt*6),0,1);
  if(!st.weight){a.stride=null;return}
  let w=st.weight,length=h*clamp(.216+st.speed*.108,.22,.49);
  st.s+=d/(2*length);
  const angle=st.s*PI*2,swing=sin(angle),run=clamp((st.speed-1)/2,0,1);
  obj.position.y=w*(-.047+.019*cos(2*angle))+(1-w)*obj.position.y;
  obj.position.x=.022*w*swing;
  b.Hips.rotation.y=.087*w*cos(angle);b.Hips.rotation.z=.029*w*swing;
  b.Chest.rotation.y=-.162*w*cos(angle);b.Chest.rotation.z=-.045*w*swing;
  b.Spine.rotation.x=(.055+.17*run)*w;b.Head.rotation.x-=.044*w;
  for(let i=0;i<2;i++){
   const side=i?'Left':'Right',sign=i?1:-1,u=(st.s+.5*i)%1;
   const resting=V(sign*.062*h,.056*h,0).applyQuaternion(p.quaternion).add(now);
   const stride=st.feet[i]||(st.feet[i]={from:resting.clone(),last:resting.clone(),u});
   if(u>=.5&&stride.u<.5||u<stride.u)stride.from.copy(stride.last);
   stride.u=u;
   let goal=stride.from.clone(),lift=0;
   if(u>=.5){
    const f=(u-.5)*2;
    lift=sin(f*PI);
    goal.lerp(resting.clone().addScaledVector(dir,length*(.5+(1-f)*.87)),f*f*(3-2*f));
    goal.y=resting.y+h*(.066+run*.027)*lift
   }
   stride.last.copy(goal);goal.lerp(resting,1-w);
   const ankle=p.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),lift*.41*cos((u-.5)*PI*2)));
   reach(b[side+'UpperLeg'],b[side+'LowerLeg'],b[side+'Foot'],goal,resting.clone().addScaledVector(dir,h).add(V(0,h*.24,0)),ankle);
   b[side+'UpperArm'].rotation.x=-w*sign*(.27+.32*run)*cos(angle);
   b[side+'LowerArm'].rotation.x=-.24-w*(.23+.63*run+.11*sign*swing)
  }
 }
 return {setup,express,walk,speech,get salih(){return speaker==='Salih'?voice:0},get jaw(){return speaker==='Tamer'?voice:0}}
})();
