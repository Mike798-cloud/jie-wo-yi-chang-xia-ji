'use strict'
// 共用源图，只有互动工具和正在播放的连续帧保留短期解码引用。
const pool15={
 cache:new Map(),limit:matchMedia('(max-width:760px)').matches?2:4,
 fetch(id){
  const cache=this.cache
  let job=cache.get(id)
  if(job)cache.delete(id)
  else{
   let image=new Image()
   image.decoding='async';image.src='art/'+id+'.webp'
   job=image.decode().then(()=>image).catch(e=>{if(cache.get(id)===job)cache.delete(id);throw e})
  }
  cache.set(id,job)
  while(cache.size>this.limit)cache.delete(cache.keys().next().value)
  return job
 }
}
function warm15(stage){
 if(!stage||navigator.connection?.saveData)return
 const pre=e=>{
  let k=e.target.closest('button')?.dataset.do
  if(['ema','stall','mask'].includes(k))pool15.fetch(k+'0').catch(()=>{})
 }
 app.onpointerover=pre;app.onfocusin=pre
}
const site15={town:'祭典',mail:'来信',cake:'三日月',fish:'田中屋',photo:'森川',sky:'天空日记',club:'机房',diary:'手帖',tour:'观光',bbs:'町内板'}
const topics15={letter1:'铃的来信',letter3:'转信 · 铃',letter8:'今天也下雨吗',letter9:'借我一场夏祭',desk:'八月交接簿',find:'糖摊的信',promise:'机房签名纸',sugar:'美雪的纸袋',order:'第十七卷',skywhere:'葵的风景片',sign:'修平的招牌',pairing:'漫画散页',negative:'冲印袋',wood:'零钱罐',timetable:'托运单',verify:'展签',cases:'画样',cabinet:'信件抽屉',register:'工房',tape:'海风站录音',gather:'修平的邀约'}
const seasons15=['金鱼','牵牛花','弯月']
const ice15=['蜜瓜','草莓','柠檬']
Object.assign(titles14,topics15,{wall:'机房留言簿',mail:'办公室邮箱',letters:'给未来的信',doodle:'机房画板',crossover:'夏日剪贴簿'})
for(let k of 'guest15 guestDraft15 visited15 trail15 pinned15 wishDraft15 msgDraft15 ink15 film15'.split(' '))safeKeys[k]='string'
for(let k of 'labOpen15 labDone15 block15 signed15'.split(' '))safeKeys[k]='boolean'
for(let k of 'ice15 color15 seal15 changes15 r19 r20 r21 r22 r23 r24 r25 r26 r27 r28 r29'.split(' '))safeKeys[k]='number'
function valid15(k,v){
 if(k==='visited15'||k==='trail15'||k==='pinned15')return /^[a-z0-9,]*$/.test(v)
 if(k==='film15'||k==='ink15')return /^[01]{0,200}$/.test(v)
 if(k==='pencilStrokes15')return Array.isArray(v)&&v.length<=500&&v.every(row=>Array.isArray(row)&&row.length===2&&/^#[0-9a-f]{6}$/i.test(row[0])&&Array.isArray(row[1])&&row[1].length>=1&&row[1].length<=8000&&row[1].every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(Number.isFinite)))
 if(k==='guest15'||k==='guestDraft15')return typeof v==='string'&&v.length<=16
 if(['color15','seal15','ice15'].includes(k))return Number.isInteger(v)&&v>=0&&v<=(k==='ice15'?3:2)
 return true
}
let returning15=false,teardown15=[],prior15='',replaying15=-1
safeKeys.pencilStrokes15='object'
function reset15(){pool15.cache.clear();prior15='';replaying15=-1;returning15=false}
function leave15(){
 for(const f of teardown15.splice(0))f()
 app.onpointerover=app.onfocusin=null
 if(page==='order'||page==='register')pool15.cache.clear()
}
function visitor15(){return 823+Math.max(1,s.hits||0)}
function nickname15(){return s.guest15||'第'+visitor15()+'位客人'}
function iceLine15(){
 return '「'+esc(nickname15())+'，舌头伸出来我看看。」她也伸了伸。'+['两个人的舌头都绿了。','她嘴唇也染红了，偏说是口红。','她酸得把脸皱成一团，等你转过头又挖走一大勺。'][s.ice15-1]
}
function trail15(id){
 if(!page||page===id||!/^\w+$/.test(id))return
 prior15=page

}
const label15=k=>Object.hasOwn(titles14,k)?titles14[k]:/^letter\d+$/.test(k)?letters().find(m=>'letter'+m[0]===k)?.[2]:null
function prepare15(){
 let seen=(s.visited15||'').split(',').filter(Boolean)
 let site=/^letter\d+$/.test(page)?'mail':owner[page]||'town'
 let sitesSeen=(s.trail15||'').split(',').filter(k=>k&&label15(k))
 if(label15(page)&&site15[site])s.trail15=[page,...sitesSeen.filter(k=>(/^letter\d+$/.test(k)?'mail':owner[k]||'town')!==site)].slice(0,11).join(',')
 pin16(seen)
 if(s.end||s.night)s.pinned15=''
 if(!seen.includes(page))s.visited15=[page,...seen].join(',').slice(0,4000)
 if(page==='diary'||page==='letter1')s.hits=Math.max(1,s.hits||0)
 if((page==='letter1'||page==='diary')&&!(s.count14||'').split(',').includes('diary'))s.count14=(s.count14||'')+',diary'
}
function windows15(){
 return '<details class="wins15"><summary>各站上次打开的页面</summary>'+(s.trail15||'').split(',').map(k=>label15(k)?B('$back:'+k,esc(label15(k))):'').join(' ')+'</details>'
}
function fish15(label='铃的落款'){
 return '<svg class="fish15" aria-label="'+esc(label)+'" role="img" viewBox="0 0 42 24"><path fill="#b33729" d="M2 4L15 10Q23 -1 34 6Q45 13 33 18Q20 24 15 14L0 21L5 12Z"/><path fill="#fff1ca" d="M5 8L12 11L5 15L8 11ZM25 5L29 6L26 19L21 18Z"/><circle cx="33" cy="10" r="2" fill="#322127"/><path fill="#f4863a" d="M28 13L20 21L18 14Z"/></svg>'
}
// 只有玩家行为已发生，旧网页才会有相应记录。每个改动都有独立的播放状态。
function moments15(){
 let n=nickname15(),v=visitor15()
 return [
 [s.first||page==='diary','写给第 '+v+' 位客人','刚刚有人来过吧？我盯着下面那个数字等了一下午，还以为坏了。你先别走，我把客人那栏擦干净。','diary','铃的首页'],
 [s.signed15,'留冰的纸条','给'+n+'留了半碗'+ice15[(s.ice15||1)-1]+'冰。我就尝了一口……好吧，两口。','cake','三日月 · 窗口'],
 [s.sketch&&s.first,'借你的画挂一晚','我从窗外往里看，你画的东西全反过来了。我就在空的地方画了几朵牵牛花，挡住胶带。','diary','窗上的画'],
 [s.post1,'纸盒底下',''+(s.preorder21?'预订笺背面画了好大一只空盒子。':'收银台下那盒'+(cakes[(s.ordered||1)-1]?.[0]||'蛋糕')+'还在。')+'美雪写上了你的名字。她把「客人」两个字划掉，改成了「朋友」。','orderbook','三日月 · 预订笺'],
 [s.sugar,'报名那天','小雪，那天我趴在柜台底下找报名表。等我把铁门摇起来，你已经拐过巷口了。那个门卡得要命。','pair','两个人的画'],
 [s.order,'照片边上的手','健一捂耳朵的时候还以为我在拍他身后那条街。拿到相片，第一句话是「我的眼镜有这么圆吗」。要我说，圆得刚刚好。','out','第三十七格'],
 [s.skywhere,'站台那头','葵，你连蓝凳子都画进去了！你坐过的地方有颗钉子松了，后来站长拿一团报纸垫在下面。','skyold','纸飞机'],
 [s.sign,'招牌装反啦','修平，你把木牌立在玻璃后头，街上看过去鱼尾巴在前面。要不我们两个也站外头去吧。','store','仓库盘点单'],
 [s.register,'墨还没干','我把刚印好的那张举到了窗边。外婆说，明天别又嫌被单上全是蓝手印。','diary','河岸夜市']
 ]
}
function letters15(m){
 if(!s.first)return
 moments15().forEach(([ok,title,body,target,caption],i)=>{
  if(!ok||[0,2,3].includes(i))return
  m.push([19+i,'小铃',title,esc(body).replaceAll('[','［').replaceAll(']','］')+'\n['+target+' '+caption+']'])
 })
}
function clipping15(i,live=true){
 let [ok,title,line,target,caption]=moments15()[i]
 if(!ok)return ''
 let replay=replaying15===i
 let fresh=live&&(replay||(page!=='crossover'&&!s.end&&!((s.changes15||0)&(1<<i))))
 return '<section class="cut15" data-moment="'+i+'"><div class="cutHead15">'+fish15()+'<b>'+esc(title)+'</b><small>手帖夹页　／　鈴</small></div><p '+(fresh?'data-type15="'+i+'"':'')+'>'+esc(line)+'</p>'+
 (i===2?'<div class="window15">'+sketchPreview()+'<i>✿　❀　✿</i></div>':'')+
 '<div class="end15">'+(page!==target?B(target,caption):'')+(live?B('$again:'+i,'重读笔迹'):'')+'</div></section>'
}
function welcomeMail15(){
 return '<div class="relay15"><small>寄件人主页　／　铃的夏日手帖　访问 '+String(visitor15()).padStart(6,'0')+'</small>'+clipping15(0)+'</div>'
}
function home15(){
 return clipping15(0)+(!s.signed15&&!s.night&&!s.end?'<form class="sign15" id="sign15"><label>怎么称呼你？　<input maxlength="12" id="guest15" autocomplete="off" value="'+esc(s.guestDraft15||'')+'" placeholder="昵称（可留空）"></label><div>今天刨冰我请。　'+ice15.map((a,i)=>B('$ice'+i,a)).join(' ')+'</div></form>':s.signed15?'<p class="signed15">欢迎回来，'+esc(nickname15())+'。　'+B('cake','和小铃分的那碗冰')+'</p>':'')+
 (s.first?'<p>'+B('letter1','写给办公室的信')+'　'+B('&copy','河岸夜市　／　团扇那张')+'</p>':'')+clipping15(2)+clipping15(8)+B('crossover','手帖旧页　／　窗边的剪贴簿')
}
function journal15(){
 let entries=moments15().map((m,i)=>m[0]?clipping15(i):'').reverse().join('')
 return '<h2>窗边的剪贴簿　／　八月</h2><div class="journal15">'+(entries||'<p>窗边的胶带卷起来了，纸倒还没贴。</p>')+'</div>'+B('diary','铃的主页')
}
function before15(p){
 if(p==='crossover')return collage17()
 let i={cake:1,orderbook:3,pair:4,out:5,skyold:6,store:7}[p]
 if(i!=null)return clipping15(i)
 if(p==='wall'&&s.sketch)return entry('美雪　8月15日　23:07','铃，这个[diary 贴在你窗户上的画]是谁画的呀？你上次拿我的画垫桌脚，我还记得。')
 if(p==='mail'&&s.first)return '<div class="box15">'+fish15()+B('crossover','铃的剪贴簿')+'　'+B('diary','手帖首页')+'</div>'

 return ''
}
owner.crossover='diary'
function after15(p){

 if(/^letter[4-7]$/.test(p)){let i=+p.at(-1),e=moments15()[i];return '<div class="ps15">'+fish15()+'背面洇出了一行字。「'+esc(e[2].split('。')[0])+'……」 '+B(e[3],e[1])+'</div>'}
 if(p==='letter15'&&s.sketch)return B('diary','贴在窗户上的画')
 if(p==='letter16')return B('orderbook','盒底的字')
 
 if(p==='tape'||p==='wall'||p==='letters')return B('crossover','窗边的剪贴簿')
 if(p==='club')return '<div class="badges15">'+[['diary','铃的夏日手帖'],['photo','K. 36 EXP.'],['fish','金鱼同好会'],['cake','三日月'],['sky','天空日记']].map(([k,n])=>B(k,n)).join('')+'</div>'
 if(p==='traffic'||p==='train')return '<div class="stub15"><b>月见川　⇆　东浦</b><span>08.19　夏祭临时增开</span><strong>21:20　　21:50</strong><small>当日有效　／　月见川站　No.0647</small></div>'
 if(p==='menu')return '<div class="stub15"><small>三日月　　2002.08.17</small><b>果子串　　1 本</b><span>お預り　　　¥150</span><strong>お釣り　　　 ¥30</strong><small>小雪　／　袋子开了条缝，给我张胶带。　'+fish15()+'</small></div>'
 if(p==='camera')return B('film','森川写真室　／　第十七卷')+film()
 if(p==='archive'||p==='film')return B('compare','旧桥　／　历年画片对照')
 if(p==='bbs'&&s.sign)return entry('8月16日　／　铃　　Re: 招牌','田中家的[store 玻璃窗]那件事，拜托别跟老爷子说。')
 if(p==='fishletter'||p==='species')return '<div class="water14"><canvas aria-label="田中家的鱼"></canvas><small>寄养池　／　下午四点</small></div>'
 return ''
}
function decorate15(){
 const site=app.querySelector('.reading,.mid')
 const visited=new Set((s.visited15||'').split(','))
 for(let b of app.querySelectorAll('button[data-do]')){
  let k=b.dataset.do
  if(k===page)b.setAttribute('aria-current','page')
  else if(visited.has(k)&&!b.querySelector('img'))b.classList.add('visited15')
 }
 if(!site)return
 bind16(site)
 if(page==='crossover'||page==='diary'||page==='letter1')return
 let marks={older:0,relay:0,proof:0,days:0,store:7,out:5,menu:4,skyold:6}
 if(Object.hasOwn(marks,page)&&s.first&&!site.querySelector('.cut15')){
  let p=site.querySelector('article p:last-of-type')
  if(p)p.insertAdjacentHTML('beforeend',fish15())
 }
}
function observe15(){
 let lines=[...app.querySelectorAll('[data-type15]')]
 if(!lines.length)return
 let running=true,vis=new Set(),last=0,frame=0
 const data=lines.map(p=>{
  let i=+p.dataset.type15,final=p.textContent
  let part=['是不是健一又在刷新……','我买了……','我好像贴反了','那盒是我的','小雪，对不起','快门坏了吧','下一站是……','你可真行','我给你寄……'][i]
  let steps=[...Array.from(part,(v,n)=>[part.slice(0,n+1),80]),[part,260],...Array.from(part,(v,n)=>[part.slice(0,part.length-1-n),26]),...Array.from(final,(v,n)=>[final.slice(0,n+1),/[。？！，]/.test(v)?160:46])]
  let ghost=document.createElement('span');ghost.className='ghost15';ghost.setAttribute('aria-hidden','true');ghost.textContent=final
  let output=document.createElement('span');output.className='hand15'
  output.textContent='…';p.replaceChildren(ghost,output);p.setAttribute('aria-label',final)
  return {i,p,steps,output,final,elapsed:0,j:0,wait:160,done:false}
 })
 function tick(now){
  if(!running)return
  let dt=Math.min(80,now-last);last=now
  let active=data.find(m=>!m.done&&vis.has(m.p))
  if(!document.hidden&&!pop.open&&active)for(let m of [active]){
   if(m.done||!vis.has(m.p))continue
   m.elapsed+=dt
   if(m.elapsed<m.wait)continue
   m.elapsed=0
   if(calm13()||m.j>=m.steps.length){
    if(!m.shown){m.output.textContent=m.final;m.output.classList.add('still15');m.shown=true;m.wait=900}
    else{m.done=true;s.changes15=(s.changes15||0)|(1<<m.i);save()}
   }else{
    let [str,delay]=m.steps[m.j++];m.output.textContent=str;m.wait=delay
   }
  }
  if(vis.size&&data.some(m=>!m.done&&vis.has(m.p)))frame=requestAnimationFrame(tick);else frame=0
 }
 if(!window.IntersectionObserver){for(let m of data)m.output.textContent=m.final;return}
 let io=new IntersectionObserver(entries=>{
  for(let e of entries){if(e.intersectionRatio>=.65)vis.add(e.target);else vis.delete(e.target)}
  if(!frame&&vis.size)frame=requestAnimationFrame(tick)
 },{threshold:[0,.65],rootMargin:'-58px 0px 0px'})
 lines.forEach(p=>io.observe(p))
 teardown15.push(()=>{running=false;io.disconnect();cancelAnimationFrame(frame)})
}
function mount15(){
 let pad=$('paper')
 if(pad){
  if(!strokes.length&&s.pencilStrokes15?.length){strokes.push(...s.pencilStrokes15);drawLines()}
  pad.onlostpointercapture=storeLines15
 }
 observe15();replaying15=-1
 let form=$('sign15')
 if(form)form.onsubmit=e=>e.preventDefault()
 for(let [id,key] of [['guest15','guestDraft15'],['wish','wishDraft15'],['msg','msgDraft15']]){
  let el=$(id);if(!el)continue
  if(s[key]!=null)el.value=s[key]
  el.addEventListener('input',()=>{s[key]=el.value;save()})
 }
 let avatar=app.querySelector('.lace .avatar .crop')
 if(avatar&&!calm13()){
  avatar.addEventListener('pointerenter',()=>avatar.animate([{filter:'none'},{filter:'sepia(.55) brightness(1.08)',rotate:'-3deg'},{filter:'none'}],{duration:530}))
 }
 for(let img of app.querySelectorAll('.prints14 img,.still14 img,.pulls img,.msg12 img')){img.decoding='async';img.loading='lazy'}
 studioMount15();sea15();ripple15()
}
function storeLines15(){
 if(!strokes.length){delete s.pencilStrokes15;save();return}
 let count=0
 const packed=strokes.slice(-500).map(([color,path])=>{
  let last=null,points=[]
  for(let [x,y] of path){
   let pt=[Math.round(x),Math.round(y)]
   if(!last||pt[0]!==last[0]||pt[1]!==last[1])points.push(pt)
   last=pt
  }
  if(points.length===1)points.push([points[0][0]+.1,points[0][1]])
  count+=points.length
  return [color,points.slice(0,8000)]
 })
 if(count<85000){s.pencilStrokes15=packed;save()}
}
function do15(a){
 if(a.startsWith('$back:')){
  let k=a.slice(6);if(!label15(k))return
  returning15=true;return go(k)
 }
 if(a.startsWith('$again:')){
  replaying15=+a.split(':')[1]
  return render(true)
 }
 if(a.startsWith('$ice')&&!s.signed15){
  s.ice15=+a.at(-1)+1;s.guest15=Array.from(($('guest15')?.value||'').trim()).slice(0,12).join('')
  delete s.guestDraft15;s.signed15=true
  save();return render(true)
 }
 return studioAction15(a)
}
window.addEventListener('pagehide',()=>pool15.cache.clear())

// 海风站：同一个风场驱动风铃、纸条、飞鸟与海面碎光。坐标依据页头原画。
function sea15(){
 let host=app.querySelector('.skyhead'),still=calm13()
 if(!host)return
 let cv=document.createElement('canvas')
 cv.width=1440;cv.height=810;cv.className='air15';cv.ariaHidden='true';host.append(cv)
 let g=cv.getContext('2d'),raf=0,elapsed=0,visible=true,lastRing=-9
 g.scale(2,2)
 let chime=document.createElement('button')
 chime.className='glass15';chime.setAttribute('aria-label','窗边的玻璃风铃');chime.type='button'
 host.append(chime)
 function onRing(){
  let now=performance.now()/1000
  if(now-lastRing<.6)return
  lastRing=now
  if(s.audio)chime13()
  if(still)chime.classList.toggle('moved15')
 }
 chime.onclick=onRing
 let io=window.IntersectionObserver&&new IntersectionObserver(([e])=>visible=e.isIntersecting)
 io?.observe(cv)
 function tick(ms){
  if(!still)raf=requestAnimationFrame(tick)
  if(ms<elapsed||!visible||document.hidden)return
  elapsed=ms+40
  let t=ms/1000,wind=.1*Math.sin(t*1.9)+.09*Math.sin(t*2.4)+.22*Math.sin(t*.46),dt=t-lastRing
  g.clearRect(0,0,720,405)
  for(let j=0;j<42;j++){
   let x=482+(j*61)%221,y=246+j*23%36+(x-480)*.05
   g.fillStyle='rgba(255,209,151,'+(.23+.19*Math.sin(t*2.5+j*39))+')'
   g.fillRect(x+3*Math.sin(j+t*1.7),y,5+j%15,1.4)
  }
  for(let j=0;j<3;j++){
   let u=((t+j*.63)%27)/13;if(u>1)continue
   let x=748-792*u,y=100+12*j+34*Math.sin(u*4.4+j*.6)-68*u,wing=Math.sin(t*8-j)*5
   g.save();g.translate(x,y);g.rotate(-.08+.24*Math.cos(u*6));g.scale(1+j*.16,1+j*.16)
   g.beginPath();g.moveTo(-5,1);g.quadraticCurveTo(-5,-2,1,-1);g.lineTo(8,-6-wing);g.lineTo(3,0);g.lineTo(9,3);g.lineTo(2,2);g.lineTo(6,8+wing);g.lineTo(-2,2);g.closePath();g.fillStyle='#222844';g.fill();g.restore()
  }
  g.save();g.translate(133,55);g.rotate(wind*.3+.13*Math.exp(-dt*1.55)*Math.sin(dt*18))
  g.beginPath();g.moveTo(0,0);g.lineTo(0,43);g.strokeStyle='#f5deb1';g.stroke()
  g.translate(0,43);g.fillStyle='#acd6db85';g.strokeStyle='#f5f4d9';g.lineWidth=1.4
  g.beginPath();g.arc(0,0,15,Math.PI*.85,Math.PI*2.15);g.closePath();g.fill();g.stroke()
  g.beginPath();g.arc(-1,-1,10,3.35,4.54);g.stroke()
  g.fillStyle='#dc4630';g.fill(new Path2D('M-8 2L-4 -1Q0 -8 6 -2Q3 4 -4 1L-8 -3Z'))
  g.rotate(wind+.52*Math.exp(-dt*1.18)*Math.sin(dt*12))
  g.beginPath();g.moveTo(0,4);g.lineTo(0,26);g.stroke()
  g.fillStyle='#b4eee4';g.fillRect(-5,26,10,42)
  g.fillStyle='#355c6b';g.font='8px serif';g.fillText('夏',-4,38);g.fillText('祭',-4,50);g.restore()
 }
 tick(performance.now())
 teardown15.push(()=>{io?.disconnect();cancelAnimationFrame(raf)})
}
function ripple15(){
 const pool=app.querySelector('.lace>.crop .sprites')
 if(!pool||calm13())return
 let fish=pool.querySelector('svg')
 if(!fish)return
 let timer=0
 pool.parentElement.addEventListener('pointermove',e=>{
  if(timer)return
  let box=pool.getBoundingClientRect(),r=fish.getBoundingClientRect()
  if(Math.abs(r.left-e.clientX)>box.width*.21)return
  fish.style.animationPlayState='paused'
  let delta=Math.max(-r.left+box.left,Math.min(box.right-r.right,e.clientX-r.left))
  fish.animate([{translate:'0 0',rotate:'0deg'},{translate:delta*.48+'px -3px',rotate:'-8deg',offset:.24},{translate:delta+'px 0',rotate:'0deg',offset:.54},{translate:delta*.84+'px -3px',rotate:'4deg',offset:.75},{translate:'0 0',rotate:'0deg'}],{duration:2150,easing:'ease-in-out'})
  timer=setTimeout(()=>{fish.style.animationPlayState='';timer=0},2150)
 })
 teardown15.push(()=>clearTimeout(timer))
}
