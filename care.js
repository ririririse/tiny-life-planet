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
function careView(){let g=care();return '<div class="letter"><b>如果是最好的朋友，你会怎么说？</b><br>今天，把这份温柔也留给自己。</div>'+
card('💌','糯米的回信局',g.mail?'有一封信，收件人是你':'七种心事 · 任选一封',btn('拆信','inbox()',''))+
card('🍳','细胞食堂','送达 '+g.food.length+' / 3 种食材',btn('配餐','kitchen()',''))+
card('🌱','前额叶小径','一起走过 '+g.roads.reduce((a,b)=>a+b,0)+' 步 · 中断也没关系',btn('铺路','trail()',''))+
btn('翻开星球科普手册','manual()','full')}
function inbox(){modal('来信  /  选一件熟悉的心事','<p>糯米藏了很久，今天想告诉你。</p>'+letters.map(([t],i)=>btn(t,'reply('+i+')','chip')).join(''))}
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
