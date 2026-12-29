// 月见桥，画幅坐标 960 × 540。画卷内的时钟在翻动对白时继续。
const calm13=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
let pierStart=0,nightKey='',skyStart=0,cue13=0
function drawWorld(stage){
 if(!stage)return
 let k=page
 if(nightKey!==k){skyStart=performance.now();nightKey=k}
 let c=$('skyfx')||document.createElement('canvas')
 if(!c.parentNode)stage.append(c)
 c.setAttribute('aria-hidden','true')
 c.width=1440;c.height=810
 let g=c.getContext('2d'),last=-100,quiet=calm13(),lastChime=-12
 g.scale(1.5,1.5)
 function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function line(x,y,w,h,width,color){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(w,h);g.stroke()
 }
 function light(x,y,r,alpha){
  let a=g.createRadialGradient(x,y,0,x,y,r)
  a.addColorStop(0,'rgba(255,227,123,'+alpha+')');a.addColorStop(1,'rgba(255,152,30,0)')
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function walker(i,t){
  let dir=i%3?-1:1,f=(i*.183+t*(.048+.003*(i%4)))%1
  let x=529+dir*(f-.5)*148,y=145+13*((x-529)/74)**2
  let swing=Math.sin(f*171+i),b=Math.abs(swing)*.38,ink='#201e32',robe=['#ba4335','#38446a','#eac384','#944755','#f3a957'][i%5]
  g.save();g.translate(x,y);g.scale(dir,i===2?.75:1)
  g.globalAlpha=Math.min(1,f*22,(1-f)*22)
  for(let sign of [-1,1]){
   let foot=sign*swing*1.55,ankle=-Math.max(0,sign*Math.cos(f*171+i))*.68
   line(0,-4,foot*.7+.48,-2+ankle,1,ink);line(foot*.7+.48,-2+ankle,foot,ankle,.95,ink)
  }
  g.translate(0,-b)
  g.fillStyle=robe;g.beginPath();g.moveTo(-1,-8);g.lineTo(1,-8);g.lineTo(1.5,-2);g.lineTo(-1.8,-2);g.fill()
  dot(.22,-9.2,1.35,ink);dot(1.06,-9,.56,'#f5bb78')
  line(-1.4,-5.1,1.4,-5.1,1,ink)
  line(0,-7,1.22*swing,-4.3,1.18,robe)
  if(i%3===0){line(0,-7,2,-5.8,1,ink);dot(2.1,-4.2,1.2,'#ffe193');light(2,-4.2,4,.46)}
  g.restore()
 }
 function lantern(t){
  // 风铃的短册在铃舌摆过最低点后才跟上。
  let gust=Math.sin(t*1.22)+.28*Math.sin(t*3.7)
  g.save();g.translate(157,123);g.rotate(.12*gust)
  line(0,0,0,12,.9,'#301924')
  g.fillStyle='#7fc4c49e';g.strokeStyle='#e8d9b1';g.lineWidth=1
  g.beginPath();g.arc(0,19,7,Math.PI*.9,Math.PI*2.1);g.closePath();g.fill();g.stroke()
  dot(-3,16,1.4,'#fff5c7');dot(1,18,2,'#c63d27')
  g.translate(0,19);g.rotate(.27*Math.sin(t*1.22-.48))
  line(0,0,0,10,.9,'#ebb55b');dot(0,4,1.7,'#d18d39')
  g.translate(0,10);g.rotate(.29*Math.sin(t*1.22-.83))
  g.fillStyle='#ffe2a3';g.fillRect(-2.4,0,4.8,18)
  for(let y of [3,7,12])line(-1,y,1,y+1,1.3,'#96372b')
  g.restore()
  if(!quiet&&gust>1.1&&t-lastChime>8&&t>1.5){lastChime=t;chime13()}
 }
 function petals(t){
  for(let i=0;i<6;i++){
   let f=(t/(11+i*1.7)+i*.297)%1,x=(i%2?710:10)+i*22+135*f+35*Math.sin(8*f+i),y=f*540
   g.save();g.globalAlpha=Math.min(.8,(1-f)*7,f*12)
   g.translate(x,y);g.rotate(i+f*6+.55*Math.sin(t*2+i))
   g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(0,-5,6,0);g.quadraticCurveTo(0,4,-6,0)
   g.fillStyle=['#9e9137','#cfab42','#667232'][i%3];g.fill()
   line(-5,0,5,0,.6,'#483421');g.restore()
  }
 }
 function summer(t){
  for(let i=0;i<10;i++)walker(i,t)
  for(let [x,y,r] of [[53,172,65],[129,201,37],[375,219,26],[598,278,26],[714,333,28],[779,490,51],[719,259,29],[484,217,18],[535,350,40],[418,302,25]]){
   light(x,y,r,.16+.09*Math.sin(t*2+x)+.045*Math.sin(t*3.27+y))
  }
  for(let i=0;i<90;i++){
   let x=344+i*73%155,y=188+i*37%37+6*Math.sin(i*23)
   g.fillStyle='rgba(255,211,116,'+(.22+.21*Math.cos(i+t*3.2))+')'
   g.fillRect(x+3*Math.sin(i+t*1.9),y,1.8+i%6,.9)
  }
  lantern(t);petals(t)
 }
 function burst(t){
  if(k==='fire'&&stage.dataset.part==='quiet')return
  let cycle=Math.floor(t/3.9),u=t%3.9,night=k==='night',x=night?[563,716,818][cycle%3]:[628,777,866][cycle%3]
  let y=[76,60,83][cycle%3],R=night?59:76,col=['#fff0b7','#ff9c7d','#afe9e3'][cycle%3]
  if(u<.86){
   let v=u/.86,sy=night?126:210
   for(let i=0;i<7;i++)dot(x-4*(1-v)+.3*Math.sin(i),sy-(sy-y)*v*(1.6-.6*v)+2*i,.91-i*.1,'#ffda88')
   return
  }
  u-=.86
  if(u>2.5)return
  if(u<.12&&t>.5)boom(performance.now(),cycle%3)
  let f=u/2.5
  g.save();g.globalAlpha=.9*(1-f)**1.6
  if(f<.16)light(x,y,25,.58)
  for(let i=0;i<92;i++){
   let a=2.39996*i,h=R*(.45+.55*((i*17)%23)/22)
   let r=h*(1-Math.exp(-5*f)),r0=h*(1-Math.exp(-5*Math.max(0,f-.045)))
   let dx=Math.cos(a),dy=Math.sin(a)
   line(x+r0*dx+7*f,y+r0*dy+42*f*f,x+r*dx+7*f,y+r*dy+47*f*f,1.25,i%4?col:'#fff0be')
  }
  if(!night)for(let i=0;i<29;i++){
   let y0=286+i*7
   line(x+Math.sin(i*18+t*2)*23,y0,x+Math.cos(i*11+t)*12,y0,1,col)
  }
  g.restore()
 }
 function frame(now){
  if(!c.isConnected)return
  if(!document.hidden&&!pop.open&&now-last>31){
   last=now;let t=(now-skyStart)/1000
   g.clearRect(0,0,960,540)
   if(k==='night')summer(t)
   if(k==='fire')burst(t)
  }
  raf=requestAnimationFrame(frame)
 }
 if(!quiet)frame(performance.now())
}
function chime13(){
 let a=tone.a
 if(!s.audio||document.hidden||!a||a.state!=='running')return
 let t=a.currentTime
 for(let [hz,v] of [[1570,.012],[2360,.006],[3148,.003]]){
  let o=a.createOscillator(),g=a.createGain()
  o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+1.45)
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+1.5)
 }
}

// 每一格都有独立的停留时间。下一格解码完再换，离开画面就取消。
const actions13={
 '!mask':[[0,185],[1,215],[2,0]],'^look':[[2,260],[3,0]],
 '!sweet':[[0,225],[1,320],[2,0]],'^share':[[2,165],[3,0]],
 '@sit1':[[0,360],[1,0]],'@stay':[[1,220],[2,380],[3,0]],
 '!wish':[[1,230],[2,720],[3,0]]
}
let lastPose13=null,poseTimer=0
function sequence13(k,a,first,target){
 if(calm13())return [[target,0]]
 if(a==='replay'){
  let pair={mask:['!mask','^look'],steps:['@sit1','@stay'],stall:['!sweet','^share']}[k]
  if(pair)return [...actions13[pair[0]].slice(0,2),[2,k==='steps'?500:670],[3,0]]
  return [[0,500],...actions13['!wish']]
 }
 if(actions13[a])return improve17(a,actions13[a])
 if(first&&k==='ema'&&!s.wish)return [[0,470],[1,640],[0,0]]
 return [[target,0]]
}
function run13(im,key,frames,alt){
 let id=++cue13
 clearTimeout(poseTimer)
 let all=frames.map(([n])=>key+n)
 let motion=!calm13()
 im.src='art/'+all[0]+'.webp';im.alt=alt[frames[0][0]]
 async function advance(i){
  let asset;try{asset=await pool15.fetch(all[i])}catch{if(i+1<all.length)return advance(i+1);return}
  if(!im.isConnected||id!==cue13)return
  let [n,delay]=frames[i]
  inkFrame17(im,asset.src,alt[n],motion&&i,delay);if(all[i+1])pool15.fetch(all[i+1]).catch(()=>{})
  if(motion&&i){
   if(key==='ema'&&n===2)chime13()
   if(key==='steps'&&n===2)rustle(1750,.26,.1)
   if(key==='mask'&&n===1)rustle(980,.18,.085)
   if(key==='fan'&&n===2)rustle(670,.52,.105)
  }
  if(i+1<frames.length)poseTimer=setTimeout(()=>advance(i+1),delay)
 }
 advance(0)
}
function closing13(lines){
 let memories=lines.slice(1,-4)
 let first=lines[0],ending=lines.slice(-4)
 // 让玩家自己决定在岸边坐多久，所有回忆仍可以翻到。
 let choice=memories.findIndex(x=>x.includes('手背上'))
 if(choice>0)memories.unshift(memories.splice(choice,1)[0])
 let short=memories.slice(0,3),extra=memories.slice(3)
 let main=[first,...short,...ending],i=Math.max(0,Math.min(s.line||0,main.length-1))
 let pos=i-1-short.length
 let aside=extra.length&&pos===0&&s.more13>0?extra[Math.min(extra.length,s.more13)-1]:''
 let line=aside||main[i],end=i===main.length-1
 if(pos===2&&!s.held19)return quiet19()
 if(end&&s.held19)return '<div class="stage quiet19">'+pic('last3','夜深了')+'<div class="person19">'+pic('quiet3','小铃把扇子递过来')+'</div></div><div class="talk soft19"><p>石阶上有人喊：「铃，回家啦。」<br>「等会儿。还剩一格呢。」</p>'+C('!finish','举起相机')+B('night','再逛一会儿')+'</div>'
 if(pos===0&&!aside)return parting16(line,extra)
 if(aside)return sideChat17(aside,extra)
 let frame=aside?1:pos<0?0:pos===0?1:pos===1?1:pos===2?2:3
 let listen=line.includes('手背上')?B('@duet',ready21()?'桥上的那段':'听暗号')+'<span class="monitor11"></span>':''
 let extraBtn=pos===0&&(s.more13||0)<extra.length?B('!more13','再聊一会儿'):''
 return '<div class="stage" data-fan="'+frame+'" data-wave="'+(pos===2?1:0)+'" data-part="'+(pos>=1?'quiet':'sky')+'">'+pic('fan'+frame,'河边的小铃')+'<canvas id="skyfx"></canvas></div><div class="talk" aria-live="polite"><div class="words13">'+line+listen+'</div><div class="choices">'+(end?C('!finish','举起相机'):B('!next',pos===1?'听她说话':pos===2?'回过头去':pos===-1?'听她说完':'继续　❯'))+extraBtn+B('night','再逛一会儿')+'</div></div>'
}
safeKeys.more13='number'
function farewell13(stage,a){
 let n=Number(stage.dataset.fan),im=stage.querySelector('img'),seq=[[n,0]]
 if(!calm13()&&a==='!next'){
  if(stage.dataset.wave==='1')seq=[[1,340],[2,460],[1,380],[2,0]]
  if(n===3)seq=[[2,320],[3,0]]
 }
 run13(im,'fan',seq,['她望着河对岸','她回过头，团扇放在胸前','她举起金鱼扇，替你扇风','小铃笑着把扇子贴在脸边'])
}
function ink13(){
 if(page!=='register'||!$('app').querySelector('[data-do="!press"]'))return
 let box=app.querySelector('[data-do="!press"]').closest('.choices').previousElementSibling
 box.classList.add('plate13')
 box.setAttribute('aria-label','拖动色版，或用下方方向键将十字对齐')
 let origin,layer=box.children[1],cross=box.lastElementChild
 box.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  let rect=box.getBoundingClientRect();origin={x:e.clientX,y:e.clientY,w:rect.width,h:rect.height,dx:s.dx??3,dy:s.dy??-2}
  box.setPointerCapture(e.pointerId)
 }
 box.onpointermove=e=>{
  if(!origin||!box.hasPointerCapture(e.pointerId))return
  let x=s.dx=Math.max(-6,Math.min(6,origin.dx+Math.round((e.clientX-origin.x)/(.014*origin.w))))
  let y=s.dy=Math.max(-5,Math.min(5,origin.dy+Math.round((e.clientY-origin.y)/(.025*origin.h))))
  layer.style.transform='translate('+x*1.4+'%,'+y*2.5+'%)'
  cross.style.left=50+x*1.4+'%';cross.style.top=50+y*2.5+'%'
 }
 box.onlostpointercapture=()=>{origin=null;save()}
}
document.addEventListener('keydown',e=>{
 if(page!=='register'||pop.open||e.ctrlKey||e.altKey||e.metaKey||!app.querySelector('.plate13'))return
 let n=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key)
 if(n<0)return
 e.preventDefault();act('!align'+n)
})

