const fs=require('fs')
fs.mkdirSync(__dirname+'/dist',{recursive:true});process.chdir(__dirname+'/dist')
const read=f=>fs.readFileSync(f+'.html','utf8')
let s=read('../two'),one=read('../one'),three=read('../three')
const take=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
s=s.replace(/const pictures=\["[^"]+"/,()=>one.match(/const pictures=\["[^"]+"/)[0])
.replaceAll('.home .ai-entry{','.second .home .ai-entry{').replace('.fixed-search.market{display:none}', '.second .fixed-search.market{display:none}')
.replace('</style>',()=>take(three,'.promo{','</style>')+'main:not(.second) .floor{display:none} .reset *{transition:none!important}</style>')
.replace('</nav>',()=>'</nav>'+take(one,'<aside class','</div>')+take(three,'<img class="promo"','</div>').replace('<img','<img hidden'))
.replace('</main>',()=>take(three,'<div class="welcome"','</main>').replace('<div','<div hidden').replace(' autofocus','')+'</main>')
.replace("window.addEventListener('load',()=>{","function startTeaser(){").replace('});\nfunction drawFloor','}\nfunction drawFloor')
.replace("if(!e.isPrimary||e.button!==0||e.target.closest('nav", "if(home.inert&&!opened)return;\n if(!e.isPrimary||e.button!==0||e.target.closest('nav")
.replace("gesture.axis=Math.abs", "\n  gesture.axis=Math.abs")
.replace("}else if(opened)drawFloor", "}else if(mode!==1){if(gesture.body&&active===0&&dy>0){dismissTip();home.classList.add('pulling');banner.style.transform='translateY('+((Math.min(1,dy/(root.clientWidth*.27))-1)*101)+'%)'}else banner.style.transform=''}else if(opened)drawFloor")
.replace("}else if(axis==='y'){","}else if(axis==='y'){if(mode!==1){resetBanner();return}")
.replace('onkeydown=e=>{if(opened)', 'onkeydown=e=>{if(home.inert&&!opened)return;if(opened)')
.replace('if(i!==0)hideTeaser();','if(i!==0){hideTeaser();dismissTip()}')
.replace("function openAI(){","function openAI(){\n dismissTip();")
.replace("};select(0);","};")
.replace('</script>',`
const banner=q('.morning-banner');
function resetBanner(){
 home.classList.remove('pulling');
 banner.style.transform='';
}
const tip=q('.market-tip'),promo=q('.promo'),welcome=q('.welcome');
let mode=0,tipTimer,collapseTimer,unlockTimer;
function dismissTip(){
 clearTimeout(tipTimer);
 tip.inert=true;
 tip.classList.remove('visible');
}
tip.querySelector('button').onclick=dismissTip;
welcome.querySelector('button').onclick=()=>{
 welcome.hidden=true;
 collapseTimer=setTimeout(()=>{
  home.classList.add('collapse');
  unlockTimer=setTimeout(()=>{
   home.classList.remove('intro','collapse');
   promo.hidden=true;
   home.inert=false;
  },570);
 },1000);
};
function restart(index){
 mode=index;
 resetBanner();
 clearTimeout(teaserTimer);
 clearTimeout(collapseTimer);
 clearTimeout(unlockTimer);
 dismissTip();
 tip.hidden=true;
 root.classList.add('reset');
 gesture=drag=null;
 motion(true);
 if(location.hash==='#ai')history.replaceState(null,'',location.href.split('#')[0]);
 syncAI();
 aiPage.classList.remove('closing');
 teaser.classList.remove('prompt');
 settle(false);
 root.classList.toggle('second',mode===1);
 entry.textContent=mode===1?'':'AI';
 if(mode===1)home.append(entry);else rail.prepend(entry);
 select(0);
 rail.scrollLeft=0;
 home.classList.remove('collapse');
 home.classList.toggle('intro',mode===2);
 home.inert=mode===2;
 welcome.hidden=promo.hidden=mode!==2;
 void root.offsetHeight;
 root.classList.remove('reset');
 if(mode===1)startTeaser();
 if(mode===0){
  tip.hidden=false;
  tip.inert=false;
  tipTimer=setTimeout(()=>{
   tip.classList.add('visible');
   tipTimer=setTimeout(dismissTip,3300);
  },500);
 }
}
window.addEventListener('message',e=>{
 if(e.source===parent&&[0,1,2].includes(e.data))restart(e.data);
});
</script>`)
// Swap the channel data together, keeping the special header tied to quality.
s=s.replace('let active=0', 'for(const list of [names,pictures,strips]) [list[2],list[3]]=[list[3],list[2]];\nlet active=0')
 .replaceAll('nth-child(3)','nth-child(4)')
 .replaceAll('heads[2]','heads[3]').replaceAll('layers[2]','layers[3]')
 .replaceAll('index===2?', 'index===3?')
 .replace('active===2||active===4','active===3||active===4')
 .replace('active<=2','active<2||(active===3&&mode===1)')

function addSixth(home){
 const images=require('./sixth-reference-images.json');
 for(const [state,data] of Object.entries(images)){
  fs.writeFileSync('sixth-'+state+'.jpg',Buffer.from(data,'base64'));
 }
 const style=`
.sixth-preview{display:none}
.six.sixth-recommended .sixth-preview{position:absolute;inset:0;z-index:20;display:block;overflow:hidden;background:#eff6ed;touch-action:none;user-select:none}
.sixth-preview img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sixth-preview .sixth-after,.sixth-preview button{position:absolute;opacity:0}
.sixth-scrolled .sixth-preview .sixth-after{opacity:1}
.sixth-preview button{opacity:1;border:0;background:transparent;padding:0;cursor:pointer}
.sixth-preview button:focus-visible{outline:2px solid #007d3d;outline-offset:-3px;border-radius:8px}
.sixth-preview .sixth-guide-hit{left:2.3%;top:15.9%;width:95.4%;height:5.8%}
.sixth-scrolled .sixth-guide-hit{display:none}
.sixth-preview .sixth-tab-hit{top:21.8%;height:3.9%;left:var(--left);width:var(--width)}
.sixth-scrolled .sixth-tab-hit{top:15.8%}
.sixth-preview .sixth-ai-hit{left:2%;top:11%;width:9%;height:4%}
`;
 const behavior=`
const sixthPreview=document.createElement('div');
sixthPreview.className='sixth-preview';
sixthPreview.setAttribute('role','region');
sixthPreview.setAttribute('aria-label','方案六首页预览');
sixthPreview.innerHTML='<img src="sixth-before.jpg" alt=""><img class="sixth-after" src="sixth-after.jpg" alt=""><button type="button" class="sixth-guide-hit" aria-label="进入叮咚早市"></button><button type="button" class="sixth-ai-hit" aria-label="AI 饮食管家"></button>';
home.append(sixthPreview);
sixthPreview.querySelector('.sixth-guide-hit').onclick=()=>select(1);
sixthPreview.querySelector('.sixth-ai-hit').onclick=()=>openAI();
const sixthTabs=[['推荐',0,14],['早市',14,14],['新品',28,14],['超市',42,14],['品质之爱',56,22],['榜单',78,15]];
sixthTabs.forEach(([label,left,width],index)=>{
 const button=document.createElement('button');
 button.type='button';
 button.className='sixth-tab-hit';
 button.setAttribute('aria-label',label);
 button.style.setProperty('--left',left+'%');
 button.style.setProperty('--width',width+'%');
 button.onclick=()=>{
  if(index===0)root.classList.remove('sixth-scrolled');
  select(index);
 };
 sixthPreview.append(button);
});
let sixthPointer=null,sixthSwiped=false;
function setSixthScroll(up){
 if(mode===5&&active===0)root.classList.toggle('sixth-scrolled',up);
}
sixthPreview.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaY)<=Math.abs(e.deltaX)||Math.abs(e.deltaY)<4)return;
 e.preventDefault();
 setSixthScroll(e.deltaY>0);
},{passive:false});
sixthPreview.addEventListener('pointerdown',e=>{
 e.stopPropagation();
 if(e.isPrimary&&e.button===0){
  sixthSwiped=false;
  sixthPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
 }
});
sixthPreview.addEventListener('pointermove',e=>{
 e.stopPropagation();
 if(sixthPointer?.id!==e.pointerId)return;
 const dx=e.clientX-sixthPointer.x,dy=e.clientY-sixthPointer.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;
 sixthPointer=null;
 sixthSwiped=true;
 if(Math.abs(dy)>Math.abs(dx))setSixthScroll(dy<0);
 else if(dx<0)select(1);
});
for(const event of ['pointerup','pointercancel','pointerleave']){
 sixthPreview.addEventListener(event,e=>{e.stopPropagation();sixthPointer=null});
}
sixthPreview.addEventListener('click',e=>{
 if(sixthSwiped&&e.detail!==0){e.preventDefault();e.stopPropagation();}
 sixthSwiped=false;
},true);
`;
 return home
  .replace('</style>',()=>style+'</style>')
  .replace('function select(i){',"function select(i){root.classList.toggle('sixth-recommended',i===0);")
  .replace('mode=index;configureFourth(mode>=3);',"mode=index;root.classList.toggle('six',mode===5);root.classList.remove('sixth-scrolled');sixthPointer=null;sixthSwiped=false;configureFourth(mode>=3);")
  .replace('const guide=document.createElement', 'if(mode===5)return;\n const guide=document.createElement')
  .replace('[0,1,2,3,4].includes','[0,1,2,3,4,5].includes')
  .replace('</script>',()=>behavior+'</script>');
}
fs.writeFileSync('home.html',addSixth(require('./fourth.cjs')(s)))
let page=read('../compare-shell').replace(/ data-src=".*?"/g,'').replace('function show(index){',`let current=0,ready=false;
function restart(){preview.contentWindow.postMessage(current,'*')}
preview.onload=()=>{ready=true;restart()};
preview.src='home.html?v=32';
function show(index){
 current=index;`).replace('preview.src=tab.dataset.src;','if(ready)restart();')
page=page.replace('repeat(5,minmax(0,1fr))','repeat(6,minmax(0,1fr))')
 .replace('弧线掉落</button></nav>','弧线掉落</button>\n<button role="tab"><small>方案六</small>上滑收起</button></nav>')
 .replace('#[1-5]','#[1-6]')
fs.writeFileSync('index.html',page)
