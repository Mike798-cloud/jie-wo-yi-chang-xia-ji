'use strict'
// 图像、文字与点击始终由页面持有。立体纸张和水光共用一个可回收的绘图表面。
let loading19
function prepare19(){
 if(calm13()||s.plain19||location.protocol==='file:'||!window.WebGL2RenderingContext)return Promise.resolve(null)
 if(window.printLight19)return Promise.resolve(window.printLight19)
 return loading19??=new Promise(done=>{
  const tag=document.createElement('script')
  tag.onload=()=>done(window.printLight19);tag.onerror=()=>done(null)
  tag.src='art/tsukimi-gl.js';document.head.append(tag)
 })
}
function layer19(host,im,opt){
 if(!host?.isConnected||s.plain19||calm13()||!window.printLight19)return
 try{return window.printLight19.layer(host,im,opt)}catch{return null}
}
function tick19(host,fn){
 let last=performance.now(),prev=-100,elapsed=0,raf=0,delay=15,stop=false
 function play(t){
  if(!host.isConnected||stop)return
  const dt=t-last;last=t
  if(!document.hidden&&!pop.open){
   elapsed+=Math.max(0,Math.min(dt,150))
   if(elapsed-prev>=delay){
    prev=elapsed
    let v=fn(elapsed/1000,dt)
    if(v===false)return
    delay=v||15
   }
  }
  raf=requestAnimationFrame(play)
 }
 raf=requestAnimationFrame(play)
 teardown15.push(()=>{stop=true;cancelAnimationFrame(raf)})
}
// 时间、爆点、半径、色、型。第一排白菊，中间有孩子画的鱼，尾声金瀑。
const display19=[
 [1.8,405,164,111,0,0],[2.54,753,175,105,0,0],[3.38,583,145,147,0,0],
 [6.02,685,168,113,1,1],[6.49,436,137,115,2,1],[7.15,558,181,80,3,0],
 [10.23,537,146,127,1,2],[11.15,759,211,63,3,2],[12.15,347,109,59,2,2],
 [15.3,733,121,102,1,1],[15.64,402,155,117,3,1],[16.22,579,102,112,2,1],
 ...Array.from({length:8},(_,i)=>[18.3+.23*i,318+78*i,121+20*Math.cos(i),89,3,3]),
 [20.33,594,110,174,3,3]]
const shades19=[[255,233,182],[255,95,53],[85,207,228],[255,168,60]]
function fireflies19(c,still=false){
 const g=c.getContext('2d')
 const design=s.swatch19||s.fan18||1
 const wing=[[0,-.19],[.15,-.29],[.48,-.46],[1,-.53],[.62,-.22],[.47,-.04],[.14,.08],[.08,.27],[.32,.68],[0,.39],[-.32,.68],[-.08,.27],[-.14,.08],[-.47,-.04],[-.62,-.22],[-1,-.53],[-.48,-.46],[-.15,-.29],[0,-.19]]
 const dist=[0]
 wing.slice(1).forEach(([x,y],i)=>dist.push(dist[i]+Math.hypot(x-wing[i][0],y-wing[i][1])))
 const show=ready21()?display19.map((row,j)=>j>=9&&j<=11?[14.92+.58*(j-9),[372,569,760][j-9],[131,86,151][j-9],73,[1,2,3][s.code21[j-9]],2]:row):display19
 const shapes=show.map(([,x,y,r,color,kind],j)=>{
  const glyph=fire21(j,j===6?design:1)
  const fish=kind===2,total=fish?122:kind===3?92:114,dots=[]
  for(let i=0;i<total;i++){
   let a=2*Math.PI*i/total,l=kind===0?(i%3?.97:.56):.4+.62*((i*47)%101)/101,dx=l*Math.cos(a),dy=l*Math.sin(a)
   if(fish){
    if(i<75){dx=Math.cos(a*122/75)*.75+.19;dy=Math.sin(a*122/75)*.48}
    else if(i<110){let t=(i-75)/35*3;dx=t<1?-.5-.53*t:t<2?-1.03:-1.03+.53*(t-2);dy=t<1?-.44*t:t<2?-.44+.88*(t-1):.44*(3-t)}
    else{dx=.61+.06*Math.cos(a*10);dy=-.08+.06*Math.sin(a*10)}
    if(glyph===2){
     const u=i*dist.at(-1)/total,k=dist.findIndex(v=>v>u),f=(u-dist[k-1])/(dist[k]-dist[k-1])
     dx=wing[k-1][0]*(1-f)+wing[k][0]*f;dy=wing[k-1][1]*(1-f)+wing[k][1]*f
    }else if(glyph===3){
     const outer=i<72,h=outer?1.15+(2*Math.PI-2.3)*i/72:Math.PI+(1-2*(i-72)/50)*1.66
     dx=outer?.83*Math.cos(h):.408+.76*Math.cos(h);dy=outer?.83*Math.sin(h):.76*Math.sin(h)
    }
    dy-=dx*.17
   }
   dots.push([r*dx,r*dy,(i*67+j*13)%29/29])
  }
  return dots
 })
 const halos=shades19.map(rgb=>{
  const stamp=document.createElement('canvas');stamp.width=stamp.height=32
  const pen=stamp.getContext('2d'),soft=pen.createRadialGradient(16,16,0,16,16,16)
  soft.addColorStop(0,'#ffffd9');soft.addColorStop(.19,'rgba('+rgb+',.88)')
  soft.addColorStop(.43,'rgba('+rgb+',.29)');soft.addColorStop(1,'rgba('+rgb+',0)')
  pen.fillStyle=soft;pen.fillRect(0,0,32,32);return stamp
 })
 let prev=-1
 return (t,mirror)=>{
  g.clearRect(0,0,960,540)
  const light=[0,0,0]
  for(let j=0;j<show.length;j++){
   const [when,x,y,r,col,kind]=show[j],a=t-when,ttl=kind===3?4.5:kind===2?3.85:2.75
   if(a<-.97||a>=ttl)continue
   if(a<0){
    const v=1+a,y0=y+(324-y)*a*a
    g.fillStyle='#ffeaa3'
    for(let i=0;i<8;i++){g.globalAlpha=(8-i)/9;g.fillRect(x-10*a+i*.27,y0+i*(2-a*3),1.55,2.5)}
    continue
   }
   const rgb=shades19[col],u=a/ttl,glow=Math.exp(-a*3.8)*.85+.14*Math.sin(u*Math.PI)
   rgb.forEach((v,i)=>light[i]+=v/255*glow)
   if(!still&&!calm13()&&a>=.32&&prev<when+.32&&a<.85&&j%2===0)blast19(x)
   if(a<.42){
    g.globalAlpha=.72*(1-a/.42);let spot=g.createRadialGradient(x,y,0,x,y,r*.32)
    spot.addColorStop(0,'#fffddb');spot.addColorStop(1,'rgba('+rgb.join(',')+',0)');g.fillStyle=spot
    g.fillRect(x-r,y-r,2*r,r*2)
   }
   let trails=shapes[j],b=Math.max(0,u-(kind===3?.092:kind===2?.014:.033))
   const arc=kind===3?279:kind===2?38:85,d=1-Math.exp(-6*u),d0=1-Math.exp(-6*b)
   for(let i=0;i<trails.length;i++){
    let [vx,vy,seed]=trails[i]
    const fall=arc*(.79+seed*.41)
    let px=x+vx*d+u*u*14,py=y+vy*d+fall*u*u
    if(py>329)continue
    g.globalAlpha=Math.min(1,(1-u)*1.46)*(.73+.27*Math.sin(26*a+seed*6))
    if(kind===0)g.globalAlpha=Math.min(1,(1-u)*2.25)*(.85+.15*Math.sin(19*a+seed*6))
    if(kind===2)g.globalAlpha=Math.min(1,(1-u)*3.65)*(.86+.14*Math.sin(19*a+seed*6))
    g.strokeStyle=kind===2&&i>=110?'#fff8ca':i%6?'rgb('+rgb.join(',')+')':'#fff8ca'
    g.lineWidth=kind===2?3.1:kind===3?1.38+seed:1.27+seed*.85
    g.beginPath();g.moveTo(x+vx*d0+14*b*b,y+vy*d0+fall*b*b);g.lineTo(px,py);g.stroke()
    if(kind!==3||i%3===0){
     const size=kind===2?15:kind===0?11:8
     g.drawImage(halos[col],px-size*.5,py-size*.5,size,size)
    }
    if(mirror&&i%2===0&&px>365){g.globalAlpha*=.48;g.fillStyle=g.strokeStyle;g.fillRect(px+Math.sin(i+4*t)*19,385+(330-py)*.44,3+8*seed,1.2)}
   }
  }
  prev=t;g.globalAlpha=1
  return light
 }
}
function blast19(x){
 let c=context17()
 if(!c||!s.audio)return
 let out=bed17?.bus||c.destination
 if(c.createStereoPanner){
  const ear=c.createStereoPanner();ear.pan.value=(x-530)/560;ear.connect(out);out=ear
  setTimeout(()=>ear.disconnect(),2750)
 }
 soundGrain17(c,out,118,1,.39,0,1.23,'lowpass',55)
 soundGrain17(c,out,516,1,.086,.025,.74,'lowpass',140)
 for(let i=0;i<9;i++)soundGrain17(c,out,1220+i*130,1,.016,.16+.073*i,.08)
}
function sea19(host){
 const sky=host.classList.contains('show19'),im=host.querySelector('img'),bridge=page==='bridge'
 const fx=sky?host.querySelector('.stars19'):null
 let run=sky?fireflies19(fx):null
 const cue=s.clip19||(s.skip19?2:0)
 function chapter(n){
  app.querySelectorAll('.playbill19 button').forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i+1)))
 }
 if(calm13()){
  if(sky){
   const n=cue||2
   run([0,3.96,12.74,ready21()?17.11:21.48][n],true);chapter(n)
   if(n===2&&!s.saw19){s.saw19=true;save()}
  }
  return
 }
 let layer,low=0,scale=1,dt=0,lastTouch=-9,stamp=-1
 const base=sky?{fx,horizon:.713,left:.35}:bridge?{horizon:.433,left:.384}:{horizon:.485,left:.355}
 if(sky)base.closed=()=>{fx.style.opacity=''}
 let pending=true
 const start=async()=>{
  const engine=await prepare19()
  if(!engine||!host.isConnected)return
  try{await im.decode()}catch{return}
  if(!host.isConnected)return
  layer=layer19(host,im,base)
  if(layer&&fx)fx.style.opacity='0'
 }
 start().finally(()=>{pending=false})
 const notice=sky?$('voice19'):null
 const drop=e=>{
   if(!layer||!e.isPrimary||e.button!==0)return
   const b=host.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height
   if(y>base.horizon&&x>base.left){layer.u.touch.value.set(x,y,0);lastTouch=dt}
 }
 host.addEventListener('pointerdown',drop,{passive:true})
 const observer=new ResizeObserver(()=>layer?.resize(scale))
 observer.observe(host)
 teardown15.push(()=>{observer.disconnect();layer?.close()})
 tick19(host,(time,delay)=>{
  dt=time
  let t=time+(sky?[0,.86,9.44,ready21()?13.87:17.27][cue]:0)
  const light=sky&&t<25.2?run(t,!layer):[0,0,0]
  if(sky){
   let n=t<1.8?0:t<5.85?1:t<10.21?2:t<15.24?3:t<21.44?4:5
   if(n!==stamp){
    notice.textContent=skyWords19(n);stamp=n;chapter(n<2?1:n<4?2:3)
    if(n===3&&!s.saw19){s.saw19=true;save()}
    
   }
   if(t>=25.2&&fx.dataset.empty!=='y'){fx.getContext('2d').clearRect(0,0,960,540);fx.dataset.empty='y'}
   host.style.setProperty('--fire',layer?0:Math.min(.21,light[0]*.17))
  }
  if(layer){
   const u=layer.u
   if(delay>42&&++low>=10&&scale>.63){scale*=.78;layer.resize(scale);low=0}
   u.clock.value=time;u.touch.value.z=time-lastTouch;u.light.value.set(...light)
   if(bridge&&s.lamp){
    let v=1-Math.exp(-Math.max(0,performance.now()-pierStart)/9000)
    for(let i=0;i<2;i++)u[i?'lanternB':'lantern'].value.set((589+65*i+v*(344-i*30))/1200,(577-24*i-v*(242-24*i))/672)
   }
   if(!layer.draw())layer=null
  }
  if(!layer&&!pending&&(!sky||t>=25.2))return false
  return sky&&t<25?scale<.65?30:15:32
 })
}
function lift19(host,canvas,fn){
 let layer=layer19(host,canvas,{paper:1,ratio:.5})
 if(!layer)return
 teardown15.push(layer.close)
 return f=>{
  if(f>=1){layer.close();return false}
  layer.u.bend.value=f*f
  return layer.draw()
 }
}
async function inspect19(){
 const host=$('expose19')
 if(!host||calm13())return
 const im=host.querySelector('img')
 let layer,id,dx=0,dy=0,tx=0,ty=0
 await prepare19()
 try{await im.decode()}catch{return}
 if(!host.isConnected||!pop.open)return
 layer=layer19(host,im,{paper:2,ratio:.56})
 if(!layer)return
 function frame(){
  if(!pop.open||!host.isConnected){layer.close();return}
  dx+=(tx-dx)*.2;dy+=(ty-dy)*.2;layer.u.tilt.value.set(dx,dy)
  if(layer.draw()&&Math.abs(dx-tx)+Math.abs(dy-ty)>.003)id=requestAnimationFrame(frame)
 }
 function move(x,y){tx=x;ty=y;cancelAnimationFrame(id);frame()}
 host.onpointermove=e=>{let b=host.getBoundingClientRect();move((e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)}
 host.onpointerleave=host.onpointerup=()=>move(0,0)
 host.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowRight'?.46:e.key==='ArrowLeft'?-.46:0,e.key==='ArrowDown'?.4:e.key==='ArrowUp'?-.4:0)}}
 pop.addEventListener('close',()=>{cancelAnimationFrame(id);layer.close()},{once:true})
}

