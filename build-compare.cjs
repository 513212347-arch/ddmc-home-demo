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
 const art=fs.readFileSync('../早市横幅-744x166.png').toString('base64');
 const style=`
.sixth-banner{display:none}
.six .sixth-banner{position:relative;display:flex;align-items:center;gap:1cqw;width:calc(100% - 4.6cqw);height:10.6cqw;margin:0 2.3cqw 2cqw;padding:0 2.5cqw;color:#405b47;white-space:nowrap;text-align:left;font:400 3.02cqw/1 "PingFang SC",system-ui,sans-serif;border:.32cqw solid white;border-radius:3.2cqw;background:linear-gradient(#f3fff0,#e0f6dd);cursor:pointer}
.six .sixth-banner::before{content:"";position:absolute;inset:0 0 0 auto;width:30%;border-radius:inherit;background:url(data:image/png;base64,${art}) right center/auto 100% no-repeat;mask-image:linear-gradient(90deg,transparent,black 24%);pointer-events:none}
.six .sixth-banner::after{content:"";position:absolute;top:100%;left:18%;width:2.9cqw;height:2.9cqw;background:#e0f6dd;border-right:.32cqw solid white;border-bottom:.32cqw solid white;transform:translateY(-54%) rotate(45deg);pointer-events:none}
.sixth-banner strong{position:relative;font-size:3.55cqw;color:#203226}
.sixth-banner span{position:relative}
.sixth-banner em{font-style:normal;color:#16713c}
.six.sixth-scrolled .sixth-banner,.six:not(.sixth-recommended) .sixth-banner{display:none}
`;
 const behavior=`
const sixthBanner=q('.sixth-banner');
sixthBanner.onclick=()=>select(1);
let sixthPointer=null;
function setSixthScroll(up){
 if(mode===5&&active===0)root.classList.toggle('sixth-scrolled',up);
}
home.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&Math.abs(e.deltaY)>4)setSixthScroll(e.deltaY>0);
},{passive:true});
home.addEventListener('pointerdown',e=>{
 if(mode===5&&active===0&&e.isPrimary)sixthPointer={id:e.pointerId,x:e.clientX,y:e.clientY};
},{capture:true});
home.addEventListener('pointermove',e=>{
 if(sixthPointer?.id!==e.pointerId)return;
 const dx=e.clientX-sixthPointer.x,dy=e.clientY-sixthPointer.y;
 if(Math.abs(dy)<28||Math.abs(dy)<=Math.abs(dx))return;
 setSixthScroll(dy<0);
 sixthPointer=null;
},{capture:true});
for(const event of ['pointerup','pointercancel'])home.addEventListener(event,()=>{sixthPointer=null},{capture:true});
`;
 return home
  .replace('</style>',()=>style+'</style>')
  .replace('<nav', '<button type="button" class="sixth-banner"><strong>叮咚<em>早市</em>开市啦</strong><span>每天早上，来挑当季鲜菜</span></button><nav')
  .replace('function select(i){',"function select(i){root.classList.toggle('sixth-recommended',i===0);")
  .replace('mode=index;configureFourth(mode>=3);',"mode=index;root.classList.toggle('six',mode===5);root.classList.remove('sixth-scrolled');sixthPointer=null;configureFourth(mode>=3);")
  .replace('const guide=document.createElement', 'if(mode===5)return;\n const guide=document.createElement')
  .replace('[0,1,2,3,4].includes','[0,1,2,3,4,5].includes')
  .replace('</script>',()=>behavior+'</script>');
}

fs.writeFileSync('home.html',addSixth(require('./fourth.cjs')(s)))
let page=read('../compare-shell').replace(/ data-src=".*?"/g,'').replace('function show(index){',`let current=0,ready=false;
function restart(){preview.contentWindow.postMessage(current,'*')}
preview.onload=()=>{ready=true;restart()};
preview.src='home.html?v=31';
function show(index){
 current=index;`).replace('preview.src=tab.dataset.src;','if(ready)restart();')
page=page.replace('repeat(5,minmax(0,1fr))','repeat(6,minmax(0,1fr))')
 .replace('弧线掉落</button></nav>','弧线掉落</button>\n<button role="tab"><small>方案六</small>上滑收起</button></nav>')
 .replace('#[1-5]','#[1-6]')
fs.writeFileSync('index.html',page)
