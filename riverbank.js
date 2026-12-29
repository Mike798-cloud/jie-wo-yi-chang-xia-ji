'use strict'
// 窗边两个人的画。存画笔落点，重访时用同一张纸续画。
for(let k of ['when17','lean17','ink17','rain17','quiet17'])safeKeys[k]='number'
for(let k of ['open17','fold17','hush17','sewn17','intro17','shy17','post17'])safeKeys[k]='boolean'
safeKeys.delivery17=safeKeys.line17=safeKeys.note17='string'
function valid17(k,v){
 if(k==='source17')return ['diary','days','crossover','letter3','cases','promise',''].includes(v)
 if(k==='delivery17')return /^(?:[0-9]|[12][0-9]|30)(?:,(?:[0-9]|[12][0-9]|30)){0,30}$/.test(v)
 if(k==='line17')return /^(?:[a-z0-9]{2}|-){0,138}$/.test(v)
 if(k==='note17')return v.length<=40&&!/[<>\[\]]/.test(v)
 if(k.endsWith('17')&&safeKeys[k]==='number')return Number.isInteger(v)&&v>=0&&v<=({rain17:4}[k]||3)
 return true
}
function mailOrder17(m){
 const order=(s.delivery17||'').split(',').filter(Boolean)
 for(let row of m)if(!order.includes(''+row[0]))order.push(''+row[0])
 s.delivery17=order.join(',')
 return m.sort((a,b)=>order.indexOf(''+b[0])-order.indexOf(''+a[0]))
}
function mailTime17(i){
 let x=(s.delivery17||'').split(',').indexOf(String(i)),n=14*60+11
 const gaps=[4,12,3,17,8,4,21,6,2,11,9,13,3,15,1,19,7,4,9,15,5,12,8,3,6,11,6,7,2,4]
 for(let j=0;j<x;j++)n+=gaps[j]||5
 return String(Math.floor(n/60))+':'+('0'+n%60).slice(-2)
}
function replyPaper17(i){
 if(i===1&&s.when17===1)return entry('附在信封里的复写纸','藤原澄江　「她从前喜欢把回信写在信封里面，拆了千万别扔。」')
 if(i===3&&s.team)return ''
 if(i===3)return (s.when17===1?entry('草稿　／　未寄出','铃，你好。\n我刚才在你家的留言簿上看见……'):'')+rainPaper17()
 if(i===8&&s.hand21)return entry('写到信封边上的一行',lastLine21())
 if(i===8)return entry('背面　／　有一行被划掉了',s.early?'外婆还拿旧手帕盖着电脑吗？你上回说起她，我就想问了。':s.when17===3?'我不太会问。外婆写在最上面那篇，你看过了吧。':s.when17===2?'你翻到小雪那篇的时候，看到外婆的字了吧？她的「铃」字最后总拐个弯。':'昨天写好的信，我拆了两回。')
 if(i>=11&&i<=14&&pencilLine16(i-11))return '<div class="margin16">'+fish15()+'　'+pencilLine16(i-11)+'</div>'
 return ''
}
function ledger17(){
 let h=[['promise','神社石阶','2003.8.16'],['extra','町内新闻','午前十一时　停办'],['artist','工房寄存录','黄本　住院以后']].filter(([k])=>s[k])
 return h.length?'<div class="trace17">'+h.map(([k,t,x])=>B(k,'<small>'+t+'</small><br>'+x)).join('')+'</div>':''
}
const tints17=['#27476f','#b53c31','#457c65']
function rainPaths17(){
 let d='',pen='M'
 for(let z of (s.line17||'').match(/-|[0-9a-z]{2}/g)||[]){
 if(z==='-'){pen='M';continue}
 d+=pen+parseInt(z[0],36)*10+' '+parseInt(z[1],36)*5+' ';pen='L'
 }
 return d
}
function rainArt17(stage){
 let lean=s.lean17||2,blue=tints17[(s.ink17||1)-1]
 let tilt=stage>=3?[-11,0,11][lean-1]:0
 let people='<path d="M144 143l-4 21m8-21l8 21m-14-41l-12 23h28l-10-23z" fill="#9e3329"/><circle cx="145" cy="113" r="10" fill="#412c21"/><path d="M136 113q10-18 18 0" stroke="#382a1f"/><path d="M138 111l-6-2 3 5" stroke="#d33726"/>'
 return '<svg class="rainArt17" viewBox="0 0 350 175" fill="none" stroke="#394153" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="手帖上的伞，'+(stage>=2?'伞下站着两个人':'雨里站着一个人')+'"><g opacity=".35" stroke="#7188a4">'+Array.from({length:58},(_,i)=>{let x=9+(i*127%338),y=(i*43)%143;return Math.abs(x-175)<105&&y>51?'':'<path d="M'+x+' '+y+'l-7 12"/>'}).join('')+'</g>'+
 '<path d="M48 167Q133 161 306 167M66 170h63m77 2h48" stroke="#8494a5"/>'+people+
 (stage>=2?'<g class="two17"><circle cx="207" cy="106" r="10" fill="#f7dfad"/><path d="M196 106q0-19 22-6l-4 4-7-2-6 5z" fill="#393732"/><path d="M203 117l-7 28h22l-6-28z" fill="#4f7188"/><path d="M201 146l-5 18m16-18l5 18m-14-44l-14 5-11-8m34 5l11 8"/></g>':'')+
 '<g transform="rotate('+tilt+' 175 120)"><path d="M175 17v105q-3 16-13 6" stroke-width="3"/>'+
 '<path d="M70 88Q171 -44 280 88Q257 70 233 88Q205 70 175 88Q144 70 112 88Q92 72 70 88Z" fill="'+(stage?blue:'none')+'" stroke="'+blue+'" '+(!stage?'stroke-dasharray="5 6"':'')+'/>'+
 (stage?'<path d="M112 88Q133 38 175 22Q217 39 233 88M175 23v65" stroke="#fbeac2" stroke-width="1.3" opacity=".7"/>':'')+'</g>'+
 (s.sleeve18===2&&finished()?'<g stroke="#28446d" stroke-width="1.4"><ellipse cx="218" cy="163" rx="9" ry="3"/><path d="M210 164l15-2 M190 165h14v4h-14z M197 165v4"/><path d="M192 164l4-2m13 2l5-2" stroke="#b43d2c" stroke-width="3"/></g>':'')+
 '<path class="pen17" d="'+rainPaths17()+'" stroke="#c74632" stroke-width="2.6"/>'+
 (stage>=2?'<path class="reply17" d="M282 127q14-14 28 0-15 14-28 0l-12 8 3-9-3-8z" stroke="#ba392f"/><circle cx="304" cy="126" r="1" stroke="#ba392f"/>':'')+'</svg>'
}
function rainPaper17(){
 let n=s.rain17||0
 if((s.end||s.night)&&!n)return ''
 let txt=['这张纸淋过雨，伞面一抹就掉了。我的红铅笔也断了。　铃','伞晾在窗台上。角落里压着一截铅笔。','「等下，你站哪儿呀？」原先空着的地方，多了一个歪歪扭扭的小人。',rainLine17(),'小铃把沾水的鞋摆到了石阶上。'][n]
 let buttons=!n?tints17.map((c,j)=>B('/ink'+(j+1),'<i style="background:'+c+'"></i>'+['靛蓝','朱红','松绿'][j])).join('')+B('/rub','橡皮'):n===1?'':n===2?[1,2,3].map(i=>B('/lean'+i,['往她那边挪','一起挤一挤','先遮我这边'][i-1])).join(''):n===3&&!s.night?B('/post','在伞角写一行字'):''
 return '<figure class="rain17" id="rain17"><figcaption>美术课　／　两人一组　　藤原 铃'+(n?'　·　'+esc(nickname15()):'')+'</figcaption>'+rainArt17(n)+'<p>'+txt+'</p>'+(s.note17?'<p class="under17">'+esc(s.note17)+'</p>':'')+((s.end||s.night)?'':'<div>'+buttons+'</div>')+'</figure>'
}
function rainLine17(){
 return ['','你把伞往我这边歪的时候，我偷偷往回推了一点。','那把伞我量过了。只要你不背书包，就刚刚好。','你那边一点雨都没淋到。我的左袖子拧了一杯水，赔我！'][s.lean17||2]
}
function rainMemory17(){
 return s.lean17?['','小铃踮起脚，把扇子往你头顶挪。「上次是你替我挡的，今天换我。」','小铃用扇子盖住你们两个人的影子。「别动。刚好放得下。」','她把左袖子递过来。「摸摸，干了。你还欠我一杯水呢。」'][s.lean17]:false
}
function collage17(){return s.rain17?rainPaper17():''}
function last17(){return s.rain17?'<div class="cutHead15">'+fish15()+B('crossover',s.rain17===2?'两人一组　／　有人添了一笔':'手帖上的伞')+'</div>':''}
function bindRain17(){
 let svg=app.querySelector('#rain17 svg')
 if(!svg||s.rain17||s.night)return
 svg.classList.add('draw17')
 let id=null
 function mark(e){
 let b=svg.getBoundingClientRect(),x=Math.min(35,Math.max(0,Math.round((e.clientX-b.x)/b.width*35))),y=Math.min(35,Math.max(0,Math.round((e.clientY-b.y)/b.height*35)))
 let v=x.toString(36)+y.toString(36)
 if(s.line17.length>=248||s.line17.split('-').length>6||s.line17.endsWith(v))return
 s.line17+=v;svg.querySelector('.pen17').setAttribute('d',rainPaths17())
 }
 svg.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;id=e.pointerId;svg.setPointerCapture(id);s.line17??='';if(s.line17.length>=248||s.line17.split('-').length>5){id=null;return};s.line17+='-';mark(e)}
 svg.onpointermove=e=>{if(e.pointerId===id)mark(e)}
 svg.onlostpointercapture=()=>{id=null;save()}
}
function change17(p){
 if(s.rain17===1&&p!==s.source17&&['diary','days','club','cases','desk','crossover','letter3','sky','cake','photo','fish','letter8','night'].includes(p)){
 s.rain17=2
 }
 if(s.rain17===3&&p==='night')s.rain17=4
}
function ready17(){
 return !!(s.shot||s.walked||s.lastRest||s.replySong||s.heard||[s.sweet,s.mask,s.lamp,s.wish,s.nightFish,s.pin&&!s.sweet].filter(Boolean).length>=2)
}
function waiting17(){
 modal('照相馆　／　桥北','<p>健一把三脚架往墙上一靠。「我爸叫我把这卷拍完。美雪还没找着零钱，修平接他妈的班去了。」</p><p>「你替我看着包啊。」</p>'+B('/wait','坐在石阶上等他们')+B('night','跟铃去逛逛'))
}
function market17(){
 let late=ready17(),msg=s.shot?'健一　「最后一格留给你。刚才那张要洗几份？」':late?'修平扛着三脚架从桥那头跑过来。美雪跟在后面，手里还捏着一把找零的硬币。「相机呢？」':s.mask?'小铃把面具推到头顶。「修平还在摊上，他妈妈烫头发去了。」':s.sweet?'「美雪拿五百円去找人换零钱了。我把这根舀糖的勺子送回去。」':s.lamp?'「你说，咱们先到桥那边，还是灯先到？」':'「等等，那个拎着相机的……认错人了。你别松手，这里人好多。」'
 return bazaar18(late,msg)
}
function sideChat17(line,extra){
 return '<div class="stage" data-fan="1" data-part="quiet">'+pic('fan1','小铃捧着团扇')+'<canvas id="skyfx"></canvas></div><div class="talk"><div class="words13">'+line+'</div><div class="choices">'+(s.more13<extra.length?B('!more13','再聊一会儿'):'')+B('/paper','把纸套递还给她')+'</div></div>'
}
function silence17(){
 return '<div class="stage" data-part="quiet">'+pic(s.single18?'last3':'late3','桥灯映在空下来的石阶旁')+'</div><div class="talk hush17"><div class="words13">石阶上响了两声木屐。<br>你放下相机。手里多了一只封口剪歪了的纸套。</div>'+B('!finish','把它放进相机包')+'</div>'
}
function dawn17(){
 return '<div class="dawn17">'+pic('dawn','八月二十日清晨')+'<p>问询处　08:23　／　三浦</p><p>相机包在你椅子上。洗好的那几张，健一说刚晾干。</p>'+group()+proof18()+envoi16()+morningNote21()+(s.tied20?'<p class="tag20">'+B('w:morning','值日表背面　／　'+mates20()+'的'+signs20[next20()]+'和铃的朝颜')+'</p>':'')+(s.note17?'<p class="under17">伞角的铅笔字　「'+esc(s.note17)+'」</p>':'')+(s.posted12?B('postcard','早班邮差送来的明信片'):'')+'</div>'
}
safeKeys.source17='string'
function act17(a){
 const j=Number(a.at(-1))
 if(a==='paper'){s.more13=0;return render(true)}
 if(a==='wait'){if(pop.open)pop.close();return go('steps')}
 if(a==='rub'){s.line17='';return render(true)}
 if(a.startsWith('ink')){s.rain17=1;s.ink17=j;s.source17=page}
 if(a.startsWith('lean')){s.rain17=3;s.lean17=j}
 if(a==='post'){
 modal('铅笔的另一头','<label>伞角还有一点空地方。<br><input id="rainnote17" maxlength="28" placeholder="写给小铃" value="'+esc(s.note17||'')+'"></label>'+B('/under','写在伞角'))
 $('rainnote17').focus()
 return
 }
 if(a==='under'){
 let v=$('rainnote17')?.value.trim().replace(/[<>\[\]"'&]/g,c=>({'<':'〈','>':'〉','[':'［',']':'］','"':'”',"'":'’','&':'＆'}[c]))
 if(v)s.note17=v
 }
 
 if(a==='sew'){s.sewn17=true;s.handle14=true;save();render(true);return handle14()}
 if(a==='two'){mark17=true;s.shy17=true;s.outtake=true;return act('!flash')}
 if(a==='ticket'){s.post17=!s.post17}
 if(a==='rain'){return modal('铅笔画　／　两人一组',rainArt17(s.rain17)+'<p>'+rainLine17()+'</p>'+(s.note17?'<p>「'+esc(s.note17)+'」</p>':''))}
 if(a==='album'){return exportPhoto()}
 if(a==='pause'){s.quiet17=((s.quiet17||0)+1)%3;save();music();soundscape17();return settings()}
 render(true)
}
function local17(p){
 if(p==='diary'&&s.end)return ''
 if(['diary','cases','days'].includes(p)&&s.rain17)return p==='cases'&&s.sleeve18?last17():rainPaper17()
 if(p==='lost'&&!s.night)return '<div class="cord17">'+(s.sewn17?'鱼尾露在伞外，缝口绕了两道白线。':B('/sew','把夹在伞褶里的鱼尾理出来'))+'</div>'
 if(p==='tour')return '<details class="bus17"><summary>站前案内所　／　忘れもの手帖</summary><p>08.16　竹篮里有两颗梨。主人只拿回篮子，说梨给我们。</p><p>08.18　写着「一定要记得带回家」的折伞一把。</p>'+B('lost','町内招领存根')+'</details>'
 if(p==='schedule')return '<div class="notice17"><strong>商店街の伝言</strong>　　鱼店门前的公用电话已经拆除，临时电话在问询处。<br><small>追加　台阶西侧留给推婴儿车的家长，勿摆放纸箱。　／　三浦</small></div>'
 if(p==='artist')return folio17('life3','黄本扉页　／　十二月','铅笔压得重，隔三张还能摸到桥的栏杆。')
 if(p==='work')return folio17('life2','志愿者值班窗　／　本町','午休时把电扇朝里转，别再把交接联吹进河里。　　岩田')
 if(p==='club')return '<div class="former17">'+folio17('life0','第三排才是我们的　　修','铃　昨天是谁把「第五排」划了？<br>修　上次来检查，搬走了两排。<br>Ｋ　不是说别再上传机房照片了。')+'<div>'+B('wall','来吵两句')+'　'+B('doodle','涂鸦本')+'</div></div>'
 if(p==='cake'||p==='test')return '<section class="counter17">'+folio17('life1','三日月　／　当天取货','11:00　白桃卷出炉<br>14:30　泡芙　'+(s.end?'六十只已装盒':hour18()>1?'售罄，盘子已洗':'只剩外面那一盘')+'<br>17:00　关后门，来取蛋糕请走正面。')+B('orderbook','客人留存的预订笺')+'</section>'
 if(p==='photo')return '<div class="prices17"><strong>森川写真室　　店头冲印</strong><br>35mm　36 枚撮　　翌日渡し <br>Ｌ判　　¥32　　白边不另收钱<br>取片请带收据，背面写了取片日期。　Ｋ<br>'+B('film','客人落在柜台的试印')+'</div>'
 if(p==='sky')return '<div class="star17">＊　往年同一天　＊<p>02.08　舅舅家的蒲扇，扇柄上有热水烫过的印子。</p><p>03.08　站前小卖部要拆啦。妈说她小时候就听说过这件事。</p>'+B('skyold','八月十二日　纸飞机')+'</div>'
 if(p==='bbs'&&s.sewn17)return entry('三浦　／　问询处　　追加','红尾巴找到了。刚才贴的那张寻鱼启事劳烦撤了吧。\n田中　早说是布的呀。')

 if(p==='traffic')return '<div class="fare17">'+B('/ticket',s.post17?'票面　／　月见川站':'翻看票背')+(s.post17?'<p>请勿将活鱼放在行李架上。<br>小孩那只桶放不稳，站员有绳子。</p>':'')+'</div>'
 if(p==='map'&&s.team)return '<div class="fold17">'+B('cases','图袋里夹着的《河岸夜市》')+'</div>'
 if(p==='mail'&&s.rain17===2)return last17()
 if(p==='register'&&s.register&&s.rain17>=3)return B('/rain','印样背面的伞')

 if(p==='letter2'&&s.sewn17)return '<p class="cord17">附　美雪　「刚才去问询处看过了，线是我给她缝的。白的那段。红线用完了。」</p>'
 if(p==='gather'&&s.ink&&!s.meet)return '<p class="margin16">修平　补一句。那天欠下的刨冰，我请。</p>'
 if(p==='store'&&s.sign)return '<small>盘点更新　　甲缸空了。　田中</small>'
 return ''
}
function folio17(img,cap,body){return '<figure class="folio17">'+pic(img,cap)+'<figcaption><b>'+cap+'</b><p>'+body+'</p></figcaption></figure>'}
function elements17(){
 let side=app.querySelector('.fishlayout aside,.darkroom aside,.skygrid aside,.mailgrid aside')
 let site=document.body.className
 const pair25=(key,value)=>'<div class="line25"><span>'+key+'</span><span>'+value+'</span></div>'
 let tags={
 fish:'<b>水槽当番</b>'+pair25('水温','26.5 ℃')+pair25('上午','换水三分之一')+pair25('傍晚','捞浮叶')+'<small>水草缸的插头别拔。</small>',
 photo:'<b lang="ja">フイルム受付</b><span>MON – SAT</span><strong>9:00 – 18:30</strong><span lang="ja">水曜定休</span><small>暗房亮灯请勿开门</small>',
 sky:'<b>最近的天气</b>'+pair25('水岛','多云')+pair25('东浦','阵雨')+pair25('月见川',s.end?'晴':'晚些时候放晴'),
 mail:'<b>夏祭事务局</b>'+pair25('当班','三浦')+pair25('交接',s.end?'已签退':'20:00')+B('sent','已发送 ('+(s.sent||[]).length+')')
 }
 if(side&&Object.hasOwn(tags,site))side.insertAdjacentHTML('beforeend','<div class="side17">'+tags[site]+'</div>')
 let d=app.querySelector('.morning17')
 if(d)d.ontoggle=()=>{if(d.isConnected){s.fold17=d.open;save()}}
 if(page==='after'){
 let h=app.querySelector('.printout')
 if(h)h.insertAdjacentHTML('afterend',B('/album','保存合照'))
 }
 let p=app.querySelector('.mid,.reading')
 if(!p||s.end||s.night)return
 let k=s.pinned15,related=Object.hasOwn(originals,k)?originals[k]:[]
 let events=moments15()
 let unseen=events.map((m,i)=>m[0]&&!((s.changes15||0)&(1<<i))&&m[3]!==page?m[3]:'').filter(Boolean)
 for(let button of p.querySelectorAll('button[data-do]')){
 let key=button.dataset.do
 if(button.querySelector('img,svg')||button.closest('.place16,.rain17,.mailrow,.wood14,.plan14')||key===page)continue
 if(unseen.includes(key))button.classList.add('ripple17')
 else if(related.includes(key)&&!(s.visited15||'').split(',').includes(key))button.classList.add('corner17')
 }
 if(page==='album')return
 if(s.rain17===2&&!p.querySelector('.rain17')&&['cake','photo','fish','sky','club'].includes(page))p.insertAdjacentHTML('beforeend','<div class="sideNote17">'+fish15()+B('crossover','伞底下又多了一双鞋。')+'</div>')
}
function improve17(a,v){
 if(a==='!sweet')return [[0,360],[1,400],[2,0]]
 if(a==='^share')return [[2,250],[3,0]]
 if(a==='!mask')return [[0,180],[1,370],[2,0]]
 if(a==='!wish')return [[0,190],[1,330],[2,620],[3,0]]
 return v
}
function inkFrame17(im,src,alt,motion,delay){
 let old=im.src
 if(motion&&old!==src&&im.animate){
 let ghost=document.createElement('img');ghost.src=old;ghost.className='movement17';ghost.setAttribute('aria-hidden','true')
 im.after(ghost)
 let fade=ghost.animate([{opacity:1},{opacity:.78,offset:.28},{opacity:0}],{duration:delay?Math.min(165,delay*.56):175,easing:'ease-out',fill:'forwards'})
 fade.onfinish=fade.oncancel=()=>ghost.remove()
 }
 im.src=src;im.alt=alt
}
let action17='',mark17=false
function cut17(){
 let stage=app.querySelector('.stage'),a=action17;action17=''
 if(!stage)return
 let angle=page==='stall'&&a==='^share'?'late1':page==='steps'&&a.startsWith('@sit')?'late2':''
 
 if(!angle||calm13())return
 let img=new Image();img.src='art/'+angle+'.webp';img.alt='';img.className='inset17'
 img.onload=()=>{
 if(!stage.isConnected)return
 stage.appendChild(img)
 let f=img.animate([{opacity:0},{opacity:1,offset:.11},{opacity:1,offset:.74},{opacity:0}],{duration:angle==='late0'?2150:1550,fill:'both',easing:'linear'})
 f.onfinish=f.oncancel=()=>img.remove()
 }
}
function mount17(){
 
 if(page==='night'&&s.greeting18&&s.lean17&&!s.shot)app.querySelector('.market18 details')?.insertAdjacentHTML('afterend',B('/rain','袖子里的画'))
 if(page==='album'&&s.first&&!s.apple){let el=app.querySelector('[data-do="!girl"]:not(.over14)');if(el)el.classList.add('ripple17')}
 if(page==='fire'&&s.hush17)water17()
 

 elements17();bindRain17();cut17();soundscape17()
 let host=app.querySelector('.stage')
 if(host&&page==='stall'&&s.sweet&&!s.share&&!calm13()){
 let id=setTimeout(()=>{if(!host.isConnected||document.hidden||pop.open)return
 let b=app.querySelector('.talk .choices')
 if(b)b.insertAdjacentHTML('beforebegin','<span class="aside17">「喂。你到底挑好了没有？手酸了。」</span>')},7700)
 teardown15.push(()=>clearTimeout(id))
 }
}

// 同一音频上下文内的环境音。木屐、快门、风扇、浪花由滤波噪声和瞬态声组成。
let bed17=null,noise17=null,wall17=''
function volume17(){
 if(!s.audio||document.hidden||s.quiet17===1||page==='guest'||page==='fire'&&(s.hush17||s.view18))return 0
 if(page==='fire'&&app.querySelector('.soft19,[data-part="quiet"]'))return .067
 if(page==='letter10'||page==='letter8'||page==='letter9')return .092
 if(s.end)return .095
 return (page==='after'||page==='proof') ? .105 : s.night ? .25 : .19
}
function context17(){
 if(!s.audio||s.quiet17===2||document.hidden||!window.AudioContext)return
 let c=tone.a??=new AudioContext()
 if(c.state==='suspended')c.resume().catch(()=>{})
 if(!noise17){
 noise17=c.createBuffer(1,c.sampleRate*3,c.sampleRate)
 let buf=noise17.getChannelData(0)
 for(let j=0;j<buf.length;j++)buf[j]=Math.random()*2-1
 }
 return c
}
function soundGrain17(c,bus,hz,q,gain,t,len,kind='bandpass',end=hz){
 let t0=c.currentTime+t,source=c.createBufferSource(),filter=c.createBiquadFilter(),fade=c.createGain()
 source.buffer=noise17;source.loop=true;filter.type=kind;filter.Q.value=q;filter.frequency.setValueAtTime(hz,t0);filter.frequency.exponentialRampToValueAtTime(end,t0+len)
 fade.gain.setValueAtTime(.00001,t0);fade.gain.exponentialRampToValueAtTime(gain,t0+Math.min(len*.26,len>.45?.35:.009));fade.gain.exponentialRampToValueAtTime(.00001,t0+len)
 source.connect(filter).connect(fade).connect(bus);source.start(t0,Math.random()*2);source.stop(t0+len+.06)
}
function effect17(a){
 let c=context17();if(!c)return
 let grain=(...args)=>soundGrain17(c,c.destination,...args)
 if(a==='!flash'||a===':snap'){grain(2850,.6,.13,0,.062);grain(670,2,.18,.09,.115);grain(3900,2,.035,.2,.3,'bandpass',1700)}
 else if(a==='!lamp'||a.startsWith('!fish')||a===':dip'){grain(1350,1.4,.09,0,.42,'bandpass',250);grain(3250,2,.045,.18,.36)}
 else if(a.startsWith('^tile')||a==='!mask'||a===':punch'){grain(530,4,.21,0,.16);grain(1180,1.8,.10,.04,.12)}
 else{grain(1700,1,.043,0,.32,'bandpass',5200);grain(1100,1,.044,.13,.3)}
}
function stop17(){
 wall17=''
 if(!bed17)return
 const {bus,timer,source,lfo,c}=bed17;bed17=null
 clearTimeout(timer)
 bus.gain.setTargetAtTime(0,c.currentTime,.07)
 source.stop(c.currentTime+.4);lfo.stop(c.currentTime+.4)
 setTimeout(()=>bus.disconnect(),680)
}
function soundscape17(){
 sound.volume=volume17()
 let c=context17()
 if(!c){stop17();return}
 let now=page==='guest'?'fan':page==='fire'&&s.hush17?'still':['bridge','fire','steps','after'].includes(page)?'river':page==='pond'||document.body.className==='fish'?'tank':document.body.className==='sky'?'rail':document.body.className==='album'&&s.night?'street':document.body.className==='cake'?'kitchen':document.body.className==='photo'?'film':['desk','work','club','mail'].includes(page)?'fan':'summer'
 if(wall17===now)return
 stop17();wall17=now
 let bus=c.createGain(),source=c.createBufferSource(),f=c.createBiquadFilter(),lfo=c.createOscillator(),depth=c.createGain()
 let [freq,v,speed]=({kitchen:[525,.053,.22],film:[175,.052,.46],fan:[194,.082,.43],still:[440,.042,.16],river:[710,.071,.22],tank:[410,.075,.85],rail:[470,.065,.12],street:[620,.060,.27],summer:[380,.05,.19]})[now]
 source.buffer=noise17;source.loop=true;f.type='lowpass';f.frequency.value=freq;f.Q.value=1.1
 lfo.frequency.value=speed;depth.gain.value=freq*.24;lfo.connect(depth).connect(f.frequency)
 bus.gain.value=0;bus.gain.setTargetAtTime(1,c.currentTime,.38)
 let mix=c.createGain();mix.gain.value=v
 source.connect(f).connect(mix)
 if(now==='fan'&&c.createStereoPanner){let pan=c.createStereoPanner(),width=c.createGain();width.gain.value=.56;lfo.connect(width).connect(pan.pan);mix.connect(pan).connect(bus)}
 else mix.connect(bus)
 bus.connect(c.destination);source.start();lfo.start()
 let cycle=()=>{
 if(c.state!=='running'||document.hidden||!s.audio||bed17?.bus!==bus)return
 const play=(...a)=>soundGrain17(c,bus,...a)
 let r=Math.random()
 if(now==='river'||now==='still')play(1340,1,.027,r,2.5,'bandpass',410)
 if(now==='tank')for(let i=0;i<4;i++)play(430+Math.random()*380,9,.049,r+Math.random()*1.7,.13,'bandpass',1060)
 if(now==='street'&&r>.33)for(let i=0;i<4;i++)play(490+i%2*105,3,.057,r+i*.4,.175)
 if(now==='kitchen'&&r>.5){play(1230,2,.036,.13,.34,'bandpass',1950);play(2990,7,.026,.43,.19);play(482,2,.034,.5,.26)}
 if(now==='film'&&r>.63){for(let i=0;i<7;i++)play(1060+i*127,3,.033,i*.042,.039);play(511,1,.052,.29,.088)}
 if(now==='rail'&&r>.82){play(160,1,.085,0,5,'lowpass',520);for(let i=0;i<8;i++)play(350,2,.041,.56+i*.32,.14)}
 if(now==='summer'&&r>.45)for(let i=0;i<9;i++)play(4600+75*Math.sin(i),7,.011,r+i*.116,.16)
 }
 function later(){
  if(bed17?.bus!==bus)return
  cycle()
  bed17.timer=setTimeout(later,(now==='still'?4400:2200)+Math.random()*3400)
 }
 bed17={c,bus,timer:0,source,lfo};later()
}
document.addEventListener('visibilitychange',soundscape17)
window.addEventListener('pagehide',stop17)
window.addEventListener('pageshow',()=>{if(page)soundscape17()})
function footsteps17(){
 if(bed17){
 let c=bed17.c
 for(let j of [.24,.59]){
 soundGrain17(c,bed17.bus,470,4,.12,j+.14,.16)
 soundGrain17(c,bed17.bus,1960,3,.05,j+.155,.085)
 }
 }
}
function water17(){
 if(calm13())return
 let box=app.querySelector('.stage')
 if(!box)return
 let c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=960;c.height=540;c.setAttribute('aria-hidden','true');c.className='shiver17';box.append(c)
 let prev=-65
 function river(t){
 if(!box.isConnected)return
 if(t-prev>=48){
 prev=t;g.clearRect(0,0,960,540)
 for(let i=1;i<=97;i++){
 let y=251+(i*83%264),dx=Math.sin(t*.001+i*2)*6
 let x=[455,591,704,803][i%4]+(i*31%57)-25+dx
 g.fillStyle='rgba(255,216,142,'+(.083+.08*Math.sin(t*.002+i))+')'
 g.fillRect(x,y,(y-100)*.045+dx,1.35)
 }
 }
 raf=requestAnimationFrame(river)
 }
 river(performance.now())
}
