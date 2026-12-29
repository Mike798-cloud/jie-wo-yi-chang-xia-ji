// 夏祭の小物。图标和文字共用按钮，翻页、静音时可保留原来的焦点。
let maskCount23=0
function mark23(i){
 return '<span aria-hidden="true" class="mark23" style="--ix:'+((i%4)*100/3)+'%;--iy:'+(Math.floor(i/4)*100/3)+'%"></span>'
}
function toolbar23(){
 const unread=letters().filter(m=>!s['r'+m[0]]).length
 const current=page==='album'||page==='town'?page:document.body.matches('.mail')?'mail':page==='after'?'after':s.night?'night':''
 const key=bar.contains(document.activeElement)?document.activeElement.dataset.do:null
 const items=[['town','町内',0],['mail','信箱',1],['album','绘卷',2],['!book','手帐',3],['!music',s.audio?'声开':'声关',4],['!save','存档',5]]
 if(s.night&&!s.end)items.push(['night','夜市',15])
 if(s.end)items.push(['after','翌日',7])
 bar.innerHTML='<b>月見川 <em>夏祭百景</em></b>'+items.map(([id,name,i])=>B(id,mark23(i)+'<span>'+name+'</span>'+(id==='mail'&&unread?'<sup>'+unread+'</sup>':''))).join('')+(!local?'<small>存储不可用</small>':'')
 bar.setAttribute('aria-label','月见川夏祭')
 for(let el of bar.querySelectorAll('button')){
  const id=el.dataset.do
  if(id===current)el.setAttribute('aria-current','page')
  if(id==='!music'){el.setAttribute('aria-pressed',String(!!s.audio));el.setAttribute('aria-label',s.audio?'关闭声音':'打开声音')}
  if(id==='mail'&&unread)el.setAttribute('aria-label','信箱，'+unread+' 封未读')
  if(id==='!book'||id==='!save')el.setAttribute('aria-haspopup','dialog')
  if(id===key)el.focus({preventScroll:true})
 }
}
function journal23(){
 const seen=(s.vis14||'').split(',').filter(k=>k&&k!==page&&/^[a-z]+\d*$/.test(k))
 const list=stack16().filter(k=>k!==bookmark26()?.[0])
 const recent=seen.map(k=>{
  const t=titles14[k]||letters().find(m=>'letter'+m[0]===k)?.[2]
  return t?B(k,esc(t)):''
 }).join('')
 const tabs=list.map((k,i)=>'<li><small>0'+(i+1)+'</small>'+tag16(k)+'</li>').join('')
 const scraps=pencil16.map((x,i)=>pencilLine16(i)?'<p>'+mark26(picked26(i))+'<b>'+names[i]+'</b>　'+pencilLine16(i)+'</p>':'').join('')
 const clips=keeps14()
 modal('随身手帐','<section class="leaf14 book23"><header><small>月见川町　・　2006</small><h3>随身手帐</h3><span>八月'+(s.end?'二十日　日曜日':'十九日　土曜日')+'</span></header>'+
 '<div class="spread23"><div class="fold23"><h4>折过角的几页</h4>'+resume26()+(tabs?'<ol>'+tabs+'</ol>':'')+
 '<div class="clips23">'+mark23(13)+(clips.length?B('^shelf','翻开夹页　'+clips.length+' 张'):'<span>夹页袋 <small>还没夹进东西</small></span>')+'</div></div>'+
 '<div class="notes23"><label for="pencil14">'+mark23(12)+'铅笔记事</label><textarea id="pencil14" maxlength="260" rows="5" spellcheck="false">'+esc(s.memo14||'')+'</textarea><div class="count23"><span>'+(local?'保存在本机':'暂存于本页')+'</span><output for="pencil14"></output></div>'+scraps+'</div></div>'+
 noteBook19()+scribble21()+last17()+'<div class="tails23">'+windows15()+(recent?'<details><summary>刚才翻过的页面</summary>'+recent+'</details>':'')+'</div></section>')
 const field=$('pencil14'),count=pop.querySelector('.count23 output')
 const update=()=>count.textContent=field.value.length+' / 260'
 update()
 field.oninput=()=>{s.memo14=field.value;save();update()}
}
function settings23(){
 const name=titles14[page]||(/^letter/.test(page)?'来信':page==='album'?'夏祭百景':'月见川')
 return '<div class="case23"><div class="file23">'+mark23(5)+'<div><small>八月'+(s.end?'二十':'十九')+'日　／　上次停在</small><b>'+esc(name)+'</b></div></div><div class="switch23">'+B('#plain',mark23(2)+'画面　'+(s.plain19?'轻量':'自动'))+B('/pause',mark23(4)+['音乐与环境音','仅环境音','仅音乐'][s.quiet17||0])+'</div><p>换设备时，带上这份进度就能接着玩。</p><div class="files23">'+C('!backup','下载进度')+'<label>读入进度<input type="file" accept=".json" aria-label="读入进度" id="restore"></label></div><div class="restart23">'+B('!erase','重新开始')+'</div></div>'
}
function webmail23(tabs,main){
 const when=s.end?'20':'19'
 return '<header class="mailtop"><div><small>月见川夏祭　志愿者联络处</small>月见川 <i>WebMail</i></div></header>'+
 '<div class="mailgrid"><aside>'+tabs+'<div class="quota">共用信箱　02<br>2006 / 08 / '+when+'</div>'+mailShelf()+'</aside>'+main+'</div>'
}
function finish23(){
 print23()
 const menu=app.querySelector('.mailgrid aside nav')
 if(menu){
  for(let [j,btn] of [...menu.querySelectorAll('button')].entries()){
   btn.insertAdjacentHTML('afterbegin',mark23([1,7,13,14][j]))
   if(/^letter\d+$/.test(page)&&j===0)btn.setAttribute('aria-current','page')
  }
  if(page==='work'){
   const note=app.querySelector('.entry')
   if(note){
    note.classList.add('notice23')
    note.querySelector('h2').innerHTML='<span>八月十九日</span>岩田留的字条'
    note.querySelector('p')?.insertAdjacentHTML('afterbegin',mark23(8))
    note.querySelector('p:last-of-type')?.classList.add('related23')
   }
  }
 }
 const links=app.querySelectorAll('.entry p:not(.related23),.paperMail22 p')
 for(let row of links){
  if(row.querySelector(':scope>button')&&[...row.childNodes].every(c=>c.tagName==='BUTTON'||c.nodeType===3&&!c.textContent.replace(/[　\s／|·]/g,'')))row.classList.add('related23')
 }
 const targets=app.querySelectorAll('.choices button,.tools16 button,.nav button,.craft16 button')
 for(let el of targets)if(el.classList.contains('marked'))el.setAttribute('aria-pressed','true')
}

// 锅后沿、竹签和锅前沿依次绘制。果子落下时会被锅沿挡住。
function stove23(d,price){
 const fruit=['蜜柑','小苹果','山楂串'][d[0]],id=+d[0]
 const syrup=['#643020','#c22c16','#f4a345'][d[1]]||'#a6391b'
 const sprite='<image width="1536" height="1024" href="art/syrup23.webp"/>'
 const center=[347,784,1204][id]
 const grain=d[2]==0||d[2]==2?Array.from({length:21},(_,i)=>{
  const x=120*Math.cos(i*8.29),y=(id===2?313:355)+Math.sin(i*12.02)*(id===2?161:98)
  return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(d[2]==0?11:6)+'" ry="4.7" transform="rotate('+i*84+' '+x+' '+y+')" fill="'+(d[2]==0?'#fbd191':'#fff8c3')+'" stroke="#9e623187" stroke-width="2"/>'
 }).join(''):''
 const pot='<g clip-path="url(#pan23)">'+sprite+'</g>'
 const coating=s.wrap16?'<g class="gloss16"><g clip-path="url(#coat23)"><rect width="470" x="-235" height="498" fill="'+syrup+'" style="mix-blend-mode:multiply" opacity="'+(d[1]==2?.1:.35)+'"/>'+grain+'</g><path d="M-43 274q14 -12 29 -14M-60 291l-3 7" stroke="#fff7ce" stroke-linecap="round" stroke-width="12" fill="none"/><ellipse class="drop16" cx="0" cy="496" rx="9" ry="16" opacity="0" fill="'+syrup+'"/></g>':''
 const stick=fruit?'<g class="candy16"><g transform="translate(768 0)"><g clip-path="url(#pick23)"><g transform="translate('+(-center)+' 0)">'+sprite+'</g></g>'+coating+'</g></g>':''
 const cover=['M-155 344Q-152 237 0 216Q125 216 154 357Q154 494 -5 499Q-155 497 -155 344','M-140 327Q-116 198 -13 242Q126 177 142 345Q136 473 0 485Q-145 480 -140 327','M-54 214a54 54 0 1 1 108 0a54 54 0 1 1 -108 0 M-54 337a54 54 0 1 1 108 0a54 54 0 1 1 -108 0 M-54 454a54 54 0 1 1 108 0a54 54 0 1 1 -108 0'][id]||'M0 0'
 return '<div class="stove16"><svg viewBox="0 0 1536 1024" role="img" aria-label="铜锅'+(fruit?'与'+fruit:'')+'"><defs><clipPath id="pan23"><rect y="526" width="1536" height="498"/></clipPath><clipPath id="pick23"><rect x="-228" width="445" height="520"/></clipPath><clipPath id="coat23"><path d="'+cover+'"/></clipPath><clipPath id="rim23"><path d="M0 650H270 Q347 846 769 821 Q1190 846 1266 650 H1536 V1024 H0Z"/></clipPath></defs>'+pot+'<ellipse cx="769" cy="724" rx="435" ry="77" fill="'+syrup+'" opacity=".58" style="mix-blend-mode:'+(d[1]==2?'screen':'multiply')+'"/>'+stick+'<g clip-path="url(#rim23)">'+pot+'</g></svg><b>¥ '+price+'</b></div>'
}

// 画卷索引与大图共用相同着色层。缩放后，纸窗跟着实际可视范围移动。
function atlas23(){
 const scroll=$('scroll'),slider=$('slider'),pan=$('pan')
 // 悬停只擦亮原画的一笔，人物和桥的热区本身始终透明。
 const colored=pan.querySelector('.wood14 svg')
 if(colored){
  const shines={
   '!girl':'M405 265C406 238 436 212 465 212C480 212 495 220 502 234M433 300Q458 311 476 299',
   '&handle':'M550 342Q548 312 564 308C583 303 590 328 573 334',
   '!bridge':'M439 62Q553 17 672 62M456 66Q520 43 574 50',
   letter4:'M302 273Q308 257 322 259M354 263Q360 246 374 250',
   letter5:'M896 173L963 173M916 201A14 14 0 0 1 938 193',
   letter6:'M786 281L837 252M797 281L840 262',
   letter7:'M62 340L86 296M87 293L117 292'
  }
  const shine=document.createElementNS('http://www.w3.org/2000/svg','path')
  shine.setAttribute('class','shine23')
  shine.setAttribute('transform','translate(0 27) scale(.5)')
  shine.setAttribute('pathLength','100')
  colored.appendChild(shine)
  for(const area of pan.querySelectorAll('.over14')){
   area.onpointerenter=e=>{
    if(e.pointerType!=='mouse')return
    shine.setAttribute('d',shines[area.dataset.do]||'')
    shine.classList.add('on23')
   }
   area.onpointerleave=()=>shine.classList.remove('on23')
  }
 }
 const nav=slider.parentElement, map=document.createElement('div')
 map.className='guide23'
 const thumb=pan.querySelector('.wood14')?wood14():pic(s.yr,'')
 map.innerHTML='<div class="thumb23" aria-hidden="true">'+thumb+'<i></i></div>'
 const frame=map.querySelector('i')
 slider.before(map);map.append(slider)
 slider.step='0.1'
 const zoomIn=nav.querySelector('[data-do="!plus"]'),zoomOut=nav.querySelector('[data-do="!minus"]')
 zoomIn.setAttribute('aria-label','放大画卷');zoomOut.setAttribute('aria-label','缩小画卷')
 zoomOut.disabled=(s.zoom||1)<=1;zoomIn.disabled=s.zoom>=3
 const max=()=>Math.max(0,scroll.scrollWidth-scroll.clientWidth)
 function sync(){
  const size=scroll.clientWidth/scroll.scrollWidth
  map.hidden=max()<2
  if(!map.hidden){
   scrollPos=Math.min(1,Math.max(0,scroll.scrollLeft/max()))
   slider.value=scrollPos*100
   frame.style.left=100*scrollPos*(1-size)+'%';frame.style.width=100*size+'%'
   slider.setAttribute('aria-valuetext','画卷位置 '+Math.round(100*scrollPos)+'%')
  }
 }
 const place=()=>{scroll.scrollLeft=scrollPos*max();sync()}
 place()
 scroll.onscroll=sync
 slider.oninput=()=>{scroll.scrollLeft=max()*slider.value/100;sync()}
 let held=null,downX=0,drag=false
 const move=e=>{
   const rect=map.getBoundingClientRect()
   const x=(e.clientX-rect.left)/rect.width
   scroll.scrollLeft=Math.round((x-held)*scroll.scrollWidth);sync()
 }
 slider.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   e.preventDefault()
   downX=e.clientX;drag=false
   slider.setPointerCapture(e.pointerId)
   const rect=frame.getBoundingClientRect()
   held=e.clientX>=rect.left&&e.clientX<=rect.right?(e.clientX-rect.left)/map.getBoundingClientRect().width:scroll.clientWidth/scroll.scrollWidth/2
   move(e)
 }
 slider.onpointermove=e=>{if(held!==null&&slider.hasPointerCapture(e.pointerId)){if(Math.abs(e.clientX-downX)>3)drag=true;move(e)}}
 slider.onpointerup=e=>{
  if(held!==null&&!drag){held=scroll.clientWidth/scroll.scrollWidth/2;move(e)}
  held=null
 }
 slider.onlostpointercapture=()=>held=null
 if(typeof ResizeObserver==='function'){
  const ro=new ResizeObserver(place)
  ro.observe(scroll);ro.observe(pan);teardown15.push(()=>ro.disconnect())
 }
 let x
 scroll.onpointerdown=e=>{if(e.button===0&&e.pointerType==='mouse'&&!e.target.closest('button')){x=e.clientX+scroll.scrollLeft;scroll.setPointerCapture(e.pointerId)}}
 scroll.onpointermove=e=>{if(x!=null)scroll.scrollLeft=x-e.clientX}
 scroll.onlostpointercapture=()=>x=null
}

// 衣袋里的东西按当晚的选择装进手帐，右页只使用玩家已经看见的场景。
function pocket23(){
 const visits=[
  s.sweet&&['stall'+(s.share?3:2),'苹果糖的竹签',s.share?'她把两根竹签凑齐了比了比，说长出来的这一截也归你。':'装糖的纸袋粘住了，翻来翻去，怎么也找不到袋口。'],
  s.pin&&['stall'+(s.share?3:s.sweet?2:0),'发饰　·　'+esc(s.pin),s.pin==='金鱼'?'那条小金鱼别在耳朵旁边，一扭头，它就钻进头发里去了。':'「夹子先替我收着，别跟零钱放在一起呀。」'],
  s.mask&&['mask'+(s.peek?3:2),'狐狸面具',s.peek?'「刚才那张要是洗出来，你说光看鞋，能分得清咱俩吗？」':'小铃把面具往头上一推，额头上压出了一小道红印。'],
  s.nightFish&&['basin22','纸网　·　'+fishNames[s.nightFish-1],s.free?'「刚刚放回去的那条，你还认得出来吗？」':'网沿还在滴水。'],
  s.wish&&['ema3','树下的绘马',esc(s.wish)],
  s.lamp&&['bank','并排的河灯',s.heard?'「喊那么大声，桥对面的人都听见了。」':'两盏都折歪了，偏巧歪在同一边。'],
  s.shot&&[s.kept?'laugh':'group','河边的合影',s.kept?'没等健一喊到三，大家就都笑了。':'「等一等，摄影师也得站进来啊。」']
 ].filter(Boolean)
 return '<section class="pocket23"><header><h2>衣兜里的夏祭</h2>'+back()+'</header><div class="pocketPage23">'+(visits.length?visits.map(([img,title,txt],i)=>'<details name="leaves23"'+(i===visits.length-1?' open':'')+'><summary><i>0'+(i+1)+'</i>'+title+'</summary><figure>'+pic(img,title)+'<figcaption>'+txt+'</figcaption></figure></details>').join(''):'<div class="light23">'+mark23(15)+'<p>手伸进口袋，摸到几枚硬币。</p></div>')+'</div></section>'
}
function print23(){
 const el=app.querySelector('article.entry')
 if(!el)return
 const h=el.querySelector('h2')
 if(!h)return
 const heading=h.textContent
 if(page==='extra'&&heading.includes('号外')){
  el.classList.add('extra23')
  h.innerHTML='月见川新闻 <em>号外</em>'
  const ps=el.querySelectorAll('p')
  ps[2]?.insertAdjacentHTML('beforebegin','<figure>'+pic('2003','当年的河岸铅笔稿')+'<figcaption>河堤一带　／　月见川</figcaption></figure>')
 }
 if(page==='news')el.classList.add('bulletin23')
 if(page==='partners'){
  const icons={fish:3,cake:5,photo:8,artist:1,shrine:14}
  for(let b of el.querySelectorAll('button'))if(Object.hasOwn(icons,b.dataset.do)){
   b.insertAdjacentHTML('afterbegin',mini22(icons[b.dataset.do]));b.parentElement.classList.add('shops23')
  }
 }
 if(page==='artist'&&heading.includes('寄存录')){
  el.classList.add('atelier23')
  el.querySelector('p:nth-of-type(2)')?.insertAdjacentHTML('afterend','<figure>'+['1983','1993','2003'].map((id,i)=>'<div>'+pic(id,['旧渡口','站前','河岸'][i])+'<small>'+id+'</small></div>').join('')+'</figure>')
 }
 if(heading.includes('第二层抽屉')){
  el.classList.add('drawer23')
  el.querySelector('p')?.insertAdjacentHTML('afterbegin',mark23(13))
 }
 if(page==='find')el.querySelector('p')?.insertAdjacentHTML('afterbegin',mark23(10))
 if(['pair','drafts','stamp','post','news','promise','proof'].includes(page)&&!el.querySelector('.sketch22')){
  let motif={pair:12,drafts:5,stamp:14,post:1,news:0,promise:15,proof:3}[page]
  el.querySelector('p')?.insertAdjacentHTML('afterbegin',mark23(motif))
 }
 if(page==='sent'&&!s.sent?.length)el.querySelector('p')?.insertAdjacentHTML('afterbegin',mark23(7))
}
