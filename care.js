const letters=[
['被拒绝','社团没有选我。是不是我很讨人嫌？','没被选上真的很失落。一次选拔没法概括你。','找一个让你自在的人聊两句。'],
['孤独','下课又是一个人吃饭。','想有人一起吃饭，这个愿望很自然。','问问同桌明天要不要一起去食堂。'],
['失去','搬走以后，我每天都想念从前的家。','可以慢慢想念，不用赶着适应。','给记忆里的一个角落画张小画。'],
['内疚','刚才冲朋友发火了，我真差劲。','你在意这段关系。做错了事，也可以好好补救。','等彼此平静后，具体说说自己做错了什么，听听对方的感受。'],
['反复想','躺下了，还在重播白天说错的那句话。','脑子绕了一晚上，一定很累吧。今晚可以先停在这里。','看看周围，找出三样同一种颜色的东西。'],
['失败','认真准备了，还是没过。我怎么这么笨？','你花的心思我都看见了。考砸一次，不能说明你笨。','想休息就休息。准备好了，只挑一道题看看。'],
['自卑','大家都比我做得好。','你也有自己的节奏。上次你耐心听我讲完，我一直记得。','想想最近一件你愿意感谢自己的小事。']]
const foods=[
['🍳 鸡蛋','蛋白质经过消化，提供氨基酸。','肌肉细胞','我会用氨基酸合成蛋白质，更新肌纤维里的零件。豆腐也能提供蛋白质。'],
['🥩 瘦牛肉','牛肉能提供血红素铁。','骨髓里的红细胞前体','我在成熟过程中需要铁来制造血红蛋白。等我长大，就靠它把氧气送到各处。'],
['🍊 橙子配扁豆','橙子里的维生素 C 能帮助吸收扁豆中的非血红素铁。','小肠吸收细胞','我在小肠内壁接收铁。和富含维生素 C 的食物一起吃，植物中的铁更容易被吸收。']]
const paths=[['坐到书桌前','打开笔记写一个词'],['放下晚饭的碗','走到窗边看看天空'],['准备关灯时','对自己说一句辛苦了']]
const care=()=>s.garden??={mail:false,food:[],roads:[0,0,0]}
function careView(){let g=care();return '<div class="letter"><b>今天，心里哪里有点疼？</b><br>挑一个顺手的方法，试一小步就好。</div>'+
card('💌','情绪急救箱',g.mail?'有一封信，收件人是你':'7 种心事 · 29 个练习',btn('打开','inbox()',''))+
card('🍳','细胞食堂','送达 '+g.food.length+' / 12 · 配餐与营养旅程',btn('配餐','kitchen()',''))+
card('🌱','前额叶小径','脑力实验 · 已走 '+g.roads.reduce((a,b)=>a+b,0)+' 步',btn('铺路','trail()',''))+
btn('翻开星球科普手册','manual()','full')}
function oldMail(){modal('来信  /  选一件熟悉的心事','<p>糯米藏了很久，今天想告诉你。</p>'+letters.map(([t],i)=>btn(t,'reply('+i+')','chip')).join(''))}
function reply(i){let a=letters[i];modal('给糯米回信 · '+a[0],'<div class="letter">“'+a[1]+'”</div><p>如果是好朋友遇到这件事，你想对 TA 说什么？</p><textarea id="note" maxlength="140" placeholder="只在这封信里显示，关闭就消失"></textarea>'+btn('把这句话也送给我','mirror('+i+')')+btn('借用一句温柔的话','mirror('+i+',true)','full'))}
function mirror(i,sample){let a=letters[i],t=sample?a[2]:$('note').value.trim()||a[2];care().mail=true;render();modal('收件人变成了你','<div class="letter">亲爱的我，<br><br>'+esc(t)+'<br><br>—— 那个愿意好好听你说话的自己</div><p>想试试的话，'+a[3]+'</p>'+btn('今天就到这里','finishCare(0)'))}
$('pop').addEventListener('close',()=>{if(!$('pop').open)$('body').replaceChildren()})
function oldKitchen(){modal('细胞食堂 · 今天送什么？','<p>跟着一份食物，看看它能帮上谁的忙。</p>'+foods.map(([n,d],i)=>card('✦',n,d,btn(care().food.includes(i)?'回看':'配送','sendFood('+i+')',''))).join(''))}
function sendFood(i){modal(foods[i][0]+' · 谁在等这份材料？','<div class="letter">'+foods[i][1]+'</div>'+shuffleLab([i,...shuffleLab(foods.map((_,j)=>j).filter(j=>j!==i)).slice(0,2)]).map(j=>btn(foods[j][2],'feed('+i+','+j+')','full')).join('')+'<p id="hint">找找这次故事里的主角。</p>')}
function feed(i,j){if(i!==j){$('hint').textContent='小提示 · '+['我负责收缩，让你动起来。','我要为将来运氧做准备。','我守着消化道这扇门。','想想眼睛。','我在建造骨头。','我在肠道接收钙。','凝血因子从哪里来？','想想皮肤。','我需要复制遗传信息。','我守着一层膜。','我给神经纤维穿外套。','我在加工能量原料。'][i];return}
let a=foods[i],g=care();if(!g.food.includes(i))g.food.push(i);render();modal('送达！来自'+a[2]+'的便条','<div class="letter">'+a[3]+'</div><p>这里只追踪一种用途。营养素在体内有多种去向，一餐也不决定健康。</p>'+btn('继续送餐','kitchen()')+btn('回到星球','finishCare(1)','full'))}
function oldTrail(){modal('前额叶小径 · 给行动找个提示','<p>前额叶参与计划和抑制冲动。相似情境下重复一个动作，它可能慢慢变得自然。选一条你想试的小路。</p>'+paths.map(([a,b],i)=>card('🌿',a,b+'<br>'+Array.from({length:5},(_,j)=>j<care().roads[i]?'🌼':'○').join(' '),btn('试试','stepOn('+i+')',''))).join('')+'<small>“路径依赖”在这里是比喻。花朵只记录尝试，五朵花不代表习惯已经形成。</small>')}
function stepOn(i){modal('先走一小步','<div class="letter">当我'+paths[i][0]+'，<br>我就'+paths[i][1]+'。</div><p>今天不合适也没关系。下次遇到这个提示，再试一次。</p>'+btn('我刚做到了 · 铺一块石头','care().roads['+i+']++;finishCare(2)')+btn('留到下次','closePop()','full'))}
function finishCare(i){closePop();render();say(['糯米：刚刚那句话，你也值得听到。','小红：谢谢你惦记着身体里的我们！','芽芽：上次的脚印还在，随时能接着走。'][i])}
function manual(){modal('星球手册 · 故事背后','<p>回信局受盖伊·温奇《情绪急救》启发。练习和细胞故事是原创科普。游戏数值不衡量身心健康。若困扰持续影响生活，可以联系学校心理中心或专业人员。</p><p>习惯由多个脑区共同参与。环境、经历和重复都可能影响下一次选择。</p>'+['https://medlineplus.gov/ency/article/002467.htm','https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/','https://pmc.ncbi.nlm.nih.gov/articles/PMC4103914/','https://pubmed.ncbi.nlm.nih.gov/26361052/'].map((u,i)=>'<p><a target="_blank" rel="noreferrer" href="'+u+'">'+['MedlinePlus · 蛋白质','NIH · 铁与维生素 C','前额叶与认知控制','习惯心理学综述'][i]+' ↗</a></p>').join(''))}

const remedies=[
[
'事实筛子|落选后，哪句能被旁人核实？|名单上没有我|没人喜欢我|名单只说明这次的结果。给“没人喜欢我”加个开头——我现在担心……|我知道的事实是',
'价值徽章|想起一次你帮过别人的时刻。你带去了什么？|耐心|可靠|把品质和证据放在一起，比如“我很可靠，昨天按约带来了资料”。|我的徽章和它的来历',
'归属地图|想想曾让你觉得被接纳的人。|老朋友|一起做事的伙伴|回忆一次具体的小事，比如有人替你留了座位。想联系时可以从这件事聊起。|那一次，我被惦记着',
'微小邀请|找个你愿意接受两种结果的小请求。|问能否拼桌|邀请一起散步|先在这里排练。若对方拒绝，试着回答“好的，下次有机会再约”。可以只练习，不必发出。|我的邀请'
],[
'摘下灰眼镜|消息没回，除了“被讨厌”还有哪种可能？|对方在忙|还没想好怎么回|保留几个解释，等有更多消息再判断。|另一种可能',
'拆开循环|想靠近时，你有时会怎样保护自己？|先说没空|等别人先开口|试着只改其中一步。没空时给个备选时间，等人时先挥挥手。|下次可以试',
'换座位|如果你收到一句“算了”，会猜对方怎么了？|想独处|在失望|猜测可能不同。可以问“想让我陪一会儿，还是晚些再聊？”|我想确认的是',
'多问一句|朋友说最近很累，你想先了解什么？|最难的时刻|希望得到的陪伴|先复述听见的感受，再问对方是否想听建议。也给自己一点分享的空间。|我愿意说的一件近况',
'偶遇日历|选一个可以重复出现的地方。|周末读书会|固定散步路线|第一次只熟悉场地，下一次向熟面孔打招呼。只选安全、舒服的场合。|我想去的时间和地点',
'陪伴角|今天能承担哪种照料？|陪糯米一会儿|帮熟人照看宠物|先征得同意，了解动物习性。长期领养还要考虑费用、住所和多年照料能力。|我能给的陪伴'
],[
'安放思念|此刻怎样更自在？|安静坐坐|找人陪伴|可以只感受椅子的支撑。无需重述经历，随时可以离开。|此刻我需要',
'找回一角|除了这段失去，你还珍惜自己的哪一面？|爱画画的人|愿意照顾花草的人|找一个两分钟能做的小动作。画一条线，或看看叶子。|我还想保留的自己',
'纪念小灯|如果愿意，选一种纪念。|留下一个习惯|暂时不找意义|有些事不必解释。等你愿意时，再想想有什么值得带往以后。|我想带走的东西'
],[
'拼一道歉信|忘了约定，朋友等了半小时。先说哪句？|让你白等了，对不起|我也很忙呀|先说行为和影响，再承担责任、提出补救。给对方决定是否回应的空间。|我做了……让你……下次我会……',
'责任边界|把一件遗憾分成两边。哪边可以着手改变？|我的下一次行动|对方何时原谅|修补能修补的地方。对方的选择交给对方，重复惩罚自己无法替代补救。|我愿意承担的部分',
'重新开门|做过力所能及的补救后，你想恢复什么？|和人吃饭|继续爱好|给它留一个具体时间。继续生活和记住教训可以同时发生。|我给自己留出'
],[
'拉远镜头|把脑海里的片段当作一段无声短片。|看见动作|看见场景|用第三人称写一句镜头拍得到的事，先略过对动机的猜测。|镜头里的那个人',
'找星星|让注意力暂时回到眼前。|找三颗星|看看周围|说出身边的一种颜色、一种声音和一种触感。|现在我注意到',
'怒气翻译|生气时，你更希望什么得到尊重？|时间|界限|把“你总是这样”换成具体请求。比如“如果要改时间，请提前告诉我”。|下次请',
'朋友的耳朵|谈起同一件事前，先问一句。|现在方便听吗|可以陪我走走吗|约好聊多久，也问问对方近况。愿意的话，最后一起换个活动。|聊完想一起做'
],[
'求援信号|遇到难题时，需要哪种帮助？|听我说说|看一道错题|说明需要和预计时间，留出拒绝的余地。|你方便花十分钟陪我……',
'控制台|下一次考试，哪项由你安排？|练习顺序|试卷难度|把精力放在能安排的事上，给它定一个足够小的起点。|明天我先',
'恐惧拆包|再试一次时，最怕什么？|让人失望|又白费力气|允许害怕存在，再找一个能调整的做法。比如先试一小段，再决定是否继续。|我害怕……我能调整……',
'静音计分牌|先放下名次，选一个过程目标。|读清题意|列出已知量|下一轮只观察这个动作有没有做到。暂时把排行榜收起来。|这轮只关注'
],[
'给批评降音量|“我什么都做不好”里，哪个词太绝对？|什么都|我|缩小到某件事和某个时刻，比如“今天这道题没解开”。|更准确的说法',
'长处档案|别人通常为什么来找你？|能听人说完|会想办法|找一个真实的例子，再想想这项能力还能用在哪里。|我曾经',
'接住夸奖|“你这次讲得很清楚。”试着接住它。|谢谢，我练习过|哪里，都是运气|试着只说一句谢谢，停一下。你可以慢慢适应被肯定的感觉。|想练习的回应',
'边界练习|已经很累时，如何回应额外请求？|这次我没空|我只能帮十分钟|说清愿意做多少。无需编造理由，也可以先争取考虑时间。|我的界限',
'挪动诱惑|想专心看两页书，可以先动什么？|手机放远|把书摊开|改变环境，让想做的动作更顺手。中途分心也可以重新开始。|当我想……就先……'
]]
const kits=['💌 被拒绝','🛶 孤独','🕯️ 失去','🧩 内疚','🌀 反复想','🪁 失败','🌷 自卑']
const kitBtn=(t,f)=>btn(t,f,'full kit')
function inbox(){modal('糯米的情绪急救箱','<p>哪件事最像今天的你？选一件就好。</p><div class="kitgrid">'+kits.map((t,i)=>kitBtn(t+' · '+remedies[i].length,'kit('+i+')')).join('')+kitBtn('✉ 给糯米回信','oldMail()')+'</div>'+kitBtn('⭐ 我的工具箱 · 本次打开有效','myKit()')+'<small>练习可以随时停下。若困扰持续、影响睡眠或日常生活，可联系学校心理中心或心理健康专业人员。</small>')}
const pockets=new Set()
function myKit(){modal('我的工具箱',[...pockets].map(k=>{let [i,j]=k.split(',');return kitBtn(kits[i]+' · '+remedies[i][j].split('|')[0],'exercise('+k+')')}).join('')+'<p>练习后点星星即可收藏。刷新清空收藏，练习文字不写入存档。</p>'+kitBtn('返回急救箱','inbox()'))}
function kit(i){modal(kits[i],'<div class="letter">'+letters[i][1]+'</div>'+remedies[i].map((a,j)=>kitBtn(a.split('|')[0]+'　›','exercise('+i+','+j+')')).join('')+kitBtn('✉ 回复这封信','reply('+i+')')+kitBtn('← 换个主题','inbox()'))}
function exercise(i,j){let [t,q,a,b]=remedies[i][j].split('|');modal(t,'<div class="letter">'+q+'</div>'+[a,b].map((x,n)=>kitBtn(x,'respond('+[i,j,n]+')')).join('')+kitBtn('← 先放一放','kit('+i+')'))}
function respond(i,j,n){
let [t,q,a,b,h,p]=remedies[i][j].split('|'),k=i+','+j
if(i===4&&j===1&&!n){modal(t,'<p>点亮三颗星，不限时。</p>'+[...'☁★☾★☁★'].map(c=>c==='★'?btn(c,'this.disabled=true;this.textContent=\'🌟\';if(document.querySelectorAll(\'.spark:disabled\').length===3)respond(4,1,1)','chip spark'):'　'+c).join('')+kitBtn('跳过','respond(4,1,1)'));return}
let feedback=({'0,0':'后一句猜测了所有人的想法。','3,0':'先解释忙碌，可能让对方觉得等待被忽视了。','5,1':'难度由出题人决定。','6,0':'“什么都”把一件事扩大到了全部。','6,2':'把功劳全给运气，容易忽略自己的准备。'})[k]
modal(t,'<small>你选了「'+(n?b:a)+'」</small><div class="letter">'+(n&&feedback?feedback:'')+h+'</div><textarea id="draft" maxlength="200" placeholder="'+p+'（选填，离开即清空）"></textarea>'+btn('折成口袋卡','fold('+k+')')+kitBtn('返回主题','kit('+i+')'))}
function fold(i,j){let k=i+','+j,a=remedies[i][j].split('|'),v=$('draft').value.trim();modal('口袋卡 · '+a[0],'<div class="letter">'+esc(v||a[4])+'</div><small>只收藏练习方法，离开后这张卡的文字会消失。</small>'+kitBtn(pockets.has(k)?'移出工具箱':'⭐ 收藏方法','keepKit('+k+')')+kitBtn('再试一个','kit('+i+')')+kitBtn('收好，回星球','closePop()'))}
function keepKit(i,j){let k=i+','+j;if(pockets.has(k))pockets.delete(k);else pockets.add(k);myKit()}
const kitStyle=document.createElement('style')
kitStyle.textContent='.kitgrid{display:grid;grid-template-columns:1fr 1fr;gap:7px}#body .kit{padding:13px 7px;background:#f0ecff;color:#514187;white-space:normal}#body .kit:hover{background:#ffebcb}.kitgrid .kit:nth-child(3n+1){background:#ffe6e8}.kitgrid .kit:nth-child(3n+2){background:#d9f5eb}.spark{font-size:22px}#body small{display:block;margin:10px 0;line-height:1.6}'
document.head.append(kitStyle)

foods.push(
['🥕 胡萝卜','β-胡萝卜素能在体内转化为维生素 A。','视网膜感光站','视杆细胞里的感光色素需要维生素 A 衍生物，帮助我们在昏暗处感光。多吃胡萝卜不能矫正近视。'],
['🥛 牛奶','钙是骨矿物质的重要成分。','骨骼施工队','成骨细胞铺下骨基质，再有钙和磷等参与矿化。骨骼一直在更新。'],
['🐟 三文鱼','这种鱼能提供维生素 D。','肠道钙通道','维生素 D 经身体转化后，帮助肠道吸收钙。它和钙各有分工。'],
['🥦 西兰花','维生素 K 参与一些凝血蛋白的活化。','肝脏凝血工坊','肝细胞制造多种凝血因子，其中一些需要维生素 K 参与加工才能正常工作。'],
['🫑 甜椒','维生素 C 参与胶原蛋白合成。','皮肤纤维工坊','成纤维细胞制造胶原蛋白。维生素 C 协助加工胶原链，帮助维持结缔组织。'],
['🥬 菠菜','叶酸参与制造 DNA 所需的原料。','细胞复制室','细胞分裂前要复制 DNA。骨髓等不断产生新细胞的组织也需要叶酸。'],
['🥜 杏仁','维生素 E 是脂溶性抗氧化营养素。','细胞膜护卫队','我守着膜里的脂质。维生素 E 能帮助减少脂质受到的氧化损伤。'],
['🦪 蛤蜊','维生素 B12 支持神经系统正常工作。','神经髓鞘站','髓鞘像包在轴突外的绝缘层。维生素 B12 对神经系统的发育和髓鞘形成很重要。'],
['🌻 葵花籽','维生素 B1 帮助利用食物中的能量。','能量加工间','硫胺素的活性形式协助酶加工葡萄糖分解产生的丙酮酸。维生素本身不提供热量。'])
const shuffleLab=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
const gridLab=a=>'<div class="kitgrid">'+a.join('')+'</div>'
const labBook=()=>care().lab??=[]
function stampLab(id){if(!labBook().includes(id))labBook().push(id);render()}
function kitchen(){modal('细胞食堂 · 星球分店','<div class="letter">今日主厨　✦　已送达 '+care().food.length+' / 12<br>'+foods.map((f,i)=>care().food.includes(i)?f[0].split(' ')[0]:'○').join(' ')+'</div>'+gridLab([kitBtn('🛵 细胞外卖','pantry()'),kitBtn('🍱 双拼订单','pairMenu()'),kitBtn('🚂 营养旅程','routeMenu()'),kitBtn('📒 食材图鉴','pantry(true)')])+kitBtn('随机来一单','sendFood(nextFood())')+'<small>食物可提供多种营养。订单只追踪其中一条路线，不代表摄入建议。</small>'+kitBtn('科普出处','labRefs()'))}
function nextFood(){let a=foods.map((_,i)=>i).filter(i=>!care().food.includes(i));return shuffleLab(a)[0]??Math.floor(Math.random()*12)}
function pantry(read=false){modal(read?'食材图鉴 · 随时翻阅':'选一份外卖',gridLab(foods.map((a,i)=>kitBtn(a[0]+(care().food.includes(i)?' ✓':''),(read?'recipe':'sendFood')+'('+i+')')))+kitBtn('← 返回食堂','kitchen()'))}
function recipe(i){let a=foods[i];modal(a[0],'<p>'+a[1]+'</p><div class="letter">'+a[2]+'<br>'+a[3]+'</div>'+kitBtn('翻到下一页','recipe('+((i+1)%12)+')')+kitBtn('图鉴目录','pantry(true)'))}
const pairs=[
['骨骼施工队','找一份供钙的乳品和一种能提供维生素 D 的鱼。',4,5,'钙是骨骼的原料，维生素 D 帮助吸收钙。两者不必在同一餐吃。'],
['纤维工坊','找一种蛋类和一种富含维生素 C 的彩椒。',0,7,'蛋白质提供氨基酸，维生素 C 参与胶原蛋白的加工。'],
['造血工坊','找提供血红素铁的红肉和富含叶酸的叶菜。',1,8,'铁参与制造血红蛋白，叶酸参与细胞分裂。造血需要多种原料。'],
['细胞膜午餐','找能提供维生素 E 的坚果和提供 β-胡萝卜素的橙色根菜。',9,3,'坚果含脂肪，有助于类胡萝卜素的吸收。']]
const routes=[
['鸡蛋去哪儿了','胃里开始消化蛋白质','小肠继续分解','肠道吸收氨基酸等','细胞利用氨基酸合成蛋白质'],
['氧气快递','肠道吸收食物里的铁','血液中的转铁蛋白运铁','骨髓中红细胞前体合成血红蛋白','成熟红细胞携氧'],
['看见一颗星','吃下胡萝卜','肠道吸收并转化部分胡萝卜素','维生素 A 衍生物参与形成感光色素','视杆细胞响应微弱光线']]
function labMenu(title,list,key,fn,back){modal(title,list.map((a,i)=>kitBtn((labBook().includes(key+i)?'✓ ':'')+a[0],fn+'('+i+')')).join('')+kitBtn('← 返回',back+'()'))}
function pairMenu(){labMenu('双拼订单 · 每单两样',pairs,'p','pairStart','kitchen')}
function routeMenu(){labMenu('营养旅程 · 排列车厢',routes,'r','routeStart','kitchen')}
function pairStart(i){let [t,q,a,b,d]=pairs[i],picked=[]
modal(t,'<p>'+q+'</p>'+gridLab(shuffleLab([a,b,...shuffleLab([0,1,3,4,5,6,7,8,9,10,11].filter(x=>x!==a&&x!==b)).slice(0,4)]).map(x=>'<button class="kit" data-food="'+x+'">'+foods[x][0]+'</button>'))+'<div class="letter" id="plate">点两种食材装盘</div>'+kitBtn('换订单','pairMenu()'))
$('body').querySelectorAll('[data-food]').forEach(el=>el.onclick=()=>{let x=+el.dataset.food;if(x!==a&&x!==b){$('plate').textContent=foods[x][1]+' 再看看订单线索。';return}el.disabled=true;picked.push(x);$('plate').textContent='已装盘 '+foods[x][0];if(picked.length===2){stampLab('p'+i);modal('双拼出餐！','<div class="letter">'+foods[a][0]+' ＋ '+foods[b][0]+'<br>'+d+'</div>'+kitBtn('继续接单','pairMenu()')+kitBtn('回食堂','kitchen()'))}})}
function routeStart(i){let [t,...r]=routes[i],n=0;modal(t,'<div id="track" class="letter">🚂 先找第一站</div>'+shuffleLab(r).map((x)=>'<button class="kit full" data-stop="'+r.indexOf(x)+'">'+x+'</button>').join('')+'<p id="signal"></p>'+kitBtn('换路线','routeMenu()'))
$('body').querySelectorAll('[data-stop]').forEach(el=>el.onclick=()=>{if(+el.dataset.stop!==n){$('signal').textContent='还缺一步，找找「'+r[n].slice(0,2)+'…」';return}el.disabled=true;n++;$('track').textContent='🚂 '+r.slice(0,n).join(' → ');$('signal').textContent=n===4?'到站啦！这是一条简化的营养路线。':'';if(n===4)stampLab('r'+i)})}
function trail(){modal('前额叶小径 · 脑力游乐园','<div class="letter">🌱 走过 '+care().roads.reduce((a,b)=>a+b,0)+' 步　·　体验过 '+labBook().filter(x=>x.startsWith('b')).length+' / 6 个实验</div>'+gridLab(brainGames.map((a,i)=>kitBtn(a[0],'brainStart('+i+')')))+btn('🌿 我的习惯小径','oldTrail()')+kitBtn('📚 学习实验室','studyLab()')+'<small>多种脑网络共同参与这些任务。表现会随状态改变，不能用来评估脑功能。</small>'+kitBtn('科普出处','labRefs()'))}
const brainGames=[
['🍓 水果倒带','倒着点出刚才的水果','工作记忆让我们短暂保留信息并重新排列。倒着回忆比照抄多了一步加工。'],
['🐟 鱼群领航','只看中间那条鱼的朝向','旁边的鱼可能把注意力拉走。选择性注意帮助我们优先处理目标。'],
['🎨 彩墨印章','选字的墨色，忽略字义','读字往往很自动。颜色和字义冲突时，需要抑制习惯性的读字反应。'],
['🔀 规则换轨','每轮留意指令，按颜色或形状选','认知灵活性让我们切换任务规则。切换时还沿用上一条规则很常见。'],
['🌙 星月反向','太阳照着点，月亮反着点','这里要同时记住两条规则，并在月亮出现时压住直接模仿的冲动。'],
['🎒 背包更新','记住最近两件物品，选出倒数第二件','不断丢掉过期信息、保留新信息，是工作记忆更新的一部分。']]
function brainStart(i){let [t,q,d]=brainGames[i],n=0,ok=0,items=['🍓','🍋','🥝','🍇','🍑','🍒'],last=''
function turn(){
let choices=['左','右'],a=Math.floor(Math.random()*2),pic='',rule=q,ans=[],mem=i===0||i===5
if(mem){let line=shuffleLab(items).slice(0,i===0?3:5);pic=line.join(' ');choices=shuffleLab(items);ans=i===0?[...line].reverse():[line.at(-2)]}
if(i===1){let f=n%2?a:1-a;pic=[f,f,a,f,f].map(x=>x?'→':'←').join(' ')}
if(i===2){choices=['红','蓝'];pic='<span style="color:'+(a?'#2351c5':'#cd2c42')+'">'+choices[n%3?a^1:a]+'</span>'}
if(i===3){let c=Math.floor(Math.random()*2);rule=n%2?'选形状':'选颜色';choices=n%2?['圆','方']:['红','蓝'];pic='<span style="color:'+(c?'#2351c5':'#cd2c42')+'">'+(a?'■':'●')+'</span>';if(!(n%2))a=c}
if(i===4){let rev=[0,1,1,0,1][n];pic=(rev?'🌙 ':'☀️ ')+(a?'→':'←');a^=rev}
if(!mem)ans=[choices[a]]
let total=mem?3:5
modal(t,'<small>第 '+(n+1)+' / '+total+' 轮　'+last+'</small><p>'+rule+'</p><div class="letter" id="stim" style="font-size:26px;text-align:center;padding:12px 2px">'+pic+'</div><div id="answer"></div>'+kitBtn('先休息','trail()'))
function ask(){let given=[];if(mem)$('stim').textContent='？'
$('answer').innerHTML=gridLab(choices.map(x=>'<button class="kit" style="font-size:20px">'+x+'</button>'))
$('answer').querySelectorAll('button').forEach((el,k)=>el.onclick=()=>{given.push(choices[k]);el.disabled=true;if(mem)$('stim').textContent=given.join(' ');if(given.length<ans.length)return
let correct=given.join()===ans.join();ok+=+correct;last=correct?'✓ 上轮命中':'上轮答案 '+ans.join(' ');if(++n<total)return turn()
stampLab('b'+i);modal(t+' · 实验记录','<p>'+last+'</p><div class="letter">本轮命中 '+ok+' / '+total+'<br>'+d+'</div>'+kitBtn('再来一次','brainStart('+i+')')+kitBtn('下个实验','brainStart('+((i+1)%6)+')')+kitBtn('回小径','trail()'))})}
if(mem){$('answer').innerHTML='<button class="full purple">记好了，盖起来</button>';$('answer').firstChild.onclick=ask}else ask()
}turn()}
const studies=[['学完一页后','合上书，试着讲出来','再读一遍就结束','提取练习需要主动找回记忆。讲完再翻开对照，补上遗漏。'],['一周有三次复习机会','分几天复习','全放在同一晚','间隔练习让你在有些生疏时重新提取知识。间隔可以随难度调整。'],['睡前想再学一点','留足睡眠，明早回想','通宵多刷几遍','睡眠参与记忆巩固。海马与大脑皮层等区域会协同参与记忆加工。'],['每次坐下先刷手机','把手机放远，桌上留书','每次只靠忍耐','熟悉的线索容易唤起旧动作。调整环境，给新动作一个稳定的提示。']]
function studyLab(i=0){let [t,a,b,d]=studies[i];modal('学习实验室 · '+(i+1)+'/4','<div class="letter">'+t+'</div>'+shuffleLab([a,b]).map(x=>'<button class="kit full">'+x+'</button>').join('')+'<p id="reason"></p>'+kitBtn('回小径','trail()'));$('body').querySelectorAll('button').forEach((el,j)=>{if(j<2)el.onclick=()=>{$('reason').innerHTML=(el.textContent===a?'可以试试。':'还可以试试「'+a+'」。')+d+kitBtn('下一张','studyLab('+((i+1)%4)+')')}})}
function labRefs(){modal('星球图书馆',['https://medlineplus.gov/ency/article/002399.htm','https://ods.od.nih.gov/factsheets/list-all/','https://pubmed.ncbi.nlm.nih.gov/23020641/','https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/index.html','https://pubmed.ncbi.nlm.nih.gov/26361052/'].map((u,i)=>'<p><a href="'+u+'" target="_blank" rel="noreferrer">'+['MedlinePlus · 维生素','NIH · 营养素资料库','Diamond · 执行功能综述','卡内基梅隆大学 · 提取练习','习惯心理学综述'][i]+' ↗</a></p>').join('')+kitBtn('回星球','closePop()'))}

