'use strict'
// 纸上的画和底片均随本机进度保存。时钟只推进场景内的表演。
const flags18={fan18:2,sleeve18:2,offset18:6,pose18:2,single18:3,crack18:2,greeting18:2,offer18:2}
for(let k in flags18)safeKeys[k]='number'
for(let k of ['view18','joined18','favor18'])safeKeys[k]='boolean'
function valid18(k,v){return !Object.hasOwn(flags18,k)||Number.isInteger(v)&&v>=0&&v<=flags18[k]}
function hour18(){return s.end?4:s.night||s.ink?3:finished()>=2||restored()?2:s.apple?1:0}
function fanFold18(read,small=false){
 const ink=s.fan18,back=read||ink
 const inked=ink===2?'M24 34Q39 28 49 38L57 35L62 37Q65 28 78 25Q68 33 63 45L53 49L43 58L45 50L34 52L47 44Q41 37 24 34Z':'M35 43Q50 31 61 43Q49 55 35 43L24 50L28 43L24 36L35 43ZM46 37Q51 30 54 38M54 40l1 2M46 39q3 3 0 8'
 const fold='<svg viewBox="0 0 110 110" aria-hidden="true"><image href="art/uchiwa23.webp" width="110" height="110"/>'+(ink?'<path class="pencil23" stroke="#b13421" stroke-linejoin="round" fill="none" stroke-width="2.1" d="'+inked+'"/>':'')+(read?'<path class="ink18" stroke="#283856" stroke-linecap="round" stroke-width="1.85" fill="none" d="M30 66Q42 60 55 65T82 63M65 55q11-11 20 0-9 8-20 0l-5-6v11ZM78 53l1 1M28 27l10 -2M52 23l4 1"/>':'')+'</svg>'
 return '<div class="fan18 '+(read?'read18':'')+'">'+fold+'<div><small>问询处　／　试印第六号　·　团扇背面</small><p>'+(read?['铅笔字还在往外洇。「你也来啦？我先画了一条鱼，你画什么？」','「你的鱼画得好瘦。我给它带了个伴儿，朝右游的那条是我的。」','「你画的是燕子吧？我画的鱼一直追着它游。它俩都快出去了。」'][ink||0]:ink?'墨还没干，底下的纸就透出了一道红印子。':'压在玻璃底下的扇样，背面空着。旁边一支削得很短的红铅笔。')+'</p>'+(read?(small?'':(ink?'':B('=fan1','添一尾鱼')+B('=fan2','画只燕子'))+B('!girl','翻看背面的落款')):back?'':B('=fan1','添一尾小鱼')+B('=fan2','画只燕子'))+'</div></div>'
}
function under18(){
 const n=s.rain17||0
 return '<section class="lesson18">'+(n<3?rainPaper17():'<div class="rain17">'+rainArt17(3)+'<p>'+rainLine17()+'</p>'+(s.note17?'<p class="under17">'+esc(s.note17)+'</p>':B('/post','在伞角写一行字'))+'</div>')+
 (!n?'<p>铃　「美术课那天我请假了。回来桌上就剩我这张，哪有人自己跟自己一组啊。你有彩笔吗？」</p>':
 n===1?'<p>铃　「等我一下，我去拿蓝的。」</p>'+B('=dry','把画纸翻到窗边'):
 n===2?'<p>铃　「左边那个是我。书包我替你拿着吧。」</p>':
 '<p>铃　「哎，你别动。我这边还没画好呢。」</p><div>'+B('=sleeve1','好，我替你按住纸。')+B('=sleeve2','你把我的鞋画进水坑了。')+'</div>')+'</section>'
}
function underReply18(){
 if(!s.sleeve18)return ''
 return '<div class="margin16">'+fish15()+(s.sleeve18===1?'「你松手呀，签名的地方叫你按住啦。」':'「我还给你画了双新鞋呢！嫌湿你自己画。」<br><small>对方合上了画本。</small>')+'</div>'
}
function overlap18(i){
 const notes=[
 s.order?'健一洗了一张近的。我才看清那两个字，原来铃在我名字底下加了横线。':'纸袋剩的那半张夹在店里的挂历上。我把油都用面粉吸了，还是透。',
 s.sugar?'美雪，把你那半张往左移一点。对，就那样。锅底下那本是老电话簿吧？':'有一张照的是柜台。上头趴着只绿眉毛的东西，放大了也看不出怎么长了条书签。',
 s.sign?'修平说印招牌得先问他爸。别信，小时候拿他爸的凿子刻鱼眼的就是他。':'托运前我把书都送修平了。问他那副招牌还在不在，他没回。',
 s.crack18?['','我爸把放大镜找出来了，对着那条缝看了半天，问能不能给他也印一张。','我说是我干的。我爸不乐意了，他说他当年下手轻，这条缝哪能算在我头上。'][s.crack18]:''
 ][i-4]
 if(i===7&&!s.crack18&&!s.night)return '<div class="margin16">给修平　／　只回本人<br>'+B('=crack1','只拓一张，给你爸留着。')+B('=crack2','那这回算谁砸的？')+'</div>'
 return notes?'<div class="reply18"><small>夹在信尾　／　'+names[i-4]+'</small><p>'+notes+'</p></div>':''
}
// 被撕开的同一个印样，左右边缘取自同一组折点。
function rag18(right){
 let cut='M146 3l-6 13 8 11-9 15 6 13-7 10 10 15-6 9 5 8-9 14 7 12-6 15 7 10-5 10'
 return '<svg viewBox="0 0 290 161" aria-hidden="true"><clipPath id="rag'+right+'"><path d="'+cut+'H'+(right?286:4)+'V3Z"/></clipPath><g clip-path="url(#rag'+right+')"><rect width="290" height="161" fill="#ffebc3"/><path fill="none" stroke="#b52f24" stroke-width="2" stroke-dasharray="4 2" d="M15 14H275V147H15Z"/><path d="M94 108Q107 61 113 52Q145 31 176 53Q187 78 194 108Q142 124 94 108Z" fill="#94ae68" stroke="#4d643e" stroke-width="2"/><path d="M114 64q13-13 21-2m12 0q15-12 23 3M122 74l2 5m37-5v6m-28 3q13 11 20 0M110 81L86 60m93 17l21-21" fill="none" stroke="#423d2a" stroke-width="4" stroke-linecap="round"/><path d="M44 33Q48 15 58 32Q72 17 74 35Q73 58 58 60Q43 54 44 33M221 33Q226 17 237 31Q250 16 251 36Q248 57 237 60Q222 51 221 33" fill="#bf4431"/><path d="M48 25l10 6 6-10M227 22l10 9 9-11" stroke="#53663f" fill="none" stroke-width="4"/><rect x="83" y="109" width="123" height="12" fill="#41584e"/><text x="145" y="139" text-anchor="middle" fill="#842e27" font-family="serif" font-size="14">山下美雪　·　藤原铃</text></g></svg>'
}
function scrap18(side){
 return '<div class="scrap18 '+(side?'right18':'')+'">'+rag18(side)+'<i>'+(side?'铃　「这半张没沾奶油。左边的角在小雪那儿。」':'三日月洋果子店<br>包装纸　试印　01')+'</i></div>'
}
function wrappers18(){
 if(s.joined18){
 let v=s.say0
 return entry('两个人的漫画　／　贴回挂历','裂口正好从两个名字中间穿过去。两个名字一样大，铃的最后一笔写到了封口上。')+'<div class="aligned18">'+rag18(0)+rag18(1)+'</div>'+entry('铃　／　小雪还生气吗？','那天我打了四遍电话。第五遍她一说喂，我就把听筒搁下了。刚才咱俩画伞的时候，我又想起这件事。她还肯跟我一起画吗？')+(v?entry('我',chats[0][2][v-1])+entry('铃',chats[0][3][v-1])+B('=seal','把贴好的画寄回店里'):chats[0][2].map((t,i)=>B('!say0'+i,t)).join(''))
 }
 return entry('点心柜下　／　小雪的半张纸','我妈说妖怪画得不对，够不到锅盖。铃给它垫了本电话簿。你看，书脊都叫我撕成两截了。\n[recipe 厨房挂历]　[slips 沾了奶油的草稿]')+
 '<div class="join18"><div class="seam18" aria-label="试印纸，右半张可上下移动">'+rag18(0)+rag18(1)+'</div><div>'+B('=up','↑ 挪高一点')+B('=down','↓ 往下挪')+B('=join','贴上胶带')+'</div><div role="status" id="seam18"></div></div>'
}

// 交接簿只抄录已发生的事情，夹回当时的页面。
function loose18(){
 if(s.end)return ['after','冲印袋　／　8.20']
 if(s.night)return ['night','桥北　／　相机包']
 if(!s.desk)return ['desk','窗边　／　交接联 0817、0818']
 if(!s.first)return ['mail','纸套里的一封转信']
 if(!s.foundgirl)return ['letter1','铃记得那张画里有两根糖。']
 if(!s.apple)return ['find','团扇背面　／　「她赔我两根。」']
 if(!s.r2)return ['letter2','美雪　／　关于照片的回信']
 if(!s.hello)return ['letter3','转寄给铃的那封信']
 if(!s.team)return ['promise',s.sleeve18?'值日簿　／　被水泡过的名字':'八月十六日的帖子里，夹着一张美术作业。']
 if(s.reply)return ['letter9','铃　／　借我一场夏祭']
 if(s.meet)return ['letter8','六只纸套的来历']
 if(s.ink)return ['gather','修平来问明天几点有人在。']
 if(s.register)return ['verify','外婆想在画签上印个日期。']
 if(restored()===4)return ['register','抽屉底下的色版']
 if(finished()===4)return ['cabinet','三浦没拆的信都搁在第二层。']
 return ['cases','河岸夜市　／　玻璃底下的铅笔稿']
}
function ribbon18(book){
 let [k,n]=loose18()
 if(!book&&(s.end||s.night||k===page||page==='album'||!s.intro))return ''
 return '<div class="thread18">'+fish15()+B(k,n)+'</div>'
}
function village18(p){
 let h=hour18(),late=h>=2
 if(p==='desk'&&s.desk&&!s.night)return ribbon18(false)

 if(p==='cases'&&s.sleeve18&&!s.register&&!finished())return '<div class="pencil18">'+fish15()+(s.sleeve18===2?'铃　等会儿。我找块橡皮。':'铃　轮到我替你按了。纸边有点扎，你往我这边放。')+'　'+B('crossover','窗边的画')+'</div>'
 if(p==='pair'&&s.apple)return scrap18(1)+(s.sugar?B('pairing','挂历上粘着的半张纸'):'')
 if(p==='letter28'&&s.timetable&&restored()>=2)return '<div class="margin16">'+(s.offer18?(s.offer18===1?'葵　「真的？我把提手打了个结，靠窗那袋，随便吃。」':'葵　「他到啦。他说他没有纸，拿店里那块招牌来行不行？」'):s.night?'':B('=offer1','梨先放我这儿。')+B('=offer2','我让修平去接你。'))+'</div>'+B('cabinet','桌上摊开的那几封信')+'　'+B('cases','河岸夜市的铅笔稿')
 if(p==='letter29'&&s.sleeve18&&finished())return invitation21()+'<div class="rain17">'+rainArt17(3)+'</div>'+B('crossover','晾在窗边的画')+'　'+B('cases','画稿正面')
 if(p==='letter11'&&s.joined18&&s.help20!==1)return entry('印刷店回执　／　追加一行','署名排一行，两个人的字一样大。美雪特地打了个电话来。')
 if(p==='wall'&&s.timetable&&s.night)return entry('葵　／　刚借到网吧的电脑','本来想给你们一个惊喜。跟我妈讲好了别说，出站的时候，四个叔叔隔着栏杆问我被子带回来没有。')
 if(p==='wood'&&s.crack18)return entry('账本夹层　／　修平',s.crack18===1?'收到。我爸把店门口的挂历摘了，墙上留了个大白方块，等你那张。':'认了认了。小时候我拿它当跳板，想试试看从屋檐能不能够着二楼。')
 if((p==='photo'&&h!==3)||p==='out'||p==='film')return '<div class="log18"><b>K.　/　MEMO</b>　'+['今天谁动了我的脚架？','脚架找到了。爸在拿它晾抹布。','洗手池下面那瓶不是显影液。爸，你看看这行字行不行。','外出中。取片请敲隔壁窗。','07:10　底片已晾干。脚架没找着，有人看见吗？'][h]+'</div>'
 if(p==='tank')return '<p class="log18">店头记事　'+(h===4?'青木太太来接鱼，把借去的搪瓷盆也送回来了。':late?'青木太太送来一把水草，说她家那条胆小，生人过去得有地方躲。':'青木家那条琉金借住到周日，先别把两边的水草捞走。')+'</p>'
 if(p==='skyold'||p==='sky'||p==='train')return '<div class="log18">☾　车窗边　'+(h===4?'早晨，晴。昨晚把晴天娃娃忘在电车上了。':late?'站前下了三分钟雨。借了伞还没撑开，就停了。':'水岛那边的云飘过来了。晒在外头的袜子全收进书包里了。')+'</div>'
 if(p==='menu'||p==='orderbook'||p==='test')return '<p class="log18">店长留字　'+(h===4?'六十只泡芙已经分装成三盒，劳烦直接送进厨房。':late?'泡芙卖完了，最后一只留给了在门口等睡着的孩子。':'玻璃柜里还有一盘泡芙，来取货请敲窗，后门的铃还没修好。')+'</p>'
 if(p==='bbs'||p==='life'||p==='local')return '<div class="neighbours18">'+B('yard','［寻猫］车站前的阿福'+(late?'　已回家':'，尾巴尖是白的'))+'　<small>豆腐店　'+(late?'跟帖 3':'跟帖 1')+'</small></div>'
 if(p==='yard')return entry('豆腐店　／　8月19日　08:51','我妈送豆腐的时候它跳上了车。最后一趟从车站回来的，车上只有一撮毛。它不认名字，听见撕鱼糕纸的声音才肯出来。')+entry('站务室　09:04','是长这样吗？上回有个小姑娘寄到这儿的。')+folio17('cat','月见川站　／　候车室','照片贴在失物柜侧面。')+(late?entry('布店　／　下午','我们搬长凳的时候，它在底下睡觉。凳子抬进来，它也跟着进来了。')+entry('豆腐店','领回来了，谢谢大家！跟着回家的那只黑的，谁来领一下？'):'')+B('local','町内闲聊')
 if(p==='work'&&s.ink)return entry('三浦　／　交班前','今晚我替你收最后一摊。相机给你，明天上班别忘了带回来。')
 if(p==='after'&&s.single18)return '<div class="tail18">'+B('diary','寄信人的主页')+'　'+B('yard','车站边的近况')+'</div>'
 return ''
}
owner.yard='bbs'
titles14.yard='寻猫　／　阿福'
function seam18(val){
 const box=app.querySelector('.seam18')
 if(!box)return
 s.offset18=Math.max(0,Math.min(6,val))
 box.style.setProperty('--seam',(s.offset18-3)*8+'%')
 box.classList.toggle('together18',s.offset18===3)
 $('seam18').textContent=s.offset18===3?'书脊接上了。':''
 save()
}
function bindSeam18(){
 const box=app.querySelector('.seam18')
 if(!box)return
 seam18(s.offset18??5)
 let base=null
 box.onpointerdown=e=>{
  if(e.button||!e.isPrimary)return
  base={y:e.clientY,step:s.offset18}
  box.setPointerCapture(e.pointerId)
 }
 box.onpointermove=e=>{
  if(!base||!box.hasPointerCapture(e.pointerId))return
  const next=base.step+Math.round((e.clientY-base.y)/(.08*box.offsetHeight))
  if(next!==s.offset18)seam18(next)
 }
 box.onlostpointercapture=()=>{base=null}
}
const places18=[
 ['stall','苹果糖','糖',12,60],['mask','狐狸面','面',34,48],['pond','捞金鱼','魚',60,74],
 ['ema','绘马','願',89,53],['bridge','河灯','灯',50,23],['steps','石阶','憩',28,83],['camera2','合照','写',74,33]
]
function bazaar18(late,msg){
 if(!s.greeting18)return '<div class="stage greet18">'+pic('meet0','灯笼底下，有人从肩膀后面探头')+'</div><div class="talk meet18"><p id="hail18" aria-live="polite">「那个……背相机的！」</p>'+B('=wave','朝她挥挥手')+B('=wait','站在原地等她')+'</div>'
 let labels=places18.map(([id,label,kanji,x,y],i)=>{
 let done=[s.sweet,s.mask,s.nightFish,s.wish,s.lamp,s.lastRest,s.shot][i]
 let title=i===6?(late?'合照':'三脚架'):label
 return '<button class="marker18 '+(done?'spent18':'')+(i===6&&late&&!done?' raised18':'')+'" style="left:'+x+'%;top:'+y+'%;--swing:-'+i*.78+'s" aria-label="'+title+'" data-do="'+id+'"><span>'+title+'</span></button>'
 }).join('')
 return '<div class="nav">月见川　八月十九日　'+B('souvenirs','衣兜里的东西')+(s.walked?B('!finish','回到翌日'):'')+'</div><div class="stage map18">'+pic(late?'street':'dusk','河岸，桥北的灯笼亮了')+'<canvas id="skyfx"></canvas>'+labels+banner20()+'</div><div class="talk market18"><div>'+(s.shot?C('fire','沿河去看花火'):'')+(!late&&!s.mask&&!s.lamp&&!s.sweet?(s.greeting18===1?'「我看见你挥手啦，后面那个叔叔也跟着挥。走，趁他们还没收摊。」':'「幸好你没动。我刚才跟着一个背相机的叔叔走了半条街。」'):msg)+'</div><details><summary>屋台名录</summary>'+(s.tied20?B('w:listen','机房檐下的风铃'):'')+places18.map(([id,n],i)=>B(id,i===6?(late?'拍合照':'桥北的三脚架'):n)).join(' ')+'</details>'+late21()+nightPaper20()+'</div>'
}
const farewell18=['「等一下，我嘴边还有糖吗？」','「你也把另一只眼睛睁开。我想看得见你。」','「哎呀，谁先笑的呀！」']
function shutter18(){
 const n=s.pose18||0
 return '<div class="stage shutter18">'+pic('last'+n,'取景框里的小铃')+'<div class="glass18" aria-hidden="true">36　/　36</div></div><div class="talk lens18"><p role="status" id="line18">'+farewell18[n]+'</p>'+B('=shoot','按下快门','take18')+B('=tease',n===2?'让她歇一会儿':'学健一数到二')+'</div>'
}
function proof18(){
 if(!s.single18)return ''
 return '<figure class="contact18">'+B('=look',pic('last'+(s.single18-1),'第 36 格　小铃')+'<span>36　▸　'+['「你还真把扇子拍进去了。」','「这张眼睛里有个小小的你。」','「这张不许拿给美雪看！」'][s.single18-1]+'</span>')+'</figure>'
}
function input18(a){
 const j=Number(a.at(-1))
 if(a.startsWith('fan')&&!s.fan18){s.fan18=j;effect17('^tile')
  if(pop.open&&pop.querySelector('.fan18')){
   save()
   pop.querySelector('.fan18').outerHTML=fanFold18(s.first,true)
   return
  }}
 if(a==='dry')s.rain17=2
 if(a.startsWith('sleeve')){
 s.sleeve18=j;s.sent??=[];s.sent.push(j===2?'你把我的鞋画进水坑了。':'好，我替你按住纸。')
 }
 if(a.startsWith('crack')){s.crack18=j;s.sent??=[];s.sent.push(j===1?'修平，只拓一张，给你爸留着。':'修平，那这回算谁砸的？')}
 if(a==='up'||a==='down')return seam18(s.offset18+(a==='up'?-1:1))
 if(a==='join'){
 if(s.offset18!==3){$('seam18').textContent=s.offset18>3?'右边那半本书掉下去了。':'妖怪的眼睛怎么跑到眉毛上面去了？';return}
 s.joined18=true;effect17('!press')
 }
 if(a.startsWith('offer')&&!s.offer18){s.offer18=j;s.sent??=[];s.sent.push(j===1?'给葵的梨先放我这儿。':'让修平到站台接你吧。')}
 if(a==='shareload'&&s.crack18&&!s.dwood&&s.coins16===undefined){
  s.dwood='1';s.ledger16='470';s.favor18=true;effect17('^tile')
 }
 if(a==='seal'&&s.say0&&s.joined18){s.pairing=true;s.sent.push('美雪，纸接上了。两个人的名字都在。');save();return go('letter11')}
 if(a==='wave'||a==='wait'){
 s.greeting18=a==='wave'?1:2
 s.intro17=true
 }
 if(a==='shoot'&&s.view18&&page==='fire'){
 s.single18=1+(s.pose18||0);s.view18=false;s.hush17=true;s.flip16=false;save()
 effect17('!flash');render()
 shutter20(s.single18-1)
 return
 }
 if(a==='tease'){const n=s.pose18===2?0:2;return pose18(n,true)}
 if(a==='look'){queueMicrotask(inspect19);return modal('第 36 格　／　八月十九日','<div id="expose19" tabindex="0" aria-label="相纸，左右转动看反光">'+pic('last'+(s.single18-1),'小铃')+'</div>'+'<p>健一　「最后这张我没裁。」</p>'+B('=print','留下这张相片')+B('!close','装回纸套'))}
 if(a==='print'){
 const l=document.createElement('a')
 l.download='月见川_最后一格.webp';l.href='art/last'+(s.single18-1)+'.webp';l.click();return
 }
 render(true)
 let el=a==='join'?app.querySelector('.aligned18'):a.startsWith('sleeve')?app.querySelector('.margin16'):null
 if(el)el.scrollIntoView({block:'center'})
}

// 带演出时钟的场景只统计实际停留时间。解码完毕后才交替画面。
let pose18=()=>{}
function perform18(host,isLast){
 const prefix=isLast?'last':'meet'
 const im=host.querySelector('img'),text=isLast?$('line18'):$('hail18')
 const reduce=calm13()
 const greetings=['「那个……背相机的！」','「你怎么认出我的？」','「这边！哎，别跟着前面那家人走呀！」','「快，手给我。我的手有一点黏，你别嫌。」']
 let version=0,t=0,then=performance.now(),step=0,done=false
 const sync=async(n,manual=false)=>{
  if(manual){done=true;clearInterval(timer)}
  const id=++version
  try{
   const frame=await pool15.fetch(prefix+n)
   if(!host.isConnected||id!==version)return
   if(!manual&&(document.hidden||pop.open)){step=Math.max(0,step-1);return}
   inkFrame17(im,frame.src,isLast?['小铃用团扇遮着下半张脸','小铃放下扇子看着你','小铃笑着挥手'][n]:['人群中的小铃','她认出了你','小铃朝你挥手','她向你伸出手'][n],!reduce&&!isLast,230)
   if(isLast){
    s.pose18=n;save()
    app.querySelector('[data-do="=tease"]').textContent=n===2?'让她歇一会儿':'学健一数到二'
   }
   text.textContent=(isLast?farewell18:greetings)[n]
  }catch{}
 }
 if(isLast)pose18=sync
 const beats=isLast?(s.pose18===2?[[6200,1]]:s.pose18===1?[[6100,2],[12400,1]]:[[3650,1],[9000,2],[15400,1]]):[[810,1],[1970,2],[3710,3]]
 const timer=setInterval(()=>{
  const now=performance.now(),dt=Math.min(180,now-then);then=now
  if(done||!host.isConnected||document.hidden||pop.open||!im.complete)return
  t+=dt
  if(step<beats.length&&t>=beats[step][0])sync(beats[step++][1])
  if(step===beats.length){
    if(isLast&&t>20800){text.textContent='「不急。你慢慢看，我也想再站一会儿。」';clearInterval(timer)}
    if(!isLast)clearInterval(timer)
  }
 },95)
 if(reduce){clearInterval(timer);if(!isLast)sync(3)}
 if(!navigator.connection?.saveData)pool15.fetch(prefix+'1').catch(()=>{})
 teardown15.push(()=>{clearInterval(timer);version++;pose18=()=>{}})
}
function mount18(){
 bindSeam18()
 let day=app.querySelector('.reading,.mid')
 if(day&&!s.night&&!document.body.classList.contains('mail')&&!day.querySelector('.place16,.thread18,.lesson18,#quiz')&&!['town','desk','cases','diary','after','mail'].includes(page)&&!/^letter/.test(page)){
   const tag=ribbon18(false)
   if(tag&&!day.querySelector('button[data-do="'+loose18()[0]+'"]'))day.insertAdjacentHTML('beforeend',tag)
 }
 const special=app.querySelector('.shutter18,.greet18')
 if(special){
   const strip=special.closest('.scenery')
   if(strip&&!s.fit)strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*.5
   perform18(special,special.classList.contains('shutter18'))
 }
 if(page==='letter7'&&s.crack18)app.querySelector('.reply18')?.setAttribute('role','status')
 if(page==='night'){
  const strip=app.querySelector('.map18')?.closest('.scenery')
  if(strip){
    const adjust=()=>{if(strip.isConnected)strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*.5}
    adjust()
    const fix=strip.nextElementSibling
    if(fix?.classList.contains('fitToggle'))fix.hidden=true
  }
 }
 if(s.hush17&&page==='fire'&&s.single18){
   const el=app.querySelector('.hush17')
   if(el&&!calm13())el.animate([{opacity:0},{opacity:0,offset:.58},{opacity:1}],{duration:1360,easing:'ease-out'})
 }
 if(page==='cases'||page==='cabinet'){
  if(s.sleeve18&&finished()&&!s.r29&&!s.night&&!s.sent21){
    const d=app.querySelector('.reading,.mid')
    if(d)d.insertAdjacentHTML('afterbegin','<div class="thread18">'+fish15()+B('letter29',s.sleeve18===2?'铃　／　刚才的事':'铃　／　我把手洗了')+'</div>')
  }
  const d=app.querySelector('.reading,.mid')
  if(d&&s.timetable&&restored()>=2&&!s.r28)d.insertAdjacentHTML('afterbegin','<div class="thread18">'+B('letter28','葵　／　借一下你们的窗台')+'</div>')
 }
 if(page==='letter9'||page==='camera2'||page==='fire'&&!s.view18&&!s.hush17){
  if(!navigator.connection?.saveData)pool15.fetch(page==='letter9'?'meet0':'last0').catch(()=>{})
 }
}
