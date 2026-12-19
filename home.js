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
#kz .rnw{margin-top:1.2vw}#kz .rnt{font-size:2.1vw;color:#333}#kz .rnb{display:flex;align-items:flex-end;gap:.45vw;height:4.6vw;margin:1.4vw 0 1.2vw}#kz .rnb i{flex:1;background:#9a9aa2;transform-origin:bottom;transform:scaleY(.35);transition:transform .4s}#kz .rnb.on i{background:#26306b;animation:krb 1.1s ease-in-out infinite}@keyframes krb{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}#kz .rnp{display:flex;justify-content:space-between;align-items:center;font-size:2.1vw;color:#7d1d27}#kz .rnp .mono{font-family:'Courier New',monospace;color:#999;font-size:1.9vw}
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
const sub=k=>{try{return sub0(k)}catch(_){return ''}};const sub0=k=>({rings:()=>`${ringsN()} 圈 · 最新 ${md((L[L.length-1]||{ts:Date.now()}).ts)}`,mem:()=>`她记得 ${LS('mem',MEM0()).length} 件事`,rain:()=>`第七场雨 · ${rainT()}`,cal:()=>`${md(Date.now())} · 回信日`,clock:()=>'停在 3:10',wb3:()=>{const V=vols();return `${V[0]?V[0].n:'雾港'} · ${V.length} 本`},town:()=>`${CN()} · 去旧邮局`,verse:()=>'寄不出的信，不会丢。',scenes:()=>`${LS('scenes',SC0()).filter(x=>!x.done).length} 幕未完`}[k]||(()=>''))();
const RED={rings:1,wb3:1};
const PAGES=[
 {sl:SL,n:[['世界书','03','lore','wb'],['角色','04','persona','set'],['信匣','05','archive','box',1],['信圈','06','letters, general','app'],['枝杈','07','timeline','branch'],['见面','08','meeting','meet',1],['日记','09','diary','diary']]},
 {sl:SLL,n:[['年轮','09','rings','rings',1],['记忆簿','10','memory','mem'],['他的手机','11','his phone','his'],['枝上日报','12','the daily','daily',1],['枝上时间','13','rings · time','time'],['只给你看','14','for your eyes','eyes'],['记忆当铺','15','pawn','pawn',1]]},
 {sl:SLL,n:[['世界书','17','lore','wb3',1],['剧本杀','18','mystery night','myst'],['装订成册','19','bind','bind'],['主题','20','theme','theme',1],['换你当他','21','dossier','swap'],['二周目','22','second run','loop'],['设置','23','settings','settings',1]]},
 {sl:SLL,n:[['枝上听','32','what he listens to','a_ting',1],['转手','33','second hand','a_zhuan'],['镇声','34','the town speaks','a_zhen'],['雨帘','35','rain curtain','a_lian',1],['枝瓣','36','a petal of film','a_ban'],['问枝','37','ask the branch','a_wen'],['弹幕回放','38','replay','a_dan',1]]},
 {sl:SLL,n:[['车票','40','one way','a_piao',1],['雨声','25','now playing','rain'],['小诗','26','verse','verse'],['日历','27','calendar','cal'],['时钟','28','clock','clock',1],['录音','29','voice','voice'],['雨镇','31','rain town','town']]}];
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
<div class="pg" data-p="3"><div class="box w" data-k="a_zj"><div class="fg">fig. 31</div><b>枝记</b><div style="display:flex;gap:1.6vw;margin-top:1.4vw;align-items:center"><div style="width:7.4vw;height:7.4vw;background:url(ph/cafe.jpg) center/cover;flex-shrink:0"></div><div style="font-size:2vw;line-height:1.6;color:#333" id="kzjt">雨天适合去的 3 个地方<br><span style="color:#8a1f2a">温迟 · 2,140 ♡&#xfe0e;</span></div></div></div><i class="sq"></i>${PAGES[3].n.map((n,i)=>nodeH(n,SLL,i)).join('')}</div>
<div class="pg" data-p="4"><div class="box w" data-k="a_ye"><div class="fg">fig. 39</div><b>夜宵单</b><div style="font-size:2vw;line-height:1.7;color:#333;margin-top:1.2vw" id="kyet">他上次点：白粥 ×1<br><span style="color:#8a1f2a">备注：不要葱</span><br><span style="color:#999">03:10 · 雨巷老粥铺</span></div></div><i class="sq"></i>${PAGES[4].n.map((n,i)=>nodeH(n,SLL,i)).join('')}</div>

<div class="ab dk dots" id="kdots"><i class="on"></i><i></i><i></i><i></i><i></i></div>
<div class="tap" id="ktap"></div>`;
document.body.appendChild(k);
let PG=0;
function renderMemo(){const M=LS('memo',[{t:'给'+CN()+'回信',d:1},{t:'去看那棵枯树',d:0},{t:'写第七场雨',d:0}]);$('kmemo').innerHTML=M.slice(0,4).map((m,i)=>`<div class="mi ${m.d?'d':''}" data-mi="${i}"><span class="cb"></span>${esc(m.t)}</div>`).join('')}
function subs(){k.querySelectorAll('[data-s]').forEach(e=>e.textContent=sub(e.dataset.s))}
let typT=0;function typeDiary(){const D=LS('diary',[]);const t=(D.length?D[D.length-1].t:'今天那棵树，\n好像比昨天更瘦了。\n我还是没有拆信。').split('\n').slice(0,3).map(x=>x.slice(0,13)).join('\n');const el=$('kdtx');clearInterval(typT);let i=0;el.innerHTML='<span class="cur"></span>';
 typT=setInterval(()=>{i++;el.innerHTML=esc(t.slice(0,i)).replace(/\n/g,'<br>')+'<span class="cur"></span>';if(i>=t.length){clearInterval(typT);setTimeout(()=>{const c=el.querySelector('.cur');if(c)c.remove()},2400)}},140)}
function setPage(n){n=Math.max(0,Math.min(4,n));if(n===PG)return;const was=PG;PG=n;if(!was!==!n)drawBase();k.querySelectorAll('.pg').forEach(p=>p.classList.toggle('on',+p.dataset.p===n));k.querySelectorAll('#kdots i').forEach((d,i)=>d.classList.toggle('on',i===n));subs();if(n===2)setTimeout(typeDiary,500);if(n===3){try{const z=JSON.parse(localStorage.getItem('yl_ap_zj')||'null');if(z&&z.notes&&z.notes[0]){const e=$('kzjt');if(e)e.innerHTML=esc(z.notes[0].t).slice(0,24)+'<br><span style="color:#8a1f2a">'+esc(z.notes[0].au)+'</span>'}}catch(_){}}if(n===4){try{const y=JSON.parse(localStorage.getItem('yl_ap_ye')||'null');if(y&&y.hist&&y.hist[0]){const e=$('kyet');if(e)e.innerHTML='他上次点：'+esc(y.hist[0].it).slice(0,14)+'<br><span style="color:#8a1f2a">备注：'+esc(y.hist[0].note).slice(0,12)+'</span><br><span style="color:#999">'+esc(y.hist[0].t)+'</span>'}}catch(_){}}}
function rainBox(){const b=$('krnb'),p=$('krnp'),t=$('krns');if(!b)return;b.classList.toggle('on',!!rainOn);p.innerHTML=rainOn?'❚❚':'▶&#xfe0e;';t.textContent=rainT()}setInterval(()=>{if(PG===3)rainBox()},1000);
renderMemo();setTimeout(subs,0);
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
 if(!desk){if(dy<-40||(Math.abs(dy)<10&&Math.abs(dx)<10)){if(Math.abs(dy)<10&&e.target.closest('#kl1')){setDesk(true);setTimeout(()=>openLetterSpec(),700);return}setDesk(true)}return}
 if(dy>70&&Math.abs(dx)<60){setDesk(false);return}
 if(Math.abs(dx)>50&&Math.abs(dy)<70){setPage(PG+(dx<0?1:-1));return}
 if(e.target.closest('.rnp')||e.target.closest('.rnb')){if(rainOn){rainStop()}else{rainStart();rainOn=1}rainBox();return}
 const mi=e.target.closest('[data-mi]');if(mi&&Math.abs(dy)<10){const M=LS('memo',[{t:'给'+CN()+'回信',d:1},{t:'去看那棵枯树',d:0},{t:'写第七场雨',d:0}]);M[+mi.dataset.mi].d^=1;SV('memo',M);renderMemo();return}
 const t=e.target.closest('[data-k]');if(t&&Math.abs(dy)<10){const tp=$('ktap');tp.style.left=e.clientX+'px';tp.style.top=e.clientY+'px';tp.classList.remove('go');void tp.offsetWidth;tp.classList.add('go');setTimeout(()=>go(t.dataset.k),300)}});

function go(key){
 ((window.FX&&window.FX[key])||{letter:openLetter,box:openBox,diary:openDiary,wb:openWB,wb3:openWB,set:openRole,circle:openCircle,index:openLog,meet:openMeet,memo:openMemo,rings:openRings,mem:openMem,rain:openRain,cal:openCal,clock:openClock,cam:openCam,voice:openVoice,town:openTown,verse:openVerse,theme:openTheme,scenes:openScenes,saved:openSaved,settings:openSettings}[key]||(()=>{}))();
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
 const sys=`你是${CN()}，正在和${S.user||'她'}互相写「慢信」。人设：${S.persona||''}${S.profile?'\n档案：'+S.profile:''}\n世界设定：\n${typeof lore==='function'?lore(L.slice(-6).map(x=>x.text).join('\n')):''}\n他记得关于她的事：${LS('mem',MEM0()).join('；')}\n要求：写一封回信，像手写信，分几段，80到220字，克制、温柔、有细节；不要写称呼和落款，不要旁白。`;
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
/* ===== v21 · 1:1 pages: 信笺拆解图 / 年轮 / 世界书库 / 角色档案 / 线下见面 ===== */
const css2=`
.kx{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:30;background:#f1f0ed;color:#1b1b1b;font-family:var(--serif);overflow:hidden;opacity:0;transition:opacity .55s ease}
.kx.open{opacity:1}
.kx .sc{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(env(safe-area-inset-top) + 14px) 6.5vw 40px}
.kx .bk{position:absolute;left:1.6vw;top:calc(env(safe-area-inset-top) + 16px);font-size:18px;color:#9a9996;z-index:5;padding:4px 8px;cursor:pointer}
.kx .it2{font-family:"Didot","Bodoni 72","Cormorant Garamond","Times New Roman",serif;font-style:italic}
.kx .hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid #1b1b1b;padding:0 0 8px 4vw;margin-bottom:4px}
.kx .hd small{display:block;font-size:2.5vw;color:#a5a4a2;letter-spacing:.2vw}
.kx .hd b{display:block;font-size:3.4vw;font-weight:700;margin-top:.6vw;letter-spacing:.2vw}
.kx .hd .no{font-size:3.6vw;color:#8a2a33;margin-top:1vw}
.kx .rv{opacity:0;transform:translateY(6px);transition:opacity .7s ease,transform .7s ease}.kx .rv.on{opacity:1;transform:none}
.kx .drw2{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.1s cubic-bezier(.6,0,.2,1)}.kx .drw2.on{stroke-dashoffset:0}
/* letter specimen */
.kx .env{position:relative;width:100%;height:62vw;margin:2vw 0 0}
.kx .tb{border-top:1.2px solid #1b1b1b;margin-top:3vw}
.kx .tb div{display:flex;border-bottom:1px solid #e3e1dd;font-size:3vw;line-height:2.3}
.kx .tb div s{text-decoration:none;color:#a5a4a2;width:13vw;border-right:1px solid #ccc;padding-left:1vw;font-size:2.6vw}
.kx .tb div p{margin:0;padding-left:2.6vw;font-weight:700}
.kx .ts{position:relative;border:1px solid #1b1b1b;margin-top:6vw;padding:5vw 4vw 4vw;min-height:46vw}
.kx .ts>i{position:absolute;left:2.4vw;top:-2vw;background:#f1f0ed;padding:0 1.4vw;font-size:2.4vw;color:#a5a4a2;font-style:normal}
.kx .ts h4{margin:0 0 2.6vw;font-size:3.6vw;letter-spacing:.3vw}
.kx .ts .pr{display:flex;gap:3.4vw;font-size:3.2vw;line-height:1.85;margin-bottom:1.6vw}
.kx .ts .pr em{font-size:2.2vw;color:#2a3170;font-family:"Didot","Times New Roman",serif;padding-top:.6vw;width:2vw;flex-shrink:0}
.kx .ts .sg{text-align:right;font-weight:700;font-size:3.6vw;margin-top:3vw;opacity:0;transition:opacity .8s}
.kx .acts{display:flex;align-items:center;gap:7vw;margin-top:6vw;font-size:3.6vw}
.kx .acts span{color:#555;cursor:pointer}.kx .acts .a1{color:#8a2a33;font-weight:700;border-right:1.5px solid #8a2a33;padding-right:3vw}
.kx .acts .fu{margin-left:auto;width:8vw;height:8vw;background:#7d1d27;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700}
.kx .cur2{display:inline-block;width:1px;height:1em;background:#333;vertical-align:-.15em;animation:blink 1s step-end infinite}
/* rings */
.kx .rhead{display:flex;justify-content:space-between;margin-top:2vw}
.kx .rcard{border:1.2px solid #8a2a33;padding:3vw 3.4vw;margin-top:4vw;opacity:0;transition:opacity .5s}
.kx .rcard.on{opacity:1}
.kx .rcard .g{display:grid;grid-template-columns:repeat(4,1fr);font-size:2.4vw;color:#a5a4a2}.kx .rcard .g b{display:block;font-weight:400;color:#333;font-size:3.6vw;margin-top:.6vw}
.kx .rcard q{display:block;font-size:3.6vw;margin:4vw 0 2vw;quotes:"“" "”"}
.kx .rcard .cp{font-size:2.6vw;color:#8a2a33}
/* worldbook dark */
.kx.dark{background:#0b0b0c;color:#e6e3de}
.kx.dark .wbh{text-align:center;margin-top:2vw}.kx.dark .wbh b{font-size:4.2vw;letter-spacing:1.4vw}.kx.dark .wbh small{display:block;font-size:2.5vw;color:#8f8c87;margin-top:1vw}
.kx.dark .srch{display:flex;align-items:center;border-bottom:1px solid #3a3937;margin:5vw 0 8vw}
.kx.dark .srch input{flex:1;background:none;border:0;outline:none;color:#e6e3de;font-family:var(--serif);font-size:3.4vw;padding:2vw 0}
.kx.dark .srch input::placeholder{color:#77746f}.kx.dark .srch em{color:#c0303c;font-size:2.5vw;font-style:normal}
.kx.dark .grid{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:2.4vw;padding-bottom:34vw}
.kx.dark .vc{position:relative;background:#1c1b1d;border:1px solid #2e2d2f;padding:3.6vw 3vw 3vw;min-height:19vw;opacity:0;transform:translateY(10px);transition:opacity .5s,transform .5s,border-color .3s}
.kx.dark .vc.on{opacity:1;transform:none}.kx.dark .vc.sel{border-color:#c0303c}
.kx.dark .vc b{font-size:3.8vw;letter-spacing:.2vw}.kx.dark .vc p{margin:1.4vw 0 0;font-size:2.4vw;color:#8f8c87}.kx.dark .vc u{text-decoration:none;display:block;font-size:2.1vw;color:#5e5c59;margin-top:3.4vw}
.kx.dark .vc i{position:absolute;right:2.6vw;top:2.6vw;width:2.6vw;height:2.6vw;border-radius:50%;background:#4a494b}.kx.dark .vc.sel i{background:#e23d4b}
.kx.dark .redl{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.kx .bar{position:absolute;left:0;right:0;bottom:0;height:calc(19vw + env(safe-area-inset-bottom));background:#f1efe9;color:#1b1b1b;display:flex;align-items:center;padding:0 6.5vw calc(env(safe-area-inset-bottom));gap:7vw;font-size:3.4vw;z-index:4}
.kx .bar:before{content:"";position:absolute;left:0;right:0;top:-2.6vw;height:2.8vw;background:#f1efe9;clip-path:polygon(0 60%,3% 20%,5% 70%,8% 30%,11% 80%,13% 35%,16% 65%,19% 15%,22% 70%,25% 40%,28% 85%,31% 30%,34% 60%,37% 20%,40% 75%,43% 35%,46% 70%,49% 25%,52% 80%,55% 40%,58% 65%,61% 15%,64% 70%,67% 35%,70% 80%,73% 30%,76% 60%,79% 20%,82% 75%,85% 40%,88% 70%,91% 25%,94% 65%,97% 30%,100% 60%,100% 100%,0 100%)}
.kx .bar .pl{margin-left:auto;width:10vw;height:10vw;border-radius:50%;background:#a3202c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:5vw}
.kx .bar .g2{color:#9a9996}.kx .bar .rd{color:#c0303c}
.kx .sht{position:absolute;left:0;right:0;bottom:0;height:46%;background:#f1efe9;color:#1b1b1b;z-index:6;padding:5vw 4vw;transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);border:1px solid #ccc}
.kx .sht.on{transform:none}.kx .sht h5{margin:0 0 4vw;font-size:3.8vw}
.kx .sht label{display:flex;align-items:center;gap:2.4vw;font-size:3.1vw;margin:0 0 4vw;color:#444}
.kx .sht label i{width:3.2vw;height:3.2vw;border-radius:50%;border:1px solid #555;position:relative}.kx .sht label.on i:after{content:"";position:absolute;inset:.6vw;border-radius:50%;background:#a3202c}.kx .sht label.on{color:#1b1b1b;font-weight:700}
.kx .sht .pbtn{position:relative;border:1px solid #a3202c;text-align:center;font-size:3vw;padding:2.4vw;margin-top:6vw;overflow:hidden;cursor:pointer}
.kx .sht .pbtn u{position:absolute;left:0;top:0;bottom:0;width:0;background:#a3202c;transition:width 1.6s ease}.kx .sht .pbtn span{position:relative;mix-blend-mode:difference;color:#fff}
.kx .sht .chip{border:1px solid #999;padding:3vw;font-size:3.1vw;color:#444}
.kx .sht .pl2{height:2px;background:#a3202c;width:0;transition:width 1.4s ease;margin-top:4vw}
/* profile */
.kx.grid2{background-color:#f1f0ed;background-image:linear-gradient(#e6e4e0 1px,transparent 1px),linear-gradient(90deg,#e6e4e0 1px,transparent 1px);background-size:4.6vw 4.6vw}
.kx .bust{position:relative;height:66vw}
.kx .bust .cl{position:absolute;font-size:3.2vw;font-weight:700;cursor:pointer}.kx .bust .cl small{display:block;font-weight:400;font-size:2.2vw;color:#a5a4a2}
.kx .bust .rl{position:absolute;left:47%;font-size:3.1vw;font-weight:700;display:flex;align-items:center;gap:1.6vw;cursor:pointer}.kx .bust .rl small{font-weight:400;color:#aaa;font-size:2.3vw}
.kx .pf div{display:flex;align-items:center;border-bottom:1px solid #e0deda;font-size:3.2vw;line-height:2.25;cursor:pointer}
.kx .pf div em{width:7vw;font-size:2.2vw;color:#2a3170;font-family:"Didot","Times New Roman",serif}.kx .pf div s{text-decoration:none;width:17vw;color:#a5a4a2;font-size:2.8vw}.kx .pf div p{margin:0;font-weight:700}
.kx .tg2{display:inline-block;color:#8a2a33;font-weight:700;font-size:2.9vw;margin:0 4.6vw 2vw 0;cursor:pointer;transform:scale(.6);opacity:0;transition:transform .35s,opacity .35s}.kx .tg2.on{transform:none;opacity:1}
.kx .stamp{position:absolute;right:6.5vw;top:94vw;border:1.5px solid #8a2a33;color:#8a2a33;font-weight:700;font-size:3.8vw;padding:3vw 3.4vw;letter-spacing:.2vw;transform:scale(1.6) rotate(-4deg);opacity:0;transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .2s;pointer-events:none}.kx .stamp.on{transform:none;opacity:1}
/* meet */
.kx .mt{display:flex;align-items:flex-start;border-bottom:1px solid #1b1b1b;padding-bottom:2.6vw}
.kx .mt b{font-size:3.8vw;display:block}.kx .mt small{font-size:1.9vw;color:#9a9996;letter-spacing:.2vw}
.kx .rain i{position:absolute;width:1px;height:2.4vw;background:#d6d4cf;animation:rf 1.6s linear infinite}
@keyframes rf{from{transform:translateY(-10vh)}to{transform:translateY(110vh)}}
.kx .log{font-size:3.1vw;line-height:2;color:#444}
.kx .log .nr{text-indent:2em;margin:0 0 4vw}
.kx .log .hm{display:flex;gap:3vw;margin:0 0 4vw}.kx .log .hm s,.kx .log .yo s{text-decoration:none;font-size:1.9vw;color:#9a9996;padding-top:1vw;letter-spacing:.2vw;white-space:nowrap}
.kx .log .hm b{font-size:3.6vw;color:#1b1b1b;display:block}.kx .log .hm small,.kx .log .yo small{display:block;font-size:2.6vw;color:#aaa;line-height:1.6}
.kx .log .yo{display:flex;justify-content:flex-end;gap:3vw;margin:0 0 4vw;text-align:right}.kx .log .yo b{font-size:3.6vw;color:#1b1b1b;display:block}
.kx .opt{margin:-1vw 0 4vw 8vw}.kx .opt div{display:flex;gap:4vw;font-size:3.2vw;color:#1b1b1b;margin-bottom:2.6vw;cursor:pointer;opacity:0;transition:opacity .5s}.kx .opt div.on{opacity:1}.kx .opt div em{font-size:2vw;color:#aaa;font-family:"Didot",serif;width:3vw}.kx .opt div span{border-bottom:1px solid #bbb;padding-bottom:.4vw}.kx .opt div.pk span{border-color:#8a2a33}
.kx .dots3 span{display:inline-block;width:1.4vw;height:1.4vw;border-radius:50%;background:#999;margin:0 .8vw;animation:blink 1.2s infinite}.kx .dots3 span:nth-child(2){animation-delay:.2s}.kx .dots3 span:nth-child(3){animation-delay:.4s}
.kx .inb{position:absolute;left:6.5vw;right:6.5vw;bottom:calc(env(safe-area-inset-bottom) + 5vw);display:flex;align-items:center;gap:3vw;border-bottom:1px solid #1b1b1b;padding-bottom:2vw;background:#f1f0ed;z-index:4}
.kx .inb b{font-size:3.2vw}.kx .inb em{font-style:normal;color:#c0303c;font-size:2.6vw;cursor:pointer;white-space:nowrap}
.kx .inb input{flex:1;border:0;outline:none;background:none;font-family:var(--serif);font-size:16px;color:#1b1b1b;min-width:0}.kx .inb input::placeholder{color:#aaa}
.kx .inb .go{font-size:5vw;cursor:pointer}
.kx .ps{position:absolute;right:6.5vw;bottom:calc(env(safe-area-inset-bottom) + 17vw);font-size:2.4vw;color:#aaa;opacity:0;transition:opacity 1s}
`;
{const st2=document.createElement('style');st2.textContent=css2;document.head.appendChild(st2)}
var wait=ms=>new Promise(r=>setTimeout(r,ms));
function sheetX(cls,html){const p=document.createElement('div');p.className='kx '+(cls||'');p.innerHTML=html+'<span class="bk" data-c>‹</span>';document.body.appendChild(p);requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('open')));
 const close=()=>{p._dead=1;p.classList.remove('open');setTimeout(()=>p.remove(),560);tick();if(p._onclose)p._onclose()};p._close=close;
 p.querySelector('[data-c]').onclick=close;let sx=0,sy=0;p.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});p.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(sx<30&&t.clientX-sx>70&&Math.abs(t.clientY-sy)<60)close()});return p}
var on=(p,sel,d)=>setTimeout(()=>{if(p._dead)return;(typeof sel==='string'?p.querySelectorAll(sel):[sel]).forEach(e=>e&&e.classList.add('on'))},d);
async function typeInto(p,el,text,speed){for(let i=1;i<=text.length;i++){if(p._dead||p._skip){el.textContent=text;return}el.textContent=text.slice(0,i);await wait(speed||45)}}
var PEN=()=>CN();var lastCh=()=>{const n=CN();return n.slice(-1)};
var metaOf=x=>{const h=String(x.id).split('').reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);return{km:(1.2+(h%40)/10).toFixed(1),w:['小雨','小雨','雾','阴','中雨'][h%5],t:3+(h%9)}};

/* ---------- 信笺 · 拆解图 ---------- */
function envSVG(){return `<svg viewBox="66 -6 188 134" style="width:100%;height:100%;overflow:visible">
<g class="flapO" style="opacity:0;transition:opacity .4s"><path d="M110 60 L160 2 L210 60" fill="#efece4" stroke="#555" stroke-width=".7"/></g>
<image class="hrtE" href="heart_s.png" x="186" y="46" width="22" height="32" style="opacity:0;transform:translateY(14px);transition:opacity .8s,transform 1.2s"/>
<rect x="110" y="60" width="100" height="62" fill="#ece9e1" stroke="#555" stroke-width=".7"/>
<path d="M110 122 L160 92 L210 122" fill="none" stroke="#999" stroke-width=".5"/>
<path class="flapC" d="M110 60 L160 96 L210 60" fill="none" stroke="#999" stroke-width=".5" style="transition:opacity .4s"/>
<g class="stmp" style="opacity:0;transition:opacity .6s"><rect x="114" y="68" width="32" height="18" fill="#fff" stroke="#555" stroke-width=".6"/><image href="heart_s.png" x="124" y="69.5" width="12" height="16" preserveAspectRatio="xMidYMid meet"/></g>
<g class="seal" style="opacity:0;transition:opacity .4s,transform .6s;transform-origin:160px 60px"><circle cx="160" cy="62" r="7" fill="#7d1d27"/><text x="160" y="65" font-size="7" fill="#fff" text-anchor="middle" font-family="Songti SC,serif">${esc(lastCh())}</text></g>
<line class="scan" x1="90" y1="80" x2="230" y2="80" stroke="#5a64a8" stroke-width=".6" style="opacity:0"/>
<g class="cls" style="opacity:0;transition:opacity .6s" font-family="Songti SC,serif">
 <path class="drw2" pathLength="1" d="M136 78 L108 50" stroke="#2a3170" stroke-width=".4" fill="none"/><circle cx="168" cy="76" r="1.1" fill="#2a3170"/><path class="drw2" pathLength="1" d="M168 76 L100 106" stroke="#2a3170" stroke-width=".4" fill="none"/>
 <circle cx="186" cy="84" r="1.1" fill="#2a3170"/><path class="drw2" pathLength="1" d="M186 84 L222 54" stroke="#2a3170" stroke-width=".4" fill="none"/>
 <circle cx="209" cy="117" r="1.1" fill="#2a3170"/><path class="drw2" pathLength="1" d="M209 117 L222 121" stroke="#2a3170" stroke-width=".4" fill="none"/>
 <text x="98" y="44" font-size="3.6" fill="#aaa" text-anchor="end" font-style="italic">a · stamp</text><text x="98" y="50" font-size="5" fill="#333" text-anchor="end">邮票</text>
 <text x="98" y="102" font-size="3.6" fill="#aaa" text-anchor="end" font-style="italic">b · seal</text><text x="98" y="108" font-size="5" fill="#333" text-anchor="end">火漆 · 已拆</text>
 <text x="224" y="46" font-size="3.6" fill="#aaa" font-style="italic">c · enclosure</text><text x="224" y="52" font-size="5" fill="#333">心脏 · 附件</text>
 <text x="224" y="118" font-size="3.6" fill="#aaa" font-style="italic">d · stain</text><text x="224" y="124" font-size="5" fill="#333">雨水痕</text></g></svg>`}
function specimen(x){if(x.from==='him'&&!x.read){x.read=1;SV('letters',L)}const m=metaOf(x);const d=new Date(x.ts);
 const paras=x.text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 const p=sheetX('',`<div class="sc"><div class="hd" style="border:0;padding-left:0"><div><small class="it2">SPECIMEN · LETTER</small><b>信笺 · 拆解图</b></div><span class="it2" style="font-size:2.6vw;color:#aaa;margin-top:1vw">fig. 12</span></div>
 <div class="env">${envSVG()}</div>
 <div class="tb">${[['寄件',(x.from==='him'?PEN():(S.user&&S.user!=='你'?S.user:'你'))+' · 旧邮局'],['收件',x.from==='him'?'你':CN()],['寄出',md(x.ts)+'  '+p2(d.getHours())+':'+p2(d.getMinutes())],['路程',m.km+' km · 步行'],['天气',m.w+'  '+m.t+'°']].map(r=>`<div class="rv"><s>${r[0]}</s><p>${esc(r[1])}</p></div>`).join('')}</div>
 <div class="ts rv"><i>正文 · transcript</i><h4>致 ${x.from==='him'?'你':esc(CN())}：</h4><div class="prs"></div><div class="sg">— ${x.from==='him'?esc(PEN()):'你'}</div></div>
 <div class="acts rv"><span class="a1" data-a="re">[ 回信 ]</span><span data-a="ar">[ 归档 ]</span><span data-a="mk">[ ${LS('saved',[]).includes(x.id)?'已标注':'标注'} ]</span><span class="fu" data-a="cp">复</span></div></div>`);
 const sv=p.querySelector('svg');const q=s=>sv.querySelector(s);
 (async()=>{await wait(500);q('.stmp').style.opacity=1;q('.seal').style.opacity=1;await wait(900);if(p._dead)return;q('.seal').style.transform='translate(0,-14px) scale(.4)';q('.seal').style.opacity=0;await wait(450);q('.flapC').style.opacity=0;q('.flapO').style.opacity=1;await wait(400);q('.hrtE').style.opacity=1;q('.hrtE').style.transform='translateY(0)';
  await wait(600);const sc=q('.scan');sc.style.opacity=1;sc.animate([{transform:'translateY(-20px)'},{transform:'translateY(40px)'}],{duration:900,easing:'ease-in-out'});await wait(900);sc.style.opacity=0;
  q('.cls').style.opacity=1;sv.querySelectorAll('.drw2').forEach(e=>e.classList.add('on'));await wait(700);
  p.querySelectorAll('.tb .rv').forEach((e,i)=>on(p,e,i*130));await wait(800);on(p,p.querySelector('.ts'),0);await wait(500);
  const box=p.querySelector('.prs');for(let i=0;i<paras.length;i++){if(p._dead)return;const r=document.createElement('div');r.className='pr';r.innerHTML=`<em>${p2(i+1)}</em><span></span>`;box.appendChild(r);const sp=r.querySelector('span');sp.insertAdjacentHTML('afterend','<i class="cur2"></i>');await typeInto(p,sp,paras[i],38);r.querySelector('.cur2').remove();await wait(200)}
  p.querySelector('.sg').style.opacity=1;on(p,p.querySelector('.acts'),300)})();
 p.querySelector('.ts').onclick=()=>p._skip=1;
 p.querySelector('.acts').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k==='re'){p._close();setTimeout(compose,560)}
  if(k==='ar'){x.arch=1;SV('letters',L);toast('已归档到信匣');p._close()}
  if(k==='mk'){const G=LS('saved',[]);const i=G.indexOf(x.id);if(i<0)G.push(x.id);else G.splice(i,1);SV('saved',G);a.textContent=i<0?'[ 已标注 ]':'[ 标注 ]';toast(i<0?'标注了，在「收藏」里':'取消标注')}
  if(k==='cp'){navigator.clipboard&&navigator.clipboard.writeText(x.text).then(()=>toast('已复制正文')).catch(()=>toast('复制不了'))}}}
function compose(){const pend=LS('pending',0);const body=`${pend?`<div class="wait">上一封还在路上，${esc(CN())} 在写回信……</div>`:''}<div class="cap2">to ${esc(CN())} · ${fmt(Date.now())}</div><div class="to" style="margin-top:14px">${esc(CN())}：</div><textarea id="kta"></textarea>`;
 const p=page('信笺','寄 · '+esc(CN()),body,sendLetter);const ta=p.querySelector('#kta');ta.value=LS('draft','');ta.oninput=()=>SV('draft',ta.value);setTimeout(()=>ta.focus(),600)}
function openLetterSpec(){const un=L.filter(x=>x.from==='him'&&!x.read);if(un.length)specimen(un[0]);else{const last=L.filter(x=>x.from==='him').pop();if(last&&!LS('seenSpec_'+last.id,0)){SV('seenSpec_'+last.id,1);specimen(last)}else compose()}}
function viewLetter(x){specimen(x)}
function openLetter(){const un=L.filter(x=>x.from==='him'&&!x.read);un.forEach(x=>x.read=1);SV('letters',L);
 const pend=LS('pending',0);
 const body=`${un.map(x=>letterView(x)+'<div style="height:30px"></div>').join('')}${pend?`<div class="wait">上一封还在路上，他在写回信……</div>`:''}<div class="to" style="margin-top:${un.length?20:6}px">${esc(CN())}：</div><textarea id="kta" placeholder=""></textarea>`;
 const p=page('信笺','寄 · '+esc(CN()),body,sendLetter);const ta=p.querySelector('#kta');ta.value=LS('draft','');ta.oninput=()=>SV('draft',ta.value);if(!un.length)setTimeout(()=>ta.focus(),550)}



/* ---------- 年轮 ---------- */
var RQ=['我不擅长道歉，所以先把信寄了。','今天的雨，比昨天小一点。','伞我留在门口了。','邮局的灯一直没灭。','你写的字，我认得。','那棵树又瘦了。','钟停了，我没去修。','信不必急着拆。','我在等雨停，也在等你。','你说想看海，我记下了。'];
function ringData(){const ev=[];L.forEach(x=>ev.push({ts:x.ts,me:x.from!=='him',tx:x.text}));const M=LS('meet',null);if(M&&M.log)M.log.forEach(x=>{if(x.ts&&x.t!=='nr')ev.push({ts:x.ts,me:x.t==='yo',tx:((x.x||'')+(x.a?'（'+x.a+'）':'')),bpm:x.bpm})});
 ev.sort((a,b)=>a.ts-b.ts);const day={};ev.forEach(e=>{const k=fmt(e.ts).slice(0,10);(day[k]=day[k]||[]).push(e)});
 return Object.keys(day).sort().map(k=>{const E=day[k];const his=E.filter(e=>!e.me);const q=his.length?his[his.length-1].tx:E[E.length-1].tx;const s1=(q.split(/[。！？\n]/).find(x=>x.trim())||q).trim().slice(0,26);const len=E.reduce((a,e)=>a+e.tx.length,0);const bp=E.filter(e=>e.bpm).map(e=>e.bpm);
  return{ts:E[E.length-1].ts,len,bpm:bp.length?Math.max(...bp):70+Math.min(30,Math.round(len/20)),q:s1+(/[。！？…]$/.test(s1)?'':'。'),who:E[0].me?'你先写了信':(CN()+' 先写了信'),real:1}})}
function openRings(){const RA=ringData(),n=RA.length;if(!n){sheetX('',`<div class="sc"><div class="rhead"><div style="font-size:3vw"><span style="display:inline-block;width:2.5vw;height:2.5vw;background:#7d1d27;vertical-align:-2px;margin-right:8px"></span><span class="it2" style="color:#555">· · · RINGS</span><div style="font-weight:700;margin:.9vw 0 0 5.4vw">(年轮 · 你 ⇄ ${esc(CN())}</div></div><div class="it2" style="color:#8a2a33;font-size:4.4vw">n = 0</div></div><p style="text-align:center;color:#999;margin-top:50vw;font-size:3.4vw;line-height:2">还没有年轮。<br>和 ${esc(CN())} 说过的话，会一圈一圈长在这里。</p></div>`);return}const B=Math.max(1,Math.ceil(n/14));const R=[];for(let i=0;i<n;i+=B){const g=RA.slice(i,i+B);const r=Object.assign({},g[g.length-1]);r.len=Math.round(g.reduce((a,x)=>a+x.len,0)/g.length);r.idx=i+g.length;R.push(r)};const m=R.length;const W=innerWidth*.87,cx=W/2,cy=W/2,r0=W*.13,r1=W*.47;
 const MM=Math.max(m,14);const rad=i=>r0+(r1-r0)*(i+1)/MM;const sw=(l,i)=>i%3===1?.7:1.1+Math.min(1.6,l/250);
 const MN=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],cm=new Date().getMonth();const months=[MN[(cm+10)%12],MN[(cm+11)%12],MN[cm]];
 const ax=[[-90,months[0]||'OCT'],[30,months[1]||'NOV'],[150,months[2]||'DEC']];
 const p=sheetX('',`<div class="sm" style="position:absolute;left:4%;top:9%;width:62%;height:24%;border-radius:50%;background:radial-gradient(rgba(120,120,125,.2),transparent 65%);filter:blur(18px);pointer-events:none;animation:smk 14s ease-in-out infinite alternate"></div><div class="sm" style="position:absolute;left:18%;top:5%;width:40%;height:16%;border-radius:50%;background:radial-gradient(rgba(120,120,125,.16),transparent 65%);filter:blur(16px);pointer-events:none;animation:smk 16s -5s ease-in-out infinite alternate"></div><div class="sc"><div class="rhead"><div style="font-size:3vw"><span class="rq" style="display:inline-block;width:2.5vw;height:2.5vw;background:#7d1d27;vertical-align:-2px;margin-right:8px"></span><span class="it2" style="color:#555">· · · RINGS</span><div style="font-weight:700;margin:.9vw 0 0 5.4vw">(年轮 · 你 ⇄ ${esc(CN())}</div></div><div class="it2" style="color:#8a2a33;font-size:4.4vw">n = <span id="rn">${Math.max(0,n-1)}</span></div></div>
 <div style="position:relative;margin-top:4vw"><svg id="rsv" viewBox="${-W*.06} ${-W*.06} ${W*1.12} ${W*1.12}" style="width:100%;overflow:visible">
 <line x1="${-W*.1}" y1="${-W*.12}" x2="${W*1.1}" y2="${W*1.02}" stroke="#888" stroke-width=".8" stroke-dasharray="9 7"/>
 ${ax.map(a=>{const t=a[0]*Math.PI/180;return `<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(t)*r1}" y2="${cy+Math.sin(t)*r1}" stroke="#d6d4cf" stroke-width=".6"/><text x="${cx+Math.cos(t)*(r1+W*.045)}" y="${cy+Math.sin(t)*(r1+W*.045)+3}" font-size="${W*.024}" fill="#aaa" text-anchor="middle" font-style="italic" font-family="Didot,serif">${a[1]}</text>`}).join('')}
 <g id="rg">${R.map((r,i)=>`<circle data-i="${i}" cx="${cx}" cy="${cy}" r="${rad(i)}" fill="none" stroke="${i===m-1?'#8a2a33':'#5a5f94'}" stroke-width="${i===m-1?1.1:sw(r.len,i)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 ${cx} ${cy})" style="transition:stroke-dashoffset .9s ease ${i*.16}s,stroke .3s,stroke-width .3s"/>`).join('')}</g>
 <image href="heart_s.png" x="${cx-W*.032}" y="${cy-W*.048}" width="${W*.064}" height="${W*.096}" opacity=".62"/>
 <text id="rnew" x="${W*1.02}" y="${W*.08}" font-size="${W*.024}" fill="#8a2a33" text-anchor="end" font-style="italic" font-family="Didot,serif" opacity="0" style="transition:opacity .6s">NEW · ring ${n}</text></svg></div>
 <div style="font-size:2.5vw;color:#999;margin-top:3vw">r = 时间（一天一圈）　 w = 说过的话　 <span style="display:inline-block;width:2vw;height:2vw;border-radius:50%;background:#999;vertical-align:-2px"></span> = 心跳峰值</div>
 <div class="rcard" id="rcd"><div class="g"><div class="it2">ring<b id="c1"></b></div><div class="it2">date<b id="c2"></b></div><div>字数<b id="c3"></b></div><div>心跳<b id="c4"></b></div></div><q id="c5"></q><div class="cp" id="c6"></div></div></div>`);
 const cs=p.querySelectorAll('#rg circle');setTimeout(()=>cs.forEach(c=>c.setAttribute('stroke-dashoffset','0')),300);
 setTimeout(()=>{if(p._dead)return;p.querySelector('#rnew').setAttribute('opacity',1);p.querySelector('#rn').textContent=n},300+m*160+900);
 let sel=-1;p.querySelector('#rsv').addEventListener('click',e=>{const sv=p.querySelector('#rsv');const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const l=pt.matrixTransform(sv.getScreenCTM().inverse());const dd=Math.hypot(l.x-cx,l.y-cy);if(dd<r0*.8||dd>r1+8)return;
  let i=Math.round((dd-r0)/(r1-r0)*MM)-1;i=Math.max(0,Math.min(m-1,i));if(sel>=0&&sel!==m-1){cs[sel].setAttribute('stroke','#5a5f94');cs[sel].setAttribute('stroke-width',sw(R[sel].len,sel))}sel=i;cs[i].setAttribute('stroke','#8a2a33');cs[i].setAttribute('stroke-width',2.6);
  const r=R[i],cd=p.querySelector('#rcd');cd.classList.add('on');p.querySelector('#c1').textContent=p2(r.idx);p.querySelector('#c2').textContent=md(r.ts);p.querySelector('#c3').textContent=r.len;p.querySelector('#c4').textContent=r.bpm+' bpm';p.querySelector('#c6').textContent='fig. '+p2(r.idx)+' — '+r.who;
  const qq=p.querySelector('#c5');p._skip=0;p._tk=(p._tk||0)+1;const tk=p._tk;(async()=>{for(let j=1;j<=r.q.length;j++){if(p._dead||tk!==p._tk)return;qq.textContent=r.q.slice(0,j);await wait(60)}})();
  setTimeout(()=>cd.scrollIntoView({behavior:'smooth',block:'nearest'}),50)})}
function ringsN(){return ringData().length}

/* ---------- 世界书库 ---------- */
var VOL0=[['枯枝镇','小镇',106,'12.19'],['雨港','现代',42,'12.18'],['白塔学院','奇幻',22,'12.17'],['旧邮局','悬疑',68,'12.16'],['灯塔岛','校园',68,'12.15'],['北境','小镇',73,'12.14'],['无名剧团','现代',154,'12.13'],['雾川','奇幻',90,'12.12'],['铁轨尽头','悬疑',66,'12.11'],['夜航船','校园',126,'12.10'],['青瓷巷','小镇',154,'12.09'],['落雪寺','现代',123,'12.08'],['第七病栋','奇幻',129,'12.07'],['镜湖','悬疑',74,'12.06'],['钟楼','校园',35,'12.05'],['沉船湾','小镇',61,'12.04'],['纸鸢街','现代',100,'12.03'],['盐田','奇幻',141,'12.02'],['雨夜电台','校园',148,'12.08'],['枯井','悬疑',57,'12.01'],['晚樱站','现代',83,'11.30'],['旧书铺','小镇',47,'11.29'],['雪原','奇幻',112,'11.28'],['回声谷','悬疑',39,'11.27'],['南风巷','小镇',64,'11.26'],['玻璃温室','现代',58,'11.25'],['霜降','奇幻',96,'11.24'],['夜班列车','悬疑',88,'11.23'],['白昼图书馆','校园',71,'11.22'],['失物招领处','现代',33,'11.21']];
function vols(){let V=LS('vols',null);if(!V){const W0=(typeof WB!=='undefined')?WB.slice():LS('wb',[]);V=VOL0.map((v,i)=>({id:'v'+i,n:v[0],ty:v[1],cnt:v[2],up:v[3],en:i===0?W0:[]}));SV('vols',V)}return V}
function syncWB(V){if(typeof WB==='undefined')return;WB.length=0;V.forEach(v=>(v.en||[]).forEach(e=>WB.push(e)));SV('wb',WB);try{renderWB()}catch(_){}}
var vCount=v=>(v.en&&v.en.length)?v.en.length:(v.cnt||0);
function openWB(){let V=vols();const p=sheetX('dark',`<div class="sc"><div class="wbh"><b>世界书</b><small><span id="vn">${V.length}</span> 卷 · 每一卷都系在心上</small></div><div class="srch"><input id="vq" placeholder="搜索…"><em id="vr"></em></div><div class="grid" id="vg"><svg class="redl" id="vl"></svg></div></div>
 <div class="bar" id="vb"></div><div class="sht" id="vs"></div><input type="file" id="vf" accept=".json,.kzx,.txt,application/json,text/plain" style="display:none">`);
 let sel=[],hot=null;const g=p.querySelector('#vg');
 const draw=(stag)=>{const q=p.querySelector('#vq').value.trim();const X=V.filter(v=>!q||v.n.includes(q)||(v.en||[]).some(e=>(e.n+e.k+e.t).includes(q)));p.querySelector('#vr').textContent=q?X.length+' 个结果':'';p.querySelector('#vn').textContent=V.length;
  g.querySelectorAll('.vc').forEach(e=>e.remove());X.forEach((v,i)=>{const c=document.createElement('div');c.className='vc'+(sel.includes(v.id)||hot===v.id?' sel':'');c.dataset.id=v.id;c.innerHTML=`<b>${esc(v.n)}</b><p>${esc(v.ty)} · ${vCount(v)} 条词条</p><u>更新 ${esc(v.up)}</u><i data-dot></i>`;g.appendChild(c);setTimeout(()=>c.classList.add('on'),stag?80+i*55:0)});lines();bar()};
 const lines=()=>{const sv=p.querySelector('#vl');const gr=g.getBoundingClientRect();sv.setAttribute('width',gr.width);sv.setAttribute('height',gr.height);const pts=sel.map(id=>{const c=g.querySelector(`[data-id="${id}"] [data-dot]`);if(!c)return null;const r=c.getBoundingClientRect();return[(r.left+r.right)/2-gr.left,(r.top+r.bottom)/2-gr.top]}).filter(Boolean);
  sv.innerHTML=pts.length>1?`<polyline points="${pts.map(x=>x.join(',')).join(' ')}" fill="none" stroke="#e23d4b" stroke-width="1" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur=".7s" fill="freeze"/></polyline>`:''};
 const bar=()=>{const b=p.querySelector('#vb');b.innerHTML=sel.length?`<b style="font-size:3.4vw">已选 ${sel.length} 卷</b><span style="margin-left:auto" class="rd" data-b="ex">导出</span><span data-b="mg">合并</span><span data-b="del">删除</span>`:`<b data-b="im">导入</b><span class="g2" data-b="exa">导出</span><span class="pl" data-b="add">＋</span>`};
 draw(1);p.querySelector('#vq').oninput=()=>draw(0);
 let lt=0,lid=null;g.addEventListener('touchstart',e=>{const c=e.target.closest('.vc');if(!c)return;lid=c.dataset.id;lt=setTimeout(()=>{lt=-1;toggle(lid)},450)},{passive:true});g.addEventListener('touchend',()=>{if(lt>0)clearTimeout(lt)});
 const toggle=id=>{const i=sel.indexOf(id);if(i<0)sel.push(id);else sel.splice(i,1);hot=null;draw(0);if(navigator.vibrate)navigator.vibrate(8)};
 g.addEventListener('click',e=>{const c=e.target.closest('.vc');if(!c)return;if(lt===-1){lt=0;return}const id=c.dataset.id;const tp=document.createElement('span');tp.style.cssText=`position:absolute;left:${e.offsetX}px;top:${e.offsetY}px;width:40px;height:40px;margin:-20px;border-radius:50%;border:1px solid rgba(226,61,75,.6);pointer-events:none`;c.appendChild(tp);tp.animate([{transform:'scale(.3)',opacity:1},{transform:'scale(1.4)',opacity:0}],{duration:500}).onfinish=()=>tp.remove();
  if(e.target.closest('[data-dot]')||sel.length){toggle(id);return}setTimeout(()=>openVol(V.find(v=>v.id===id),()=>{V=vols();draw(0)}),260)});
 const sh=p.querySelector('#vs');const hideSh=()=>sh.classList.remove('on');
 p.querySelector('#vb').addEventListener('click',async e=>{const b=e.target.closest('[data-b]');if(!b)return;const k=b.dataset.b;
  if(k==='add'){const n=prompt('新的一卷叫什么？');if(!n)return;const ty=prompt('类型（小镇/现代/奇幻/悬疑/校园）','小镇')||'小镇';const v={id:'v'+Date.now(),n,ty,cnt:0,up:md(Date.now()),en:[]};V.unshift(v);SV('vols',V);hot=v.id;draw(1)}
  if(k==='im'){p.querySelector('#vf').click()}
  if(k==='exa'){sel=V.map(v=>v.id);draw(0);k2('ex')}
  if(k==='ex')k2('ex');
  if(k==='mg'){if(sel.length<2){toast('至少选两卷');return}const A=V.filter(v=>sel.includes(v.id));const t=A[0];A.slice(1).forEach(v=>{(v.en||[]).forEach(e=>{if(!t.en.some(x=>x.n===e.n))t.en.push(e)});t.cnt=(t.cnt||0)+(v.en&&v.en.length?0:v.cnt||0)});V=V.filter(v=>!sel.slice(1).includes(v.id));t.up=md(Date.now());SV('vols',V);syncWB(V);toast('已合并进《'+t.n+'》');sel=[];hot=t.id;draw(0)}
  if(k==='del'){if(!confirm('删掉这 '+sel.length+' 卷？'))return;V=V.filter(v=>!sel.includes(v.id));SV('vols',V);syncWB(V);sel=[];draw(0)}});
 function k2(){const A=V.filter(v=>sel.includes(v.id));let f=0;sh.innerHTML=`<h5>导出 ${A.length} 卷世界书</h5>${['枯枝信卷 .kzx（含插图与红线）','通用 JSON（可导入其他应用）','纯文本 .txt'].map((t,i)=>`<label data-f="${i}" class="${i===0?'on':''}"><i></i>${t}</label>`).join('')}<div class="pbtn" id="pb"><u></u><span>导出</span></div>`;sh.classList.add('on');
  sh.querySelectorAll('label').forEach(l=>l.onclick=()=>{f=+l.dataset.f;sh.querySelectorAll('label').forEach(x=>x.classList.toggle('on',x===l))});
  sh.querySelector('#pb').onclick=async()=>{const pb=sh.querySelector('#pb');pb.querySelector('span').textContent='导出中…';pb.querySelector('u').style.width='100%';await wait(1700);
   let blob,name;if(f===0){blob=new Blob([JSON.stringify({kzx:1,app:'枯枝信',red:sel,vols:A})],{type:'application/json'});name='枯枝信-'+A.length+'卷.kzx'}else if(f===1){blob=new Blob([JSON.stringify(A.map(v=>({name:v.n,type:v.ty,entries:(v.en||[]).map(e=>({name:e.n,keys:(e.k||'').split(','),content:e.t,constant:!!e.a}))})),null,1)],{type:'application/json'});name='worldbook-'+A.length+'.json'}else{blob=new Blob([A.map(v=>`《${v.n}》${v.ty}\n`+(v.en||[]).map(e=>`【${e.n}】${e.t}`).join('\n')).join('\n\n')],{type:'text/plain'});name='世界书.txt'}
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();pb.querySelector('span').textContent='已导出';await wait(700);hideSh();sel=[];draw(0)}}
 p.querySelector('#vf').onchange=async e=>{const fl=e.target.files[0];if(!fl)return;const txt=await fl.text();let arr=[];let nm=fl.name.replace(/\.(json|kzx|txt)$/i,'');
  try{const j=JSON.parse(txt);const pick=o=>{if(!o)return;if(o.vols){o.vols.forEach(v=>arr.push({vol:v.n,ty:v.ty,en:v.en||[]}));return}if(Array.isArray(o)){o.forEach(pick);return}const ents=o.entries?(Array.isArray(o.entries)?o.entries:Object.values(o.entries)):null;if(ents){arr.push({vol:o.name||nm,ty:o.type||'现代',en:ents.map((x,i)=>({id:Date.now()+i,n:x.name||x.comment||(Array.isArray(x.keys||x.key)?(x.keys||x.key)[0]:'')||'词条'+(i+1),k:[].concat(x.keys||x.key||[]).join(','),t:x.content||x.text||'',a:x.constant?1:0,on:x.disable?0:1,c:'其他'}))});return}if(o.n&&o.t!==undefined)arr.push({vol:nm,ty:'现代',en:[o]})};pick(j)}
  catch(_){const en=txt.split(/\n(?=【)/).map((s,i)=>{const m=s.match(/^【(.+?)】([\s\S]*)/);return m?{id:Date.now()+i,n:m[1],k:m[1],t:m[2].trim(),a:0,on:1,c:'其他'}:null}).filter(Boolean);arr.push({vol:nm,ty:'现代',en:en.length?en:[{id:Date.now(),n:nm,k:nm,t:txt.slice(0,4000),a:0,on:1,c:'其他'}]})}
  const total=arr.reduce((s,a)=>s+a.en.length,0);sh.innerHTML=`<h5>导入世界书</h5><div class="chip">${esc(fl.name)} · ${total} 条词条</div><div class="pl2" id="pl"></div><p style="font-size:2.7vw;color:#999;margin-top:3vw" id="ptx">解析词条…</p>`;sh.classList.add('on');
  await wait(100);sh.querySelector('#pl').style.width='100%';await wait(1500);let last=null;
  arr.forEach(a=>{let v=V.find(x=>x.n===a.vol);if(!v){v={id:'v'+Date.now()+Math.random().toString(36).slice(2,5),n:a.vol,ty:a.ty,cnt:0,en:[]};V.unshift(v)}a.en.forEach(e=>{const o=v.en.find(x=>x.n===e.n);if(o)Object.assign(o,e);else v.en.push(e)});v.up=md(Date.now());last=v.id});
  SV('vols',V);syncWB(V);sh.querySelector('#ptx').textContent='已导入，重名词条已自动合并';sh.querySelector('#ptx').style.color='#a3202c';await wait(1300);hideSh();hot=last;draw(1);e.target.value=''};
 p.addEventListener('click',e=>{if(sh.classList.contains('on')&&!e.target.closest('.sht')&&!e.target.closest('.bar'))hideSh()})}
function openVol(v,done){if(!v)return;const V=vols();const vv=V.find(x=>x.id===v.id);const list=()=>(vv.en||[]).map((e,i)=>`<div class="ve" data-i="${i}" style="border-bottom:1px solid #2e2d2f;padding:4vw 0;${e.on===0?'opacity:.4':''}"><b style="font-size:3.6vw">${esc(e.n)}</b>${e.a?'<em style="color:#c0303c;font-size:2.4vw;margin-left:2vw;font-style:normal">常驻</em>':''}<p style="margin:1.4vw 0 0;font-size:2.6vw;color:#8f8c87;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc((e.k||'')+' · '+(e.t||'').slice(0,40))}</p></div>`).join('');
 const p=sheetX('dark',`<div class="sc"><div class="wbh"><b>${esc(vv.n)}</b><small>${esc(vv.ty)} · ${vCount(vv)} 条词条 · 更新 ${esc(vv.up)}</small></div><div id="vel" style="margin-top:8vw;padding-bottom:30vw">${list()||`<p style="text-align:center;color:#77746f;font-size:3vw;margin-top:16vw">这一卷还没有写下词条。</p>`}</div></div><div class="bar"><b data-b="ren">改名</b><span class="g2" data-b="del">删卷</span><span class="pl" data-b="add">＋</span></div>`);
 p._onclose=done;
 p.querySelector('#vel').onclick=e=>{const r=e.target.closest('[data-i]');if(r)editEntry(vv,+r.dataset.i,()=>{p._close()})};
 p.querySelector('.bar').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;if(b.dataset.b==='add')editEntry(vv,-1,()=>p._close());if(b.dataset.b==='ren'){const n=prompt('卷名',vv.n);if(n){vv.n=n;SV('vols',V);p._close()}}if(b.dataset.b==='del'){if(confirm('删掉《'+vv.n+'》？')){const i=V.indexOf(vv);V.splice(i,1);SV('vols',V);syncWB(V);p._close()}}}}
function editEntry(vv,i,after){const V=vols();const v=V.find(x=>x.id===vv.id);const e=i>=0?v.en[i]:{id:Date.now(),n:'',k:'',t:'',a:0,on:1,c:'其他'};
 const ip='width:100%;background:none;border:0;border-bottom:1px solid #3a3937;color:#e6e3de;font-family:var(--serif);font-size:16px;padding:2.4vw 0;outline:none;border-radius:0';
 const p=sheetX('dark',`<div class="sc"><div class="wbh"><b>${esc(v.n)}</b><small>${i>=0?'第 '+(i+1)+' 条':'新词条'}</small></div><div style="margin-top:6vw;font-size:2.4vw;color:#77746f">名</div><input id="en" style="${ip};font-size:20px" value="${esc(e.n)}"><div style="margin-top:4vw;font-size:2.4vw;color:#77746f">唤起它的词 · 逗号分开</div><input id="ek" style="${ip}" value="${esc(e.k||'')}"><div style="margin-top:4vw;font-size:2.4vw;color:#77746f">正文</div><textarea id="et" style="${ip};min-height:40vh;resize:none;line-height:1.8">${esc(e.t||'')}</textarea>
 <div style="display:flex;gap:6vw;margin:5vw 0 30vw;font-size:3.2vw"><span id="ea" style="color:${e.a?'#e23d4b':'#8f8c87'}">${e.a?'● 常驻':'○ 常驻'}</span><span id="eo" style="color:${e.on!==0?'#e6e3de':'#8f8c87'}">${e.on!==0?'● 启用':'○ 启用'}</span>${i>=0?'<span id="ed" style="color:#77746f">删掉</span>':''}<span id="es" style="margin-left:auto;color:#e23d4b">[ 收好 ]</span></div></div>`);
 p.querySelector('#ea').onclick=ev=>{e.a=e.a?0:1;ev.target.textContent=e.a?'● 常驻':'○ 常驻';ev.target.style.color=e.a?'#e23d4b':'#8f8c87'};p.querySelector('#eo').onclick=ev=>{e.on=e.on===0?1:0;ev.target.textContent=e.on?'● 启用':'○ 启用'};
 const d=p.querySelector('#ed');if(d)d.onclick=()=>{if(!confirm('删掉这条？'))return;v.en.splice(i,1);v.up=md(Date.now());SV('vols',V);syncWB(V);p._close();after&&after()};
 p.querySelector('#es').onclick=()=>{Object.assign(e,{n:p.querySelector('#en').value.trim()||'无题',k:p.querySelector('#ek').value.replace(/[，、\s]+/g,','),t:p.querySelector('#et').value});if(i<0)v.en.push(e);v.up=md(Date.now());SV('vols',V);syncWB(V);toast('收好了');p._close();after&&after()}}

/* ---------- 角色档案 ---------- */
var PF0=()=>({no:'031',hair:'灰',wear:'旧呢大衣',mark:'左手缠红线',rel:[['陆沉','旧识'],['哑巴灯匠','欠他一封信']],h:168,name:CN(),sex:'女',age:'24',id:'旧邮局的夜班邮差',wb:'枯枝镇',rd:[.72,.55,.42,.78,.8],tags:['安静','固执','怕雷','念旧','嘴硬心软'],note:'她每晚替不存在的人送信，直到某天，收到一封写给自己的。'});
var RDN=['温柔','理智','勇气','孤独','执念'];
function profPersona(P){return `${P.name}，${P.sex}，${P.age}岁，${P.id}。来自《${P.wb}》。发色${P.hair}，常穿${P.wear}，${P.mark}。性格：${P.tags.join('、')}。${RDN.map((n,i)=>n+Math.round(P.rd[i]*10)).join('，')}（满分10）。关系：${P.rel.map(r=>r[0]+'（'+r[1]+'）').join('、')}。背景：${P.note}`}
function radarPts(rd,cx,cy,R){return rd.map((v,i)=>{const a=(-90+i*72)*Math.PI/180;return[cx+Math.cos(a)*R*v,cy+Math.sin(a)*R*v]})}
async function genProfile(){const base=PF0();const per=(S.persona||'').trim();const lore=(typeof WB!=='undefined'?WB:[]).filter(e=>e.a).slice(0,5).map(e=>e.n+'：'+e.t.slice(0,120)).join('\n');
 if(S.key&&S.base){try{const r=await fetch(S.base.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.key},body:JSON.stringify({model:S.model||'gpt-4o-mini',temperature:.7,messages:[{role:'system',content:'根据人设生成角色档案，只输出 JSON：{"sex":"","age":"","id":"一句身份","hair":"发色一两个字","wear":"衣着四五个字","mark":"一个外貌标志","rel":[["关系人","关系"],["关系人","关系"]],"h":身高数字,"wb":"所属世界书卷名","rd":[温柔,理智,勇气,孤独,执念 五个0到1的小数],"tags":["四到六个两三字的性格词"],"note":"一句背景，30字内，克制"}'},{role:'user',content:'名字：'+CN()+'\n人设：'+per+'\n世界：'+lore}]})});const j=await r.json();const t=j.choices?.[0]?.message?.content||'';const m=t.match(/\{[\s\S]*\}/);if(m){const o=JSON.parse(m[0]);return Object.assign(base,o,{name:CN(),no:base.no})}}catch(_){}}
 const P=Object.assign(base,{name:CN()});if(per){const parts=per.split(/[，,。、；;\s]+/).map(x=>x.trim()).filter(x=>x&&x.length<=4&&!/^[男女]$/.test(x)&&!/\d|岁/.test(x));if(parts.length>=2)P.tags=parts.slice(0,6);P.note=per.replace(/\s+/g,'').slice(0,40)+(per.length>40?'…':'');const sx=per.match(/[男女]/);if(sx)P.sex=sx[0];const ag=per.match(/(\d{1,3})\s*岁/);if(ag)P.age=ag[1]}return P}
function openRole(force){const saved=LS('prof',null),draft=LS('profDraft',null);
 if(!saved&&!draft&&!force&&(S.persona||'').trim().length>6){toast('正在按人设生成档案…');genProfile().then(P=>{SV('profDraft',P);openRole(1)});return}
 let P=Object.assign(PF0(),draft||{},saved||{});P.name=CN()||P.name;
 const fields=[['名字','name'],['性别','sex'],['年龄','age'],['身份','id'],['世界书','wb']];
 const p=sheetX('grid2',`<div class="sc"><div class="hd"><div><small class="it2">CHARACTER · SPEC</small><b>角色档案 · ${LS('prof',null)?'已归档':'新建'}</b></div><span class="no it2">No. ${esc(P.no)}</span></div>
 <div class="bust"><svg viewBox="0 0 100 66" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">
  <ellipse class="drw2" pathLength="1" cx="27" cy="20" rx="7.4" ry="9.6" fill="none" stroke="#3a4080" stroke-width=".35"/>
  <path class="drw2" pathLength="1" d="M19.6 16 C21 8 33 8 34.4 16" fill="none" stroke="#3a4080" stroke-width=".35"/><path class="drw2" pathLength="1" d="M18.6 17 C20 6 34 6 35.4 17" fill="none" stroke="#3a4080" stroke-width=".3"/>
  <path class="drw2" pathLength="1" d="M23.5 29 L25.5 32 L18 37 L13 39 L10.5 52 M30.5 29 L28.5 32 L35 36 L40 39 L42.5 52 M25.5 32 Q27 33.5 28.5 32" fill="none" stroke="#3a4080" stroke-width=".35"/>
  <g class="cls2" style="opacity:0;transition:opacity .6s"><circle cx="23" cy="9.6" r=".6" fill="#7d1d27"/><path class="drw2" pathLength="1" d="M23 9.6 L57 6" stroke="#7d1d27" stroke-width=".22" fill="none"/>
  <circle cx="34" cy="47" r=".6" fill="#7d1d27"/><path class="drw2" pathLength="1" d="M34 47 L57 21" stroke="#7d1d27" stroke-width=".22" fill="none"/>
  <circle cx="10.8" cy="50" r=".6" fill="#7d1d27"/><path class="drw2" pathLength="1" d="M10.8 50 L57 36" stroke="#7d1d27" stroke-width=".22" fill="none"/></g>
  <g class="rels" style="opacity:0;transition:opacity .6s">${P.rel.map((r,i)=>`<path d="M46 ${49+i*8} L55 ${49+i*8} M53.6 ${48.2+i*8} L55 ${49+i*8} L53.6 ${49.8+i*8}" stroke="#2a3170" stroke-width=".3" fill="none"/>`).join('')}</g>
  <g class="rul" style="opacity:0;transition:opacity .6s"><line x1="1" y1="60" x2="52" y2="60" stroke="#c9c8d6" stroke-width=".5"/><text x="1" y="64" font-size="1.8" fill="#aaa" font-style="italic">0</text><text x="52" y="64" font-size="1.8" fill="#aaa" font-style="italic" text-anchor="end">${esc(P.h)} cm</text></g></svg>
  <div class="cl rv" data-e="hair" style="left:57%;top:4%"><small>发色</small>${esc(P.hair)}</div><div class="cl rv" data-e="wear" style="left:57%;top:27%"><small>衣着</small>${esc(P.wear)}</div><div class="cl rv" data-e="mark" style="left:57%;top:50%"><small>标志</small>${esc(P.mark)}</div>
  ${P.rel.map((r,i)=>`<div class="rl rv" data-rel="${i}" style="left:56.5%;top:${70.5+i*12}%">${esc(r[0])} <small>(${esc(r[1])})</small></div>`).join('')}</div>
 <div class="pf" style="border-top:1.2px solid #1b1b1b">${fields.map((f,i)=>`<div data-f="${f[1]}"><em>${p2(i+1)}</em><s>${f[0]}</s><p style="${f[1]==='wb'?'color:#8a2a33':''}" data-v></p></div>`).join('')}</div>
 <div style="display:flex;gap:2vw;margin-top:1vw"><svg id="rdr" viewBox="0 0 100 92" style="width:47%;overflow:visible;touch-action:none">
  ${[1,.66,.33].map(k=>`<polygon points="${radarPts([k,k,k,k,k],50,48,36).map(x=>x.join(',')).join(' ')}" fill="none" stroke="#cfcdc9" stroke-width=".4"/>`).join('')}
  ${radarPts([1,1,1,1,1],50,48,36).map(x=>`<line x1="50" y1="48" x2="${x[0]}" y2="${x[1]}" stroke="#dcdad6" stroke-width=".3"/>`).join('')}
  <polygon id="rdp" points="${radarPts([0,0,0,0,0],50,48,36).map(x=>x.join(',')).join(' ')}" fill="rgba(138,42,51,.26)" stroke="#8a2a33" stroke-width=".4"/>
  ${radarPts([1.22,1.22,1.22,1.22,1.22],50,48,36).map((x,i)=>`<text x="${x[0]}" y="${x[1]+1.4}" font-size="4" fill="#444" text-anchor="middle" font-family="Songti SC,serif">${RDN[i]}</text>`).join('')}
  <g id="rdh"></g></svg>
  <div style="flex:1;padding-top:3vw"><div style="font-size:2.6vw;color:#aaa">性格 [tags]</div><div id="tgs" style="margin-top:2vw"></div><div style="font-size:2.6vw;color:#aaa;margin-top:3vw">背景 / note</div><div id="nt" style="font-size:3.1vw;line-height:1.75;margin-top:1.6vw;min-height:14vw" data-e="note"></div></div></div>
 <div style="font-size:2.6vw;color:#aaa;margin-top:5vw">人设 / persona · 写在这里，再点「按人设生成」</div><textarea id="pso" style="width:100%;min-height:26vw;border:0;border-bottom:1px solid #1b1b1b;background:repeating-linear-gradient(transparent 0 7.4vw,#dcdad6 7.4vw calc(7.4vw + 1px));line-height:7.4vw;font-family:var(--serif);font-size:15px;outline:none;resize:none;color:#1b1b1b;padding:0;border-radius:0">${esc(S.persona||'')}</textarea><div class="acts" style="justify-content:space-between;margin:5vw 0 8vw"><span data-a="imp" style="color:#aaa">[ 导入角色卡 ]</span><span data-a="gen" style="color:#2a3170">[ 按人设生成 ]</span><span data-a="sv" style="color:#8a2a33;font-weight:700">[ 保存档案 ]</span></div>
 <div class="stamp">FILED · 已归档</div><input type="file" id="cf" accept=".json,.png,image/png,application/json" style="display:none"></div>`);
 const sv=p.querySelector('.bust svg');
 const renderTags=(anim)=>{p.querySelector('#tgs').innerHTML=P.tags.map((t,i)=>`<span class="tg2${anim?'':' on'}" data-t="${i}">[${esc(t)}]</span>`).join('')+'<span class="tg2 on" data-t="+" style="color:#bbb">[+]</span>';if(anim)p.querySelectorAll('.tg2').forEach((e,i)=>setTimeout(()=>e.classList.add('on'),i*160))};
 const setRadar=(rd)=>{p.querySelector('#rdp').setAttribute('points',radarPts(rd,50,48,36).map(x=>x.join(',')).join(' '));p.querySelector('#rdh').innerHTML=radarPts(rd,50,48,36).map((x,i)=>`<circle data-h="${i}" cx="${x[0]}" cy="${x[1]}" r="2.6" fill="transparent"/><circle cx="${x[0]}" cy="${x[1]}" r=".9" fill="#8a2a33"/>`).join('')};
 (async()=>{await wait(300);sv.querySelectorAll('ellipse.drw2').forEach(e=>e.classList.add('on'));await wait(500);sv.querySelectorAll('path.drw2').forEach((e,i)=>{if(!e.closest('.cls2'))e.classList.add('on')});await wait(900);
  sv.querySelector('.cls2').style.opacity=1;sv.querySelectorAll('.cls2 .drw2').forEach(e=>e.classList.add('on'));await wait(500);p.querySelectorAll('.bust .cl').forEach((e,i)=>on(p,e,i*250));await wait(900);sv.querySelector('.rel s')||0;sv.querySelector('.rels').style.opacity=1;p.querySelectorAll('.bust .rl').forEach((e,i)=>on(p,e,i*250));sv.querySelector('.rul').style.opacity=1;
  await wait(500);for(const f of fields){if(p._dead)return;const el=p.querySelector(`[data-f="${f[1]}"] [data-v]`);await typeInto(p,el,f[1]==='wb'?'《'+P.wb+'》':String(P[f[1]]),70)}
  const st=performance.now();const anim=t=>{const k=Math.min(1,(t-st)/900);setRadar(P.rd.map(v=>v*(1-Math.pow(1-k,3))));if(k<1&&!p._dead)requestAnimationFrame(anim)};requestAnimationFrame(anim);
  await wait(700);renderTags(1);await wait(P.tags.length*160+300);await typeInto(p,p.querySelector('#nt'),P.note,60)})();
 const ed=(k,lab)=>{const v=prompt(lab,P[k]);if(v===null)return;P[k]=v.trim();return 1};
 p.querySelector('.bust').onclick=e=>{const c=e.target.closest('[data-e]');if(c){const lb={hair:'发色',wear:'衣着',mark:'标志'}[c.dataset.e];if(ed(c.dataset.e,lb))c.innerHTML=`<small>${lb}</small>${esc(P[c.dataset.e])}`;return}const r=e.target.closest('[data-rel]');if(r){const i=+r.dataset.rel;const n=prompt('关系人（留空删掉）',P.rel[i][0]);if(n===null)return;if(!n.trim()){P.rel.splice(i,1);p._close();setTimeout(openRole,600);return}const d=prompt('关系',P.rel[i][1])||'';P.rel[i]=[n.trim(),d];r.innerHTML=`${esc(n)} <small>(${esc(d)})</small>`}};
 p.querySelector('.pf').onclick=e=>{const r=e.target.closest('[data-f]');if(!r)return;const f=fields.find(x=>x[1]===r.dataset.f);if(ed(f[1],f[0]))r.querySelector('[data-v]').textContent=f[1]==='wb'?'《'+P.wb+'》':P[f[1]]};
 p.querySelector('#tgs').onclick=e=>{const t=e.target.closest('[data-t]');if(!t)return;if(t.dataset.t==='+'){const v=prompt('加一个性格词');if(v){P.tags.push(v.trim());renderTags(0)}return}if(confirm('去掉「'+P.tags[+t.dataset.t]+'」？')){P.tags.splice(+t.dataset.t,1);renderTags(0)}};
 p.querySelector('#nt').onclick=()=>{if(ed('note','背景'))p.querySelector('#nt').textContent=P.note};
 const rs=p.querySelector('#rdr');let dh=-1;rs.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(h){dh=+h.dataset.h;rs.setPointerCapture(e.pointerId)}});
 rs.addEventListener('pointermove',e=>{if(dh<0)return;const pt=rs.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const l=pt.matrixTransform(rs.getScreenCTM().inverse());const a=(-90+dh*72)*Math.PI/180;const proj=((l.x-50)*Math.cos(a)+(l.y-48)*Math.sin(a))/36;P.rd[dh]=Math.max(.05,Math.min(1,proj));setRadar(P.rd)});rs.addEventListener('pointerup',()=>dh=-1);
 p.querySelector('.acts').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='imp')p.querySelector('#cf').click();if(a.dataset.a==='gen'){S.persona=p.querySelector('#pso').value.trim();SV('set',S);a.textContent='[ 生成中… ]';genProfile().then(G=>{SV('profDraft',G);SV('prof',null);p._close();setTimeout(()=>openRole(1),620)});return}
  if(a.dataset.a==='sv'){if(LS('prof',null)===null)P.no=p2(LS('profN',30)+1).padStart(3,'0');SV('profN',+P.no);SV('prof',P);SV('profDraft',null);S.char=P.name;S.persona=p.querySelector('#pso').value.trim()||profPersona(P);S.profile=profPersona(P);SV('set',S);try{applyNames()}catch(_){}tick();renderMemo();const s=p.querySelector('.stamp');s.classList.remove('on');void s.offsetWidth;s.classList.add('on');if(navigator.vibrate)navigator.vibrate(15);toast('档案已归档')}};
 p.querySelector('#cf').onchange=async e=>{const f=e.target.files[0];if(!f)return;let card=null;try{if(/png$/i.test(f.name)||f.type==='image/png'){const b=new Uint8Array(await f.arrayBuffer());let i=8;while(i<b.length){const len=(b[i]<<24|b[i+1]<<16|b[i+2]<<8|b[i+3])>>>0;const ty=String.fromCharCode(...b.slice(i+4,i+8));if(ty==='tEXt'){const d=b.slice(i+8,i+8+len);const z=d.indexOf(0);const key=new TextDecoder().decode(d.slice(0,z));if(key==='chara'||key==='ccv3'){const b64=new TextDecoder().decode(d.slice(z+1));card=JSON.parse(decodeURIComponent(escape(atob(b64))));if(key==='ccv3')break}}i+=12+len}}else card=JSON.parse(await f.text())}catch(err){toast('读不出这张角色卡');return}
  if(!card){toast('这张图里没有角色卡');return}const d=card.data||card;P.name=d.name||P.name;P.note=[d.description,d.personality,d.scenario].filter(Boolean).join('\n').slice(0,600)||P.note;if(d.tags&&d.tags.length)P.tags=d.tags.slice(0,6);
  const bk=d.character_book;if(bk&&bk.entries){const V=vols();V.unshift({id:'v'+Date.now(),n:bk.name||d.name+'的世界',ty:'现代',cnt:0,up:md(Date.now()),en:bk.entries.map((x,i)=>({id:Date.now()+i,n:x.name||x.comment||[].concat(x.keys||[])[0]||'词条'+(i+1),k:[].concat(x.keys||[]).join(','),t:x.content||'',a:x.constant?1:0,on:x.enabled===false?0:1,c:'其他'}))});SV('vols',V);syncWB(V);P.wb=V[0].n}
  SV('prof',P);S.char=P.name;S.persona=profPersona(P);SV('set',S);toast('已导入 '+P.name);p._close();setTimeout(openRole,620)}}

/* ---------- 线下见面 ---------- */
function treeSVG(){let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const segs=[];
 const br=(x,y,a,l,w,d)=>{if(d>7||l<4)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;const mx=(x+x2)/2+(rnd()-.5)*l*.25,my=(y+y2)/2+(rnd()-.5)*l*.25;segs.push([x,y,mx,my,x2,y2,w,d]);const n=d<2?2:2+(rnd()<.35?1:0);for(let i=0;i<n;i++)br(x2,y2,a+(rnd()-.5)*1.25-(d<3?.12:0),l*(.66+rnd()*.16),w*.66,d+1)};
 br(14,138,-0.48,44,7,0);br(40,124,-0.95,28,4,1);br(70,104,-0.22,32,4,1);
 const path=(s)=>`M${s[0].toFixed(1)} ${s[1].toFixed(1)}Q${s[2].toFixed(1)} ${s[3].toFixed(1)} ${s[4].toFixed(1)} ${s[5].toFixed(1)}`;
 return `<svg viewBox="0 0 220 150" style="width:94%;margin-left:3%;overflow:visible"><defs><mask id="tm"><circle id="tmc" cx="14" cy="138" r="0" fill="#fff"/></mask></defs><g mask="url(#tm)" stroke-linecap="round" fill="none">
 <g stroke="#7a7975">${segs.filter(s=>s[6]>1.3).map(s=>`<path d="${path(s)}" stroke-width="${(s[6]+.9).toFixed(2)}"/>`).join('')}</g>
 <g stroke="#f1f0ed">${segs.filter(s=>s[6]>1.3).map(s=>`<path d="${path(s)}" stroke-width="${(s[6]-.2).toFixed(2)}"/>`).join('')}</g>
 <g stroke="#8d8c88">${segs.filter(s=>s[6]<=1.3).map(s=>`<path d="${path(s)}" stroke-width="${Math.max(.18,s[6]*.32).toFixed(2)}"/>`).join('')}</g></g>
 <g class="hang" style="opacity:0;transition:opacity .8s;transform-origin:196px 40px"><line x1="196" y1="40" x2="197" y2="98" stroke="#555" stroke-width=".4"/><g transform="translate(186 98) rotate(-6)"><rect width="22" height="14" fill="#f3f2ef" stroke="#555" stroke-width=".5"/><path d="M0 0 L11 8 L22 0" fill="none" stroke="#555" stroke-width=".5"/><circle cx="11" cy="8" r="1.4" fill="#8a2a33"/></g></g></svg>`}
var OPEN0=()=>[{t:'nr',x:`雨停之前，你终于走到了镇口那棵枯树下。${CN()} 撑着一把旧伞，一封没写地址的信，压在掌心。`},{t:'hm',x:'你来了。',a:'把伞往你那边偏了偏。'}];
var OPT0=['接过那封信','先不拆','问在等谁'];
function enName(){const n=CN();const M={温:'WEN',迟:'CHI',白:'BAI',鸦:'YA',陆:'LU',沉:'CHEN'};return n.split('').map(c=>M[c]||'').join(' ').trim()||'HIM'}
function openMeet(){let M=LS('meet',null);const fresh=!M;if(!M)M={log:OPEN0(),opts:OPT0,dist:.5,bpm:86,ps:'雨会停，信会到。'};let mode='act';
 const p=sheetX('',`<div class="rain" style="position:absolute;inset:0;pointer-events:none">${Array.from({length:26},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${(i*.37)%1.6}s;animation-duration:${1.3+(i%5)*.15}s"></i>`).join('')}</div>
 <div class="sc" style="padding-bottom:34vw"><div class="mt"><div style="padding-left:4vw"><b>线下见面</b><small>NO.07 · OFFLINE</small></div><div style="margin-left:auto;font-size:2.4vw;color:#888;padding-top:1vw">${esc(CN())}　在你身边　<span style="display:inline-block;width:1.6vw;height:1.6vw;border-radius:50%;background:#a3202c;vertical-align:1px;animation:blink 2.4s infinite"></span></div></div>
 <div style="position:relative;margin-top:2vw"><div class="rv" id="loc" style="position:absolute;left:0;top:2vw;z-index:2"><b style="font-size:3.2vw;display:block">旧邮局</b><span style="font-size:2.5vw">镇口枯树下</span><div style="font-size:1.8vw;color:#888;letter-spacing:.2vw;margin-top:.6vw">${md(Date.now())}  ${p2(new Date().getHours())}:${p2(new Date().getMinutes())}  RAIN 7°</div></div><div style="position:relative;width:100%;padding-top:74.2%"><img id="trI" src="tree.png" style="position:absolute;left:0;top:1.7%;width:81.7%;clip-path:circle(0% at 0% 100%);-webkit-clip-path:circle(0% at 0% 100%);transition:clip-path 2.4s cubic-bezier(.5,0,.3,1),-webkit-clip-path 2.4s cubic-bezier(.5,0,.3,1)"><img class="hang" src="envh.png" style="position:absolute;left:72.8%;top:40.8%;width:18%;opacity:0;transition:opacity .8s;transform-origin:50% 0"></div></div>
 <div style="display:flex;align-items:flex-end;border-bottom:1px solid #e3e1dd;padding-bottom:3vw;margin-top:2vw"><div class="rv" id="dst" style="display:flex;align-items:center;font-size:2.6vw;color:#8a2a33"><span style="width:1.6vw;height:1.6vw;border-radius:50%;border:1px solid #555;display:inline-block"></span><span id="dl" style="display:inline-block;height:1px;background:#888;width:22vw;transition:width 2s ease"></span><span style="width:1.8vw;height:1.8vw;border-radius:50%;background:#8a2a33;display:inline-block"></span><span id="dv" style="margin-left:1.6vw;color:#333">5.7 m</span></div>
 <div class="rv" id="ecg" style="margin-left:auto;text-align:left"><div style="font-size:1.7vw;color:#999"><span id="bpm">${M.bpm}</span> bpm</div><svg viewBox="0 0 100 14" style="width:26vw;height:4vw;overflow:hidden"><g id="ecgg"><polyline points="${Array.from({length:6},(_,i)=>{const o=i*40;return `${o},10 ${o+12},10 ${o+14},10 ${o+16},2 ${o+18},13 ${o+20},10 ${o+40},10`}).join(' ')}" fill="none" stroke="#555" stroke-width=".7"/></g></svg></div></div>
 <div class="log" id="lg" style="margin-top:5vw"></div></div>
 <div class="ps" id="ps">P.S.　${esc(M.ps||'')}</div>
 <div class="inb"><b>落笔</b><em id="md">动作 ›</em><input id="mi" placeholder="描写你的动作或说的话…" enterkeyhint="send"><span class="go" id="mg">→</span></div>`);
 const lg=p.querySelector('#lg');const ecg=p.querySelector('#ecgg');
 ecg.animate([{transform:'translateX(0)'},{transform:'translateX(-40px)'}],{duration:60000/M.bpm,iterations:Infinity});
 (async()=>{setTimeout(()=>{const ti=p.querySelector('#trI');ti.style.clipPath=ti.style.webkitClipPath='circle(150% at 0% 100%)'},80);await wait(400);on(p,p.querySelector('#loc'),0);await wait(900);
  const hg=p.querySelector('.hang');hg.style.opacity=1;hg.animate([{transform:'rotate(2.4deg)'},{transform:'rotate(-2.4deg)'}],{duration:2600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  await wait(400);on(p,p.querySelector('#dst'),0);await wait(300);p.querySelector('#dl').style.width='3vw';const dv=p.querySelector('#dv');let d=5.7;const tt=setInterval(()=>{d=Math.max(M.dist,d-.45);dv.textContent=d.toFixed(1)+' m';if(d<=M.dist)clearInterval(tt)},90);await wait(500);on(p,p.querySelector('#ecg'),0);
  for(const it of M.log){if(p._dead)return;await addLine(it,fresh);}showOpts(M.opts);setTimeout(()=>p.querySelector('#ps').style.opacity=1,600)})();
 async function addLine(it,anim){const d=document.createElement('div');const nm=enName();
  if(it.t==='nr'){d.className='nr';lg.appendChild(d);anim?await typeInto(p,d,it.x,40):d.textContent=it.x}
  else if(it.t==='hm'){d.className='hm';d.innerHTML=`<s>${nm}</s><div><b>— </b><small></small></div>`;lg.appendChild(d);const b=d.querySelector('b'),sm=d.querySelector('small');if(anim){await typeInto(p,b,'— '+it.x,70);if(it.a){await wait(200);await typeInto(p,sm,it.a,45)}}else{b.textContent='— '+it.x;sm.textContent=it.a||''}}
  else{d.className='yo';d.innerHTML=`<div><b>${esc(it.x||'')}</b><small>${it.a?'('+esc(it.a)+')':''}</small></div><s>YOU</s>`;lg.appendChild(d)}
  p.querySelector('.sc').scrollTo({top:1e6,behavior:'smooth'});await wait(anim?260:0)}
 function showOpts(O){p.querySelectorAll('.opt').forEach(x=>x.remove());if(!O||!O.length)return;const o=document.createElement('div');o.className='opt';o.innerHTML=O.map((x,i)=>`<div data-o="${i}"><em>${['i.','ii.','iii.'][i]||''}</em><span>${esc(x)}</span></div>`).join('');lg.appendChild(o);o.querySelectorAll('div').forEach((e,i)=>setTimeout(()=>e.classList.add('on'),i*260));
  o.onclick=e=>{const r=e.target.closest('[data-o]');if(!r)return;r.classList.add('pk');o.querySelectorAll('div').forEach(x=>{if(x!==r)x.style.opacity=0});setTimeout(()=>{o.remove();turn(O[+r.dataset.o],'act')},700)}}
 p.querySelector('#md').onclick=e=>{mode=mode==='act'?'say':'act';e.target.textContent=(mode==='act'?'动作':'对话')+' ›'};
 const send=()=>{const v=p.querySelector('#mi').value.trim();if(!v)return;p.querySelector('#mi').value='';p.querySelectorAll('.opt').forEach(x=>x.remove());turn(v,mode)};
 p.querySelector('#mg').onclick=send;p.querySelector('#mi').onkeydown=e=>{if(e.key==='Enter')send()};
 async function turn(v,m){const it=m==='say'?{t:'yo',x:v}:{t:'yo',x:'',a:v};if(m==='act'){const mm=v.match(/^(.*?)[，,]?[“"「](.+?)[”"」]$/);if(mm){it.a=mm[1]||'';it.x=mm[2]}}
  it.ts=Date.now();M.log.push(it);await addLine(it,0);const dd=document.createElement('div');dd.className='dots3';dd.style.margin='0 0 4vw 12vw';dd.innerHTML='<span></span><span></span><span></span>';lg.appendChild(dd);p.querySelector('.sc').scrollTo({top:1e6,behavior:'smooth'});
  let R=null;try{R=await meetAI(M)}catch(e){R=null}dd.remove();
  if(!R){const F=[{x:'那就……先别拆。陪我等雨停。',a:'伞沿的水一滴一滴落在你们之间。',o:['好','你等的人是谁','把信收进口袋']},{x:'雨小了。',a:'他没有看你，只是把伞又往你那边偏了一点。',o:['靠近一点','说谢谢','什么也不说']},{x:'信会到的。',a:'他的声音很低，像怕惊动这棵树。',o:['问是谁写的','点头','握住他的手']}];R=F[(M.log.length>>1)%F.length];R={him:R.x,act:R.a,opts:R.o,narr:'',bpm:84+(M.log.length%6),dist:.5,ps:'雨会停，信会到。'};if(!S.key)setTimeout(()=>toast('在「设置」填好 API，他会真的回应你'),800)}
  if(R.narr){const n={t:'nr',x:R.narr};M.log.push(n);await addLine(n,1)}const h={t:'hm',x:R.him||'……',a:R.act||'',ts:Date.now(),bpm:R.bpm||M.bpm};M.log.push(h);await addLine(h,1);
  M.opts=R.opts||[];M.bpm=R.bpm||M.bpm;M.ps=R.ps||M.ps;p.querySelector('#bpm').textContent=M.bpm;p.querySelector('#ps').textContent='P.S.　'+(M.ps||'');if(M.log.length>80)M.log=M.log.slice(-80);SV('meet',M);showOpts(M.opts)}
 p.addEventListener('click',e=>{if(e.target.closest('.mt')&&confirm('重新开始这一次见面？')){SV('meet',null);p._close();setTimeout(openMeet,620)}})}
async function meetAI(M){if(!S.key||!S.base)return null;const P=LS('prof',null);const hist=M.log.slice(-16).map(x=>x.t==='nr'?'【旁白】'+x.x:x.t==='hm'?`【${CN()}】${x.x}（${x.a||''}）`:`【你】${x.x||''}（${x.a||''}）`).join('\n');
 const lore=(typeof WB!=='undefined'?WB:[]).filter(e=>e.on!==0&&(e.a||hist.includes((e.k||'').split(',')[0]||'@@'))).slice(0,8).map(e=>e.n+'：'+e.t).join('\n');
 const sys=`你在扮演${CN()}，和「你」线下见面，地点：镇口枯树下，下着小雨。人设：${S.persona||(P?profPersona(P):'')}\n世界设定：${lore}\n他记得：${LS('mem',MEM0()).join('；')}\n只输出一个 JSON：{"narr":"可选，一句旁白，没有就空字符串","him":"${CN()}说的一句话，克制，短","act":"${CN()}的一个小动作，第三人称","opts":["给「你」的三个简短选项"],"bpm":心跳数字,"ps":"一句很短的落款附言"}`;
 const r=await fetch(S.base.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.key},body:JSON.stringify({model:S.model||'gpt-4o-mini',messages:[{role:'system',content:sys},{role:'user',content:hist}],temperature:.9})});
 const j=await r.json();const t=(j.choices?.[0]?.message?.content||'').replace(/^```json|```$/g,'');const m=t.match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):null}

window.KZX={get L(){return L},push(x){L.push(x);SV('letters',L);tick()},reply,days,MEM0,tick};window.KZgo=go;window.KZpage=setPage;window.KZ={tick,setDesk};
})();
