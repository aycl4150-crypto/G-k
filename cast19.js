// GÖÇÜK • Local model transport works under file:// as well as HTTP.
const GocukCast=(()=>{
 const pending=new Map(), cache=new Map(), kids=[], grown=[],memory=new T.Group(),mother=new T.Group();
 mother.visible=false;mother.position.set(2,0,-2.83);scene.add(mother);
 memory.visible=false;scene.add(memory);
 function accept(key,str){
  const {ok,no}=pending.get(key);
  try{
   const bytes=Uint8Array.from(atob(str),c=>c.charCodeAt(0));
   new CastLoader.GLTFLoader().parse(bytes.buffer,'',g=>{
    g.scene.traverse(o=>{if(o.isSkinnedMesh){
     o.frustumCulled=false;o.receiveShadow=true;o.castShadow=false;
     o.material.roughness=.9;if(o.material.map)o.material.map.anisotropy=2
    }});
    ok(g)
   },no)
  }catch(err){no(err)}
 }
 function load(id){
  let key=id+(mobile?'_Mobil':'');
  if(!cache.has(key))cache.set(key,new Promise((ok,no)=>{
   pending.set(key,{ok,no});
   const script=document.createElement('script');script.src='oyuncular/'+key+'.js?v=0240';
   script.onload=()=>script.remove();script.onerror=()=>no(Error(key));document.head.appendChild(script)
  }).finally(()=>pending.delete(key)));
  return cache.get(key)
 }
 const shadowMat=painted(c=>{let g=c.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#20161492');g.addColorStop(1,'#20161400');c.fillStyle=g;c.fillRect(0,0,64,64)},64,64);
 shadowMat.transparent=true;shadowMat.depthWrite=false;
 async function attach(p,id,kind,height){
  const data=await load(id),obj=CastLoader.clone(data.scene),bones={};
  obj.name=id;obj.traverse(o=>{if(o.isBone)bones[o.name]=o});
  const b=bones,anim=new T.AnimationMixer(obj),idle=anim.clipAction(data.animations.find(a=>a.name==='Idle'));
  const a={p,obj,b,anim,kind,height};
  Motion20.setup(a,id);if(kind==='kid'){
   obj.traverse(o=>{if(o.isSkinnedMesh)o.castShadow=true});p.userData.body.visible=false;p.userData.cast=true;kids.push(a)
  }else{
   for(const child of p.children)child.visible=false;
   idle.play();grown.push(a);
   if(kind==='driver'||kind==='seat'){
    obj.rotation.y=PI;obj.scale.setScalar(.915);obj.position.set(0,1.367-.915*height,.036)
   }
  }
  p.add(obj);
  if(kind!=='driver'&&kind!=='seat'){
   const shade=new T.Mesh(new T.PlaneGeometry(.84,.55),shadowMat);
   shade.rotation.x=-PI/2;shade.position.y=.017;p.add(shade);a.shade=shade
  }
  return a
 }
 const local=(parent,point)=>parent.worldToLocal(point.clone());
 function direct(parent,child,target){
  const goal=local(parent.parent,target).sub(parent.position);
  parent.quaternion.setFromUnitVectors(child.position.clone().normalize(),goal.normalize())
 }
 // Solve a two-link chain in world space with a knee/elbow pole.
 function reach(upper,lower,end,goal,pole,foot){
  const start=upper.getWorldPosition(V()),axis=goal.clone().sub(start),d=max(.001,axis.length());axis.normalize();
  const scale=upper.getWorldScale(V()).x,l1=lower.position.length()*scale,l2=end.position.length()*scale;
  const length=clamp(d,abs(l1-l2)+.001,l1+l2-.0001),along=(length*length+l1*l1-l2*l2)/(2*length);
  const normal=pole.clone().sub(start);normal.addScaledVector(axis,-normal.dot(axis)).normalize();
  const mid=start.clone().addScaledVector(axis,along).addScaledVector(normal,Math.sqrt(max(0,l1*l1-along*along)));
  direct(upper,lower,mid);direct(lower,end,goal);
  if(foot)end.quaternion.copy(lower.getWorldQuaternion(new T.Quaternion()).invert()).multiply(foot)
 }
 function child(a){
  const {p,obj,b,height}=a,{body,head,legs,arms,contact}=p.userData;
  if(!p.visible)return;
  a.shade.visible=!contact&&p.position.y<.045&&abs(p.rotation.z)<.28;
  a.shade.position.y=(.014-p.position.y)/p.scale.y;
  obj.scale.setScalar(1.7/height);obj.position.y=body.position.y;if(contact)obj.position.y=0;
  b.Spine.rotation.copy(body.rotation);b.Head.rotation.copy(head.rotation);
  for(let j=0;j<2;j++){
   let s=j?'Left':'Right',sign=j?1:-1,arm=b[s+'UpperArm'],fore=b[s+'LowerArm'],hand=b[s+'Hand'],thigh=b[s+'UpperLeg'],shin=b[s+'LowerLeg'],foot=b[s+'Foot'];
   if(contact){
    const parts=contact[j],world=i=>parts[i].getWorldPosition(V());
    const q=p.parent.getWorldQuaternion(new T.Quaternion());
    reach(thigh,shin,foot,world(3).add(V(0,.017,-.022).applyQuaternion(q)),world(2),q);
    reach(arm,fore,hand,world(6).add(V(0,.035,-.05).applyQuaternion(q)),world(5));
    hand.rotation.x=-.19
   }else{
    arm.rotation.copy(arms[j].rotation);arm.rotation.z-=sign*.09;
    fore.rotation.set(-.105-abs(arm.rotation.x)*.16,0,0);hand.rotation.set(0,0,0);
    thigh.rotation.copy(legs[j].rotation);let bend=max(0,thigh.rotation.x)*.89+max(0,-body.position.y)*4.9;
    shin.rotation.set(bend,0,0);foot.rotation.set(-bend*.58,0,0)
   }
  }
 }
 function pose(t=time){for(const a of kids){child(a);Motion20.walk(a,t,reach);if(a.p.visible)Motion20.express(a,t)}}
 function adultPose(lens){
  const t=performance.now()*.001;
  Motion20.speech(t);
  salihLip.scale.y=.004+.016*Motion20.salih;
  salihHead.rotation.set(.035*sin(t*2.5)+.076*Motion20.salih,.096*sin(t*1.72),.024*cos(t*1.74));
  for(const {p,obj,b,anim,kind} of grown){
   if(!p.visible||!p.parent.visible)continue;
   obj.visible=kind!=='seat'||lens.position.distanceTo(p.getWorldPosition(V()))>.69;
   if(!obj.visible)continue;
   anim.setTime(t+p.position.x);Motion20.express(grown.find(a=>a.obj===obj),t);
   if(kind==='memory'){b.Head.rotation.x=.13;b.Head.rotation.y=p.position.x<-3?.38:-.27}
   if(kind==='door'){b.Head.rotation.y=.19;b.RightLowerArm.rotation.x=-.59;b.RightUpperArm.rotation.x=-.19}
   if(kind==='driver'||kind==='seat'){
    if(kind==='driver')b.Head.rotation.y+=p.userData.glance||0
    for(let side of ['Left','Right']){
     const sign=side==='Left'?1:-1;
     b[side+'UpperLeg'].rotation.x=-1.49;b[side+'LowerLeg'].rotation.x=1.27;
     let arm=b[side+'UpperArm'],fore=b[side+'LowerArm'];
     if(kind==='driver'){
      reach(arm,fore,b[side+'Hand'],p.localToWorld(V(-sign*.148,1.012,-.478)),p.localToWorld(V(-sign*.25,.839,-.174)))
     }else{arm.rotation.x=-.3;fore.rotation.x=-1.05}
    }
   }
  }
 }
 function warn(err){console.error(err);$('start').textContent='Karakter yüklenemedi. Klasörü kontrol et.';throw err}
 async function summer(me,bro,mom,grand){
  await Promise.all([attach(me,'Alperen_1989','kid',1.44),attach(bro,'Yucel_1989','kid',1.236),attach(mom,'Ahsen_1989','kid',1.66),attach(grand,'Tamer_1989','kid',1.70)]).catch(warn)
 }
 async function adult(){
  const slots=family.children;
  const tasks=[attach(mother,'Ahsen_2006','door'),attach(driver,'Cinar_2006','driver',1.765),attach(passenger,'Alperen_2006','seat',1.79),attach(friend9,'Cinar_2006','walk',1.765)];
  for(const [i,id] of ['Ahsen_2006','Cinar_2006','Alperen_2006'].entries()){
   slots[i].scale.setScalar(1);tasks.push(attach(slots[i],id,'family'))
  }
  for(let i=0;i<2;i++){
   const p=new T.Group();memory.add(p);p.position.set(i?-2.51:-3.78,0,i?1.61:2.36);p.rotation.y=i?-.81:1.52;
   tasks.push(attach(p,i?'Yucel_1989':'Alperen_1989','memory'))
  }
  const ball=new T.Mesh(new T.IcosahedronGeometry(.095,2),new T.MeshStandardMaterial({color:0xe6c297,flatShading:true}));
  ball.position.set(-3.46,.095,2.19);memory.add(ball);
  await Promise.all(tasks).catch(warn)
 }
 return {reach,mother,accept,summer,adult,memory,pose,kids,grown,render(lens){adultPose(lens);renderer.render(scene,lens)}}
})();
