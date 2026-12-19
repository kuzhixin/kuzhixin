/* 枯枝信 · home (lock + desk) */
(function(){
const $=id=>document.getElementById(id),p2=v=>String(v).padStart(2,'0');
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem('yl_'+k))??d}catch(_){return d}},SV=(k,v)=>localStorage.setItem('yl_'+k,JSON.stringify(v));
const CN=()=>(typeof S!=='undefined'&&S.char)||'温迟';
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const css=`
#pager,#ui{display:none!important}
html,body{background:#f1f0ed!important}
#kz{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);overflow:hidden;background:#f1f0ed;color:#1b1b1b;z-index:2;font-family:var(--serif);user-select:none;-webkit-user-select:none;touch-action:none}
#kz:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#kz .sm{position:absolute;border-radius:50%;background:radial-gradient(rgba(120,120,125,.22),transparent 65%);filter:blur(18px);pointer-events:none;animation:smk 14s ease-in-out infinite alternate}
@keyframes blink{50%{opacity:.35}}
@keyframes smk{to{transform:translate(18px,-14px) scale(1.15);opacity:.6}}
#kz .ab{position:absolute;transition:all .9s cubic-bezier(.2,.8,.2,1)}
#kz .itl{font-family:"Didot","Bodoni 72","Cormorant Garamond","Times New Roman",serif;font-style:italic}
#kz .clk{color:#232a6e;line-height:1;letter-spacing:-1px}
#kz .fg{font-family:"Didot","Times New Roman",serif;font-style:italic;color:#a5a4a2;font-size:1.6vw;white-space:nowrap}
#kz .hrt{position:absolute;left:50.5%;top:53.5%;width:27.5%;opacity:.88;transform:translate(-50%,-50%);animation:beat 2.6s ease-in-out infinite;pointer-events:none}
@keyframes beat{0%,100%{transform:translate(-50%,-50%) scale(1)}8%{transform:translate(-50%,-50%) scale(1.035)}16%{transform:translate(-50%,-50%) scale(1)}24%{transform:translate(-50%,-50%) scale(1.02)}}
#kz svg.base{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#kz .eye{left:59.3%;top:15.6%;width:29.6%;padding:.8vw;border:1px solid #444;background:#f6f6f4}
#kz .eye img{display:block;width:100%;filter:grayscale(1) contrast(1.1)}
#kz .eye i{position:absolute;right:-6.5%;bottom:-30%;width:35%;height:52%;border:1px solid #9a3a43}
#kz .pg{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .55s ease}
#kz.desk .pg.on{opacity:1}#kz.desk .pg.on>*{pointer-events:auto}
#kz .nd{position:absolute;width:0;height:0;opacity:0;transform:translateY(8px);transition:opacity .6s,transform .6s;cursor:pointer}
#kz.desk .pg.on .nd{opacity:1;transform:none}
#kz .nd .nc{position:absolute;left:-.85vw;top:-.85vw;width:1.7vw;height:1.7vw;border-radius:50%;border:1px solid #1b1b1b;background:#f1f0ed;box-sizing:border-box}
#kz .nd .nq{position:absolute;width:1.3vw;height:1.3vw;background:#1b1b1b;left:1.7vw;top:-3.4vw}
#kz .nd .nq.n{background:#2a3170}
#kz .nd .nl{position:absolute;left:2vw;top:-2.2vw;white-space:nowrap;padding:1vw 1.5vw 1vw 0}
#kz .nd.L .nl{left:auto;right:.2vw;top:-.6vw}
#kz .nd b{display:block;font-weight:700;font-size:3vw;letter-spacing:.2vw;line-height:1.25}
#kz .nd .fg{font-size:1.55vw;margin-top:.3vw}
#kz .nd .ns{font-size:1.85vw;color:#8c8b88;margin-top:.5vw;letter-spacing:.1vw}#kz .nd .ns.r{color:#8a2a33}
#kz.desk .pg.on .nd .nc{animation:pop .5s ease both}
#kz .box.w{left:5.5%;top:30.2%;width:31.4%;height:16.7%;padding:2.2vw 2.6vw;box-sizing:border-box}
#kz .box.w b{font-size:4.6vw;margin:.8vw 0 1.6vw}
#kz .mi{font-size:2.15vw;color:#333;display:flex;align-items:center;gap:1.4vw;margin:0 0 1.5vw;transition:color .3s}
#kz .mi .cb{width:2.1vw;height:2.1vw;border:1px solid #333;box-sizing:border-box;position:relative;flex-shrink:0}
#kz .mi.d{color:#aaa;text-decoration:line-through}#kz .mi.d .cb{border-color:#8a2a33}
#kz .mi.d .cb:after{content:"";position:absolute;left:.55vw;top:-.25vw;width:.7vw;height:1.4vw;border:solid #8a2a33;border-width:0 1.5px 1.5px 0;transform:rotate(40deg)}
#kz .dtx{font-size:2.05vw;line-height:2.15;color:#333;letter-spacing:.1vw}
#kz .cur{display:inline-block;width:1px;height:2.3vw;background:#333;vertical-align:-.4vw;margin-left:1px;animation:blink 1s step-end infinite}
#kz .sq{position:absolute;left:28.75%;top:43.7%;width:10.1%;height:4.7%;border:1px solid #dcbcbf;pointer-events:none!important}
#kz .dots{left:0;right:0;top:94.6%;display:flex;justify-content:center;gap:1.6vw}
#kz .dots i{width:1.1vw;height:1.1vw;border-radius:50%;background:#c3c2bf;transition:background .4s}#kz .dots i.on{background:#8a2a33}
#kz .box{position:absolute;left:6.5%;top:32.8%;width:24%;height:8.4%;padding:1.6vw 1.8vw;border:1.2px solid #8a2a33;background:rgba(245,244,241,.85);opacity:0;transition:opacity .6s .5s;pointer-events:none;cursor:pointer}
#kz.desk .pg.on .box{opacity:1;pointer-events:auto}
#kz .box b{display:block;font-size:4.8vw;font-weight:700;letter-spacing:.3vw;margin:.4vw 0 .2vw;line-height:1.1}
#kz .box .fg{color:#8a2a33;font-size:1.55vw}
#kz .lk{transition:opacity .6s}
#kz.desk .lk{opacity:0!important;pointer-events:none;animation-play-state:paused}
#kz .dk{opacity:0;transition:opacity .8s .3s;pointer-events:none}
#kz.desk .dk{opacity:1;pointer-events:auto}
#kz .rq{display:inline-block;width:2.5vw;height:2.5vw;background:#7d1d27;vertical-align:-2px;margin-right:8px}
#kz .drop{position:absolute;width:6px;height:9px;pointer-events:none}
#kz .lines .ln{stroke:#c9c8c5;stroke-width:.7}
#kz .lines{opacity:0;transition:opacity .8s .2s}#kz.desk .lines{opacity:1}
#kz .arcA{transition:all .9s}
#kz .tap{position:absolute;width:46px;height:46px;border-radius:50%;border:1.2px solid rgba(138,42,51,.5);background:rgba(138,42,51,.08);pointer-events:none;transform:translate(-50%,-50%) scale(.4);opacity:0}
#kz .tap.go{animation:tp .6s ease-out}@keyframes tp{0%{opacity:1;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.2)}}

#kz .drw{stroke-dasharray:1;stroke-dashoffset:1;animation:drw 1.8s cubic-bezier(.6,0,.2,1) forwards}
#kz .drw.d2{animation-delay:.25s}#kz .drw.d3{animation-delay:.5s}
@keyframes drw{to{stroke-dashoffset:0}}
#kz .lines .ln{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s cubic-bezier(.6,0,.2,1)}
#kz.desk .lines .ln{stroke-dashoffset:0}
#kz .fin{opacity:0;animation:fin 1.1s ease forwards}
@keyframes fin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#kz .hrt{opacity:0;animation:hin 1.6s .3s ease forwards,beat 2.6s 1.9s ease-in-out infinite}
@keyframes hin{from{opacity:0;filter:blur(6px)}to{opacity:.88;filter:none}}
#kz .eye{clip-path:inset(0 100% 0 0);animation:eyeIn 1.2s .9s cubic-bezier(.7,0,.2,1) forwards}
@keyframes eyeIn{to{clip-path:inset(0 0 0 0)}}
#kz.desk .eye{opacity:0;transform:translateY(-8px)}
#kz .box{transform:scale(.96)}#kz.desk .box{transform:none;transition:opacity .6s .5s,transform .6s .5s}

@keyframes pop{0%{transform:scale(0)}70%{transform:scale(1.4)}100%{transform:scale(1)}}
.kp{opacity:0;transition:opacity .55s ease}.kp.open{opacity:1}.kp .kh,.kp .kb{opacity:0;transition:opacity .9s ease .35s}.kp.open .kh,.kp.open .kb{opacity:1}
.kp input.f{width:100%;border:0;border-bottom:1px solid #dcdad6;background:none;outline:none;font-family:var(--serif);font-size:16px;padding:10px 0;color:#1b1b1b;border-radius:0}
.kp .lb{display:block;font-size:10px;letter-spacing:2px;color:#999;margin-top:22px;font-family:'Helvetica Neue',sans-serif}
.kp .btn2{display:inline-block;margin-top:26px;padding:10px 0;border-bottom:1.2px solid #8a2a33;color:#8a2a33;font-size:14px;cursor:pointer}
.kp .lt,.kp .to,.kp .cap2{animation:fin .9s ease both}


.kp .calg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;margin-top:10px}
.kp .calg b{font-size:10px;color:#999;font-weight:400;padding:6px 0}
.kp .calg span{position:relative;padding:10px 0;font-size:14px;font-family:var(--it);font-style:italic}
.kp .calg span i{position:absolute;left:50%;bottom:3px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#8a2a33}
.kp .phg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:10px}.kp .phg figure{margin:0;border:1px solid #ccc;padding:6px;background:#f8f7f5}.kp .phg img{width:100%;display:block;aspect-ratio:1;object-fit:cover}.kp .phg figcaption{font-size:10px;color:#999;font-style:italic;margin-top:4px}
body.kt-sepia #kz,body.kt-sepia .kp{background:#ebe4d6}body.kt-sepia #kz .nd .nc{background:#ebe4d6}
body.kt-night #kz,body.kt-night .kp{background:#17181b;color:#d9d7d2}body.kt-night #kz .nd .nc{background:#17181b;border-color:#d9d7d2}body.kt-night #kz .nd .nq{background:#d9d7d2}body.kt-night #kz .box{background:rgba(30,30,34,.85)}body.kt-night .kp textarea,body.kt-night .kp input.f{color:#d9d7d2}body.kt-night #kz .mi,body.kt-night #kz .dtx{color:#bbb}body.kt-night #kz .mi .cb{border-color:#bbb}body.kt-night #kz .cur{background:#bbb}body.kt-night #kz .hrt{filter:invert(.85)}body.kt-night .kp h3,body.kt-night .kp .kh{color:#d9d7d2}body.kt-night .kp div[style*="border-top:1.3px solid #1b1b1b"]{border-color:#d9d7d2!important}

/* letter pages */
.kp{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:29;background:#f3f2ef;color:#1b1b1b;display:flex;flex-direction:column;font-family:var(--serif)}
.kp .kh{display:flex;justify-content:space-between;align-items:center;padding:calc(var(--st) + 12px) 22px 10px;font-size:15px}
.kp .kh span{cursor:pointer}.kp .kh .r{font-size:12px;letter-spacing:2px;color:#777}
.kp .kb{flex:1;overflow-y:auto;overflow-x:hidden;padding:24px 26px 40px;overscroll-behavior:contain}
.kp .to{font-weight:700;font-size:17px}
.kp textarea{width:100%;min-height:62vh;border:0;outline:none;resize:none;background:repeating-linear-gradient(transparent 0 35px,#dcdad6 35px 36px);line-height:36px;font-family:var(--serif);font-size:16px;color:#1b1b1b;caret-color:#8a2a33;margin-top:2px}
.kp .lt{line-height:36px;font-size:16px;background:repeating-linear-gradient(transparent 0 35px,#dcdad6 35px 36px);white-space:pre-wrap;word-break:break-word;margin-top:2px}
.kp .sg{text-align:right;font-family:"Didot","Times New Roman",serif;font-style:italic;color:#777;margin-top:10px}
.kp .it{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid #dcdad6;cursor:pointer;align-items:baseline}
.kp .it s{text-decoration:none;font-size:10px;letter-spacing:1px;color:#999;width:52px;flex-shrink:0;font-family:"Helvetica Neue",sans-serif}
.kp .it p{flex:1;min-width:0;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kp .it em{font-style:normal;font-size:10px;color:#8a2a33}
.kp .cap2{font-family:"Didot","Times New Roman",serif;font-style:italic;color:#999;font-size:13px}
.kp h3{font-weight:700;font-size:28px;letter-spacing:3px;margin:8px 0 18px}
.kp .grp{font-size:10px;letter-spacing:3px;color:#999;margin:26px 0 6px;font-family:"Helvetica Neue",sans-serif}
.kp .wait{color:#999;font-size:13px;margin-top:18px;font-style:italic}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---- letters store ---- */
let L=LS('letters',null);
if(!L){L=[{id:1,from:'him',text:'今晚又下雨了。\n路过街角那家便利店的时候，玻璃上都是水，我想起你说过，雨天的灯看起来像在哭。\n我没有带伞。\n慢慢写，不急。',ts:Date.now()-36e5,read:0}];SV('letters',L)}
const unread=()=>L.filter(x=>x.from==='him'&&!x.read).length;

/* ---- build home ---- */
const SL=[[51.8,29.1,0],[79,37.5,0],[82.5,56.2,0],[78,75,0],[48.2,81.2,0],[14.9,73.9,0],[11.1,55.2,0]];
const SLL=[[51.8,29.1,0],[83.3,37.4,1],[88.9,56.2,1],[81.5,75,0],[48.2,81.2,0],[14.9,73.9,0],[11.1,55.2,0]];
const sub=k=>({rings:()=>`${days()} 圈 · 最新 ${md(Date.now())}`,mem:()=>`她记得 ${LS('mem',MEM0()).length} 件事`,rain:()=>`第七场雨 · ${rainT()}`,cal:()=>`${md(Date.now())} · 回信日`,clock:()=>'停在 3:10',wb3:()=>`雾港 · ${((typeof WB!=='undefined')?WB:LS('wb',[])).length} 本`,town:()=>`${CN()} · 去旧邮局`,verse:()=>'寄不出的信，不会丢。',scenes:()=>`${LS('scenes',SC0()).filter(x=>!x.done).length} 幕未完`}[k]||(()=>''))();
const RED={rings:1,wb3:1};
const PAGES=[
 {sl:SL,n:[['世界书','03','lore','wb'],['角色','04','persona','set'],['信匣','05','archive','box',1],['圈','06','circle','circle'],['录','07','index','index'],['见面','08','meeting','meet',1],['日记','09','diary','diary']]},
 {sl:SLL,n:[['年轮','09','rings','rings',1],['记忆簿','10','memory','mem'],['雨声','11','now playing','rain'],['日历','12','calendar','cal',1],['时钟','13','clock','clock'],['相机','14','camera','cam'],['录音','15','voice','voice',1]]},
 {sl:SLL,n:[['世界书','17','lore','wb3',1],['雨镇','18','map','town'],['小诗','19','verse','verse'],['主题','20','theme','theme',1],['小剧场','21','scenes','scenes'],['收藏','22','saved','saved'],['设置','23','settings','settings',1]]}];
const md=ts=>{const d=new Date(ts);return p2(d.getMonth()+1)+'.'+p2(d.getDate())};
const days=()=>Math.max(1,Math.floor((Date.now()-new Date(((typeof S!=='undefined'&&S.start)||'2026-11-09')+'T00:00'))/864e5)+1);
const MEM0=()=>['你说雨天的灯像在哭','你不吃香菜','你写字时会咬笔','第一封信写了三遍','你怕打雷，但喜欢听雨','你说过想去看海','你的伞是灰蓝色的'];
const SC0=()=>[{t:'第一幕 · 便利店',x:'雨下得很大。他站在便利店门口，手里两把伞，一把是新的。',done:0},{t:'第二幕 · 旧邮局',x:'邮局只剩一个窗口亮着。他把信递进去，又要了回来。',done:0},{t:'第三幕 · 枯树',x:'那棵树又瘦了一点。他在树下站到雨停。',done:0}];
let rainOn=0,rainS=134;const rainT=()=>p2(Math.floor(rainS/60))+':'+p2(rainS%60);
const nodeH=(n,sl,i)=>{const [x,y,L]=sl[i];const s=sub(n[3]);return `<div class="nd ${L?'L':''}" data-k="${n[3]}" style="left:${x}%;top:${y}%;transition-delay:${.2+i*.07}s"><i class="nc"></i><i class="nq ${n[4]?'n':''}"></i><div class="nl"><b>${n[0]}</b><div class="fg">fig. ${n[1]} — ${n[2]}</div>${s?`<div class="ns ${RED[n[3]]?'r':''}" data-s="${n[3]}">${esc(s)}</div>`:''}</div></div>`};
const k=document.createElement('div');k.id='kz';
k.innerHTML=`
<div class="sm" style="left:20%;top:12%;width:55%;height:22%"></div><div class="sm" style="left:36%;top:4%;width:40%;height:18%;animation-delay:-5s"></div>
<svg class="base" id="kzs" preserveAspectRatio="none"></svg>
<img class="hrt" src="heart.png" alt="">
<div class="ab itl clk fin" id="kclk" style="left:6.5%;top:15.4%;font-size:13.5vw"></div>
<div class="ab lk fg fin" id="kf0" style="animation-delay:.5s;left:7.3%;top:24.8%;font-size:2.3vw">fig. 00 — the hour it rained</div>
<div class="ab dk" style="left:6.5%;top:8.3%;font-size:2.5vw"><span class="rq"></span><span class="itl" style="color:#555;font-size:2.6vw">· · · WITHERED</span><div style="font-weight:700;margin:.9vw 0 0 5.4vw;font-size:2.5vw">(枯枝信</div></div>
<div class="ab dk fg" id="kdate" style="left:72.3%;top:13.4%;font-size:1.7vw"></div>
<div class="ab lk fin" style="animation-delay:1.4s;left:6.5%;top:83.4%;font-size:2.4vw" id="kl1"><span class="rq"></span><span class="itl" style="color:#555;font-size:2.4vw">· · · <span id="kun">1</span> letter</span><div style="color:#8c8b88;margin:.9vw 0 0 4vw;font-size:2.2vw" id="kl2"></div></div>
<div class="ab lk fg" style="left:0;right:0;text-align:center;top:90.6%;font-size:1.9vw;animation:fin 1s 2s ease both,blink 2.4s 3s ease-in-out infinite">— swipe —</div>
<div class="pg on" data-p="0"><div class="box" data-k="letter"><div class="fg">fig. 02</div><b>信笺</b><div class="fg" id="kbu">2 unread</div></div>${PAGES[0].n.map((n,i)=>nodeH(n,SL,i)).join('')}</div>
<div class="pg" data-p="1"><div class="box w" data-k="memo"><div class="fg">fig. 16</div><b>备忘</b><div id="kmemo"></div></div><i class="sq"></i>${PAGES[1].n.map((n,i)=>nodeH(n,SLL,i)).join('')}</div>
<div class="pg" data-p="2"><div class="box w" data-k="diary"><div class="fg">fig. 24</div><b>日记</b><div class="dtx" id="kdtx"></div></div><i class="sq"></i>${PAGES[2].n.map((n,i)=>nodeH(n,SLL,i)).join('')}</div>
<div class="ab dk dots" id="kdots"><i class="on"></i><i></i><i></i></div>
<div class="tap" id="ktap"></div>`;
document.body.appendChild(k);
let PG=0;
function renderMemo(){const M=LS('memo',[{t:'给'+CN()+'回信',d:1},{t:'去看那棵枯树',d:0},{t:'写第七场雨',d:0}]);$('kmemo').innerHTML=M.slice(0,4).map((m,i)=>`<div class="mi ${m.d?'d':''}" data-mi="${i}"><span class="cb"></span>${esc(m.t)}</div>`).join('')}
function subs(){k.querySelectorAll('[data-s]').forEach(e=>e.textContent=sub(e.dataset.s))}
let typT=0;function typeDiary(){const D=LS('diary',[]);const t=(D.length?D[D.length-1].t:'今天那棵树，\n好像比昨天更瘦了。\n我还是没有拆信。').split('\n').slice(0,3).map(x=>x.slice(0,13)).join('\n');const el=$('kdtx');clearInterval(typT);let i=0;el.innerHTML='<span class="cur"></span>';
 typT=setInterval(()=>{i++;el.innerHTML=esc(t.slice(0,i)).replace(/\n/g,'<br>')+'<span class="cur"></span>';if(i>=t.length){clearInterval(typT);setTimeout(()=>{const c=el.querySelector('.cur');if(c)c.remove()},2400)}},140)}
function setPage(n){n=Math.max(0,Math.min(2,n));if(n===PG)return;const was=PG;PG=n;if(!was!==!n)drawBase();k.querySelectorAll('.pg').forEach(p=>p.classList.toggle('on',+p.dataset.p===n));k.querySelectorAll('#kdots i').forEach((d,i)=>d.classList.toggle('on',i===n));subs();if(n===2)setTimeout(typeDiary,500)}
renderMemo();
function drawBase(){const W=k.clientWidth,H=k.clientHeight,s=$('kzs');s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const cx=W*.5,cy=H*.53,R=W*.385,desk=k.classList.contains('desk');
 const arc=(r,a0,a1)=>{const p=a=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];const A=p(a0),B=p(a1);const lg=Math.abs(a0-a1)>Math.PI?1:0;return `M${A[0]} ${A[1]}A${r} ${r} 0 ${lg} 1 ${B[0]} ${B[1]}`};
 const rad=d=>d*Math.PI/180;
 let h=`<path pathLength="1" class="drw d3" d="${arc(W*.48,rad(178),rad(8))}" fill="none" stroke="#c6c5c2" stroke-width=".8"/><path pathLength="1" class="drw d2" d="${arc(W*.43,rad(160),rad(12))}" fill="none" stroke="#bdbcb9" stroke-width=".8"/><path pathLength="1" class="drw" d="${arc(R,rad(188),rad(-6))}" fill="none" stroke="#232a6e" stroke-width="1.6"/>`;
 const SS=PG?SLL:SL;h+=`<g class="lines">${SS.map((n,i)=>`<line class="ln" pathLength="1" style="transition-delay:${.15+i*.07}s" x1="${cx}" y1="${cy}" x2="${W*n[0]/100}" y2="${H*n[1]/100}"/>`).join('')}<line class="ln" pathLength="1" x1="${cx}" y1="${cy}" x2="${W*.22}" y2="${H*.39}" style="stroke:#c99"/></g>`;
 h+=`<line x1="0" y1="${H*.14}" x2="${W}" y2="${H*.89}" stroke="#7a7a7a" stroke-width="1" stroke-dasharray="14 9"/>`;
 s.innerHTML=h;k._line=[0,H*.14,W,H*.89]}
let drops=[];
function spawnDrop(){const [x0,y0,x1,y1]=k._line||[0,0,0,0];const d=document.createElement('div');d.className='drop';d.innerHTML='<svg viewBox="0 0 6 9" width="6" height="9"><path d="M3 0C3 3 0 5 0 6.5A3 3 0 0 0 6 6.5C6 5 3 3 3 0Z" fill="none" stroke="#666" stroke-width=".7"/></svg>';k.appendChild(d);
 const t0=performance.now(),dur=6000+Math.random()*3000,st=Math.random()*.3;
 const step=t=>{const p=st+(t-t0)/dur;if(p>1){d.remove();return}d.style.left=(x0+(x1-x0)*p-3)+'px';d.style.top=(y0+(y1-y0)*p-14)+'px';d.style.opacity=Math.min(1,(1-p)*3);requestAnimationFrame(step)};requestAnimationFrame(step)}
setInterval(()=>{if(document.visibilityState==='visible')spawnDrop()},1800);for(let i=0;i<3;i++)setTimeout(spawnDrop,i*500);

function tick(){const n=new Date();$('kclk').textContent=p2(n.getHours())+':'+p2(n.getMinutes());$('kdate').textContent=p2(n.getMonth()+1)+'.'+p2(n.getDate())+' · rain';
 const u=unread();$('kun').textContent=u;$('kl1').style.display=u?'':'none';$('kl2').textContent=CN()+' 寄来一封慢信';$('kbu').textContent=u+' unread';subs()}
function setDesk(on){k.classList.toggle('desk',on);const c=$('kclk');if(on){c.style.left='72%';c.style.top='9.3%';c.style.fontSize='6.6vw'}else{c.style.left='6.5%';c.style.top='15.4%';c.style.fontSize='13.5vw'}}
drawBase();tick();setInterval(tick,10000);addEventListener('resize',drawBase);
/* gestures: swipe up / tap on lock → desk ; swipe down on desk → lock */
let sy=0,sx=0,st0=0;
k.addEventListener('pointerdown',e=>{sy=e.clientY;sx=e.clientX;st0=Date.now()});
k.addEventListener('pointerup',e=>{const dy=e.clientY-sy,dx=e.clientX-sx;const desk=k.classList.contains('desk');
 if(!desk){if(dy<-40||(Math.abs(dy)<10&&Math.abs(dx)<10)){if(Math.abs(dy)<10&&e.target.closest('#kl1')){setDesk(true);setTimeout(()=>openLetter(),700);return}setDesk(true)}return}
 if(dy>70&&Math.abs(dx)<60){setDesk(false);return}
 if(Math.abs(dx)>50&&Math.abs(dy)<70){setPage(PG+(dx<0?1:-1));return}
 const mi=e.target.closest('[data-mi]');if(mi&&Math.abs(dy)<10){const M=LS('memo',[{t:'给'+CN()+'回信',d:1},{t:'去看那棵枯树',d:0},{t:'写第七场雨',d:0}]);M[+mi.dataset.mi].d^=1;SV('memo',M);renderMemo();return}
 const t=e.target.closest('[data-k]');if(t&&Math.abs(dy)<10){const tp=$('ktap');tp.style.left=e.clientX+'px';tp.style.top=e.clientY+'px';tp.classList.remove('go');void tp.offsetWidth;tp.classList.add('go');setTimeout(()=>go(t.dataset.k),300)}});

function go(key){
 ({letter:openLetter,box:openBox,diary:openDiary,wb:openWB,wb3:openWB,set:openRole,circle:openCircle,index:openLog,meet:openMeet,memo:openMemo,rings:openRings,mem:openMem,rain:openRain,cal:openCal,clock:openClock,cam:openCam,voice:openVoice,town:openTown,verse:openVerse,theme:openTheme,scenes:openScenes,saved:openSaved,settings:openSettings}[key]||(()=>{}))();
}
/* ---- page helper ---- */
function page(head,right,body,onR){const p=document.createElement('div');p.className='kp';p.innerHTML=`<div class="kh"><span data-c>‹ ${head}</span><span class="r" data-r>${right||''}</span></div><div class="kb">${body}</div>`;document.body.appendChild(p);requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('open')));
 p.querySelector('[data-c]').onclick=()=>{p.classList.remove('open');setTimeout(()=>p.remove(),520);tick()};if(onR)p.querySelector('[data-r]').onclick=()=>onR(p);return p}
const fmt=ts=>{const d=new Date(ts);return `${d.getFullYear()}.${p2(d.getMonth()+1)}.${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`};
function letterView(x){return `<div class="cap2">${x.from==='him'?'from '+CN():'to '+CN()} · ${fmt(x.ts)}</div><div class="to" style="margin-top:14px">${x.from==='him'?esc((typeof S!=='undefined'&&S.user&&S.user!=='你')?S.user:'你')+'：':esc(CN())+'：'}</div><div class="lt">${esc(x.text)}</div><div class="sg">— ${x.from==='him'?esc(CN()):'你'}</div>`}
function openLetter(){const un=L.filter(x=>x.from==='him'&&!x.read);un.forEach(x=>x.read=1);SV('letters',L);
 const pend=LS('pending',0);
 const body=`${un.map(x=>letterView(x)+'<div style="height:30px"></div>').join('')}${pend?`<div class="wait">上一封还在路上，他在写回信……</div>`:''}<div class="to" style="margin-top:${un.length?20:6}px">${esc(CN())}：</div><textarea id="kta" placeholder=""></textarea>`;
 const p=page('信笺','寄 · '+esc(CN()),body,sendLetter);const ta=p.querySelector('#kta');ta.value=LS('draft','');ta.oninput=()=>SV('draft',ta.value);if(!un.length)setTimeout(()=>ta.focus(),550)}
function sendLetter(p){const ta=p.querySelector('#kta');const v=ta.value.trim();if(!v){toast('信还是空的');return}
 L.push({id:Date.now(),from:'me',text:v,ts:Date.now(),read:1});SV('letters',L);SV('draft','');ta.value='';toast('寄出了 · 慢信要等一会儿');p.querySelector('[data-c]').click();reply(v)}
async function reply(v){if(typeof S==='undefined'||!S.key||!S.base){setTimeout(()=>toast('在「角色」里填好 API，他才能回信'),1600);return}
 SV('pending',1);const hist=L.slice(-8).map(x=>({role:x.from==='me'?'user':'assistant',content:x.text}));
 const sys=`你是${CN()}，正在和${S.user||'她'}互相写「慢信」。人设：${S.persona||''}\n世界设定：\n${typeof lore==='function'?lore(L.slice(-6).map(x=>x.text).join('\n')):''}\n他记得关于她的事：${LS('mem',MEM0()).join('；')}\n要求：写一封回信，像手写信，分几段，80到220字，克制、温柔、有细节；不要写称呼和落款，不要旁白。`;
 try{const r=await fetch(S.base.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.key},body:JSON.stringify({model:S.model||'gpt-4o-mini',messages:[{role:'system',content:sys},...hist],temperature:.9})});
  const j=await r.json();const t=(j.choices?.[0]?.message?.content||'').trim();if(!t)throw new Error(j.error?.message||'没有回信');
  const delay=20000+Math.random()*25000;setTimeout(()=>{L.push({id:Date.now(),from:'him',text:t,ts:Date.now(),read:0});SV('letters',L);SV('pending',0);tick();toast(CN()+' 寄来一封慢信')},delay)}
 catch(e){SV('pending',0);toast('信寄丢了 · '+String(e.message||e).slice(0,24))}}
function openBox(){const rows=L.slice().reverse().map(x=>`<div class="it" data-id="${x.id}"><s>${fmt(x.ts).slice(5,10)}</s><p>${x.from==='him'?'来信':'去信'} · ${esc(x.text.split('\n')[0])}</p>${x.from==='him'&&!x.read?'<em>未读</em>':''}</div>`).join('');
 const p=page('信匣','',`<div class="cap2">fig. 05 — archive</div><h3>信匣</h3><div style="border-top:1.3px solid #1b1b1b">${rows||'<p class="wait">还没有信。</p>'}</div>`);
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-id]');if(!r)return;const x=L.find(y=>y.id==r.dataset.id);x.read=1;SV('letters',L);viewLetter(x)})}
function openDiary(){const D=LS('diary',[]);const p=page('日记','记下',`<div class="cap2">fig. 09 — diary · ${fmt(Date.now()).slice(0,10)}</div><textarea id="kdi" style="min-height:30vh"></textarea><div class="grp">PAST · 过去的日记</div>${D.slice().reverse().map(x=>`<div class="it"><s>${fmt(x.ts).slice(5,10)}</s><p>${esc(x.t)}</p></div>`).join('')||'<p class="wait">还没有写过。</p>'}`,pp=>{const v=pp.querySelector('#kdi').value.trim();if(!v)return;D.push({t:v,ts:Date.now()});SV('diary',D);toast('记下了');pp.querySelector('[data-c]').click();setTimeout(openDiary,540)})}

function openWB(){const W=(typeof WB!=='undefined')?WB:LS('wb',[]);
 const p=page('世界书','＋ 写一页',`<div class="cap2">fig. 03 — lore</div><h3>世界书</h3><div style="border-top:1.3px solid #1b1b1b">${W.map((e,i)=>`<div class="it" data-i="${i}"><s>${p2(i+1)}</s><p style="${e.on?'':'opacity:.35'}">${esc(e.n)}</p><em style="color:#999">${esc(e.c||'')}${e.a?' · 常驻':''}</em></div>`).join('')||'<p class="wait">还没有设定。</p>'}</div><div class="grp">点开一页可以修改；「常驻」会一直写进他的记忆</div>`,()=>editWB(-1));
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(r)editWB(+r.dataset.i)})}
function editWB(i){const W=(typeof WB!=='undefined')?WB:LS('wb',[]);const e=i>=0?W[i]:{n:'',c:'其他',k:'',t:'',a:0,on:1};
 const p=page('世界书','收好',`<div class="cap2">fig. 03 — lore · no.${p2(i>=0?i+1:W.length+1)}</div><span class="lb">名</span><input class="f" id="wn" value="${esc(e.n)}" style="font-size:22px;font-weight:700"><span class="lb">唤起它的词 · 用逗号分开</span><input class="f" id="wk" value="${esc(e.k||'')}"><span class="lb">正文</span><textarea id="wt" style="min-height:34vh">${esc(e.t||'')}</textarea><div style="display:flex;gap:26px"><span class="btn2" id="wa">${e.a?'● 常驻':'○ 常驻'}</span><span class="btn2" id="wo">${e.on?'● 启用':'○ 启用'}</span>${i>=0?'<span class="btn2" id="wd" style="color:#999;border-color:#ccc">删掉</span>':''}</div>`,pp=>{
  const v={n:pp.querySelector('#wn').value.trim()||'无题',k:pp.querySelector('#wk').value.replace(/[，、\s]+/g,','),t:pp.querySelector('#wt').value,c:e.c||'其他',a:e.a,on:e.on};
  if(i>=0)Object.assign(W[i],v);else W.push({id:Date.now(),...v});SV('wb',W);toast('收好了');pp.querySelector('[data-c]').click();closeKP();setTimeout(openWB,600)});
 p.querySelector('#wa').onclick=ev=>{e.a=e.a?0:1;ev.target.textContent=e.a?'● 常驻':'○ 常驻'};p.querySelector('#wo').onclick=ev=>{e.on=e.on?0:1;ev.target.textContent=e.on?'● 启用':'○ 启用'};
 const d=p.querySelector('#wd');if(d)d.onclick=()=>{if(!confirm('删掉「'+e.n+'」？'))return;W.splice(i,1);SV('wb',W);p.querySelector('[data-c]').click();closeKP();setTimeout(openWB,600)}}
function closeKP(){document.querySelectorAll('.kp').forEach(x=>{x.classList.remove('open');setTimeout(()=>x.remove(),560)})}
function formPage(head,fig,title,F,after){const p=page(head,'保存',`<div class="cap2">${fig}</div><h3>${title}</h3>${F.map(f=>`<span class="lb">${f[1]}</span>${f[2]?`<textarea id="r_${f[0]}" style="min-height:22vh">${esc(S[f[0]]||'')}</textarea>`:`<input class="f" id="r_${f[0]}" ${f[0]==='key'?'type="password"':''} ${f[0]==='start'?'type="date"':''} value="${esc(S[f[0]]||'')}" placeholder="${f[0]==='base'?'https://api.openai.com/v1':f[0]==='model'?'gpt-4o-mini':''}">`}`).join('')}${after||''}`,pp=>{F.forEach(f=>S[f[0]]=pp.querySelector('#r_'+f[0]).value.trim());SV('set',S);tick();renderMemo();toast('已保存');pp.querySelector('[data-c]').click()});return p}
function openRole(){formPage('角色','fig. 04 — persona','角色',[['char','他的名字'],['persona','他是谁 · 人设',1],['user','你的名字'],['start','认识的那天']])}
function openSettings(){const p=formPage('设置','fig. 23 — settings','设置',[['base','API 地址'],['key','API Key'],['model','模型']],`<div><span class="btn2" id="rup">检查更新</span><span class="cap2" style="margin-left:16px">version ${typeof APP_VER!=='undefined'?APP_VER:''} · 自动更新已开启</span></div><div><span class="btn2" id="rex" style="color:#555;border-color:#bbb">导出全部数据</span></div>`);
 p.querySelector('#rup').onclick=()=>{if(typeof checkUpdate==='function')checkUpdate(true)};
 p.querySelector('#rex').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const kk=localStorage.key(i);if(kk.startsWith('yl_'))o[kk]=localStorage.getItem(kk)}const b=new Blob([JSON.stringify(o)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kuzhixin-'+fmt(Date.now()).slice(0,10)+'.json';a.click()}}
function openCircle(){const C=LS('circle',[{n:'你',r:'写信的人',d:'他每封信都在等的那个人'},{n:'老周',r:'发小',d:'唯一知道他在给谁写信的人'},{n:'沈薇',r:'过去',d:'很久没有联系了'}]);
 const p=page('圈','＋ 添一个人',`<div class="cap2">fig. 06 — circle</div><h3>圈</h3><div style="border-top:1.3px solid #1b1b1b">${C.map((c,i)=>`<div class="it" data-i="${i}" style="align-items:flex-start"><s>${p2(i+1)}</s><p style="white-space:normal"><b>${esc(c.n)}</b> <span class="cap2">${esc(c.r)}</span><br><span style="font-size:13px;color:#888">${esc(c.d)}</span></p></div>`).join('')}</div><div class="grp">${esc(CN())} 身边的人 · 点一下删掉</div>`,()=>{const n=prompt('名字');if(!n)return;const r=prompt('和他的关系')||'';const d=prompt('一句话')||'';C.push({n,r,d});SV('circle',C);closeKP();setTimeout(openCircle,600)});
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(!r)return;const c=C[+r.dataset.i];if(confirm('从圈里删掉「'+c.n+'」？')){C.splice(+r.dataset.i,1);SV('circle',C);closeKP();setTimeout(openCircle,600)}})}
function openLog(){const D=LS('diary',[]);const E=[...L.map(x=>({ts:x.ts,t:(x.from==='him'?'收到来信 · ':'寄出一封 · ')+x.text.split('\n')[0]})),...D.map(x=>({ts:x.ts,t:'日记 · '+x.t.split('\n')[0]})),{ts:new Date((S.start||'2026-11-01')+'T00:00').getTime(),t:'认识 '+CN()+' 的那天'}].sort((a,b)=>b.ts-a.ts);
 page('录','',`<div class="cap2">fig. 07 — index</div><h3>录</h3><div style="display:flex;gap:34px;margin-bottom:16px"><div><div style="font-size:30px" class="itl">${L.length}</div><div class="lb" style="margin:0">封信</div></div><div><div style="font-size:30px" class="itl">${D.length}</div><div class="lb" style="margin:0">篇日记</div></div><div><div style="font-size:30px" class="itl">${Math.max(1,Math.floor((Date.now()-new Date((S.start||'2026-11-01')+'T00:00'))/864e5)+1)}</div><div class="lb" style="margin:0">天</div></div></div><div style="border-top:1.3px solid #1b1b1b">${E.map(x=>`<div class="it"><s>${fmt(x.ts).slice(2,10)}</s><p>${esc(x.t)}</p></div>`).join('')}</div>`)}
function openMeet(){page('见面','',`<div class="cap2">fig. 08 — meeting</div><h3>见面</h3><p class="wait" style="margin-top:60px;text-align:center;line-height:2.2">这一页还空着。<br>等雨停的那天再写。</p>`)}

function reopen(f){closeKP();setTimeout(f,600)}
function openMemo(){const M=LS('memo',[{t:'给'+CN()+'回信',d:1},{t:'去看那棵枯树',d:0},{t:'写第七场雨',d:0}]);
 const p=page('备忘','＋ 记一件',`<div class="cap2">fig. 16 — memo</div><h3>备忘</h3><div style="border-top:1.3px solid #1b1b1b">${M.map((m,i)=>`<div class="it" data-i="${i}"><s>${m.d?'☑':'☐'}</s><p style="${m.d?'text-decoration:line-through;color:#aaa':''}">${esc(m.t)}</p><em data-x="${i}" style="color:#bbb">删</em></div>`).join('')}</div><div class="grp">点一下勾掉 · 桌面只显示前四件</div>`,()=>{const t=prompt('记一件事');if(!t)return;M.push({t,d:0});SV('memo',M);renderMemo();reopen(openMemo)});
 p.querySelector('.kb').addEventListener('click',e=>{const x=e.target.closest('[data-x]');const r=e.target.closest('[data-i]');if(x){M.splice(+x.dataset.x,1)}else if(r){M[+r.dataset.i].d^=1}else return;SV('memo',M);renderMemo();reopen(openMemo)})}
function openRings(){const n=days(),N=Math.min(n,60);let c='';for(let i=1;i<=N;i++){c+=`<circle cx="150" cy="150" r="${4+i*2.3}" fill="none" stroke="${i===N?'#8a2a33':'#9a9996'}" stroke-width="${i===N?1:.45}" opacity="${.35+.65*i/N}"/>`}
 const D=[...new Set(L.map(x=>fmt(x.ts).slice(0,10)))].reverse();
 page('年轮','',`<div class="cap2">fig. 09 — rings</div><h3>年轮</h3><svg viewBox="0 0 300 300" style="width:78%;display:block;margin:4px auto 10px">${c}</svg><p style="text-align:center" class="itl"><span style="font-size:34px">${n}</span> 圈</p><p class="wait" style="text-align:center">认识 ${esc(CN())} 的第 ${n} 天 · 一天长一圈</p><div class="grp">有信的日子</div><div style="border-top:1.3px solid #1b1b1b">${D.map(d=>`<div class="it"><s>${d.slice(5)}</s><p>${L.filter(x=>fmt(x.ts).startsWith(d)).length} 封信</p></div>`).join('')}</div>`)}
function openMem(){const M=LS('mem',MEM0());const p=page('记忆簿','＋ 让他记住',`<div class="cap2">fig. 10 — memory</div><h3>记忆簿</h3><p class="wait" style="margin-bottom:10px">${esc(CN())} 记得关于你的事，写信时会想起。</p><div style="border-top:1.3px solid #1b1b1b">${M.map((m,i)=>`<div class="it" data-i="${i}"><s>${p2(i+1)}</s><p>${esc(m)}</p></div>`).join('')}</div><div class="grp">点一下让他忘掉</div>`,()=>{const t=prompt('让他记住一件事');if(!t)return;M.push(t);SV('mem',M);subs();reopen(openMem)});
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(!r)return;if(confirm('让他忘掉这件事？')){M.splice(+r.dataset.i,1);SV('mem',M);subs();reopen(openMem)}})}
let AC=null,rainNode=null,rainTm=0;
function rainStart(){AC=AC||new (window.AudioContext||window.webkitAudioContext)();const len=AC.sampleRate*4,buf=AC.createBuffer(2,len,AC.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let b0=0,b1=0,b2=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b0=.997*b0+w*.029;b1=.985*b1+w*.032;b2=.95*b2+w*.048;d[i]=(b0+b1+b2+w*.02)*.6+(Math.random()<.0004?(Math.random()-.5)*1.4:0)}}
 const src=AC.createBufferSource();src.buffer=buf;src.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;const g=AC.createGain();g.gain.value=0;src.connect(f).connect(g).connect(AC.destination);src.start();g.gain.linearRampToValueAtTime(.55,AC.currentTime+2);rainNode={src,g};rainOn=1;clearInterval(rainTm);rainTm=setInterval(()=>{rainS++;subs();const t=document.getElementById('rtm');if(t)t.textContent=rainT()},1000)}
function rainStop(){if(rainNode){const {src,g}=rainNode;g.gain.linearRampToValueAtTime(0,AC.currentTime+1.2);setTimeout(()=>src.stop(),1300);rainNode=null}rainOn=0;clearInterval(rainTm)}
function openRain(){const p=page('雨声','',`<div class="cap2">fig. 11 — now playing</div><h3>第七场雨</h3><svg viewBox="0 0 300 160" style="width:100%;margin:20px 0">${Array.from({length:42},(_,i)=>`<line x1="${8+i*7}" y1="${80-((i*37)%29+6)}" x2="${8+i*7}" y2="${80+((i*37)%29+6)}" stroke="${i<14?'#8a2a33':'#9a9996'}" stroke-width="1.2"/>`).join('')}</svg><p class="itl" style="text-align:center;font-size:30px" id="rtm">${rainT()}</p><p style="text-align:center;margin-top:22px"><span class="btn2" id="rpl">${rainOn?'暂停':'播放'}</span></p><p class="wait" style="text-align:center;margin-top:30px">他说下雨的时候，就把这一段放给你听。</p>`);
 p.querySelector('#rpl').onclick=ev=>{if(rainOn){rainStop();ev.target.textContent='播放'}else{rainStart();ev.target.textContent='暂停'}}}
function openCal(dt){const now=new Date(),y=dt?dt[0]:now.getFullYear(),m=dt?dt[1]:now.getMonth();const first=new Date(y,m,1).getDay(),nd=new Date(y,m+1,0).getDate();
 const has=d=>L.some(x=>{const t=new Date(x.ts);return t.getFullYear()===y&&t.getMonth()===m&&t.getDate()===d});let c='';for(let i=0;i<first;i++)c+='<span></span>';
 for(let d=1;d<=nd;d++){const td=y===now.getFullYear()&&m===now.getMonth()&&d===now.getDate();c+=`<span data-d="${d}" style="${td?'border:1px solid #8a2a33;':''}">${d}${has(d)?'<i></i>':''}</span>`}
 const p=page('日历','',`<div class="cap2">fig. 12 — calendar</div><h3><span id="cpv" style="color:#bbb;padding-right:14px">‹</span>${y}.${p2(m+1)}<span id="cnx" style="color:#bbb;padding-left:14px">›</span></h3><div class="calg">${'日一二三四五六'.split('').map(x=>`<b>${x}</b>`).join('')}${c}</div><div class="grp">红点 · 有信的日子 · 今天是回信日</div><div id="cday"></div>`);
 p.querySelector('#cpv').onclick=()=>reopen(()=>openCal(m?[y,m-1]:[y-1,11]));p.querySelector('#cnx').onclick=()=>reopen(()=>openCal(m<11?[y,m+1]:[y+1,0]));
 p.querySelector('.calg').onclick=e=>{const r=e.target.closest('[data-d]');if(!r)return;const d=+r.dataset.d;const X=L.filter(x=>{const t=new Date(x.ts);return t.getFullYear()===y&&t.getMonth()===m&&t.getDate()===d});p.querySelector('#cday').innerHTML=X.map(x=>`<div class="it"><s>${fmt(x.ts).slice(11)}</s><p>${x.from==='him'?'来信':'去信'} · ${esc(x.text.split('\n')[0])}</p></div>`).join('')||'<p class="wait">这天没有信。</p>'}}
function clockSVG(h,mi){const ha=(h%12+mi/60)*30,ma=mi*6;return `<svg viewBox="0 0 200 200" style="width:64%;display:block;margin:26px auto"><circle cx="100" cy="100" r="92" fill="none" stroke="#1b1b1b" stroke-width=".8"/>${Array.from({length:60},(_,i)=>`<line x1="100" y1="${i%5?12:8}" x2="100" y2="16" stroke="#555" stroke-width="${i%5?.4:1}" transform="rotate(${i*6} 100 100)"/>`).join('')}<line x1="100" y1="100" x2="100" y2="52" stroke="#1b1b1b" stroke-width="2.2" transform="rotate(${ha} 100 100)"/><line x1="100" y1="100" x2="100" y2="30" stroke="#1b1b1b" stroke-width="1.2" transform="rotate(${ma} 100 100)"/><line id="csec" x1="100" y1="112" x2="100" y2="22" stroke="#8a2a33" stroke-width=".7"/><circle cx="100" cy="100" r="2.5" fill="#8a2a33"/></svg>`}
function openClock(){const p=page('时钟','',`<div class="cap2">fig. 13 — clock</div><h3>时钟</h3><div id="ckw">${clockSVG(3,10)}</div><p class="itl" style="text-align:center;font-size:26px" id="ckt">3:10</p><p class="wait" style="text-align:center;line-height:2;margin-top:16px">钟停在三点十分。<br>那天他说，等雨停了就回来。</p><p style="text-align:center"><span class="btn2" id="ckb">让它走</span></p>`);let tm=0;
 p.querySelector('#ckb').onclick=ev=>{if(tm){clearInterval(tm);tm=0;p.querySelector('#ckw').innerHTML=clockSVG(3,10);p.querySelector('#ckt').textContent='3:10';ev.target.textContent='让它走';return}ev.target.textContent='让它停';const f=()=>{const n=new Date();p.querySelector('#ckw').innerHTML=clockSVG(n.getHours(),n.getMinutes());p.querySelector('#csec').setAttribute('transform',`rotate(${n.getSeconds()*6} 100 100)`);p.querySelector('#ckt').textContent=n.getHours()+':'+p2(n.getMinutes())};f();tm=setInterval(f,1000)}}
function openCam(){const P=LS('photos',[]);const p=page('相机','＋ 拍一张',`<div class="cap2">fig. 14 — camera</div><h3>相机</h3><input type="file" accept="image/*" capture="environment" id="cin" style="display:none"><div class="phg">${P.slice().reverse().map((x,i)=>`<figure data-i="${P.length-1-i}"><img src="${x.d}"><figcaption>${fmt(x.ts).slice(5,10)}</figcaption></figure>`).join('')||'<p class="wait">还没有照片。拍下来，寄给他看。</p>'}</div><div class="grp">长按一张删掉</div>`,pp=>pp.querySelector('#cin').click());
 p.querySelector('#cin').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),sc=Math.min(1,640/Math.max(im.width,im.height));c.width=im.width*sc;c.height=im.height*sc;const x=c.getContext('2d');x.filter='grayscale(1) contrast(1.05)';x.drawImage(im,0,0,c.width,c.height);P.push({d:c.toDataURL('image/jpeg',.72),ts:Date.now()});try{SV('photos',P)}catch(_){toast('存不下了，删掉几张吧');P.pop();return}reopen(openCam)};im.src=URL.createObjectURL(f)};
 let lt=0;p.querySelector('.phg').addEventListener('touchstart',e=>{const r=e.target.closest('[data-i]');if(!r)return;lt=setTimeout(()=>{if(confirm('删掉这张？')){P.splice(+r.dataset.i,1);SV('photos',P);reopen(openCam)}},600)});p.querySelector('.phg').addEventListener('touchend',()=>clearTimeout(lt))}
function openVoice(){const V=LS('voice',[]);const p=page('录音','',`<div class="cap2">fig. 15 — voice</div><h3>录音</h3><p style="text-align:center;margin:30px 0 10px"><span id="vrb" style="display:inline-flex;width:76px;height:76px;border-radius:50%;border:1px solid #1b1b1b;align-items:center;justify-content:center"><i style="width:22px;height:22px;border-radius:50%;background:#8a2a33;display:block" id="vri"></i></span></p><p class="itl" style="text-align:center;font-size:22px" id="vrt">00:00</p><p class="wait" style="text-align:center">按一下开始，再按一下收好 · 最长 60 秒</p><div style="border-top:1.3px solid #1b1b1b;margin-top:20px">${V.slice().reverse().map((x,i)=>`<div class="it" data-i="${V.length-1-i}"><s>${fmt(x.ts).slice(5,10)}</s><p>▸ ${x.s} 秒的声音</p><em data-x="${V.length-1-i}" style="color:#bbb">删</em></div>`).join('')}</div>`);
 let mr=null,ch=[],t0=0,tm=0;const btn=p.querySelector('#vrb');
 btn.onclick=async()=>{if(mr){mr.stop();return}try{const st=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(st);ch=[];mr.ondataavailable=e=>ch.push(e.data);t0=Date.now();p.querySelector('#vri').style.borderRadius='3px';
  tm=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);p.querySelector('#vrt').textContent='00:'+p2(s);if(s>=60)mr.stop()},300);
  mr.onstop=()=>{clearInterval(tm);st.getTracks().forEach(x=>x.stop());const b=new Blob(ch,{type:mr.mimeType});const s=Math.max(1,Math.round((Date.now()-t0)/1000));mr=null;const fr=new FileReader();fr.onload=()=>{V.push({d:fr.result,s,ts:Date.now()});try{SV('voice',V)}catch(_){toast('存不下了，删掉几段吧');V.pop();return}reopen(openVoice)};fr.readAsDataURL(b)};mr.start()}catch(e){toast('没有麦克风权限')}};
 p.querySelector('.kb').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x){if(confirm('删掉这段？')){V.splice(+x.dataset.x,1);SV('voice',V);reopen(openVoice)}return}const r=e.target.closest('[data-i]');if(r){new Audio(V[+r.dataset.i].d).play()}})}
function openTown(){const P=[['旧邮局',220,90,1],['便利店',70,150],['枯树',160,250],['钟楼',250,200],['海边',60,300],['你的窗',260,320]];
 page('雨镇','',`<div class="cap2">fig. 18 — map</div><h3>雨镇</h3><svg viewBox="0 0 320 380" style="width:100%;margin-top:6px"><path d="M0 120 C80 140 160 60 320 110" stroke="#cfcdc9" fill="none" stroke-width="10"/><path d="M140 0 C150 120 120 240 170 380" stroke="#cfcdc9" fill="none" stroke-width="8"/><path d="M0 330 C90 300 140 360 320 300" stroke="#bfc3d6" fill="none" stroke-width="16" opacity=".6"/><path d="M160 250 C190 200 200 140 220 90" stroke="#8a2a33" stroke-dasharray="3 4" fill="none" stroke-width="1"/>${P.map(q=>`<circle cx="${q[1]}" cy="${q[2]}" r="${q[3]?4:3}" fill="${q[3]?'#8a2a33':'#f3f2ef'}" stroke="#1b1b1b" stroke-width=".8"/><text x="${q[1]+8}" y="${q[2]+4}" font-size="11" fill="#333" font-family="Songti SC,serif">${q[0]}</text>`).join('')}<circle cx="160" cy="250" r="9" fill="none" stroke="#2a3170" stroke-width=".8"><animate attributeName="r" values="5;13;5" dur="3s" repeatCount="indefinite"/></circle><text x="168" y="266" font-size="9" fill="#2a3170" font-style="italic">${esc(CN())} · here</text></svg><p class="wait">${esc(CN())} 从枯树下出发，去旧邮局寄信。</p>`)}
function openVerse(){const V=LS('verse',[{t:'寄不出的信，不会丢。\n它们在抽屉里，\n替我等你。',ts:Date.now()},{t:'雨下到第七场，\n我学会了\n不撑伞也不躲。',ts:Date.now()-864e5}]);
 const p=page('小诗','＋ 写一首',`<div class="cap2">fig. 19 — verse</div><h3>小诗</h3>${V.slice().reverse().map((x,i)=>`<div data-i="${V.length-1-i}" style="padding:20px 0;border-top:1px solid #dcdad6"><div style="white-space:pre-wrap;line-height:2;font-size:16px">${esc(x.t)}</div><div class="cap2" style="text-align:right">${fmt(x.ts).slice(0,10)}</div></div>`).join('')}<div class="grp">长按一首删掉</div>`,()=>{const t=prompt('写一首小诗（用 / 换行）');if(!t)return;V.push({t:t.replace(/\s*\/\s*/g,'\n'),ts:Date.now()});SV('verse',V);reopen(openVerse)});
 let lt=0;p.querySelector('.kb').addEventListener('touchstart',e=>{const r=e.target.closest('[data-i]');if(!r)return;lt=setTimeout(()=>{if(confirm('删掉这首？')){V.splice(+r.dataset.i,1);SV('verse',V);reopen(openVerse)}},600)});p.querySelector('.kb').addEventListener('touchend',()=>clearTimeout(lt))}
const THEMES=[['纸白','paper','#f1f0ed'],['旧黄','sepia','#ebe4d6'],['雨夜','night','#17181b']];
function applyTheme(){const t=LS('theme','paper');document.body.classList.remove('kt-sepia','kt-night');if(t!=='paper')document.body.classList.add('kt-'+t);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=(THEMES.find(x=>x[1]===t)||THEMES[0])[2]}
function openTheme(){const t=LS('theme','paper');const p=page('主题','',`<div class="cap2">fig. 20 — theme</div><h3>主题</h3>${THEMES.map(x=>`<div class="it" data-t="${x[1]}"><s><i style="display:inline-block;width:14px;height:14px;border:1px solid #888;background:${x[2]}"></i></s><p>${x[0]}</p><em>${t===x[1]?'●':''}</em></div>`).join('')}`);
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-t]');if(!r)return;SV('theme',r.dataset.t);applyTheme();reopen(openTheme)})}
function openScenes(){const C=LS('scenes',SC0());const p=page('小剧场','',`<div class="cap2">fig. 21 — scenes</div><h3>小剧场</h3><div style="border-top:1.3px solid #1b1b1b">${C.map((c,i)=>`<div class="it" data-i="${i}"><s>${p2(i+1)}</s><p>${esc(c.t)}</p><em style="${c.done?'color:#aaa':''}">${c.done?'完':'未完'}</em></div>`).join('')}</div>`);
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(!r)return;const i=+r.dataset.i,c=C[i];const q=page('小剧场','收好',`<div class="cap2">fig. 21 — scene ${p2(i+1)}</div><h3>${esc(c.t)}</h3><textarea id="scx" style="min-height:46vh">${esc(c.x)}</textarea><span class="btn2" id="scd">${c.done?'○ 还没写完':'● 这一幕写完了'}</span>`,qq=>{c.x=qq.querySelector('#scx').value;SV('scenes',C);subs();toast('收好了');qq.querySelector('[data-c]').click()});q.querySelector('#scd').onclick=()=>{c.done^=1;c.x=q.querySelector('#scx').value;SV('scenes',C);subs();reopen(openScenes)}})}
function openSaved(){const F=LS('saved',[]);const X=L.filter(x=>F.includes(x.id));const p=page('收藏','',`<div class="cap2">fig. 22 — saved</div><h3>收藏</h3><div style="border-top:1.3px solid #1b1b1b">${X.map(x=>`<div class="it" data-id="${x.id}"><s>${fmt(x.ts).slice(5,10)}</s><p>${esc(x.text.split('\n')[0])}</p></div>`).join('')||'<p class="wait">在信匣里打开一封信，点「收藏」。</p>'}</div>`);
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-id]');if(r)viewLetter(L.find(y=>y.id==r.dataset.id))})}
function viewLetter(x){const F=LS('saved',[]);page('信匣',F.includes(x.id)?'★ 已收藏':'☆ 收藏',letterView(x),pp=>{const G=LS('saved',[]);const i=G.indexOf(x.id);if(i<0)G.push(x.id);else G.splice(i,1);SV('saved',G);pp.querySelector('[data-r]').textContent=i<0?'★ 已收藏':'☆ 收藏'})}
applyTheme();
window.KZgo=go;window.KZpage=setPage;window.KZ={tick,setDesk};
})();
