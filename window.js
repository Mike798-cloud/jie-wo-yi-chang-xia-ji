'use strict'
function office20(inner){
 return '<div class="town office20">'+crop('town',90,36,1406,214,'town','月见川夏祭　町内首页')+'<div class="tabs">'+B('town','町内首页')+'<span>综合问询处　／　值班室</span>'+B('work','岩田的便条')+'</div><div class="paper20">'+inner+'</div></div>'
}
function handover20(){
 return '<div class="by20"><small>平成十八年　八月十九日</small>三浦　→　岩田</div><p class="lead20">电扇一转头，皮套里飘出一张洗坏的照片。画面下边有半只木屐，一根光秃秃的竹签。背面写着「还欠铃一根」。</p>'+intake16()+'<p class="pocket20">皮套底下还摞着六只空纸套。最薄的那只，封口歪歪扭扭地写着「按快门的人」。</p>'+fanFold18(false)
}
function intake16(){
 const d=s.ddesk||''
 return '<section class="intake16" id="quiz">'+['蓝伞的转交去向','相机的拾得年份'].map((n,i)=>{
  const item=tasks.desk[i].split('|')[d[i]]
  return '<div class="slip16">'+B(i?'found':'lost',pic(i?'camera-14':'umbrella-14',i?'银色相机与底片':'伞柄的红金鱼')+'<span data-name="'+(i?'寻人启事':'失物招领')+'">'+(i?'寻人启事　／　银色相机':'失物招领　／　深蓝布伞')+'</span>','record20')+'<div class="stub20"><small>控　08'+(17+i)+'</small>'+n+'</div><b class="'+(item?'':'blank20')+'">'+(item||'未填')+'</b>'+group16(i,d)+'</div>'
 }).join('')+C('!submit','把交接联压在玻璃下')+'</section>'
}
function misprint20(k,d,answer){
 if(d.includes('-')||d.length<answer.length)return k==='desk'?'电扇把复写纸吹歪了，底下那联还有空格。':'这张纸还没填完。'
 if(k==='desk')return d[0]!==answer[0]?'三浦指着伞尖。「后来又转了一回。认领签名上头还多了一行小字。」':'三浦把启事翻过来。「我写的是去年夏天。登报的日子倒是今年。」'
 if(k==='verify')return d[0]!==answer[0]?'岩田指指签名边上的日期。「约好的那天，跟咱们印画这天，隔了好几年。」':d[1]!==answer[1]?'三浦翻出一叠淋皱的报纸。最上头那张是临时加印的。':'岩田摇摇头。「蓝皮那本先来的。黄本送到的时候，铃已经搬了地方。」'
 if(k==='promise'){const j=[...d].findIndex((x,i)=>x!==answer[i]);return '修平把值日簿垫在底下。「怪了。星期'+'一二三四五'[j]+'这栏怎么对不上？」'}
 return reasons14[k]
}
// 五个风铃。存放图样的次序，版木和当晚的屋檐使用同一幅底稿。
Object.assign(safeKeys,{cord20:'string',paper20:'number',tied20:'boolean',heard20:'boolean',lift20:'number',answer20:'number',peek20:'number',feed20:'boolean',box20:'number',help20:'number',carry20:'number',ink20:'number'})
function valid20(k,v){
 if(k==='cord20')return typeof v==='string'&&[...v].sort().join('')==='01234'
 const max={paper20:3,lift20:5,answer20:2,peek20:3,box20:3,ink20:3,help20:4,carry20:2}
 return !Object.hasOwn(max,k)||Number.isInteger(v)&&v>=0&&v<=max[k]
}
const five20=['美雪','健一','葵','修平','铃'],signs20=['苹果糖','相机','燕子','金鱼','朝颜']
const hues20=['#a13224','#25436b','#466c67','#b9541c','#664779']
const drawings20=[
 'M-1 3L-1 19H2V3ZM0-10C-16-17-17 5-8 8Q-3 10 0 8C17 14 18-16 0-10ZM-1-11Q-2-22 10-17Q9-12-1-11',
 'M-16-9H-8L-5-14H6L9-9H16V12H-16ZM0-6A8 8 0 1 0 .1-6M0-3A5 5 0 1 0 .1-3M10-6H14V-3H10Z',
 'M0-6Q9-14 18-10L4 0L1 5L6 15L0 10L-7 15L-2 5L-4 1L-18-12Q-7-11 0-6',
 'M-8-2Q5-16 17 0Q5 15-8 3L-17 11L-15 0L-17-11ZM10-3A2 2 0 1 0 10.1-3',
 'M0-11C7-25 18-8 11-4C24-1 15 15 8 10C7 23-11 19-9 9C-24 12-21-7-11-5C-16-20-1-21 0-11ZM0-6L2-2L7-2L3 1L4 6L0 3L-5 6L-3 1L-7-2H-2Z'
]
function order20(){return s.cord20||'02413'}
function next20(){
 const o=order20(),j=o.indexOf('4')
 return Number(o[j===4?3:j+1])
}
function mates20(){return five20[next20()]}
function caption20(){return ['早く元気に','当番　鈴','氷　半額',''][s.paper20||0]}
const lines20=[
 '铃　「他们把那张纸挂出来啦？我知道是什么意思。每天听好几十遍，听见就得点一下头。你把它收起来好不好？」',
 '铃　「我去看过表了。今天轮到我关窗。你等我检查完后面两扇，一起走。」',
 '铃　「嘘。那个字别让卖冰的看见。我一会儿拿自己的钱补上。」',
 '铃　「白的就好。等我找到铅笔再说。你没在背面偷偷写字吧？」'
]
const side20=[
 '美雪　我的短册沾了糖，使劲拽才分得开。算了，就让它俩粘着吧。',
 'Ｋ　风一吹，朝颜就进镜头了。底片上有一条蓝边。留着？',
 '葵　你看，燕子停在朝颜上了。哎又飞了。等一下，风还会来。',
 '修　我绑的。谁说结打反了？我绑鱼袋一天绑好几十回。'
]
function draft20(){
 if(!s.team||s.night||s.register||s.block15||!s.friend19||finished()<2)return ''
 if(s.tied20)return chimeTrace20()+link20()
 let i=s.paper20||0,j=s.lift20||0
 const marks=Array.from(order20(),(m,k)=>'<button data-do="w:bell'+k+'" aria-pressed="'+(j===k+1)+'" aria-label="'+(j?'和':'拿起')+five20[m]+'的'+signs20[m]+(j?'换个位置':'')+'"><span>'+five20[m]+'</span></button>').join('')
 return '<section class="hang20"><h3>图样背面　／　机房窗外的五只风铃</h3><p class="inkTalk20">美雪　当年去探病，每人写一张，我记得是按学号排的。<br>Ｋ　不是。你看这张，铃跟我挨着。她说要自己排。</p><div class="rail20"><canvas width="940" height="330" aria-hidden="true"></canvas>'+marks+'</div><p class="response20" aria-live="polite">'+(j?five20[order20()[j-1]]+'那根线绕在手指上。'+B('w:drop','放回去'):'<b>'+mates20()+'的'+signs20[next20()]+'挨着铃的朝颜</b><br>'+(!i?'紫色的朝颜底下写着「早日康复」。':side20[next20()]))+'</p><p>'+lines20[i]+'</p><div class="edits20">'+['改写「今日值日」','写上「刨冰半价」','换一张白纸'].map((t,n)=>B('w:write'+(n+1),t,i===n+1?'marked':'')).join('')+'</div>'+(i?C('w:tie','把这五只系到窗外'):B('w:her','把纸和笔递给铃'))+'</section>'
}
function page20(p){
 if(!['cases','cabinet','register'].includes(p))return ''
 if(available19())return pair19()
 return draft20()
}
function morning20(){
 if(!s.tied20)return ''
 return '<div class="take20"><div class="rail20"><canvas width="940" height="330" role="img" aria-label="'+Array.from(order20(),i=>signs20[i]).join('、')+'"></canvas></div><p>'+[
 '', '三浦　门倒是锁好了。窗户怎么还支着一条缝？<br>美雪　她留给猫的。你别管。',
 '冰店大叔　昨天有四个人拿半价条来买冰。第五个拿了张画，问能不能也算。<br>大叔　给了。谁让她把我画得这么瘦。',
 '修　谁的纸上一个字都没有？<br>Ｋ　拿到灯底下。<br>修　……看见了。有个很浅的铅笔印。她写了个「明」。'
 ][s.paper20||0]+'</p><p>'+[
 '美雪　昨晚回来才发现，朝颜掉了半片。今早洗围裙，在口袋里找着了。上头还有糖。',
 'Ｋ　底片上那道蓝边，我爸要裁。我跟他说，爸，你往旁边挪挪，看玻璃上。能看见她举着风铃呢。',
 '葵　我把燕子拆下来带上了车。开出去两站，后排的小姑娘伸手来摸。她说，你这只怎么往家飞呀。',
 '修　早上去拆，五个结里就我那个还好好的。<br>美雪　那是我昨晚重新绑过的。'
 ][next20()]+'</p></div>'
}
function ring20(i){
 const c=context17()
 if(!c)return
 const bus=bed17?.bus||c.destination
 soundGrain17(c,bus,1960+i*94,38,.074,0,.49)
 soundGrain17(c,bus,4030+i*147,32,.042,.018,.21)
}
function action20(a,dragged=false){
 const n=Number(a.at(-1)),can=s.team&&!s.block15&&!s.register&&!s.night
 if(a==='morning'&&s.tied20&&s.end){
  s.seen19=(s.seen19||0)|16
  save();return go('club')
 }
 if(a==='listen'&&s.night){
  s.heard20=true;save();ring20(next20())
  modal('机房的窗沿　／　借来的风铃', '<div class="rail20 shade20"><canvas role="img" aria-label="'+Array.from(order20(),i=>signs20[i]).join('、')+'" width="940" height="330"></canvas></div><p>'+[ '', '「我跑回去看了。窗户留着一条缝，刚好够猫进来。你可别告诉值周老师。」','「糟了。真有人拿它去买冰。你身上带零钱了吗？」','「你说我现在写，会不会晃得特别厉害？你帮我捏一下底下。」'][s.paper20]+'</p>'+ (s.answer20?'<p>'+answer20()+'</p>'+B('!close','回到街上'):B('w:reply1',['','分我一扇窗吧。','一人补一半。','替她按住纸角'][s.paper20])+B('w:reply2','和她听一会儿风铃')) )
  return paintModal20()
 }
 if(a.startsWith('reply')){s.answer20=n;return action20('listen')}
 if(a.startsWith('help'))return doHelp20(n)
 if(a.startsWith('local'))return shopAction20(a)
 if(!can)return
 let target=''
 if(s.tied20&&a!=='redo')return
 if(a.startsWith('bell')){
  const o=order20().split(''),j=s.lift20-1
  ring20(+o[n])
  if(j>=0){if(n!==j)throw20={from:j,to:n,dragged};[o[n],o[j]]=[o[j],o[n]];s.cord20=o.join('');s.lift20=0}
  else s.lift20=n+1
  target=a
 }
 if(a==='drop')s.lift20=0
 if(a.startsWith('write')||a==='her'){s.paper20=a==='her'?(s.promise19===3?2:1):n;s.lift20=0;rustle(900,.2,.043);target=a}
 if(a==='tie'&&s.paper20){s.tied20=true;s.lift20=0;ring20(4)}
 if(a==='redo'&&!s.help20){s.tied20=false;s.lift20=0}
 render(true)
 if(target)app.querySelector('[data-do="w:'+target+'"]')?.focus({preventScroll:true})
 if(a==='tie'||a==='redo')app.querySelector('.hang20,.pocket20')?.scrollIntoView({block:'center'})
}
function answer20(){
 if(s.answer20===2)return ['美雪跑过来把粘在一起的两张纸轻轻揭开。她刚走开，风又把它们吹到一块儿去了。','隔着玻璃，健一朝你们举起相机。铃把手背到身后，偷偷比了个二。','燕子转了半圈。铃伸出食指，等它自己落回来。','纸鱼的尾巴扫过她的脸颊。她打了个很小的喷嚏。'][next20()]
 return ['','「那扇要往上提一下。我在底下垫了张数学卷子，别弄掉了。」','「我刚数完口袋里的钱。分你一口，好不好？我没吃有糖浆的那边。」','铅笔在你指头旁停住，纸背微微凸起。「不许翻过来。」'][s.paper20]
}
function paintModal20(){
 const c=pop.querySelector('.rail20 canvas'),g=c.getContext('2d')
 let prev=-100
 function draw(t){
  if(!c.isConnected||!pop.open)return
  if(!document.hidden&&t-prev>=45){g.clearRect(0,0,940,330);drawCord20(g,t/1000);prev=t}
  if(!calm13())requestAnimationFrame(draw)
 }
 draw(0)
}

function drawCord20(g,t,print=false){
 const night=g.canvas.closest?.('.map18,.shade20')
 g.save()
 g.lineCap='round';g.strokeStyle='#452b21';g.lineWidth=4
 g.beginPath();g.moveTo(-6,1);g.quadraticCurveTo(450,65,946,0);g.stroke()
 const o=order20()
 for(let j=0;j<5;j++){
  const [x,swing,moved]=print?[j,0,false]:swing20(g.canvas,j,t)
  const i=+o[j],lift=moved||!print&&!g.canvas.drag20&&g.canvas.closest?.('.hang20')&&s.lift20===j+1
  const phase=t*1.84-j*.45,air=Math.sin(phase)*.072+Math.cos(phase*2.13+j)*.023
  const hue=hues20[i]
  const line=(x1,y1,x2,y2)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
  g.save();g.translate(94+188*x,Math.sin((x+.5)*.628)*30+3);g.rotate(swing+(lift?-.14:air*.38))
  g.strokeStyle='#3c251e';g.lineWidth=4;line(0,0,0,42)
  g.translate(0,lift?10:38)
  if(night){g.shadowColor='#ffd96f';g.shadowBlur=20}
  let fill=g.createLinearGradient(-50,0,52,0)
  fill.addColorStop(0,'#c89764');fill.addColorStop(.46,night?'#fff7bf':'#fff9de');fill.addColorStop(1,'#eaae77')
  g.beginPath();g.moveTo(-54,74);g.bezierCurveTo(-75,-17,71,-30,54,74);g.bezierCurveTo(33,88,-35,88,-54,74)
  g.fillStyle=fill;g.fill();g.stroke();g.shadowBlur=0
  g.lineWidth=3;g.strokeStyle=hue
  for(let k=0;k<2;k++){
   g.beginPath();g.moveTo(-54,65-k*5);g.quadraticCurveTo(0,81-k*5,54,65-k*5);g.stroke()
  }
  g.fillStyle=hue;g.fillRect(-11,0,22,7)
  g.save();g.translate(0,41);g.scale(1.4,1.4);g.fill(new Path2D(drawings20[i]),'evenodd');g.restore()
  g.strokeStyle='#fff9da';g.lineWidth=5;line(-38,35,-33,25)
  g.translate(0,75);g.rotate(air*1.72+.06*Math.cos(phase*1.28)-swing*.69)
  g.strokeStyle='#562e25';g.lineWidth=2.4;line(0,0,0,39)
  g.fillStyle=hue;g.beginPath();g.arc(0,14,7,0,Math.PI*2);g.fill()
  g.translate(0,36);g.rotate(air*1.12)
  g.fillStyle=['#f8c296','#b6d4df','#c7d8bc','#f5d38d','#eccfce'][i]
  g.strokeStyle=hue;g.lineWidth=3;g.fillRect(-24,0,48,129);g.strokeRect(-24,0,48,129)
  g.fillStyle=hue;g.fillRect(-21,121,42,5);g.fillRect(-6,5,12,3)
  let text=['美雪','森川','葵','田中',s.end&&s.paper20===3?'明':caption20()][i].replace(/　/g,'')
  if(!print){
   g.textAlign='center';g.font='bold 24px serif'
   Array.from(text).forEach((c,l)=>g.fillText(c,0,76-(text.length-1)*13+26*l))
  }else if(text){
   g.save();g.translate(0,54);g.fill(new Path2D(drawings20[i]),'evenodd');g.restore()
   for(let k=0;k<text.length;k++)g.fillRect(-10,88+6*k,20,3)
  }
  g.restore()
 }
 g.restore()
}
function edition20(g){
 if(!s.tied20)return
 g.save();g.translate(739,2);g.scale(.35,.33);drawCord20(g,0,true);g.restore()
}
function hang20(){
 for(const c of app.querySelectorAll('.rail20 canvas,.cord20')){
  const g=c.getContext('2d')
  let clock=0
  const renderFrame=(t=clock)=>{clock=t;g.clearRect(0,0,940,330);drawCord20(g,t);return c.flight20&&t<1.5?16:55}
  if(c.closest('.hang20'))trackBells20(c,renderFrame)
  renderFrame(0)
  if(c.closest('.map18,.hang20')&&!calm13()){
   let inView=true
   if(window.IntersectionObserver){
    const watcher=new IntersectionObserver(([x])=>inView=x.isIntersecting)
    watcher.observe(c);teardown15.push(()=>watcher.disconnect())
   }
   tick19(c,t=>inView?renderFrame(t):240)
  }
 }
}
function banner20(){
 return s.tied20?'<button class="over20" data-do="w:listen" aria-label="屋檐上的五只风铃"><canvas class="cord20" width="940" height="330" aria-hidden="true"></canvas></button>':''
}
function mount20(){
 touch20();hang20();sounds20()
 const info=app.querySelector('.map18')
 if(info&&s.tied20&&s.answer20)info.querySelector('.over20')?.classList.add('known20')
}
 

function noteCord20(){
 if(s.answer20===2)return mates20()+'那只风铃挨着我的。风停了它还响了一下。'
 return ['','最里头那扇窗归你。给猫留道缝，它吃胖了。','冰钱我补上了。两个人分一碗，挖了好久才碰到你的勺子。','你替我按着纸，我只写了一个「明」。明天的明。'][s.paper20]||'明天见。'
}

// 谁把自己的纸条系在铃旁边，谁就有机会留在机房帮忙。
const hand20=[
 ['小雪　我把挂历拆下来了。纸我来接，两个名字挤在这一行，能看清吗？','把字号放大，印到袋底','两个人的字一样大，留在正面','妈把头一只新袋子倒扣在收银机上。底下那小妖怪张这么大口，差点把我俩的名字吃了。','刚才第一个拎走纸袋的是她外婆。出了门，举到眼前，看了好久。'],
 ['Ｋ　柜子我爸已经翻过了。他分得清哪年换的相纸。空白那格怎么办？','在空格背面写下天气','连着齿孔一起留下','爸在那行「雨」旁边写了个「大」。那天回来，袜子能拧出水。','谢谢。齿孔边上那个手指印是她的。我没舍得擦。'],
 ['葵　我找着当年的托运单了！一直以为夹在书里，刚才在我爸的烟盒背后摸到了。喂，纸飞机的机尾还空着呢。','写「到了打电话」','留下小卖部的号码','爸接的。听筒一搁，他就往院子里喊，跑快点，你女儿打电话来啦！我妈跑过来第一句，谁跑了？我才没跑。','小卖部的阿姨大着嗓门往外一喊，那边五个人一块儿挤上来，我一个字也没听清。'],
 ['修　账我自己算。你要是闲，替我看看，我这枚五円拿来干吗？退回去他们肯定又塞给我。','穿根绳，系在钥匙上','压在五个人的名字底下','老爷子那一大串钥匙里，我终于一摸就能找着后门那把了。','钉完才发现，把自己名字的最后一笔盖住了。算了，反正我认得。']
]
function help20(i){
 if(!s.tied20||s.help20||s.hand21===i+1||s.night||next20()!==i||!s[friends[i]]||s[archiveKeys[i]]||s['d'+archiveKeys[i]]||i===0&&s.joined18)return ''
 const a=hand20[i]
 return '<div class="offer20"><small>窗边传过来的一张纸　／　'+signs20[i]+'挨着朝颜</small><p>'+a[0]+'</p>'+B('w:help1',a[1])+B('w:help2',a[2])+'</div>'
}
function doHelp20(n){
 const i=archiveKeys.indexOf(page)
 if(i<0||!help20(i))return
 s.help20=i+1;s.carry20=n
 s[page]=true;s['d'+page]=fixes[i][4]
 if(i===0)s.joined18=true
 if(i===2){s.depart16=true;s.minute16=5;s.fare16=n}
 if(i===3){s.ledger16='470,380,405';delete s.coins16}
 s.sent??=[];s.sent.push(five20[i]+'，'+hand20[i][n]+'。')
 effect17('^tile');save();go('letter'+(11+i))
}
function written20(i){
 return s.help20===i+1&&s.carry20?hand20[i][s.carry20+2]:fixes[i][7]
}
function chimeTrace20(){
 if(!s.tied20)return ''
 let tail=s.help20?['','美雪忙着找橡皮。她说签错地方了，铃的名字写在柜台上了。','健一把装底片的信封塞过来。里面还有两枚没派上用场的回形针。','葵在站台上用力挥手。她把手里的纸飞机也挥出去了。','修平数完五个铜板，又把手伸到罐子里摸了一遍。'][s.help20]:''
 return '<div class="pocket20">'+fish15()+'　风铃挂好了。'+(s.help20?'':mates20()+'留在机房，帮铃系最后一个结。')+' '+(s.help20?'':B('w:redo','解开绳结'))+(tail?'<p>'+tail+'</p>':'')+'</div>'
}
function nightPaper20(){
 const n=s.shot?3:ready17()?2:(s.sweet||s.lamp||s.mask||s.wish||s.nightFish)?1:0
 const who=['美雪','修平','健一','葵'][n]
 const line=[
 '刚才有个小孩拿着一根空签子来，说照着这个再做一根。大小都没告诉我！',
 '金鱼我接手了。面具搁这儿，谁拿错了谁自己洗。',
 '试拍的那张别撕。没站进去的那个是我。等会儿让人帮忙。',
 '我在桥那头给你们占着位子。别跑，石阶刚洒过水。'
 ][n]
 return '<aside class="handbill20"><div><span>月見川　屋台だより</span><small>八月十九日</small></div><p>'+who+'　'+line+'</p>'+(s.tied20?B('w:listen',s.heard20?'再听一回风铃':'窗沿上，'+signs20[next20()]+'碰着朝颜'):'')+'</aside>'
}
function local20(p){
 if(p==='club'&&s.tied20&&!s.end)return '<p class="offer20">Ｋ　先别关窗。那串风铃还在外头。<br>铃　谁把我的朝颜跟'+mates20()+'那张挂一块儿的？<br>'+side20[next20()]+'</p>'
 if(p==='photo'&&!s.end)return '<div class="lightbox20"><small>NO. 12　／　海風駅　未採用</small><div>'+['cat','rain','bike'].map((k,i)=>B('w:localpic'+i,pic(k,['车长','借出去的伞','两辆自行车'][i])+'<span>▶　'+(12+i)+'</span>')).join('')+'</div><p>Ｋ　'+['底片裁了一半。窗户那边看才清楚。','拍的那班车一片糊，车长的耳朵倒很清楚。','这把伞现在还在楼下。','葵说她那辆没装车铃，叫我再翻翻底片。'][s.ink20||0]+'</p></div>'
 if(p==='sky'&&!s.end)return '<div class="window20"><small>通学途中　／　最后一排靠海的窗</small><div class="port20">'+pic((s.peek20??0)%2?'sky':'season2','隔着车窗看海风站')+'<i></i></div><p>'+['爸把窗玻璃擦得太干净了，害我一头撞上去，鼻尖到现在还疼。','认得那张凳子吗？我以前把钱塞在木头缝里，好买回程的票。','铃蹲在凳子底下比了好久，说缝再窄一点儿就好了，五円硬币正好卡住，掉不下去。','后来凳子搬走，布店阿姨在底下扫出三枚五円硬币。她问我是不是掉了钱，我只敢拿两枚。'][s.peek20||0]+'</p>'+B('w:localwind','拉过车窗')+'　'+B('catlog','健一也拍过这张凳子')+'</div>'
 if(p==='cake'&&!s.end)return book22()
 if(p==='fish'&&!s.end)return foster22()
 if(p==='topic0')return cart21()
 return ''
}
function shopAction20(a){
 const n=Number(a.at(-1))
 if(a==='localwind'){s.peek20=((s.peek20||0)+1)%4;effect17('^tile')}
 if(a==='localfeed')s.feed20=!s.feed20
 if(a.startsWith('localbox'))s.box20=s.box20===n+1?0:n+1
 if(a.startsWith('localpic')){
  s.ink20=n+1;save()
  const [k,t,place,meta,txt]=photos[n===0?0:n===1?2:1]
  const aside=app.querySelector('.lightbox20 p')
  if(aside)aside.textContent='Ｋ　'+['车长的耳朵倒是洗得挺清楚。','这把伞现在还在楼下。','葵说车子不是她的。她那辆没有铃。'][n]
  return modal('森川　／　'+(12+n)+'　'+t,pic(k,t)+'<p>'+place+'　'+meta+'</p><p>'+txt+'</p>'+B(n===0?'sky':'contact',n===0?'葵拍过的另一班车':'散步相簿'))
 }
 render(true)
 const btn=app.querySelector('[data-do="w:'+a+'"]')
 if(btn)btn.focus({preventScroll:true})
 if(a==='localwind'&&!calm13())app.querySelector('.port20 i')?.animate([{transform:'translateX(0)'},{transform:'translateX(-270%)'}],{duration:1100,easing:'cubic-bezier(.33,.1,.22,1)'})
}


// 从同一排风铃拿起一只，移动时邻近的绳结让位。触屏上下滚动不接管。
let throw20=null
function trackBells20(c,redraw){
 const rail=c.parentElement,buttons=Array.from(rail.querySelectorAll('button'))
 let hand=null
 function release(){
  hand=null;c.drag20=null
  rail.classList.remove('moving20')
  buttons.forEach(b=>b.classList.remove('drop20'))
  redraw()
 }
 rail.onpointerdown=e=>{
  const b=e.target.closest('button'),i=buttons.indexOf(b)
  if(i<0||!e.isPrimary||e.button!==0)return
  hand={id:e.pointerId,x:e.clientX,y:e.clientY,from:i,to:i,b}
 }
 rail.onpointermove=e=>{
  if(e.pointerId!==hand?.id)return
  const dx=e.clientX-hand.x,dy=e.clientY-hand.y
  if(!c.drag20){
   if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx))return release()
   if(Math.abs(dx)<7)return
   hand.b.setPointerCapture(e.pointerId)
   rail.classList.add('moving20')
   ring20(+order20()[hand.from])
  }
  const x=Math.min(4,Math.max(0,hand.from+5*dx/rail.clientWidth))
  const dest=Math.round(x)
  c.drag20={from:hand.from,x,to:dest}
  if(dest!==hand.to){
   hand.to=dest
   buttons.forEach((b,i)=>b.classList.toggle('drop20',i===dest))
  }
  redraw()
 }
 rail.onpointercancel=()=>release()
 rail.onlostpointercapture=e=>{if(hand?.id===e.pointerId)release()}
 rail.onpointerup=e=>{
  if(hand?.id!==e.pointerId)return
  const {from,to}=hand,drag=c.drag20
  release()
  if(!drag)return
  e.preventDefault()
  if(to===from){s.lift20=0;render(true);return}
  s.lift20=from+1
  action20('bell'+to,true)
 }
}
function swing20(c,j,t){
 const drag=c.drag20,flight=c.flight20
 let x=j,v=0,lift=false
 if(drag){
  if(j===drag.from){x=drag.x;lift=true;v=(j-x)*.022}
  else if(j===drag.to)x=drag.from
 }else if(flight){
  const p=Math.min(1,t/.42),sign=j===flight.from?1:j===flight.to?-1:0
  if(sign){
   if(!flight.dragged)x+=sign*(flight.to-flight.from)*(1-p*p*(3-2*p))
   v=sign*Math.sign(flight.to-flight.from)*Math.sin(t*13)*.19*Math.exp(-3.1*t)
  }
 }
 return [x,v,lift]
}
function touch20(){
 const el=app.querySelector('.hang20')
 if(!el)return
 const list=el.querySelectorAll('.rail20 button'),o=order20()
 list.forEach((b,k)=>{
  if(o[k]==='4'||+o[k]===next20())b.classList.add('neighbour20')
 })
 const f=throw20
 throw20=null
 if(f&&!calm13()){
  const field=el.querySelector('canvas')
  field.flight20=f
  for(const i of [f.from,f.to]){
   if(!f.dragged&&Element.prototype.animate)list[i].querySelector('span').animate([{transform:'translateY(-3px)',opacity:.25},{transform:'translateY(0)',opacity:1}],{duration:420})
  }
 }
}
function link20(){
 if(!s.tied20||s.night||s.register)return ''
 const i=next20(),k=archiveKeys[i]
 if(s.hand21===i+1||!s[friends[i]]||s[k]||s.help20||s['d'+k])return ''
 const text=['小雪把半张包装纸夹进了挂历。','健一在冲印袋底下垫了张白纸。','葵把烟盒里的存根拍给了你。','修平在账本上压了一枚五円。'][i]
 return '<div class="contact20">'+B(k,text)+'</div>'
}

// 同一首曲子结束后让一段环境声留在前景，后台不计时间。
let gap20=0,radioTimer20=0,lastBed20=''
function holdMusic20(){
 clearTimeout(radioTimer20)
 if(!gap20||document.hidden||!s.audio)return
 radioTimer20=setTimeout(()=>{
  if(document.hidden||!s.audio)return
  gap20=Math.max(0,gap20-1)
  if(gap20)holdMusic20()
  else music()
 },1000)
}
function theme20(){
 const path='art/'+(s.night&&!s.end?'night':'summer')+'.mp3'
 const changed=sound.getAttribute('src')!==path
 if(changed||!s.audio||s.quiet17===2){gap20=0;clearTimeout(radioTimer20)}
 if(!s.audio||s.quiet17===1||document.hidden||gap20){
  sound.pause()
  return
 }
 if(changed)sound.src=path
 sound.volume=volume17()
 if(sound.paused)sound.play().catch(()=>{})
}
function endTheme20(){
 if(!s.audio)return
 gap20=s.quiet17===2?0:s.end?60:s.night?26:39
 if(!gap20)return theme20()
 holdMusic20()
}
function tuneWindow20(){
 sound.loop=false
 sound.addEventListener('ended',endTheme20)
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   clearTimeout(radioTimer20);sound.pause()
   return
  }
  if(!page)return
  if(gap20)holdMusic20()
  else if(!$('radio'))theme20()
 })
 window.addEventListener('pageshow',e=>{if(e.persisted&&s.audio){if(gap20)holdMusic20();else theme20()}})
}
tuneWindow20()
function sounds20(){
 if(!s.audio||s.quiet17===2||document.hidden||!bed17)return
 const {c,bus}=bed17
 let emit=(...args)=>soundGrain17(c,bus,...args)
 if(page==='desk'&&lastBed20!=='desk'){
  // 合页响两下，风把薄纸吹到桌角。
  emit(470,1.2,.045,.19,.23,'lowpass',240)
  emit(2600,1,.036,.42,.51,'bandpass',700)
 }
 if(page==='cake'&&lastBed20!=='cake'){
  emit(875,1.4,.053,0,.11);emit(2040,29,.065,.1,.6);emit(3410,24,.033,.22,.45)
 }
 if(page==='night'&&s.greeting18&&lastBed20!=='night'&&s.tied20){
  const wait=setTimeout(()=>{if(bed17?.bus===bus&&!pop.open)ring20(next20())},1850)
  teardown15.push(()=>clearTimeout(wait))
 }
 if(page==='fire'&&s.hush17){
  // 快门咬合之后，河风和木屐声陆续回来。
  footsteps17()
  emit(300,.7,.048,.86,3.1,'lowpass',590)
  emit(1670,.9,.022,1.65,1,'bandpass',670)
 }
 if(page==='after'&&lastBed20==='fire'){
  emit(930,.5,.069,.34,.59,'bandpass',2080)
  emit(370,1,.068,.53,.23)
 }
 lastBed20=page
}
function portrait20(actor){
 const film=s.held19?[[0,3]]:s.seat19?[[0,2],[.46,3]]:[[0,0],[1.46,1],[2.18,2],[7.95,0],[10.3,2],[18.8,1],[19.8,3]]
 const alt=['小铃转头望向桥那边','她低头看扇子','她抬眼看你，嘴唇微微张开','她笑着把扇子往前递']
 let i=0,busy=false
 actor.alt=alt[film[0][1]]
 if(calm13()){if(s.seat19)actor.alt=alt[3];return}
 const frame=async n=>{
  busy=true
  try{
   const img=await pool15.fetch('quiet'+n)
   if(!actor.isConnected)return
   if(document.hidden||pop.open){i--;return}
   inkFrame17(actor,img.src,alt[n],true,178)
   if(n===1||n===3)rustle(730,.36,.016)
  }catch{}finally{busy=false}
 }
 tick19(actor,t=>{
   if(busy)return 48
   if(i===film.length-1)return false
   const [time,n]=film[i+1]
   if(t>=time){i++;frame(n)}
   else if(t>=time-.8&&!navigator.connection?.saveData)pool15.fetch('quiet'+n).catch(()=>{})
   return 48
 })
}
function shutter20(pose){
 const host=app.querySelector('.stage')
 if(!host||calm13()||!host.animate)return
 // 快门合拢前，旧取景框只停留一瞬。随后露出的始终是空下来的河岸。
 const layer=document.createElement('div')
 layer.className='iris20';layer.setAttribute('aria-hidden','true')
 layer.innerHTML='<div>'+pic('last'+pose)+'</div><i></i>'
 host.appendChild(layer)
 const blade=layer.querySelector('i'),still=layer.firstChild
 const hide=still.animate([{opacity:1},{opacity:1,offset:.26},{opacity:0,offset:.28},{opacity:0}],{duration:970,fill:'forwards'})
 const close=blade.animate([{transform:'translateY(-100%)'},{transform:'translateY(0)',offset:.18},{transform:'translateY(0)',offset:.40},{transform:'translateY(102%)'}],{duration:970,easing:'cubic-bezier(.24,.16,.26,1)',fill:'forwards'})
 close.onfinish=()=>layer.remove()
 teardown15.push(()=>{hide.cancel();close.cancel();layer.remove()})
}
function postcard20(){
 const box=app.querySelector('.envoi16'),old=box?.querySelector('.turnover16')
 if(!old)return
 const focus=Array.from(box.querySelectorAll('[data-do=":flip"]')).indexOf(document.activeElement)
 const prev=old.getBoundingClientRect()
 s.flip16=!s.flip16
 if(s.flip16)s.open17=true
 save()
 // 只换纸套。清晨的照片、展开的旧帖和播放器保持原样。
 box.outerHTML=envoi16()
 const card=app.querySelector('.turnover16'),end=app.querySelector('.end17')
 if(end)end.hidden=!s.open17
 if(focus>=0)app.querySelectorAll('.envoi16 [data-do=":flip"]')[focus]?.focus({preventScroll:true})
 if(prev.top<48||card.getBoundingClientRect().bottom>innerHeight-8){
  const top=Math.max(60,(innerHeight-card.offsetHeight)/2)
  scrollBy(0,card.getBoundingClientRect().top-top)
 }
 turn20(old)
}
function turn20(old){
 const paper=app.querySelector('.turnover16')
 if(!paper||!old||calm13()||!paper.animate)return
 const ghost=old.cloneNode(true)
 ghost.inert=true;ghost.tabIndex=-1;ghost.setAttribute('aria-hidden','true')
 ghost.classList.add('ghost20')
 ghost.removeAttribute('data-do')
 const box=paper.parentElement
 box.style.position='relative'
 paper.after(ghost)
 const pos=()=>{ghost.style.left=paper.offsetLeft+'px';ghost.style.top=paper.offsetTop+'px';ghost.style.width=paper.offsetWidth+'px';ghost.style.height=paper.offsetHeight+'px'}
 pos()
 const t={duration:560,fill:'both',easing:'cubic-bezier(.35,.07,.18,.99)'}
 const flip=ghost.animate([{transform:'perspective(960px) rotateY(0deg)'},{transform:'perspective(960px) rotateY(-90deg)',filter:'brightness(.69)',offset:.49},{opacity:0,offset:.5},{opacity:0}],t)
 const back=paper.animate([{opacity:0,transform:'perspective(960px) rotateY(90deg)'},{opacity:0,offset:.49},{transform:'perspective(960px) rotateY(88deg)',filter:'brightness(.74)',opacity:1,offset:.5},{transform:'perspective(960px) rotateY(0)',filter:'brightness(1)',opacity:1}],t)
 const clear=()=>{flip.cancel();back.cancel();ghost.remove()}
 back.onfinish=()=>{clear();const k=teardown15.indexOf(clear);if(k>=0)teardown15.splice(k,1)}
 teardown15.push(clear)
 rustle(1330,.33,.04)
}

