// 町内导览与地图。坐标以原图为准，字直接使用木版上的题签。
const stops14=[
 ['shrine','月见川神社',69,12,22,21],['fish','儿童广场 · 金鱼摊',65,72,16,19],
 ['desk','综合问询处',40,87,17,22],['traffic','月见川站',12,71,21,21],
 ['album','月见桥 · 河岸夜市',48,49,20,22],['schedule','主会场 · 舞台',78,45,21,21],['news','河堤会场 · 烟花观赏区',31,30,19,19]
]
function hotspot14(id,n,x,y,w,h){
 return '<button type="button" data-do="'+id+'" aria-label="'+n+'" class="over14" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></button>'
}
function plan14(pick=false){
 return '<div class="plan14">'+crop('town',382,558,818,415,'','月见川夏祭会场导览图')+stops14.map(([id,n,x,y,w,h],j)=>{
 let v=[0,1,-1,-1,-1,2,-1][j]
 return !pick?hotspot14(id,n,x,y,w,h):v<0?'':hotspot14('!choice0'+v,n,x,y,w,h)+(s.dfind?.[0]===String(v)?'<i class="circle14" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></i>':'')
 }).join('')+'</div>'
}
function map(){
 return '<div class="atlas14"><h2>会场导览图　'+B('!map','放大 ＋')+'</h2>'+plan14()+'<details><summary>会场名录</summary>'+stops14.map(([id,n])=>B(id,n)).join(' ')+'</details></div>'
}
function zoom14(pick=false){
 modal('月见川町　会场导览','<div class="zoom14">'+plan14(pick)+'</div><div class="row">'+B('&minus','－')+'　'+B('&one','原大')+'　'+B('&plus','＋')+'</div>')
 let box=pop.querySelector('.zoom14'),item=box.firstElementChild
 let z=1,pts=new Map(),dist=0,drag=false
 box.change=(v,x=box.clientWidth/2,y=box.clientHeight/2)=>{
 let a=z;z=Math.min(4,Math.max(1,v));item.style.width=z*100+'%'
 box.scrollLeft=(box.scrollLeft+x)*z/a-x;box.scrollTop=(box.scrollTop+y)*z/a-y
 }
 box.onpointerdown=e=>{if(!pts.size)drag=false;pts.set(e.pointerId,[e.clientX,e.clientY]);dist=0}
 box.onpointermove=e=>{
 let old=pts.get(e.pointerId);if(!old)return
 let x=e.clientX,y=e.clientY,dx=x-old[0],dy=y-old[1]
 if(!drag&&pts.size===1&&Math.hypot(dx,dy)<5)return
 drag=true;box.setPointerCapture(e.pointerId);pts.set(e.pointerId,[x,y])
 if(pts.size===2){
 let [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=box.getBoundingClientRect()
 if(dist)box.change(z*d/dist,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top)
 dist=d
 }else{box.scrollLeft-=dx;box.scrollTop-=dy}
 }
 box.onpointerup=box.onpointercancel=e=>{pts.delete(e.pointerId);dist=0}
 box.addEventListener('click',e=>{if(drag&&e.detail)e.stopPropagation()},true)
 box.step=n=>box.change(n?z+n:1)
 if(box.clientWidth<540)box.change(1.65)
}
const keeps14=()=>Object.keys(shelfNames).filter(k=>s['ref'+k])
Object.assign(safeKeys,{memo14:'string',vis14:'string',count14:'string',lens14:'boolean',press14:'boolean'})
const titles14={town:'町内首页',desk:'值班桌',album:'河岸夜市',find:'小铃的附页',diary:'小铃的夏日手帖',map:'会场导览',mail:'办公室邮箱',cases:'河岸夜市 · 画样',cabinet:'寄来的信封',register:'木版工房',verify:'展览题签',gather:'修平的来信',after:'二十日早晨',...shelfNames,...handTitles}
let positions14={},back14=false,mailStamp14=0
history.scrollRestoration='manual'
window.addEventListener('scroll',()=>{if(page&&!back14)positions14[page]=scrollY},{passive:true})
window.addEventListener('popstate',e=>{back14=!!e.state?.visit14;if(back14)prior15=page})
function land14(hold,old){
 let y=hold?old:back14||returning15?positions14[page]||s['y16'+page]||0:0;returning15=false
 if(!hold)try{history.replaceState({visit14:true},'','#'+page)}catch{}
 back14=false;scrollTo(0,y)
 if(y>0){
 let id=++mailStamp14,top=scrollY
 Promise.allSettled(Array.from(app.querySelectorAll('img')).map(i=>i.decode())).then(()=>{if(id===mailStamp14&&Math.abs(scrollY-top)<2)scrollTo(0,y)})
 }else mailStamp14++
}
function visits14(){
 let title=titles14[page]||(/^letter\d+$/.test(page)&&letters().find(m=>'letter'+m[0]===page)?.[2])
 if(title)s.vis14=[page,...(s.vis14||'').split(',').filter(k=>k&&k!==page)].slice(0,11).join(',')
 if(['town','diary'].includes(page)&&!(s.count14||'').split(',').includes(page)){
 s.count14=(s.count14||'')+','+page;let k=page==='town'?'visits':'hits';s[k]=(s[k]||0)+1
 }
}
function book(){journal23()}
function markReferences(){
 let host=app.querySelector('.reading,.mid')
 if(!host||!Object.hasOwn(shelfNames,page))return
 let el=document.createElement('div');el.className='tab14'
 el.innerHTML=B('^keep',s['ref'+page]?'从手帐取下':'夹进手帐')
 host.append(el)
}
function references(){
 let list=keeps14()
 modal('手帐夹页',B('!book','‹ 回到手帐','backBook23')+list.map(k=>'<details class="clipped"><summary>'+shelfNames[k]+'</summary>'+(k==='map'?map():(k==='film'?film():'')+entry('',pages[k][1]))+B(k,'原页')+'</details>').join('')+C('!close','合上手帐'))
}
function scan14(){
 let bar=document.querySelector('#bar')
 bar.classList.toggle('quiet14',page!=='album'&&!s.night)
 if(page==='letters'&&s.greet12)app.querySelector('.creek12')?.classList.add('waved14')
 document.body.dataset.sheet=page
 
}
function header(){toolbar23()}
function albumLink14(){
 s.yr=2006;s.zoom=1;scrollPos=.5;save();go('album')
}
function paperAction14(a){
 if(a==='&handle')return handle14()
 if(a==='&zoom')return zoom14(true)
 if(a==='&copy')return albumLink14()
 if(a==='&one'||a==='&plus'||a==='&minus')return pop.querySelector('.zoom14')?.step(a==='&one'?0:a==='&plus'?.5:-.5)
 if(a==='&flip'){
  s.lens14=!s.lens14;save()
  app.querySelector('.photo14').classList.toggle('back14',s.lens14)
  app.querySelector('.wallet14 > button').textContent=s.lens14?'正面':'背面'
  return
 }
 if(a==='&compare'){s.press14=!s.press14;return render(true)}
 if(a==='&glass')return modal('冲印袋　／　第 37 格',pic('ears-14','健一捂着两只耳朵')+B('!close','放回去'))
}

const reasons14={
 desk:'三浦把两张纸退了回来。柜台底下这个信封的登记和交接簿对不上。',
 find:'信封角上多了个退件戳。对方说，不记得在那儿买过两根糖。',
 promise:'复写纸上的几笔名字没能描在一起。',
 sugar:'美雪把纸袋折好送回来了。「这和我记得的那天有点不一样。」',
 order:'健一　「我明明只过了一次桥。这样洗出来，倒像是走了个来回。」',
 skywhere:'葵　「我小时候等车的地方，好像不长这样。」',
 sign:'修平　「老爷子看了半天，问我这是谁家的招牌。」',
 verify:'岩田在送印栏画了道斜线。「这张展签，澄江婆婆看了会难受的。」'
}
function welcome14(){
 modal('借我一场夏祭',crop('town',90,36,1406,214)+'<p>2006 年 8 月 19 日　月见川町　／　最后一届夏祭</p><p>你来问询处帮一天忙，刚坐下，一位婆婆就把伞递到你手里。她腾出手，在包里翻了半天，摸出一只旧相机的皮套。</p><p>「照片就不带走了。你们要印画，恐怕还用得上。」</p><p>等你看见伞柄上拴着的那尾红金鱼，想起来伞还没还她，婆婆已经走到桥头了。</p>'+C('!start','打开声音，坐到窗边')+B('desk','安静入座')+B('!close','町内首页')+postscript27.entry())
}
function desk14(){
 if(s.desk)return '<h2>窗边的桌子　／　八月'+(s.end?'二十':'十九')+'日</h2>'+
 (s.end?entry('三浦留的字条',s.handle14?'婆婆刚走。伞架上有一大排伞，我正打算帮她找呢，她手伸进去，捏住鱼尾巴一拎，就把那把蓝的拿走了。\n她问我，谁还记得替她把尾巴搁在外头呀。':'刚有个婆婆来拿伞。还没出门就说，鱼怎么不见了。我说哪能呢，替您掖在伞褶里了。她把伞撑开，晃了两下，笑得眼睛都看不见了。'):
 '<div class="row">'+B('letter1','来信　／　还欠铃一根')+'　'+(s.apple?B('letter2','回信　／　山下美雪'):'')+'　'+(s.hello?B('promise','八月十六日　／　约定'):'')+'</div>')+
 (s.team?wood14()+nav('cases 画样与落款|cabinet 第二层抽屉')+(s.register?B('register','展签存根'):''):B('&copy','河岸夜市　／　重绘本'))+
 '<details class="stub14"><summary>交接簿　／　三浦已签收</summary>'+nav('lost 深蓝布伞　综合问询处|found 银色相机　2005 年拾得|work 岩田的便条')+'</details>'
 return handover20()
}
function thread14(i){
 if(i===30&&ready21())return pane21()+reply21()+B('cases','桌上的画稿')+B('cabinet','旧信封')
 if(i===1)return fanFold18(true)+welcomeMail15()+'<div class="encl14">'+B('&copy','附件　河岸夜市　／　2006 年重绘本')+'</div>'
 if(i===2)return scrap18(0)+fish15('墨水洇开的信纸')+B('letter3','转寄给铃　／　关于两根苹果糖')
 if(i===3)return B('diary','签名档　／　铃的夏日手帖')
 if(i>=4&&i<=7)return overlap18(i)+proofLetter26(i-4)
 if(i>=11&&i<=14)return B('cases','《河岸夜市》　原稿')+(restored()===4?B('register','岩田工房　／　套印'):'')
 return ''
}
const parts14=[
'M182 542 Q183 506 202 487 Q179 459 201 404 L211 373 Q224 299 257 310 Q220 270 253 229 Q253 201 272 195 Q310 144 376 183 Q427 224 382 300 Q401 306 388 344 L399 391 Q420 416 413 444 Q428 470 404 501 L409 542 Z',
'M924 543 Q897 491 899 453 Q868 431 877 349 L872 259 Q876 221 893 223 L911 226 Q898 167 949 150 Q1002 118 1053 172 Q1073 200 1046 249 L1054 257 Q1071 234 1081 259 V543 Z M911 292 L917 335 L943 311 L948 359 L952 389 L914 388 Z',
'M643 541 L641 486 L654 453 L644 393 Q648 315 659 314 Q635 307 656 242 Q642 233 687 190 Q720 121 776 158 L788 181 Q846 220 823 282 L803 305 L800 321 L838 304 L854 329 L832 335 Q855 360 820 382 Q864 456 808 487 L773 493 L804 541 Z',
'M-1 543 V270 L47 238 L93 244 L105 221 Q51 173 114 132 Q166 106 210 153 Q222 170 203 212 Q187 277 152 263 L151 268 Q197 269 197 314 Q214 273 220 286 L211 318 Q237 285 236 301 L197 359 L183 365 L202 391 Q213 405 191 436 L200 485 Q182 516 182 543 Z'
]
function wood14(spot=-1,clean=false,omit=-1,proof=false){
 const all=(s.register||s.end)&&omit<0
 const masks=parts14.filter((shape,i)=>i===omit||(!all&&!s[friends[i]])).join(' ')
 const id='blocks14_'+(++maskCount23)
 // 原图 1080 × 540 坐标。两根苹果糖在第一次套色时就已印上。
 const candy='M307 316Q304 309 319 310Q339 309 337 316C351 331 334 353 324 348L324 361L319 361L319 349C304 348 292 329 307 316Z M361 306C357 299 393 307 392 312L389 314C402 329 383 344 370 340L367 352L362 353L365 339C345 334 348 313 361 306Z'
 const defs='<defs><filter id="'+id+'Edge" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5"/></filter><mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="270"><rect width="540" height="270" fill="white"/><g transform="scale(.5)"><path fill="black" filter="url(#'+id+'Edge)" d="'+masks+'"/><path fill="white" d="'+candy+'"/></g></mask></defs>'
 const image=' width="540" height="270" href="art/scroll.webp"/>'
 const draft=clean&&!all
 const ink=masks||draft?defs+'<rect width="540" height="270" fill="#e7d6ae"/><image class="draft14"'+image+'<image mask="url(#'+id+')"'+image:'<image'+image
 const label=all?'全幅':friends.map((k,i)=>s[k]?names[i]:'').filter(Boolean).concat('铃').join('、')
 return '<div class="wood14'+(draft?' pencil14':'')+'"><svg viewBox="0 0 540 270" role="img" aria-label="河岸夜市 · '+label+'">'+ink+(spot>=0&&masks&&!draft?'<path transform="scale(.5)" filter="url(#'+id+'Edge)" class="tissue14" d="'+parts14[spot]+'"/>':'')+'</svg>'+(s.tied20&&!proof?'<canvas class="cord20" width="940" height="330" aria-label="檐下的五只风铃"></canvas>':'')+'</div>'
}
function album(){
 let yr=s.yr||2006,scale=s.zoom||1,now=yr===2006,info={1983:'旧渡口　／　桥上的公共汽车',1993:'改道　／　站前的金鱼摊',2003:'未刊稿　／　雨中的河岸',2006:'河岸夜市　／　重绘本'}[yr]
 let img=now?wood14()+hotspot14('!girl','团扇背面的字',45,56,16,53)+hotspot14('&handle','伞柄',53,82,9,24)+hotspot14('!bridge','月见桥',50,18,32,14)+friends.map((k,i)=>s[k]?hotspot14('letter'+(4+i),names[i],[29,89,69,10][i],65,17,57):'').join(''):pic(yr,info)+point(49,48,yr===2003?'extra':'archive',info)
 return '<div class="nav"><h2>夏祭百景</h2>'+B('town','回到目录')+B('artist','寄存录')+'</div><div class="scroll" id="scroll"><div class="pan" id="pan" style="width:'+scale*100+'%;min-width:'+730*scale+'px">'+img+'</div></div><div class="nav"><b>'+yr+'　'+info+'</b>'+B('!minus','－')+B('!plus','＋')+'<input type="range" aria-label="移动画卷" id="slider" value="0">'+[1983,1993,2003,2006].map(y=>B('!year'+y,y,yr===y?'marked':'')).join('')+'</div><div class="talk">'+(now?B('!girl','团扇背面')+'　'+B('&handle','蓝伞')+'　'+B('!bridge','桥栏题记')+(s.team?B('cases','画样与题字'):''):B(yr===2003?'extra':'archive','原稿背面')+B('!year2006','重绘本'))+'</div>'+inserts()
}
function fan14(){
 if(s.first){s.foundgirl=true;save()}
 modal('团扇背面　／　铅笔字',fanFold18(s.first,true)+'<div class="fan14">'+wood14()+'</div><p>「那年在捞金鱼的地方，她赔我两根糖。我拿不下，就说另一根也先存在她那儿。她竟然真吃掉了。」</p><p>藤原铃　2002.8.17</p>'+B('older','日记　／　隔天')+(s.first?B('find','附页　／　给买糖的人'):B('desk','寄存处')))
}
const site14=['cake','photo','sky','fish'],heads14=['三日月洋果子店','森川摄影室','葵的天空日记','田中金鱼店']
function cases(){
 if(!s.team)return entry('河岸夜市　／　寄存稿','藤原澄江　寄存。袋口缝着棉线，里面还夹了几张照片。')+B('&copy','展开画卷')+B('desk','交接簿')
 return proofs16()
}
function verify(){
 if(!s.register)return cabinet()
 const sheets=[
 ['guest','藤原澄江　／　留言簿','四月十二日　「这个地方是铃花了很多时间做的。」'],
 ['proof','藤原铃　／　黄本夹页','「我　画矮一点。外婆说我已经比她高了。」']
 ]
 const leaves=sheets.map(([id,n,quote])=>B(id,'<small>'+n+'</small><br>'+(s[id]?quote:'（折在封底）'),'leafLink14')).join('')
 return ledger17()+entry('画签上的年份','藤原澄江　「印出来寄给我的时候，烦请把日期也印上。我跟她在窗边等过好几个夏天，怕自己也记错了。」\n[promise 石阶下的约定]　[extra 临时号外]　[artist 工房寄存录]')+
 '<div class="leaves14">'+leaves+'</div>'+(s.guest&&s.proof?task('verify'):wood14())
}
function addition14(p){
 let still=(id,cap)=>'<figure class="still14">'+pic(id+'-14',cap)+'<figcaption>'+cap+'</figcaption></figure>'
 let routes={
 lost:()=>still('umbrella','八月十九日　柜台旁　／　三浦摄'),
 found:()=>still('camera','森川摄影室提供　／　视窗右上角有道小划痕'),
 room:()=>still('lemons','门口的纸箱。已经拿走一个了。'),
 out:()=>'<div class="wallet14"><div class="photo14 '+(s.lens14?'back14':'')+'">'+B('&flip',pic('ears-14','第 37 格')+'<span>健一同学，生日快乐！<br>这张就算是我的第一件作品吧。<br><br>摄影　藤原铃　／　晴</span>')+'</div>'+B('&flip',s.lens14?'正面':'背面')+B('&glass','放大镜')+'</div>',
 fish:()=>'<div class="water14"><canvas aria-label="店门口的水槽，三尾金鱼在水草间游动"></canvas><small>店头水槽　　琉金两尾、黑出目金一尾</small></div>',
 tank:()=>'<div class="water14"><canvas aria-label="寄养池"></canvas><small>寄养　八月　／　还没人来接的三尾</small></div>',
 artist:()=>B('&copy','《河岸夜市》　2006 年重绘本'),
 mail:()=>s.sent?.length?'<div class="carbon14"><small>发件箱　／　最后一封</small><p>'+esc(s.sent.at(-1))+'</p>'+B('sent','发件箱')+'</div>':'',
 older:()=>s.foundgirl?B('find','八月十七日　／　相片背面'):'',
 archive:()=>s.foundgirl?B('find','八月十七日　／　相片背面'):'',
 
 schedule:()=>B('map','夏祭会场平面图'),
 skycat:()=>B('room','前一篇　／　搬家第三个月'),
 
 days:()=>s.team?B('pair','山下美雪　／　同一天'):'',
 work:()=>still('camera','森川摄影室　两份，底片已退'),
 catlog:()=>'<div class="contact14">'+pic('cat','车长在睡觉')+'</div>'
 }
 let html=Object.hasOwn(routes,p)?routes[p]():''
 if(['guest','proof','extra','artist'].includes(p)&&s.register&&!s.ink)html+=B('verify','展签　／　河岸夜市')
 
 if(p==='mail'&&s.team)html+=nav('cases 河岸夜市　画样|cabinet 办公桌　旧信')
 if(p==='sky')html+='<div class="dates14">'+nav('room 五月　寄来的包裹|skycat 六月　同名的猫|tape 七月　值日簿')+'</div>'
 if(p==='letter0')html+='<div class="prints14">'+B('lost',pic('umbrella-14','深蓝伞')+'失物版')+B('found',pic('camera-14','相机')+'寻人启事')+'</div>'
 if((friends.includes(p)||archiveKeys.includes(p))&&s.team)html+=B('cases','印样　／　河岸夜市')
 return html
}
let wave14=0
function living14(){
 let id=++wave14,cv=app.querySelector('.water14 canvas'),head=app.querySelector('.skyhead')
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 if(head&&!still){
  for(let i=0;i<20;i++){
   let star=document.createElement('i')
   star.style.cssText='left:'+(3+i*23%57)+'%;top:'+(4+i*i*11%35)+'%;animation-delay:-'+i*1.29+'s;animation-duration:'+(2.5+i%6)+'s'
   head.append(star)
  }
 }
 if(cv)water22(cv)
}

// 官网题头，桥后烟火的余光落在对应水面上。
function banner14(deco){
 if(calm13())return
 const cv=document.createElement('canvas')
 cv.width=1660;cv.height=252;cv.style.cssText='width:100%;height:100%;display:block'
 deco.append(cv)
 const g=cv.getContext('2d')
 g.scale(2,2)
 const bursts=[[358,21,57,0,'#ffc783'],[440,27,32,2.5,'#ffb5ce'],[555,6,59,4.6,'#fff6b3'],[489,39,18,5.8,'#ffa48f'],[627,13,14,7.9,'#d2e6ff']]
 let next=0,visible=true
 const io=window.IntersectionObserver&&new IntersectionObserver(([e])=>visible=e.isIntersecting)
 io?.observe(cv)
 function glow(x,y,r,c){
  let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c+'00')
  g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function tick(ms){
  if(!cv.isConnected){io?.disconnect();return}
  requestAnimationFrame(tick)
  if(!visible||ms<next||document.hidden)return
  next=ms+42
  let t=ms/1000
  g.clearRect(0,0,830,126);g.globalCompositeOperation='lighter'
  for(let j=0;j<10;j++){
   g.globalAlpha=.21+.12*Math.sin(t*2-j*.7);glow(663+j*8,85-j*2,8,'#ffae53')
  }
  for(let [cx,cy,r,offset,col] of bursts){
   let u=(t+10-offset)%10
   if(u>2.35)continue
   if(u<.36){
    let y=cy+(1-u/.36)**2*(57-cy)
    g.globalAlpha=.9;glow(cx,y,3,col);continue
   }
   let age=(u-.36)/2,light=Math.pow(1-age,1.6)
   g.globalAlpha=.35*light;glow(cx,cy,r*.68,col)
   for(let j=0;j<32;j++){
    let a=2*Math.PI*j/32+.03*Math.sin(j*29)
    let v=r*(1-.22*(j%3))
    g.globalAlpha=light*(.74+.25*Math.sin(32*age+j))
    g.beginPath()
    for(let k=0;k<=4;k++){
     let f=Math.max(0,age-.018*k),d=(1-Math.exp(-4*f))*v
     let x=cx+Math.cos(a)*d,y=cy+.7*Math.sin(a)*d+f*f*r*.5
     if(!k)g.moveTo(x,Math.min(y,55));else g.lineTo(x,Math.min(y,55))
    }
    g.lineWidth=.85;g.strokeStyle=col;g.stroke()
   }
   for(let j=0;j<12;j++){
    g.globalAlpha=light*(.23+.22*Math.cos(j+t*8))
    g.fillStyle=col;g.fillRect(cx+6*Math.sin(t*3+j*18)-4,98+2.3*j,3+9*age,.9)
   }
  }
 }
 requestAnimationFrame(tick)
}
function settle14(a){
 if(!a||calm13()||!Element.prototype.animate)return
 let choose=(css,frames,ms=330)=>app.querySelector(css)?.animate(frames,{duration:ms,easing:'cubic-bezier(.18,.64,.27,1)'})
 if(a.startsWith('~slide'))choose('.negative img',[{opacity:.42,filter:'sepia(.9) brightness(1.45)'},{opacity:1,filter:'none'}],470)
 if(a.startsWith('~flavour'))choose('.slip',[{transform:'translateY(-11px) rotate(-2deg)',opacity:.3},{transform:'translateY(2px)'},{transform:'none',opacity:1}])
 if(page==='sugar'&&a.startsWith('!choice'))choose('.lolly',[{rotate:'-14deg'},{rotate:'6deg'},{rotate:'-2deg'},{rotate:'0deg'}],510)
 if(a.startsWith('!pick')||a.startsWith('^tile')){
  let n=(s['d'+page]||'').length
  choose(page==='order'?'.rail button:last-of-type':page==='promise'?'.roll11>div:nth-of-type('+n+') button':page==='sign'?'.plank button:nth-child('+Math.max(1,(s.dsign||'').replaceAll('-','').length-1)+')':'.slots11>div:nth-child('+n+') button',[{transform:'translateY(-13px) rotate(4deg)',opacity:.45},{transform:'translateY(1px) rotate(-1deg)'},{transform:'none',opacity:1}])
 }
 if(a==='!press')choose('.wood14',[{filter:'grayscale(1) brightness(1.2)'},{filter:'grayscale(.3)'},{filter:'none'}],1250)
 if(a==='!submit'||a==='!fix')choose('.mailgrid .entry',[{opacity:.38,transform:'translateY(9px)'},{opacity:1,transform:'none'}],450)
}
function handle14(){
 if(!s.end&&!s.night){s.handle14=true;save()}
 modal('伞柄上的红鱼',pic('umbrella-14','藤原家的蓝伞')+'<p>尾巴缝过两回，第一回是红线，第二回换成了白的。扇子背后还有一行小得几乎看不清的字。</p><p>「外婆说不碍事，鱼生下来也不全是一个颜色的。」</p>'+B('older','八月的旧日记')+B('!close','合上'))
}
safeKeys.handle14='boolean'

