// 町内各店的纸品、印章和机房网页。图版与水景只在有关页面加载。
function mini22(i){
 return '<span class="mini22" aria-hidden="true" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></span>'
}
function book22(){
 const list=[
  [5,'西町','草莓角','2 个','蜡烛另包，别插在蛋糕上。两个人都说今天过生日的是对方。'],
  [4,'海风站','白桃卷','1 条','站长托我送去，放长凳右边。车长睡在左边，千万别把它吵醒。'],
  [7,'坡下洗衣店','空纸箱','1 只','底下的油纸剥掉了，窗子留给那孩子自己剪。'+B('topic0','后来他把车开出来了吗？')]
 ]
 const closed=bellTime21()>=2
 return '<section class="ledger22"><header><div><small>洋菓子　✽　三日月</small><h3>柜台留货簿</h3></div><div>八月十九日<br><i>午后三时前取件</i></div></header><div class="rubric22"><span>编号</span><span>取货人</span><span>品名</span><span>数量</span><span>取件</span></div>'+list.map(([img,n,item,q,txt],i)=>{
 let open=s.box20===i+1
 return '<button class="line22" data-do="w:localbox'+i+'" aria-expanded="'+open+'"><small>0'+(i+7)+'</small><span>'+n+'</span><span>'+mini22(img)+item+'</span><span>'+q+'</span><span>'+(closed?'<i class="paid22">已取</i>':'<i class="tick22">待取</i>')+'</span></button>'+(open?'<div class="carbon22">'+mini22(img)+'<div><small>柜台存根　No. 0'+(7+i)+'</small><p>'+txt+'</p></div></div>':'')
 }).join('')+'<div class="sign22">经手人　<span>山下 美雪</span> '+B('orderbook','客人联 ›')+'</div></section>'
}
function receipt22(){
 const i=s.receipt-1,c=cakes[i],count=s.amount||1
 return '<div class="ticket22"><div class="tear22"></div><header><span>✿　美雪的点心屋</span><small>客人联　'+(c?'No. '+(10+i):'未填写')+'</small></header><h2>点 心 预 订 笺</h2><div class="purchase22">'+mini22(c?i+4:7)+'<div><div>品名　<b>'+(c?c[0]:'　　　　　　')+'</b></div><div>份数　'+(c?count+' × '+c[1]+' 円':'　　　　')+'</div><div>合计　<b>'+(c?count*c[1]+' 円':'　　　　　')+'</b></div></div></div><div class="memo22">'+(!c?'预订笺还没填。橱窗里贴着这个月的价目表，您先慢慢挑。':s.forward21?'下一炉给您留好了，来取的时候报一下右上角的号码就行。':'盒底放了一小袋冰，赶慢车的话，回家就得放进冰箱。')+'</div><div class="sign22">'+(c?'<i class="paid22">已留</i>':'')+'　三日月洋果子店</div></div><div class="choose22">'+B('cakes',c?'回橱窗改订':'去橱窗看看')+' '+imprint(0)+'<small>预订记录仅保存在此浏览器</small></div>'
}
function pastries22(){
 let i=s.flavour||0,[n,price,copy]=cakes[i],q=s.ncakes||1
 return '<div class="cakewindow">'+pic('cake','三日月的点心柜')+'</div><div class="counter22">'+cakes.map(([name,v],j)=>B('~flavour'+j,mini22(j+4)+'<b>'+name+'</b><small>'+v+' 円</small>',i===j?'pick22':'')).join('')+'</div><section class="basket22"><h3>'+n+'</h3><p>'+copy+'</p><div class="qty22">'+B('~less','−')+'<output>'+q+' 份</output>'+B('~more','＋')+' <b>'+price*q+' 円</b></div>'+C('~take',bellTime21()>=3||i===0||i===2&&bellTime21()>=2?'预留下一炉':'留一张预订笺')+'　'+B('orderbook','翻看预订笺')+imprint(0)+'</section>'
}
function mailbox22(){
 let list=letters()
 return '<div class="mailtools22"><div class="tools12">'+['全部','未读','已标记'].map((t,i)=>B('%filter'+i,t,i===filter12?'marked':'')).join('')+'</div><label><input id="mailfilter" type="search" placeholder="查找信件" aria-label="搜索发件人、主题或正文"></label>'+B('%reset','重置')+'</div><div id="mailcount" role="status"></div><div class="mailfields"><span>发件人</span><span>主题</span><span>时间</span></div>'+list.map(([i,name,title])=>'<div class="mailrow">'+B('letter'+i,'<span><i class="env22" aria-label="'+(s['r'+i]?'已读':'未读')+'"></i>'+name+'</span><span>'+(s.flags12&1<<i?'★ ':'')+title+'</span><time>'+mailTime17(i)+'</time>',s['r'+i]?'':'hot')+'</div>').join('')+'<div id="peek22"></div>'
}
function peek22(){
 const el=$('peek22')
 if(!el)return
 let list=letters(),rows=[...app.querySelectorAll('.mailrow')],active
 function select(row){
  if(active===row)return
  active?.classList.remove('cursor22')
  active=row
  if(!row){el.innerHTML='';return}
  row.classList.add('cursor22')
  const [id,name,title,body]=list[rows.indexOf(row)]
  const fragment=document.createElement('div')
  fragment.innerHTML=links(body);fragment.querySelectorAll('button').forEach(b=>b.remove())
  const excerpt=Array.from(fragment.textContent.replace(/\s+/g,' ').trim())
  let end=Math.min(86,excerpt.length)
  if(end<excerpt.length){
    for(let i=end-1;i>=30;i--)if('。！？）」』'.includes(excerpt[i])){end=i+1;break}
  }
  const cut=end<excerpt.length&&!'。！？）」』'.includes(excerpt[end-1])
  el.innerHTML='<div class="peekHead22"><small>预览</small> <b>'+esc(title)+'</b></div><div class="peekBody22"><small>来自　'+esc(name)+'　　'+mailTime17(id)+'</small><p>'+esc(excerpt.slice(0,end).join(''))+(cut?'…':'')+'</p>'+B('letter'+id,'打开信件　›')+'</div>'
 }
 rows.forEach(row=>{row.onfocusin=()=>select(row);row.onpointerenter=e=>{if(e.pointerType==='mouse')select(row)}})
 let input=$('mailfilter')
 const update=()=>{
  const visible=rows.filter(r=>!r.hidden)
  el.classList.toggle('single22',visible.length===1)
  select(visible[0])
 }
 input.addEventListener('input',update);update()
}
function contacts22(){
 const contacts=[['cake','山下美雪','三日月洋果子店','点心摊'],['fish','田中修平','田中金鱼店','儿童广场'],['photo','森川健一','森川写真室','胶卷寄放处'],['sky','佐伯葵','海风线来信','邮件转寄'],['diary','藤原铃','小铃的夏日手帖','百景投稿'],['artist','岩田','版画工房','夏祭百景']]
 return '<h2>町内通讯录</h2><div class="names22">'+contacts.map(([id,name,site,duty])=>B(id,'<b>'+name+'</b><span>'+site+'</span><small>'+duty+'</small>')).join('')+'</div>'
}
function envelope22(i,a){
 return '<article class="entry paperMail22"><h2>'+esc(a[2])+'</h2><div class="routing22"><div>发件人　<b>'+esc(a[1])+'</b></div><div>收件人　夏祭百景转信台</div><time>2006 / 08 / 19　'+mailTime17(i)+'</time></div>'+a[3].split('\n').map(x=>'<p>'+links(x)+'</p>').join('')+'</article>'
}
function mount22(){
 if($('mailfilter'))peek22()
 const entry22=app.querySelector('.reading>.entry,.mid>.entry,.lace .entry')
 if(entry22){illustratePage22(entry22);format22(entry22)}
}


function gameCards22(){
 let faces=['猫','扇','雲','魚'],labels=['午睡的猫','团扇','云朵','金鱼']
 return '<section class="desk22"><header><span>SUZU ’02</span>机房角落　·　翻翻看</header><p>铃用剩下的画纸剪了八张小方片，背面都是我描的。<br>谁能用最少的次数把四对都翻出来？　——修</p><div class="memory">'+deck.map((t,i)=>{
 const j=faces.indexOf(t),seen=matches.includes(i)||turned.includes(i)
 return '<button data-do="~card'+i+'" class="'+(matches.includes(i)?'paired':seen?'face22':'')+'" aria-label="第'+(i+1)+'张，'+(seen?labels[j]:'未翻开')+'">'+(seen?mini22(j):'<span>朝顔<br><small>✿</small></span>')+'</button>'
 }).join('')+'</div><div class="scores22">试了 '+moves+' 次　'+B('~shuffle','重新洗牌')+imprint(4)+'</div>'+(matches.length===8?'<p class="chalk22">课间纪录　'+s.least+' 次　　值日生别擦！</p>':'')+'</section>'
}
const engrave22=[
'M18 60Q50 83 82 60M24 58V43Q27 30 46 31L70 35Q82 38 75 55Q69 68 52 65L37 62Q26 57 30 45Q34 35 46 37Q59 38 56 50Q54 58 44 55Q38 52 44 46M55 33L71 36M57 63L68 59M52 23Q66 16 66 30Q54 32 52 23L44 18',
'M19 35H34L40 27H59L65 35H81V68H19ZM24 35V29H32V35M20 44H36M65 44H81M20 61H37M65 61H81M49 36A15 15 0 1 1 48.9 36M48 41A10 10 0 1 1 47.9 41M42 50Q43 46 47 45M69 40H74',
'M18 49Q32 26 57 41L78 29L72 47L81 62L57 53Q35 70 18 49ZM28 45L30 45M36 38Q44 48 35 59M31 24L33 24M43 38Q57 23 62 36M45 58L57 67L56 54M43 46L55 49M25 69Q30 64 35 69T45 69T55 69T65 69',
'M19 64Q48 14 75 44Q84 58 62 68Q40 78 24 67Q13 55 26 43M52 17L56 31L70 34L57 41L60 56L49 47L36 55L40 41L28 33L43 32ZM68 24L68 32M64 28H72',
'M47 63L27 52Q18 30 43 26Q77 20 78 42Q77 54 52 63L52 78H46L47 63ZM32 44L50 62L44 31M60 32L50 62L70 44M31 52L68 52M49 62L34 35M50 62L68 36',
'M16 28Q51 33 84 28L80 35H20ZM24 45H76M35 36L31 70M41 36L38 70M59 36L62 70M65 36L69 70M23 70H77M48 36V45M28 51H72M45 57H55L58 62H42Z']
function seal22(i){
 const yes=hasStamp(i),ink=['#b53c42','#544476','#1a7364','#324990','#9d345a','#af3f20'][i]
 return '<svg viewBox="0 0 100 100" class="seal22" style="color:'+(yes?ink:'#b0a28a')+';transform:rotate('+(yes?[-11,7,-6,13,-3,6][i]:0)+'deg)" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="46" stroke-width="3" stroke-dasharray="85 1 42 2 144 1"/><circle cx="50" cy="50" r="40.5" stroke-width="1.6" stroke-dasharray="2 3"/><path d="'+engrave22[i]+'" stroke-width="2.7"/></g><text x="50" y="86" font-size="10" letter-spacing="1" fill="currentColor" text-anchor="middle">'+(yes?'月見川':'0'+(i+1))+'</text></svg>'
}
function passport22(){
 return '<section class="pass22"><header>月见川町　散步印帐<small>夏の散歩　•　2006</small></header><div class="stampgrid">'+stamps.map(([,icon,name,id],i)=>B(id,seal22(i)+'<b>'+name+'</b><small>'+(hasStamp(i)?'盖印留念':['本月甜点','散步相簿','三尾金鱼图鉴','星星电台','机房角落','树下的签筒'][i])+'</small>',hasStamp(i)?'ink22':'')).join('')+'</div></section>'+(s.stamps===63?entry('从印帐里滑出来的明信片','背面有一行小字，写着「下次来，记得坐靠海的那边」。')+pic('sky','夏夜站台')+B('~savecard','带走这张站台画'):B('tour','回观光案内'))
}
function station22(){
 return '<section class="radio22"><header>夜班电台 <small>STEREO　／　02</small></header><div class="dial22"><div class="ticker22">海风站　　听海</div><span id="radio" role="status">SIDE A　　0:00</span><i></i><svg viewBox="0 0 90 42" aria-hidden="true"><path fill="currentColor" d="M2 1Q19 3 39 17L56 14L85 3L68 16L87 20L56 21L37 28L18 41L27 26L14 23L2 24L19 18Z"/></svg></div><div class="keys22"><div class="synth" id="synth">'+Array.from({length:7},(_,i)=>B('~key'+i,''+(i+1))).join('')+'</div><div class="black22" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>'+B('~play','▶　播放','listen22')+imprint(3)+'</section>'+entry('八月十七日　葵','开头六个音是海风站的报时钟。我在家拿键盘试了一晚上，你们听听像不像？\n修　第三个音按错了吧？\n葵　我也觉得，今天特地跑去站里听了一回。你猜怎么着，站里也是这么响的。')
}
function illustratePage22(el){
 const artwork={menu:5,test:6,pair:5,recipe:4,store:3,tank:3,fishletter:11,cost:3,sea:12,shrine:14,inn:13,harbor:15,traffic:12,schedule:15,letters:11,buddies:1,about:3,relay:1,wall:0,booklet:2,links:11,skylist:12,skyold:12,train:12,skywhere:11,camera:8,order:9,backs:9,out:8,catlog:0}
 const i=artwork[page]
 el.dataset.paper=page
 if(i!=null){
  let dark=document.body.matches('.photo,.sky')
  el.insertAdjacentHTML('afterbegin','<span class="sketch22 '+(dark?'proof22':'')+'">'+mini22(i)+'</span>')
 }
 if(page==='fish'&&el.querySelector('h2')?.textContent.includes('歇业')){
  let paras=el.querySelectorAll('p')
  paras[3]?.classList.add('noteShop22')
 }
 if(page==='menu'||page==='store'||page==='test'||page==='schedule'){
  for(const p of el.querySelectorAll('p')){
   let t=p.firstChild
   if(t?.nodeType!==3)continue
   const m=t.textContent.match(/^(第一锅|第二锅|第三锅|甲|乙|丙|\d\d:\d\d)　/)
   if(m){let b=document.createElement('b');b.textContent=m[1];b.className='index22';t.textContent=t.textContent.slice(m[0].length);p.prepend(b)}
  }
 }
}


function timetables22(title,body){
 let rows=body.split('\n')
 function rail(a,b){
  const [label,route]=rows[a].split('　')
  return '<table><thead><tr><th>'+label+'</th>'+route.split(' → ').map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(a+1,b).map(row=>'<tr>'+row.split('　').map((col,i)=>i===0?'<th>'+col+'</th>':'<td>'+col+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 }
 return '<article class="entry"><section class="rail22"><div>'+mini22(12)+'<b>海風線</b><small>普通・快速　　暑期平日<br>2002 年 7 月改正</small></div>'+rail(0,5)+rail(5,8)+'<p>'+rows[8]+'</p></section>'+rows.slice(9).map(row=>'<p>'+links(row)+'</p>').join('')+'</article>'
}
function format22(el){
 const paragraphs=[...el.children].filter(p=>p.tagName==='P')
 let special=page
 if(special==='menu'){
  const rows=paragraphs.slice(1,4)
  const headings=['果子','糖衣','另添']
  rows.forEach((p,i)=>{
   const span=p.textContent.split('　／　')
   p.innerHTML='<b>'+headings[i]+'</b>'+span.map(item=>'<span>'+item.replace(/ (\d+ 円)/,'<em>$1</em>')+'</span>').join('')
   p.classList.add('list22')
  })
 }
 if(['recipe','days','older','guest','wall','slips','archive','about','post','relay','inn','booklet','fishletter','cost','links','buddies','camera','backs','store','test','photo','sent','letters','work','sign','order'].includes(special)){
  for(let [i,p] of paragraphs.entries()){
   let msg=p.textContent.trim()
   if(special==='archive'&&/^\d{4}｜/.test(msg)||['days','older','guest','wall'].includes(special)&&/(\d\d:\d\d|\d{4}\.\d\d\.\d\d)/.test(msg)||special==='recipe'&&/月.+日　/.test(msg)||special==='slips'&&/^[ABC]　/.test(msg)){
    p.classList.add('date22')
   }
   if(['inn','relay','booklet','backs'].includes(page)&&!p.querySelector('button')){
    let t=p.firstChild
    if(t?.nodeType!==3)continue
    let m=t.textContent.match(/^(杉屋|潮声馆|星期[一二三四五]|第.条|袋[一二三])[　：]/)
    if(!m)continue
    let b=document.createElement('b');b.textContent=m[1];b.className='index22';t.textContent=t.textContent.slice(m[0].length);p.prepend(b)
   }
   if(special==='fishletter'&&!p.querySelector('button'))p.classList.add(i%2?'noteShop22':'postmark22')
   if(special==='sent'&&s.sent?.length){
    p.insertAdjacentHTML('afterbegin','<small>寄件副本　'+String(i+1).padStart(2,'0')+'</small>')
    p.classList.add('sent22')
   }
  }
 }
 if(page==='links'){
  const homes=['diary','cake','photo','sky','fish']
  for(let link of el.querySelectorAll('button'))if(homes.includes(link.dataset.do)){
    link.classList.add('homeButton22',link.dataset.do+'Button22')
    link.insertAdjacentHTML('afterbegin',mini22([3,5,8,2,3][homes.indexOf(link.dataset.do)]))
  }
 }
}


function foster22(){
 let later=bellTime21()>=2
 return '<section class="foster22"><header>田中屋　寄养簿 <small>八月十九日</small></header><table><thead><tr><th>寄养人</th><th>寄放物</th><th>接回日</th></tr></thead><tbody><tr><td>青木家</td><td>琉金一尾</td><td>周日</td></tr><tr><td>高桥家</td><td>水草一盆</td><td>九月初</td></tr><tr><td>安田家</td><td>琉金两尾</td><td>廿三日</td></tr></tbody></table><div class="feed22"><b>饲料罐上的字条</b><p>'+(later?'安田家的小儿子傍晚又来电话，想让鱼听听他的声音。':'安田家回乡五天，小儿子总惦记着那两条鱼，今天上午已经来过两回电话了。')+'</p>'+B('w:localfeed',s.feed20?'把纸条放回去':'看看纸条背面')+(s.feed20?'<div class="back22">安田家来电　'+(later?'上午 Ⅱ　下午 Ⅲ':'上午 Ⅱ')+'<p>妈，我记的是电话次数，别照着喂啊。　修平</p><p>空罐子我拿走两个，洗衣店那孩子说车上还缺一对灯。　美雪</p>'+B('topic0','洗衣店那辆纸箱车')+'</div>':'')+'</div></section>'
}

