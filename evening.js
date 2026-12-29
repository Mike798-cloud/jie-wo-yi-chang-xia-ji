// 调查桌上直接操作原来的草稿，旧版未完成进度也能继续。
const originals={
 desk:['lost','found'],find:['older','archive','map','bbs'],promise:['club','relay'],
 sugar:['menu','test','days','pair'],order:['camera','film','schedule'],skywhere:['skyold','old','skylist','traffic'],
 sign:['tank','store'],verify:['extra','artist','guest','proof','promise'],
 pairing:['recipe','slips'],negative:['backs','archive'],timetable:['oldtrain','stamp'],wood:['cost','booklet']
}
const shelfNames={map:'会场导览图',...Object.fromEntries(Object.entries(pages).map(([k,v])=>[k,v[0]]))}
const handTitles={desk:'寄存簿',find:'糖摊寻人',promise:'接龙签名',sugar:'做苹果糖',order:'排底片',skywhere:'寄风景片',sign:'拼木牌',verify:'画签',pairing:'漫画',negative:'冲印袋',timetable:'旧时刻表',wood:'营业款'}
const objectLabel=(k,d,i)=>tasks[k][i].split('|')[d[i]]||'…'
function study(k){
 const d=s['d'+k]||'', val=i=>objectLabel(k,d,i)
 const set=(i,j,label,cls='')=>B('!choice'+i+j,label,cls+(String(j)===d[i]?' chosen':''))
 const wrap=(t,b,cta)=>'<div id="quiz" class="workspace '+k+'"><p>'+t+'</p>'+b+'<div class="tools">'+C('!submit',cta)+B('!clear','重来')+'</div></div>'
 if(k==='find')return wrap('2002 年　／　捞金鱼的地方　'+val(0)+'　'+B('&zoom','放大 ＋'),plan14(true)+'<p>收件人　'+[0,1,2].map(j=>set(1,j,['葵','小铃','美雪'][j])).join('')+'</p>','附上地图发信')
 if(k==='verify'){
  let slips=[['film','2002','promise','2003','guest','2004'],['extra','台风停办','schedule','延至九月','old','转去体育馆'],['camera','摄影室','artist','医院','shrine','神社']]
  return wrap('月见川町　／　印刷前校样','<div class="captionProof">约定在 '+val(0)+' 年。那场夏祭因故'+val(1)+'。小铃在'+val(2)+'里，画出了这一天。</div>'+slips.map((g,i)=>'<div class="sliprow">'+[0,1,2].map(j=>set(i,j,'<small>'+['底片题记','接龙置顶','外婆留言','当日号外','活动日程','旧帖索引','拍摄笔记','工房寄存录','神社告示'][i*3+j]+'</small>'+g[j*2+1])).join('')+'</div>').join(''),'落款 · 想象图')
 }
}
// 只有借来的这一晚能收到新回信。重读不会改掉玩家最初的回答。
const sidemail=[
 ['画纸的另一面','你刚才画的那张，我拿去贴在窗户上了。','我把纸翻过来的时候，把你画的线也描了一遍。你看，同一张画，换一面就成了我画的啦。',['那我也在背面签名。','小心，墨还没干。'],['那正好。以后人家问起谁画的，我们就说另一个。','啊。外婆问我鼻尖上沾了什么，我说是痣。']],
 ['留一口','我看见你夹在收银台边的纸条了。','我试过从盒子后头打开，拿小勺挖走一口，再把纸盖好。结果外婆一转盒子就发现了。',['给你留一半。','咱们换着尝。'],['那你先切，我来挑。小时候我们都这么分。','你别学修平。他说换着尝，递过来的是一把吃干净的勺子。']],
 ['你猜谁在最前排','我刚刚又听了一遍葵敲的那段曲子。','她小时候上台弹琴，总要我在第一排坐着。她怕弹完了没人拍手。后来有一次，中间停了那么一下，我就使劲儿鼓掌。',['后来呢？','我也会鼓早的。'],['后面还有三页呢！葵低着头，一边弹一边笑。她妈录的带子里全是我拍手的声音。','那你下次坐我边上。咱们俩一块儿拍，她就不知道该瞪谁了。']],
 ['是你翻到最后的吗','健一一放假就往车站跑。我一直以为他想坐车去哪里。','你也看见车站那只猫了吧？那是我们第一次凑钱买车票，结果谁都没有上车的原因。',['因为车长在睡觉？','因为你们把钱拿去买吃的了？'],['嗯。五个人轮流蹲着替它挡太阳，换完一圈车早走了。','那天可没乱花。后来倒真的把退票钱拿去买了冰。']]
]
function received(i){return [s.sketch,s.receipt,hasStamp(3),hasStamp(1)][i]}
function updateLetters(){
 if(!s.first||s.end||s.night)return
 sidemail.forEach((_,i)=>{if(received(i)&&!s['post'+i]){if(i===1){s.preorder21=!!s.forward21;s.ordered=s.receipt;s.portions=s.amount}s['post'+i]=true;save()}})
}
function sideLetters(m){
 sidemail.forEach(([t,a,b,options,replies],i)=>{
 if(!s['post'+i])return
 let reply=s['response'+i]
 let text=a+'\n'+(i===1?'一共 '+s.portions+' 份'+cakes[s.ordered-1][0]+'。你写的时候，我就在想这盒子该怎么开。\n':'')+b
 if(reply)text+='\n\n你写道　'+options[reply-1]+'\n\n铃　'+replies[reply-1]
 m.push([15+i,'小铃',t,text])
 })
}
function letterTail(i){
 if(i<15||i>18)return ''
 let n=i-15
 return (n===0?sketchPreview():'')+(s['response'+n]||s.end||s.night?'':sidemail[n][3].map((t,j)=>C('^respond'+n+j,t)).join(' '))
}
function sketchPreview(){
 if(!s.sketch||!/^[01]{2048}$/.test(s.sketch))return ''
 let cells=Array.from(s.sketch,(v,i)=>v==='1'?'M'+i%64+' '+Math.floor(i/64)+'h1v1h-1z':'').join('')
 return '<div class="tinyprint"><svg viewBox="0 0 64 32"><path d="'+cells+'" fill="#275073"/></svg><small>小铃在窗上描的蓝色小样</small></div>'
}
function shareSketch(){
 let src=$('paper')
 if(!strokes.length)return modal('纸还是空白的','先画几笔，再借给小铃看看。')
 let c=document.createElement('canvas');c.width=64;c.height=32;let g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,64,32)
 let rgba=g.getImageData(0,0,64,32).data,mask=''
 for(let i=0;i<rgba.length;i+=4)mask+=rgba[i]+rgba[i+1]+rgba[i+2]<715?'1':'0'
 if(!mask.includes('1'))return modal('墨太淡啦','再多画几笔试试。')
 s.sketch=mask;save();render(true)
 modal('夹进信封',sketchPreview()+B('mail','去看信箱'))
}
function customAct(a){
 if(a==='^shelf')return references('')
 let i=Number(a.at(-1))
 if(a==='^keep'){s['ref'+page]=!s['ref'+page];save();return render(true)}
 if(a==='^draw')return shareSketch()
 if(a.startsWith('^respond')){
 let x=+a.at(-2);s['response'+x]=i+1;s.sent??=[];s.sent.push('给铃　'+sidemail[x][3][i]);save();return render(true)
 }
 if(a.startsWith('^remove')){let v=(s.dsign||'').padEnd(4,'-').split('');v[i]='-';s.dsign=v.join('')}
 if(a.startsWith('^tile')){
 let v=(s.dsign||'').padEnd(4,'-').split(''),slot=v.indexOf('-',1)
 if(slot!==-1){v[slot]=String(tasks.sign[slot].split('|').indexOf(['书','鱼','蛋糕'][i]));s.dsign=v.join('')}
 }
 if(a.startsWith('^unclip'))s.dorder=s.dorder.slice(0,i)+s.dorder.slice(i+1)
 if(a==='^change')s.outtake=!s.outtake
 if(a==='^album'){s.outtake=!!s.kept;s.zoomPhoto=s.shot||1}
 if(a==='^call'){s.heard=true;rustle(710,1,.12)}
 if(a==='^share'){s.share=true}
 if(a==='^look'){s.peek=true}
 render(true)
}
function attention(){
 updateLetters()
 markReferences()
 if(page==='doodle'){
 let pad=app.querySelector('.sketch')
 pad.insertAdjacentHTML('beforeend',s.sketch?sketchPreview()+B('letter15','看小铃的回信'):s.first&&!s.end&&!s.night?B('^draw','把画寄给小铃'):'')
 }
 if(page==='order')app.querySelectorAll('.placed').forEach(e=>e.disabled=true)

}
for(let k of ['outtake','kept','heard','share','peek',...Array.from({length:4},(_,i)=>'post'+i),...Object.keys(shelfNames).map(k=>'ref'+k)])safeKeys[k]='boolean'
for(let k of ['zoomPhoto','r15','r16','r17','r18','response0','response1','response2','response3'])safeKeys[k]='number'
safeKeys.sketch='string'

function rustle(freq,len,level){
 const a=tone.a
 if(!s.audio||s.quiet17===2||!a||document.hidden||a.state!=='running')return
 const src=a.createBufferSource(),flt=a.createBiquadFilter(),gain=a.createGain()
 src.buffer=a.createBuffer(1,Math.ceil(a.sampleRate*len),a.sampleRate)
 let samples=src.buffer.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 let t=a.currentTime
 flt.frequency.setValueAtTime(freq,t);flt.frequency.exponentialRampToValueAtTime(freq*.35,t+len)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+.022);gain.gain.exponentialRampToValueAtTime(.0001,t+len)
 src.connect(flt).connect(gain).connect(a.destination);src.start()
}
let lastBurst=-2000
function boom(t,j){
 if(t-lastBurst<1100)return
 lastBurst=t
 setTimeout(()=>{if(page==='night'||page==='fire')rustle(188+j*27,1.35,.35)},300)
}
safeKeys.ordered=safeKeys.portions='number'
