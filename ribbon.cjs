module.exports = html => html.replace('</style>', `</style><style>
.guide.sunrise{animation:mistIn .22s both;--wash:1}
@keyframes mistIn{from{opacity:0}to{opacity:1}}
.sunrise .ticket{position:absolute;left:-4cqw;top:8.8cqw;width:95cqw;height:18.6cqw;transform:rotate(-5deg);animation:flyIn .32s .23s cubic-bezier(.16,.66,.29,1) both;pointer-events:auto;color:#132c17;font-family:"PingFang SC",sans-serif;padding:0;overflow:visible}
@keyframes flyIn{from{transform:translate(-103%,39%) rotate(-5deg)}to{transform:translate(0,0) rotate(-5deg)}}
.ticket .paper{position:absolute;inset:0;overflow:hidden;border-radius:0 5cqw 7cqw 0;background:linear-gradient(110deg,#ffcb21,#ffeb48 50%,#fffa92);box-shadow:inset 0 0 .6cqw white,0 1cqw 3cqw #e8b70047}
.paper:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse,#fff9 0,transparent 60%) 0 0/3cqw 3cqw;opacity:.32;mask-image:linear-gradient(90deg,black,transparent 44%,black)}
.ticket .paper:after{content:"";position:absolute;inset:0 auto 0 0;width:41%;background:linear-gradient(105deg,transparent,#ffffffe6,transparent);animation:flashAcross .5s .51s linear both}
@keyframes flashAcross{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
.ticket strong,.ticket span{position:absolute;left:27%;white-space:nowrap;line-height:1.1;transform:skew(-7deg);font-weight:900}
.ticket strong{top:12%;font-size:5.45cqw;letter-spacing:-.16cqw;text-shadow:.07cqw 0}
.ticket strong:before{content:"";position:absolute;bottom:-3%;right:-4%;width:51%;height:19%;background:#39ea98;z-index:-1;border-radius:100%;transform:rotate(-2deg)}
.ticket span{top:55%;font-size:3.65cqw;letter-spacing:.04cqw}
.ticket em{color:#ed5815;font-style:normal}
.ticket .radish{position:absolute;width:23cqw;aspect-ratio:1;left:4%;top:-19%;filter:drop-shadow(0 .55cqw .45cqw #9c4c143d);animation:announce 1.1s .55s ease-in-out infinite}
.radish img{position:absolute;inset:0;width:100%;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 55%,26% 54%,26% 28%,0 28%)}
.radish img.wave{clip-path:polygon(0 28%,26.7% 28%,26.7% 54%,0 54%);transform-origin:26% 49%;animation:hello .55s .54s ease-in-out infinite}
.radish svg{position:absolute;left:87%;top:19%;width:13%;animation:call .55s .55s ease-out infinite}
@keyframes call{from{opacity:0;transform:translate(-20%,20%) scale(.6)}40%{opacity:1}to{opacity:0;transform:translate(20%,-20%)}}
@keyframes hello{25%{transform:rotate(13deg)}75%{transform:rotate(-9deg)}}
@keyframes announce{50%{transform:translateY(-.65cqw) rotate(-6deg)}}

.ticket .sun{position:absolute;width:12cqw;right:5%;top:17%;transform:rotate(16deg)}
.ticket i{position:absolute;left:var(--x);top:var(--y);width:1.25cqw;aspect-ratio:1;background:#ffcf12;box-shadow:0 0 1cqw #ffce00;animation:twinkle 1s var(--t) alternate infinite}
@keyframes twinkle{from{opacity:.25;transform:scale(.45)}to{opacity:1;transform:rotate(135deg)}}
.ticket:before,.ticket:after{content:"";position:absolute;left:29%;top:-6%;width:34%;height:.45cqw;background:linear-gradient(90deg,transparent,#ffcb14);border-radius:2cqw}
.ticket:after{top:105%;left:8%;width:23%}
.sunrise.leaving::before{animation:mistOut .26s ease-out both}
@keyframes mistOut{from{opacity:1}to{opacity:0}}
.sunrise.leaving .ticket{animation:guideAway .26s ease-in both;transform-origin:26.32% 100%;pointer-events:none}
@keyframes guideAway{from{transform:translate(.725cqw,1.996cqw) rotate(-5deg);opacity:1}to{transform:rotate(-5deg) scale(.14);opacity:0}}
.shown-frame{animation:frameIn .36s cubic-bezier(.2,.8,.3,1.5)}
@keyframes frameIn{from{transform:scale(.5)}to{transform:scale(1)}}
</style>`).replace('function configureFourth(on){',`
function sunriseGuide(){
 const guide=document.createElement('div');
 guide.className='guide sunrise';
 guide.innerHTML='<button class="ticket" aria-label="叮咚早市开市啦，进入早市"><div class="paper"><strong>叮咚早市开市啦</strong><span>每天早上，来挑<em>当季鲜菜</em></span></div>'+
 '<div class="radish" aria-hidden="true"><img alt="" src="data:image/png;base64,${require("fs").readFileSync(__dirname+"/dingdong-ip.png").toString("base64")}"><svg viewBox="0 0 30 30"><path d="M4 12L7 2M12 18L24 8M17 26L28 24" stroke="#ff8215" stroke-width="4" stroke-linecap="round"/></svg></div>'+
 '<svg class="sun" viewBox="0 0 72 54"><path d="M12 44a24 24 0 0 1 48 0" fill="#ff9415"/><path d="M5 44H67M36 4V12M14 10L19 17M58 10L53 17M4 26L10 29M68 26L62 29" stroke="#ffaf13" stroke-width="6" stroke-linecap="round"/></svg>'+
 '<i style="--x:9%;--y:-16%;--t:.1s"></i><i style="--x:96%;--y:104%;--t:.4s"></i><i style="--x:102%;--y:67%;--t:.7s"></i></button>';
 const hand=guide.querySelector('.radish img').cloneNode();
 hand.className='wave';
 guide.querySelector('.radish').prepend(hand);
 guide.firstElementChild.onclick=()=>select(1);
 early.style.setProperty('--pulse',1);
 early.style.setProperty('--shine',1);
 early.classList.add('lit','shown-frame');
 home.append(guide);
 guideTimer=setTimeout(()=>{
  guide.classList.add('leaving');
  guideTimer=setTimeout(()=>{clearGuide();early.classList.add('badged')},260);
 },3100);
}
function configureFourth(on){`).replace("early.classList.remove('lit','badged')","early.classList.remove('lit','badged','shown-frame')").replace('if(mode===5)return;', 'if(mode===5||mode===7)return; if(mode===6){guideTimer=setTimeout(sunriseGuide,500);return}').replace('[0,1,2,3,4,5].includes','[0,1,2,3,4,5,6].includes')
