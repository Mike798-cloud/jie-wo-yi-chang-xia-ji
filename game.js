'use strict'
const $=id=>document.getElementById(id), app=$('app'), bar=$('bar'),pop=$('pop'), sound=$('sound'),key='tsukimi.2006.1'
let s={},page,raf,scrollPos=.5,quiet=false,local=true,read=()=>{}
try{s=JSON.parse(localStorage.getItem(key)||'{}')}catch{local=false}
const friends=['sugar','order','skywhere','sign'],names=['美雪','健一','葵','修平'],finished=()=>friends.filter(x=>s[x]).length
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{local=false}}
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const B=(id,t,cl='')=>`<button class="${cl}" data-do="${esc(id)}">${t}</button>`,C=(i,t)=>B(i,t,'cmd'),pic=(id,alt='')=>`<img src="art/${id}.webp" alt="${alt}">`,note=t=>'<div class="note">'+t+'</div>'
function crop(im,x,y,w,h,id='',label='插画'){let tag=id?'button':'span';return `<${tag} aria-label="${label}" class="crop" ${id?'data-do="'+id+'"':'role="img"'} style="--i:url(art/${im}.webp);--r:${w}/${h};--s:${158600/w}% ${99200/h}%;--p:${100*x/(1586-w)}% ${100*y/(992-h)}%"></${tag}>`}
const nav=txt=>txt.split('|').map(a=>B(a.split(' ')[0],a.slice(a.indexOf(' ')+1))).join(' ')
const links=t=>t.replace(/\[(\w+) ([^\]]+)\]/g,(_,i,n)=>B(i,n))
const entry=(title,t)=>t===pages.oldtrain[1]?timetables22(title,t):'<article class="entry"><h2>'+title+'</h2>'+t.split('\n').map(x=>'<p>'+links(x)+'</p>').join('')+'</article>'
function modal(title,html){pop.innerHTML='<button class="close" data-do="!close" aria-label="合上">×</button>'+'<h2>'+title+'</h2>'+html;if(!pop.open)pop.showModal();pop.scrollTop=0}
function go(id){trail15(id);if(pop.open)pop.close();if(location.hash==='#'+id)render();else location.hash=id}
function tone(f=690,d=.11){if(!s.audio||!window.AudioContext)return;let a=tone.a??=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.055,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+d)}
function music(){theme20()}
// 边栏沿用原有页面与链接。同一条帖子保留完整的点击区域。
function townIndex25(){
 const count=String(4287+(s.visits||0)).padStart(7, '0')
 return '<div class="extra index25"><div class="count25"><span>本站访问次数</span><br><span class="digits">'+count+'</span></div><h3>友情链接</h3>'+nav('partners 商店街|archive 往年资料室|club 放学以后')+'</div>'
}
function townMargin25(){
 const by=s.end?'修平':'小铃', title=s.end?'下午见！':'有人在神社那边吗？'
 const forum=B(s.end?'after':'bbs',
  '<span class="lead25">交流揭示板</span>'+
  '<span class="scene25" aria-hidden="true"></span>'+
  '<span class="author25"><span>'+(s.end?'翌日':'旧帖')+'</span>'+by+
  '<time>'+(s.end?'2006.08.20':'2003.08.10')+'</time></span><span class="subject25">'+title+'</span>','posting25')
 return '<aside class="special25"><div class="folio25"><h2>特别企划</h2>'+
  crop('town',1228,350,255,369,'album','夏祭百景')+B('album','夏祭百景<span>版画集</span>','caption25')+'</div>'+
  '<div class="forum25">'+forum+'</div><div class="access25">'+C('desk','投稿整理台')+
  [['artist','岩田工房',12],['tour','月见川观光案内',2],['pass','散步集章',14]].map(([k,t,i])=>B(k,mark23(i)+'<span>'+t+'</span>')).join('')+'</div></aside>'
}
function town(inner){if(page==='desk'&&!s.desk)return office20(inner)
return '<div class="town"><div class="top"><span class="right">月见川町　｜　'+B('mail','✉ 邮件联系')+'</span>✿　夏祭执行委员会　2006</div>'+crop('town',90,36,1406,214,'town','月见川夏祭 2006年8月19日')+'<div class="tabs">'+nav(sites.town[1])+'</div><div class="grid"><aside>'+['schedule','map','traffic','bbs','lost'].map((k,i)=>crop('town',100,301+i*91,255,84,k,['日程','地图','交通','交流','失物'][i])).join('')+''+townIndex25()+'</aside><div class="mid">'+inner+'</div>'+townMargin25()+'</div><div class="under">月见川商店街　© 2006　｜　'+B('work','志愿者须知')+'</div></div>'}

function front(){return '<h2>🏮 最新通知</h2>'+[[s.end?'after':'news',s.end?'08/20　昨夜的合影与留言':'08/10　花火大会照常举行'],['traffic','08/08　河堤一带临时封路通知'],['found','08/05　寻找去年捡到相机的游客']].map(([x,n])=>'<div class="row"><span class="new">NEW</span> 2006/'+B(x,n)+'</div>').join('')+B('archive','» 更多通知')+map()+townExtras()}
function diary(inner){let cut=(...a)=>crop('diary',...a);return '<div class="lace">'+cut(179,18,1224,180,'diary','小铃的夏日手帖')+'<div class="row"><span class="digits">'+String(visitor15()).padStart(6,'0')+'</span>　踩到整百记得留言哦 ♡　'+B(s.first?'letter1':'mail','✉ 整理信箱')+'</div><div class="grid"><aside><div class="avatar">'+cut(210,279,147,141,'about','小铃头像')+'♪ 小铃（小铃）</div>'+nav('doodle ✎画板|letters ✉以后|about ✿关于我|days ☀日记|draw ✎涂鸦本|buddies ☺我的朋友|guest ♡留言簿|diary ⌂首页')+cut(190,793,166,162,'!music','音乐开关')+'</aside><div class="mid">'+inner+'</div><aside>'+cut(1197,258,198,253,'days','整理日历')+'<b>♡ 我常去的朋友的主页</b>'+['sky','cake','photo'].map((x,i)=>cut(1201,620+i*88,194,80,x,['葵','美雪','健一'][i])).join('')+B('club','★ 放学以后')+'</aside></div><div class="under">日记原稿 2003.08　｜　右侧为 2006 年整理日历　｜　[ '+B('guest','外婆的通知')+' ]</div></div>'}
function letters(){let m=[[0,'岩田','志愿者的桌子在窗边','你来了就坐窗边那张桌子吧，包搁椅背上，电扇可以往你那边挪。\n婆婆留给咱们的照片，我想印进《河岸夜市》里。可柜台上两本簿子怎么也对不上，劳你替我核一遍。三浦把那两张纸压在玻璃底下了。\n[work 值班说明]　[desk 窗边的投稿台]']]
if(s.desk)m.push([1,'小铃','照片洗出来了吗？','请问还是岩田叔叔收照片吗？我是铃，铃铛的铃。叔叔上回给我写成「铅」啦！\n我拿着扇子的那张，左边是不是有两根红红的苹果糖？你仔细瞧，底下连只手都没有。那天有个人碰掉了我的糖，说要赔我，转身又去买了两根。\n要是还没画完的话，可以把她补上吗？先别跟她说是我讲的，她到现在还欠我一根呢。\n穿牵牛花浴衣的那个是我。我怕她不认账，在扇子背面记了一笔，铅笔写的，可别擦掉了。'])
if(s.apple)m.push([2,'山下美雪','回复：您认得画里的人吗','是我呀！我转过身去掏钱，胳膊肘碰了她一下，回头才发现她攥着根光秃秃的竹签，已经跟着我走了半条街。\n等等，这话是铃自己写的？你在哪儿看到的？我以为她外婆只给你们寄了画。\n画可以用，劳烦不要把我嘴边那圈糖也描上去。\n袋子上那只绿眉毛的小妖怪，你看过没有？我这儿只剩半张了。\n对了，铃以前老来跟我要包点心的薄纸，说是要剪六只相片套。你们收到的那包东西里，有没有一只封口剪歪了的？'],[3,'小铃','还想麻烦你一次','是她！笑起来一边脸有个小窝，另一边怎么挤也挤不出来。\n她的辫子我倒是画得出来，可往旁边一画，哎呀，谁站哪边来着？我们五个明明排练过的，连那天谁值日都写在了[club 放学以后]上。\n我八月十六日那条帖子还顶在最上头吗？有张美术课的画夹在里头。那天老师说两人一组，真怪，明明班上有三十二个人。\n你要是看见我们写的小说，千万别念出声。'])
;[['美雪','给她留了一根','刚翻过厨房的挂历，是八月八号，我记得。\n店门外挂着「请稍候」。我站在底下骂她，手上还拎着给她的两块蛋糕。后来连着下了几场雨，那张纸烂成一绺一绺的。\n今天收盘子，有个孩子把那只奶油妖怪的眉毛拆下来，先喂给了他妹妹。我又挤了两条给他。你说，拿铃那幅画印纸袋行吗？明天我去问问外婆。'],['健一','我站最右边行吗？','第 17 卷收到了。右边归我。黑相机照画，皮带上「森川写真室」那几个字能省就省。我爸到现在还以为那天我在店里写作业。\n眼镜上有块反光，麻烦照前一格画。[out 第三十七张]'],['葵','车窗朝海的那边','我刚拿袖口擦了擦车窗，把你寄来的那张对着玻璃一比，站台边上那根柱子正好重在一起。\n零四年三月初搬家那天，铃还在医院。站长替她在蓝凳上摆了一排纸飞机。我坐过三站才明白怎么回事。\n我妈还留着更早的那张托运单。那是零二年暑假，我去东浦舅舅家住，还带了一床被子。\n明明说好了只带一个布袋，车开出去才发现脚边还多了两袋梨。你们那儿有多的坐垫吗？一路颠过来，最底下的两只已经碰青了。'],['修平','招牌的事','跟你商量件事，能把那道裂缝省了吗？老爷子逢人就说是我砸的，这下印在画上，我可真赖不掉了。\n还有，别把这封转给我爸。你们问询处上回回信按的是「回复全部」。']].forEach(([n,t,p],i)=>{if(s[friends[i]])m.push([4+i,n,t,p])})
if(s.ink&&s.meet)m.push([8,'小铃','今天也要下雨吗？','刚才把你找来的画一张张摊在床上，才发现桥那边明明出着太阳，石阶上却在下雨。怪不得我怎么画都画不拢。\n你是不是也数过那六只纸套？第六只是我剪的，剪的时候还不知道会遇到谁，只好写了「按快门的人」。\n广播说今年是最后一届了。那年下雨，后来还补办过吗？'])
if(s.reply)m.push([9,'小铃','借我一场夏祭', (s.reply===1?(s.early?'我去看了外婆的留言，打那么多字，她肯定又把眼镜推到额头上去了。':'我还以为广播里说的是别的镇呢。')+'说起广播，我倒想起医院走廊里那台坏电视了。每回播天气预报，陆地和海都是绿的。':'最想去哪儿呀？从站前那家冰店一直走到桥那头，吃完冰再慢慢走回来，好不好？')+'\n那天雨好大，我连浴衣都穿好了，外婆怕我把后头的结坐扁了，怎么都不肯让我坐下。\n后来大家在电话里说好，明年一定要去的。\n那个……能不能把今年的夏祭借给我一晚上？\n画从右边打开就行，我在靠河那边给你留个位置。'])
if(s.early)m.splice(1,0,[10,'小铃','回你刚才问的事','外婆的字我一眼就认得出来。她每次写我的名字，最后那一点总要拖出去好长。\n我也弄不明白，这封信是怎么寄到你那儿去的呀？我把信纸掀起来，背后就是河堤，刚才有人往上添了一盏灯。你看得见吗？'])
archiveKeys.forEach((k,i)=>{if(s[k])m.push([11+i,fixes[i][6],'东西收到了 · '+fixes[i][0],written20(i)+'\n[cabinet 查看抽屉]'])})
letters15(m);sideLetters(m);sheet21(m)
if(s.sleeve18&&finished())m.push([29,'小铃',s.sleeve18===2?'刚才的事':'我把手洗了',s.sleeve18===2?'我刚才不高兴，铅笔使劲往纸上一戳，戳了个洞。\n我把洞描成小井盖了。你肯定找不到。\n对不起呀。你的左脚底下我垫了两块砖。':'我一直拿左手打字，慢死了。右手刚才往你那边蹭了一下，全是铅笔灰。\n我想起来了。老师让我们两人一组，是怕一个人按不住那么大的纸。'])
if(s.timetable&&restored()>=2)m.push([28,'葵','借一下你们的窗台','等我到站能把东西放你们那儿吗？妈托我带一袋梨，我说自己买得起。她说买得起是我的事，梨是她树上结的。\n我带了两袋。'])
return mailOrder17(m.filter(x=>x[0]!==3||s.r2||s.hello||s.team))}
function inbox(){return (s.ink&&!s.meet?C('gather','修平的邀约'):'')+archiveKeys.map((k,i)=>s[k]?B('chat'+i,(s['say'+i]?'✓ ':'✉ 小铃　')+chats[i][0]):'').join('')+ '<h2>收件箱　/　'+letters().length+' 封</h2>'+mailbox22()+early()}
function early(){return s.guest&&s.first&&!s.ink&&!s.early?C('!early','写给小铃 · 我读到了外婆的通知……'):''}
function mailItem(i){let a=letters().find(x=>x[0]===i);if(!a)return inbox();s['r'+i]=1;if(i===1)s.first=true;if(i===3)s.hello=true;return (i>=11&&i<=14?note(C('chat'+(i-11),'小铃另寄了一封：'+chats[i-11][0])):'')+envelope22(i,a)+thread14(i)+replyPaper17(i)+letterTail(i)+(i>=4&&i<8?links26(i-4):'')+(i===8&&!s.reply?C('!reply1',s.extra?'告诉她那场雨和外婆的通知':'把外婆的留言读给她听')+C('!reply2','问她最想去哪里'):i===9&&!s.end?s.night?B('night','河岸夜市'):little19()+C('!night','好，给我留个靠河的位置。'):early())+'<hr>'+nav('mail 回到收件箱|sent 已发送')}
const tasks={
desk:['综合问询处|神社|车站售票窗口','2006 年|2004 年|2005 年','02','蓝伞最后送到哪儿？|相机是哪年捡到的？','留心蓝伞的最后一次转交。招领启事上写的是去年。','深蓝布伞转到了综合问询处。相机是在 2005 年捡到的。'],
find:['神社|儿童广场|舞台','葵|小铃|美雪','12','2002 年金鱼摊在哪儿？|谁碰掉了糖？','看看 1993 年改道通知，再读小铃 2002 年的旧日记。','摊位在儿童广场，日记里抱怨的是美雪。'],
sugar:['蜜柑|小苹果|山楂串','巧克力|赤糖衣|透明','花生|不加|白芝麻','她不想参加|替外婆看店|错过电车','1121','果子|糖衣|配料|为何误了报名','先算实付的钱，再看哪种糖会染红舌头。报名的事要对照两个人的日记。','小苹果、赤糖衣、白芝麻，正好 120 円。她当天替外婆看店。'],
skywhere:['月见川站|海风站|终点站','蓝凳|站长室|检票口','猫|蝉|燕子','102','站名|等车的地方|屋檐下','旧文章里有颜色和鸟窝。站名还留在旧帖子里。','海风站，蓝凳，燕子。'],
sign:['乙|丙|甲','书|鱼|蛋糕','蛋糕|书|鱼','鱼|书|蛋糕','2101','缸号|左|中|右','找最大的那口干缸，木牌从左往右读。','甲缸，鱼、蛋糕、书。'],
verify:['2002|2003|2004','台风停办|延至九月|转去体育馆','摄影室|医院|神社','101','五个人原本约的是哪一年？|当天发生了什么？|黄本画于何处？','号外写了是否补办，岩田的寄存录写了两本画册的区别。','2003 年，台风停办，医院里画的黄本。']}
const seq={promise:[['修平','铃','美雪','葵','健一'],'24301','从周一到周五，照值日表选作者。','美雪、健一、葵、修平、铃。'],order:[['石阶','金鱼摊','街口'],'120','先看鱼，再过桥，最后才爬高。','金鱼摊、街口、石阶。']}

function task(k){if(k==="order"&&s.labOpen15&&!s.order)return lab15();let z=tasks[k]||seq[k];let i=friends.indexOf(k)
if(k==='find'&&(!s.foundgirl||!s.first))return B(s.first?'&copy':'mail','夏祭百景　／　来稿')
if(i>=0&&!s.team)return B('promise','「放学以后」八月投稿 · 五个人的画稿')
if(k==='promise'&&!s.hello)return B(s.r2?'letter3':'mail','投稿人来信')
if(s[k])return note(B(i>=0?'letter'+(4+i):{desk:'letter1',find:'letter2',promise:'cases',verify:'gather'}[k],i>=0?names[i]+'的回信':{desk:'转信　／　铃',find:'回信　／　山下美雪',promise:'落款　／　河岸夜市',verify:'邀约　／　修平'}[k]))
if(i>=0)return booth16(i);if(k==='desk')return intake16();if(k==='promise')return (s.sleeve18||s.dpromise)?underReply18()+signatures():under18();let actual=study(k);if(actual)return actual;let draft=s['d'+k]||''
return '<div id="quiz" class="box">'+(seq[k]?'<p>夹好的顺序　'+([...draft].map(j=>z[0][j]).join(' → ')||'尚未选择')+'</p><div class="choices">'+z[0].map((x,j)=>draft.includes(j)?'':B('!pick'+j,x)).join('')+'</div>'+B('!undo','↶ 取下最后一张')+B('!clear','清空'):z.slice(0,-4).map((x,i)=>'<b>'+z.at(-3).split('|')[i]+'</b><div class="choices">'+x.split('|').map((a,j)=>B('!choice'+i+j,a,draft[i]==j?'marked':'')).join('')+'</div>').join(''))+'<hr>'+C('!submit','核对并寄出')+'</div>'}
function check(){let k=page,z=tasks[k]||seq[k],solution=seq[k]?z[1]:z.at(-4),d=s['d'+k]||''
if(d!==solution&&friends.includes(k))return refusal16(k,d)
if(d!==solution)return modal('退回的草稿',note(misprint20(k,d,solution))+B('!close','摊开草稿'))
if(k==='sugar'&&!s.wrap16)return refusal16(k,d)
if(k==='sign'&&s.angle16!=='000')return refusal16(k,d)
if(k==="order"&&!s.labDone15){s.labOpen15=true;return render(true)}
s[k]=true;if(k==='promise')s.team=true;if(k==='find')s.apple=true;if(k==='verify')s.ink=true
let i=friends.indexOf(k),dest=i<0?{desk:'letter1',find:'letter2',promise:'cases',verify:'gather'}[k]:'letter'+(4+i)
s.sent??=[];s.sent.push(({desk:'岩田先生，蓝伞和相机是分开登记的。照片从皮套里掉出来了，背面的字也要印吗？',find:'美雪小姐，有人记得您碰掉了一根苹果糖。可以把您画在金鱼摊旁吗？',promise:'铃，你们五个人的名字我都抄下来了。画上那几块空白先别擦，给我留几天行吗？',verify:'岩田先生，黄本上的那一天没办成。这幅画请标成想象图。'})[k]||['美雪，你记得这层糖衣吗？我把八月八日那天的事写在纸袋后头了。','健一，最后那张是铃拍的吧？冲印袋里多装了一份，留给你。','葵，我把站台印在背面。信纸折过两道，拆开的时候当心。','修平，这块招牌留给我印一份吧。上面的鱼还翘着尾巴。'][i])
save();tone(1046,.5);return go(dest)}

function film(){return '<div class="film neg15">'+frames15.map(([im,n,pos],i)=>B('!frame'+i,'<span style="background-image:url(art/'+im+'.webp);background-position:'+pos+'"></span>'+n)).join('')+'</div>'}

function frontDiary(){return '<div>☀　8月15日　晴　　﹏﹏ 🐟</div><h2>明天穿这件去！</h2>'+crop('diary',408,377,786,522,'draw','浴衣草图')+'<p>腰带是阿婆帮我系的，明天可别下雨啊 ♡</p>'+nav('days 其他日记|older 2002年的日记|club 放学以后')}
const owner={older:'diary',found:'town',news:'town',shrine:'town',artist:'town',proof:'town',archive:'town',extra:'town',verify:'town',cases:'town',desk:'town',find:'town',after:'club',work:'mail',out:'photo'}
Object.assign(owner,extraOwner)
for(let k in sites)for(let a of sites[k][1].split('|'))owner[a.split(' ')[0]]=k
owner.work='mail';owner.bbs='bbs'
const daily=['about','days','draw','buddies','guest','diary']
function content(p){return day21(p)+before15(p)+(['cases','cabinet'].includes(p)?page20(p):'')+rawPage14(p)+addition14(p)+after15(p)+postscript16(p)+local17(p)+village18(p)+visit19(p)+local20(p)}
function rawPage14(p){if(p==='compare')return compare15();if(p==='crossover')return journal15();if(p==='postcard')return postal();if(p==='local')return threads();return morning11(p)+more12(p)+(echoPage(p)??normalPage(p))+(p==='oldtrain'?evidence(2):p==='skyold'||p==='stars'?B('tape','◀ 001　没写时间的磁带'):p==='contact'?B('margin','11A　没裁掉的那半格'):'')}
function normalPage(p){
if(p==='yard')return ''
let fresh=special(p);if(fresh!=null)return fresh
if(p==='pairing'&&s.sugar&&!s.pairing&&!s.dpairing)return hand21(0)+help20(0)+wrappers18()
if(archiveKeys.includes(p))return restorePage(archiveKeys.indexOf(p))
if(/^chat[0-3]$/.test(p))return talkPage(+p.at(-1));if(p==='gather')return gather();if(p==='cabinet')return cabinet()
if(p==='register')return s.team&&finished()>=2&&restored()===4&&!s.block15&&!s.register&&!s.night?(page20(p)+(s.tied20?register():'')):register()
if(p==='town')return s.end?town19()+map()+townExtras():front()
if(p==='map')return map()
if(p==='diary')return (s.end?'':home15())+frontDiary()
if(p==='mail')return inbox()+localMail()
if(p==='sent')return entry('已发送',(s.sent||['这台电脑上还没有发信记录。']).join('\n'))+B('mail','收件箱')
if(/^letter\d+$/.test(p))return letterMenu12(+p.slice(6))+mailItem(+p.slice(6))
if(p==='cases')return cases()
if(p==='verify')return verify()
if(p==='desk')return desk14()
if(p==='find')return entry('未发送　／　关于您手里的苹果糖','那张照片上只印出半只木屐，底下写着八月十七日。小铃在背面画了一只捞鱼的纸网。\n[archive 商店街旧剪报]　[older 铃的日记 · 八月十八日]')+task(p)
if(p==='post')return entry('夏祭留言板','今夜想留下些什么？只写进你自己的纪念册。')+'<textarea maxlength="180" id="msg">'+esc(s.msg||'')+'</textarea>'+C('!msg','记下留言')+B('bbs','回掲示板')
if(p==='after')return after()
let [t,txt]=pages[p]||['月见川町','[town 返回首页]']
let pre=p==='draw'?crop('diary',408,377,786,522):p==='film'?film():''
let tail=tasks[p]||seq[p]?task(p):p==='guest'?early():p==='club'?poll():p==='bbs'&&s.msg?'<p>我　'+esc(s.msg)+'</p>':p==='promise'?'':p==='wall'&&s.end?B('after','今早的回复'):''
return pre+entry(t,txt)+tail}
function poll(){return '<div class="choices">'+[...names,'小铃'].map((x,i)=>B('!vote'+i,x+' '+([6,3,5,1,3][i]+(s.vote===i?1:0))+'票',s.vote===i?'marked':'')).join('')+'</div>'+(s.vote!=null?'已经投过啦。修平说再刷票就得重写这一页。':'')}
function render(hold=false){
leave16();leave15()
if(s.reply)s.meet=true
if(s.night&&s.fishSeen&&!Object.hasOwn(s,'nightFish'))s.nightFish=s.fishSeen
play11++;sound.volume=volume17();cancelAnimationFrame(raf);if(pop.open)pop.close()
let old=scrollY;page=location.hash.slice(1)||s.place||'town'
if(Object.hasOwn(Object.prototype,page))page='town';if(!/^[a-z]+\d*$/.test(page))page='town'
if(['night','mask','stall','steps','ema','camera2','bridge','fire','souvenirs'].includes(page)&&(!s.night||s.end))page=s.end?'after':'town'
if(page==='after'&&!s.end)page=s.night?'night':'town'
if(page==='fire'&&!s.shot)page='night'
if(page==='verify'&&s.ink)page=s.end?'after':s.reply?'letter9':s.meet?'letter8':'gather'

if(page==='night'&&s.intro17&&s.greeting18==null)s.greeting18=2
if(page==='guest'&&!s.guest)s.when17=s.register?3:s.team?2:1
if(page==='camera2'&&!ready17())page='night'
if(['extra','artist','guest','proof'].includes(page))s[page]=true
s.place=page
let a=/^(letter\d+|chat\d+|gather)$/.test(page)?'mail':owner[page]||'town',scene=['album','night','mask','stall','steps','ema','camera2','bridge','fire','souvenirs','pond'].includes(page)
document.body.className=scene?'album':a
prepare15();change17(page);track21()
updateLetters();let html=scene?festival():content(page)
app.innerHTML=scene?html:a==='town'?town(html):a==='diary'?diary(html):webShell(a,page,html)
relay11();attention();decorate15();visits14();track26();save();header();scan14();mount21();land14(hold,old);living14()
animateSite();search12();tracking();drawLines();portraitScenes();settle14(cue12);stage12();if(page==='album')panInit();if(page==='camera2'&&(s.zoomPhoto??s.shot)===2)$('frame').querySelector('img').style.transform='scale(1.09)'
ink13();if(page==='pond')pondMotion();waterLights()
if(page==='night'&&s.greeting18||page==='fire'&&app.querySelector('[data-fan]'))drawWorld(app.querySelector('.stage'))
mount15();mount16();mount17();mount18();mount19();mount20();mount22();finish23();finish26();postscript27.mount();document.title=(sites[a]?.[0]||'夏祭百景')+' · 借我一场夏祭';if(!s.intro){s.intro=true;save();welcome14()}
}
window.addEventListener('hashchange',()=>render())
const point=(x,y,id,label)=>hotspot14(id,{stall:'苹果糖与发夹',mask:'狐狸面具',ema:'绘马',bridge:'河灯',pond:'金鱼摊'}[id]||label,x,y,16,20)
function panInit(){atlas23()}
function show(id,t,controls,fx=false){return '<div class="stage">'+pic(id,t.slice(0,12))+(fx?'<canvas id="skyfx"></canvas>':'')+'</div><div class="talk">'+t+'<div class="choices">'+controls+'</div></div>'}
const back=()=>B(s.night&&!s.end?'night':s.end?'after':'fish',s.night&&!s.end?'回夜市':'回去')
const fishNames=['丹顶','赤金','黑尾','小白','花背']
function festival(){
switch(page){
case 'steps':return pause11()
case 'album':return album()
case 'night':return market17()
case 'stall':return show('stall'+pose12(),(s.share?(s.response1===1?'「说好了分一半的，可你那半怎么还没我的大？」':'')+'她悄悄把大一点的那根换给了你。「别转回来了，快接呀。」':s.sweet?'「等一下，两根不一样大。你拿那根给我看看。」':'「那年美雪说赔我一根，今天她带来了两根。一根给你，上面有芝麻，小心牙。」')+(s.pin?'　「'+(s.pin==='金鱼'?'你是不是把我以前写的日记全看了？那篇作文你没看吧？':'先拿手帕包好。等明年头发留长了，我就戴给你看。')+'」':'　隔壁摊子的发饰只够买一枚。'),(s.sweet?(s.share?'':B('^share','两根换着吃')):B('!sweet','接过苹果糖'))+['金鱼','玻璃珠','红绳结','牵牛花'].map((x,i)=>B('!pin'+i,x,s.pin===x?'marked':'')).join('')+back())
case 'mask':return show('mask'+pose12(),s.peek?'小铃没忍住，笑着喊再来一次。这回谁也没忍住，照片只拍到了两双鞋。':s.mask?'「这样像不像修平他爸过来收摊位费？……不像？那换你来！」':'面具底下闷闷地传来一句：「摊位费，交一下。」',(s.mask?(s.peek?'':B('^look','躲到她身后学一次')):B('!mask','把眉毛也皱起来'))+back())
case 'pond':return pondView()
case 'ema':return show('ema'+pose12(),(s.wish?'「你那根绳子松了，我替你打个结。」':'小铃把绘马翻过去写，用胳膊挡得严严实实。「你写你的！」')+'<br><input id="wish" maxlength="45" placeholder="写一个愿望" value="'+esc(s.wish||'')+'">'+(s.wish?note('她把两块牌子的绳子系在了一起。「这样风吹起来就不会敲得人睡不着啦。」'):''),B('!wish',s.wish?'重新系好':'系在树下')+back())
case 'bridge':return show('bank',s.heard?'桥那边也有人喊「在那里」。小铃跑回来，气都没喘匀。「听见啦。你一喊，连放灯的大叔都跟着指。」':s.lamp?'「你帮我盯着点儿，我跑到桥那边去。等两盏都过了木桩，你就喊一声！」':'「你折的灯怎么有点歪？要不咱俩的都歪着，看它们会不会往一边走。」',(s.heard?'':B(s.lamp?'^call':'!lamp',s.lamp?'在那里！':'把两盏灯交给放灯人'))+back())+railing()
case 'camera2':return '<div class="talk">健一把相机交给你。「这次我也要站进去。」　'+B('^change',s.outtake?'看站好的那张':'逗大家笑一下')+B('!wide','全景')+B('!near','靠近一点')+B('!flash','按下快门')+B('/two',s.say1===2?'照约好的，数到二':'数到二就拍')+back()+'</div><div class="stage" id="frame" style="border:8px solid #080b0e">'+pic(s.outtake?'laugh':'group','五个人的合影')+'</div><div class="talk">'+(s.shot?(s.shy17?'健一　「三呢？」　铃把手掌摊开。「三在我这儿。」':s.kept?'美雪　「修平！说了多少次，别在我背后比耳朵！」':'「让我看看。嗯，五个人。健一也没闭眼睛。」')+'　'+(!!s.outtake!==!!s.kept||(s.zoomPhoto??s.shot)!==s.shot?B('^album','看已拍的照片'):'')+C('fire','沿河去看花火'):'小铃　「美雪别踮脚了，我看得见！」')+'</div>'
case 'souvenirs':return pocket23()
case 'fire':return finale()
}}
function memories(){return [s.sweet&&'苹果糖的竹签，还留着',s.pin&&'发饰 · '+s.pin,s.mask&&'小铃扮狐狸时的笑脸',s.nightFish&&'纸网 · '+fishNames[s.nightFish-1]+(s.free?'，已经游回去了':''),s.wish&&'绘马 · '+esc(s.wish),s.lamp&&'挨在一起的两盏河灯',s.shot&&(s.kept?'五个人笑作一团的那张':'五人合影')].filter(Boolean).map(x=>'<p>✽ '+x+'</p>').join('')||'衣兜里还有几个硬币。'}
function finale(){
if(s.hush17)return silence17()
if(s.sky19)return sky19()
if(s.view18)return shutter18()
let lines=[s.saw19&&(s.swatch19||s.fan18)===2?'「还是你画的燕子好看，我一画，尾巴就成了剪刀。」':s.saw19&&s.swatch19===3?'「快看，河里那个月亮给船压扁了！」':s.nightFish?'「你看，像不像刚才'+(s.free?'放回去':'捞到')+'的那条金鱼？」':'「右边那朵，像不像我扇子上画的金鱼？」',memory26(),rainMemory17(),s.ice15&&iceLine15(),s.sleeve18===2&&'「下次我一定记得，先画鞋，再画水坑。」',s.handle14&&'小铃把伞往你胳膊上一挂。「明天还给外婆的时候，记得把那条鱼理到外面来。她手伸进伞架，摸到尾巴就认得了。」',s.lastRest===2&&'「还剩一瓣，给你包在手帕里了。别跟钥匙放在一起。」',s.offer18===1&&'「葵说你们办公室的梨可以吃。你给我挑个小的，明早我来拿。」',s.offer18===2&&'「真的是你叫修平去接葵的？她说从车窗就看见那条大木鱼了。」',s.replySong&&(ready21()?'她翻过你的手，在手背上又敲了一段。「窗上那三下归你。桥上这段归我。」':'烟花停了一会儿。她在你手背上敲了几下，和桥边约好的一个音也没差。'),s.sketch&&(s.response0===1?'「你签名的地方，我也签了。隔着纸，咱们的名字刚好写到一块儿了。」':s.response0===2?'「鼻尖上那一点还在吗？拍照的时候你怎么不提醒我呀。」':'「我把你画的那张也夹进相册了。明天记得对着光看，背面还有一张呢。」'),s.response2&&'头一朵花还没开完，小铃就使劲拍起手来。葵从人群那头回过脸，冲你们两个直笑。',s.sweet&&!s.share&&'「那根糖怎么偏偏你咬过的地方甜呀？刚才你转身放相机，我偷偷尝了一口。」',s.pin&&'「买的那枚'+s.pin+'，回去以后我画给你看。嗯……就画在你这张照片背面。」',s.mask&&'「刚才我学修平他爸，修平笑得差点把摊子掀了。你看见没？」',s.wish&&'「我才没偷看你许什么愿呢，我就数了一下，一共'+Array.from(s.wish||'').length+'个字。」',s.heard?'「刚才那个小孩还在学你呢。他爸问他鞋掉哪儿了，他指着河说，在那里！」':s.lamp&&'「过桥以后，我们那两盏小灯还挨在一起呢。」',...chats.filter((x,i)=>s['say'+i]).map(x=>'「'+x[4].replace(/[「」]/g,'')+'」'),s.stamps===63&&'「你把印帐借我瞧瞧……咦，这个蛋糕卷是小雪刻的吧，边上还沾着面粉呢。」',s.receipt&&'「明早去拿'+cakes[s.receipt-1][0]+'，别忘了问小雪要冰袋。她一忙就忘，化了还赖天气。」',s.response3&&'「明天路过车站，帮我看看那只猫。它睡着了就算了，不必叫它。」',s.early&&'「外婆小时候就不肯用橡皮。她写错字，能把错字画成一只鸡。」','「今天好像过得特别快。以前每次放暑假，第一天晚上我就开始算还剩多少天。」',s.keep16===2?(s.guest15?'小铃写到一半，把纸套搁到你膝盖上。「你来写最后一笔。嗯，这下是咱们两个人的字了。」':'「按快门的人……好长。」最后那个字，只好写在封口的折角上。'):s.keep16===1?'「八月十九日。」她又看了一眼手表，把纸套往怀里一收。「赶上啦。」':'「算着算着，就要开学了。」','她用扇子替你扇了两下。石阶上有人喊：「铃，回家啦。」','「这次健一也拍进去了。照片洗出来，记得给自己留一张。」'].filter(Boolean)
return closing13(lines)}
function after(){return dawn17()+'<details class="morning17" '+(s.fold17?'open':'')+'><summary>机房的电脑还开着　／　八月二十日</summary>'+entry('放学以后 · 一条新留言',`修平　2006/08/20　09:13
下午三点，神社石阶下碰头。说好了啊，迟到的请客。
我妈非让我再发一遍。
美雪　09:21
能换个地方吗？我得拎着个蛋糕爬那么多级台阶啊？
葵　09:28
我去接你吧。我妈还要我带一袋梨过去，谁能来替我拎一段？
健一　09:40
我骑车去，梨搁车筐里。谁来帮我拿三脚架？
修平　09:42
等一下，谁把我爸的店名又改成全鱼宴了？
[diary 小铃的首页]　[wall 从前的留言]`)+B('register','岩田工房　／　我的版画')+B('crossover','铃的剪贴簿')+ (s.offer18===1?entry('窗台　／　三浦','有只小梨滚到桌底下去了。我捡起来一看，上头拿圆珠笔写了个铃字。'):s.offer18===2?entry('车站　／　葵','昨晚修平扛着木牌来接我。月见川站大概第一次有人举那么大的接站牌。'):'')+entry('问询处　08:23','三浦　／　[desk 那把伞的主人来过了。]')+'<div class="after11"><small>8 月 20 日　｜　今天更新过的收藏</small><br>'+openBook19()+'<p>'+B('diary','小铃的主页　／　夹了一张相片')+'</p></div>'+sketchPreview()+stampMemory()+memories()+(s.msg?'<p>你的留言　'+esc(s.msg)+'</p>':'')+C('!export','保存照片')+B('!revisit','重游画中那一晚')+B('town','回到官网')+'</details>'+'<div class="end17"'+(s.open17?'':' hidden')+'>借我一场夏祭　·　完<br><small>abc studio　／　谢谢你替他们按下快门。</small><div>'+postscript27.tail()+'</div></div>'}
function group(){return '<div class="printout"><div style="overflow:hidden"><img src="art/'+(s.kept?'laugh':'group')+'.webp" style="transform:scale('+(s.shot===2?1.09:1)+')" alt="五人合照"></div>月见川　2006.8.19　摄影 / 你</div>'}
function settings(){modal('本机存档',settings23());postscript27.settings();$('restore').onchange=async e=>{try{let r=JSON.parse(await e.target.files[0].text());if(r.game!=='tsukimi1'||!r.s||Object.entries(r.s).some(([k,v])=>(k==='spool'&&!/^[0-9]{0,4}$/.test(v)||k==='take'&&!/^[0-4]{0,8}$/.test(v)||k==='replySong'&&!/^[0-4]{3,8}$/.test(v))||k==='view12'&&(!Number.isInteger(v)||v<0||v>3)||!valid26(k,v)||!valid21(k,v)||!valid20(k,v)||!valid19(k,v)||!valid18(k,v)||!valid17(k,v)||!valid16(k,v)||!valid15(k,v)||!valid11(k,v)||!Object.hasOwn(safeKeys,k)||typeof v!==safeKeys[k]||(k==='sent'&&(!Array.isArray(v)||v.some(t=>typeof t!=='string'||/[<>&\[\]]/.test(t))))||typeof v==='string'&&((k==='sketch'?!/^[01]{2048}$/.test(v):k==='words12'?v.length>60:k==='visited15'?v.length>4096:v.length>300)||!['guest15','guestDraft15','msgDraft15','wishDraft15','memo14'].includes(k)&&k!=='words12'&&k!=='msg'&&k!=='wish'&&/[<>"'&]/.test(v))))throw Error();if(confirm('用这份进度替换当前存档？')){stop17();strokes.length=0;s=r.s;reset15();deck=[];turned=[];matches=[];moves=0;if(s.reply)s.meet=true;positions14={};back14=false;scrollPos=.5;save();music();go(s.place||'town')}}catch{modal('没有读入','请使用本作下载的进度文件。')}}}
const safeKeys={}
for(let k of 'intro desk first foundgirl find apple hello team promise extra guest artist proof early ink night end slow free mask sweet lamp audio hide sugar order skywhere sign'.split(' '))safeKeys[k]='boolean'
for(let i=0;i<15;i++)safeKeys['r'+i]='number'
for(let k of 'visits hits yr zoom reply vote shot line catch fishSeen'.split(' '))safeKeys[k]='number'
for(let k of ['place','pin','wish','msg',...Object.keys(tasks).concat(Object.keys(seq)).map(k=>'d'+k)])safeKeys[k]='string'
safeKeys.nightFish='number';safeKeys.practiceFree='boolean';safeKeys.verify='boolean';safeKeys.fit=safeKeys.meet='boolean';for(let i=0;i<4;i++)safeKeys['say'+i]='number';safeKeys.sent='object'
for(let k of archiveKeys){safeKeys[k]='boolean';safeKeys['d'+k]='string'}
safeKeys.dx=safeKeys.dy='number';safeKeys.register='boolean'
function download(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function exportPhoto(){let im=new Image();im.onload=()=>{let c=document.createElement('canvas');c.width=1600;c.height=1070;let g=c.getContext('2d');g.fillStyle='#fffbee';g.fillRect(0,0,1600,1070);let f=s.shot===2 ? .917 : 1;g.drawImage(im,im.width*(1-f)/2,im.height*(1-f)/2,im.width*f,im.height*f,35,35,1530,861);g.font='35px serif';g.fillStyle='#372f28';g.fillText('月见川　2006.08.19　　'+(s.wish||'借我一场夏祭'),60,995,1480);try{c.toBlob(b=>download(b,'月见川合影.png'))}catch{let a=document.createElement('a');a.href=im.src;a.download='月见川合影.webp';a.click()}};im.src=s.kept?'art/laugh.webp':'art/group.webp'}
function act(a){
if(a==='!gift27')return postscript27.gift()
if(a==='!letter27')return postscript27.ending()
action17=a;
if(a.startsWith('g:'))return action21(a.slice(2))
if(a.startsWith('w:'))return action20(a.slice(2))
if(a.startsWith('#'))return route19(a.slice(1))
if(a==='!next'&&page==='fire'&&s.sky19){s.sky19=false;s.clip19=0;s.skip19=false;return render()}
if(a==='!flash'||a==='!revisit'||a==='!night'){s.sky19=false;s.clip19=0;s.skip19=false;s.held19=false;s.saw19=false;delete s.seat19}
if(a==='fire'&&!s.line&&!s.hush17&&!s.view18&&s.shot){s.sky19=true;s.clip19=0;s.skip19=false;save()}
if(a.startsWith('='))return input18(a.slice(1))
if(a==='!finish'&&page==='fire'&&!s.hush17){if(!s.view18){s.view18=true;s.pose18=0;effect17('^tile');return render()}return}

if(a.startsWith('/'))return act17(a.slice(1))
if(a==='camera2'&&s.night&&!s.end&&!ready17())return waiting17()
if(a==='!flash'&&page!=='camera2')return
if(a==='!flash'){if(!mark17)s.shy17=false;mark17=false;delete s.keep16;s.view18=false;s.flip16=false;s.open17=false;s.hush17=false}

if(a==='!music')queueMicrotask(soundscape17)
if(a==='!erase')queueMicrotask(soundscape17)
if(['!mask','!sweet','!lamp','@stay','!fish','!flash','!press',':dip',':punch','!submit','!fix',':snap','^share'].includes(a)||a.startsWith('^tile')||a.startsWith('!fish'))effect17(a.startsWith('!fish')?'!fish':a)
if(a==='!submit'||a==='!fix'||a.startsWith('!choice')||a.startsWith('^tile'))cue16=a
if(a.startsWith(':'))return act16(a.slice(1))
if(a.startsWith('$'))return do15(a)
if(a.startsWith('&'))return paperAction14(a)
cue12=a
if(a.startsWith('%'))return do12(a)
if(a==='mail'&&page!=='mail'&&!/^letter\d+$/.test(page)){filter12=0;query12=''}
if(a==='!erase'||a==='!save'){filter12=0;query12='';threadQuery=''}
if(a.startsWith('@out')){let n=+a.at(-1),k='d'+page;s[k]=page==='timetable'&&n===0?'':s[k].slice(0,n)+s[k].slice(n+1);return render(true)}
if(a.startsWith('@omit')){let n=+a.at(-1);s.dpromise=s.dpromise.slice(0,n)+s.dpromise.slice(n+1);return render(true)}
if(a.startsWith('@'))return echoAction(a)
if(a.startsWith('^'))return customAct(a)
if(a==='~clip')return references(page)
if(a.startsWith('~'))return localAction(a)
if(!a.startsWith('!')){if(a===s.pinned15&&a!==page)returning15=true;return go(a)}
if(a==='!fit'){let draft=$('wish')?.value;s.fit=!s.fit;render(true);if($('wish'))$('wish').value=draft??'';return}
if(a.startsWith('!say')){let i=+a.at(-2),j=+a.at(-1);s['say'+i]=j+1;s.sent??=[];s.sent.push(chats[i][2][j]);return render()}
if(a.startsWith('!meet')){if(a!=='!meet2')return modal('时间撞上了',['修平今晚得帮家里清点。','美雪还在烤泡芙。','','健一回去洗照片了。'][+a.at(-1)]);s.meet=true;s.sent??=[];s.sent.push('明天下午三点，还是神社下面。修平，记得留一张凳子给带蛋糕的人。');save();return go('letter8')}
let d='d'+page
if(a==='!fix'){let i=archiveKeys.indexOf(page),z=fixes[i]
if(i===3&&s[d]!==z[4])return ledgerError16()
if(s[d]!==z[4])return modal('还对不上',note((s[d]||'').length!==z[4].length?'袋口还张着，橡皮筋也松松的。':['有页画稿上的妖怪还没画完，顺序接不上。',negativeMismatch26(s[d]),'站里把收件联退了回来，时间对不上。','修平给退回来了，罐里的钱跟账面差了一截。'][i])+B('!close','再看看'))
if(i===2&&!s.depart16){cue16="punch";s.depart16=true;return render(true)}
s[page]=true;save();return go('letter'+(11+i))}
if(a.startsWith('!view')){let y=a.slice(5);return modal(y+' 年原稿',pic(y))}
if(a.startsWith('!align')){let i=+a.at(-1);s.dx=Math.max(-6,Math.min(6,(s.dx??3)+[-1,1,0,0][i]));s.dy=Math.max(-5,Math.min(5,(s.dy??-2)+[0,0,-1,1][i]));return render(true)}
if(a==='!auto'){s.dx=s.dy=0;return render(true)}
if(a==='!press'){if(s.dx!==0||s.dy!==0)return modal('印版偏了','桥栏杆印出了两道影子。岩田把纸揭起一角，墨线还湿着。');s.block15=true;save();return render(true)}
if(a.startsWith('!choice')){if(page==='sugar'&&a.at(-2)!=='3')s.wrap16=false;let keyboard=document.activeElement?.dataset?.do===a&&document.activeElement.matches(':focus-visible');let i=+a.at(-2),v=(s[d]||'').padEnd(tasks[page].length-4,'-').split('');v[i]=a.at(-1);s[d]=v.join('');render(true);if(keyboard)Array.from(app.querySelectorAll('#quiz [data-do="'+a+'"]')).at(-1)?.focus({preventScroll:true});return}
if(a.startsWith('!pick')){
let q=archiveKeys.indexOf(page),v=s[d]||''
if(q>=0){
 if(v.length>=fixes[q][4].length)return modal('没有空位了','点一下已经放好的那项，就可以把它取下来。')
 
}
s[d]=(s[d]||'')+a.at(-1);return render(true)}
if(a.startsWith('!vote')){s.vote??=+a.at(-1);return render(true)}
if(a.startsWith('!frame'))return negative15(+a.at(-1))
if(a.startsWith('!year')){s.yr=Number(a.slice(5));s.zoom=1;scrollPos=.5;return render(true)}
if(a.startsWith('!pin')){s.pin=['金鱼','玻璃珠','红绳结','牵牛花'][+a.at(-1)];return render(true)}
if(a.startsWith('!fish')){rustle(880,.35,.13);s.catch=s.fishSeen=Number(a.at(-1))+1;if(s.night&&!s.end){s.nightFish=s.catch;s.free=false}else s.practiceFree=false;tone(1160,.3);return render(true)}
switch(a){

case '!submit':return check()
case '!clear':s[d]='';break
case '!undo':s[d]=(s[d]||'').slice(0,-1);break
case '!start':s.audio=true;music();save();return go('desk')
case '!music':tune++;play11++;app.querySelector('.reel')?.classList.remove('playing');if(app.querySelector('.monitor11'))app.querySelector('.monitor11').textContent='';{const panel=app.querySelector('.radio22.playing22');if(panel){clearTimeout(panel.timer22);panel.classList.remove('playing22');panel.style.removeProperty('--track');$('radio').textContent='SIDE A　　0:00'}}s.audio=!s.audio;save();music();return header()
case '!save':return settings()
case '!backup':return download(new Blob([JSON.stringify({game:'tsukimi1',s})],{type:'application/json'}),'夏祭进度.json')
case '!erase':if(confirm('抹去本机的故事进度，重新开始？')){strokes.length=0;deck=[];turned=[];matches=[];moves=0;positions14={};back14=false;scrollPos=.5;s={};reset15();save();music();go('town')}return
case '!book':return book()
case '!close':return pop.close()
case '!map':return zoom14()
case '!early':s.early=true;s.sent??=[];s.sent.push('我读到外婆的留言了。小铃，你现在在哪儿？');save();return go('letter10')
case '!msg':s.msg=$('msg').value.trim();delete s.msgDraft15;if(!s.msg)return modal('还没写字','写上几句再留吧。');save();return go('bbs')
case '!reply1':case '!reply2':s.reply=Number(a.at(-1));s.sent??=[];s.sent.push(s.reply===1?(s.extra?'我看了号外，也看到了外婆的通知。我还在这儿。':'外婆说，你花了很多时间做这个地方。她没动过它。我是从那里认出你的。'):'小铃，今年是最后一次了。你最想去什么地方？');save();return go('letter9')


case '!bridge':return modal('月见桥','八三年的公共汽车如今过不去了。'+B('archive','查看渡口旧事'))
case '!stalls':return modal('挤在一起的屋台','捞鱼的地方能闻到甜味。'+B('cake','去甜品铺'))
case '!girl':return fan14()
case '!plus':s.zoom=Math.min(3,(s.zoom||1)+.5);break
case '!minus':s.zoom=Math.max(1,(s.zoom||1)-.5);break
case '!night':case '!revisit':if(s.end){s.walked=1;s.outtake=!!s.kept;s.zoomPhoto=s.shot||1}if(!s.night){s.nightFish=0;s.greeting18=0}s.catch=0;s.night=true;s.view18=false;s.end=false;s.line=0;s.more13=0;s.hush17=false;music();save();return go('night')
case '!slow':s.slow=!s.slow;break
case '!free':rustle(760,.4,.1);if(s.night&&!s.end)s.free=true;else s.practiceFree=true;s.catch=0;break
case '!mask':s.mask=true;break
case '!sweet':s.sweet=true;break
case '!lamp':manual13=null;pierStart=performance.now();rustle(640,1.2,.12);if(s.lamp)return modal('桥下','先出来的是两盏叠在一块儿的灯。「那就算平手啦。」'+back());s.lamp=true;break
case '!wish':if(!$('wish').value.trim())return modal('空白绘马','她把铅笔递过来。');s.wish=$('wish').value.trim();delete s.wishDraft15;break
case '!near':case '!wide':s.zoomPhoto=a==='!near'?2:1;return render(true)
case '!flash':s.line=0;s.more13=0;s.shot=(s.zoomPhoto??s.shot)===2?2:1;s.kept=!!s.outtake;s.zoomPhoto=s.shot;render(true);if((s.zoomPhoto??s.shot)===2)$('frame').querySelector('img').style.transform='scale(1.09)';if(!calm13())$('frame').animate([{opacity:0},{opacity:1}],480);return
case '!more13':s.more13=(s.more13||0)+1;break
case '!next':s.line=(s.line||0)+1;s.more13=0;break
case '!finish':s.hush17=false;s.view18=false;s.catch=0;s.walked=0;s.end=true;save();music();return go('after')
case '!export':return exportPhoto()
}
render(true)}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(!b)return;if(s.audio&&tone.a?.state==='suspended')tone.a.resume().catch(()=>{});if(s.audio&&sound.paused&&!gap20&&!b.dataset.do.startsWith('~')&&b.dataset.do!=='!music')music();if(/^(?:!choice|!pick|!undo|!clear|!align|:train|:time|:word)/.test(b.dataset.do)&&!b.dataset.do.startsWith('~key')&&!b.dataset.do.startsWith('@')&&!['!next','!more13','!finish','!flash','!mask','!sweet','^share','!wish','^look','!lamp'].includes(b.dataset.do))tone();act(b.dataset.do)})
sound.onplaying=()=>header()
