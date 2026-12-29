// 町内网页的小工具与八月邮便
const sights=['harbor','sea','inn','shrine'],scenes=['鱼市刚开门','第三条隧道外','潮声馆二楼','樟树下的结签所']
const makeCard=(i,alt=scenes[i])=>'<span class="view12 loc'+i+'" role="img" aria-label="'+alt+'"></span>'
function tourism(p){
 let i=sights.indexOf(p)
 return '<div class="tourhead">'+(i<0?pic('bike','桥畔单车'):makeCard(i))+'<b>月见川町<br>'+(i<0?'观光案内':scenes[i])+'</b></div>'
}
function landscape(p){
 let i=sights.indexOf(p)
 if(p==='tour')return '<div class="tour12">'+sights.map((k,j)=>B(k,makeCard(j)+'<small>0'+(j+1)+'　'+scenes[j]+'</small>')).join('')+'</div>'
 if(i<0)return ''
 return '<div class="stamp12">月见川邮便　✣　盛夏限定　'+B('%pick'+i,s.posted12?'翻看寄出的明信片':'用这张风景写明信片')+B('tour','回观光协会')+'</div>'
}
owner.postcard='tour'
function postal(){
 let j=s.view12||0
 return '<div class="postal12">'+makeCard(j)+'<div class="paper12"><div class="mark12">月见川<br>06.8.19</div><b>POST CARD　／　给明天的我</b>'+(s.posted12?'<p>'+esc(s.words12)+'</p><small>'+(s.end?'08.20　投递到本机手帐':'已投进夜间信箱，明早拆开。')+'</small>':'<label><textarea id="words12" maxlength="60" rows="3" placeholder="明天醒来，还想记得今天的哪件事？">'+esc(s.words12||'')+'</textarea></label><small>限 60 字，只保存在这台设备的游戏存档里。</small>')+'</div></div>'+(!s.posted12?C('%post','盖上邮戳'):C('%download','保存明信片 PNG'))+' '+B('tour','观光案内')+(s.end?B('after','回到翌日'):'')
}
function export12(){
 let i=s.view12||0,im=new Image()
 im.onload=()=>{
 let c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=1200;c.height=1030
 g.fillStyle='#fff5d9';g.fillRect(0,0,c.width,c.height);g.drawImage(im,32,32,1136,639)
 g.fillStyle='#233e45';g.font='bold 30px serif';g.fillText('月见川町　／　'+scenes[i],54,730)
 g.font='31px serif'
 let letters=Array.from((s.words12||'').replace(/\s+/g,' '))
 for(let j=0;j<3;j++){g.fillText(letters.slice(j*20,j*20+20).join(''),54,809+j*68,838);g.fillRect(54,824+68*j,846,1)}
 g.translate(1035,855);g.rotate(-.22);g.strokeStyle=g.fillStyle='#af412f';g.lineWidth=3;g.textAlign='center'
 for(let r of [87,96]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 g.font='25px serif';g.fillText('月見川',0,-32);g.fillText('06.08.19',0,10);g.fillText('夏 祭',0,53)
 try{c.toBlob(b=>b?download(b,'月见川明信片.png'):modal('没能保存','可以截屏留下这张明信片。'))}catch{modal('浏览器限制','请在网站上打开游戏保存图片，或直接截屏。')}
 }
 im.src='art/sight'+i+'.webp'
}
const icons12=['cat','koi','cake','bike','sky','comic','rain','dawn']
function post12(i){
 let [cat,t,...rows]=threadList[i]
 s['seen'+i]=true
 return '<h2>【'+cat+'】'+t+'</h2>'+rows.map(([when,n,x],j)=>'<article class="msg12"><aside>'+pic(icons12[Array.from(n).reduce((a,c)=>a+c.charCodeAt(0),0)%8],n)+'<b>'+n+'</b></aside><div><small>'+(j+1)+' 楼　2006/08/'+when+(j&&n===rows[0][1]?'　楼主':'')+'</small><p>'+x+'</p></div></article>').join('')+nav('threads 回茶水间|bbs 祭典版')+B('topic'+((i+1)%threadList.length),'下一帖 ›')
}
function strip12(){
 return '<div class="strip12">'+B('bbs','月见川町　交流揭示板<br><small>TSUKIMIGAWA BBS　・　開設 1999</small>')+'</div>'
}

Object.assign(safeKeys,{words12:'string',view12:'number',posted12:'boolean',flags12:'number',greet12:'boolean'})
let filter12=0,query12='',threadQuery='',cue12='',last12='',sceneId12=0
function do12(a){
 if(a.startsWith('%pick')){
  if(!s.posted12)s.view12=+a.at(-1)
  save();return go('postcard')
 }
 if(a==='%post'){
  let v=$('words12').value.trim()
  if(!v)return modal('邮差在等你','写一句想留给自己的话吧。')
  s.words12=v;s.posted12=true;save();tone(590,.26)
 }
 if(a==='%download')return export12()
 if(a==='%hello'){s.greet12=true;bell11(4)}
 if(a.startsWith('%filter'))filter12=+a.at(-1)
 if(a.startsWith('%flag'))s.flags12=(s.flags12||0)^(1<<Number(a.slice(5)))
 if(a==='%replay'){cue12='replay';stage12();app.querySelector('.scenery')?.scrollIntoView({block:'center'});return}
 if(a==='%reset'){if(page==='threads'||page==='local'){s.category=0;threadQuery=''}else{filter12=0;query12=''}}
 render(true)
}
function letterMenu12(i){
 let m=letters(),n=m.findIndex(x=>x[0]===i)
 if(n<0)return ''
 return '<div class="tools12">'+(n>0?B('letter'+m[n-1][0],'◀ 上封'):'')+B('mail','▤ 收件箱')+B('%flag'+i,s.flags12&1<<i?'★ 已标记':'☆ 标记')+(n+1<m.length?B('letter'+m[n+1][0],'下封 ▶'):'')+'</div>'
}
function search12(){
 let field=$('mailfilter'),box=$('find12')
 if(field){
  let list=letters();field.value=query12
  field.oninput=()=>{
   query12=field.value;let n=0
   app.querySelectorAll('.mailrow').forEach((row,j)=>{
    let [i,...all]=list[j]
    row.hidden=!(filter12===0||(filter12===1?!s['r'+i]:s.flags12&1<<i))||!all.join(' ').toLowerCase().includes(query12.trim().toLowerCase())
    if(!row.hidden)n++
   })
   $('mailcount').textContent=n?(query12.trim()||filter12?'符合条件的信件　'+n+' 封':''):'没有符合条件的信件'
  };field.oninput()
 }
 if(box){
  box.value=threadQuery
  box.oninput=()=>{
   threadQuery=box.value;let n=0
   app.querySelectorAll('.bbslist>div').forEach(row=>{
    let j=+row.querySelector('button').dataset.do.slice(5)
    row.hidden=!threadList[j].flat().join(' ').toLowerCase().includes(threadQuery.trim().toLowerCase())
    if(!row.hidden)n++
   })
   $('hits12').textContent=n?n+' 帖':'没找到帖子'
  };box.oninput()
 }
 if($('words12'))$('words12').oninput=e=>{s.words12=e.target.value;save()}
}
function more12(p){
 if(p==='letters')return '<div class="creek12">'+B('%hello','<span aria-hidden="true">◀))◉</span><small>'+(s.greet12?'小鱼冲你吐了三个泡泡　。○ ◯':'跟小鱼打个招呼')+'</small>')+'</div>'
 if(p==='after'&&s.posted12)return '<div class="delivered12">'+B('postcard',makeCard(s.view12||0)+'08/20　昨晚寄给自己的明信片到了。')+'</div>'
 if(p==='wall')return '<div class="chat12">'+nav('arcade ◇ 去机房翻牌|doodle ☆ 画张小画|duty ◎ 今日值日')+'</div>'
 return ''
}
const poses12={
 mask:['面具后的小铃','她偷偷把面具往上推','皱眉学摊主','她绷不住笑了'],
 stall:['小铃比着两根苹果糖','她挑出大一点的那根','把苹果糖递过来','她笑着把糖送到你跟前'],
 steps:['她坐在河边','小铃低头剥橘子','她掰下一瓣','小铃把橘子递给你'],
 ema:['小铃在绘马上写字','把牌子藏在袖子旁边','她转过身去系好红绳','她回头冲你笑']
}
function pose12(){
 return page==='mask'?s.peek?3:s.mask?2:0:page==='stall'?s.share?3:s.sweet?2:0:page==='steps'?s.rest===2?s.looked?3:1:0:s.wish?3:0
}
function stage12(){
 let k=page,a=cue12,first=last12!==k
 last12=k;cue12='';cue13++;clearTimeout(poseTimer)
 let stage=app.querySelector('.stage'),im=stage?.querySelector('img')
 if(k==='night')warm15(stage)
 if(k==='fire'&&im&&stage.hasAttribute('data-fan'))return farewell13(stage,a)
 if(k==='bridge'&&first){pierStart=performance.now()-(s.lamp?5400:0);manual13=null}
 if(!Object.hasOwn(poses12,k)||!im||(k==='steps'&&s.rest!==2))return
 let target=pose12(),strip=app.querySelector('.scenery'),player=app.querySelector('.talk .choices')
 if(strip&&!s.fit)strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*({ema:.72,mask:.45,stall:.46,steps:.31}[k])
 if(!calm13()&&target===3&&!player?.querySelector('.again12'))player?.insertAdjacentHTML('beforeend',B('%replay','再看一次','again12'))
 run13(im,k,sequence13(k,a,first,target),poses12[k])
}
let manual13=null
function glow12(stage){
 let strip=stage.closest('.scenery'),bridge=page==='bridge',released=bridge&&s.lamp
 if(strip&&bridge&&!s.fit){
  if(manual13!==null)strip.scrollLeft=manual13
  function hand(){manual13=strip.scrollLeft}
  strip.addEventListener('pointerdown',hand,{passive:true})
  strip.addEventListener('wheel',hand,{passive:true})
  strip.addEventListener('scroll',()=>{if(manual13!==null)hand()},{passive:true})
 }
 let surface=document.createElement('canvas')
 surface.width=1200;surface.height=672;stage.appendChild(surface)
 let g=surface.getContext('2d'),start=performance.now(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function paint(time){
  if(!surface.isConnected)return
  let t=reduce?6:(time-start)/1000
  g.clearRect(0,0,1200,672)
  for(let j=0;j<68;j++){
   let x=450+j*27%730,y=316+(j*37)%315
   g.fillStyle='rgba(255,185,89,'+(.15+.14*Math.sin(t*2+j))+')'
   g.fillRect(x+6*Math.sin(t+j),y,6+j%17,1.6)
  }
  if(released)for(let j=0;j<2;j++){
   let u=1-Math.exp(-(reduce?7:Math.max(0,time-pierStart)*.001)/9),x=589+65*j+u*(344-j*30)+7*Math.sin(t*.84+j),y=577-24*j-u*(242-24*j)+3*Math.sin(t*1.75+j)
   if(j===0&&strip&&manual13===null&&!s.fit&&strip.scrollWidth>strip.clientWidth){
    let total=strip.scrollWidth,win=strip.clientWidth
    strip.scrollLeft=Math.max(.19*(total-win),(x+55)*total/1200-.73*win)
   }
   let z=1-.47*u
   g.save();g.translate(x,y);g.scale(z,z)
   let light=g.createRadialGradient(0,-10,0,0,-10,48)
   light.addColorStop(0,'rgba(255,195,57,.72)');light.addColorStop(1,'rgba(255,113,7,0)')
   g.fillStyle=light;g.fillRect(-49,-59,98,100)
   for(let i=1;i<14;i++){
    let w=14+6*Math.sin(t*3+i*89)
    g.fillStyle='rgba(255,187,54,'+(.55-i*.038)+')';g.fillRect(6*Math.sin(t*2+i*4)-w/2,i*4,w,1.8)
   }
   g.strokeStyle='#ffcf7e88';g.beginPath();g.ellipse(0,2,22+4*Math.cos(t*2+j),4,0,0,Math.PI*2);g.stroke()
   g.rotate((j?.09:-.05)+.045*Math.sin(t*1.8))
   g.fillStyle='#af4526';g.fillRect(-18,-5,36,5)
   g.fillStyle='#ffb53c';g.fillRect(-13,-31,26,26)
   g.fillStyle='#fff0a2';g.fillRect(-11,-29,16,23)
   g.fillStyle='#874423';for(let v of [-13,5,12])g.fillRect(v,-31,1.5,27)
   g.restore()
  }
  if(!reduce)raf=requestAnimationFrame(paint)
 }
 paint(start)
}

