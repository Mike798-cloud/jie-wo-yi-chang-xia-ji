'use strict'
const frames15=[['street','甲　石阶','99% 50%'],['pond','乙　金鱼摊','24% 60%'],['street','丙　街口','5% 77%']]
owner.compare='photo';titles14.compare='河岸对照印样'
function negative15(i){
 let [im,n,pos]=frames15[i]
 modal('卷 17　／　'+n,'<div class="loupe15" style="background-image:url(art/'+im+'.webp);background-position:'+pos+'"></div><small>森川写真室　　17 AUG 2002</small>　'+B('order','暗房'))
 let loupe=pop.querySelector('.loupe15')
 loupe.onpointermove=e=>{let r=loupe.getBoundingClientRect();loupe.style.backgroundPosition=(e.clientX-r.x)/r.width*100+'% '+(e.clientY-r.y)/r.height*100+'%'}
}
function compare15(){
 return entry('森川写真室　／　桥上的车','爸爸的旧印样。两张取景差了几步，倒是都挑了船从桥洞出来的时候。')+
 '<div class="double15" id="double15">'+pic('1993','1993 年的桥')+'<div>'+pic('1983','1983 年的桥')+'</div><i></i><b>1983</b><b>1993</b></div><label class="track15">旧渡口　<input type="range" id="slide15" aria-label="对照两年印样" value="50">　改道后</label><p>袋背　／　「坐在车上，以为自己在桥上。等下车才发现，桥已经拆了一半了。」</p>'+nav('backs 森川家的袋背|archive 町内年表|album 旧版画')
}
const pigments15=['藍鼠','紅梅','山吹'],inks15=['#204461','#9b3d3d','#875413']
function workArea15(print){
 return '<div class="bench15 '+(print?'table15':'tray15')+'"><canvas id="surface15" width="1080" height="540" aria-label="'+(print?'版画，拖动擦印器或使用下方工具':'显影盘，拖过相纸或使用下方工具')+'"></canvas><i id="rub15" hidden></i></div><div class="tools15">'+
 B('$sweep',print?'马连　擦一行':'轻晃显影盘')+B('$wash',print?'换纸':'换相纸')+
 '<span id="status15" role="status"></span>'+C('$take',print?'揭纸':'定影晾干')+'</div>'
}
function lab15(){
 return '<div id="quiz" class="lab15"><div class="labtop15"><span>森川　／　DARKROOM</span><b>17 — 37</b></div><p>底片夹好，袋子里掉出一小截没人要的卷尾。封口写着「健一」，旁边一枚歪歪扭扭的鱼印。'+fish15()+'</p>'+workArea15(false)+'<small>桌边的字　／　用指腹把药水赶到边角。那半张也洗出来吧。　—— 铃</small></div>'
}
function press15(){
 if(s.register)return '<h2>月见川木版工房　／　河岸夜市</h2>'+final15()+B('$png','留一张印样　PNG')+B('verify','《河岸夜市》展签')+B('cases','画样与落款')
 return entry('岩田工房　／　手摺','把纸压在版上，隔着纸用马连慢慢擦。昨天有个小姑娘来信，说角落那块地方归你。')+
 '<div class="palette15">题签　'+pigments15.map((n,i)=>B('$color'+i,'<i style="background:'+inks15[i]+'"></i>'+n,(s.color15||0)===i?'marked':'')).join(' ')+'<br>落款　'+seasons15.map((n,i)=>B('$seal'+i,n,(s.seal15||0)===i?'marked':'')).join(' ')+'</div>'+workArea15(true)
}
function final15(){
 return '<figure class="edition15"><canvas width="1440" height="810" id="edition15" aria-label="河岸夜市，个人签名印样"></canvas><figcaption>平成十八年　葉月　／　'+esc(nickname15())+' 蔵</figcaption></figure>'
}
function sealMark15(g,x,y,n){
 g.save();g.translate(x,y);g.rotate(-.065)
 g.fillStyle='#b43922';g.fillRect(-28,-28,56,56);g.strokeStyle='#fff0ce';g.lineWidth=2;g.strokeRect(-24,-24,48,48);g.fillStyle='#fff0ce'
 if(n===1){
  for(let i=0;i<5;i++){g.rotate(Math.PI*.4);g.beginPath();g.ellipse(0,-9,6,10,0,0,7);g.fill()}
  g.fillStyle='#b43922';g.beginPath();g.arc(0,0,5,0,7);g.fill()
 }else if(n===2){
  g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle='#b43922';g.beginPath();g.arc(6,-4,16,0,7);g.fill()
 }else{
  g.fill(new Path2D('M-19 -10 L-9 -3 Q2 -18 20 0 Q2 18 -9 3 L-19 10 L-16 0 Z'));g.fillStyle='#b43922';g.beginPath();g.arc(10,-2,2.6,0,7);g.fill()
 }
 g.restore()
}
function imprint15(g){
 edition20(g)
 let color=inks15[s.color15||0]
 g.save();g.fillStyle='#faedcf';g.fillRect(18,18,53,211);g.strokeStyle=color;g.lineWidth=2;g.strokeRect(21,21,47,205)
 g.fillStyle=color;g.font='bold 29px serif';g.textAlign='center';[...'河岸夜市'].forEach((a,i)=>g.fillText(a,45,61+i*35))
 sealMark15(g,45,195,s.seal15||0)
 g.restore()
}
let work15=null
function setupWork15(canvas,img){
 const print=page==='register',id=print?'ink15':'film15',g=canvas.getContext('2d')
 const W=1080,H=540,cell=54,mask=document.createElement('canvas')
 mask.width=W;mask.height=H
 let mg=mask.getContext('2d'),pixels=(s[id]||'').padEnd(200,'0').split(''),frame,dirty=false,locked=false,t0=0
 let rub=$('rub15'),status=$('status15'),take=app.querySelector('[data-do="$take"]')
 let dry=''
 const paintSource=(target,partial=false)=>{
  if(print&&partial&&dry){
   const next=s.brush19
   let dirty=new Set()
   for(let i=0;i<200;i++)if(next[i]!==dry[i]){
    const x=i%20,y=i/20|0
    for(let j=Math.max(0,y-1);j<=Math.min(y+1,9);j++)for(let k=Math.max(0,x-1);k<=Math.min(x+1,19);k++)dirty.add(j*20+k)
   }
   if(!dirty.size)return
   if(dirty.size<94){
    target.save();target.beginPath()
    for(let k of dirty)target.rect(k%20*54,Math.floor(k/20)*54,54,54)
    target.clip()
    let same=next.split('')
    for(let k of dirty)for(let d of [-21,-20,-19,-1,0,1,19,20,21])if(k+d>=0&&k+d<200)same[k+d]='_'
    target.drawImage(img,0,(H-W*img.height/img.width)/2,W,W*img.height/img.width)
    grain19(target,same.join(''));imprint15(target);target.restore();dry=next;return
   }
  }
  let dw=W,dh=W*img.height/img.width
  if(dh<H){dw=H*img.width/img.height;dh=H}
  target.drawImage(img,(W-dw)/2,(H-dh)/2,dw,dh)
  if(print){grain19(target);imprint15(target);dry=s.brush19||''}
 }
 let src=document.createElement('canvas');src.width=W;src.height=H
 let sg=src.getContext('2d');sg.filter=print?'none':'grayscale(1) sepia(.4) contrast(1.15)';paintSource(sg)
 function dab(x,y){
  let rad=cell*1.27,grad=mg.createRadialGradient(x,y,rad*.35,x,y,rad)
  grad.addColorStop(0,'#000');grad.addColorStop(1,'transparent');mg.fillStyle=grad;mg.fillRect(x-rad,y-rad,rad*2,rad*2)
 }
 pixels.forEach((v,i)=>{if(v==='1')dab((i%20+.5)*cell,(Math.floor(i/20)+.5)*cell)})
 function draw(){
  if(print&&s.brush19)paintSource(sg,true)
  dirty=false;g.clearRect(0,0,W,H);g.globalCompositeOperation='source-over';g.drawImage(src,0,0)
  g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0)
  g.globalCompositeOperation='destination-over';g.fillStyle=print?'#f0e2bb':'#edd3bb';g.fillRect(0,0,W,H)
  g.globalCompositeOperation='source-over'
  let count=pixels.filter(x=>x==='1').length,ready=count>=154
  status.textContent=ready?(print?'纸角翘起来了':'影像已稳定'):count?(print?'墨色渐深':'药水漫过相纸'):(print?'和纸　／　未着墨':'相纸入盘')
  take.disabled=!ready
 }
 function mark(x,y,a=0,p=.24){
  if(print)brush19(x,y,a,p)
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
   let col=Math.floor(x/cell)+a,row=Math.floor(y/cell)+b
   let cx=(col+.5)*cell,cy=(row+.5)*cell
   if(col<0||col>=20||row<0||row>=10||Math.hypot(x-cx,y-cy)>95)continue
   let ix=row*20+col
   if(pixels[ix]==='0'){pixels[ix]='1';dab(cx,cy)}
  }
  s[id]=pixels.join('')
  if(!dirty){dirty=true;frame=requestAnimationFrame(draw)}
 }
 let last=null
 function rubAt(e){
  let b=canvas.getBoundingClientRect(),x=(e.clientX-b.x)*W/b.width,y=(e.clientY-b.y)*H/b.height
  rub.hidden=false;rub.style.left=x/W*100+'%';rub.style.top=y/H*100+'%'
  let [ax,ay]=last||[x,y],n=Math.ceil(Math.hypot(x-ax,y-ay)/24)||1
  for(let i=1;i<=n;i++)mark(ax+(x-ax)*i/n,ay+(y-ay)*i/n,Math.atan2(y-ay,x-ax),e.pointerType==='pen'?e.pressure:Math.min(.84,.24+7/Math.max(11,Math.hypot(x-ax,y-ay))))
  last=[x,y]
  if(performance.now()-t0>130){t0=performance.now();rustle(print?1120:520,.14,.045)}
 }
 canvas.onpointerdown=e=>{if(e.isPrimary&&!locked){canvas.setPointerCapture(e.pointerId);rubAt(e)}}
 canvas.onpointermove=e=>{if(last&&canvas.hasPointerCapture(e.pointerId)&&!locked)rubAt(e)}
 canvas.onlostpointercapture=()=>{last=null;rub.hidden=true;save()}
 draw()
 function run(ms,fn,end){
  let start=performance.now();locked=true
  function step(t){
   if(!canvas.isConnected)return
   let f=calm13()?1:Math.min(1,(t-start)/ms)
   fn(f)
   if(f<1)frame=requestAnimationFrame(step)
   else{locked=false;end()}
  }
  frame=requestAnimationFrame(step)
 }
 hold26(canvas,()=>!locked&&!take.disabled); 
 work15=a=>{
  if(locked)return
  if(a==='$wash'){if(print)delete s.brush19;s[id]='';return render(true)}
  if(a==='$sweep'){
   let first=pixels.indexOf('0');if(first<0)return
   let y=Math.min(9,Math.floor(first/20)+1)*cell
   if(!print&&!calm13())canvas.parentNode.animate([{rotate:'0deg'},{rotate:'-1deg'},{rotate:'1deg'},{rotate:'0deg'}],{duration:490})
   for(let x=12;x<=W;x+=24){mark(x,y);mark(x,y+62)}
   rustle(print?1200:460,.32,.1);save();return
  }
  if(a!=='$take'||take.disabled)return
  let btn=app.querySelector('.tools15');btn.inert=true
  rustle(print?1620:570,.7,.13)
  if(print)paintSource(sg)
  const turn=print?lift19(canvas.parentNode,src):null
  run(print?1100:920,f=>{
   g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,f*3);g.drawImage(src,0,0);g.globalAlpha=1
   if(print){
    if(turn?.(f))return
    // 揭纸：沿卷曲边缘按圆弧投影纸背，在离版处投下柔和阴影。
    let edge=W*(1-f*f),curl=105*Math.sin(f*Math.PI)
    if(curl<2)return
    let shade=g.createLinearGradient(edge-curl*1.5,0,edge+curl*.3,0)
    shade.addColorStop(0,'#1b100400');shade.addColorStop(.81,'#281609b3');shade.addColorStop(1,'#1b100400')
    g.fillStyle=shade;g.fillRect(edge-1.5*curl,0,2*curl,H)
    for(let j=0;j<90;j++){
     let a=j/90*Math.PI*.7,x=edge+curl*Math.cos(a),rise=curl*Math.sin(a)*.16
     g.fillStyle='hsl(41 54% '+(77+16*Math.sin(a*2.3))+'%)';g.fillRect(x,-rise,4,H+2*rise)
    }
   }else{
    g.fillStyle='rgba(130,26,12,'+(.4*(1-f))+')';g.fillRect(0,0,W,H)
   }
  },()=>{
   if(print){s.register=true;save();render(true)}
   else{s.labDone15=true;save();check()}
  })
 }
 teardown15.push(()=>{cancelAnimationFrame(frame);work15=null;src.width=mask.width=1})
}
function studioMount15(){
 let slide=$('slide15')
 if(slide){
  let move=x=>{slide.value=x;$('double15').style.setProperty('--split',slide.value+'%')}
  slide.oninput=()=>move(slide.value)
  let d=$('double15')
  function drag(e){let r=d.getBoundingClientRect();move((e.clientX-r.left)/r.width*100)}
  d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);drag(e)}
  d.onpointermove=e=>{if(d.hasPointerCapture(e.pointerId))drag(e)}
 }
 let c=$('surface15')||$('edition15')
 if(!c)return
 let print=page==='register'
 let job=pool15.fetch(print?'scroll':'ears-14')
 let take=app.querySelector('[data-do="$take"]');if(take)take.disabled=true
 let png=app.querySelector('[data-do="$png"]');if(png)png.disabled=true
 job.then(im=>{
  if(!c.isConnected)return
  if(c.id==='surface15')return setupWork15(c,im)
  let g=c.getContext('2d')
  g.fillStyle='#f8edcd';g.fillRect(0,0,1440,810)
  g.save();g.translate(24,22);g.scale(1392/1080,1392/1080);g.drawImage(im,0,0,1080,540);grain19(g);imprint15(g);g.restore()
  g.fillStyle=inks15[s.color15||0];g.font='27px serif';g.fillText('月見川　｜　平成十八年　八月十九日',33,773)
  printMargin26(g);g.textAlign='right';g.fillText(nickname15()+'　手摺',1405,773,490);c.dataset.ready='yes';if(png)png.disabled=false
 }).catch(()=>{if(c.isConnected)c.outerHTML='<p>纸张没铺好。'+B('$retry','重铺')+'</p>'})
}
function studioAction15(a){
 if(a==='$retry')return render(true)
 if(a.startsWith('$color')||a.startsWith('$seal')){
  s[a.startsWith('$seal')?'seal15':'color15']=+a.at(-1);return render(true)
 }
 if(a==='$png'){
  let c=$('edition15')
  if(!c?.dataset.ready)return
  try{let link=document.createElement('a');link.href=c.toDataURL('image/png');link.download='河岸夜市_个人印样.png';link.click()}catch{modal('印样','请从同一站点打开工房后再保存印样。')}
  return
 }
 work15?.(a)
}
