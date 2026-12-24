'use strict';
const T=THREE,V=T.Vector3,scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,5,-5,.1,70),canvas=$('sky'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
camera.position.z=24
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
let seed=413
const rand=()=>((seed=seed*16807%2147483647)/2147483647),tau=Math.PI*2,pi=Math.PI
for(let i=0;i<100;i++){let a=document.createElement('i');a.className='star';a.textContent=i%6?'•':'✦';a.style.cssText='left:'+rand()*98+'%;top:'+rand()*96+'%;font-size:'+(6+rand()*17)+'px;animation-delay:-'+rand()*3+'s';$('space').insertBefore(a,canvas)}
const ambient=new T.HemisphereLight(0xfff5e3,0xf5d8ff,1.68),sun=new T.DirectionalLight(0xffedd6,2.1),rim=new T.DirectionalLight(0xb9edff,1.5)
sun.position.set(-5,9,5);rim.position.set(3,2,-4);scene.add(sun,ambient,rim)
const mats=new Map(),geos=new Map(),cream=0xfff2cf,coffee=0x492831,pink=0xff8496,teal=0x258f8d,gold=0xffb02c,leaf=0x47b990,red=0xf06052,blue=0x5893d8,lav=0x9778e4
function mat(c){if(typeof c==='object')return c;if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.76}));return mats.get(c)}
function at(p,m,x=0,y=0,z=0){m.position.set(x,y,z);p.add(m);return m}
function group(p,...a){return at(p,new T.Group(),...a)}
function mesh(p,g,c,...a){return at(p,new T.Mesh(g,mat(c)),...a)}
const ballGeo=new T.SphereGeometry(1,24,16),littleGeo=new T.SphereGeometry(1,10,8)
function ball(p,c,x,y,z,a,b=a,d=a){let m=mesh(p,a>.27?ballGeo:littleGeo,c,x,y,z);m.scale.set(a,b,d);return m}
function box(p,c,x,y,z,w,h,d,r=.055){let k=[w,h,d,r].join();if(!geos.has(k)){let g=new T.BoxGeometry(w,h,d,6,6,6),pos=g.attributes.position,u=new V(),q=new V(),limit=new V(w/2,h/2,d/2);limit.addScalar(-Math.min(r,w/2,h/2,d/2));for(let i=0;i<pos.count;i++){u.fromBufferAttribute(pos,i);q.copy(u).clamp(limit.clone().negate(),limit);u.sub(q).setLength(Math.min(r,w/2,h/2,d/2)).add(q);pos.setXYZ(i,u.x,u.y,u.z)}g.computeVertexNormals();geos.set(k,g)}return mesh(p,geos.get(k),c,x,y,z)}
function cyl(p,c,x,y,z,r,h,t=r,n=20){let k='c'+[r,h,t,n];if(!geos.has(k))geos.set(k,new T.CylinderGeometry(t,r,h,n));return mesh(p,geos.get(k),c,x,y,z)}
function hoop(p,c,x,y,z,r,t){let k='h'+[r,t];if(!geos.has(k))geos.set(k,new T.TorusGeometry(r,t,8,64));return mesh(p,geos.get(k),c,x,y,z)}
const globe=group(scene,0,-.38,0),R=2.72,water=mat(0x5dc6dc),grass=mat(0x92d776),windowMat=mat(0x489bb2)
mesh(globe,new T.SphereGeometry(R,72,48),water)
function place(x,y,r=R){let g=group(globe);g.rotation.order='YXZ';g.rotation.y=x;g.rotation.x=y;g.position.set(0,1,0).applyQuaternion(g.quaternion).multiplyScalar(r);return g}
const shadeCanvas=document.createElement('canvas');shadeCanvas.width=shadeCanvas.height=64;let sh=shadeCanvas.getContext('2d'),grad=sh.createRadialGradient(32,32,1,32,32,32);grad.addColorStop(0,'#24332199');grad.addColorStop(1,'#24332100');sh.fillStyle=grad;sh.fillRect(0,0,64,64)
let plane=new T.PlaneGeometry(1,1),shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadeCanvas),transparent:true,depthWrite:false})
function shade(g,x,y,z,r){let m=mesh(g,plane,shadow,x,y,z);m.scale.set(r,r,1);m.rotation.x=-pi/2;m.raycast=()=>{}}
function island(g,r){for(let j=0;j<9;j++){let a=tau*j/9+.13;let u=group(g,Math.cos(a)*.74*r,.095,Math.sin(a)*.68*r);ball(u,leaf,0,0,0,.08*r,.066*r,.089*r);ball(u,[pink,cream,gold][j%3],.046,.067,0,.05)}ball(g,0xffdf96,0,-.13,0,r,.24,r*.92);ball(g,grass,0,-.065,0,r*.96,.25,r*.88)}
function tree(g,x,y,z,size,kind){let a=group(g,x,y,z);a.scale.setScalar(size);shade(a,.07,.028,0,.66);cyl(a,0x9d6142,0,.19,0,.064,.4);if(kind===1){cyl(a,teal,0,.49,0,.32,.57,.075);cyl(a,leaf,0,.76,0,.25,.5,.025)}else{ball(a,kind===2?pink:leaf,0,.54,0,.32,.4,.32);ball(a,kind===2?0xffb5ba:0x92d45d,-.11,.68,.06,.23);ball(a,cream,.17,.61,.23,.045)}}
let spots=[[0,.39],[-.93,1.05],[.96,1.14],[2.04,.8],[-2.4,1.18],[3,.42]],homes=[],wind=[],wheels=[]
function house(g,n,i){let c=[red,teal,leaf,lav,gold,blue][i],h=.68+(n-1)*.29
box(g,cream,0,h/2,0,1.02,h,.85,.1)
for(let j of [-1,1]){let m=box(g,c,j*.295,h+.17,0,.78,.16,1.07);m.rotation.z=-j*.55
box(g,windowMat,j*.33,.38,.437,.19,.24,.05);box(g,cream,j*.33,.38,.47,.026,.24,.02)
for(let k=0;k<n;k++)box(g,windowMat,j*.515,.36+k*.28,0,.03,.16,.42)}
box(g,coffee,0,.23,.441,.26,.48,.058);ball(g,gold,.073,.215,.483,.025)
for(let k=1;k<n;k++)box(g,windowMat,0,.56+k*.27,.43,.78,.14,.04)
box(g,0xe29c6e,.35,h+.36,-.2,.17,.44,.18);box(g,cream,.35,h+.6,-.2,.21,.09,.22)
cyl(g,gold,0,h+.69,0,.019,.53);box(g,pink,.14,h+.84,0,.28,.16,.055)
if(i===1)for(let j=-2;j<=2;j++)box(g,j%2?cream:red,j*.185,.58,.54,.18,.12,.28).rotation.x=.23
}
function build(i,n){let g=homes[i];g.clear();if(!n){tree(g,-.21,0,.04,1.05,i%3);tree(g,.18,.02,-.2,.72,1);box(g,cream,.08,.17,.44,.36,.27,.09);box(g,teal,.08,.17,.5,.2,.044,.02);box(g,teal,.08,.17,.501,.044,.2,.02);return}
g.scale.setScalar(1-.016*(n-1))
if(i===2){for(let j=0;j<n+2;j++)tree(g,.36*Math.sin(2*j),0,.34*Math.cos(2*j),.95+j*.085,j%3);return}
if(i===4){let w=group(g,0,.8,0);wheels[0]=w;for(let j of [-1,1])box(g,red,j*.17,.38,-.1,.1,.92,.12).rotation.z=j*.45;hoop(w,gold,0,0,0,.62,.055);for(let j=0;j<8;j++){let a=tau*j/8;box(w,cream,0,0,0,.035,1.21,.03).rotation.z=a;ball(w,[red,teal,pink,lav][j%4],.62*Math.cos(a),.62*Math.sin(a),.04,.137)}ball(w,gold,0,0,.06,.15);return}
if(i===5){cyl(g,cream,0,.72,0,.33,1.05);cyl(g,red,0,1.5,0,.35,.55,.05);ball(g,windowMat,0,.87,.32,.19,.19,.07);hoop(g,blue,0,.87,.365,.19,.034);for(let j of [-1,1])ball(g,red,.33*j,.29,0,.15,.39,.23);return}
house(g,n,i)}
spots.forEach(([a,b],i)=>{let base=place(a,b);island(base,.94);let h=group(base,0,.16,0);shade(base,.02,.195,0,1.35);h.userData.id=i;h.rotation.y=i===1?.38:i===2?-.38:0;homes.push(h)})
for(let [x,y,k] of [[-.72,.62,2],[.76,.59,1],[-1.47,1.5,0],[1.48,1.64,2],[2.4,1.7,0],[-.52,2.19,0],[.6,2.23,2],[3,2.44,1],[-2.1,2.16,0],[-.2,2.85,1]]){
let g=place(x,y);island(g,.63);tree(g,-.13,.12,0,.76,k);tree(g,.18,.13,.14,.58,1)}
for(let i=0;i<89;i++){let g=place(tau*rand(),.28+rand()*2.62);ball(g,i%4?0xc4f7ec:0xffedaf,0,0,0,.045+.1*rand(),.018,.045)}
let islandMain=place(0,1.54);island(islandMain,1.29);shade(islandMain,0,.201,.06,2.4);for(let i=0;i<7;i++){let q=place(.028*Math.sin(i*1.2),.71+i*.054);ball(q,cream,0,0,0,.113,.045,.049)}
const pet=group(islandMain,0,.13,0),body=group(pet),caramel=0xec9847
body.rotation.x=-1.48;body.scale.setScalar(1.09)
ball(body,caramel,0,0,0,.79,.77,.65);ball(body,cream,0,-.22,.33,.66,.53,.4)
for(let j of [-1,1]){
ball(body,caramel,.54*j,.56,0,.224,.23,.18);ball(body,0xffaea1,.54*j,.57,.1,.146,.15,.115)
ball(body,coffee,.285*j,.115,.609,.069,.088,.059);ball(body,0xffffff,.285*j-.015,.147,.657,.021)
ball(body,0xff9592,.408*j,-.025,.579,.122,.067,.038)
ball(body,0xd88242,.34*j,-.63,.31,.18,.122,.16)
ball(body,caramel,.54*j,-.31,.46,.16,.21,.16).rotation.z=j*.43
let a=mesh(body,new T.TorusGeometry(.064,.013,8,18,pi),coffee,.064*j,-.033,.744);a.rotation.z=pi;a.scale.y=.8
}
ball(body,cream,0,.006,.697,.176,.075,.042);ball(body,coffee,0,.012,.745,.065,.043,.044)
const hats=[group(body),group(body),group(body)]
for(let j of [-1,1])ball(hats[0],teal,.115*j,-.34,.722,.128,.105,.055).rotation.z=j*.25
ball(hats[0],gold,0,-.34,.775,.065)
for(let i=0;i<7;i++)ball(hats[1],i%2?pink:cream,(i-3)*.13,.76-.016*(i-3)**2,.25,.102)
cyl(hats[2],gold,0,.794,0,.253,.17,.3);for(let i=-1;i<=1;i++){cyl(hats[2],gold,i*.19,.964,0,.105,.19,.02);ball(hats[2],red,i*.19,1.06,0,.037)}
for(let j=0;j<4;j++){let g=place(j*1.65+.45,1.59+.21*Math.sin(j*9));ball(g,red,0,.05,0,.16,.075,.075);cyl(g,coffee,0,.19,0,.012,.32);let sail=new T.Shape();sail.moveTo(.01,.33);sail.lineTo(.01,.125);sail.lineTo(.145,.125);sail.closePath();let m=mesh(g,new T.ShapeGeometry(sail),cream);m.material.side=T.DoubleSide}
const clouds=[]
for(let i=0;i<7;i++){let g=group(scene);clouds.push(g);g.scale.setScalar(.55+rand()*.53);for(let j=-1;j<=1;j++)ball(g,0xfffbf6,.31*j,0,0,.38,.35-.12*Math.abs(j),.33)}
const ring=hoop(scene,0xffedaf,0,-.48,0,4.21,.027);ring.rotation.x=1.01;ring.rotation.y=.4;ring.position.y=-.83
let moon=group(scene,-3.46,2.18,-2);ball(moon,0xffba86,0,0,0,.34);hoop(moon,cream,0,0,0,.52,.05).rotation.set(1.18,.49,0)
let stars=[],shape=new T.Shape()
for(let i=0;i<10;i++){let t=pi/2+i*pi/5,r=i%2?.52:1;shape[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}shape.closePath()
const starG=new T.ExtrudeGeometry(shape,{depth:.16,bevelThickness:.08,bevelSize:.055,bevelSegments:2})
for(let i=0;i<6;i++){let a=mesh(scene,starG,0xffbd27);a.scale.setScalar(.2);stars.push(a)}
let yaw=0,pitch=0,ty=0,tp=0,zoom=1,auto=false,w=0,h=0,span=10,drag=null,previous='',jump=0,deadline=0,score=0,gameStar=stars[0]
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;span=Math.max(9.65,8.65*h/w);renderer.setSize(w,h,false);camera.left=-span*w/h/2;camera.right=-camera.left;camera.top=span/2;camera.bottom=-camera.top;camera.updateProjectionMatrix()}
window.addEventListener('resize',resize);resize()
function scale(z){zoom=Math.min(1.55,Math.max(.72,z));camera.zoom=zoom;camera.updateProjectionMatrix()}
$('plus').onclick=()=>scale(zoom+.12);$('minus').onclick=()=>scale(zoom-.12)
$('home').onclick=()=>{ty=tp=0;auto=false;scale(1)}
$('spin').onclick=()=>{auto=!auto;toast(auto?'环游开始':'环游暂停')}
function focusBuilding(i){auto=false;ty=-spots[i][0];tp=spots[i][1]-1.06}
const pals=[0xff94b6,0xf66552,0x87d7b0].map((c,i)=>{
let m=group(pet,(i-1)*.62,.76,1.04);m.rotation.x=-1.48;m.userData.care=i
ball(m,c,0,0,0,.26,i===1?.18:.236,.21)
for(let k of [-1,1]){ball(m,0x56354a,k*.083,.01,.2,.024,.037,.022);ball(m,0xffd6ba,k*.137,-.042,.17,.04,.02,.025);ball(m,c,k*.23,-.07,.05,.072)}
ball(m,i===2?0x459575:0xffce68,0,.207,0,.104,.057,.07).rotation.z=.4
return m})
world=()=>{let a=s.build.join();if(a!==previous){s.build.forEach((n,i)=>build(i,n));previous=a}
hats.forEach((x,i)=>x.visible=i===s.hat);water.color.setHex([0x52c5df,0xf9a8a2,0x8e9edc][s.theme]);grass.color.setHex([0x9dd964,0xffdc8b,0x91e0c4][s.theme])
windowMat.color.setHex(s.night?0xffbe57:0x4f9fb8);windowMat.emissive.setHex(s.night?0xf28730:0);ambient.intensity=s.night?1.29:1.68;sun.intensity=s.night?.86:2.1;sun.color.setHex(s.night?0xc3c9ff:0xffedd6);rim.intensity=s.night?2.5:1.5}
canvas.onwheel=e=>{e.preventDefault();scale(zoom-e.deltaY*.001)}
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,ty,tp];canvas.setPointerCapture(e.pointerId);auto=false}
canvas.onpointermove=e=>{if(!drag||locked)return;ty=drag[2]+(e.clientX-drag[0])*.009;tp=Math.max(-1.45,Math.min(1.45,drag[3]+(e.clientY-drag[1])*.008))}
canvas.onpointercancel=()=>drag=null
const ray=new T.Raycaster()
canvas.onpointerup=e=>{if(!drag)return;let d=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null;if(d>7)return;let rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)/w,y=(e.clientY-rect.top)/h
let hit=stars.find(m=>{let u=m.position.clone().project(camera);return m.visible&&Math.hypot((u.x+1-2*x)*w/2,(1-u.y-2*y)*h/2)<Math.max(21,m.scale.x*h*zoom/span*1.25)})
if(locked){if(hit&&performance.now()<deadline){score++;moveStar();if(score>=12)endPlay()}return}
if(hit){if(s.stars>=3){say('糯米：去星际页挑战 12 秒捕星吧！');return}s.stars++;update(5);hit.visible=false;render();toast('发现星币 +5 · '+s.stars+'/3');return}
ray.setFromCamera({x:x*2-1,y:1-y*2},camera);let m=ray.intersectObject(globe,true)[0]?.object
while(m){if(m.userData.care!==undefined){[inbox,kitchen,trail][m.userData.care]();return}if(m===pet){jump=performance.now();say(['糯米：我有两个腮帮，能装双倍奖金。','糯米：今天的 KPI 是开心！','糯米：你也是这家公司的宝贝员工。'][Math.floor(rand()*3)]);return}if(m.userData.id!==undefined){let i=m.userData.id;goPage(2);say(buildings[i][1]+' · '+buildings[i][2]);return}m=m.parent}}
function moveStar(){gameStar.position.set((rand()-.5)*span*w/h*.66,(rand()-.5)*span*.43,6)}
play=()=>{if(s.played||locked)return;locked=true;s.played=true;score=0;deadline=performance.now()+12000;auto=false;scale(1);$('space').scrollIntoView();$('space').classList.add('play');stars.forEach(a=>a.visible=a===gameStar);gameStar.scale.setScalar(.34);moveStar();render();say('点金星！每颗可赚 4 币。')}
function endPlay(){locked=false;s.best=Math.max(s.best,score);update(score*4);stars.forEach(a=>a.visible=true);gameStar.scale.setScalar(.2);$('space').classList.remove('play');render();say('捕获 '+score+' 颗星星，到账 '+score*4+' 币！')}
let last=0
function frame(ms){requestAnimationFrame(frame);if(ms-last<32)return;let dt=Math.min(60,ms-last);last=ms;let t=ms*.001;pals.forEach((m,i)=>{m.position.y=.84+.045*Math.sin(t*3+i);let g=care();m.scale.setScalar(1+.12*[+g.mail,Math.min(3,g.food.length),Math.min(3,g.roads.reduce((a,b)=>a+b,0))][i])});if(auto)ty+=dt*.0004;yaw+=(ty-yaw)*.14;pitch+=(tp-pitch)*.14;globe.rotation.set(pitch,yaw,0,'XYZ');globe.position.y=-.37+.052*Math.sin(t*1.4)
body.scale.y=1.09+Math.sin(t*3)*.024;body.rotation.z=.045*Math.sin(t*2);body.position.y=.035*Math.sin(t*2);body.position.z=ms-jump<600&&jump?.24*Math.sin((ms-jump)*pi/600):0
clouds.forEach((g,i)=>{let a=t*.056+tau*i/7;g.position.set(Math.sin(a)*3.91,Math.cos(a)*2.83-.4,-1.75+Math.sin(a)*.4)})
if(wheels[0])wheels[0].rotation.z=t*.38
if(locked){$('tag').textContent='★ '+score+' / 12　·　'+Math.ceil((deadline-ms)/1000)+' 秒';if(ms>=deadline)endPlay()}
if(!locked)stars.forEach((m,i)=>{let a=.16+i*tau/6+t*.075;m.position.set(3.49*Math.cos(a),3.27*Math.sin(a)-.37,4.8);m.rotation.z=Math.sin(i+t)*.24})
renderer.render(scene,camera)}
photo=()=>{let a=document.createElement('canvas');a.width=1200;a.height=1400;let c=a.getContext('2d'),g=c.createLinearGradient(0,0,0,1400);g.addColorStop(0,s.night?'#24214e':'#8588da');g.addColorStop(1,'#decaf8');c.fillStyle=g;c.fillRect(0,0,1200,1400);let r=Math.min(canvas.width,canvas.height);c.drawImage(canvas,(canvas.width-r)/2,(canvas.height-r)/2,r,r,0,53,1200,1200);c.textAlign='center';c.fillStyle='white';c.font='bold 53px Microsoft YaHei';c.fillText(s.name,600,94,1080);c.fillStyle='#3e3563';c.font='bold 40px Microsoft YaHei';c.fillText('第 '+s.day+' 天   ✦   '+themes[s.theme]+'   /   Lv.'+level()+'   /   '+s.coins+' 星币',600,1280);c.font='25px sans-serif';c.fillText('TINY PLANET    •    人生有限责任公司',600,1350);let link=document.createElement('a');link.href=a.toDataURL();link.download='一颗小公司.png';link.click()}
render();mood();frame(50)


