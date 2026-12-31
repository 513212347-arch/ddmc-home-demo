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
fs.writeFileSync('home.html',require('./ribbon.cjs')(require('./fourth.cjs')(s)))
let page=read('../compare-shell').replace(/ data-src=".*?"/g,'').replace('function show(index){',`let current=0,ready=false;
function restart(){preview.contentWindow.postMessage(current,'*')}
preview.onload=()=>{ready=true;restart()};
preview.src='home.html?v=42';
function show(index){
 current=[0,1,2,3,4,6,5][index];`).replace('preview.src=tab.dataset.src;','if(ready)restart();')
fs.writeFileSync('index.html',page)
fs.copyFileSync('../morning-demo.html','morning-demo.html')
