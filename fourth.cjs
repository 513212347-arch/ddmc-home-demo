const fs=require('fs')
module.exports=s=>{
const img=f=>'url(data:image/png;base64,'+fs.readFileSync('../'+f).toString('base64')+')'
const css=`
.four .track article:first-child{background-image:${img('four-base.png')}!important;background-position:center 66.4%}
.four .track .dawn{background-size:cover;background-position:center 54%}
.four article:nth-child(4)::after{display:none}
.four article:nth-child(5){background:#0d5135 center 66.936% /100% auto no-repeat}
.four .channels .sticky-first{position:sticky;left:0;z-index:1}
.four:not(.quality) .sticky-first{background:#efffe9}
.guide{position:absolute;inset:0 0 auto;height:33.59cqw;z-index:10;overflow:visible;pointer-events:none}
.guide:before{content:"";position:absolute;inset:0;background:linear-gradient(white 17%,#ffffffed 53%,#ffffff38);opacity:var(--wash,0)}
.callout{position:absolute;left:6.8cqw;top:11.4cqw;width:74.2cqw;height:18.2cqw;transform-origin:17% 113%;filter:drop-shadow(0 1cqw 1.3cqw #24480836);opacity:0}
.callout:before{content:"";position:absolute;inset:-.8cqw 3cqw 1cqw 3cqw;border-radius:4cqw;background:linear-gradient(90deg,#ffcb39,#f1ff75);transform:rotate(-1.6deg)}
.callout:after{content:"";position:absolute;left:14.8%;top:99%;width:6cqw;height:2.8cqw;background:#349e31;clip-path:polygon(0 0,100% 0,53% 95%,45% 97%,30% 36%,20% 12%)}
.fresh{position:absolute;inset:0;border-radius:4.6cqw;background:linear-gradient(110deg,#278834,#46b833 58%,#cef444);overflow:hidden;color:white;font-family:"PingFang SC",sans-serif}
.fresh:before{content:"";position:absolute;inset:0;background:${img('早市横幅-744x166.png')} right center/auto 100% no-repeat;mask-image:linear-gradient(90deg,transparent 56%,black 72%)}
.fresh b,.fresh span{position:absolute;left:4.2cqw;line-height:1.2;white-space:nowrap}
.fresh b{top:2.2cqw;font-size:5.65cqw;font-weight:800;-webkit-text-stroke:.12cqw}
.fresh span{top:10.7cqw;font-size:3.5cqw;font-weight:600;color:#fffec7;animation:letters .38s .84s steps(11,end) both,glint 1.4s 1.32s both}
@keyframes letters{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes glint{0%,100%{color:#fffec7}50%{color:#ffeb60}}
`
return s.replace(".art{background-image:",".art,.four .track .dawn{background-image:").replace('</style>',()=>css+'</style>')
.replace('function restart(index){',`
const dawn=document.createElement('article'),early=document.createElement('button');
early.textContent='早市';early.onclick=()=>select(1);
dawn.className='dawn';dawn.setAttribute('aria-label','早市');
let guideFrame;
function clearGuide(){
 cancelAnimationFrame(guideFrame);
 q('.guide')?.remove();
}
function playGuide(guide){
 const bubble=guide.firstElementChild;
 const keys=[[0,.04,-16,0],[405,.04,-16,0],[541,.91,-4,1],[642,1.035,4,1],[845,.99,-3,1],[1080,1,-2,1]];
 let last,elapsed=0;
 function draw(now){
  elapsed+=Math.min(40,now-(last??now));last=now;
  if(elapsed>=3880){clearGuide();return}
  let scale=1,angle=-2,alpha=1,x=0,y=0;
  if(elapsed<1080){
   const idx=keys.findIndex(k=>k[0]>elapsed);
   const a=keys[idx-1],b=keys[idx],t=(elapsed-a[0])/(b[0]-a[0]);
   const ease=t*t*(3-2*t);
   [scale,angle,alpha]=[1,2,3].map(i=>a[i]+(b[i]-a[i])*ease);
  }
  const p=Math.max(0,(elapsed-3075)/805);
  if(p>0){
   const tab=early.getBoundingClientRect(),box=guide.getBoundingClientRect();
   const anchorX=box.width*(.068+.742*.17),anchorY=box.width*(.114+.182*1.13);
   const move=p*p*(2-p);
   scale=1-move;
   angle=-2*scale;
   x=(tab.left+tab.width/2-box.left-anchorX)*move;
   y=(tab.top+tab.height/2-box.top-anchorY)*move;
   const center=Math.min(1,p/.83);
   const travel=move+(1-move)*center**5;
   x-=(travel-move)*box.width*(.068+.742*.5-(tab.left+tab.width/2-box.left)/box.width);
   y-=(travel-move)*box.width*(.114+.182*.5-(tab.top+tab.height/2-box.top)/box.width);
   alpha=1-Math.max(0,(p-.72)/.28);
  }
  guide.style.setProperty('--wash',Math.min(1,elapsed/335)*(1-p));
  bubble.style.opacity=alpha;
  bubble.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+scale+')';
  guideFrame=requestAnimationFrame(draw);
 }
 guideFrame=requestAnimationFrame(draw);
}
function configureFourth(on){
 clearGuide();
 root.classList.toggle('four',on);
 if(buttons[1]===early){
  buttons.splice(1,1);names.splice(1,1);early.remove();dawn.remove()
 }
 if(!on)return;
 names.splice(1,0,'早市');buttons.splice(1,0,early);
 buttons[0].after(early);q('article').after(dawn);
 const guide=document.createElement('div');
 guide.className='guide';
 guide.innerHTML='<div class="callout"><div class="fresh"><b>叮咚早市开市啦</b><span>每天早上，来挑当季鲜菜</span></div></div>';
 home.append(guide);
 playGuide(guide);
}
function restart(index){`)
.replace('mode=index;', 'mode=index;configureFourth(mode===3);')
.replace('[0,1,2].includes','[0,1,2,3].includes')
.replace("toggle('second',mode===1)","toggle('second',mode===1||mode===3)")
.replace("if(mode===1)home.append","if(mode===1||mode===3)home.append")
.replace("entry.textContent=mode===1?", "entry.textContent=(mode===1||mode===3)?")
.replace('heads.forEach((h,i)=>','if(mode===3)p=Math.max(0,p-1);heads.forEach((h,i)=>')
.replace('active===3||active===4','mode===3?(active===4||active===5):(active===3||active===4)')
.replace("toggle('ranking',active===4)","toggle('ranking',active===(mode===3?5:4))")
.replace("function select(i){","function select(i){if(mode===3&&i!==0)clearGuide();")
.replace('function openAI(){','function openAI(){clearGuide();')
.replace('if(mode!==1){if(gesture.body','if(mode===3)return;else if(mode!==1){if(gesture.body')
.replace('const showAI=',"if(mode===3){const b=buttons[active];rail.scrollTo({left:active<3?0:b.offsetLeft-width/2+b.offsetWidth/2,behavior:'smooth'});return}const showAI=")
}
