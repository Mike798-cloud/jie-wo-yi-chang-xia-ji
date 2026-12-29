'use strict'
// 作者页与故事存档分开。两层原生对话框让返回时仍停在来处。
const postscript27=(()=>{
 const seen='tsukimi.support27.seen',ack='tsukimi.support27.ack'
 const memory=new Set()
 function has(k){
  if(memory.has(k))return true
  for(const place of ['localStorage','sessionStorage']){
   try{if(window[place].getItem(k)==='1')return true}catch{}
  }
  return false
 }
 function remember(k){
  memory.add(k)
  for(const place of ['localStorage','sessionStorage']){
   try{window[place].setItem(k,'1')}catch{}
  }
 }
 function sheet(id){
  const el=document.createElement('dialog')
  el.id=id;el.className='summer27'
  el.setAttribute('aria-labelledby',id+'Title')
  document.body.append(el)
  el.addEventListener('click',e=>{
   const a=e.target.closest('button')?.dataset.note
   if(a==='close')el.close()
   if(a==='gift')gift()
   if(a==='ack'){remember(ack);thanks()}
   if(a==='photo')act('!export')
  })
  return el
 }
 const letter=sheet('letter27'),slip=sheet('slip27')
 const btn=(id,label,kind='')=>'<button type="button" data-note="'+id+'" class="'+kind+'">'+label+'</button>'
 const back=()=>letter.open?'回到后记':pop.querySelector('#restore')&&pop.open?'回到存档':pop.open?'回到开场':'继续游戏'
 function display(el,tag,title,content){
  el.innerHTML='<div class="rim27"><button type="button" class="close27" data-note="close" aria-label="合上">×</button></div>'+
   '<header class="head27"><small>abc studio　·　'+tag+'</small><h2 tabindex="-1" autofocus id="'+el.id+'Title">'+title+'</h2></header>'+content
  if(!el.open)el.showModal()
  el.querySelector('h2').focus({preventScroll:true})
  el.scrollTop=0
 }
 const qr=(name,alt,label)=>'<a class="code27" href="art/'+name+'.png" target="_blank" rel="noopener noreferrer" aria-label="'+alt+'，打开原图"><img src="art/'+name+'.png" alt="'+alt+'"><span>'+label+'</span></a>'
 function gift(){
  cancel()
  if(slip.open)return
  const supported=has(ack)
  display(slip,'自愿打赏',supported?'谢谢你的苹果糖':'请我吃根苹果糖',
   '<div class="gift27">'+qr('support-qr','支付宝收款码，金额一元','支付宝 · 点开原图')+
   '<div class="copy27"><p>隔着屏幕看了这么久，我最想尝一口的，还是摊上刚蘸好糖的苹果。</p>'+
   '<p>尤其是底下多出来的那一小片糖壳，应该一咬就碎了。</p>'+
   (supported?'<p>上回那根还记着呢，谢谢你呀。</p>':'<p>要是你也喜欢月见川，可以花 <strong>1 元</strong>请我吃根苹果糖。</p>')+
   '<small>不打赏也能玩到全部内容。游戏不读取支付信息，'+(supported?'你的心意已记在本机。':'这里仅自动出现一次。')+'</small></div></div>'+
   '<footer class="feet27">'+btn('close',back(),'main27')+(supported?'':btn('ack','我已支持'))+'</footer>')
  remember(seen)
 }
 function thanks(){
  display(slip,'回礼','谢谢你的苹果糖',
   '<div class="thanks27">'+mark23(10)+'<p>那我就挑最大的一根啦。<br>谢谢你，祝你今晚玩得开心。</p></div>'+
   '<footer class="feet27">'+btn('close',back(),'main27')+'</footer>')
 }
 function ending(){
  if(!s.end||!s.open17||letter.open||slip.open)return
  const shot=s.kept?'你留下了大家笑成一团的那张。要是洗出来，美雪大概会伸手来抢，嘴上说着「这张不算」，回家却偷偷把它夹进相册。':'你留下了五个人站好的那张。我总觉得，按完快门还得赶紧再拍一张。刚才还绷着脸的人，这时候多半都笑了。'
  const sign=s.keep16===2&&s.guest15?'小铃在明信片上写下了「'+esc(s.guest15)+'」。':'小铃给你留了第六只纸套。'
  display(letter,'作者后记','写给按快门的你',
   '<article class="prose27"><p>'+shot+'</p>'+
   '<p>做这部游戏的时候，我最舍不得关掉的是他们五个合办的主页。明明知道下一条留言写了什么，还是会想再刷一下，看看今天轮到谁来改站名。</p>'+
   '<p>'+sign+'我也想借这里一点空白，跟你说声谢谢。你陪他们逛了这么久，相片里却没露个脸。</p>'+
   '<p>下回相机架好了，你也跑过去吧。十秒钟，来得及。</p>'+
   '<div class="sign27">《借我一场夏祭》　<b>abc studio</b>'+mark26(3)+'</div></article>'+
   '<aside class="author27">'+qr('author-search-qr','abc studio 小红书主页码','点开原图')+
   '<div><h3>散场以后</h3><p>要是愿意，来小红书给我看看你拍的那张合照吧。下一部游戏做好了，我也会在那里告诉大家。</p>'+
   '<a href="https://www.xiaohongshu.com/search_result?keyword=9415441338&amp;type=51" target="_blank" rel="noopener noreferrer">小红书号　<b>9415441338</b> ↗</a></div></aside>'+
   '<footer class="feet27">'+btn('close',pop.open?'回到存档':'回到清晨','main27')+(s.shot?btn('photo','保存合照'):'')+btn('gift',mark23(10)+'自愿支持 1 元')+'</footer>')
 }
 const entry=()=>B('!gift27',mark23(10)+'支持作者','link27')
 const tail=()=>B('!letter27',mark26(3)+'读作者后记','more27')
 function settings(){
  const row=pop.querySelector('.restart23')
  if(!row)return
  row.insertAdjacentHTML('afterbegin','<span class="extras27">'+entry()+(s.end&&s.open17?tail():'')+'</span>')
 }
 // 仅在有效游玩满 65 秒后、从其他页面回到日常站点时安排一次。
 // 滚动、继续点击、切入后台都取消本次机会，不在原地等待读者停手。
 let remaining=65000,stamp=performance.now(),last=stamp,prior='',timer=0
 const hubs=new Set(['town','mail','diary','cake','fish','photo','sky','bbs','club','cases'])
 function cancel(){clearTimeout(timer);timer=0}
 function clock(){
  const now=performance.now()
  if(!document.hidden&&!s.end&&!s.night&&!pop.open&&!letter.open&&!slip.open&&now-last<75000)
   remaining=Math.max(0,remaining-Math.min(1500,now-stamp))
  stamp=now
 }
 function touch(){last=performance.now();cancel()}
 function eligible(){
  return !has(seen)&&!has(ack)&&s.desk&&s.first&&(s.foundgirl||s.apple||s.team)&&!s.register&&!s.ink&&!s.night&&!s.end&&
   !document.hidden&&!pop.open&&!letter.open&&!slip.open&&hubs.has(page)
 }
 if(!has(seen)&&!has(ack)){
  const tick=setInterval(()=>{clock();if(!remaining||has(seen)||has(ack))clearInterval(tick)},1000)
  for(const name of ['pointerdown','keydown','wheel','touchstart','input','focusin','selectstart'])
   document.addEventListener(name,touch,{capture:true,passive:true})
  document.addEventListener('visibilitychange',()=>{stamp=performance.now();touch()})
  window.addEventListener('blur',cancel)
  window.addEventListener('pagehide',cancel)
 }
 function mount(){
  cancel()
  if(slip.open)slip.close()
  if(letter.open)letter.close()
  const changed=prior&&prior!==page
  prior=page
  if(!changed||remaining||!eligible())return
  const top=scrollY,arrival=performance.now()
  timer=setTimeout(()=>{
   if(!eligible()||!document.hasFocus()||performance.now()-arrival>4500||Math.abs(scrollY-top)>3||
    document.activeElement?.matches('input,textarea,select,[contenteditable=true]')||
    window.getSelection()?.toString().trim()||app.querySelector('details[open]'))return
   gift()
  },2300)
 }
 return {entry,tail,settings,gift,ending,mount}
})()
