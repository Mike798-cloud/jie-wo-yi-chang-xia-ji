'use strict'
Object.assign(safeKeys,{plain19:'boolean',sky19:'boolean',saw19:'boolean',skip19:'boolean',brush19:'string',promise19:'number',seat19:'number',swatch19:'number',friend19:'boolean',clip19:'number',seen19:'number',held19:'boolean'})
function valid19(k,v){
 if(k==='brush19')return /^[0-9a-w]{200}$/.test(v)
 const limits={promise19:3,seat19:2,swatch19:3,clip19:3,seen19:63}
 return !Object.hasOwn(limits,k)||Number.isInteger(v)&&v>=0&&v<=limits[k]
}
// 每一小格记录擦印方向和积墨量。可重复印出同一张纸，不依赖设备的随机数。
function grain19(g,previous){
 if(!s.brush19)return
 g.save()
 const brush=s.brush19
 for(let i=0;i<200;i++){
  if(previous&&previous[i]===brush[i])continue
  const value=parseInt(brush[i],36),theta=(value%4)*Math.PI/4,force=value>>2
  let seed=1543+i*6451+value*39
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  g.save();g.translate((i%20+.5)*54,(Math.floor(i/20)+.5)*54);g.rotate(theta)
  if(force){
   let m=g.createRadialGradient(0,0,1,0,0,45)
   m.addColorStop(0,'rgba(26,17,24,'+force*.022+')');m.addColorStop(1,'rgba(26,17,24,0)')
   g.fillStyle=m;g.fillRect(-45,-45,90,90)
  }
  g.fillStyle='#fff2c3'
  for(let j=0;j<64;j++){
   g.globalAlpha=(.22+rand()*.37)*(1-force*.112)
   g.fillRect(rand()*55-32,rand()*57-28,1+rand()*rand()*13,.3+rand()*.9)
  }
  g.restore()
 }
 g.restore()
}
function brush19(x,y,a,p){
 const i=Math.max(0,Math.min(19,x/54|0))+20*Math.max(0,Math.min(9,y/54|0))
 let d=s.brush19||'0'.repeat(200),v=parseInt(d[i],36)>>2
 const n=Math.min(7,v+(p>.67?3:p>.33?2:1))*4+((Math.round(4*a/Math.PI)+8)%4)
 s.brush19=d.slice(0,i)+n.toString(36)+d.slice(i+1)
}
const tokens19=['','一条红鱼','一只燕子','一轮月亮']
function pair19(folded=false){
 let names=['先数到三','躲到屋檐下','把书包顶在头上']
 if(!s.promise19)return '<div class="interval19"><b>铃　／　借你一小会儿</b><p>楼下卖刨冰的叔叔也在看天，刚刚把桌子搬出去了，又搬进来了。我们俩要是走到桥中间，突然下雨了怎么办？</p><p>不许说带伞。你上回画的那把，纸做的。</p>'+names.map((n,i)=>B('#o'+(i+1),n)).join('')+'</div>'
 return '<div class="interval19"><b>我　／　'+names[s.promise19-1]+'</b><p>'+[
 '「好。你数，我跑。……骗你的，数到二就牵住你。跑不过我也不准松手。」',
 '「那我知道一家，屋檐特别宽。底下有个卖关东煮的阿姨，连夏天都开着。我不要萝卜，给你吃。」',
 '「上次数学卷子就是这么湿的。老师把它贴在玻璃上晾，全年级都看见我最后两道没写。」'
 ][s.promise19-1]+'</p><p class="erase19">她把话擦了半行，又写了一遍。</p><p>'+(s.early?'「外婆看见下雨就惦记我。你先别跟她说我打算出去。」':'「你忙你的。我就是想跟你说句话。」')+'</p>'+(folded?'':B('#shut','把她的纸条夹进手帐'))+'</div>'
}
function noteBook19(){
 return s.friend19&&s.promise19?'<details class="slip19"><summary>夹在书页里的纸条　／　铃</summary>'+pair19(true)+'</details>':''
}
function available19(){return s.team&&finished()>=2&&!s.register&&!s.friend19&&!s.night}
function visit19(p){
 if(p==='proof'&&s.register&&!s.ink)return '<aside class="leaf19">纸背透出三个小字。<br>「要是能」　'+B('verify','黄本封底')+'</aside>'
 if(p==='guest'&&s.register&&!s.ink)return '<aside class="leaf19">打印这页的时候，纸边粘了一朵牵牛花。　'+B('verify','封底夹页')+'</aside>'

 if(p==='register'&&s.register&&!s.night)return '<p class="leaf19">岩田　「她要你把墨渍留着。说是这回总算有个人跟她一样，虎口那儿蓝了。」</p>'
 if(p==='letter8'&&s.early)return '<p class="leaf19">铅笔写在信封侧面　「我怕外婆还在那儿等，每到下雨就先往窗台看。」</p>'
 if(p==='club'&&s.friend19&&!s.tied20&&!s.night)return '<p class="leaf19">Ｋ　客人那一格谁改的？　<br>铃　总得有个借口让人家再来吧。<br>修　你把我名字挤到下一排了。</p>'
 if(p==='work'&&s.sleeve18&&!s.night)return '<p class="leaf19">三浦　「澄江婆婆来找伞了。我说有人在帮她孙女画画，她笑了一下，叫我别催。」</p>'
 return ''
}
function little19(){
 return '<div class="pattern19"><span>花火部　／　余白のらくがき</span><p>铃　「他们说小孩子画的也能放。早知道我就把名字签小点儿。还空着一小块，留给你。」</p>'+
 (s.swatch19?'<b>'+tokens19[s.swatch19]+'　　'+esc(nickname15())+'</b>　'+B('#shape0','重画'):['红鱼','燕子','月亮'].map((n,i)=>B('#shape'+(i+1),n)).join(''))+'</div>'
}
const morning19=[
 ['cake',0,'三日月洋果子店','小雪　／　切坏的那一头','妈说试印的纸不能直接碰吃的。我套了两层。你慢点拆，左边那只眉毛还没干。','把包装纸摊开','展开以后，纸缝刚好从两个名字中间穿过去。这回没撕破。'],
 ['photo',1,'森川写真室','Ｋ　／　水槽边还晾着一张','端端正正的那张我爸拿走了。这张不给客人看。','翻看废片','相纸背面，铅笔沿着边缘绕了一圈。「这边站个人刚好。下回我按定时。」'],
 ['fish',2,'田中屋','修平　／　招牌挂好了','我爸五点就开始敲钉子。隔壁来骂他，他站梯子上说，正好你帮我看看歪没歪。','看一眼背面','背后有一条浅浅的凿痕。底下刻着一个鱼尾巴，尾巴尖儿上又添了一枚小小的月牙。'],
 ['sky',3,'葵的天空日记','葵　／　今早的第一班车','我到站上看了看。换过一茬木头，油漆倒是还跟我记得的一样。','展开纸飞机','纸上有一行铅笔字，沿着机翼折进去了一半。「到了打个电话。别管几点。」'],
 ['club',-1,'放学以后','修　／　值日表改过了','星期六那一格一直空着。我给它填上了。','翻到星期六','星期六　／　管相机的人。'],
 ['bbs',-1,'町内交流板','打扫组　／　清晨五点半','昨晚是谁把两盏灯拴一块儿的？一捞就捞上来两只。','下面还有两条回复','扫地的　你自己打的结。\n打扫组　我忘了。']
]
function today19(k){
 const i=morning19.findIndex(row=>row[0]===k)
 if(i<0)return ''
 let [,id,,title,text,cta,inside]=morning19[i]
 if(k==='fish'&&s.crack18===1)inside='那道裂缝还在。老爷子说，印好的那张已经贴到挂历的老位置了。'
 if(k==='sky'&&s.fare16===2)inside='机尾上抄着小卖部的电话。葵在后头添了一句，「这号码现在归一家理发店了。阿姨还是原来那个阿姨。」'
 if(k==='bbs'&&(s.swatch19||s.fan18||s.saw19)){
  const kind=s.swatch19||s.fan18||1
  title='花火部　／　征画帖的回信';text='给昨晚在堤上睡着的小朋友。你那条小金鱼放出来的时候，森川叔叔替你拍到了。'
  cta='附件　河堤南岸.jpg　／　回复 1';inside=['','我没睡。两条小的，一条大的。大的那条眼睛都飞出去了。','我没睡。是燕子，尾巴分成两股的，妈妈非说是蝴蝶。','我没睡。我看见那个月亮了。真的那个月亮没掉下来。'][kind]
 }
 if(k==='club')inside='星期六　／　'+nickname15()+'。差事　拍照、吃蛋糕。'
 if(k==='photo'&&s.shy17)inside='美雪　「刚才他说剩下那个三，谁也不许先数。等你来了再说。」'
 const open=!!(s.seen19&1<<i)
 const attach=k==='bbs'&&(s.swatch19||s.fan18||s.saw19)
 const box=attach?'<figure class="snap19"><div>'+pic('hush','花火大会，孩子们画的'+tokens19[s.swatch19||s.fan18||1])+'<canvas width="960" height="540" id="still19" aria-hidden="true"></canvas></div><figcaption>8.19　森川写真室　／　花火原画　'+esc(s.swatch19||s.fan18?nickname15()+'、':'')+'藤原铃　ほか</figcaption></figure>':k==='photo'?pic(s.kept?'group':'laugh','没放进纸套的另一张底片'):''
 return '<section class="return19 site'+i+'"><small>2006.08.20　／　'+esc(title)+'</small><div>'+(id>=0?pic('tomorrow'+id,title):'')+'<p>'+text+'</p></div><details data-memory="'+i+'" '+(open?'open':'')+'><summary>'+cta+'</summary>'+box+(k==='club'?morning20():'')+'<p>'+esc(inside).replaceAll('\n','<br>')+'</p></details></section>'
}
function town19(){
 return '<div class="thanks19">'+pic('dawn','小镇的早晨')+'<h2>第 48 届月见川夏祭　御礼</h2><p>昨晚帮忙拆灯的各位，辛苦了。最后一班车开走以后，还有几位留在桥上，替我们把那一长排电线缠好。没来得及问名字，先在这里道一声谢。</p><p>活动室今天开到下午三点。剩下的凳子，请让孩子们搬。</p>'+B('bbs','清扫组的留言')+'　'+B('after','问询处　／　相机包')+'</div>'
}
function openBook19(){
 const tags=morning19.map(([k,,n],i)=>B(k,(s.seen19&1<<i?'· ':'')+n)).join(' ')
 return '<p class="morningLinks19">'+tags+'</p>'
}
function skyWords19(n){
 if(n===4&&ready21())return '她攥住你的手，一字一字地敲。「'+Array.from(words21[s.meaning21]).join('　')+'。」'
 const kind=s.swatch19||s.fan18||1
 if(!s.swatch19&&!s.fan18){
  if(n===2)return '「等会儿看靠桥那边。我那张画，修平偷偷帮我交上去了。」'
  if(n===3)return '「看见没？最大的那条。尾巴给我画歪了。」'
 }
 return ['「听。那边连卖冰的大叔都不刨了。」','「一、二……第三朵开得好大！」','「等会儿看靠桥那边。你那张我也塞进信箱了。」',kind===2?'「你画的燕子！我就说它飞得过桥吧。」':kind===3?'「月亮底下有鱼！这回我俩的画都挤进去啦。」':'「那条尾巴画歪的归我。旁边那条，归你。」','她站起来，团扇从膝盖上滑下去。谁也没弯腰去捡。','刨冰机又响了。小铃拍了拍身边的石阶。'][n]
}
function playbill19(){
 const names=['白菊','子供花火','金瀑']
 const stamps=names.map((name,i)=>{
  let rays=''
  for(let j=0;j<18;j++){
   const turn=j*20
   rays+='<path transform="rotate('+turn+' 30 30)" d="M30 '+(j%2?21:25)+'Q'+(i===1?27:30)+' 18 30 '+(j%2?9:6)+'" stroke-dasharray="'+(i===0?'2 2':i===1?'1 3':'8 2')+'"/>'
  }
  return '<button data-do="#cue'+(i+1)+'"><svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round">'+rays+'<circle cx="30" cy="30" r="28" stroke-width=".65"/></svg>'+name+'</button>'
 }).join('')
 return '<section class="playbill19"><small>月見川納涼花火大会　　八月十九日</small><div>'+stamps+'</div><p>花火原画　　町内の子供たち・鈴'+(s.swatch19||s.fan18?'・'+esc(nickname15()):'')+'</p></section>'
}
function sky19(){
 return '<div class="stage show19">'+pic('hush','最后一届夏祭，远处的红桥')+'<canvas class="stars19" width="960" height="540" aria-hidden="true"></canvas></div><div class="talk skyTalk19"><p aria-live="polite" id="voice19">'+skyWords19(calm13()?[3,1,3,4][s.clip19||0]:0)+'</p>'+B('!next','挨着她坐下')+B('night','逛回街上')+'</div>'+playbill19()
}
function quiet19(){
 let q=s.seat19,n=s.promise19
 let l=s.early?'「你说外婆还留着我的主页。她连鼠标都得两只手扶着。有人教她吗？」':s.reply===1?'「我想起那个下雨天了。外婆替我把浴衣叠好，搁在最上头。她说，明年拿起来方便。」':'「走到桥头，真的只要这么一小会儿。早知道我就说走到车站，再从车站走回来。」'
 let say=q===1?(s.early?'「那你早点去。她早上会做蛋卷，靠锅边那一小截最香。」':s.reply===1?'「嗯。她把腰带卷起来的时候，还把我的发夹也卷进去了。」':'「那先走到车站。你要是走得慢，我也走得慢一点。」'):n===1?'她把手伸过来。「数到二的时候就牵住你。这回我没跑。」':n===2?'「那家关东煮的灯还亮着。萝卜可说好是你的。」':n===3?'她拿扇子在你头顶比了比。「够不够大？数学卷子记得往里塞一点。」':'坐了半天，她挪过来一点，肩膀碰了碰你。'
 return '<div class="stage quiet19">'+pic('last3','花火散去的月见川')+'<div class="person19">'+pic('quiet'+(q?(calm13()?3:2):0),'小铃握着扇子')+'</div></div><div class="talk soft19"><p>'+ (q?say:l)+'</p>'+(q?B('#back','把扇子推回她手里'):B('#seat1',s.early?'明天我去教她。':s.reply===1?'她叠得很仔细吧。':'再走一段？')+B('#seat2','陪她再坐一会儿'))+'</div>'
}
function route19(a){
 if(a==='plain'){s.plain19=!s.plain19;save();render(true);return settings()}
 if(a.startsWith('o')){s.promise19=+a.at(-1);s.sent??=[];s.sent.push(['数到三，我们一起跑。','躲到屋檐下。','拿书包挡雨。'][s.promise19-1])}
 if(a==='shut'){s.friend19=true;effect17('^tile')}
 if(a.startsWith('shape')){s.swatch19=+a.at(-1);effect17('^tile')}
 if(a.startsWith('cue')){s.clip19=+a.at(-1);s.skip19=false}
 if(a.startsWith('seat'))s.seat19=+a.at(-1)
 if(a==='back'){s.held19=true;s.line++;s.more13=0}
 render(true)
 if(a.startsWith('cue'))app.querySelector('[data-do="#'+a+'"]')?.focus({preventScroll:true})
}
function mount19(){
 const still=$('still19')
 if(still)fireflies19(still,true)(12.74,true)

 if(page==='bridge'||page==='steps'&&s.rest!==2||app.querySelector('.show19,.quiet19')){
  const holder=app.querySelector('.stage')
  if(holder)sea19(holder)
 }
 if(page==='register'||page==='letter9'||page==='camera2')prepare19()
 if(page==='camera2'&&!navigator.connection?.saveData)pool15.fetch('hush').catch(()=>{})
 const actor=app.querySelector('.person19 img')
 if(actor){
  const f=actor.closest('.scenery')
  if(f)f.scrollLeft=(f.scrollWidth-f.clientWidth)*.5
  portrait20(actor)
 }
 app.querySelectorAll('[data-memory]').forEach(el=>el.ontoggle=()=>{if(el.open&&el.isConnected){s.seen19=(s.seen19||0)|1<<Number(el.dataset.memory);save()}})
}
