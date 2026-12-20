/* 枯枝信 · 开屏 + 入镇须知 + 一机一码 */
(function(){
const SALT='04c64390a33d8d9016f8269e46973e1436941214f4b1f9aeb5cecd11c0877622';
const AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem('yl_'+k))??d}catch(_){return d}},SV=(k,v)=>localStorage.setItem('yl_'+k,JSON.stringify(v));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)]}

const css=`
#kzsp{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:200;background:#f4f3f0;color:#1b1b1b;font-family:var(--serif,'Songti SC',serif);overflow:hidden;transition:opacity .9s}
#kzsp *{box-sizing:border-box}
#kzsp .a{position:absolute;opacity:0;transition:opacity 1.2s ease,transform 1.4s cubic-bezier(.2,.7,.2,1)}
#kzsp .a.on{opacity:1;transform:none!important}
#kzsp img{mix-blend-mode:multiply;display:block;width:100%}
#kzsp .bx{border:1px solid #555}#kzsp .rbx{border:1px solid #9a5a62}
#kzsp .it{font-style:italic;color:#555}
#kzsp .cap{font-size:2.2vw;font-style:italic;color:#999}
#kzsp svg .dr{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);transition:stroke-dashoffset 2.2s ease}
#kzsp svg.on .dr{stroke-dashoffset:0}
@keyframes kzbeat{0%,100%{transform:scale(1)}12%{transform:scale(1.045)}24%{transform:scale(.99)}36%{transform:scale(1.03)}50%{transform:scale(1)}}
#kzsp .beat{animation:kzbeat 1.4s ease-in-out infinite;transform-origin:50% 55%}
@keyframes kzdrop{0%{transform:translateY(-3vw);opacity:0}30%{opacity:1}100%{transform:translateY(6vw);opacity:0}}
#kzsp .drop{position:absolute;width:1.6vw;height:2.2vw;border:1px solid #555;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:kzdrop 2.4s ease-in infinite}
#kzsp .skip{position:absolute;right:5vw;bottom:calc(5vw + env(safe-area-inset-bottom));font-size:2.6vw;color:#aaa;letter-spacing:.2em}
/* 须知 · 挂号回执 */
#kzr{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:199;background:#f4f3f0;overflow-y:auto;font-family:var(--serif,'Songti SC',serif);color:#1b1b1b;opacity:0;transition:opacity .8s;-webkit-overflow-scrolling:touch}
#kzr.on{opacity:1}#kzr *{box-sizing:border-box}
#kzr .in{padding:calc(env(safe-area-inset-top) + 7vw) 6vw 14vw;position:relative;min-height:100%}
#kzr .tr{position:absolute;right:-10vw;top:calc(env(safe-area-inset-top) + 10vw);width:46vw;opacity:.28;pointer-events:none}
#kzr .hd{display:flex;justify-content:space-between;align-items:flex-start;position:relative}
#kzr .hd .l{font-size:3vw}#kzr .hd i.sq{display:inline-block;width:2.4vw;height:2.4vw;background:#7d1d27;vertical-align:-1px;margin-right:2vw}
#kzr .hd em{font-style:italic;color:#666;letter-spacing:.05em}#kzr .hd b{display:block;margin:.8vw 0 0 4.4vw;font-size:3.2vw}
#kzr .no{font-style:italic;color:#2b3a7a;font-size:4.6vw;text-align:right}#kzr .no s{display:block;text-decoration:none;font-size:2.2vw;color:#bbb}
#kzr .slip{position:relative;margin-top:8vw;background:#fbfaf6;border:1px solid #9a9a9a;padding:6vw 5vw 7vw;box-shadow:0 1vw 5vw rgba(0,0,0,.05)}
#kzr .slip:before,#kzr .slip:after{content:'';position:absolute;left:0;right:0;height:2.4vw;background:radial-gradient(circle at 1.2vw 1.2vw,#f4f3f0 .9vw,transparent .95vw) 0 0/2.4vw 2.4vw repeat-x}
#kzr .slip:before{top:-1.2vw}#kzr .slip:after{bottom:-1.2vw}
#kzr .t1{font-size:5.6vw;font-weight:700;letter-spacing:.12em}#kzr .fg{font-size:2.3vw;font-style:italic;color:#b7a2a4}
#kzr .rule{display:flex;gap:3.4vw;padding:4.2vw 0;border-bottom:1px dashed #ccc;align-items:flex-start}
#kzr .rule .n{font-style:italic;color:#2b3a7a;font-size:3.4vw;width:6vw}
#kzr .rule b{font-size:3.6vw;display:block}#kzr .rule p{margin:1.2vw 0 0;font-size:2.8vw;color:#777;line-height:1.75}
#kzr .ck{margin-left:auto;flex-shrink:0;width:11vw;height:11vw;position:relative;display:flex;align-items:center;justify-content:center;font-size:2.3vw;color:#c9a0a4;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#kzr .ck:before{content:'';position:absolute;inset:0;border:1px dashed #c9b3b5;border-radius:50%}
#kzr .ck i{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;color:#fff;font-size:3.6vw;font-weight:700;background:radial-gradient(circle at 38% 32%,#a83440,#74141e 72%);box-shadow:inset 0 0 0 .6vw rgba(255,255,255,.12);opacity:0;transform:scale(1.9) rotate(-26deg);will-change:transform,opacity;transition:transform .32s cubic-bezier(.3,1.5,.5,1),opacity .14s}
#kzr .ck.on i{opacity:1;transform:scale(1) rotate(-12deg)}
#kzr .btn{display:block;width:100%;margin-top:7vw;padding:3.8vw;background:#7d1d27;color:#fff;border:0;font:inherit;font-size:3.4vw;letter-spacing:.3em;transition:opacity .3s}
#kzr .btn[disabled]{opacity:.28}
#kzr .code{font-family:'Courier New',monospace;font-size:6vw;letter-spacing:.12em;text-align:center;margin:4vw 0 1vw;color:#1b1b1b}
#kzr .kin{width:100%;border:0;border-bottom:1px solid #1b1b1b;background:none;font-family:'Courier New',monospace;font-size:5.4vw;letter-spacing:.16em;text-align:center;padding:2.4vw 0;outline:none;text-transform:uppercase;color:#7d1d27}
#kzr .seal{position:absolute;right:6vw;bottom:-4vw;width:24vw;height:24vw;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;background:radial-gradient(circle at 40% 35%,#a8303a,#6e121b 70%);box-shadow:0 1vw 3vw rgba(110,18,27,.35);transform:scale(2.2) rotate(-30deg);opacity:0;transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .2s}
#kzr .seal.on{transform:scale(1) rotate(-12deg);opacity:1}#kzr .seal b{font-size:6vw;letter-spacing:0}#kzr .seal s{text-decoration:none;font-size:1.8vw;letter-spacing:.2em;opacity:.8}
#kzr .err{color:#8a2a33;font-size:2.6vw;text-align:center;min-height:4vw;margin-top:2vw}
#kzr .pm{position:absolute;right:4vw;top:4vw;width:20vw;height:20vw;border:1px solid #9a5a62;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#9a5a62;font-size:2vw;transform:rotate(12deg);opacity:.7}
#kzr .pm:before{content:'';position:absolute;inset:1.2vw;border:1px solid #c9a0a4;border-radius:50%}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- splash ---------- */
async function splash(short){const s=document.createElement('div');s.id='kzsp';
 s.innerHTML=`<img class="a" data-t="0" src="sp_tree.jpg" style="left:-4vw;top:0;width:68vw;opacity:0">
 <svg class="a" data-t="300" viewBox="0 0 100 178" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path class="dr" style="--l:200" d="M0 20 L56 88 L100 150" fill="none" stroke="#555" stroke-width=".18" stroke-dasharray="1 1"/><path class="dr" style="--l:120" d="M86 7 L90 38" fill="none" stroke="#555" stroke-width=".15" stroke-dasharray=".6 .6"/><circle cx="86.8" cy="7.4" r=".8" fill="none" stroke="#555" stroke-width=".15"/><path class="dr" style="--l:80" d="M90 38 L57 92" fill="none" stroke="#333" stroke-width=".12"/><path d="M13 111 L13 178" stroke="#888" stroke-width=".12"/><circle cx="13" cy="107.5" r=".9" fill="none" stroke="#8a2a33" stroke-width=".15"/><path d="M93 0 L93 28" stroke="#ccc" stroke-width=".12"/></svg>
 <div class="a" data-t="900" style="left:6.6vw;top:24.6vw;width:31.6vw;transform:translateY(3vw)"><div class="bx" style="padding:0"><img src="sp_eye.jpg"></div><div class="cap" style="margin-top:2vw">fig. 01 — the eye remembers</div></div>
 <div class="a rbx" data-t="1300" style="left:31.6vw;top:43.4vw;width:9.6vw;height:7.4vw"></div>
 <div class="a" data-t="1600" style="left:39.6vw;top:22vw;transform:translateX(-3vw)"><div style="font-size:2.8vw"><i style="display:inline-block;width:2vw;height:2vw;background:#7d1d27;margin-right:2.4vw;vertical-align:-1px"></i><span class="it" style="letter-spacing:.06em">· · · WITHERED / LETTERS ”</span></div><div style="font-size:2.8vw;font-weight:700;margin:1.4vw 0 0 3.6vw">（雨落下的时候，心也在下雨）</div><div class="it" style="font-size:1.9vw;margin:1.4vw 0 0 5vw;color:#999">○ “ where every drop begins. ” //</div></div>
 <svg class="a" data-t="1900" viewBox="0 0 100 60" style="position:absolute;left:0;top:47vw;width:100%"><path class="dr" style="--l:140" d="M16 31 A41 41 0 0 1 84.5 25" fill="none" stroke="#26306b" stroke-width=".35"/><path class="dr" style="--l:160" d="M14 15 A48 48 0 0 1 95 33" fill="none" stroke="#bbb" stroke-width=".14"/><path d="M5 22 A60 60 0 0 1 98 20" fill="none" stroke="#ddd" stroke-width=".12"/><rect x="82.6" y="19" width="1.6" height="1.6" fill="#26306b"/></svg>
 <div class="a" data-t="2200" style="left:27.4vw;top:64.8vw;width:50vw;transform:scale(.92)"><div class="beat"><img src="sp_heart.jpg"></div></div>
 <div class="a" data-t="2800" style="left:72vw;top:38.3vw;width:18.4vw;transform:translateY(-3vw)"><div class="bx" style="padding:0;border-color:#444"><img src="sp_lily.jpg"></div><div class="cap" style="margin-top:1.6vw">lilium ·　<span style="font-style:normal;color:#555">白百合</span></div></div>
 <div class="a" data-t="3300" style="left:71.5vw;top:106.6vw"><div style="font-size:2.6vw;color:#333;font-family:-apple-system,sans-serif">It rains inside the heart</div><div style="font-size:2vw;color:#999;margin-top:.8vw">心里也会下雨。</div></div>
 <div class="a rbx" data-t="3600" style="left:60.5vw;top:126.8vw;width:42vw;height:43.5vw;transform:translateX(4vw)"><img src="sp_hands.jpg" style="width:76%;margin:4vw 0 0 8%"></div>
 <div class="drop" style="left:75.5vw;top:115vw;animation-delay:3.8s;opacity:0"></div><div class="drop" style="left:69.6vw;top:103vw;animation-delay:4.6s;opacity:0"></div><div class="drop" style="left:92.4vw;top:27vw;animation-delay:4.2s;opacity:0"></div>
 <div class="a" data-t="4200" style="left:2.6vw;top:111vw;border-left:1px solid #555;padding-left:2vw;transform:translateY(3vw)"><div id="kzt" style="font-size:6vw;line-height:1.55;width:7vw;min-height:28vw"></div><div class="it" style="font-size:1.8vw;color:#999;margin-top:2vw;line-height:1.5">No.<br>02</div></div>
 <div class="a" data-t="2600" style="left:8vw;top:146vw;width:5vw;height:1.6vw;background:#ccc"></div><div class="a" data-t="2600" style="left:47.5vw;top:46vw;width:6.6vw;height:1.4vw;background:#e3e3e3"></div><div class="a" data-t="3000" style="left:43.4vw;top:141.6vw;width:1vw;height:1vw;background:#26306b"></div>
 <div class="a" data-t="5000" style="left:15.6vw;top:169vw"><div style="font-size:2.8vw;color:#333;font-family:-apple-system,sans-serif">▸　Tears never lie　:</div><div style="font-size:2vw;color:#999;margin:1vw 0 0 2.6vw">眼泪不会说谎。</div></div>
 <div class="skip">轻触跳过</div>`;
 document.body.appendChild(s);let done=false,res;const pr=new Promise(r=>res=r);
 const fin=()=>{if(done)return;done=true;s.style.opacity=0;setTimeout(()=>{s.remove()},900);res()};
 s.onclick=fin;const sc=short?.35:1;
 $$(s,'.a').forEach(el=>setTimeout(()=>{el.classList.add('on');if(el.tagName==='svg'||el.tagName==='SVG')el.classList.add('on')},(+el.dataset.t||0)*sc+60));
 $$(s,'img.a').forEach(el=>{el.style.opacity='';});
 setTimeout(async()=>{const t=s.querySelector('#kzt');for(const ch of ['枯','枝','信']){if(done)return;t.innerHTML+=ch+'<br>';await wait(380*sc)}},4300*sc);
 setTimeout(fin,(short?3200:7600));return pr}
const $$=(r,q)=>[...r.querySelectorAll(q)];

/* ===== v32: 入镇协议 + 一机一码登录（按用户视频） ===== */
async function keyFor(code,salt){const b=await sha((salt||SALT)+'|'+code);let k='';for(let i=0;i<16;i++)k+=AL[b[i]%AL.length];return k.match(/.{4}/g).join('-')}
function devCode(){let c=LS('dev2',null);if(!c){const r=crypto.getRandomValues(new Uint8Array(12));const s=[...r].map(x=>'0123456789ABCDEF'[x%16]).join('');c='KZX-'+s.match(/.{4}/g).join('-');SV('dev2',c)}return c}
window.KZkey={keyFor,devCode};
/* ===== v56: 一机一码 → 密钥登录（按用户视频「图解版 v3」复刻） ===== */
const css5=`
#kze{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:200;background:#f3f2ef;overflow:hidden;color:#1b1b1b;font-family:'Songti SC','Noto Serif CJK SC',serif;opacity:0;transition:opacity .7s}
#kze.on{opacity:1}#kze *{box-sizing:border-box}
#kze .mo{font-family:'Courier New',ui-monospace,Menlo,monospace}
#kze .bgh{position:absolute;right:-14vw;top:calc(env(safe-area-inset-top) + 12vw);width:66vw;opacity:.32;filter:grayscale(1);mix-blend-mode:multiply;pointer-events:none}
#kze .arc{position:absolute;left:24vw;top:calc(env(safe-area-inset-top) + 9vw);width:88vw;height:88vw;border-radius:50%;border:1px solid transparent;border-left-color:#26306b;border-top-color:#26306b;transform:rotate(18deg);pointer-events:none}
#kze .arc2{position:absolute;left:12vw;top:calc(env(safe-area-inset-top) + 2vw);width:110vw;height:110vw;border-radius:50%;border:1px solid rgba(0,0,0,.07);pointer-events:none}
#kze .sqd{position:absolute;left:24vw;top:calc(env(safe-area-inset-top) + 56vw);width:2vw;height:2vw;background:#26306b}
#kze .dg{position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 49.8%,rgba(0,0,0,.06) 50%,transparent 50.2%)}
#kze .hd{position:absolute;left:6vw;right:6vw;top:calc(env(safe-area-inset-top) + 4vw);display:flex;justify-content:space-between;align-items:center;font-size:2.7vw;color:#777;font-style:italic}
#kze .hd i{display:inline-block;width:2.2vw;height:2.2vw;background:#7d1d27;margin-right:2vw;vertical-align:-.2vw}
#kze .hd .n{font-style:normal;font-size:2.1vw;letter-spacing:.2em;color:#999}
#kze .tt{position:absolute;left:6vw;top:calc(env(safe-area-inset-top) + 12vw);display:flex;align-items:flex-start;gap:5vw}
#kze .tt .no{font-family:'Times New Roman',Georgia,serif;font-style:italic;font-size:13vw;line-height:1;font-weight:300}
#kze .tt b{display:block;font-weight:400;font-size:6.4vw;margin-top:1.4vw;letter-spacing:.04em}
#kze .tt em{display:block;font-family:Georgia,serif;font-size:2.4vw;color:#999;margin-top:1vw}
#kze .pg{position:absolute;left:6vw;top:calc(env(safe-area-inset-top) + 29vw);display:flex;gap:1.4vw}
#kze .pg span{width:19.5vw;height:1px;background:#c9c6c0}#kze .pg span.on{background:#7d1d27}
#kze .stg{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 50vw);height:110vw}
#kze .sc{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .5s,transform .6s cubic-bezier(.2,.8,.2,1);transform:translateY(4vw)}
#kze .sc.on{opacity:1;pointer-events:auto;transform:none}
#kze .cd{position:absolute;background:#f7f5ef;border:1px solid #d6d2ca;box-shadow:0 1.6vw 4vw rgba(0,0,0,.10)}
#kze .cd:before{content:'';position:absolute;inset:1.2vw;border:1px dashed rgba(0,0,0,.12);pointer-events:none}
#kze .tk{left:5vw;top:6vw;width:63vw;height:39vw;transform:rotate(1deg);padding:3.6vw 4vw}
#kze .tk .h{font-weight:700;font-size:3.8vw}#kze .tk .h i,#kze .bp .h i{display:inline-block;width:2.2vw;height:2.2vw;background:#7d1d27;margin-right:1.6vw}
#kze .sm{font-size:1.9vw;letter-spacing:.3em;color:#777}
#kze .tk .sm{margin:1.2vw 0 2.6vw 4vw}
#kze .ln1{border-top:1px solid #333;margin:0 0 2vw}
#kze .cdv{font-size:4.6vw;letter-spacing:.04em;margin:1vw 0 2.8vw}
#kze .row{display:flex;justify-content:space-between;font-size:2.8vw}#kze .row .k{font-size:1.6vw;letter-spacing:.25em;color:#888;margin-bottom:.8vw}
#kze .tk .hrt{position:absolute;right:3vw;top:11vw;width:10vw;filter:grayscale(1)}
#kze .stub{left:69vw;top:6.6vw;width:22vw;height:37vw;transform:rotate(1deg);padding:3.4vw 2.6vw;transition:transform .9s cubic-bezier(.2,.8,.2,1);cursor:pointer}
#kze .stub.off{transform:translate(1vw,26vw) rotate(14deg)}
#kze .stub b{display:block;font-size:3.6vw;margin:1.6vw 0 2vw}#kze .stub.off b{color:#7d1d27}
#kze .bc{height:10vw;background:repeating-linear-gradient(90deg,#1b1b1b 0 .5vw,transparent .5vw .9vw,#1b1b1b .9vw 1.1vw,transparent 1.1vw 1.6vw,#1b1b1b 1.6vw 2.3vw,transparent 2.3vw 2.6vw)}
#kze .tiny{font-size:1.7vw;letter-spacing:.1em;color:#888;margin-top:1.6vw;line-height:1.5;word-break:break-all}
#kze .hint{position:absolute;left:6vw;right:6vw;font-size:3vw;color:#888;letter-spacing:.04em}
#kze .red{position:absolute;left:6vw;right:6vw;font-size:3.2vw;color:#7d1d27;font-weight:700;letter-spacing:.06em;opacity:0;transition:opacity .4s}
#kze .red.on{opacity:1}#kze .red.er{color:#7d1d27;font-weight:400}
#kze .nx{position:absolute;right:6vw;font-size:3vw;color:#1b1b1b;letter-spacing:.2em;border-bottom:1px solid #1b1b1b;padding-bottom:.6vw;cursor:pointer;opacity:0;transition:opacity .4s}#kze .nx.on{opacity:1}
#kze .env{left:6vw;top:33vw;width:88vw;height:52vw;transform:rotate(1.2deg);background:#efece4;padding:0;overflow:hidden}
#kze .env:before{border:0}#kze .env svg.fl{position:absolute;inset:0;width:100%;height:100%}
#kze .env .to{position:absolute;left:8vw;top:30vw;font-size:4.2vw;font-weight:700}
#kze .env .ad{position:absolute;left:8vw;top:36.4vw;font-size:2vw;letter-spacing:.2em;color:#777}
#kze .env .po{position:absolute;left:8vw;right:8vw;top:40.6vw;border-top:1px solid #ccc;padding-top:2vw;font-size:2.7vw;color:#888}
#kze .stp{position:absolute;right:5vw;top:5vw;width:13vw;height:16vw;background:#fff;padding:1vw;outline:1px dashed #bbb;outline-offset:.6vw}
#kze .stp img{width:100%;height:100%;object-fit:cover;filter:grayscale(1)}
#kze .pm{position:absolute;right:15vw;top:9vw;width:12vw;height:12vw;border:1px solid #999;border-radius:50%;font-size:1.5vw;color:#888;text-align:center;line-height:1.3;padding-top:2.4vw}#kze .pm b{display:block;font-size:2.2vw;font-weight:400;color:#666}
#kze .tg{left:7vw;top:28vw;width:84vw;height:31vw;background:#fbfaf6;border:1px solid #7d1d27;transform:rotate(-.6deg);transition:transform 1s cubic-bezier(.2,.8,.2,1),opacity .4s;opacity:0;padding:0}
#kze .tg:before,#kze .tg:after{display:none}#kze .sc.on .tg.up{transform:translateY(-27vw) rotate(.6deg);opacity:1}
#kze .tg .tgb{background:#7d1d27;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:1.6vw 3vw;font-size:2vw;letter-spacing:.35em}#kze .tg .tgb b{letter-spacing:.06em;font-size:3vw}
#kze .tg .bd{padding:2.4vw 3vw}#kze .tg input{width:100%;border:0;border-bottom:1px solid #ddd;background:none;outline:0;font-family:'Courier New',monospace;font-size:5.2vw;letter-spacing:.04em;padding:1.4vw 0;color:#1b1b1b;text-transform:uppercase;border-radius:0}
#kze .tg input::placeholder{color:#c8c4bc}#kze .tg .m{font-size:2.8vw;margin-top:1.6vw}
#kze .lb{left:9vw;top:2vw;width:62vw;height:84vw;transform:rotate(-3deg);padding:7vw 4vw 3vw}
#kze .lb .hole{position:absolute;left:50%;top:2.6vw;width:3vw;height:3vw;margin-left:-1.5vw;border-radius:50%;border:1px solid #aaa;background:#f3f2ef}
#kze .lb h3{font-weight:700;font-size:4.1vw;margin:2vw 0 .6vw}
#kze .lb table{width:100%;border-collapse:collapse;margin-top:2.6vw;font-size:2.6vw}
#kze .lb td,#kze .lb th{border-bottom:1px solid #ddd;padding:1.6vw 1vw;text-align:left;vertical-align:top}#kze .lb th{font-weight:400;font-size:1.6vw;letter-spacing:.2em;color:#888;border-bottom:1px solid #333}
#kze .lb td:first-child{border-right:1px solid #ddd;width:13vw}
#kze .str{position:absolute;left:30vw;top:-16vw;width:40vw;height:22vw;pointer-events:none}
#kze .bd2{position:absolute;left:12vw;top:52vw;border:2px solid #8a1f2a;outline:1px solid #8a1f2a;outline-offset:.8vw;color:#8a1f2a;padding:1.2vw 3vw;text-align:center;transform:rotate(-4deg) scale(2.4);opacity:0;transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .2s;background:rgba(247,245,239,.4)}
#kze .bd2.on{transform:rotate(-4deg) scale(1);opacity:.92}#kze .bd2 b{display:block;font-size:4vw;letter-spacing:.06em}#kze .bd2 s{text-decoration:none;font-size:2.2vw}
#kze .vd{left:46vw;top:66vw;width:48vw;height:22vw;transform:translateX(60vw) rotate(-2deg);transition:transform .8s cubic-bezier(.2,.8,.2,1);padding:3vw}
#kze .vd.on{transform:rotate(3deg)}#kze .vd .x{font-size:3.6vw;margin:1vw 0}#kze .vd .vs{position:absolute;right:3vw;bottom:3vw;border:2px solid #8a1f2a;color:#8a1f2a;padding:.8vw 2vw;font-size:3vw;transform:rotate(-5deg)}
#kze .bp{left:6vw;top:0;width:88vw;height:68vw;transform:rotate(.6deg);padding:0;display:flex;flex-direction:column}
#kze .bp:before{display:none}
#kze .bp .bk{background:#1b1b1b;color:#fff;display:flex;align-items:center;padding:2vw 3.4vw;font-size:2.2vw;letter-spacing:.35em}#kze .bp .bk b{letter-spacing:.05em;font-size:3.6vw;margin-left:7vw}#kze .bp .bk i{margin-left:auto;width:1.8vw;height:1.8vw;background:#7d1d27}
#kze .bp .bb{flex:1;display:flex}
#kze .bp .lf{flex:1;padding:2.6vw 3.4vw;border-right:1px dashed #bbb;position:relative}
#kze .bp .rt{width:24vw;padding:3vw}
#kze .fld{position:relative;margin-bottom:1.8vw}#kze .fld .k{font-size:1.7vw;letter-spacing:.25em;color:#888}
#kze .fld input{width:100%;border:0;border-bottom:1px solid #ddd;background:none;outline:0;font-family:'Courier New',monospace;font-size:3.8vw;padding:1vw 0;color:#1b1b1b;border-radius:0}
#kze .fld.f input{border-bottom-color:#7d1d27}#kze .fld:after{content:'';position:absolute;right:0;top:0;width:1.6vw;height:1.6vw;background:#7d1d27}
#kze #kk{letter-spacing:.16em;font-size:3.4vw;text-transform:uppercase}
#kze .bp .row{font-size:2.6vw;margin-top:1.4vw}#kze .bp .ft{font-size:1.6vw;letter-spacing:.2em;color:#7d1d27;margin-top:1.6vw}
#kze .bp .rt .bc{height:15vw;margin:3vw 0 2vw;opacity:0;transition:opacity .5s}#kze .bp.ok .rt .bc{opacity:1}
#kze .adm{position:absolute;left:23vw;top:12vw;border:2px solid #8a1f2a;outline:1px solid #8a1f2a;outline-offset:.8vw;color:#8a1f2a;padding:.8vw 2.6vw;text-align:center;transform:rotate(12deg) scale(2.4);opacity:0;transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .2s;pointer-events:none;background:rgba(247,245,239,.5)}
#kze .adm.on{transform:rotate(12deg) scale(1);opacity:.92}#kze .adm b{display:block;font-size:3.6vw;letter-spacing:.05em}#kze .adm s{text-decoration:none;font-size:2.1vw}
#kze .go{position:absolute;left:6vw;width:88vw;top:75vw;height:11vw;border:1px solid #ddd;background:#f6f5f2;color:#aaa;font-family:inherit;font-size:3.6vw;letter-spacing:.2em;display:flex;align-items:center;justify-content:center;transition:background .3s,color .3s}
#kze .go.ok{background:#7d1d27;border-color:#7d1d27;color:#fff}#kze .go:after{content:'->';position:absolute;right:4vw;font-size:2.4vw;font-family:'Courier New',monospace}
#kze .agr{position:absolute;left:6vw;top:89vw;font-size:2.6vw;color:#999;display:flex;align-items:center;gap:1.6vw}#kze .agr i{width:3vw;height:3vw;border:1px solid #999;border-radius:50%;display:inline-block}#kze .agr.on i{background:#7d1d27;border-color:#7d1d27}#kze .agr u{color:#555}
#kze .rl{position:absolute;left:6vw;right:6vw;top:95vw;font-size:2.5vw;color:#777;line-height:1.7;display:none}#kze .rl.on{display:block}
#kze .ftr{position:absolute;left:6vw;bottom:calc(env(safe-area-inset-bottom) + 6vw);font-size:2vw;letter-spacing:.3em;color:#c2beb7}
#kze .end{position:absolute;inset:0;background:#f3f2ef url(kzend.jpg) center top/100% auto no-repeat;opacity:0;transition:opacity 1s;pointer-events:none}#kze.fin .end{opacity:1}
#kze .spin{display:inline-block;width:3.4vw;height:3.4vw;border:1px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:kzsp .8s linear infinite}@keyframes kzsp{to{transform:rotate(360deg)}}
`;
function entry(RP){return new Promise(res=>{const cs=document.createElement('style');cs.textContent=css5;document.head.appendChild(cs);
 const code=devCode(),A=LS('acct',null),ag0=LS('agree',null),ACT=RP?LS('act',null):null;const R=document.createElement('div');R.id='kze';
 const d0=new Date(),dd=String(d0.getMonth()+1).padStart(2,'0')+'.'+String(d0.getDate()).padStart(2,'0');
 const half=c=>{const p=c.split('-');return [p.slice(0,2).join('-'),p.slice(2).join('-')]};const [c1,c2]=half(code);
 const T=[['设备码','fig. 01 — a ticket, for this device only'],['换取密钥','fig. 02 — the key arrives by post'],['绑定本机','fig. 03 — stamped onto one card'],['密钥登录','fig. 04 — boarding, three parts in hand']];
 R.innerHTML=`<img class="bgh" src="kzheart.jpg" alt=""><div class="arc2"></div><div class="arc"></div><div class="sqd"></div><div class="dg"></div>
 <div class="hd"><span><i></i>· · · WITHERED</span><span class="n mo" id="kn">N° 01 / 04</span></div>
 <div class="tt"><span class="no" id="kno">01</span><div><b id="ktt">设备码</b><em id="kem">${T[0][1]}</em></div></div>
 <div class="pg">${[0,1,2,3].map(i=>`<span data-p="${i}"></span>`).join('')}</div>
 <div class="stg">
  <div class="sc" data-s="0">
   <div class="cd tk"><div class="h"><i></i>枯枝镇 · 第七放映厅</div><div class="sm mo">ADMIT ONE · THIS DEVICE ONLY</div><div class="ln1"></div>
    <div class="sm mo" style="margin:0">DEVICE NO. <span style="letter-spacing:0;font-family:serif">设备码</span></div><div class="cdv mo">${code}</div>
    <div class="row mo"><div><div class="k">ROW</div>01</div><div><div class="k">SEAT</div><span style="font-family:serif">本机</span></div><div><div class="k">DATE</div>${dd}</div><div><div class="k">SHOW</div><span style="font-family:serif">枯枝信</span></div></div><img class="hrt" src="kzheart.jpg" alt=""></div>
   <div class="cd stub" id="kstub"><div class="mo" style="font-size:2vw">N° 0001</div><b>存根</b><div class="bc"></div><div class="tiny mo">${c1}<br>${c2}</div></div>
   <div class="hint" style="top:52vw">由这台手机生成，只属于这一台。<br><span style="font-size:2.6vw;color:#aaa">点存根，复制设备码发给作者。</span></div>
   <div class="red" id="kr0" style="top:72vw">已复制 · 存根留在你手里</div><div class="nx" id="kx0" style="top:84vw">下一步 →</div>
  </div>
  <div class="sc" data-s="1">
   <div class="cd tg" id="ktg"><div class="tgb mo">TELEGRAM · KEY<b style="font-family:serif">密钥电报</b></div><div class="bd"><div class="sm mo">TO THIS DEVICE · STOP</div>
    <input id="kkey" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" autocorrect="off" inputmode="text"><div class="m">此密钥只认一台设备。</div><div class="sm mo" style="margin-top:1vw;font-size:1.7vw">STOP · ${dd} · N° 0001</div></div></div>
   <div class="cd env"><svg class="fl" viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0L50 34L100 0" fill="none" stroke="#d3cfc6" stroke-width=".3"/><path d="M0 60L40 28M100 60L60 28" fill="none" stroke="#e0dcd4" stroke-width=".3"/></svg>
    <div class="pm"><span class="mo">KUZHI</span><b class="mo">${dd}</b><span class="mo">TOWN</span></div><div class="stp"><img src="kzlily.jpg" alt=""></div>
    <div class="to">致：本机</div><div class="ad mo">${code}</div><div class="po">枯枝镇邮局 · 密钥一封</div></div>
   <div class="hint" style="top:90vw" id="kh1">把设备码发给作者，收到的密钥填在电报上。</div><div class="red" id="kr1" style="top:97vw"></div>
  </div>
  <div class="sc" data-s="2">
   <svg class="str" viewBox="0 0 40 22" style="left:30vw;top:-14vw"><path d="M2 22C6 4 18 -2 24 6S30 20 36 22" fill="none" stroke="#7d1d27" stroke-width=".35"/></svg>
   <div class="cd lb"><div class="hole"></div><h3>枯枝镇图书馆 · 借阅卡</h3><div class="sm mo">BORROWER CARD &nbsp; N° 0001</div>
    <table class="mo"><tr><th>DATE</th><th>BOUND TO</th></tr><tr><td>${dd}</td><td><span style="font-family:serif">本机</span> ${c1}<br>${c2}</td></tr><tr><td>${dd}</td><td><span style="font-family:serif">密钥</span> <span id="kb1"></span><br><span id="kb2"></span></td></tr><tr><td>&nbsp;</td><td></td></tr><tr><td>&nbsp;</td><td></td></tr></table>
    <div class="bd2" id="kbd"><b>BOUND · 仅限本机</b><s>一台设备一码 &nbsp;${dd}</s></div></div>
   <div class="cd vd" id="kvd"><div class="sm mo">OTHER DEVICE</div><div class="x">其他设备</div><div class="mo" style="font-size:2.4vw;color:#bbb">XXXX-XXXX-XXXX-XXXX</div><div class="vs">VOID · 无法使用</div></div>
   <div class="red" id="kr2" style="top:96vw">一台设备一码，不可共用。</div>
  </div>
  <div class="sc" data-s="3">
   <div class="cd bp" id="kbp"><div class="bk mo">BOARDING PASS<b style="font-family:serif">入镇证</b><i></i></div><div class="bb"><div class="lf">
    <div class="fld"><div class="k mo">PASSENGER <span style="font-family:serif;letter-spacing:0">账号</span></div><input id="ku" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="${A?'':'首次入镇，起一个账号'}" value="${A?A.u:''}"></div>
    <div class="fld"><div class="k mo">PASSWORD <span style="font-family:serif;letter-spacing:0">密码</span></div><input id="kp" type="password" autocomplete="current-password" placeholder="${A?'':'至少 6 位'}"></div>
    <div class="fld"><div class="k mo">KEY <span style="font-family:serif;letter-spacing:0">密钥</span></div><input id="kk" autocomplete="off" autocapitalize="characters" spellcheck="false" autocorrect="off"></div>
    <div class="row mo"><div><div class="k">FROM</div><span style="font-family:serif">本机</span></div><div><div class="k">TO</div><span style="font-family:serif">枯枝镇</span></div><div><div class="k">GATE</div>04</div><div><div class="k">SEAT</div><span style="font-family:serif">永久免费</span></div></div>
    <div class="ft mo">ACCOUNT + PASSWORD + KEY · <span style="font-family:serif;letter-spacing:0">缺一不可</span></div>
    <div class="adm" id="kadm"><b>ADMITTED · 准入</b><s>本机已验证 &nbsp;${dd}</s></div></div>
    <div class="rt"><div class="sm mo">GATE 04</div><div style="font-size:4.6vw;font-weight:700;margin-top:1.4vw">入镇</div><div class="bc"></div><div class="sm mo" style="font-size:1.6vw">N° 0001</div></div></div></div>
   <button class="go" id="kgo">检票入镇</button>
   <div class="agr ${ag0&&ag0.v===2?'on':''}" id="kag"><i></i><span>我已满 18 岁，并同意<u id="kru">入镇须知</u></span></div>
   <div class="rl" id="krl">仅限年满 18 周岁、有小手机游玩经验的女性。一机一码，一台设备一把钥匙，不得共用。账号、密码、密钥，缺一不可。尊重每一部作品，链接不二传、不二贩。</div>
   <div class="red er" id="kr3" style="top:95vw"></div>
  </div>
 </div>
 <div class="ftr mo">DEVICE &nbsp; ${code}</div><div class="end"></div>`;
 document.body.appendChild(R);requestAnimationFrame(()=>R.classList.add('on'));
 const $=s=>R.querySelector(s);let cur=-1,KEY=ACT?ACT.key:'';
 const show=i=>{cur=i;R.querySelectorAll('.sc').forEach(s=>s.classList.toggle('on',+s.dataset.s===i));R.querySelectorAll('.pg span').forEach(s=>s.classList.toggle('on',+s.dataset.p===i));
  $('#kno').textContent='0'+(i+1);$('#ktt').textContent=T[i][0];$('#kem').textContent=T[i][1];$('#kn').textContent='N° 0'+(i+1)+' / 04';
  if(i===1){setTimeout(()=>$('#ktg').classList.add('up'),300);if(kk.value)setTimeout(tryKey,1300)}if(i===2)bind();if(i===3){$('#kk').value=KEY;chk()}};
 R.querySelectorAll('.pg span').forEach(s=>s.onclick=()=>{const i=+s.dataset.p;if(i<=1||(i>=2&&KEY))show(i)});
 const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
 $('#kstub').onclick=async()=>{try{await navigator.clipboard.writeText(code)}catch(_){}$('#kstub').classList.add('off');$('#kr0').classList.add('on');$('#kx0').classList.add('on');vib(12)};
 $('#kx0').onclick=()=>show(1);
 const fmt=el=>{const v=el.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,16);const s=(v.match(/.{1,4}/g)||[]).join('-');if(el.value!==s)el.value=s;return v};
 const kk=$('#kkey');if(ACT)kk.value=ACT.key;
 const tryKey=async()=>{const v=fmt(kk);const r=$('#kr1');if(v.length<16){r.classList.remove('on');return}const key=v.match(/.{4}/g).join('-');
  if(key!==await keyFor(code)){r.textContent='这把钥匙，打不开这台设备。';r.classList.add('on','er');$('#ktg').animate([{transform:'translateY(-27vw) translateX(0)'},{transform:'translateY(-27vw) translateX(-1.4vw)'},{transform:'translateY(-27vw) translateX(1.4vw)'},{transform:'translateY(-27vw) translateX(0)'}],{duration:320});vib([10,40,10]);return}
  KEY=key;r.classList.remove('er');r.textContent='密钥只认这一台设备。';r.classList.add('on');kk.blur();vib(14);setTimeout(()=>show(2),1300)};
 kk.addEventListener('input',tryKey);
 const bind=async()=>{const [k1,k2]=half(KEY);$('#kb1').textContent='';$('#kb2').textContent='';$('#kbd').classList.remove('on');$('#kvd').classList.remove('on');$('#kr2').classList.remove('on');
  for(const ch of k1){$('#kb1').textContent+=ch;await wait(45)}for(const ch of k2){$('#kb2').textContent+=ch;await wait(45)}await wait(300);$('#kbd').classList.add('on');vib(18);await wait(700);$('#kvd').classList.add('on');await wait(500);$('#kr2').classList.add('on');await wait(1500);if(cur===2)show(3)};
 const u=$('#ku'),p=$('#kp'),k=$('#kk'),go=$('#kgo'),m=$('#kr3'),ag=$('#kag');
 if(ACT){u.value=ACT.u;p.value='••••••••';p.addEventListener('input',e=>e.target.dataset.typed=1,{once:true})}
 const ready=()=>{const v=fmt(k);return u.value.trim()&&p.value.length>=(A?1:6)&&v.length===16&&ag.classList.contains('on')};
 const chk=()=>{go.classList.toggle('ok',!!ready());m.classList.remove('on')};
 [u,p,k].forEach(el=>{el.addEventListener('input',chk);el.addEventListener('focus',()=>el.parentNode.classList.add('f'));el.addEventListener('blur',()=>el.parentNode.classList.remove('f'))});
 ag.onclick=e=>{if(e.target.id==='kru'){$('#krl').classList.toggle('on');return}ag.classList.toggle('on');chk()};
 const fail=t=>{go.textContent='检票入镇';m.textContent=t;m.classList.add('on');$('#kbp').animate([{transform:'rotate(.6deg) translateX(0)'},{transform:'rotate(.6deg) translateX(-1.4vw)'},{transform:'rotate(.6deg) translateX(1.4vw)'},{transform:'rotate(.6deg) translateX(0)'}],{duration:320});vib([10,40,10])};
 go.onclick=async()=>{const v=fmt(k);if(!ready()){m.textContent=!u.value.trim()?'账号还空着。':!p.value?'密码还空着。':!A&&p.value.length<6?'密码至少 6 位。':v.length<16?'密钥是 16 位。':!ag.classList.contains('on')?'先勾选同意入镇须知。':'';m.classList.add('on');return}
  const un=u.value.trim();if(!A&&!/^[\w.@+-]{3,32}$/.test(un))return fail('账号 3 到 32 位，字母、数字或手机号。');
  go.innerHTML='<i class="spin"></i>';await wait(600);
  const h=(await sha(SALT+'#'+un+'#'+p.value)).map(x=>x.toString(16).padStart(2,'0')).join('');
  if(A&&!(ACT&&un===ACT.u&&!p.dataset.typed)){if(A.u!==un)return fail('镇上没有这个账号。');if(A.h!==h)return fail('密码不对。')}
  const key=v.match(/.{4}/g).join('-');if(key!==await keyFor(code))return fail('这把钥匙，打不开这台设备。');
  if(!A)SV('acct',{u:un,h});const nm=(ag0&&ag0.name)||un.split(/[_@.]/)[0];SV('agree',{v:2,name:nm,ts:(ag0&&ag0.ts)||Date.now()});SV('act',{code,key,u:un,ts:Date.now()});
  [u,p,k].forEach(x=>x.blur());go.textContent='检票入镇';$('#kadm').classList.add('on');$('#kbp').classList.add('ok');vib(20);await wait(1500);
  R.classList.add('fin');await wait(2600);R.classList.remove('on');setTimeout(()=>{R.remove();cs.remove();res()},750)};
 show(0)})}
async function valid(){const a=LS('act',null);if(!a||a.code!==devCode()||!a.u)return false;return a.key===await keyFor(a.code)}
async function boot(){if(new URLSearchParams(location.search).has('keygen'))return keygen();
 const seen=sessionStorage.getItem('kz_splash');sessionStorage.setItem('kz_splash','1');
 const sp=splash(!!seen);const ok=await valid();await sp;const ag=LS('agree',null);if(!ok||!ag||ag.v!==2)await entry();else if(!LS('entry52',0)||new URLSearchParams(location.search).has('entry')){await entry(true)}SV('entry52',1)}

/* owner keygen: ?keygen */
function keygen(){const r=document.createElement('div');r.id='kzr';r.innerHTML=`<div class="in"><div class="hd"><div class="l"><i class="sq"></i><em>· · · KEYGEN</em><b>(作者发钥</b></div></div><div class="slip"><div class="fg">作者口令</div><input class="kin" id="kzg1" type="password" style="text-transform:none"><div class="fg" style="margin-top:6vw">玩家的机器码</div><input class="kin" id="kzg2" placeholder="KZX-XXXX-XXXX-XXXX"><button class="btn" id="kzg3">生 成 密 钥</button><div class="code" id="kzg4" style="color:#7d1d27"></div></div></div>`;
 document.body.appendChild(r);r.classList.add('on');r.querySelector('#kzg3').onclick=async()=>{const b=await sha(r.querySelector('#kzg1').value.trim());const hex=b.map(x=>x.toString(16).padStart(2,'0')).join('');if(hex!==SALT){r.querySelector('#kzg4').textContent='口令不对';return}
  const c=r.querySelector('#kzg2').value.trim().toUpperCase();r.querySelector('#kzg4').textContent=await keyFor(c,hex)}}
window.KZboot=boot();
})();
