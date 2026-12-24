'use strict';
const $=id=>document.getElementById(id), key='tinyLifeInc.v1', clamp=x=>Math.max(0,Math.min(100,x)),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const fresh=()=>({name:'糯米人生有限公司',day:1,coins:85,power:76,joy:82,skill:12,build:[1,0,0,0,0,0],night:false,theme:0,done:[],quests:[],played:false,stars:0,best:0,orders:0,earned:0,spent:0,history:[],stamps:[],hat:0})
let s=fresh(),page=4,toastTimer,tipTimer,locked=false
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}
let mine=s;const code=location.hash.match(/^#tour=([0-2])([0-2])([1-3][0-3]{5})([01])$/);if(code){s=fresh();s.theme=+code[1];s.hat=+code[2];s.build=[...code[3]].map(Number);s.night=!!+code[4];s.name='来访星球'}
let world=()=>{},photo=()=>{},play=()=>{}
const buildings=[['🏡','总部小屋','每级让订单多赚 4 币',65],['☕','云朵咖啡馆','每天恢复 8 点心情 / 级',45],['🌳','午睡森林','每天多回 8 点体力 / 级',40],['🔬','星光研究所','学习额外获得 3 点研发 / 级',55],['🎡','棉花糖乐园','每天收入 12 币 / 级',80],['🚀','火箭港','订单收益提高 20% / 级',105]]
const jobs=[['📝','专心学一小节',-12,2,9,20],['🏃','出门走十分钟',14,8,0,12],['🍵','喝水，远眺一分钟',9,10,0,8],['🛏️','认真休息一会儿',22,5,0,6]]
const orders=[['🥐','烘焙星星面包',0,12,4,21],['🎨','设计节日橱窗',20,20,8,42],['🛰️','发射迷你卫星',45,32,12,80]]
const badges=[['第一桶金',()=>s.orders>0],['劳逸结合',()=>s.stamps.includes('balance')],['星星猎手',()=>s.best>=5],['造星计划',()=>s.build.every(x=>x)],['一周社长',()=>s.day>=8],['全员幸福',()=>s.joy===100||s.stamps.includes("happy")],['星际旗舰',()=>s.build.every(x=>x===3)]]
const tasks=()=>[...jobs,...s.quests],level=()=>s.build.reduce((a,b)=>a+b,0),themes=['薄荷海','蜜桃岛','蓝莓湾']
function save(){if(code)return;try{localStorage.setItem(key,JSON.stringify(s))}catch{$('save').textContent='未能存档，请允许本地存储'}}
function toast(t){$('toast').hidden=false;$('toast').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2500)}
function say(t){$('speech').textContent=t;clearTimeout(tipTimer);tipTimer=setTimeout(mood,5500)}
function mood(){$('speech').textContent=s.power<20?'糯米：老板，我的电量比手机还低了。':s.joy<40?'糯米：今天想要一场带薪野餐。':s.night?'糯米：星星也该下班啦。':'糯米：老板，今天也给自己发点工资吧！'}
function update(m=0,p=0,j=0,k=0){s.coins+=m;s.earned+=Math.max(0,m);s.spent+=Math.max(0,-m);s.power=clamp(s.power+p);s.joy=clamp(s.joy+j);s.skill=clamp(s.skill+k)}
function modal(t,html){$('pt').textContent=t;$('body').innerHTML=html;if(!$('pop').open)$('pop').showModal();$('pop').scrollTop=0}
const closePop=()=>$('pop').close()
$('close').onclick=closePop
const btn=(t,fn,cls='purple full',off=false)=>'<button class="'+cls+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+t+'</button>'
const card=(i,n,d,b)=>'<section><span class="ico">'+i+'</span><div><b>'+n+'</b><small>'+d+'</small></div>'+b+'</section>'
function goPage(n){page=n;render()}
function render(){if(s.joy===100&&!s.stamps.includes("happy"))s.stamps.push("happy");
save();$('name').textContent=s.name;$('date').textContent='营业第 '+s.day+' 天  /  星球 Lv.'+level();$('cash').textContent='🪙 '+s.coins
$('space').classList.toggle('dark',s.night);$('night').textContent=s.night?'☀ 白昼':'☾ 夜景'
$('stats').innerHTML=[['⚡ 体力',s.power,'#ffedcd','#eea54b'],['♥ 心情',s.joy,'#ffe0e4','#e7788f'],['✦ 研发',s.skill,'#e1dcff','#8e79db']].map(([a,n,c,f])=>'<div class="stat" style="background:'+c+'">'+a+'<b>'+n+'</b><div class="track"><div style="width:'+n+'%;background:'+f+'"></div></div></div>').join('')
$('day').innerHTML='<div class="row"><div><b>今日净收入　'+(s.earned-s.spent>=0?'+':'')+(s.earned-s.spent)+'</b><br><small>已做 '+s.done.length+' 件小事 · 交付 '+s.orders+' 单</small></div>'+btn('下班结算','settle()','yellow',locked)+'</div>'
$('nav').innerHTML=['日常','订单','建设','星际','照顾我'].map((v,i)=>btn(v,'goPage('+i+')',i===page?'on':'')).join('')
let h=''
if(page===0){h='<h2>今天，做点什么？</h2><small>现实中完成后打卡，每件事每个营业日限一次。</small>'+tasks().map(([i,n,p,j,k,m],a)=>card(i,esc(n),'体力 '+(p>0?'+':'')+p+' · 心情 +'+j+(k?' · 研发 +'+(k+s.build[3]*3):'')+' · '+m+' 币',btn(s.done.includes(a)?'已完成':'打卡','finish('+a+')','',s.done.includes(a)||s.power+p<0||locked))).join('')+btn('＋ 添加自己的小事','custom()','dashed full',s.quests.length>=5||locked)+btn('✦ 测测你的本命星球','quiz()','full',locked)}
if(page===1)h='<h2>星际订单局</h2><small>接单即交付，消耗体力和心情。研发等级永久保留。</small>'+orders.map(([i,n,k,p,j,m],a)=>card(i,n,'体力 −'+p+' · 心情 −'+j+' · 赚 '+profit(m)+' 币',btn(k>s.skill?'研发 '+k:s.power<p||s.joy<j?'需休息':'接单','deal('+a+')','',locked||s.skill<k||s.power<p||s.joy<j))).join('')+btn('花 15 币请糯米喝茶 · 体力 +12 心情 +15','tea()','full',s.coins<15||locked||s.power+s.joy===200)
if(page===2)h='<h2>星球施工队</h2><small>每次建设都会改变星球。所有建筑均可升至三级。</small>'+buildings.map(([i,n,d,c],a)=>card(i,n+' · '+(s.build[a]?'Lv.'+s.build[a]:'未建'),d,btn(s.build[a]===3?'满级':price(a)+' 币','buy('+a+')','',s.build[a]===3||s.coins<price(a)||locked))).join('')
if(page===3)h=btn('↗ 邀朋友来星球做客','sharePlanet()','full',locked)+'<h2>星星收集站</h2><small>12 秒内点击金星，每天一次。每颗 4 币，最多 12 颗。</small>'+btn(locked?'捕捉中…':s.played?'今天已挑战 · 最佳 '+s.best+' 颗':'✦  开始捕星','play()','purple full',locked||s.played)+card('🪐','星球配色 · '+themes[s.theme],'切换风格，不消耗金币',btn('换色','stylePlanet()','',locked))+card('🧢','糯米的衣柜','轮换领结、花冠和皇冠',btn('换装','outfit()','',locked))+'<h2>成就 '+badges.filter(x=>x[1]()).length+' / '+badges.length+'</h2>'+badges.map(([n,ok],i)=>card(ok()?'🏅':'◌',n,['交付一单','同日完成学习和休息','单轮捕获 5 颗星','建齐六种建筑','进入第 8 天','心情达到 100','所有建筑达三级'][i],ok()?'已达成':'')).join('')+btn('查看历次经营报表','reports()','full')
if(page===4)h=careView();$('view').innerHTML=h;if(!locked)$('tag').textContent='✦  '+themes[s.theme]+'　·　'+s.build.filter(Boolean).length+' / 6 建筑'
if(code){$('save').textContent='访客试玩，操作不会写入存档';$('settings').textContent='回我的星球';$('speech').textContent='欢迎来访！可以随意试玩，不会影响主人。'}world()
}
function finish(a){if(locked||s.done.includes(a))return;let [,n,p,j,k,m]=tasks()[a];if(s.power+p<0)return;s.done.push(a);update(m,p,j,k?k+3*s.build[3]:0);if(s.done.includes(0)&&s.done.includes(3)&&!s.stamps.includes('balance'))s.stamps.push('balance');render();say('糯米：收到！这笔工资发给你。');toast('打卡成功　+'+m+' 星币')}
function custom(){modal('添加日常','<form id="new"><input placeholder="比如，读三页书" maxlength="22" required><select>'+['学习','运动','放松','休息'].map((n,i)=>'<option value="'+i+'">'+n+'类 · '+jobs[i][5]+' 币</option>').join('')+'</select><button class="purple full">加入今日清单</button></form>');$('new').onsubmit=e=>{e.preventDefault();let n=e.target[0].value.trim();if(!n)return;let t=[...jobs[+e.target[1].value]];t[1]=n;s.quests.push(t);closePop();render()}}
function profit(m){return Math.round((m+s.build[0]*4)*(1+s.build[5]*.2))}
function deal(i){let [,,k,p,j,m]=orders[i];if(locked||s.skill<k||s.power<p||s.joy<j)return;s.orders++;update(profit(m),-p,-j);render();say(s.power<18?'糯米：我需要带薪充电！':'糯米：订单送到啦，咱们分红吧！');toast('交付成功　+'+profit(m)+' 星币')}
function tea(){if(s.coins>=15){update(-15,12,15);render();say('糯米：抹茶拿铁，半糖，谢谢！')}}
const price=i=>buildings[i][3]*(s.build[i]+1)
function buy(i){if(locked||s.coins<price(i)||s.build[i]>=3)return;update(-price(i));s.build[i]++;render();focusBuilding(i);say('糯米：'+buildings[i][1]+' 竣工啦！')}
function stylePlanet(){s.theme=(s.theme+1)%3;render()}
function outfit(){s.hat=(s.hat+1)%3;render()}
const events=[['周五野餐','带薪野餐',-12,10,18,'留守接单',18,-8,-6],['收到神秘种子','种成小花园',0,-6,10,'卖给邻居',15,0,0],['流星雨来啦','一起许愿',0,8,6,'拍一组明信片',22,-9,0],['午睡研究会','批准午睡',0,18,4,'研发新枕头',0,-5,3]]
function settle(){if(locked)return;let e=events[(s.day-1)%events.length];modal('今日董事会 · '+e[0],'<p>第 '+s.day+' 天　收入 '+s.earned+'　支出 '+s.spent+'\n被动收入 +'+(s.build[4]*12)+' 币 · 睡一觉恢复 '+(34+s.build[2]*8)+' 体力和 '+(12+s.build[1]*8)+' 心情</p>'+[1,5].map(i=>btn(e[i]+'<br><small style="color:inherit">星币 '+e[i+1]+' / 体力 '+e[i+2]+' / 心情 '+e[i+3]+(e[i]==='研发新枕头'?' / 研发 +5':'')+'</small>','nextDay('+i+')',i===1?'purple full':'full',s.coins+e[i+1]<0)).join('')+'<p><small>选择后进入下个模拟营业日，打卡和捕星次数刷新。</small></p>')}
function nextDay(i){let e=events[(s.day-1)%events.length];update(e[i+1]+s.build[4]*12,e[i+2]+34+s.build[2]*8,e[i+3]+12+s.build[1]*8,e[i]==='研发新枕头'?5:0);let line='第 '+s.day+' 天 · '+e[i]+' · 净收入 '+(s.earned-s.spent)+' 币';s.history.unshift(line);s.history=s.history.slice(0,30);s.day++;s.orders=s.earned=s.spent=0;s.played=false;s.stars=0;stars.forEach(m=>m.visible=true);s.done=[];s.quests=[];s.night=false;closePop();render();say('糯米：新的一天，开门营业！');toast(line)}
function reports(){modal('最近 30 天','<p>'+(s.history.join('\n')||'第一次下班结算后就能看到报表。')+'</p>')}
$('guide').onclick=()=>modal('老板上岗指南','<p>① 拖动小星球环游，点击糯米或建筑。金星可收集，日常最多 3 颗。\n\n② 完成现实小事后打卡，或直接去订单局赚星币。升级总部提高收入，造咖啡馆恢复心情。\n\n③ 在星际页挑战 12 秒捕星，换装或收集成就。下班时决定突发事件的结局。\n\n④ 每个营业日由你结束，与真实日期无关。目标是建齐六种建筑并拿到七枚勋章。星币仅供游戏使用。\n\n进度保存在此浏览器，清除网站数据会重置。</p>')
$('settings').onclick=()=>{if(code){location.replace(location.href.split('#')[0]);location.reload();return}modal('公司设置','<input id="rename" maxlength="16">'+btn('保存名称','rename()')+btn('查看营业历史','reports()','full')+btn('重新创业','resetGame()','full'));$('rename').value=s.name}
function rename(){s.name=$('rename').value.trim()||s.name;render();closePop()}
function resetGame(){if(locked)return;if(confirm('确认清空本机全部公司进度？')){s=fresh();stars.forEach(m=>m.visible=true);page=4;closePop();render();mood();$('home').click()}}
$('night').onclick=()=>{s.night=!s.night;render();mood()}
$('photo').onclick=()=>photo()



function quiz(){
modal('星球性格测试','<form id="quiz"><p>空闲的一小时，你想做什么？</p><select><option>去公园散步</option><option>约朋友吃甜点</option><option>独自看星星</option></select><p>给糯米选一个职位</p><select><option>严谨的首席会计</option><option>花园设计师</option><option>宇宙大老板</option></select><p>你最喜欢的营业时段</p><select><option>阳光灿烂的午后</option><option>安静的深夜</option></select><button class="purple full">生成我的星球</button></form>')
$('quiz').onsubmit=e=>{e.preventDefault();let a=e.target;s.theme=a[0].selectedIndex;s.hat=a[1].selectedIndex;s.night=!!a[2].selectedIndex;render();closePop();$('home').click();$('space').scrollIntoView();say(['自然派','甜心派','观星派'][s.theme]+' · '+themes[s.theme]+'，糯米已换好工服！')}}
function sharePlanet(){modal('星际邀请函','<p>朋友能看到配色、装扮、昼夜与建筑，并在副本里试玩。不会分享你的公司名、打卡和账本。</p><input id="link" readonly>'+btn('复制邀请链接','copyLink()'));$('link').value=location.href.split('#')[0]+'#tour='+s.theme+s.hat+s.build.join('')+Number(s.night)}
async function copyLink(){let a=$('link');a.select();try{await navigator.clipboard.writeText(a.value);$('body').querySelector('button').textContent='已复制，发给朋友吧'}catch{$('body').querySelector('button').textContent='链接已选中，请手动复制'}}



