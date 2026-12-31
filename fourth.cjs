const fs=require('fs')
module.exports=s=>{
const img=f=>'url(data:image/png;base64,'+fs.readFileSync('../'+f).toString('base64')+')'
const css=`
.four.shining .track article:first-child{background-image:${img('shine-home.png')}!important;background-position:center 72.621%}
.shining .notice{clip-path:inset(32.3cqw 0 0)}
.shining .viewport{top:25.77%}
.shining nav{top:21.8%;height:3.97%;background:linear-gradient(90deg,#e5ffe0,#dfffd9)}
.shining .channels button{padding-bottom:1.4cqw}
.shining .channels button[aria-current=true]::after{bottom:12%}
.notice{position:absolute;left:0;top:0;width:100%;height:21.82%;overflow:hidden;pointer-events:none}
.notice img{display:block;width:100%}
.notice button{position:absolute;pointer-events:auto;left:2.3077%;width:95.3846%;top:34.359cqw;height:10.77cqw;overflow:hidden;border-radius:3.08cqw;padding:0}
.notice button:after{content:'';position:absolute;inset:0 auto 0 0;width:30%;background:linear-gradient(110deg,#ffffff00 10%,#ffffff40 30%,#ffffffa8 44%,#ffffffde 50%,#ffffff88 57%,#ffffff40 70%,#ffffff00 90%);animation:sweep 1.6s .5s 1 both}
@keyframes sweep{0%{transform:translateX(-105%)}100%{transform:translateX(340%)}}
@media(prefers-reduced-motion:reduce){.notice button:after{display:none}}

.channels button.dawn-tab{isolation:isolate;z-index:2;overflow:visible}
.dawn-tab.lit::before{content:"";position:absolute;z-index:-1;left:50%;top:47%;width:13.3cqw;height:8.55cqw;box-sizing:border-box;border-radius:3.45cqw;border:.39cqw solid transparent;background:linear-gradient(white,white) padding-box,linear-gradient(30deg,#27ee7c,#84ffb1 58%,#c3ff71) border-box;box-shadow:inset 0 0 1cqw #79ff9066,0 .65cqw 1.25cqw #00853332,0 0 0 .18cqw white;transform:translate(-50%,-50%) scale(var(--pulse));opacity:var(--shine)}
.dawn-tab.badged::before{content:"开市啦";position:absolute;left:65%;top:7%;display:grid;place-items:center;width:7.45cqw;height:2.82cqw;color:white;background:#ff3434;border:.19cqw solid white;border-radius:2cqw 2cqw 2cqw .52cqw;font:600 1.98cqw/1 "PingFang SC",sans-serif;transform-origin:0 100%;animation:marketBadge 1050ms ease-in-out both;pointer-events:none}
@keyframes marketBadge{
 0%{opacity:0;transform:scale(.1)}
 17%{opacity:1;transform:scale(1.07)}
 24%,43%,63%,84%,100%{opacity:1;transform:scale(1) rotate(0deg)}
 34%{transform:rotate(-6deg)}
 53%{transform:rotate(4deg)}
 74%{transform:rotate(-4deg)}
 92%{transform:rotate(2deg)}
}
.four .track article:first-child{background-image:${img('four-base.png')}!important;background-position:center 66.4%}
.four .track .dawn{background-size:100% auto;background-repeat:no-repeat;background-image:${img('morning-channel.png')}}
.four .track .dawn{background-position:center 66.935484%}
.four header::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background:#ffffb6 var(--address,none) left 15.384615cqw / 46.153846% auto no-repeat;opacity:0;transition:opacity .28s ease}
.four.morning header::before{opacity:1}
.four header .fixed-search,.four header .header-icon{z-index:2}
.four nav{z-index:2}
.four article:nth-child(4)::after{display:none}
.four article:nth-child(5){background:#0d5135 center 66.936% /100% auto no-repeat}
.four .channels .sticky-first{position:sticky;left:0;z-index:1}
.four:not(.quality) .sticky-first{background:#efffe9}
.guide{position:absolute;inset:0 0 auto;height:33.59cqw;z-index:10;overflow:visible;pointer-events:none}
.guide:before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(255,255,255,1) 0%,rgba(255,255,255,.3) 100%);opacity:var(--wash,0)}
.callout{position:absolute;left:8cqw;top:10.6cqw;width:74.2cqw;height:18.2cqw;transform-origin:17% 113%;filter:drop-shadow(0 1cqw 1.3cqw #24480836);opacity:0}
.callout:before{content:"";position:absolute;inset:-.8cqw calc(3cqw + var(--cut,0%)) 1cqw 3cqw;border-radius:4cqw;background:linear-gradient(90deg,#ffcb39,#f1ff75);transform:rotate(-1.6deg)}
.callout:after{content:"";position:absolute;left:14.8%;top:99%;opacity:var(--tip,1);width:6cqw;height:2.8cqw;background:#349e31;clip-path:polygon(0 0,100% 0,53% 95%,45% 97%,30% 36%,20% 12%)}
.fresh{position:absolute;inset:0 var(--cut,0%) 0 0;border-radius:4.6cqw;background:linear-gradient(110deg,#278834,#46b833 58%,#cef444);overflow:hidden;color:white;font-family:"PingFang SC",sans-serif}
.fresh:before{content:"";position:absolute;inset:0 auto 0 0;width:74.2cqw;background:${img('早市横幅-744x166.png')} right center/auto 100% no-repeat;mask-image:linear-gradient(90deg,transparent 56%,black 72%)}
.fresh b,.fresh span{position:absolute;left:4.2cqw;line-height:1.2;white-space:nowrap}
.fresh b{top:2.2cqw;font-size:5.65cqw;font-weight:800;-webkit-text-stroke:.12cqw}
.fresh span{top:10.7cqw;font-size:3.5cqw;font-weight:600;color:#fffec7;display:flex}
.fresh span i{display:block;font-style:normal;transform-origin:50% 62%;animation:letterPop 200ms ease-out both,glint 460ms ease-in-out both;animation-delay:calc(var(--n)*12ms),calc(340ms + var(--n)*72ms)}
@keyframes letterPop{
 0%{opacity:0;transform:scale(.12)}
 25%{opacity:1}
 48%{opacity:1;transform:scale(1.23)}
 78%{transform:scale(.97)}
 100%{opacity:1;transform:scale(1)}
}
@keyframes glint{0%,100%{color:#fffec7}50%{color:#ffeb60}}
`
return s.replace("q('header').append(gift,bell);",`
// Keep the address on the same pixel grid as the recommendation artwork.
const address=document.createElement('canvas');

address.width=360;address.height=48;
const ink=layers[0].ctx.getImageData(0,120,360,48);
for(let k=0;k<ink.data.length;k+=4){
 const tone=ink.data[k+1];
 const base=tone<70?26:76;
 ink.data[k+3]=255*(255-tone)/(255-base);
 ink.data[k]=ink.data[k+1]=ink.data[k+2]=base;
}
address.getContext('2d').putImageData(ink,0,0);
q('header').style.setProperty('--address','url('+address.toDataURL()+')');
q('header').append(gift,bell);`).replace('btn.onclick=()=>select(i)','btn.onclick=()=>select(buttons.indexOf(btn))')
.replace('paint(active);',"root.classList.toggle('morning',mode>=3&&active===1);syncNotice();paint(active);").replace('</style>',()=>css+'</style>')
.replace('function restart(index){',`
function syncNotice(){
 q('.notice')?.remove();
 const visible=mode===5&&active===0;
 root.classList.toggle('shining',visible);
 if(!visible)return;
 const panel=document.createElement('div');
 panel.className='notice';
 const art=document.createElement('img');
 art.alt='';art.draggable=false;
 art.src=getComputedStyle(q('article')).backgroundImage.slice(5,-2);
 const link=document.createElement('button');
 link.setAttribute('aria-label','叮咚早市开市啦，每天早上，来挑当季鲜菜');
 link.onclick=()=>select(1);
 panel.append(art,link);
 home.append(panel);
}
const dawn=document.createElement('article'),early=document.createElement('button');
early.className='dawn-tab';early.textContent='早市';early.onclick=()=>select(1);
dawn.className='dawn';dawn.setAttribute('aria-label','早市');
let guideFrame,guideTimer;
function clearGuide(){
 early.classList.remove('lit','badged');
 clearTimeout(guideTimer);cancelAnimationFrame(guideFrame);
 q('.guide')?.remove();
}
function playGuide(guide){
 early.classList.add('lit');
 const bubble=guide.firstElementChild;
 const smooth=value=>{
  const t=Math.min(1,Math.max(0,value));
  return t*t*(3-2*t);
 };
 const intro=400,holdEnd=3075,exit=mode===4?320:200,frameExit=310;
 let start;
 function draw(now){
  if(start===undefined)start=now;
  const time=now-start;
  const elapsed=time-intro;
  const after=elapsed-holdEnd-exit;
  if(after>=frameExit+55){clearGuide();early.classList.add('badged');return}
  const beat=smooth(Math.min(1,Math.max(0,elapsed/holdEnd)));
  let pulse=1+.045*Math.sin(beat*4*Math.PI);
  if(time<190)pulse=1.125*smooth(time/190);
  else if(time<305)pulse=1.125-.17*smooth((time-190)/115);
  else if(time<intro)pulse=.955+.045*smooth((time-305)/95);
  if(after>=0)pulse=1+.105*smooth(after/105)-1.105*smooth((after-105)/205);
  early.style.setProperty('--pulse',pulse);
  early.style.setProperty('--shine',smooth(time/95)*(1-smooth((after-170)/140)));
  if(elapsed<0||after>=0){
   if(after>=0&&guide.isConnected)guide.remove();
   guideFrame=requestAnimationFrame(draw);
   return;
  }
  if(!guide.isConnected)home.append(guide);
  const p=Math.max(0,(elapsed-holdEnd)/exit);
  const move=smooth(p);
  // Shrink to 20% before dropping. Fade throughout both phases.
  const drop=Math.max(0,2*p-1);
  const scale=mode===3?1-move:p<.5?1-.8*smooth(2*p):.2*(1-drop*drop);
  const angle=-2*(mode===3?scale:1-drop);
  let x=0,y=0;
  if(p>0){
   const tab=early.getBoundingClientRect(),box=guide.getBoundingClientRect();
   if(mode===3){
   // Keep the pointer just above the tab's hit area throughout the exit.
   const anchorX=box.width*(.08+.742*.17),anchorY=box.width*(.106+.182*1.13);
   x=(tab.left+tab.width/2-box.left-anchorX)*move;
   y=(tab.top-box.top-box.width*.008-anchorY)*move;
   }else{
   // Move the bubble center on a quadratic arc, landing on the live tab center.
   const dx=box.width*(.5-.17)*.742,dy=box.width*(.5-1.13)*.182;
   const a=-2*Math.PI/180;
   const startX=dx*Math.cos(a)-dy*Math.sin(a)-dx;
   const startY=dx*Math.sin(a)+dy*Math.cos(a)-dy;
   const endX=tab.left+tab.width/2-box.left-box.width*.451;
   const endY=tab.top+tab.height/2-box.top-box.width*.197;
   bubble.style.transformOrigin='50% 50%';
   const t=drop*drop*(2-drop);
   x=startX+(endX-startX)*t*(2-t);
   y=startY+(endY-startY)*t*t;
   }
  }
  const fadeIn=smooth(elapsed/180);
  const reveal=Math.min(1,elapsed/320);
  bubble.style.setProperty('--cut',84*(1-reveal)**2+'%');
  bubble.style.setProperty('--tip',smooth((elapsed-30)/85));
  guide.style.setProperty('--wash',fadeIn*(1-move));
  bubble.style.opacity=fadeIn*(mode===3?1-smooth((p-.36)/.64):1-p);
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
 if(mode===5)return;
 const guide=document.createElement('div');
 guide.className='guide';
 guide.innerHTML='<div class="callout"><div class="fresh"><b>叮咚早市开市啦</b><span>每天早上，来挑当季鲜菜</span></div></div>';
 const line=guide.querySelector('.fresh span');
 const copy=line.textContent;
 line.setAttribute('aria-label',copy);
 line.replaceChildren(...Array.from(copy,(char,n)=>{
  const glyph=document.createElement('i');
  glyph.textContent=char;
  glyph.style.setProperty('--n',n);
  glyph.setAttribute('aria-hidden','true');
  return glyph;
 }));
 guideTimer=setTimeout(()=>playGuide(guide),500);
}
function restart(index){`)
.replace('mode=index;', 'mode=index;configureFourth(mode>=3);')
.replace('[0,1,2].includes','[0,1,2,3,4,5].includes')
.replace("toggle('second',mode===1)","toggle('second',mode===1||mode>=3)")
.replace("if(mode===1)home.append","if(mode===1||mode>=3)home.append")
.replace("entry.textContent=mode===1?", "entry.textContent=(mode===1||mode>=3)?")
.replace('heads.forEach((h,i)=>','if(mode>=3)p=Math.max(0,p-1);heads.forEach((h,i)=>')
.replace('active===3||active===4','mode>=3?(active===4||active===5):(active===3||active===4)')
.replace("toggle('ranking',active===4)","toggle('ranking',active===(mode>=3?5:4))")
.replace("function select(i){","function select(i){if(mode>=3&&i!==0)clearGuide();")
.replace('function openAI(){','function openAI(){clearGuide();')
.replace('if(mode!==1){if(gesture.body','if(mode>=3)return;else if(mode!==1){if(gesture.body')
.replace('const showAI=',"if(mode>=3){const b=buttons[active];rail.scrollTo({left:active<3?0:b.offsetLeft-width/2+b.offsetWidth/2,behavior:'smooth'});return}const showAI=")
}
