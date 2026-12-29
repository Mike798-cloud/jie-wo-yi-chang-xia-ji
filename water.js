// 两处水景共用一张透明版画。鱼鳍的摆幅随游速变化，鱼头单独转向。
let shoal22=null
const silk22=[[76,15,600,304],[803,12,635,304],[66,345,626,300],[799,349,641,302],[70,678,615,325]]
function pondView(){
 const fair=s.night&&!s.end, freed=fair?s.free:s.practiceFree
 const line=s.catch?['「丹顶，脑袋上那一点红，像不像刚摁上去的印章？」','「赤金！刚才它一直躲在那片叶子底下。」','「黑尾，你瞧，它尾巴尖上还有一点金色。」','「小白可真滑，上回我连它的影子都没捞着。」','「我认得这条，修平叫它花背。」'][s.catch-1]:freed?'「你看，刚放回去就游到那边去了！」':fair?'「我拿纸网，你挑一条。要哪条？」':'田中金鱼店　·　试捞池'
 return '<section class="scoop22"><div class="bank22"><span>'+line+'</span>'+back()+'</div><div class="dish22">'+pic('basin22','小铃伸手指向水面')+'<canvas id="water" aria-hidden="true"></canvas><div class="school22">'+(s.catch?'':fishNames.map((n,i)=>'<button hidden class="swim" aria-label="捞起'+n+'"></button>').join(''))+'</div></div><div class="bank22">'+(s.catch?B('!free','把鱼放回去'):'<span id="pondWords22">「轻轻点一下就行，别把纸网戳破啦。」</span>'+B('!slow',s.slow?'恢复游速':'慢一点'))+'</div></section>'
}
function pondMotion(){water22($('water'),true)}
function water22(canvas,pond=false){
 const w=pond?1672:1080,h=pond?941:360
 const still=calm13(),current=s.catch&&pond?s.catch-1:-1,pi=Math.PI
 const fish=pond?[[0,343,496,.38,142],[1,596,631,-.54,156],[2,944,540,2.8,137],[3,415,690,-2.8,120],[4,665,409,3.04,141]]:[[1,214,190,-.1,195],[2,526,252,3.3,174],[4,809,120,2.95,180]]
 const sprites=fish.map(([id,x,y,a,size],i)=>({id,x,y,a,size,v:28+i*4,t:i*9,until:0,turn:0}))
 // Only carry positions across in-place changes, never across visits.
 if(pond&&shoal22){
  sprites.forEach((f,i)=>Object.assign(f,shoal22[i],{until:0}))
  shoal22=null
 }
 const buttons=pond?[...app.querySelectorAll('.school22 button')]:[]
 const sheet=new Image(),g=canvas.getContext('2d'),rings=[]
 let t=0,last=0,frame=0,pointer,aim,miss=false,visible=true,focus=-1,active=true
 canvas.width=w;canvas.height=h
 const hand=new Path2D('M730 506 L735 492 L787 422 L790 382 L799 365 L943 280 L1024 273 L1098 340 L1043 410 L967 351 L949 354 L911 418 L875 445 L847 457 L831 473 L817 472 L802 451 L754 503 Z')
 const basin=new Path2D('M158 578 C155 386 456 332 687 338 C1022 342 1150 467 1150 568 C1150 715 807 777 642 777 C389 777 158 718 158 578Z')
 const inWater=(x,y)=>!pond||(g.isPointInPath(basin,x,y)&&!g.isPointInPath(hand,x,y))
 const ring=(x,y)=>{if(rings.length>12)rings.shift();rings.push([x,y,t])}
 function steer(f,dt,i){
  if(t>f.until){
   f.until=t+1.5+Math.random()*3.4
   const b=Math.random()*2*pi,r=Math.sqrt(Math.random())
   f.tx=(pond?641:535)+Math.cos(b)*r*403
   f.ty=(pond?555:178)+Math.sin(b)*r*(pond?157:89)
  }
  let dx=f.tx-f.x,dy=f.ty-f.y,speed=(pond?56:80)*(.74+.28*Math.cos(t*1.7+i))
  if(aim&&t-aim.at<1.8&&!pond){dx=aim.x+(i-1)*100-f.x;dy=aim.y-f.y;speed=138}
  if(pond&&pointer&&!currentCatch()&&Math.hypot(f.x-pointer.x,f.y-pointer.y)<135){dx=f.x-pointer.x;dy=f.y-pointer.y;speed=122}
  for(let o of sprites)if(o!==f&&o.id!==current){
   let d=Math.hypot(o.x-f.x,o.y-f.y)
   if(d<145){let k=5*(145-d)/Math.max(1,d);dx+=(f.x-o.x)*k;dy+=(f.y-o.y)*k}
  }
  let X=(f.x-(pond?644:540))/(pond?405:430),Y=(f.y-(pond?554:180))/(pond?141:108)
  const edge=pond?X*X+Y*Y:Math.max(X*X,Y*Y)
  if(edge>.92){dx-=X*850;dy-=Y*850}
  if(pond&&f.x>710&&f.x<978&&f.y<515){dy+=950;dx-=240}
  let diff=Math.atan2(dy,dx)-f.a
  f.turn=Math.max(-2.45,Math.min(2.45,Math.atan2(Math.sin(diff),Math.cos(diff))*2.7))
  f.a+=f.turn*dt
  f.v+=(Math.min(speed,Math.hypot(dx,dy))*(edge>1&&Math.abs(f.turn)>1.4?.23:1)-f.v)*dt*3
  f.t+=dt*(3+f.v*.046)
  f.x+=Math.cos(f.a)*f.v*dt;f.y+=Math.sin(f.a)*f.v*dt
 }
 function currentCatch(){return current>=0||aim&&pond&&!miss}
 function drawFish(f,x,y,a,z){
  const [sx,sy,sw,sh]=silk22[f.id],length=f.size*z,height=length*sh/sw
  g.save();g.translate(x,y);g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1)
  g.globalAlpha=.95
  const count=32
  for(let j=0;j<count;j++){
   let u=j/count,tail=Math.max(0,(.7-u)/.7)
   let bend=length*tail*tail*(.121*Math.sin(f.t-3.6*tail)-.034*f.turn)
   g.drawImage(sheet,sx+sw*u,sy,sw/count+1,sh,(u-.55)*length,bend-height/2,length/count+.85,height)
  }
  g.restore()
 }
 function net(x,y,z,opacity,angle){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(z,z);g.globalAlpha=opacity
  g.drawImage(sheet,914,675,494,328,-100,-100,314,209);g.restore()
 }
 function draw(){
  g.clearRect(0,0,w,h)
  if(pond){
   g.save();g.clip(basin)
   let cut=new Path2D();cut.rect(0,0,w,h);cut.addPath(hand);g.clip(cut,'evenodd')
  }
  let progress=aim?Math.min(1,(t-aim.at)/.56):0
  const rise=progress*progress*(3-2*progress)
  if(aim&&pond&&miss)net(aim.x,aim.y,.82+.2*progress,.44+.5*progress,-.12*progress)
  for(let [i,f] of sprites.entries()){
   if(i===current||pond&&aim?.n===i)continue
   if(buttons[i]){buttons[i].hidden=false;buttons[i].style.left=f.x/w*100+'%';buttons[i].style.top=f.y/h*100+'%'}
   drawFish(f,f.x,f.y,f.a,1+Math.sin(f.t*.27)*.045)
   if(i===focus){g.strokeStyle='#ffeda5';g.lineWidth=4;g.beginPath();g.ellipse(f.x,f.y,88,55,0,0,pi*2);g.stroke()}
  }
  for(let k=0;k<13;k++){
    let x=(k*293+21)%w,y=(k*157+38)%h
    g.strokeStyle='rgba(255,239,171,'+(.13+.11*Math.sin(t*1.9+k))+')';g.lineWidth=2.3
    g.beginPath();g.ellipse(x+8*Math.cos(k+t),y,30+16*Math.sin(t+k),3,.02,.17,2.93);g.stroke()
  }
  for(let [x,y,time] of rings){
   let r=t-time
   if(r>1.45)continue
   g.lineWidth=2.6
   for(let q=0;q<3;q++){
    let radius=9+104*r-19*q;if(radius<=0)continue
    g.strokeStyle='rgba(255,238,170,'+(.75*(1-r/1.45))+')'
    g.beginPath();g.ellipse(x,y,radius,radius*.58,.04,.17+q,5.77+q);g.stroke()
   }
  }
  if(pond)g.restore()
  if(pond&&aim&&!miss){
   let f=sprites[aim.n],x=aim.x+(615-aim.x)*rise,y=aim.y+(555-aim.y)*rise-38*Math.sin(pi*rise)
   net(x,y,.87+.37*rise,.65+.32*rise,.26*rise)
   drawFish(f,x,y,f.a+Math.atan2(Math.sin(-.21-f.a),Math.cos(-.21-f.a))*rise,1+.08*rise)
  }
  if(current>=0){
   let f=sprites[current]
   f.x=615;f.y=556;f.a=-.21
   net(615,555,1.24,.97,.26);drawFish(f,615,556,-.21,1.08)
  }
 }
 function loop(now){
  if(!active||!visible)return
  frame=requestAnimationFrame(loop)
  if(now-last<(s.plain19?47:30))return
  let dt=Math.min(.06,(now-last)/1000)
  last=now;t+=dt
  if(!still)for(let [i,f] of sprites.entries())if(i!==current&&!(pond&&aim?.n===i))steer(f,dt*(pond&&s.slow?.42:1),i)
  if(aim&&t-aim.at>.56&&pond){
    if(!miss){shoal22=sprites;return act('!fish'+aim.n)}
    aim=null;miss=false
  }
  draw()
 }
 function dip(x,y,n){
  if(current>=0||aim||!sheet.naturalWidth)return
  if(n<0){
    const radius=Math.max(78,22*w/canvas.getBoundingClientRect().width)
    let distance=radius
    sprites.forEach((f,i)=>{let d=Math.hypot(x-f.x,y-f.y);if(d<distance){n=i;distance=d}})
  }
  if(n>=0){x=sprites[n].x;y=sprites[n].y}
  miss=n<0;aim={x,y,n,at:t};pointer=null;ring(x,y)
  if(miss)$('pondWords22').textContent='「哎呀，溜掉了！纸还好好的，再来一次？」'
  if(still){if(!miss){shoal22=sprites;return act('!fish'+n)}draw();aim=null}
 }
 function xy(e){
  let rect=canvas.getBoundingClientRect()
  return [(e.clientX-rect.left)*w/rect.width,(e.clientY-rect.top)*h/rect.height]
 }
 if(pond){
   const keep=e=>{if(e.target.closest('[data-do="!free"],[data-do="!slow"]'))shoal22=sprites}
   const stage=canvas.closest('.scoop22')
   stage.addEventListener('click',keep)
   canvas.onclick=e=>{let [x,y]=xy(e);if(inWater(x,y))dip(x,y,-1)}
   canvas.onpointermove=e=>{let [x,y]=xy(e);pointer=inWater(x,y)?{x,y}:null}
   canvas.onpointerleave=()=>pointer=null
   buttons.forEach((b,i)=>{
     b.onclick=()=>dip(0,0,i)
     b.onfocus=()=>{focus=i;if(still&&sheet.complete)draw()}
     b.onblur=()=>{focus=-1;if(still)draw()}
   })
 }else{
   canvas.onpointerdown=e=>{let [x,y]=xy(e);ring(x,y);aim={x,y,at:t};if(still)draw()}
 }
 function resume(){
  cancelAnimationFrame(frame)
  if(!active||!visible||!sheet.complete||!sheet.naturalWidth)return
  draw();if(!still)frame=requestAnimationFrame(loop)
 }
 const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}):null
 observer?.observe(canvas)
 sheet.onload=resume
 sheet.src='art/silk22.webp'
 teardown15.push(()=>{active=false;cancelAnimationFrame(frame);observer?.disconnect();sheet.onload=null})
}
