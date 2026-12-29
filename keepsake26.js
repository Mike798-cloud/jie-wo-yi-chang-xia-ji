'use strict'
// 四张校样的边花。网页、扇面回忆和导出的版画共用同一组刻线。
const blocks26=[
 ['一对糖苹果','M14 29L8 9M20 29L25 9M12 23L9 24M21 24L25 25','M3 8Q4 2 9 3C14 0 19 11 12 15Q3 18 3 8ZM18 10Q17 3 24 4C32 2 34 14 26 17Q20 18 18 10Z','M6 9Q6 5 10 6M21 10Q21 7 24 7'],
 ['半个苹果','M9 8Q15 0 22 4M14 6L15 10M20 17L29 25','M7 8Q13 8 18 13Q16 21 10 25C4 22 0 10 7 8ZM23 9Q30 10 28 18L22 24L15 21Z','M8 11Q6 12 7 15M22 12L18 19'],
 ['卷尾','M3 8L28 3L31 24L6 29Z M7 12L25 8L27 20L9 24Z M6 9L8 9M12 8L14 8M18 7L20 7M24 6L26 6M9 26L11 26M15 25L17 25M21 24L23 24','M10 23Q8 17 14 16C10 9 22 8 19 15Q24 15 26 20Z','M16 13L17 13'],
 ['两张相片','M3 8L19 2L21 7M6 25L3 8M7 9L28 6L30 27L9 30Z M10 12L25 9L27 22L12 24Z','M12 23L16 16L19 19L23 14L26 21Z M13 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',''],
 ['燕子','M1 22Q7 20 10 21M5 26L22 25M23 23L30 22','M2 13L8 10Q12 2 26 2L15 11Q20 12 31 8L22 14L29 16Q17 14 12 16Q9 17 2 13Z M11 14Q18 16 19 23L7 15Z','M9 12L10 12'],
 ['车站的长凳','M3 20L29 19L25 14H7Z M7 19L6 27M25 19L26 27M8 14V6H24V14M4 26L13 26M21 27L30 27','M5 5L26 4V11L5 12Z','M7 8L24 7'],
 ['翻开的书','M2 8Q10 5 16 10Q22 4 30 7L29 24Q22 22 16 27Q9 23 3 25Z M16 10V26M6 12L12 13M6 16L11 17M19 18L26 16','M20 7L24 5V16L22 14L20 17Z',''],
 ['翘尾的金鱼','M9 9Q13 5 16 7M8 24Q11 21 17 23M20 21Q22 24 24 24','M2 16Q8 7 19 14Q21 9 23 8L30 5Q29 12 24 16Q30 16 30 23Q22 21 19 18Q9 27 2 16Z','M7 15L8 15M11 12Q15 17 10 20']
]
function picked26(i){
 const j=s.words16?.[i]
 return s[friends[i]]&&(j==='0'||j==='1')?2*i+Number(j):-1
}
function mark26(k){
 if(!blocks26[k])return ''
 const [n,l,b,h]=blocks26[k]
 return '<svg class="cut26" aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+l+'"/><path fill="currentColor" stroke-width=".6" d="'+b+'"/><path d="'+h+'" stroke="#fff0cb"/></svg>'
}
function chosen26(){return friends.map((_,i)=>picked26(i)).filter(k=>k>=0)}
function printMargin26(g){
 let marks=chosen26()
 g.save()
 for(const [j,k] of marks.entries()){
  let [,line,fill,cut]=blocks26[k]
  g.save();g.translate(708+(j-(marks.length-1)*.5)*70,760);g.rotate((j%2?1:-1)*.065);g.scale(1.36,1.36);g.translate(-16,-16)
  g.fillStyle=g.strokeStyle=['#a93426','#1c4560','#335d74','#ac4729'][k>>1]
  g.lineWidth=1.6;g.lineCap=g.lineJoin='round'
  g.stroke(new Path2D(line));g.fill(new Path2D(fill));g.strokeStyle='#f8edcd';g.stroke(new Path2D(cut))
  g.restore()
 }
 g.restore()
}
const voice26=[
 '小雪问凭什么要让我先吃。我还没想好怎么答，她就把纸袋推过来了。',
 '我就知道她要拿小的，趁她找零钱我给换了。嘘。',
 '我就说这张别扔，拍糊了照样看得出我在冲他扮鬼脸。',
 '森川叔叔把那张压在柜台玻璃下了。岛田家的猫每天在他儿子脸上睡午觉。',
 '我在这边窗玻璃上也画了一只。两列车擦过去的时候，它们就碰头啦。',
 '你坐靠海那头，我坐这头。中间空一段，搁葵那一大包梨。',
 '书角跑到纸外边去啦。要不咱们把旁边那张也买下来？',
 '别给修平看，刚才我给他爸也添了这么一撇。'
]
const night26=[
 '「你给我留的第一口，我一直没舍得咬，黏在纸上啦。来，你从那头撕。」',
 '「你分的那半边大，我拿两只手接的。小雪非说她那半边才大，你俩商量好的吧？」',
 '「你让健一洗的那张，借我藏一会儿。我笑成那样，可不能让外婆看见。」',
 '「你让健一多洗的那张，叔叔拿到了。他说以后谁来问他儿子在哪儿，就往玻璃底下一指。」',
 '「你那只燕子，我画到手心了。刚才出了好多汗，你看，还剩半边翅膀。」',
 '「刚才桥上挤得脚都沾不着地，我就想起你在车站给我空的那半张凳子了。」',
 '「你的书角伸到隔壁那张画里去了。岩田叔叔说，那两张就别裁开卖了。」',
 '「修平看见你画的鱼尾巴，笑得呛了口汽水。他爸问他笑什么，我们谁都没说。」'
]
function echo26(){
 const n=chosen26()
 return n.includes(s.lastCut26)?s.lastCut26:n.at(-1)
}
function proofLetter26(i){
 const k=picked26(i)
 const label=['美雪的辫子','健一的相机','葵手里的纸飞机','修平的鱼袋'][i]
 return '<figure class="trial26"><figcaption><span>河岸夜市　／　试印</span><b>'+label+'</b></figcaption>'+
 '<div class="paper26">'+wood14(-1,false,-1,true)+'<div class="under26" aria-hidden="true">'+wood14(-1,false,i,true)+'</div></div>'+
 '<label class="edge26">铅笔稿<input type="range" min="0" max="100" value="100" step="1" aria-label="'+label+'，对照套色前后">套色稿</label>'+
 '<div class="motto26"><small>留在纸边</small>'+[0,1].map(j=>B(':word'+i+j,mark26(i*2+j)+'<span>'+pencil16[i][j]+'</span>',k===2*i+j?'chosen26':'')).join('')+'</div>'+
 '<p class="answer26" aria-live="polite">'+(k<0?'铃　「我把尺子挪开了，边上还够咱俩画点什么。」':'铃　「'+voice26[k]+'」')+'</p></figure>'
}
function trace26(){
 const box=app.querySelector('.trial26')
 if(!box)return
 const input=box.querySelector('input'),paper=box.querySelector('.paper26'),top=paper.querySelector('.under26')
 const n=Number(page.slice(6))-4
 const update=v=>{
  paper.style.setProperty('--split',v+'%')
  input.style.setProperty('--ink26',v+'%')
  top.style.clipPath='inset(0 0 0 '+v+'%)'
  input.setAttribute('aria-valuetext',v===0?'套色前':v===100?'套色后':'已揭开 '+v+'%')
 }
 let stop=false
 input.oninput=()=>{stop=true;update(+input.value);if(!(s.proof26&(1<<n))){s.proof26=(s.proof26||0)|(1<<n);save()}}
 input.onpointerdown=input.onkeydown=()=>{stop=true;update(+input.value)}
 input.onfocus=()=>{stop=true;update(+input.value)}
 paper.ondragstart=()=>false
 let contact=null
 function move(e){
  let r=paper.getBoundingClientRect()
  input.value=Math.max(0,Math.min(100,Math.round((e.clientX-r.left)*100/r.width)))
  input.oninput()
 }
 paper.onpointerdown=e=>{
  if(!e.isPrimary||e.button)return
  contact=[e.pointerId,e.clientX,e.clientY]
  paper.setPointerCapture(e.pointerId)
  if(e.pointerType==='mouse')move(e)
 }
 paper.onpointermove=e=>{
  if(contact?.[0]!==e.pointerId)return
  if(e.pointerType!=='mouse'&&Math.abs(e.clientX-contact[1])<Math.abs(e.clientY-contact[2]))return
  move(e)
 }
 paper.onpointerup=e=>{if(contact?.[0]===e.pointerId)move(e);contact=null}
 paper.onpointercancel=paper.onlostpointercapture=()=>{contact=null}
 update(100)
 for(let b of box.querySelectorAll('.motto26 button'))b.setAttribute('aria-pressed',b.classList.contains('chosen26'))
 if(calm13()||s.plain19||(s.proof26&(1<<n)))return
 // 只有实际翻到校样时才揭印。停用动效时保留同一枚手动滑块。
 input.value=0;update(0)
 let raf=0,observer
 const show=()=>{
  observer?.disconnect()
  if(!box.isConnected||stop)return
  let begin=performance.now()
  function draw(t){
   if(stop||!box.isConnected)return
   const f=Math.min(1,Math.max(0,(t-begin)/1570))
   const v=Math.round(100*f*f*(3-2*f))
   update(v);input.value=v
   if(f<1)raf=requestAnimationFrame(draw)
   else{s.proof26=(s.proof26||0)|(1<<n);save()}
  }
  raf=requestAnimationFrame(draw)
 }
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.32))show()},{threshold:.32})
  observer.observe(paper)
 }else show()
 teardown15.push(()=>{observer?.disconnect();cancelAnimationFrame(raf)})
}


Object.assign(safeKeys,{lastCut26:'number',proof26:'number',desk26:'string'})
const tasks26=[...friends,...archiveKeys,'desk','find','promise','register','verify']
function valid26(k,v){
 if(k==='lastCut26'||k==='proof26')return Number.isInteger(v)&&v>=0&&v<=(k==='proof26'?15:7)
 if(k==='desk26')return tasks26.includes(v)
 return true
}
function links26(i){
 const key=archiveKeys[i]
 return '<nav class="links26">'+B(key,(s[key]?'存根':'随信附上')+'　'+fixes[i][0])+B('cases','河岸夜市　／　画样')+'</nav>'
}
function memory26(){
 const n=echo26()
 return n==null?nightLine16():night26[n]
}
function proofNote26(i){
 if(s[friends[i]]&&!s[archiveKeys[i]]&&picked26(i)<0)
 return ['「挂历上还粘着半张，撕下来会不会把她的名字撕坏？」','「我爸一看纸袋就知道是哪年的，问他怎么认的，他说自己看。」','「收件章糊了，倒是那滴梨汁还在。」','「我爸数钱的时候不许我插嘴，我就在旁边敲罐盖。」'][i]
 return ''
}
function sugarMismatch26(d){
 if(d[0]!=='1')return '美雪咬了一口，拿竹签在空中比了个圆。「那天的果子有这么大，我跟她一人咬了一边。」'
 if(d[1]!=='1')return '美雪冲你吐了吐舌头，又凑到橱窗前照了一下。「奇怪，怎么一点儿也没染上？」'
 return d[2]==='0'?'美雪掰开糖壳，拣出一小块花生。「外婆特地嘱咐过的呀。」':'美雪抿着嘴直乐。「她吃完一笑，门牙缝里还留着两粒呢。」'
}
function stationMismatch26(d){
 if(d[0]!=='1')return '葵把票根压在风景片上。「从月见川上车，刚找着个座儿就该下了，哪有工夫拆便当呀。」'
 if(d[1]!=='0')return '「这地方哪能睡午觉呀？我醒过来的时候，腿上还有一道一道的木条印呢。」'
 return '葵把屋檐那一角圈了起来。「去年还是空窝，今年挤了四张黄嘴，谁走过去它们都伸脖子。」'
}
function choose26(){
 const box=app.querySelector('.trial26')
 if(!box)return false
 cue16=''
 save()
 const k=s.lastCut26
 for(const b of box.querySelectorAll('.motto26 button')){
  const selected=b.dataset.do===':word'+(k>>1)+(k%2)
  b.classList.toggle('chosen26',selected)
  b.setAttribute('aria-pressed',String(selected))
 }
 const reply=box.querySelector('.answer26')
 reply.textContent='铃　「'+voice26[k]+'」'
 if(!calm13()&&!s.plain19)reply.animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,easing:'ease-out'})
 return true
}
// 手帐只夹实际动过笔的那一页，不替玩家挑选下一个地点。
function scrap26(k){
 if(!tasks26.includes(k)||s.night||s.end||s[k]||k==='promise'&&s.team||k==='verify'&&s.ink||k==='find'&&s.apple)return ''
 const d=s['d'+k]||'',n=d.replace(/-/g,'').length
 if(k==='pairing')return s.joined18?'贴好的半张画':s.offset18!=null&&s.offset18!==5?'两张碎纸摊在桌上':''
 if(k==='register')return s.block15?'版上还压着一张纸':s.tied20?'五只风铃都挂上了':''
 if(k==='order'&&s.labOpen15)return '相纸还在显影盘里'
 if(k==='wood'&&(s.coins16!=null||d))return '罐里数到 '+(s.coins16??balance16(d))+' 円'
 if(k==='timetable'&&train16[d[0]])return '柜台的钟　'+hm16(train16[d[0]][1]+(s.minute16??(d.length===2?5:0)))
 if(k==='sign'&&s.angle16&&!n)return '拆下的三块木片'
 if(k==='promise'&&s.sleeve18&&!n)return '纸底下的笔迹'
 if(!n)return ''
 if(k==='order')return '夹好的底片　'+[...d].map(j=>frames15[j]?.[1].slice(0,1)).join('、')
 if(k==='sugar')return s.wrap16?'糖衣还没凉透':'纸袋上写了'+n+'行'
 if(k==='negative')return '排好了 '+n+' 只纸袋'
 if(k==='promise')return '认出了 '+n+' 个签名'
 if(k==='sign')return '摊开的木框和缸号签'
 return '写了 '+n+' 处铅笔字'
}
function track26(){
 if(scrap26(page))s.desk26=page
 if(!scrap26(s.desk26)){
  const prior=(s.vis14||'').split(',').find(k=>scrap26(k))
  if(prior)s.desk26=prior
  else delete s.desk26
 }
}
function bookmark26(){
 const k=s.desk26,detail=scrap26(k)
 return k!==page&&detail?[k,detail]:null
}
function resume26(){
 const m=bookmark26()
 if(!m)return ribbon18(true)
 const [k,t]=m
 return '<div class="back26">'+B('$back:'+k,mark23(12)+'<span><strong>'+esc(label15(k))+'</strong><small>'+esc(t)+'</small></span>')+'</div>'+(loose18()[0]===k?'':ribbon18(true))
}
function hold26(canvas,ready){
 const b=app.querySelector('[data-do="$sweep"]')
 if(!b)return
 let timer,repeat=false,held=false
 function end(){clearTimeout(timer);held=false;b.classList.remove('rubbing26')}
 function tick(){
  if(!held||!canvas.isConnected||document.hidden||pop.open||ready())return end()
  repeat=true
  b.classList.add('rubbing26')
  work15?.('$sweep')
  timer=setTimeout(tick,450)
 }
 b.onpointerdown=e=>{
  if(e.button||!e.isPrimary)return
  end();repeat=false;held=true;b.setPointerCapture(e.pointerId)
  timer=setTimeout(tick,380)
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=end
 b.onclick=e=>{if(repeat&&e.detail){e.stopPropagation();repeat=false}}
 b.oncontextmenu=e=>{if(held||repeat)e.preventDefault()}
 window.addEventListener('blur',end)
 document.addEventListener('visibilitychange',end)
 teardown15.push(()=>{end();window.removeEventListener('blur',end);document.removeEventListener('visibilitychange',end)})
}
function finish26(){
 trace26()
 app.querySelectorAll('.proof16').forEach((row,i)=>{
  const k=picked26(i)
  if(k>=0)row.querySelector('p')?.insertAdjacentHTML('afterbegin',mark26(k))
 })
}


function negativeMismatch26(d){
 if(!d||d.length!==3)return '橡皮筋底下还夹着一只空袋子。'
 if(d[0]!=='2')return '健一来电话了。「我爸说第一袋重得很。我说底片能有多重，他说你看看桥上背着什么。」'
 return '「第二只袋子我爸还记得。那年他去老地方拍捞金鱼，扑了个空，回来找我妈要了张摊位图。」'
}
