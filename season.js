'use strict'
const ranges16={lens16:[0,2],minute16:[0,40],coins16:[0,1500],fare16:[1,2],keep16:[1,2]}
for(let k in ranges16)safeKeys[k]='number'
Object.assign(safeKeys,{other16:'string',ledger16:'string',wrap16:'boolean',depart16:'boolean',angle16:'string',words16:'string',flip16:'boolean'})
for(let k in topics15)safeKeys['y16'+k]='number'
function valid16(k,v){
 if(Object.hasOwn(ranges16,k)){let [l,h]=ranges16[k];return Number.isInteger(v)&&v>=l&&v<=h}
 if(k==='other16')return Object.hasOwn(topics15,v)||v===''
 if(k==='ledger16')return /^(?:\d{1,4}(?:,\d{1,4}){0,2})?$/.test(v)&&v.split(',').every(x=>+x<=1500)
 if(k==='words16')return /^[01-]{4}$/.test(v)
 if(k==='dsign')return /^[0-2-]{0,4}$/.test(v)
 if(k==='dorder')return /^[0-2]{0,3}$/.test(v)
 if(k==='dtimetable')return /^(?:[0-2][3-5]?)?$/.test(v)
 if(k==='dwood')return /^[0-5-]{0,3}$/.test(v)
 if(k==='angle16')return /^[0-3]{3}$/.test(v)
 if(k.startsWith('y16'))return Number.isFinite(v)&&v>=0&&v<=50000
 return true
}
let cue16=''
function leave16(){
 if(page===s.place&&Object.hasOwn(topics15,page)&&app.firstChild)s['y16'+page]=Math.max(0,Math.round(scrollY))
}
const pencil16=[
 ['让她咬第一口','把大的一半留给她','两根糖画得一样大，底下还写了三个字，「省得吵」。','纸袋撕开来，两半一拼，还是个小苹果。'],
 ['把拍糊的也洗出来','多洗一张给他爸','最前头夹着一张糊的，人群里只有铃回了头。','森川先生把它塞进了柜台的玻璃底下，正好盖住一道裂缝。'],
 ['在窗玻璃上画只鸟','给蓝凳留个位子','窗外那只一路跟到了东浦，进隧道才看不见。','车站的长凳上，太阳只晒热了半边。'],
 ['把书角画出边框','在鱼尾上加个勾','特意挑了块长一点的木头，没舍得锯。','这么一翘，倒像他爸的眉毛了。']
]
function pencilLine16(i){let j=s.words16?.[i];return j==='0'||j==='1'?pencil16[i][2+Number(j)]:''}
function margin16(n){
 if(n<4||n>7)return ''
 let i=n-4,a=pencil16[i]
 return '<div class="margin16"><small>校样背面　／　铅笔字</small><br>'+[0,1].map(j=>B(':word'+i+j,a[j],s.words16?.[i]==j?'marked':'')).join(' ')+(pencilLine16(i)?'<p>'+pencilLine16(i)+'</p>':'')+'</div>'
}
const notes16={desk:'伞柄上缠着一截红线。',letter1:'那两根糖底下，连只手都没有。',letter3:'他们几个放学后总往机房跑。',find:'“说要赔我，又买了两根。”',promise:'一人画一天，落款挤在纸缝里。',sugar:'“我把毛巾叠好，放进了书包。”',order:'“中间没换过卷。”',skywhere:'“哪有什么门牌号呀。”',sign:'“上头三块木片原来都能拆。”',pairing:'有个妖怪长着店长的脸。',negative:'柜台底下压着三张旧画。',timetable:'“别拿要我两只手接的东西啦！”',wood:'铁罐盖上有五个小凹坑。',verify:'一条河，两本画。',letter8:'“那年下雨，后来还补办过吗？”',letter9:'“给我留个靠河的位置。”'}
function stack16(){
 let seen=(s.visited15||'').split(',')
 let ok=k=>k&&k!==page&&seen.includes(k)&&label15(k)
 let pin=ok(s.pinned15)?s.pinned15:''
 return [...new Set([pin,s.other16,prior15,...(s.trail15||'').split(',')].filter(ok))].slice(0,4)
}
function tag16(k){return B('$back:'+k,esc(label15(k)))}
function bind16(site){
 let [k,...all]=stack16()
 if(!k||s.night||page==='after'||document.body.classList.contains('mail'))return
 let pin=k===s.pinned15
 // 跨站的返回页放在页尾，正文开头只接本站地址。
 let localPage=(owner[k]||'town')===(owner[page]||'town')&&!/^letter/.test(k)
 if(!pin&&!localPage&&k!==prior15)return
 site.insertAdjacentHTML(localPage&&!pin?'afterbegin':'beforeend','<div class="place16">'+(pin?'<i>手帐</i>':'↶　')+tag16(k)+(pin&&notes16[k]?'<span>'+notes16[k]+'</span>':'')+(pin&&all[0]&&all[0]===prior15?'　↶ '+tag16(all[0]):'')+'</div>')
}
function deskStack16(){
 let a=stack16(),bits=pencil16.map((x,i)=>pencilLine16(i)?'<p>'+names[i]+'　'+pencilLine16(i)+'</p>':'').join('')
 return (a.length?'<div class="margin16">折过角的几页<br>'+a.map(tag16).join('　')+'</div>':'')+bits
}
function proofs16(){
 let a=['还欠的一根糖','第十七卷底片','站台风景片','放学以后的木牌']
 let rows=friends.map((k,i)=>{
 let l=archiveKeys[i],done=s[l],im=pic('season'+i,a[i])
 return '<section class="proof16">'+B(done?'letter'+(11+i):s[k]?l:k,im,'photo16')+'<div>'+B(site14[i],heads14[i])+'<p>'+names[i]+'　'+(proofNote26(i)||pencilLine16(i)||[ '“还剩一点，留着回家吃。”','“底片让我爸剪开了。”','“闭上眼睛，我也认得。”','“上头那条鱼可难刻了。”'][i])+'</p>'+(s[k]?B('letter'+(4+i),'回信')+'　'+B(l,fixes[i][0]):B(k,a[i]))+(done?'　<small>已收讫</small>':'')+'</div></section>'
 }).join('')
 return '<h2>河岸夜市　／　'+(s.register?'印样':'铅笔稿')+'</h2>'+wood14(-1,!!s.press14)+'<div class="row">'+B('&copy','展开横卷')+(s.register?'':B('&compare',s.press14?'揭下薄纸':'覆上铅笔稿'))+'</div>'+rows+B('cabinet','抽屉里的信封')+(restored()===4?B('register','岩田工房　／　套印'):'')
}
function group16(i,d,labels=tasks[page][i].split('|')){
 return '<div class="tools16">'+labels.map((x,j)=>B('!choice'+i+j,x,d[i]==j?'marked':'')).join('')+'</div>'
}
function candy16(d){
 let price=[[70,80,60],[50,30,20],[20,0,10]].reduce((v,r,i)=>v+(r[d[i]]||0),0)
 return stove23(d,price)+
 group16(0,d)+group16(1,d)+group16(2,d)+C(':dip',s.wrap16?'再滚一圈糖':'蘸糖，提起竹签')+'<p>袋背　／　那天，铃为什么没来交报名表？</p>'+group16(3,d)
}
function lens16(d){
 let j=s.lens16||0,[im,n,pos]=frames15[j]
 return '<div tabindex="0" role="group" aria-label="取景器，左右划动或用方向键换底片" class="scope16" style="background-image:url(art/'+im+'.webp);background-position:'+pos+'"><i>＋</i><b>'+n+'</b></div><div class="tools16">'+B(':prev','◀ 前一格')+C(':snap','夹入试印')+B(':next','后一格 ▶')+'</div><div class="roll16">'+[0,1,2].map(i=>{
 let f=frames15[d[i]]
 return f?B('^unclip'+i,'<i style="background-image:url(art/'+f[0]+'.webp);background-position:'+f[2]+'"></i>'+f[1]+' ×'):'<span>0'+(i+1)+'</span>'
 }).join('')+'</div>'
}
function card16(d){
 return '<div class="route16">'+group16(0,d)+'</div><div class="coast16">'+pic('season2','车站靠海的一边')+
 [[23,74],[8,45],[47,59],[37,80],[17,22],[78,14]].map(([x,y],k)=>{
 let i=1+(k>2?1:0),j=k%3,label=tasks.skywhere[i].split('|')[j]
 return '<button style="left:'+x+'%;top:'+y+'%" aria-label="'+label+'" data-do="!choice'+i+j+'" class="'+(d[i]==j?'on':'')+'">'+label+'</button>'
 }).join('')+(/^[012]$/.test(d[0])?'<b>'+tasks.skywhere[0].split('|')[d[0]]+'<br>08.19</b>':'')+'</div><div class="stamp16">候车处　'+group16(1,d)+'檐下　'+group16(2,d)+'</div>'
}
function board16(d){
 let a=s.angle16||'103',t=['书','鱼','蛋糕'],slots=[1,2,3].map(i=>tasks.sign[i].split('|')[d[i]])
 let tile=(x,j)=>'<svg viewBox="0 0 420 420" aria-hidden="true" style="transform:rotate('+90*a[j]+'deg)"><image x="'+(-425*(j%2)-2)+'" y="'+(j===2?-427:-2)+'" width="850" height="850" href="art/cedar23.webp"/></svg>'+x
 return group16(0,d,['乙 · 25cm','丙 · 36cm','甲 · 48cm'])+'<div class="board16">'+slots.map((x,i)=>'<div>'+(x?B(':turn'+t.indexOf(x),tile(' ↻',t.indexOf(x)))+B('^remove'+(i+1),'取下'+x):'<span>＋</span>')+'</div>').join('')+'</div><div class="loose16">'+t.map((x,j)=>slots.includes(x)?'':B('^tile'+j,tile(x,j))).join('')+'</div>'
}
function booth16(i){
 let d=s['d'+page]||''
 return '<div id="quiz" class="box craft16 craft'+i+'"><h3>'+['三日月　／　试食用','MORIKAWA　・　No.17','暑中見舞　／　消印','田中屋　／　版木'][i]+'</h3>'+[candy16,lens16,card16,board16][i](d)+'<hr>'+C('!submit',['封好纸袋','送入显影盘','寄出风景片','拓在纸上'][i])+'</div>'
}
function refusal16(k,d){
 let i=friends.indexOf(k),incomplete=d.length<[4,3,3,4][i]||d.includes('-')
 let msg=incomplete?['袋子还敞着，封口的字也没写完。','夹子上还空着一格。','风景片上有三处印泥，少了一处。','木框上还有空榫，旁边的小签上也得有缸号。'][i]:
 [!s.wrap16?'竹签还是干的，糖浆一滴也没少。':d.slice(0,3)!=='112'?sugarMismatch26(d):'美雪把纸袋翻过来。「我只记得她家店门口挂着块牌子，写着『请稍候』。她倒好，也没写得等多久。」','健一把三张相纸摊在桌上，指尖从这头走到那头。「照这么走，我得背着三脚架再折回去一趟。」',stationMismatch26(d),d[0]!=='2'?'纸挨着缸底，吸了一片水。':d==='2101'?'修平把拓片横过来看，又倒过来看。「挂上去怕是要给我爸笑话。」':'修平把木片往旁边一挪。「书角那道锯痕，怎么也拼不上。」'][i]
 modal(['试吃','试印','退信','旧木框'][i],note(msg)+B('!close','放回桌上'))
}
const train16=[[862,878],[888,904],[912,928]],hm16=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
function clock16(n){
 return '<svg class="dial16" viewBox="-52 -52 104 104"><circle r="49" fill="#fbf3cf" stroke="#233e53" stroke-width="5"/>'+Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+')" d="M0 -43v8" stroke="#3c4b56" stroke-width="3"/>').join('')+
 '<path transform="rotate('+n*.5+')" d="M0 6v-33" stroke="#152f42" stroke-width="6"/><path transform="rotate('+n*6+')" d="M0 6v-42" stroke="#993620" stroke-width="3"/></svg>'
}
const ledger16=['退纸','买玻璃珠','分账']
function balance16(d){return d?(totals16().at(-1)??500):500}
function return16(i){
 let html=''
 if(i===2){
 let d=s.dtimetable||'',j=d[0],arr=train16[j]?.[1],n=arr+(s.minute16??(d.length===2?5:0))
 html=s.depart16&&d==='14'?'<div class="rail16">'+pic('season2','海风站')+'<i>➤</i></div><p>葵只腾出一只手。铃从栏杆那边塞给她一架纸飞机，机翼上还留着票根的齿印。</p>'+B(':fare1','在翅膀上写「到了打电话」')+B(':fare2','把小卖部的号码抄在机尾'):
 '<div class="railway16"><small>海风发　　　东浦着</small>'+train16.map(([a,b],l)=>B(':train'+l,fixes[2][3][l]+'　'+hm16(a)+' → '+hm16(b),j==l?'marked':'')).join('')+'</div>'+
 (arr?'<div class="ticket16">'+clock16(n)+'<div>东浦　行李柜台<br><strong>'+hm16(n)+'</strong><br>'+B(':time-1','−1 分')+B(':time1','+1 分')+B(':time5','+5 分')+'</div></div>'+C(':punch','盖上收件时间'):'<p>收件时刻　—— : ——</p>')
 }else{
 let d=s.dwood||'',n=s.coins16??balance16(d),v=totals16()
 html=(s.crack18&&!d&&s.coins16===undefined?'<div class="help18">修平　「你替我跟老爷子说了情，退纸那笔我来算吧。」 '+B('=shareload','把退货联递给他')+'</div>':s.favor18&&d?'<p>修平的笔迹　「我在退货那行盖了章。别拿手蹭，印泥还湿着。」</p>':'')+'<div class="ledger16">'+ledger16.map((e,i)=>'<div>'+e+'　<b>'+(v[i]!=null?v[i]+' 円':'　　　')+'</b></div>').join('')+'</div>'+
 (d.length<3?'<div class="bank16"><small>海苔罐　／　'+ledger16[d.length]+'后</small><br><strong>'+n+' 円</strong><div>'+[-50,-10,-5,5,10,50].map(v=>B(':coin'+v,(v>0?'+':'−')+Math.abs(v))).join('')+'</div></div>'+C(':post','用铅笔记下余额'):C('!fix','合上罐盖，寄回账本'))+'　'+B(':rub',s.coins16!==undefined&&s.coins16!==balance16(d)?'这笔重数':'擦掉上一行')
 }
 return '<div id="quiz" class="box craft16">'+html+'</div>'
}
function parting16(line,extra){
 return '<div class="stage" data-fan="1" data-part="quiet">'+pic('fan1','河边的小铃')+'<canvas id="skyfx"></canvas></div><div class="talk" aria-live="polite"><div class="words13">'+line+'<br>她低头捋平纸套的折角。「第六张，背面写什么好？」</div><div class="choices">'+B(':keep1','写上今天的日子吧')+B(':keep2',s.guest15?'把我的名字也写进去':'就写「按快门的人」吧')+((s.more13||0)<extra.length?B('!more13','再聊一会儿'):'')+B('night','再逛一会儿')+'</div></div>'
}
function address16(){
 let n=s.guest15||'按快门的人'
 return [s.keep16===2?'给'+n:'八月十九日　月见川',
 s.keep16===2?'我问了健一，快门按下去的那一刻，你也在笑。':'写完才发现已经过了十二点，算了，十九日写得挺好看的。',
 s.shy17?'健一说，照片替你洗了。欠他的那个三，叫你下回当面还。':s.kept?'美雪说她笑歪了，愿意拿一整个蛋糕换底片。我没答应。':s.heard?'桥上那个喊「在那里」的小孩，后来找到鞋了。':s.share?'那根糖你少吃了一口，下回拿大的那半。':'合照洗了六张。有一张晾得太靠窗，边角有点卷。',
 s.answer20?noteCord20():s.lean17?rainLine17():s.fare16===1?'葵说，电话打过了。她妈妈在旁边听着，我们俩只好一直说天气。':s.fare16===2?'小卖部的阿姨还记得那个电话。有个姑娘一口气叫了五个人来听。':'纸套剪窄了点。拿出来的时候捏住白边。',
 s.single18?'下次让相机自己数到十。这样你就可以跑过来了。':'还有啊，下次让相机自己数到十，给你也留个位置。','铃　　八月二十日']
}
function envoi16(){
 return '<section class="envoi16"><h2>冲印袋里　／　第六只纸套</h2>'+B(':flip',s.flip16?'<span>'+address16().map(x=>'<span>'+esc(x)+'</span>').join('')+'</span>':pic('sixth','清晨，窗边的明信片'),'turnover16')+B(':flip',s.flip16?'翻回正面':'翻到背面')+'　'+B(':print','留下这张明信片')+'</section>'
}
async function print16(){
 try{
 let pencilNote=s.note17,copy=address16(),seal=s.seal15||0,close=s.shot===2,[image,photo]=await Promise.all([pool15.fetch('sixth'),pool15.fetch(s.kept?'laugh':'group')])
 let c=document.createElement('canvas');c.width=1320;c.height=1690
 let g=c.getContext('2d')
 g.fillStyle='#f9eac7';g.fillRect(0,0,c.width,c.height);g.drawImage(image,0,0,1320,880)
 let wash=g.createLinearGradient(0,885,680,1720)
 wash.addColorStop(0,'#f5e4ba');wash.addColorStop(.6,'#fff7e0');wash.addColorStop(1,'#f7e3b6')
 g.fillStyle=wash;g.fillRect(0,880,1320,810)
 g.strokeStyle='#9f845c';g.lineWidth=2;g.strokeRect(32,915,1256,736)
 g.strokeStyle='#a780423d';g.setLineDash([4,5]);g.beginPath()
 for(let i=0;i<6;i++){let b=1097+77*i;g.moveTo(82,b);g.lineTo(1232,b)}
 g.stroke();g.setLineDash([])
 g.fillStyle='#9a3626';g.font='bold 42px serif';g.fillText(copy[0],82,999,910)
 g.font='24px serif';g.fillText('月見川　　八月十九日',988,989)
 g.save();g.translate(1030,729);g.rotate(-.112)
 g.fillStyle='#fffae9';g.shadowColor='#1e160b99';g.shadowOffsetY=9;g.shadowBlur=19;g.fillRect(-218,-121,436,251)
 g.shadowColor='transparent'
 let w=photo.naturalWidth/(close?1.1:1),h=w/2
 g.drawImage(photo,(photo.naturalWidth-w)/2,(photo.naturalHeight-h)/2,w,h,-205,-108,410,205)
 g.restore()
 g.fillStyle='#273d51';g.font='36px serif';let y=1080
 for(let t of copy.slice(1,-1)){
 let row=''
 for(let x of t){if(g.measureText(row+x).width>1152){g.fillText(row,82,y);y+=53;row=''}row+=x}
 g.fillText(row,82,y);y+=77
 }
 if(pencilNote){g.fillStyle='#934533';g.font='30px serif';g.fillText('伞角　「'+pencilNote+'」',82,1484,1135)}
 g.fillStyle='#7f6448';g.font='26px serif';g.fillText('森川写真室　　06  /  06',82,1593)
 g.fillStyle='#243753';g.font='38px serif';g.fillText(copy.at(-1),862,1593,290);sealMark15(g,1204,1580,seal);print21(g)
 c.toBlob(blob=>blob?download(blob,'月见川_第六只纸套.png'):modal('未能保存','请稍后再试。'))
 }catch{modal('明信片还没晒干','画片没有载入，请稍后再试。')}
}
function act16(a){
 let j=+a.at(-1)
 cue16=a
 if(a==='dip'){
 let d=s.dsugar||''
 if(d.length<3||d.slice(0,3).includes('-'))return modal('三日月','锅边有一张旧纸签。果子、糖衣、配料，三样写齐才给开火。')
 s.wrap16=true;rustle(320,.45,.11)
 }else if(a==='prev'||a==='next')s.lens16=((s.lens16||0)+(a==='prev'?2:1))%3
 else if(a==='snap'){
 let d=s.dorder||'',n=s.lens16||0
 if(d.includes(n))return modal('第十七卷','这格已经夹在绳子上了。')
 s.dorder=d+n;s.lens16=(n+1)%3
 }else if(a.startsWith('word')){
 let v=[...(s.words16||'----')];v[+a.at(-2)]=String(j);s.words16=v.join('');s.lastCut26=Number(a.at(-2))*2+j;s.proof26=(s.proof26||0)|(1<<Number(a.at(-2)));if(choose26())return
 }else if(a.startsWith('turn')){
 let v=[...(s.angle16||'103')];v[j]=String((+v[j]+1)%4);s.angle16=v.join('')
 }else if(a.startsWith('train')){s.dtimetable=String(j);s.minute16=0;s.depart16=false}
 else if(a.startsWith('time'))s.minute16=Math.max(0,Math.min(40,(s.minute16??(s.dtimetable.length===2?5:0))+Number(a.slice(4))))
 else if(a==='punch'){
 let d=s.dtimetable[0],n=train16[d][1]+(s.minute16??(s.dtimetable.length===2?5:0))
 if(d==='0'||d==='2'||hm16(n)!=='15:09')return modal('收件联',d==='0'?'列车发动的时候，铃还没赶到车站。':d==='2'?'东浦的柜台已经落了锁。':'站长看了看表。“从前有人在站台尽头开过一扇门。现在得从候车室绕过来。”')
 s.dtimetable='14';return act('!fix')
 }else if(a.startsWith('fare')){s.fare16=j;return act('!fix')}
 else if(a.startsWith('coin')){s.coins16=Math.max(0,Math.min(1500,(s.coins16??balance16(s.dwood))+Number(a.slice(4))));bell11(2,.12)}
 else if(a==='post'){
 let d=s.dwood||'',n=s.coins16??balance16(d),v=totals16(),idx=fixes[3][3].indexOf(n+' 円')
 s.ledger16=v.concat(n).join(',');s.dwood=d+(idx<0?'-':idx);delete s.coins16
 }else if(a==='rub'){
 let d=s.dwood||''
 if(s.coins16===undefined||s.coins16===balance16(d)){s.ledger16=totals16().slice(0,-1).join(',');s.dwood=d.slice(0,-1)}
  delete s.coins16
 }else if(a.startsWith('keep')){s.keep16=j;s.more13=0;return act('!next')}
 else if(a==='flip'){cue16='';return postcard20()}
 else if(a==='print')return print16()
 let keyboard=document.activeElement?.matches(':focus-visible')
 render(true)
 if(keyboard)app.querySelector('[data-do=":'+a+'"]')?.focus({preventScroll:true})
}
function mount16(){
 let a=cue16;cue16=''
 focus16()
 let f=app.querySelector('.place16')
 if(f&&f.nextElementSibling?.classList.contains('cut15'))f.style.marginBottom='5px'
 for(let b of app.querySelectorAll('.tools16 button[data-do^="!choice"],.railway16 button,.margin16 button[data-do^=":word"]'))b.setAttribute('aria-pressed',b.classList.contains('marked'))
 for(let b of app.querySelectorAll('.board16 [data-do^=":turn"]')){
 let j=+b.dataset.do.at(-1)
 b.setAttribute('aria-label','转动'+['书','鱼','蛋糕'][j]+'，现在'+['正向','朝右','倒置','朝左'][+(s.angle16||'103')[j]])
 }
 if(page==='sugar'&&s.wrap16)app.querySelector('[data-do=":dip"]')?.setAttribute('aria-pressed','true')
 if(calm13()||!Element.prototype.animate)return
 let play=(css,v,d=440)=>app.querySelector(css)?.animate(v,{duration:d,easing:'cubic-bezier(.23,.62,.24,1)'})
 if(a.startsWith('!choice')&&page==='desk')play('.slip16:nth-child('+(+a.at(-2)+1)+') b',[{scale:'1.45',opacity:.12,rotate:'3deg'},{scale:'.94',opacity:1},{scale:'1'}],360)
 if(a.startsWith('!choice')&&page==='skywhere')play(a.at(-2)==='0'?'.coast16 b':'.coast16 .on[data-do="'+a+'"]',[{scale:'1.45',opacity:.12},{scale:'.95',opacity:1},{scale:'1'}],380)
 if(a.startsWith('^tile'))play('.board16 [data-do=":turn'+a.at(-1)+'"]',[{translate:'0 36px',rotate:'-4deg'},{translate:'0 -2px'},{translate:'none'}],320)
 if(a==='dip'){
 play('.drop16',[{opacity:0},{opacity:0,offset:.52},{opacity:1,transform:'translateY(10px)',offset:.75},{opacity:.95,transform:'translateY(115px)',offset:.95},{opacity:0,transform:'translateY(185px)'}],1270)
 play('.candy16',[{transform:'none'},{transform:'translate(0,315px) rotate(4deg)',offset:.43},{transform:'translate(0,303px) rotate(-5deg)',offset:.57},{transform:'translateY(-4px)',offset:.87},{transform:'none'}],1100)
 play('.gloss16',[{opacity:0},{opacity:0,offset:.55},{opacity:1}],920)
 }
 if(a==='snap')play('.scope16',[{filter:'brightness(.1)'},{filter:'brightness(1.55)'},{filter:'none'}],420)
 if(a==='prev'||a==='next')play('.scope16',[{backgroundSize:'200%',filter:'blur(3px)'},{backgroundSize:'220%',filter:'none'}])
 if(a.startsWith('turn')){let j=a.at(-1),n=90*(+s.angle16[j]);play('[data-do=":turn'+j+'"] svg',[{transform:'rotate('+(n-90)+'deg)'},{transform:'rotate('+(n+3)+'deg)'},{transform:'rotate('+n+'deg)'}],350)}
 if(a.startsWith('coin'))play('.bank16 strong',[{translate:'0 -4px'},{translate:'0 2px'},{translate:'none'}],260)
 if(a==='punch')play('.rail16 i',[{transform:'translate(0,0) rotate(-12deg)'},{transform:'translate(100px,-62px) rotate(-30deg)'},{transform:'translate(180px,-53px) rotate(8deg)'},{transform:'translate(490px,-110px) rotate(-14deg)'}],2800)
}
function totals16(){
 return s.ledger16?s.ledger16.split(',').map(Number):[...(s.dwood||'')].map(j=>parseInt(fixes[3][3][j])||0)
}
function ledgerError16(){
 let a=totals16(),i=a.findIndex((n,j)=>n!==[470,380,405][j])
 modal('罐盖里夹着的字条',note(['文具店在退货联上画了两个圈，又划掉了一个。','修平趴到桌下。“玻璃珠倒是三颗全在。钱倒是只付过一回吧？”','五个人把手摊开，手心里各攥着一样多的零钱。修平把罐盖打开又看了一眼。'][i]||'账页被水打湿了。')+B('!close','翻回零钱本'))
}
function pin16(seen){
 let live=k=>{
 if(!Object.hasOwn(topics15,k))return false
 if(friends.includes(k))return s.team&&!s[k]
 if(archiveKeys.includes(k))return s[friends[archiveKeys.indexOf(k)]]&&!s[k]
 return !!({desk:!s.desk,letter1:s.first&&!s.apple,find:s.first&&s.foundgirl&&!s.apple,letter3:s.hello&&!s.team,promise:s.hello&&!s.team,cases:s.team&&!s.register,cabinet:s.team&&!s.register,register:restored()===4&&!s.register,verify:s.register&&!s.ink,gather:s.ink&&!s.meet,letter8:s.meet&&!s.reply,letter9:s.reply&&!s.night})[k]
 }
 let pile=[s.pinned15,s.other16,...seen].filter(k=>live(k)&&k!==page)
 if(live(page)&&(!page.startsWith('letter')||!pile.length))pile.unshift(page)
 ;[s.pinned15='',s.other16='']=[...new Set(pile)].slice(0,2)
 if(s.end||s.night)s.other16=''
}
function morning16(i){
 let a=[['小雪　今天我一口都没动。先咬的那个人下回得负责洗锅。','小雪　分的时候拿尺量过了。妈说我卖蛋糕要是也这么仔细就好了。'],['健一　糊了的那张，底下有一只手伸进来挡镜头。她还戴着我丢的那根皮筋。','森川　谁把玻璃底下那张照片拿走了？裂缝又露出来了。'],['葵　早上我妈问，玻璃上那只燕子为什么有四条腿。我说那是两只。','葵　蓝凳子已经搬走了。站长家门口多了张蓝的。'],['修平　书角上有两个牙印。我爸说那是当年夹钳留下的。反正跟我没关系。','修平　老爷子对着镜子照了好一阵，出来说鱼尾巴没他眉毛长。']]
 return a[i][+s.words16[i]]
}
function nightLine16(){
 let i=(s.kept?[1,3,0,2]:s.share?[0,1,3,2]:[2,3,1,0]).find(i=>pencilLine16(i))
 if(i===undefined)return ''
 return [['小铃把苹果糖伸到你面前。「你写的，第一口得让给别人。啊——」','她把糖转了半圈。「你看看，咬这边是不是能多吃一点？」'],['「健一说给我看一张拍糊了的照片。奇怪，人明明是糊的，我一眼就认出你们了。」','「森川叔叔把照片压玻璃底下啦。他每天来开门，第一个看见的就是我们。」'],['她在空中画了个歪歪扭扭的燕子。「葵画的那只比我这只还胖。」','「你怎么知道长凳得空一半？」她往旁边挪了挪，拍拍自己身边的石阶。'],['「书角还是画出去好。修平要是真敢锯掉，我就把他的名字也锯掉。」','她挑起一边的眉毛。「像不像田中叔叔店里挂的那条鱼？」']][i][+s.words16[i]]
}
const scraps16={
 test:[0,'厨房的窗缝　／　八月十七日','袋子别叠那么高。昨晚一阵风，找回来的几张全是芝麻。'],
 pair:[0,'冷柜底下的一张试印','袋子摊平了量，才知道她画的那颗草莓正好印在封口。'],
 backs:[1,'柜台后面　／　父亲的暗房','灯泡换过两次，拉绳还用的是健一小时候的鞋带。'],
 camera:[1,'八月　／　森川写真室','师傅把下班的时间写在红灯旁，进了屋谁也没看见。'],
 skylist:[2,'海风线　／　上行','站长把燕子窝下面的时刻表往旁边挪了半尺。'],
 stamp:[2,'站前公用电话','找零口里有一粒白色的扣子。葵一直说外套上少了点什么。'],
 store:[3,'橱窗　／　营业前','左边这只尾巴缺了一小角。我爸倒是一眼就认得。'],
 cost:[3,'八月九日　／　打烊以后','电来了，鱼缸又开始响。修平说，刚才差点听见鱼在数钱。']
}
function postscript16(p){
 let h=''
 if(Object.hasOwn(scraps16,p)){
 let [i,n,v]=scraps16[p]
 h='<figure class="scrap16">'+pic('season'+i,n)+'<figcaption><small>'+n+'</small><br>'+v+'</figcaption></figure>'
 }
 let k=s.pinned15
 if(!s.end&&!s.night&&k&&k!==p&&Object.hasOwn(originals,k)&&originals[k].includes(p)&&!h.includes('data-do=')&&!pages[p]?.[1].includes('['+k+' ')){
 h+='<div class="fold16">'+fish15()+'　'+tag16(k)+'</div>'
 }
 return h
}
function focus16(){
 let el=app.querySelector('.scope16')
 if(!el)return
 let origin
 el.onpointerdown=e=>{if(!e.isPrimary)return;origin=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(origin==null)return;let dx=e.clientX-origin;el.style.backgroundPositionX='calc('+frames15[s.lens16||0][2].split(' ')[0]+' + '+Math.max(-45,Math.min(45,dx))+'px)'}
 el.onpointerup=e=>{
 if(origin==null)return
 let dx=e.clientX-origin;origin=null
 el.style.backgroundPosition=frames15[s.lens16||0][2]
 if(Math.abs(dx)>34)act16(dx<0?'next':'prev')
 }
 el.onpointercancel=()=>{origin=null;el.style.backgroundPosition=frames15[s.lens16||0][2]}
 el.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();act16(e.key==='ArrowLeft'?'prev':'next');app.querySelector('.scope16')?.focus({preventScroll:true})
 }
}
