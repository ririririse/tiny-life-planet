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
card('🍳','细胞食堂','送达 '+g.food.length+' / 3 种食材',btn('配餐','kitchen()',''))+
card('🌱','前额叶小径','一起走过 '+g.roads.reduce((a,b)=>a+b,0)+' 步 · 中断也没关系',btn('铺路','trail()',''))+
btn('翻开星球科普手册','manual()','full')}
function oldMail(){modal('来信  /  选一件熟悉的心事','<p>糯米藏了很久，今天想告诉你。</p>'+letters.map(([t],i)=>btn(t,'reply('+i+')','chip')).join(''))}
function reply(i){let a=letters[i];modal('给糯米回信 · '+a[0],'<div class="letter">“'+a[1]+'”</div><p>如果是好朋友遇到这件事，你想对 TA 说什么？</p><textarea id="note" maxlength="140" placeholder="只在这封信里显示，关闭就消失"></textarea>'+btn('把这句话也送给我','mirror('+i+')')+btn('借用一句温柔的话','mirror('+i+',true)','full'))}
function mirror(i,sample){let a=letters[i],t=sample?a[2]:$('note').value.trim()||a[2];care().mail=true;render();modal('收件人变成了你','<div class="letter">亲爱的我，<br><br>'+esc(t)+'<br><br>—— 那个愿意好好听你说话的自己</div><p>想试试的话，'+a[3]+'</p>'+btn('今天就到这里','finishCare(0)'))}
$('pop').addEventListener('close',()=>{if(!$('pop').open)$('body').replaceChildren()})
function kitchen(){modal('细胞食堂 · 今天送什么？','<p>跟着一份食物，看看它能帮上谁的忙。</p>'+foods.map(([n,d],i)=>card('✦',n,d,btn(care().food.includes(i)?'回看':'配送','sendFood('+i+')',''))).join(''))}
function sendFood(i){modal(foods[i][0]+' · 谁在等这份材料？','<div class="letter">'+foods[i][1]+'</div>'+foods.map((a,j)=>btn(a[2],'feed('+i+','+j+')','full')).join('')+'<p id="hint">找找这次故事里的主角。</p>')}
function feed(i,j){if(i!==j){$('hint').textContent='小提示 · '+['我负责收缩，让你动起来。','我要为将来运氧做准备。','我守着消化道这扇门。'][i];return}
let a=foods[i],g=care();if(!g.food.includes(i))g.food.push(i);render();modal('送达！来自'+a[2]+'的便条','<div class="letter">'+a[3]+'</div><p>这里只追踪一种用途。营养素在体内有多种去向，一餐也不决定健康。</p>'+btn('继续送餐','kitchen()')+btn('回到星球','finishCare(1)','full'))}
function trail(){modal('前额叶小径 · 给行动找个提示','<p>前额叶参与计划和抑制冲动。相似情境下重复一个动作，它可能慢慢变得自然。选一条你想试的小路。</p>'+paths.map(([a,b],i)=>card('🌿',a,b+'<br>'+Array.from({length:5},(_,j)=>j<care().roads[i]?'🌼':'○').join(' '),btn('试试','stepOn('+i+')',''))).join('')+'<small>“路径依赖”在这里是比喻。花朵只记录尝试，五朵花不代表习惯已经形成。</small>')}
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
