// 河岸绘卷上的小动作
function waterLights(){
 let stage=app.querySelector('.stage')
 if(stage&&(page==='bridge'||page==='steps'&&s.rest!==2))glow12(stage)
}
function inserts(){
 if(!s.team)return ''
 return '<div class="pulls">'+friends.map((k,i)=>s[k]?B('letter'+(4+i),pic(['cake','cat','sky','koi'][i],names[i])+'<span>'+names[i]+'的寄稿</span>'):'').join('')+'</div>'
}
function stampMemory(){
 if(!s.stamps)return ''
 return '<p class="prints">'+stamps.map(([,t],i)=>hasStamp(i)?'<span>'+t+'</span>':'').join('')+'</p>'
}
function mailShelf(){
 const places=[['desk','窗边的桌子',12],s.team?['cases','画稿原件',2]:['album','夏祭百景',15],['bbs','交流板',6]]
 return '<div class="lettershelf"><p>值班桌便签</p>'+
  places.map(([k,t,i])=>B(k,mark23(i)+'<span>'+t+'</span>')).join('')+
  '<small>夏祭办公室</small></div>'
}
function localMail(){
 return '<details class="oldmail"><summary>过去的往来　／　办公室共用信箱（3）</summary>'+
 [['三浦　｜　别再搬风扇了','08.18　09:28','机头缠着胶布的那台昨天送去舞台组了，别再往回搬。仓库还剩一台，底座坏了，先垫两本黄页凑合用吧，记得把摇头的钮拔起来。'],
 ['河川组　｜　纸灯回收','08.17　15:04','今年照旧在下游设网回收纸灯。麻烦在放灯处的牌子上也写一行，去年有位家长以为灯会漂进海里，骑车追了六公里。'],
 ['森川　｜　那只猫','08.14　11:41','车站那张照片能先从招领栏撤下来吗？昨天有三拨人抱着猫来我家。实在舍不得撤，就在下面添几个字吧，写「本人出门散步中」。']].map(([n,t,x])=>'<details><summary>'+n+'</summary><small>'+t+'</small><p>'+x+'</p></details>').join('')+'</details>'
}
