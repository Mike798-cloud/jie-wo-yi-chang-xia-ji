// 町内通信、各家小站与夏祭以外的日子
const extensions={
 cake:'cakes 本月甜点|orderbook 预订笺|recipe 店长挂历',
 photo:'contact 散步相簿|backs 袋背记事',
 fish:'species 金鱼手册|fishletter 养主来信|cost 零钱本',
 sky:'stars 星星电台|room 四叠半|oldtrain 旧时刻表',
 club:'arcade 机房游戏|drafts 缓存|booklet 开店守则',
 bbs:'threads 町内茶水间',town:'tour 观光案内',diary:'doodle 我的画板|letters 给未来的信',
 mail:'address 通讯录'}
for(const [k,v] of Object.entries(extensions)){
 sites[k][1]+='|'+v
 for(const part of v.split('|'))owner[part.split(' ')[0]]=k
}
Object.assign(owner,{pass:'tour',tour:'tour',shrine:'tour',harbor:'tour',inn:'tour',sea:'tour',skycat:'sky',catlog:'photo',local:'bbs'})
sites.tour=['月见川町观光协会','tour 旬之旅|harbor 散步路线|sea 电车一日游|inn 住宿手帖|shrine 月见川神社|pass 纪念章']
const stamps=[['cake','卷','三日月','cakes','选一件甜点写在笺上'],['photo','猫','森川','contact','翻完健一的四张选片'],['fish','鱼','田中屋','species','认认黑眼睛的那尾鱼'],['sky','星','小葵','stars','在窗边听完那段旋律'],['club','放','放学以后','arcade','在机房翻出四对图案'],['tour','月','神社','shrine','在树下求一次签']]
function stamp(i){s.stamps=(s.stamps||0)|(1<<i);save();tone(884,.38)}
function hasStamp(i){return !!(s.stamps&1<<i)}
const imprint=i=>hasStamp(i)?B('pass',seal22(i)+'<span>'+stamps[i][2]+'印</span>','mark22'):''
// 时间写在帖子上。首行是版别和标题，末尾每项都是一篇原帖或跟帖。
const threadList=[
['生活','一百円收一只落单的轮子',
 ['19 09:17','坡下洗衣店','就洗衣篮底下那种，灰的，巴掌大。铺里有一只没了，今早我妈推着三只轮子就下坡去了，幸亏底下有人扶了一把。'],
 ['19 09:26','卖五金的','门帘底下倒是卡着一只，闻着一股洗衣粉味，你过来看看？'],
 ['19 10:48','坡下洗衣店','是我家的，谢谢大叔！'],
 ['19 11:02','坡下洗衣店','刚才又叫我儿子拆走了，说要给纸箱车装方向盘。现在坐在门槛上跟我要那一百円。']],
['问路','哪儿能借打气筒？',
 ['19 08:32','骑到这里','从旧海风站一路推过来的，修车铺门口怎么挂的全是裙子？'],
 ['19 08:34','大森布店','你到我家了呀，往里头喊一声，修车的是我弟弟。'],
 ['19 08:57','骑到这里','打好了！大森阿姨，缝裤脚的钱我压在你那盒扣子底下了。']],
['吃喝','刨冰上的红糖水怎么调',
 ['19 06:51','西町二丁','明天幼儿园义卖要二十杯。闺女跟老师说我会做，我刚知道……'],
 ['19 07:20','三日月值班','来店里拿吧，我们上回买多了两瓶草莓糖浆，还没开封。'],
 ['19 08:05','西町二丁','那我中午去，瓶子要还的吧？'],
 ['19 10:23','三日月值班','不用，带个结实点的袋子。']],
['生活','想借《火星洗衣店》最后一本',
 ['18 21:14','过桥的猫','还差一本就看完了，租书店今天居然没开。先说好，谁也别告诉我袜子是谁染红的！！'],
 ['18 23:49','小葵','我有，你明天在家吗？']],
['闲聊','南坡早上做操的几位请进',
 ['18 06:02','南坡','五点二十就开始吹哨，能不能晚半个钟头？我家小的刚哄睡着。'],
 ['18 11:42','三浦','哨子是我吹的，对不住啊。明天我们上河堤去。']],
['摄影','冲过的胶卷还能再拍吗',
 ['18 14:36','小早川','外甥拿空片轴对着海拧了半天，回家问我要鲸鱼的照片。这可怎么洗？'],
 ['18 18:22','K','把他带过来吧，我拿两张废相纸给他画。'],
 ['19 08:13','小早川','他挑了那张小的，昨晚睡觉还压在枕头底下。谢谢健一！']],
['吃喝','有谁买过桥头那家的蓝色刨冰',
 ['17 19:23','海鸟','吃了一半舌头怎么成绿的了？'],
 ['17 19:25','美雪','你先喝橘子汽水了吧？'],
 ['17 19:27','海鸟','……嗯'],
 ['17 19:40','美雪','我昨天是紫的，之前吃了两颗葡萄味的糖。']],
['生活','星期一抬钢琴，还缺两个人',
 ['17 12:10','音乐教室','早上八点在教室门口碰头，搬去隔壁新教室。中间有八级台阶，午饭我管。'],
 ['17 12:45','田中','门量过没？上回我家那扇门拆下来装回去，到现在还关不严。'],
 ['17 15:37','音乐教室','量过啦。这次连楼梯拐角都量了。'],
 ['18 22:09','田中','算我一个。']],
['问路','旧站的蓝凳子还在吗',
 ['17 09:11','电车迷63','想带小孩去盖章，手里那本是前年夏天买的，上面写着印台在长凳旁边。'],
 ['17 10:26','观光协会','旧站停用以后，凳子和印台都搬到商店街了。请从南口进来，千万别走铁道。'],
 ['19 09:23','电车迷63','盖到了，谢谢！']],
['生活','游泳课丢了袋子的请到值班室领',
 ['16 15:28','家长会','蓝底白鲸鱼，带子上打了个结。里面有泳裤、三只袜子，还有个装小螃蟹的饭盒。螃蟹我先换到桶里了。']],
['闲聊','桥下那只猫到底有几条领巾',
 ['16 18:51','阿夏','早上看还是红的，傍晚就换了条黄的。'],
 ['16 19:04','K','有两只。仔细看尾巴，末端打弯的是弟弟。']],
['摄影','想拍爸爸打瞌睡',
 ['16 11:13','文具店','去年的相册里唯独少了他午睡的样子，每次我一拧镜头盖他就醒。'],
 ['16 22:07','K','先摘了盖子再进屋啊。'],
 ['17 07:29','文具店','有道理。']],
['吃喝','今天只做十份南瓜定食',
 ['15 08:25','海风亭','早起切南瓜伤了手，今天厨房只有我先生一个人。来吃午饭的各位，烦请先打个电话。'],
 ['15 11:18','海风亭','已经卖完了，多谢大家。']],
['生活','有没有人捡到米黄色的右手手套',
 ['15 16:45','西堤','手背上绣了只松鼠。今天翻箱子才发现少了一只，大概是去年冬天落在候车室了。']],
['问路','末班车上能带鱼吗',
 ['15 19:44','第一次来','孩子捞了一条鱼，换水的罐子比他头还大，抱上车要紧吗？'],
 ['15 19:56','站务员','盖子拧好就行。进站走最右边那道闸，宽一点。'],
 ['15 20:34','第一次来','上车了，多谢！他刚才还问要不要给鱼也买张票。']],
['闲聊','小时候觉得烟花像什么？',
 ['14 22:18','路灯下','我说像海胆，外公说像剥了一半的橘子。'],
 ['14 22:26','小松','蒲公英，刚吹散的时候。'],
 ['15 07:44','文具店','我们家老大一口咬定那是炒锅。'],
 ['16 16:22','路灯下','问过了！我外公也记得那年有一朵特别像炒锅的。']],
['吃喝','一箱白桃换两张唱片',
 ['14 11:21','八百屋','皮上碰出一点印子，切开吃没问题。店里的两张唱片快听腻了，谁家有闲的？'],
 ['14 12:53','葵','摇滚行吗，我妈说只要能拿走，桃子也不用给。'],
 ['14 13:02','八百屋','行，别太重的，店里喇叭有点破。']],
['生活','暑假观察日记求救',
 ['14 07:08','豆芽','替同桌照顾的牵牛花第一天就开了，剩下二十天写什么啊？'],
 ['14 09:11','西町二丁','拿根线比比看，蔓每天能长多少。'],
 ['14 09:15','豆芽','谢谢！！刚量完发现它绕到隔壁阳台去了。']],
['闲聊','邮局门口怎么排了这么多人',
 ['13 08:48','松子','今天有新邮票吗？'],
 ['13 08:52','邮局窗口','队尾排到我们门口了，前头是卖鸡蛋卷的。'],
 ['13 09:06','松子','哦，那我也排去。']],
['摄影','照片右边有一条橙色的光',
 ['13 15:32','河岸出租船','昨天在船上拍夜景，每张右边都有，镜头我擦过了。'],
 ['13 18:04','K','叔，底片带来我看看，可能是后盖漏光。'],
 ['16 10:34','河岸出租船','修好了，果然是后盖。修理钱明天给你爸送去。']],
['问路','礼拜天有船吗',
 ['13 10:20','青豆','听说渡口又开了，打算从南岸坐船到神社。'],
 ['13 12:11','船屋','开的是老渡船的展览，船不下水了。过河请走月见桥。']],
['生活','收音机找回来了',
 ['12 20:33','山顶','前两天落在神社那台，已经拿回家了。换电池的那位朋友，谢谢你，旧电池也收到了。']],
['吃喝','便当盒拿错了',
 ['12 12:06','舞台组','蓝盖，白布包的。我太太说今天装的是饭团，手上这盒只有黄瓜。'],
 ['12 12:09','电工组','我这盒有张纸条，叫我回家顺路买酱油。是你的吧？'],
 ['12 12:10','舞台组','别动，我过去。'],
 ['12 12:12','舞台组','纸条也给我留着啊。']],
['闲聊','往年的灯笼还有吗',
 ['12 09:46','真知','去年女儿画的那一盏应该挂在第三根杆子上。今年能买回来留作纪念吗？'],
 ['12 16:55','执行委员','明天来活动室认一认吧，刚翻到一盏画着长耳朵金鱼的。'],
 ['13 14:07','真知','领回来了！回家一问才知道，原来她画的是我。']]]

function threads(){
let cats=['全部','生活','问路','闲聊','摄影','吃喝'],filter=s.category||0
return '<div class="lookup12"><label>检索旧帖　<input id="find12" type="search" placeholder="正文、网名、跟帖"></label><small id="hits12"></small>'+B('%reset','清除')+'</div><div class="boardnav">'+cats.map((v,i)=>B('~cat'+i,v,i===filter?'marked':'')).join('')+'</div><div class="bbslist">'+threadList.map(([cat,t,first,...replies],i)=>filter&&cats[filter]!==cat?'':'<div><small>['+cat+']</small>'+B('topic'+i,t,s['seen'+i]?'was':'')+'<time>'+first[1]+'　8/'+first[0].slice(0,2)+'<em>'+replies.length+' 回</em></time></div>').join('')+'</div>'
}
for(let i in threadList)owner['topic'+i]='bbs'
function topic(i){return post12(i)}
Object.assign(pages,{
tour:['八月小旅行　月见川町','出月见川站，沿着往海边去的小路走，左手边一排老房子就是商店街。赶在上午十一点以前来，能闻到三日月烤蛋糕的香味。\n[harbor 步行半日]　[sea 搭慢车]　[inn 找一间能听见海的房间]　[pass 领取集章册]'],
harbor:['散步地图　早市至旧渡口','早上七点前到鱼市，能赶上第一批渔船卸货。木箱里的冰化得快，满地都是水，记得穿双不怕湿的鞋。沿岸往下游走，门上还贴着「上船」的那家旧船屋，如今卖热茶。\n九点左右从商店街折返，正赶上[cake 三日月]把切下来的蛋糕边装袋。再过两家就是[fish 田中屋]，八月十九日是店里最后一天营业。\n[contact 旧站散步相簿]里的长凳如今搬到了布店门口，走累了可以坐一坐。'],
sea:['车票 / 普通列车一日游','以前在海风站下车，从站长那里借一支铅笔，花一下午画列车也没人催。车站撤了以后，海边的老伯还照旧在六点去那里收报纸。\n从月见川乘普通车到东浦，去山上的公园吃便当。回程坐靠海一侧，过第三条隧道时看窗外，只要天够亮，就能看到留在岩壁上的白色灯塔。\n[traffic 祭典当天返程]　[sky 葵的车窗日记]'],
inn:['町内两家老旅店','杉屋　桥北小路第三家，共有六间和室，浴室共用。早饭供应白粥、烤鱼和玉子烧。八月十九日客满。\n潮声馆　渔港旁的小旅馆，临海的房间都在二楼。骑车来的客人可把车停在后院，打气筒挂在棚子底下。\n两家旅店均备有浴衣，订房请直接致电柜台。'],
room:['搬家第三个月 / 雨','从窗户到门，认真走要七步。今天一边刷牙一边走只走了六步，因为门口多了个纸箱。妈妈又寄东西来了。\n报纸包了几颗柠檬，糖罐里装着针线，最下面是我的旧枕套。她在电话里说只是拿来塞缝，怕玻璃罐子碎。可枕套明明都洗好、烫平了，叠起来还有我家那股洗衣粉味儿。\n跟她通了二十三分钟电话。挂了才发现我那头一句话也没说，全在听她讲阳台的南瓜。\n[skycat 晚上十一点半 · 补记]'],
skycat:['今晚听到楼下有人叫我的名字','去窗边探了两次，才知道新邻居收养的猫也叫葵。它每晚十一点半出去，十二点才肯回家。\n有一次我在楼上替它应了声「来啦」。邻居大叔站在路灯底下，把手里的小鱼干举得老高。后来见了面谁也没提。\n[stars 睡不着就听一小段]'],
fishletter:['给田中家的明信片','去年捞回去的小鱼已经比弟弟的手掌还大了。弟弟不服，非要拿去年描的手印再比一次。　——东町，千佳\n田中回信　把手印和鱼都描在纸上寄给我看看吧，地址还用原来那个。\n爸爸最近总搬个凳子坐在缸前，一边看鱼一边给我讲他小时候钓鱼的事。昨天我坐下陪他，听到快十点。　——梅子\n田中回信　下回问问他，还记不记得旧渡口边上那只蓝水桶？'],
letters:['写给以后来这里的人','今天电脑课教怎么把字弄得一闪一闪。我给每个字都加上了，老师让我坐到教室最后一排去看看。好家伙，像救护车开进来了。\n改到最后，只留了一条小鱼。过几年你再来，它要是还在游，替我跟它打个招呼吧。\n要是你还记得我，也去看看我画的那些画吧。\n[doodle 在旁边画一笔]　[drafts 他们后来讨论的事]'],
catlog:['冲印备忘 / 两卷里只剩四张','睡觉那只猫叫车长。它身上的花纹跟车站木凳裂掉的漆连在一块，拿回去洗的时候，老爸说我对着空椅子拍了好几次。\n为了等它翻个身，我错过了去学校的车。迟到条上写的是「车长未按时起床」。老师留着那张条子，到现在都没还。\n[contact 相簿索引]']
})
const photos=[
['cat','列车进站，它不动','海风站 / 2002.06','1/125　F2.8','有人从它身边提着鱼经过，只有左边那只耳朵动了一下。'],
['bike','两个人的车','月见桥 / 2002.07','1/250　F5.6','美雪说两辆车靠那么近，车把容易缠一起。走的时候果真花了五分钟才分开。'],
['rain','借出去的伞','三日月门前 / 2003.06','1/30　F4','下雨那天我把伞借给一个人，自己在屋檐底下足足站了四十分钟。我没告诉她，其实我就住楼上。'],
['dawn','试印 04 · 他们走后','河堤 / 岩田木版工房','木版 / 晨光','把店门口本来要收掉的两个灯笼又挂了回去。师傅说画里总得留一点昨晚的东西。']]
function gallery(){
let i=s.slide||0,[im,t,place,meta,desc]=photos[i]
return '<div class="negative">'+B('~enlarge',pic(im,t))+'<div class="exif">'+B('~slide'+((i+3)%4),'◀ 上一张')+'　0'+(i+1)+' / 04　'+B('~slide'+((i+1)%4),'下一张 ▶')+'</div></div><div class="contact">'+photos.map(([im,n],j)=>B('~slide'+j,pic(im,n)+'0'+(j+1),i===j?'active':'')).join('')+'</div>'+entry(t,place+'　'+meta+'\n'+desc+'\n[catlog 看拍摄备忘]')+imprint(1)}
const cakes=[['白桃卷',270,'清早送来的白桃，卷进去以前只在糖水里略煮一下。今天这批熟得快，得冷藏。'],['草莓角',320,'上头那颗草莓留着叶子，夹层里还有两片。给小朋友的那份可以多挤一点奶油。'],['抹茶泡芙',180,'今天轮到我画眉毛，头一个画成了八字眉。我妈说像我礼拜一早上起床的样子。']]
function patisserie(){return pastries22()}
function fishbook(){
let i=s.species||0
return '<div class="aquarium">'+pic('koi','金鱼图鉴')+[[26,45],[60,25],[68,70]].map(([x,y],j)=>point(x,y,'~species'+j,'一二三'[j])).join('')+'</div>'+entry(['一　素赤','二　更纱','三　黑出目金'][i],['通身都是朱红色，腹下稍浅。修平画到尾巴时红笔没水了，借了收银台的印泥才补上。','白底上散着几块红斑，每条身上的花纹都不同。寄养在店里的那条，背上有块斑像半片枫叶。','两眼鼓起，尾巴张开像把黑扇子。小时候我最爱守在缸边等它转身，那时才能看见尾巴上的金线。'][i]+'\n[fishletter 看客人寄来的信]　[pond 借一张纸网]')+imprint(2)}
function starRadio(){return station22()}
function pass(){return passport22()}
let deck=[],turned=[],matches=[],moves=0,pencil='#213f73',strokes=[],tune=0
function shuffleCards(){
 deck=Array.from('猫扇雲魚猫扇雲魚')
 for(let i=7;i;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 turned=[];matches=[];moves=0
}
function arcade(){
 if(!deck.length)shuffleCards()
 return gameCards22()}
function sketch(){return entry('机房画板','电脑课只剩五分钟，咱俩一人画半边好不好？画完记得存一份，我怕下节课又换座位。')+'<div class="sketch"><canvas id="paper" width="780" height="400"></canvas>'+['#213f73','#ba3324','#e9991f','#268861','#825596'].map(h=>'<button aria-label="画笔 '+h+'" style="background:'+h+';color:white" data-do="~pen'+h+'">✎</button>').join(' ')+B('~undo','撤一笔')+B('~png','存下涂鸦')+'</div>'+pic('comic','奶油妖怪出逃')}
function drawLines(){
 let c=$('paper');if(!c)return
 let g=c.getContext('2d');g.fillStyle='#fffcf2';g.fillRect(0,0,780,400)
 for(let y=40;y<400;y+=40){g.fillStyle='#cfdfe8';g.fillRect(0,y,780,1)}
 g.lineWidth=5;g.lineCap='round';g.lineJoin='round'
 for(let [ink,pts] of strokes){g.strokeStyle=ink;g.beginPath();g.moveTo(...pts[0]);for(let v of pts)g.lineTo(...v);g.stroke()}
 let xy=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.x)*780/r.width,(e.clientY-r.y)*400/r.height]}
 c.onpointerdown=e=>{if(e.isPrimary){c.setPointerCapture(e.pointerId);let [x,y]=xy(e);strokes.push([pencil,[[x,y],[x+.1,y]]]);drawLines()}}
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){strokes.at(-1)[1].push(xy(e));drawLines()}}
}
const fortunes=['小吉　赶不上这班车，兴许正好有人也在站台。','末吉　赶集要带零钱，想说的事别托人转告。','吉　袜子会找到一只。另一只，在还没有收进来的衣服里。','大吉　宜出门，宜带伞，宜分一半冰给别人。','小吉　信寄慢了也会到。先把收信人的名字写大一点。']
const extras={pass,threads,arcade,doodle:sketch,stars:starRadio,species:fishbook,cakes:patisserie,contact:gallery,
 address:contacts22,orderbook:receipt22}
function special(p){
 if(['bbs','life','old','lost'].includes(p))return bulletin(p)
 if(/^topic\d+$/.test(p)&&threadList[p.slice(5)])return topic(+p.slice(5))
 if(Object.hasOwn(extras,p))return extras[p]()
 if(p==='shrine')return entry(...pages.shrine)+C('~luck','摇一支签')+(s.luck?note(fortunes[s.luck-1])+imprint(5):'')
}
function ringTune(){
 let id=++tune,beat=[0,2,3,5,4,3,2,0,2,4,5,6,4,3,2,0]
 header()
 sound.pause()
 const panel=app.querySelector('.radio22'),display=$('radio')
 panel.classList.remove('playing22')
 void panel.offsetWidth
 panel.classList.add('playing22')
 if(!panel.dataset.bound22){
  panel.dataset.bound22='1'
  teardown15.push(()=>{tune++;clearTimeout(panel.timer22);if(panel.classList.contains('playing22'))music()})
 }
 clearTimeout(panel.timer22)
 function next(i){
  if(id!==tune||!display.isConnected)return
  if(i===beat.length){stamp(3);panel.classList.remove('playing22');display.textContent='SIDE A　　0:06';if(!panel.querySelector('.mark22'))panel.insertAdjacentHTML('beforeend',imprint(3));music();return}
  let k=beat[i];$('synth').children[k].animate([{background:'#ffdd98',color:'#002'},{background:'transparent'}],350)
  if(s.audio)tone([392,440,494,587,659,784,880][k],.57);display.textContent=(s.audio?'播放　':'静音　')+(i+1)+' / 16';panel.style.setProperty('--track',(i+1)*6.25+'%')
  panel.timer22=setTimeout(()=>next(i+1),i%4===3?530:285)
 }next(0)
}
function localAction(a){
 
 let i=+a.at(-1)
 if(a.startsWith('~cat'))s.category=i
 else if(a.startsWith('~flavour'))s.flavour=i
 else if(a.startsWith('~slide')){s.slide=i;s.filmseen=(s.filmseen||1)|(1<<i);if(s.filmseen===15)stamp(1)}
 else if(a.startsWith('~species')){s.species=i;if(i===2)stamp(2)}
 else if(a.startsWith('~key'))return tone([392,440,494,587,659,784,880][i],.55)
 else if(a.startsWith('~pen')){pencil=a.slice(4);return}
 else if(a.startsWith('~card')){
  if(matches.includes(i)||turned.length===1&&turned[0]===i)return
  if(turned.length===2)turned=[]
  turned.push(i)
  if(turned.length===2){moves++;if(deck[turned[0]]===deck[turned[1]]){matches.push(...turned);turned=[];tone(980,.25)}}
  if(matches.length===8){s.least=Math.min(s.least||999,moves);stamp(4)}
 }else switch(a){
 case '~take':s.forward21=bellTime21()>=3||!s.flavour||s.flavour===2&&bellTime21()>=2;s.receipt=1+(s.flavour||0);s.amount=s.ncakes||1;stamp(0);return go('orderbook')
 case '~more':s.ncakes=Math.min(9,(s.ncakes||1)+1);break
 case '~less':s.ncakes=Math.max(1,(s.ncakes||1)-1);break
 case '~enlarge':return modal(photos[s.slide||0][1],pic(photos[s.slide||0][0]))
 case '~luck':s.luck=(s.luck||0)%5+1;stamp(5);break
 case '~play':return ringTune()
 case '~shuffle':shuffleCards();break
 case '~undo':strokes.pop();storeLines15();return drawLines()
 case '~png':return $('paper').toBlob(b=>download(b,'电脑教室.png'))
 case '~savecard':{let a=document.createElement('a');a.href='art/sky.webp';a.download='海风站.webp';return a.click()}
 }
 render(true)
}
for(const name of 'receipt amount slide flavour ncakes luck category species filmseen stamps least'.split(' '))safeKeys[name]='number'
threadList.forEach((_,i)=>safeKeys['seen'+i]='boolean')
const footlinks='<footer>'+nav('town 祭典首页|tour 观光案内|pass 散步印帐|mail 信箱|cases 画稿台')+'</footer>'
const tabsFor=a=>'<nav>'+nav(sites[a][1])+'</nav>'
function webShell(a,p,h){
 let tabs=tabsFor(a),name=sites[a][0],main='<section class="reading">'+h+'</section>'
 let wrap=(x)=>'<div class="web '+a+'web">'+x+footlinks+'</div>'
 let heading='<div class="brand">'+B(a,name)+'</div>'
 if(a==='photo')return wrap('<div class="phototop"><div class="id36">K<span>.</span> MORIKAWA <small>36 EXP.</small></div><span>月见川 ‧ 135 FILM</span></div><div class="darkroom"><aside>'+tabs+'<p>ARCHIVE<br>2002 — 2006<br>森川写真室</p></aside><div>'+(p==='photo'?B('contact',pic('cat','车长睡着了')+'<span>01　海风站 / 2002　　打开相簿 ↗</span>','coverphoto'):'')+main+'</div></div>')
 if(a==='cake')return wrap('<div class="awning"></div><div class="baker"><small>洋菓子　✦　月见川商店街</small>'+heading+'<i>pâtisserie　Mikazuki</i></div>'+tabs+(p==='cake'?B('cakes',pic('cake','橱窗内的点心')+'<span>八月的橱窗　❯</span>','banner'):'')+main)
 if(a==='fish')return wrap('<div class="fishname"><b>田中金鱼店</b><span>月见川町　金鱼・水草・玻璃缸</span></div>'+tabs+'<div class="fishlayout"><aside>'+B('species',pic('koi','看三尾鱼')+'三尾金鱼图鉴　›')+'<div>'+(s.end?'八月二十日<br>本店已歇业':bellTime21()>=3?'今日营业已结束<br>八月十九日':'营业　九时至日落<br>周三休　雨天照常')+'<br>后院寄养池仍开放</div>'+B('pond','借张纸网试试')+'</aside>'+main+'</div>')
 if(a==='sky')return wrap('<div class="skyhead">'+pic('sky','海风站的黄昏')+'<div>小葵的天空日记<small>海风线　·　最后一班普通车</small></div></div><div class="skygrid"><aside>★　INDEX'+tabs+'</aside>'+main+'</div>')
 if(a==='club')return wrap('<div class="strip">★ NO. 000057 ★　欢迎交换链接　★　最佳分辨率 800 × 600　★</div>'+heading+tabs+(p==='club'||p==='paint'?B('recipe',pic('comic','奶油小妖怪大逃亡'),'banner'):'')+main)
 if(a==='mail')return wrap(webmail23(tabs,main))
 if(a==='bbs')return wrap(strip12()+tabs+(p==='bbs'?B('threads','【町内茶水间】　生活・摄影・问路　共 24 帖　>>>','threadbar'):'')+main)
 if(a==='tour')return wrap((p==='postcard'?'':tourism(p))+tabs+main+landscape(p))
 return main
}

function bulletin(p){
 let [title,posts]=pages[p],count=0
 return '<div class="boardtitle">'+title+'</div>'+posts.split('\n').map(line=>{
  if(line.startsWith('['))return links(line)
  if(line.includes('｜')){
   let [n,t]=line.split('｜')
   return '<div class="boardname"><span>No.'+(204- ++count)+'</span>　'+n+'<strong>'+t+'</strong></div>'
  }
  return '<div class="'+(line.startsWith('└')?'answer':'comment')+'">'+links(line)+'</div>'
 }).join('')+(p==='bbs'&&s.msg?'<p class="note">我　'+esc(s.msg)+'</p>':'')
}
function townExtras(){
 return '<div class="ticker"><b>町内放送</b><span>'+(s.end?'忘在草地上的东西，请在中午前来活动室认领。':'本站最后更新　8 月 19 日　／　晚间加开两班车，最后一班 21:50 发车。')+'</span></div><div class="friendsites">'+B('tour',pic('bike','沿河散步')+'观光协会')+B('fish',pic('koi','金鱼插画')+'田中金鱼店')+B('cake',pic('cake','夏日甜品')+'三日月洋果子店')+'</div>'
}
function animateSite(){
 let root=document.querySelector('.lace,.town')
 if(!root)return
 let target=root.querySelector(':scope > .crop')
 if(!target)return
 let deco=document.createElement('span')
 deco.className='sprites';deco.ariaHidden='true'
 target.appendChild(deco)
 if(root.classList.contains('town')){
  banner14(deco)
 }else{
  deco.innerHTML='<svg viewBox="0 0 600 304"><image href="art/silk22.webp" x="-76" y="-15" width="1536" height="1024" preserveAspectRatio="none"/></svg>'
  if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
   let last=0
   root.onpointermove=e=>{
    if(performance.now()-last<120)return
    last=performance.now()
    let dot=document.createElement('i')
    dot.className='bubble';dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px'
    root.appendChild(dot);setTimeout(()=>dot.remove(),800)
   }
  }
 }
}
for(const [k,[title]] of Object.entries(pages)){
 if(!shelfNames[k]){shelfNames[k]=title;safeKeys['ref'+k]='boolean';titles14[k]=title}
}
function tracking(){
 let d=Object.keys(originals)
 if(!d.includes(page)||!$('quiz')||!keeps14().length)return
 let box=$('quiz'),p=document.createElement('div')
 p.className='clips'
 p.innerHTML=B('~clip','▤　我的夹页')
 box.before(p)
}
render()
