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
#kz .nd{position:absolute;opacity:0;transform:translateY(8px);transition:opacity .6s,transform .6s;cursor:pointer;pointer-events:none}
#kz.desk .nd{opacity:1;transform:none;pointer-events:auto}
#kz .nd b{font-weight:700;font-size:3vw;letter-spacing:.2vw;display:flex;align-items:center;gap:1.2vw;white-space:nowrap}
#kz .nd b:before{content:"";width:1.6vw;height:1.6vw;border-radius:50%;border:1px solid #1b1b1b;background:#f1f0ed;flex-shrink:0}
#kz .nd .q{position:absolute;width:1.3vw;height:1.3vw;background:#1b1b1b;left:3.6vw;top:-2.6vw}
#kz .nd .q.n{background:#2a3170}
#kz .nd .fg{margin-left:2.8vw;font-size:1.55vw;margin-top:.4vw}
#kz .box{position:absolute;left:6.5%;top:32.8%;width:24%;height:8.4%;padding:1.6vw 1.8vw;border:1.2px solid #8a2a33;background:rgba(245,244,241,.85);opacity:0;transition:opacity .6s .5s;pointer-events:none;cursor:pointer}
#kz.desk .box{opacity:1;pointer-events:auto}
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
#kz.desk .nd b:before{animation:pop .5s ease both}
@keyframes pop{0%{transform:scale(0)}70%{transform:scale(1.4)}100%{transform:scale(1)}}
.kp{opacity:0;transition:opacity .55s ease}.kp.open{opacity:1}.kp .kh,.kp .kb{opacity:0;transition:opacity .9s ease .35s}.kp.open .kh,.kp.open .kb{opacity:1}
.kp input.f{width:100%;border:0;border-bottom:1px solid #dcdad6;background:none;outline:none;font-family:var(--serif);font-size:16px;padding:10px 0;color:#1b1b1b;border-radius:0}
.kp .lb{display:block;font-size:10px;letter-spacing:2px;color:#999;margin-top:22px;font-family:'Helvetica Neue',sans-serif}
.kp .btn2{display:inline-block;margin-top:26px;padding:10px 0;border-bottom:1.2px solid #8a2a33;color:#8a2a33;font-size:14px;cursor:pointer}
.kp .lt,.kp .to,.kp .cap2{animation:fin .9s ease both}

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
const NODES=[['世界书','03','lore',51.8,29.1,'wb'],['角色','04','persona',79,37.5,'set'],['信匣','05','archive',82.5,56.2,'box',1],['圈','06','circle',78,75,'circle'],['录','07','index',48.2,81.2,'index'],['见面','08','meeting',14.9,73.9,'meet',1],['日记','09','diary',11.1,55.2,'diary']];
const k=document.createElement('div');k.id='kz';
k.innerHTML=`
<div class="sm" style="left:20%;top:12%;width:55%;height:22%"></div><div class="sm" style="left:36%;top:4%;width:40%;height:18%;animation-delay:-5s"></div>
<svg class="base" id="kzs" preserveAspectRatio="none"></svg>
<img class="hrt" src="heart.png" alt="">
<div class="ab lk eye"><img src="eye.jpg" alt=""><i></i></div>
<div class="ab lk fg fin" style="animation-delay:1.6s;left:59%;top:25.9%;font-size:1.9vw">fig. 01 — the eye remembers</div>
<div class="ab itl clk fin" id="kclk" style="left:6.5%;top:15.4%;font-size:13.5vw"></div>
<div class="ab lk fg fin" id="kf0" style="animation-delay:.5s;left:7.3%;top:24.8%;font-size:2.3vw">fig. 00 — the hour it rained</div>
<div class="ab dk" style="left:6.5%;top:8.3%;font-size:2.5vw"><span class="rq"></span><span class="itl" style="color:#555;font-size:2.6vw">· · · WITHERED</span><div style="font-weight:700;margin:.9vw 0 0 5.4vw;font-size:2.5vw">(枯枝信</div></div>
<div class="ab dk fg" id="kdate" style="left:72.3%;top:13.4%;font-size:1.7vw"></div>
<div class="ab lk fin" style="animation-delay:1.4s;left:6.5%;top:83.4%;font-size:2.4vw" id="kl1"><span class="rq"></span><span class="itl" style="color:#555;font-size:2.4vw">· · · <span id="kun">1</span> letter</span><div style="color:#8c8b88;margin:.9vw 0 0 4vw;font-size:2.2vw" id="kl2"></div></div>
<div class="ab lk fg" style="left:0;right:0;text-align:center;top:90.6%;font-size:1.9vw;animation:fin 1s 2s ease both,blink 2.4s 3s ease-in-out infinite">— swipe —</div>
<div class="box" data-k="letter"><div class="fg">fig. 02</div><b>信笺</b><div class="fg" id="kbu">2 unread</div></div>
${NODES.map(n=>`<div class="nd" data-k="${n[5]}" style="left:calc(${n[3]}% - 5px);top:calc(${n[4]}% - 12px)"><i class="q ${n[6]?'n':''}"></i><b>${n[0]}</b><div class="fg">fig. ${n[1]} — ${n[2]}</div></div>`).join('')}
<div class="tap" id="ktap"></div>`;
document.body.appendChild(k);
NODES.forEach((n,i)=>{const e=k.querySelectorAll('.nd')[i];e.style.transitionDelay=(.25+i*.08)+'s'});

function drawBase(){const W=k.clientWidth,H=k.clientHeight,s=$('kzs');s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const cx=W*.5,cy=H*.53,R=W*.385,desk=k.classList.contains('desk');
 const arc=(r,a0,a1)=>{const p=a=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];const A=p(a0),B=p(a1);const lg=Math.abs(a0-a1)>Math.PI?1:0;return `M${A[0]} ${A[1]}A${r} ${r} 0 ${lg} 1 ${B[0]} ${B[1]}`};
 const rad=d=>d*Math.PI/180;
 let h=`<path pathLength="1" class="drw d3" d="${arc(W*.48,rad(178),rad(8))}" fill="none" stroke="#c6c5c2" stroke-width=".8"/><path pathLength="1" class="drw d2" d="${arc(W*.43,rad(160),rad(12))}" fill="none" stroke="#bdbcb9" stroke-width=".8"/><path pathLength="1" class="drw" d="${arc(R,rad(188),rad(-6))}" fill="none" stroke="#232a6e" stroke-width="1.6"/>`;
 h+=`<g class="lines">${NODES.map(n=>`<line class="ln" pathLength="1" style="transition-delay:${.15+NODES.indexOf(n)*.07}s" x1="${cx}" y1="${cy}" x2="${W*n[3]/100}" y2="${H*n[4]/100}"/>`).join('')}<line class="ln" pathLength="1" x1="${cx}" y1="${cy}" x2="${W*.22}" y2="${H*.39}" style="stroke:#c99"/></g>`;
 h+=`<line x1="0" y1="${H*.14}" x2="${W}" y2="${H*.89}" stroke="#7a7a7a" stroke-width="1" stroke-dasharray="14 9"/>`;
 s.innerHTML=h;k._line=[0,H*.14,W,H*.89]}
let drops=[];
function spawnDrop(){const [x0,y0,x1,y1]=k._line||[0,0,0,0];const d=document.createElement('div');d.className='drop';d.innerHTML='<svg viewBox="0 0 6 9" width="6" height="9"><path d="M3 0C3 3 0 5 0 6.5A3 3 0 0 0 6 6.5C6 5 3 3 3 0Z" fill="none" stroke="#666" stroke-width=".7"/></svg>';k.appendChild(d);
 const t0=performance.now(),dur=6000+Math.random()*3000,st=Math.random()*.3;
 const step=t=>{const p=st+(t-t0)/dur;if(p>1){d.remove();return}d.style.left=(x0+(x1-x0)*p-3)+'px';d.style.top=(y0+(y1-y0)*p-14)+'px';d.style.opacity=Math.min(1,(1-p)*3);requestAnimationFrame(step)};requestAnimationFrame(step)}
setInterval(()=>{if(document.visibilityState==='visible')spawnDrop()},1800);for(let i=0;i<3;i++)setTimeout(spawnDrop,i*500);

function tick(){const n=new Date();$('kclk').textContent=p2(n.getHours())+':'+p2(n.getMinutes());$('kdate').textContent=p2(n.getMonth()+1)+'.'+p2(n.getDate())+' · rain';
 const u=unread();$('kun').textContent=u;$('kl1').style.display=u?'':'none';$('kl2').textContent=CN()+' 寄来一封慢信';$('kbu').textContent=u+' unread'}
function setDesk(on){k.classList.toggle('desk',on);const c=$('kclk');if(on){c.style.left='72%';c.style.top='9.3%';c.style.fontSize='6.6vw'}else{c.style.left='6.5%';c.style.top='15.4%';c.style.fontSize='13.5vw'}}
drawBase();tick();setInterval(tick,10000);addEventListener('resize',drawBase);
/* gestures: swipe up / tap on lock → desk ; swipe down on desk → lock */
let sy=0,sx=0,st0=0;
k.addEventListener('pointerdown',e=>{sy=e.clientY;sx=e.clientX;st0=Date.now()});
k.addEventListener('pointerup',e=>{const dy=e.clientY-sy,dx=e.clientX-sx;const desk=k.classList.contains('desk');
 if(!desk){if(dy<-40||(Math.abs(dy)<10&&Math.abs(dx)<10)){if(Math.abs(dy)<10&&e.target.closest('#kl1')){setDesk(true);setTimeout(()=>openLetter(),700);return}setDesk(true)}return}
 if(dy>70&&Math.abs(dx)<60){setDesk(false);return}
 const t=e.target.closest('[data-k]');if(t&&Math.abs(dy)<10){const tp=$('ktap');tp.style.left=e.clientX+'px';tp.style.top=e.clientY+'px';tp.classList.remove('go');void tp.offsetWidth;tp.classList.add('go');setTimeout(()=>go(t.dataset.k),260)}});

function go(key){
 ({letter:openLetter,box:openBox,diary:openDiary,wb:openWB,set:openRole,circle:openCircle,index:openLog,meet:openMeet}[key]||(()=>{}))();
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
 const sys=`你是${CN()}，正在和${S.user||'她'}互相写「慢信」。人设：${S.persona||''}\n世界设定：\n${typeof lore==='function'?lore(L.slice(-6).map(x=>x.text).join('\n')):''}\n要求：写一封回信，像手写信，分几段，80到220字，克制、温柔、有细节；不要写称呼和落款，不要旁白。`;
 try{const r=await fetch(S.base.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.key},body:JSON.stringify({model:S.model||'gpt-4o-mini',messages:[{role:'system',content:sys},...hist],temperature:.9})});
  const j=await r.json();const t=(j.choices?.[0]?.message?.content||'').trim();if(!t)throw new Error(j.error?.message||'没有回信');
  const delay=20000+Math.random()*25000;setTimeout(()=>{L.push({id:Date.now(),from:'him',text:t,ts:Date.now(),read:0});SV('letters',L);SV('pending',0);tick();toast(CN()+' 寄来一封慢信')},delay)}
 catch(e){SV('pending',0);toast('信寄丢了 · '+String(e.message||e).slice(0,24))}}
function openBox(){const rows=L.slice().reverse().map(x=>`<div class="it" data-id="${x.id}"><s>${fmt(x.ts).slice(5,10)}</s><p>${x.from==='him'?'来信':'去信'} · ${esc(x.text.split('\n')[0])}</p>${x.from==='him'&&!x.read?'<em>未读</em>':''}</div>`).join('');
 const p=page('信匣','',`<div class="cap2">fig. 05 — archive</div><h3>信匣</h3><div style="border-top:1.3px solid #1b1b1b">${rows||'<p class="wait">还没有信。</p>'}</div>`);
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-id]');if(!r)return;const x=L.find(y=>y.id==r.dataset.id);x.read=1;SV('letters',L);page('信匣','',letterView(x))})}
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
function openRole(){const F=[['char','他的名字'],['persona','他是谁 · 人设',1],['user','你的名字'],['start','认识的那天'],['base','API 地址'],['key','API Key'],['model','模型']];
 const p=page('角色','保存',`<div class="cap2">fig. 04 — persona</div><h3>角色</h3>${F.map(f=>`<span class="lb">${f[1]}</span>${f[2]?`<textarea id="r_${f[0]}" style="min-height:22vh">${esc(S[f[0]]||'')}</textarea>`:`<input class="f" id="r_${f[0]}" ${f[0]==='key'?'type="password"':''} ${f[0]==='start'?'type="date"':''} value="${esc(S[f[0]]||'')}" placeholder="${f[0]==='base'?'https://api.openai.com/v1':f[0]==='model'?'gpt-4o-mini':''}">`}`).join('')}<div><span class="btn2" id="rup">检查更新</span><span class="cap2" style="margin-left:16px">version ${typeof APP_VER!=='undefined'?APP_VER:''}</span></div>`,pp=>{F.forEach(f=>S[f[0]]=pp.querySelector('#r_'+f[0]).value.trim());SV('set',S);tick();toast('已保存');pp.querySelector('[data-c]').click()});
 p.querySelector('#rup').onclick=()=>checkUpdate(true)}
function openCircle(){const C=LS('circle',[{n:'你',r:'写信的人',d:'他每封信都在等的那个人'},{n:'老周',r:'发小',d:'唯一知道他在给谁写信的人'},{n:'沈薇',r:'过去',d:'很久没有联系了'}]);
 const p=page('圈','＋ 添一个人',`<div class="cap2">fig. 06 — circle</div><h3>圈</h3><div style="border-top:1.3px solid #1b1b1b">${C.map((c,i)=>`<div class="it" data-i="${i}" style="align-items:flex-start"><s>${p2(i+1)}</s><p style="white-space:normal"><b>${esc(c.n)}</b> <span class="cap2">${esc(c.r)}</span><br><span style="font-size:13px;color:#888">${esc(c.d)}</span></p></div>`).join('')}</div><div class="grp">${esc(CN())} 身边的人 · 点一下删掉</div>`,()=>{const n=prompt('名字');if(!n)return;const r=prompt('和他的关系')||'';const d=prompt('一句话')||'';C.push({n,r,d});SV('circle',C);closeKP();setTimeout(openCircle,600)});
 p.querySelector('.kb').addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(!r)return;const c=C[+r.dataset.i];if(confirm('从圈里删掉「'+c.n+'」？')){C.splice(+r.dataset.i,1);SV('circle',C);closeKP();setTimeout(openCircle,600)}})}
function openLog(){const D=LS('diary',[]);const E=[...L.map(x=>({ts:x.ts,t:(x.from==='him'?'收到来信 · ':'寄出一封 · ')+x.text.split('\n')[0]})),...D.map(x=>({ts:x.ts,t:'日记 · '+x.t.split('\n')[0]})),{ts:new Date((S.start||'2026-11-01')+'T00:00').getTime(),t:'认识 '+CN()+' 的那天'}].sort((a,b)=>b.ts-a.ts);
 page('录','',`<div class="cap2">fig. 07 — index</div><h3>录</h3><div style="display:flex;gap:34px;margin-bottom:16px"><div><div style="font-size:30px" class="itl">${L.length}</div><div class="lb" style="margin:0">封信</div></div><div><div style="font-size:30px" class="itl">${D.length}</div><div class="lb" style="margin:0">篇日记</div></div><div><div style="font-size:30px" class="itl">${Math.max(1,Math.floor((Date.now()-new Date((S.start||'2026-11-01')+'T00:00'))/864e5)+1)}</div><div class="lb" style="margin:0">天</div></div></div><div style="border-top:1.3px solid #1b1b1b">${E.map(x=>`<div class="it"><s>${fmt(x.ts).slice(2,10)}</s><p>${esc(x.t)}</p></div>`).join('')}</div>`)}
function openMeet(){page('见面','',`<div class="cap2">fig. 08 — meeting</div><h3>见面</h3><p class="wait" style="margin-top:60px;text-align:center;line-height:2.2">这一页还空着。<br>等雨停的那天再写。</p>`)}
window.KZ={tick,setDesk};
})();
