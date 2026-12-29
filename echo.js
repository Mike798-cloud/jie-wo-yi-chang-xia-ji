// 海风站录音室。站钟与回声都用本地合成，字幕与声音独立。
Object.assign(owner,{tape:'sky',margin:'photo',duty:'club',porch:'diary'})
sites.sky[1]+='|tape 录音带 01'
sites.photo[1]+='|margin 接触印样'
sites.club[1]+='|duty 值日簿'
Object.assign(safeKeys,{spool:'string',take:'string',foundTape:'boolean',reel:'number',replySong:'string',rest:'number',lastRest:'number',fold:'number',looked:'number',walked:'number',})
const tracks=[
 ['margin','K.／第 11 卷　没裁的那半格','海风站　2002.07.24　星期三','健一　下一张没洗出来，底片我拿放大镜看过。原来想把那个白点修掉，放大一看，是铃挂在录音机上的兔子。\n她站在蓝凳上，举得比站牌还高。进站的车头朝着月见川，玻璃上正好反着我的脸。左下角还有我爸的半截袖子。'],
 ['duty','机房值日簿　七月二十四日','2002 / 07 / 24　葵　代班','两点整才想起来广播室的钥匙还在我身上。铃和我借了台录音机，跑出去的时候把我椅子上的书也带倒了。\n三点打铃之前她就回来了，满头大汗，还怪我没告诉她录音的时候要按两个键。\n修平补记　她按对了。小喇叭那条线松了，我拿橡皮擦顶着呢。'],
 ['oldtrain','海风线　暑期平日','','']
]
function evidence(i){
 let [id,title,date,text]=tracks[i]
 let photo=i===0?'<figure class="contact11">'+pic('cat','旧海风站的猫')+'<figcaption>11A　／　试光　　'+B('@flip',s.fold?'翻回正面':'翻看相纸背面')+'</figcaption></figure>':''
 let body=i===2?'':photo+(i!==0||s.fold?entry(title,date+'\n'+text):'<p>铅笔印都透到正面来了。</p>')
 return body+'<div class="tag11">'+(i===0&&!s.fold?'':B('@tag'+i,(s.reel&1<<i?'✓ 移出':'＋ 收进')+'磁带盒'))+B('tape','海风站的录音带 ↗')+'</div>'
}
function cassette(){
 let code=(s.spool||'').padEnd(4,'–')
 return entry('夜班电台　001 ／ 站台的另一边','我把那箱旧磁带都转成了电脑里能听的格式。只剩这一盘，贴纸让猫给挠花了。\n能帮我补上录音时刻吗？铃只录了一班车进海风站。健一说他在同一天拍了半卷，学校借东西也会记在当班同学的本子上。　——葵')+
 '<div class="reel"><div class="reelcase"><div class="label11"><b>A</b> 海風　02.07.24　水曜</div><div class="spokes"><i></i><small>◀　NORMAL　▶</small><i></i></div><div class="reelname">SUZU　/　C–60</div></div><div class="lcd11" aria-live="polite">'+code.slice(0,2)+' : '+code.slice(2)+'</div>'+
 (s.foundTape?'<b>普通六号　　海风 → 月见川</b>': '<div class="digits11">'+[1,2,3,4,5,6,7,8,9,0].map(n=>B('@num'+n,n)).join('')+'</div>'+B('@undo','◀ 退一格')+B('@test','标好时间 ▷'))+'</div>'+
 (s.foundTape?recording():'<p>请用四位数字填入到站时间，按二十四小时制。键盘也可以输入。</p><details><summary>葵的通讯录</summary>'+nav('photo 森川摄影室|club 放学以后|sky 天空日记')+'<p>找第 11 卷的接触印样、七月的值日簿，还有旧时刻表。</p></details>')+
 '<h3>磁带盒里</h3>'+tracks.map(([id,t,date,txt],i)=>s.reel&1<<i?'<details><summary>'+t+'</summary>'+entry('',txt||pages.oldtrain[1])+B(id,'翻到原件')+'</details>':'').join('')+(!s.reel?'盒子里还有空位，找到东西可以先夹在这里。':'')
}
function recording(){
 return entry('A 面　00′18″　／　耳机请戴右边','［两声短铃，铁轨响起来。］\n葵　你跑慢一点，我录不着你了。\n铃　我到那边去，你听着啊。\n［脚步隔着铁轨。三下敲击声，停了一下，又敲了两下。］\n铃　喂！以后我在你家楼下这样敲，你就把篮子放下来。\n葵　往里装什么？\n铃　不知道。今天先试试。')+B('@sidea','▶ 听站铃和约好的暗号')+'<div class="monitor11" aria-live="polite"></div><p>葵　后来她拿篮子运过漫画、橘子皮，还有一次，里面坐着一只蜗牛。</p>'+(s.end?B('after','回到昨晚的合照'):s.night?B('bridge','去河边试试'):B('stars','听下一盘'))
}
const notes11=[392,440,493.88,587.33,659.25]
let play11=0
function bell11(n,d=.73){
 if(!s.audio||document.hidden||!window.AudioContext)return
 let ctx=tone.a??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 let t=ctx.currentTime
 for(let [mult,level] of [[1,.072],[2.01,.023],[3.87,.009]]){
  let o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=notes11[n]*mult;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d/mult)
  o.connect(g).connect(ctx.destination);o.start();o.stop(t+d)
 }
}
function listen11(song){
 let id=++play11,screen=app.querySelector('.monitor11'),deck=app.querySelector('.reel')
 if(!screen)return
 sound.volume=Math.min(volume17(),.10);if(deck)deck.classList.add('playing')
 let seq=song==='station'?'41__~__020_44':song
 function tick(k){
  if(id!==play11||!screen.isConnected){deck?.classList.remove('playing');return}
  if(k===seq.length){sound.volume=volume17();deck?.classList.remove('playing');screen.textContent='■　播放完毕';return}
  let n=seq[k]
  if(n==='~'){if(s.audio)rustle(530,1.45,.19);screen.textContent='列车经过　……'}
  else if(n!=='_'){bell11(+n);screen.textContent=(song==='station'?(k<2?'站铃　':'敲栏杆　'):'♪　')+'宫商角徵羽'[n];app.querySelector('[data-do="@key'+n+'"]')?.animate([{background:'#fac66c'},{}],260)}
  setTimeout(()=>tick(k+1),n==='~'?1020:315)
 }tick(0)
}
function railing(){
 let t=s.take||'',answer=s.replySong
 return '<div class="rail11"><b>月见桥　／　靠河的栏杆</b><p>'+(answer?'小铃一只手还攥着扇子，另一只手用指节敲回来。最后一下故意比你慢半拍。':ready21()?'「玻璃上那三下，你一敲我就能认出来。这里有五根栏杆，咱们多敲几个，凑成一小段？」':s.foundTape?'「葵连那盘带子都留着啊。那咱俩也定一个，你先敲。我听一遍就会。」':'「这几根敲出来的声音都不一样。你在那头敲几下试试，我拿扇柄学。」')+'</p><div class="bars11">'+Array.from('宫商角徵羽',(x,i)=>B('@key'+i,x)).join('')+'</div><div class="score11">'+Array.from(t,n=>'宫商角徵羽'[n]).join(' · ')+(t?'':'轻敲栏杆，留三到八个音')+'</div>'+B('@back','退一音')+B('@hear','听一遍')+B('@send','敲给她听')+(answer?B('@duet','再听她敲一次'):'')+'<div class="monitor11" aria-live="polite"></div></div>'
}

const seats=[
 ['我替你扇。','「往上点儿，刘海，刘海。都粘住了。」她往你这边挪了一级台阶。你换了只手，她也跟着挪回来。','她拿扇子在你胳膊上比了一下。「明天这里要酸的。我上回替外婆撑伞也是。」'],
 ['给我一瓣橘子吧。','「你怎么知道我带啦？」她从袋子里摸出一个还裹着手帕的橘子，冻得梆硬。两个人抠了半天，谁也没掰开。','她把好不容易剥下来的第一瓣放在你手心里。「哎，先别咬。当心牙。」'],
 ['坐着听一会儿。','隔着桥有个人在试话筒。试了十几声喂，最后一声是个小孩答的。小铃笑得往你背上靠了一下。','又一声「喂」。这回是小铃。等了好一阵，桥对面传来两声。']
]
function pause11(){
 let a=seats[s.rest-1]
 return show(s.rest===2?'steps'+pose12():'bank',!a?'「走累了。陪我坐会儿吧。这儿能听见桥那头的人说话。」':a[s.looked?2:1],(!a?seats.map(([x],i)=>B('@sit'+i,x)).join(''):!s.looked?B('@stay','再坐一会儿'):B('@reset','换个地方坐'))+back())
}
const mornings={
 cake:['三日月　／　八月二十日的橱窗','美雪　今早切白桃卷的时候，照旧把两头留在了案板上。我妈装进一个小盒，还给搁了两把勺子。她说，下午到藤原家，别又站在门口就吃光了。'],
 photo:['8/20　补洗','健一　照片洗了六张，修平非说我又数错了。我说多出来那张是留给昨天按快门的人的，麻烦他跑一趟。\n修平　那你倒是告诉我往哪儿送啊。'],
 sky:['08.20　六点十二分','葵　早上帮我妈晾被单，翻出阳台底下的旧篮子。麻绳断了一截，打个结试了试，刚好能垂到一楼。'],
 fish:['后院寄养池　下午歇半天','修平　前门已经上锁了，来接鱼从后院进。下午我去神社跟同学碰头，三点以后麻烦找我爸。\n妈，这张条子留到傍晚再揭，安田家还没来呢。'],
 club:['修　08/20　14:52','三脚架的一个脚短了，谁带了本厚点儿的书？\n葵　14:54　拿你那袋梨垫。\n修　14:55　梨是你带的。\n葵　14:55　那不行。'],
 bbs:['三浦　08/20　07:16　清扫完毕','昨晚掉了一只木屐的小朋友，明早上学经过问询处记得来拿。\n住在二楼　07:28　放暑假呢，三浦先生。\n三浦　07:31　哦。那我也回去睡了。']
}
function morning11(k){
 if(!s.end)return ''
 if(k==='diary')return '<div class="trace11">〔本站的本机收藏〕　'+B('porch','夹在首页的那一页')+'</div>'
 if(k==='town')return '<p class="trace11">08/20　会场已清扫完毕。遗失物请查'+B('bbs','今早的揭示板')+'。</p>'
 if(!Object.hasOwn(mornings,k))return ''
 let [title,body]=mornings[k]
 if(k==='cake'&&s.receipt&&cakes[s.receipt-1])body+='\n柜台右手边那份'+cakes[s.receipt-1][0]+'，我给你另放了冰袋。'
 if(k==='photo'&&s.kept)body+='\n美雪　给我换一张！我妈看了问我是不是在打喷嚏。'
 let idx=site14.indexOf(k);if(idx>=0&&pencilLine16(idx))body+='\n'+morning16(idx)
 return today19(k)+'<div class="morning11">'+entry(title,body)+(k==='sky'?B('tape','旧磁带 001'):k==='photo'?B('after','第六张照片'):k==='club'?B('diary','小铃的收藏夹'):'')+'</div><div class="archive20">過去ログ　／　八月十九日以前</div>'
}
function porch11(){
 if(!s.end)return frontDiary()
 let msg=['','胳膊有点酸。想了半天，昨晚替她举过一会儿扇子。','掏钥匙时，摸到一小片干了的橘子皮。','今早有人试广播。我差点也跟着喊了一声。'][s.lastRest||s.rest]||''
 return '<div class="leaf11"><small>2006 年 8 月 20 日　／　我的手帐</small>'+group()+'<p>照片背面透着几个反过来的字。贴着窗户看，原来是她写给健一的。</p><p class="ink11">这张要多洗一份。<br>给按快门的人。别收他钱啊。</p>'+(s.pin?'<p>右下角还画了个小小的'+esc(s.pin)+'。</p>':'')+'<p>'+msg+'</p>'+sketchPreview()+(s.replySong?'<div class="ink11">桥边的暗号　'+Array.from(s.replySong,n=>'宫商角徵羽'[n]).join(' ')+B('@duet','▷ 再听一遍')+'<div class="monitor11" aria-live="polite"></div></div>':'')+'</div>'+nav('after 回到合影|diary 放回原处')
}
function echoPage(k){
 if(k==='tape')return cassette()
 if(k==='porch')return porch11()
 if(k==='margin'||k==='duty')return evidence(k==='margin'?0:1)
}
function echoAction(a){
 let i=Number(a.at(-1)),v=s.spool||'',t=s.take||''
 if(a.startsWith('@sit')){s.rest=i+1;s.looked=0}
 if(a==='@reset'){s.rest=0;s.looked=0}
 if(a==='@stay'){s.looked=1;s.lastRest=s.rest}
 if(a==='@flip')s.fold=1-(s.fold||0)
 if(a.startsWith('@tag'))s.reel=(s.reel||0)^(1<<i)
 if(a.startsWith('@num')){if(v.length>=4)return;s.spool=v+i}
 if(a==='@undo')s.spool=v.slice(0,-1)
 if(a==='@test'){
  if(v!=='1458')return modal('葵的校对纸',v.length<4?'标签上还有空位。':v.slice(0,2)!=='14'?'她借走和交还录音机的时间，都记在机房值日簿上。':['1422','1448'].includes(v)?'时间对得上，可这趟是往东浦去的。相纸背面说车头朝哪儿？':'要写车子停在海风站的那一分钟。暑期平日表里，海风排在中间。')
  s.foundTape=true
 }
 if(a==='@sidea')return listen11('station')
 if(a==='@duet')return listen11(s.replySong+'_'.repeat(2)+s.replySong.slice(0,-1)+'_'+s.replySong.slice(-1))
 if(a.startsWith('@key')){
  if(t.length>=8)return modal('一口气只能记八下','「等会儿，等我先学这几个！」'+B('!close','好'))
  bell11(i);s.take=t+i
 }
 if(a==='@back')s.take=t.slice(0,-1)
 if(a==='@hear')return t?listen11(t):modal('试音','先敲一根栏杆吧。')
 if(a==='@send'){
  if(t.length<3)return modal('「再来两下？」','至少敲三个音，她才好记住。')
  s.replySong=t;s.take='';render(true)
  listen11(t.slice(0,-1)+'_'+t.slice(-1))
  return
 }
 let keyboard=document.activeElement?.dataset?.do===a&&document.activeElement.matches(':focus-visible')
 render(true)
 if(keyboard)app.querySelector('[data-do="'+a+'"]')?.focus({preventScroll:true})
 if(a==='@test')app.querySelector('.reel')?.scrollIntoView({block:'center'})
}
document.addEventListener('keydown',e=>{
 if(page!=='tape'||s.foundTape||pop.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select'))return
 let a=/^[0-9]$/.test(e.key)?'@num'+e.key:e.key==='Backspace'?'@undo':e.key==='Enter'&&e.target===document.body?'@test':''
 if(a){e.preventDefault();echoAction(a)}
})
function signatures(){
 let order=s.dpromise||'',names=seq.promise[0]
 return '<div id="quiz" class="roll11"><p>机房门口　／　把五张落款按值日顺序插回去。点错可以单独取下。</p>'+
 Array.from('一二三四五',(day,i)=>'<div><b>周'+day+'</b><span>'+['烤面包','借相机','单程票','两条鱼','画脚趾'][i]+'</span>'+(order[i]?B('@omit'+i,names[order[i]]+' ×'):'<i>待签</i>')+'</div>').join('')+
 '<p>'+names.map((n,j)=>order.includes(j)?'':B('!pick'+j,n)).join('')+'</p>'+B('!undo','取下最后一张')+B('!clear','清空')+'<hr>'+C('!submit','贴回签名页')+'</div>'
}

// 各人的旧物共用既有存档顺序，按物件分别呈现。
function table11(i){
 const z=fixes[i],key=archiveKeys[i],d=s['d'+key]||'',labels=[['初稿','改稿','定稿'],['袋一','袋二','袋三'],['海风上车','到托运处'],['退纸后','买珠后','分账后']][i]
 let slot=(j)=>d[j]?B('@out'+j,(z[3][d[j]]||'取下')+' ×'):'<i>　　</i>'
 let rows=labels.map((n,j)=>'<div><small>'+n+'</small>'+slot(j)+'</div>').join('')
 let pick=(j,n=z[3][j])=>d.includes(j)?'<span class="taken11">已放好</span>':B('!pick'+j,n)
 let choices=z[3].map((n,j)=>pick(j)).join('')
 if(i===0)choices=z[3].map((n,j)=>pick(j,'<small>纸片 '+n[0]+'</small><br>'+n.slice(2))).join('')
 if(i===1)choices=z[3].map((y,j)=>'<div>'+B('!view'+y,pic(y,'放大 '+y)+'放大 '+y)+pick(j,'装袋')+'</div>').join('')
 return '<section class="work11 wk'+i+'"><div class="slots11">'+rows+'</div><div class="items11">'+choices+'</div></section>'
}
safeKeys.readRelay='boolean'
function relay11(){
 if(page==='relay')s.readRelay=true
 let el=app.querySelector('#quiz.roll11')
 if(!el||s.readRelay)return
 el.querySelectorAll(':scope>div>span').forEach(e=>e.textContent='﹏﹏')

}
function valid11(k,v){
 if(k==='reel')return Number.isInteger(v)&&v>=0&&v<8
 if(k==='rest'||k==='lastRest')return Number.isInteger(v)&&v>=0&&v<=3
 if(k==='ordered'||k==='receipt')return Number.isInteger(v)&&v>0&&v<=cakes.length
 return true
}
