'use strict'
// 窗上的图案从河岸看过去。手帐、放烟花和照片纸用同一份敲窗记录。
const marks21=['鱼','燕','月'],words21=['','我在呢','等一等','明天见']
const panes21=[
 'M8 29L23 39Q42 18 67 37Q72 41 64 45Q42 60 23 43L9 53L13 41Z M53 34Q48 41 53 47M59 38h1M31 36Q36 39 35 45M40 34Q46 38 44 44',
 'M7 20Q23 24 37 34Q48 17 70 14Q53 28 48 37L59 40L48 44Q42 48 42 63L36 52L22 61L31 44Q18 41 7 20Z M41 36h1',
 'M49 13A27 27 0 1 0 66 48A24 24 0 0 1 49 13Z M54 23L55 29L61 30L55 32L54 38L52 32L46 30L52 29Z'
]
const limits21={meaning21:3,start21:8,hand21:4,r30:1,surprise21:3,errand21:3}
Object.assign(safeKeys,{forward21:'boolean',preorder21:'boolean',code21:'string',answer21:'string',echo21:'boolean',return21:'boolean',room21:'boolean',heard21:'boolean',sent21:'boolean'})
for(const k in limits21)safeKeys[k]='number'
function valid21(k,v){
 if(Object.hasOwn(limits21,k))return Number.isInteger(v)&&v>=0&&v<=limits21[k]
 return !['code21','answer21'].includes(k)||typeof v==='string'&&/^[0-2]{0,3}$/.test(v)
}
function ready21(){return s.code21?.length===3&&!!s.meaning21}
function trace21(seq){return Array.from(seq||'',n=>marks21[n]).join('　')}
function stamp21(n){
 return '<svg aria-hidden="true" viewBox="0 0 80 80"><path d="'+panes21[n]+'" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
function track21(){
 if(!ready21()||s.sent21||s.end)return
 if(finished()+restored()>s.start21||s.block15||s.register||s.ink||s.night){
  s.sent21=true
 }
}
function sheet21(m){
 if(s.sent21&&ready21()){
  const label=words21[s.meaning21]
  const message=[
   '',
   '值班的大叔来换灯管，问我在跟谁说话。我说外头一直有个人呢。他把窗推开，朝下看了好半天才回过头来：「丫头，这儿可是三楼啊。」',
   '上回我系鞋带，大家站成一排等我。我一着急把鞋带系到别人鞋上去了。\n以后你敲这三下，我就假装也要系鞋带。',
   '刚写完「明天见」，忽然想起来你又不跟我们一个班，万一明天碰不上呢？\n我把那三个记号刻在橡皮上了，明天谁借橡皮，谁就得替我传话。'
  ][s.meaning21]
  m.push([30,'小铃','Re：'+label+'　／　窗上那三下',message+'\n'+(s.fan18===2?'你那只燕子停在窗框上，尾巴岔开，正好替我夹纸。':s.fan18===1?'你画的鱼又胖了一圈。我拿手指头喂的。':'我把玻璃擦了三块。剩下的雾，留着写字。')])
 }
}
function panesHtml21(playing=false){
 return '<div class="glass21'+(s.night?' evening21':'')+'">'+marks21.map((label,n)=>{
  const mark=stamp21(n)+'<span>'+label+'</span>'
  return playing?'<button data-do="g:tap'+n+'" aria-label="轻敲画着'+label+'的玻璃">'+mark+'</button>':'<i>'+mark+'</i>'
 }).join('')+'</div>'
}
function note21(){
 if(!ready21())return ''
 return '<div class="token21"><span>'+Array.from(s.code21,stamp21).join('')+'</span>「'+words21[s.meaning21]+'」</div>'
}
function scribble21(){
 if(!ready21())return ''
 return '<div class="memo21"><small>抄在手腕内侧　／　'+esc(nickname15())+' 和 铃</small>'+note21()+B('g:hear','敲给自己听')+(s.sent21?B('letter30','信封里的橡皮印'):'')+'</div>'
}
function pane21(){
 const reply=ready21()&&s.sent21,seq=(reply?s.answer21:s.code21)||''
 const done=ready21()&&(!reply||s.echo21||s.night)
 let prompt=done?(s.echo21?'铃　「对，是你。你看，我也会了。」':s.night?'玻璃早就干了，窗框上还夹着那截橡皮。':'铃　「你先去忙。我拿指甲在桌子底下练一练。」'):
  reply?'铃　「刚才是不是你？隔壁床那小孩也会敲。他敲两下就自己笑起来了。」':
  '铃　「照片上看不出你长什么样。咱俩定个暗号吧？你挑三下，爱敲哪块玻璃都行。下回我就知道是谁来了。」'
 const copies=seq.length===3&&!done&&!reply
 let body=done?note21()+B('g:hear','再听听'):'<div class="score21" role="status">'+[0,1,2].map(i=>'<b>'+(marks21[seq[i]]||'　')+'</b>').join('')+B('g:erase','擦掉重敲')+'</div>'
 if(copies)body+='<p>铃　「我跟着敲了一遍。咦，这三下说的是什么呀？」</p><div class="say21">'+words21.slice(1).map((x,i)=>B('g:name'+(i+1),'「'+x+'」')).join('')+'</div>'
 if(reply&&!done)body+='<div class="ask21">'+(s.surprise21?['','铃摇了摇头，举起手里那半块橡皮。','有人抢在她前头敲了两下。铃咬着嘴唇，笑得肩膀直抖。','小孩被领回床上去了。玻璃上冒出一小块白雾。'][s.surprise21]:'')+B('g:hear','橡皮背上的刻痕')+'<span aria-live="polite"></span></div>'
 if(s.echo21&&reply)body+='<p>'+['','铃　「刚才那个大叔又来了。这回他说，那你替我跟楼下的朋友问声好。」','铃　「我没走。左脚都系了四次了。」','铃　「你说的啊。明天见。」'][s.meaning21]+'</p>'
 return '<section class="sill21"><div class="head21">窓ぎわ　／　'+(reply?'橡皮章':'团扇上没画完的那扇窗')+'</div><p>'+prompt+'</p>'+panesHtml21(!done&&!copies)+body+'</section>'
}
function invitation21(){
 if(!s.team||!finished()||s.night||s.register)return ''
 if(!ready21()){
  if(!s.room21&&page!=='letter29')return '<div class="rap21">'+fish15()+B('g:open',s.sleeve18===2?'玻璃上，两块砖旁边多了个指印。':'窗玻璃从另一边响了一下。')+'</div>'
  return pane21()
 }
 if(!s.sent21)return '<div class="rap21">'+note21()+B('g:hear','在桌上敲一遍')+'</div>'
 if(!s.echo21)return '<div class="rap21">'+fish15()+B('letter30','铃　／　Re：'+words21[s.meaning21]+'　窗上那三下')+'</div>'
 return ''
}
function tapSound21(n,distant=false){
 const c=context17()
 if(!c)return
 const bus=bed17?.bus||c.destination
 soundGrain17(c,bus,410+n*95,6,distant?.054:.094,0,.082,'bandpass',285)
 soundGrain17(c,bus,1820+n*445,41,distant?.029:.049,.003,.185)
}
let playback21=0
function ping21(root,n,distant=false){
 if(!root)return
 const t=root?.querySelector('.glass21')?.children[n]
 if(t){
  t.classList.remove('hit21')
  void t.offsetWidth
  t.classList.add('hit21')
 }
 tapSound21(n,distant)
}
function play21(root,seq,far=true){
 if(!root||!seq)return
 root.querySelectorAll('.knocked21').forEach(x=>x.classList.remove('knocked21'))
 const id=++playback21,slots=root.querySelector('.ask21 span')
 if(slots)slots.textContent=trace21(seq)
 const dialog=root.closest('dialog'),mark=root.firstElementChild
 Array.from(seq).forEach((n,i)=>setTimeout(()=>{
  if(id!==playback21||!root.isConnected||root.firstElementChild!==mark||document.hidden||(dialog?!dialog.open:pop.open))return
  const glyph=root.querySelectorAll('.token21 svg')[i]
  if(glyph){
   root.querySelectorAll('.knocked21').forEach(x=>x.classList.remove('knocked21'))
   glyph.classList.add('knocked21')
   setTimeout(()=>{glyph.classList.remove('knocked21')},360)
  }
  ping21(root,+n,far)
 },i*390+80))
}
function refresh21(focus){
 const old=app.querySelector('.sill21,.rap21')
 if(!old)return render(true)
 old.outerHTML=pane21()
 const el=app.querySelector('.sill21')
 if(!el)return
 const target=el.querySelector('[data-do="g:'+focus+'"]')||el.querySelector('button')
 target?.focus({preventScroll:true})
 const box=el.getBoundingClientRect()
 if(box.top<44||box.bottom>innerHeight)el.scrollIntoView({block:box.height>innerHeight-50?'start':'center'})
 return el
}

// 收件人只托住纸的一端。画稿已有笔迹，原样保留。
const tasks21=[
 ['她从另一头托起半本电话簿。','把封底交给她','铃　那头我拿稳了。你粘，别把我的袖子粘进去。'],
 ['她在冲印袋里摸到一张小车票。','让她认第一张底片','铃　车顶比桥栏杆还高呢。我把那张塞进一号袋，另两张你拿着。'],
 ['她在站台栏杆上认出了自己的书包。','把进站那头留给她','铃　慢车，我扒着窗跟葵说了好久。到东浦以后，你替我看着表呀。'],
 ['她把玻璃珠拢进空铅笔盒，伸出手。','把罐子往那边推一点','铃　修平给人退了三十。我数了两遍，少了那一枚十円，原来在瓶盖里。']
]
function available21(i){
 const k=archiveKeys[i]
 return i>=0&&i<4&&s.echo21&&!s.hand21&&!s.night&&!s.register&&s[friends[i]]&&!s[k]&&!s['d'+k]&&
  !(i===0&&(s.joined18||s.offset18!=null&&s.offset18!==5))&&!(i===3&&s.coins16!=null)
}
function hand21(i){
 if(s.hand21===i+1)return s[archiveKeys[i]]?'':'<p class="aside21">'+tasks21[i][2]+'</p>'
 if(!available21(i)||help20(i))return ''
 return '<div class="hand21">'+fish15()+'　'+tasks21[i][0]+B('g:hold',tasks21[i][1])+'</div>'
}
function reply21(){
 let unfinished=tasks21.map((_,i)=>available21(i)&&!help20(i)?B(archiveKeys[i],['两半包装纸','森川家的冲印袋','葵的托运单','海苔罐里的钱'][i]):'').join(' ')
 return s.echo21&&unfinished?'<div class="hand21">铃　「手空出来了。借你一只，哪样东西最难拿？」<div>'+unfinished+'</div></div>':''
}
function handAction21(){
 const i=archiveKeys.indexOf(page)
 if(!available21(i)||help20(i))return
 s.hand21=i+1
 if(i===0)s.offset18=3
 if(i===1)s.dnegative='2'
 if(i===2){s.dtimetable='1';s.minute16=0}
 if(i===3){s.dwood='1';s.ledger16='470'}
 save();render(true)
 app.querySelector('.aside21')?.scrollIntoView({block:'center'})
}
function action21(a){
 const n=+a.at(-1)
 if(a==='hold')return handAction21()
 if(a==='hear'){
  const box=pop.open?pop:app.querySelector('.sill21,.rap21,.eraser21')
  if(ready21())play21(box,s.code21)
  return
 }
 if(a==='open'){s.room21=true;save();return refresh21('tap0')}
 if(a==='knock')return nightKnock21()
 if(a==='back'){s.return21=true;save();return nightKnock21()}
 if(a.startsWith('parcel')&&page==='topic0'&&!s.errand21&&bellTime21()<3){s.errand21=n;save();render(true);app.querySelector('.cart21')?.scrollIntoView({block:'center'});return}

 if(!/^(?:erase|name[123]|tap[012])$/.test(a))return
 const retry=ready21()&&s.sent21
 if((ready21()&&!retry)||s.echo21||s.night)return
 const key=retry?'answer21':'code21'
 s.room21=true;playback21++
 if(a==='erase'){s[key]='';s.surprise21=0;save();return refresh21('tap0')}
 if(a.startsWith('name')&&!retry&&s.code21?.length===3){
  s.meaning21=n;s.start21=finished()+restored()
  s.sent??=[];s.sent.push('敲给铃听　「'+words21[n]+'」　'+trace21(s.code21))
  save();const el=refresh21('hear');play21(el,s.code21);return
 }
 if(!/^tap[012]$/.test(a))return
 let seq=(s[key]||'')+n
 if(seq.length>3)return
 if(retry&&seq.length===3){
  if(seq===s.code21){s.echo21=true;s.surprise21=0}
  else{s.surprise21=Math.min(3,(s.surprise21||0)+1);seq=''}
 }
 s[key]=seq;save()
 const el=refresh21(a)
 ping21(el,n)
 if(s.echo21&&el){el.insertAdjacentHTML('afterend',reply21());play21(el,s.code21)}
}
function palm21(){
 return ['','「别回头呀。我就在你背后。刚才那三下，隔着衣服也听得出来吧？」','「你看，我真停下来了。」她还装模作样地弯下腰。木屐上哪来的鞋带。','「明……」她又敲了两下，剩下两个字落在你手心里。'][s.meaning21]
}
function nightKnock21(){
 if(!ready21()||!s.night)return
 s.heard21=true;save()
 modal('桥北　／　衣袖里','<div class="sill21">'+panesHtml21()+'<p>'+(s.return21?palm21():'有人隔着浴衣，在你手腕上敲了三下。人一挤，那只手差点又松开了。')+'</p>'+note21()+(s.return21?B('!close','握住她的手'):B('g:back','在她手心敲回去'))+'</div>')
 play21(pop,s.code21,!s.return21)
}
function late21(){
 if(!ready21()||!s.night||s.end)return ''
 return '<div class="late21">'+B('g:knock',s.return21?'袖口里的暗号':s.heard21?'那只手还在旁边':'袖子底下，轻轻的三下')+'</div>'
}
function morningNote21(){
 if(!ready21()||!s.end)return ''
 return '<div class="eraser21"><small>八月二十日　／　相机包的小口袋</small>'+note21()+'<p>'+['','有半块橡皮，背面刻着三个花样。三浦说，早上有个看门的大叔来问他，楼下那位朋友到了没有。','一根鞋带，打了两个松松的蝴蝶结。底下压着一句话。<br>「走慢一点呀。我解起来可费事了。」','有一张小得不能再小的纸，撕自昨天那页日历。<br>「今天见。」'][s.meaning21]+'</p>'+B('g:hear','在桌上敲一遍')+'</div>'
}
function print21(g){
 if(!ready21())return
 g.save()
 g.translate(539,1581)
 g.lineWidth=4;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#9c4c39'
 for(let n of s.code21){
  g.save();g.scale(.74,.74);g.rotate(-.07);g.translate(-40,-40);g.stroke(new Path2D(panes21[n]));g.restore();g.translate(69,0)
 }
 g.restore()
}
// 橱窗上的三种小画，按敲过的次序升空。
function fire21(j,fallback){
 return ready21()&&j>=9&&j<=11?Number(s.code21[j-9])+1:fallback
}

// 以实际交件的顺序换班，回看旧资料不会使镇上倒退。
function bellTime21(){
 return s.end?5:s.night?4:s.ink||s.register||restored()>=3?3:finished()>=2||restored()?2:s.team||s.apple?1:0
}
const call21=[
 '站前的遮阳棚支好了。捡到一只小木屐，先搁在电扇下边。',
 '问询处借出去的四把剪刀，已经还回来五把。多出来那把是裁衣服的。',
 '月见桥两头已拦绳。布店借出的蓝长凳，挪到南岸给提灯队歇脚。',
 '提灯队从石阶出发了。走在最前面、举着纸箱汽车的小朋友，请开慢一点。',
 '最后一班夜车 21:50。月见川站检票口临时多开一扇，在花店边上。',
 '昨夜活动结束。捡到的扇子、鞋和坐垫，中午以前在活动室认领。'
]
function day21(p){
 if(p==='cases'||p==='cabinet')return invitation21()
 const h=bellTime21()
 if(p==='town'&&!s.end)return '<div class="wires21"><b>问询处</b><span>'+call21[h]+'</span></div>'
 if((p==='traffic'||p==='schedule')&&h>1&&!s.end)return '<div class="wire21">'+['','','巡查员　／　桥上已经拦绳，孩子们从南岸过。','八月十九日　／　提灯队已经出发，最后一排的大灯笼还在石阶下等风小一点。','月见川站　／　花店旁的检票口也开了。两班夜车的票都能用。'][h]+'</div>'
 if(p==='bbs'&&h>=2)return '<div class="boardname">'+B('topic0',h===2?'Re：轮子找到了，车出不来':'Re：提灯队里那辆纸箱车')+'　／　坡下洗衣店</div><div class="answer">'+cartLine21(h)+'</div>'
 if(h===5)return ''
 if(p==='cake')return '<div class="chalk21"><b>三日月</b><span>'+['泡芙出炉　／　每人限三只','泡芙　／　剩一盘。敲窗，我在后头。','泡芙售罄　／　纸箱已取走','炉火已关　／　美雪去南岸了','本日闭店　／　明早十一点开门'][h]+'</span></div>'
 if(p==='photo')return '<div class="film21">K. MORIKAWA　／　'+['在店　·　镜头送修','暗房使用中　开门前敲三下','底片晾在门后　当心头顶','外拍　·　桥北集合','桥北　／　'+(s.shot?'拍完，余一格':'还在等人')][h]+'</div>'
 if(p==='club')return '<div class="online21"><b>机房签到簿</b>　'+['修　小雪　Ｋ　｜　小葵（外站）','小雪　Ｋ　｜　修去搬桌子了','Ｋ　｜　修跑去找钉子。三浦老师借了电话。','三浦　｜　最后一个走的又没关显示器。','自动回复　｜　人去河边了，留言别写在屏幕上。'][h]+'</div>'
 if(p==='sky'&&h>=2)return '<p class="railnote21">八月十九日　／　'+(h===2?'隔着车窗数电线杆，数到四十七，睡着了。':h===3?'快到月见川了。两袋梨挤在我旁边，检票员问它俩买票了吗？':'到站。妈一路问梨磕着没。没人问问我。')+'</p>'
 if(p==='fish'&&h>=2)return '<div class="pond21">'+(h===2?'借出　空罐头盒两只　／　给洗衣店装车灯':'前门已落锁　／　池子的钥匙在老爷子那儿')+'</div>'
 return ''
}
function cartLine21(h){
 if(h<3&&s.errand21)return s.errand21===1?'去借螺丝刀了。司机坚持要坐在车里等。':'已经把门卸啦。爷爷说等我奶奶回来，他负责挨骂。'
 if(h<3)return '刚拿尺比过，车比门洞宽出一只车灯，哪位有办法？'
 if(h===5)return ['那辆纸箱车停在爷爷的自行车旁边。早上套了个塑料袋，说是车库。','昨晚小司机把灯卸了带回去，临睡又来借一次，怕床底下黑。','爷爷今天又把门卸了。说要接孩子出早班车。'][s.errand21||0]
 return ['借道后院出来了。小司机一看见红灯笼就停车，这条路得开到明天早上。','谢谢你！灯拧下来，车一出去再拧上，刚刚好。现在每过一道门他都要停车拆一遍。','门板靠在墙边了。爷爷拿炭笔写了个「车站」，五个孩子排着队等车。'][s.errand21||0]
}
function cart21(){
 let h=bellTime21()
 return '<div class="cart21"><b>坡下洗衣店　／　'+(h===5?'次日续帖':'追加')+'</b><p>多谢三日月送的空纸箱，田中家的罐子也给装上当车灯了。现在车做好了，开不出门，急得司机直按喇叭。</p>'+
 (h>=3?'<p>'+cartLine21(h)+'</p>':s.errand21?'<p>'+['','去借螺丝刀了。小司机不肯下来，我得连人带车一起抬。','我才跟爷爷提了一句，他就把门卸了。等奶奶回来我可怎么说啊？'][s.errand21]+'</p>':B('g:parcel1','车灯能拧下来吗？')+B('g:parcel2','爷爷拆过门吧？'))+
 '<div>'+B('cake','三日月的纸箱')+B('fish','田中家的车灯')+'</div></div>'
}
function mount21(){
 if(realm21!==page){opened21='';panelPos21=0;realm21=page}
 references21()
 if(page==='cases'||page==='cabinet')cases21()
 const host=app.querySelector('.sill21')
 if(host&&page==='letter30'&&!s.echo21&&!s.night){
  const rx=host.querySelector('.glass21')
  if(rx&&window.IntersectionObserver){
   const listener=new IntersectionObserver(([item])=>{
    if(item.isIntersecting&&item.intersectionRatio>.56&&host.isConnected){
     listener.disconnect()
     if(!s.answer21?.length)play21(host,s.code21)
    }
   },{threshold:[0,.58]})
   listener.observe(rx);teardown15.push(()=>listener.disconnect())
  }else play21(host,s.code21)
 }
 if(s.hand21&&!s.night&&archiveKeys[s.hand21-1]===page&&s.hand21===1&&s.offset18===3)seam18(3)
 if(s.return21&&page==='fire'&&s.hush17){
  const talk=app.querySelector('.hush17 .words13')
  if(talk)talk.insertAdjacentHTML('beforeend','<div class="faint21">指尖还记得那三下。'+note21()+'</div>')
 }
}

// 翻过的纸页才留复写联，正文取自原站，不在复写联上生成跳转。
let opened21='',panelPos21=0,realm21=''
function references21(){
 const k=page
 if(!Object.hasOwn(originals,k)||s[k]||s.night||k==='desk'||k==='find'&&!s.foundgirl||k==='promise'&&!s.sleeve18&&!s.dpromise||k==='order'&&s.labOpen15)return
 const anchor=app.querySelector('#quiz,.join18')||(k==='verify'?app.querySelector('.leaves14+.wood14'):null)
 if(!anchor)return
 const read=(s.visited15||'').split(',')
 const sheets=originals[k].filter(r=>read.includes(r)&&pages[r]&&r!=='map')
 if(!sheets.length)return
 const leaf=document.createElement('details')
 leaf.className='copies21'
 leaf.innerHTML='<summary>压在桌角的复写纸　／　'+sheets.length+' 张</summary><div class="choices21">'+sheets.map(r=>B('g:leaf'+r,pages[r][0].split(/ *[·／/｜]/)[0])).join('')+'</div><div class="copy21" tabindex="0"></div>'
 anchor.before(leaf)
 const area=leaf.lastElementChild
 const change=(r,keep=false)=>{
  opened21=r
  for(const btn of leaf.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.do==='g:leaf'+r))
  const [t,article]=pages[r]
  area.innerHTML='<b>'+esc(t)+'</b>'+article.replace(/\[\w+ ([^\]]+)\]/g,'$1').split('\n').map(line=>'<p>'+esc(line)+'</p>').join('')
  area.scrollTop=keep?panelPos21:0
 }
 if(sheets.includes(opened21)){leaf.open=true;change(opened21,true)}
 leaf.ontoggle=()=>{
  if(!leaf.isConnected)return
  if(!leaf.open){opened21='';panelPos21=0}
  else if(!area.firstChild){change(sheets.at(-1));rustle(680,.22,.04)}
 }
 area.onscroll=()=>{if(leaf.isConnected&&leaf.open)panelPos21=area.scrollTop}
 leaf.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  e.stopPropagation()
  const r=b.dataset.do.slice(6)
  if(sheets.includes(r)){change(r);rustle(980,.18,.032)}
 }
}
function slot21(i,k){
 if(s[k])return '<span class="stamp21">收讫</span>'
 const d=s['d'+k]||''
 if(!d&&!((i===0&&s.joined18)||(i===3&&s.coins16!=null)))return ''
 return '<span class="hold21">'+(i===0?'已粘好':i===1?'已装 '+d.length+' 袋':i===2?s.depart16?'已盖印':'车票夹在里面':d.length?'已记 '+d.length+' 笔':'罐盖开着')+'</span>'
}
function job21(i){
 const k=friends[i],l=archiveKeys[i]
 if(s[l])return '收讫'
 if(s[k])return (s['d'+l]||s.joined18&&i===0||s.coins16!=null&&i===3)?'已拆封':'来信'
 return s['d'+k]||i===1&&s.labOpen15?'铅笔稿':''
}
function cases21(){
 const all=app.querySelectorAll('.proof16')
 all.forEach((row,i)=>{
  const k=friends[i],l=archiveKeys[i],v=job21(i)
  row.classList.toggle('done21',!!s[l])
  if(v&&!s[l])row.firstElementChild.insertAdjacentHTML('beforeend','<span class="inkmark21">'+v+'</span>')
  if(s[l])row.querySelector('small')?.classList.add('stamp21')
  if(s[k]&&!s[l])row.querySelector('[data-do="'+l+'"]:not(.photo16)')?.classList.add('letter21')
 })
}
function lastLine21(){
 if(!s.hand21)return ''
 return ['','我把袖子挽起来了。你贴的那一半到现在还没掉。','我以为那张车票只是旧，拿起来才看见背后有个口红印。我妈年轻的时候可真讲究。','还记得咱们俩对过的表吗？那只表戴在我手上，走两步，表盘就跑到手心里了。','铁盒底下还有一颗珠子，谁摇谁就得再数一回。修平到现在也不知道是我放的。'][s.hand21]
}
