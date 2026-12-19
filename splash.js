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
const css3=`
#kzg{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:199;background:#f3f2ee;color:#1b1b1b;font-family:'Songti SC','Noto Serif SC',var(--serif,serif);overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;opacity:0;transition:opacity .8s}
#kzg.on{opacity:1}#kzg *{box-sizing:border-box}
#kzg .in{position:relative;min-height:100%;padding:calc(env(safe-area-inset-top) + 30vw) 10vw 14vw}
#kzg .tr1{position:absolute;right:-8vw;top:calc(env(safe-area-inset-top) + 4vw);width:58vw;opacity:.26;pointer-events:none}
#kzg .tr2{position:absolute;left:24vw;top:-4vw;width:70vw;opacity:0;pointer-events:none;transform:scaleX(-1) rotate(8deg);transition:opacity 1.2s}
#kzg.lg .tr2{opacity:.16}
#kzg h1{font-size:8.4vw;margin:0;font-weight:900;letter-spacing:.04em;position:relative}
#kzg .en{font-size:2.1vw;letter-spacing:.32em;color:#a9a9a9;margin-top:1vw}
#kzg .rl{width:5.6vw;height:2px;background:#8a1f2a;margin:3vw 0 0;transform:scaleX(0);transform-origin:left;transition:transform .8s}
#kzg.lg .rl{transform:none}
#kzg .mt{font-size:2.9vw;color:#555;margin-top:5vw;letter-spacing:.06em}#kzg .mt2{font-size:2vw;font-style:italic;color:#aaa;margin-top:1vw;font-family:Georgia,serif}
/* agreement */
#kzg .doc{position:relative;margin:7vw -6.4vw 0;background:#f8f7f3;padding:2.4vw;box-shadow:0 .8vw 3.6vw rgba(0,0,0,.08);transition:transform 1s cubic-bezier(.6,0,.3,1),opacity .8s}
#kzg .doc.gone{transform:translateY(60vh) scale(.92);opacity:0}
#kzg .doc .fr{border:1px solid #cfccc5;outline:1px solid #e2dfd9;outline-offset:-1.3vw;padding:5vw 4.4vw 6vw;position:relative}
#kzg .mono{font-family:'Courier New',monospace;font-size:2vw;color:#888;letter-spacing:.06em}
#kzg .dt{font-size:5.4vw;font-weight:900;text-align:center;letter-spacing:.3em;margin-top:.4vw}
#kzg .ds{text-align:center;font-size:2.2vw;color:#999;margin-top:1vw}
#kzg .dl{border-top:1px solid #333;border-bottom:1px solid #333;height:.8vw;margin:3vw 0 1vw}
#kzg .ar{display:flex;gap:4vw;padding:2.4vw 0 2.2vw;align-items:flex-start}
#kzg .ar .k{width:10vw;flex-shrink:0}#kzg .ar .k b{display:block;font-size:3vw;color:#8a1f2a;transition:color .4s}#kzg .ar .k s{display:block;text-decoration:none;font-size:2vw;color:#999;margin-top:.4vw}
#kzg .ar.dim .k b{color:#e4c9cc}#kzg .ar.dim .k s{color:#ddd}
#kzg .ar .v{flex:1;font-size:3vw;color:#333;border-bottom:1px solid #e2dfd9;min-height:6vw;line-height:1.6;padding-bottom:1.6vw}
#kzg .sg{display:flex;align-items:flex-end;gap:3vw;margin-top:4vw}#kzg .sg span{font-size:2.3vw;color:#aaa;white-space:nowrap}
#kzg .sgi{flex:0 0 40vw;border:0;border-bottom:1px solid #999;background:none;font-family:'Snell Roundhand','Savoye LET','Apple Chancery',Georgia,cursive;font-style:italic;font-size:7vw;color:#26306b;padding:0 1vw;outline:none;height:9vw}
#kzg .sgi::placeholder{font-size:2.6vw;color:#ccc;font-family:var(--serif,serif);font-style:normal}
#kzg .date{font-family:'Courier New',monospace;font-size:2.8vw;color:#333;letter-spacing:.1em}
#kzg .stamp{position:absolute;right:3vw;bottom:2vw;width:23vw;height:23vw;border-radius:50%;border:2.2px solid rgba(160,28,40,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;color:rgba(160,28,40,.9);transform:scale(2.2) rotate(-24deg);opacity:0;pointer-events:none;mix-blend-mode:multiply}
#kzg .stamp:before{content:'';position:absolute;inset:1.2vw;border:1px solid rgba(160,28,40,.6);border-radius:50%;border-style:dashed}
#kzg .stamp b{font-size:6.6vw;font-weight:900;line-height:1;letter-spacing:.04em}#kzg .stamp s{text-decoration:none;font-size:2.6vw;font-weight:700;margin-top:1vw}
#kzg .stamp.on{animation:kzst .45s cubic-bezier(.3,1.5,.6,1) forwards}
@keyframes kzst{0%{transform:scale(2.2) rotate(-24deg);opacity:0}60%{transform:scale(.96) rotate(-8deg);opacity:1}100%{transform:scale(1) rotate(-10deg);opacity:1}}
#kzg .arch{position:absolute;left:5.6vw;top:2.4vw;font-family:'Courier New',monospace;font-size:2.1vw;color:#8a1f2a;opacity:0;transition:opacity .4s}#kzg .arch.on{opacity:1}
#kzg .sbtn{display:block;margin:5vw auto 0;padding:2.6vw 10vw;border:1px solid #8a1f2a;color:#8a1f2a;background:none;font:inherit;font-size:3vw;letter-spacing:.4em;opacity:.3;transition:opacity .3s}
#kzg .sbtn.ok{opacity:1}
/* login */
#kzg .form{margin-top:9vw;opacity:0;transform:translateY(4vw);transition:opacity .8s,transform .8s}#kzg .form.on{opacity:1;transform:none}
#kzg .lb{font-size:2.1vw;color:#999;letter-spacing:.06em;margin-top:5vw;display:flex;justify-content:space-between}#kzg .lb.f{color:#1b1b1b}
#kzg .dev{display:flex;justify-content:space-between;align-items:center;background:#e9e6e1;padding:3vw 3vw;margin-top:1.6vw;font-family:'Courier New',monospace;font-weight:700;font-size:3.2vw;letter-spacing:.06em}
#kzg .dev i{font-style:normal;color:#8a1f2a;font-size:3.4vw}
#kzg .fl{position:relative;border-bottom:1px solid #d6d2cb;transition:border-color .3s}#kzg .fl.f{border-color:#8a1f2a}
#kzg .fl input{width:100%;border:0;background:none;outline:none;font-size:16px;padding:2.6vw 9vw 2.6vw 0;color:#1b1b1b;font-family:-apple-system,'PingFang SC',sans-serif;border-radius:0}
#kzg .fl input::placeholder{color:#c4c0ba;font-size:14px}
#kzg .fl.key input{font-family:'Courier New',monospace;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
#kzg .fl .ey{position:absolute;right:0;top:50%;transform:translateY(-50%);width:6vw;opacity:.5}
#kzg .fl .ok{position:absolute;right:0;top:50%;transform:translateY(-50%);font-size:2.1vw;color:#8a1f2a}
#kzg .fg2{text-align:right;font-size:2.1vw;color:#aaa;margin-top:1.6vw}
#kzg .lock{display:flex;gap:2vw;align-items:center;font-size:2.1vw;color:#999;margin-top:4vw}#kzg .lock b{color:#555;font-weight:400}
#kzg .lgo{width:100%;margin-top:3.6vw;height:12vw;border:0;background:#7a7775;color:#f3f2ee;font:inherit;font-size:3.6vw;letter-spacing:.5em;display:flex;align-items:center;justify-content:center;transition:background .4s}
#kzg .lgo.ok{background:#1f1e1e}
#kzg .spin{width:5vw;height:5vw;border:1.5px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:kzsp .8s linear infinite}@keyframes kzsp{to{transform:rotate(360deg)}}
#kzg .reg{text-align:center;font-size:2.4vw;color:#999;margin-top:4vw}#kzg .reg a{color:#8a1f2a}
#kzg .msg{text-align:center;font-size:2.4vw;color:#8a1f2a;margin-top:4vw;min-height:3vw}
#kzg .foot{text-align:center;font-size:2vw;font-style:italic;color:#c4c0ba;margin-top:18vw;font-family:Georgia,serif}
#kzg .toast{position:absolute;right:10vw;margin-top:-3vw;background:#3a3838;color:#eee;font-size:2.1vw;padding:.8vw 2.4vw;border-radius:3vw;opacity:0;transition:opacity .3s}#kzg .toast.on{opacity:1}
#kzg .wel{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f3f2ee;opacity:0;pointer-events:none;transition:opacity .7s}#kzg .wel.on{opacity:1;pointer-events:auto}
#kzg .wax{width:23vw;height:23vw;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 40% 35%,#b0242f,#8a1520 70%);clip-path:polygon(50% 0,61% 4%,72% 2%,80% 10%,90% 13%,93% 24%,100% 33%,97% 45%,100% 56%,94% 66%,95% 78%,85% 85%,78% 95%,66% 95%,55% 100%,44% 96%,33% 99%,24% 91%,13% 88%,9% 77%,2% 67%,4% 55%,0 44%,5% 33%,6% 21%,16% 14%,25% 5%,37% 4%);transform:scale(1.8);opacity:0}
#kzg .wel.on .wax{animation:kzwx .6s cubic-bezier(.3,1.5,.6,1) .1s forwards}@keyframes kzwx{to{transform:scale(1);opacity:1}}
#kzg .wax b{width:16vw;height:16vw;border-radius:50%;border:1px solid rgba(255,220,220,.5);display:flex;align-items:center;justify-content:center;color:#f6e3e3;font-size:8.6vw;font-weight:900}
#kzg .wel .w1{font-size:4.8vw;margin-top:9vw;letter-spacing:.06em;opacity:0;transition:opacity .8s .7s}#kzg .wel .w1 i{font-family:Georgia,serif}
#kzg .wel .w2{font-size:2.4vw;color:#999;margin-top:2vw;opacity:0;transition:opacity .8s .9s}#kzg .wel .w3{font-family:'Courier New',monospace;font-size:2vw;color:#aaa;margin-top:2vw;letter-spacing:.1em;opacity:0;transition:opacity .8s 1.1s}
#kzg .wel.on .w1,#kzg .wel.on .w2,#kzg .wel.on .w3{opacity:1}#kzg .wel .rl2{width:5.6vw;height:2px;background:#8a1f2a;margin-top:4vw}
#kzg .kzsh{position:fixed;left:0;right:0;bottom:var(--kzGap,0px);background:#f8f7f3;padding:6vw 10vw calc(8vw + env(safe-area-inset-bottom));box-shadow:0 -1vw 5vw rgba(0,0,0,.1);transform:translateY(110%);transition:transform .5s;z-index:3}#kzg .kzsh.on{transform:none}
`;
const ART=[['第一条','身份','本作仅限年满十八周岁之成年女性游玩。'],['第二条','经验','立约人须具备小手机类作品之游玩经验。'],['第三条','反馈','遇有问题，须及时反馈并提交 report。'],['第四条','意见','立约人愿就本作提出意见与建议。'],['第五条','设备','实行一机一码，一台设备一码，不得共用。'],['第六条','登录','须以账号、密码、密钥共同登录，缺一不可。']];
const EYE='<svg class="ey" viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" fill="none" stroke="#333" stroke-width="1.2"/><circle cx="12" cy="12" r="2.6" fill="none" stroke="#333" stroke-width="1.2"/><path d="M4 20L20 4" stroke="#333" stroke-width="1.2"/></svg>';
let G=null;
function shell(){if(G)return G;const cs=document.createElement('style');cs.textContent=css3;document.head.appendChild(cs);G=document.createElement('div');G.id='kzg';
 G.innerHTML=`<img class="tr2" src="tree.png"><img class="tr1" src="tree.png"><div class="in"><h1>枯枝信</h1><div class="en">WITHERED LETTERS</div><div class="rl"></div><div class="mt">一把钥匙，只开一扇门。</div><div class="mt2">one key, one device.</div><div id="kzdg" style="font:9px Courier New,monospace;color:#c4c0ba;margin-top:1vw"></div><div id="kzgb"></div><div class="foot">every branch ends at a letter.</div></div>`;
 document.body.appendChild(G);requestAnimationFrame(()=>G.classList.add('on'));const dg=()=>{const d=window.KZDIAG||{};const e=G&&G.querySelector('#kzdg');if(e)e.textContent=`v${typeof APP_VER!=='undefined'?APP_VER.slice(-2):''} · ih ${d.ih} · st ${d.st} · sh ${d.sh} · h ${Math.round(d.h||0)} · ${d.sa?'主屏':'网页'}`};dg();setTimeout(dg,800);return G}
function rules(){return new Promise(async res=>{const g=shell(),b=g.querySelector('#kzgb');const d=new Date(),ds=d.getFullYear()+' . '+String(d.getMonth()+1).padStart(2,'0')+' . '+String(d.getDate()).padStart(2,'0');const no='KZX-'+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-A';
 b.innerHTML=`<div class="doc" id="kzdoc"><div class="fr"><div class="arch" id="kzar">ARCHIVED　<span style="font-family:var(--serif)">已归档</span></div><div style="display:flex;justify-content:space-between"><span class="mono">AGREEMENT</span><span class="mono">No. ${no}</span></div><div class="dt">入镇协议</div><div class="ds">— 枯枝信 · 档案 —</div><div class="dl"></div>
 ${ART.map((a,i)=>`<div class="ar dim" data-a="${i}"><div class="k"><b>${a[0]}</b><s>${a[1]}</s></div><div class="v"></div></div>`).join('')}
 <div class="sg"><span>立约人（签名）</span><input class="sgi" id="kzsg" placeholder="写下你的名字" maxlength="16" autocomplete="off" disabled></div><div class="sg" style="margin-top:3vw"><span>日期</span><span class="date" id="kzdt" style="color:#ddd">${ds}</span></div>
 <div class="stamp" id="kzst"><b>枯枝</b><s>档案章</s></div></div></div><button class="sbtn" id="kzsb">签 署</button>`;
 const rows=[...b.querySelectorAll('.ar')];for(let i=0;i<rows.length;i++){rows[i].classList.remove('dim');const v=rows[i].querySelector('.v');for(const ch of ART[i][2]){v.textContent+=ch;await wait(26)}await wait(140)}
 const sg=b.querySelector('#kzsg'),sb=b.querySelector('#kzsb');sg.disabled=false;b.querySelector('#kzdt').style.color='#333';
 sg.oninput=()=>sb.classList.toggle('ok',!!sg.value.trim());
 sb.onclick=async()=>{const n=sg.value.trim();if(!n){sg.focus();return}sg.blur();sg.disabled=true;sb.style.visibility='hidden';const st=b.querySelector('#kzst');st.classList.add('on');try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}await wait(700);b.querySelector('#kzar').classList.add('on');await wait(900);
  SV('agree',{v:2,name:n,ts:Date.now()});b.querySelector('#kzdoc').classList.add('gone');await wait(900);res()}})}
function login(){return new Promise(res=>{const g=shell(),b=g.querySelector('#kzgb');g.classList.add('lg');const code=devCode();const A=LS('acct',null);const nm=(LS('agree',{}).name)||'';
 b.innerHTML=`<div class="form" id="kzf"><div class="lb"><span>本机设备码　DEVICE ID</span></div><span class="toast" id="kztt">已复制设备码</span><div class="dev" id="kzdv"><span>${code}</span><i id="kzdvi"><svg viewBox="0 0 24 24" style="width:4vw;opacity:.5"><rect x="8" y="8" width="12" height="12" fill="none" stroke="#333" stroke-width="1.4"/><path d="M4 16V4h12" fill="none" stroke="#333" stroke-width="1.4"/></svg></i></div>
 <div class="lb" data-l="u"><span>账号　ACCOUNT</span></div><div class="fl" data-f="u"><input id="kzu" placeholder="请输入账号 / 手机号" autocomplete="username" autocapitalize="off"></div>
 <div class="lb" data-l="p"><span>密码　PASSWORD</span></div><div class="fl" data-f="p"><input id="kzp" type="password" placeholder="请输入密码" autocomplete="current-password">${EYE}</div><div class="fg2" id="kzfp">忘记密码?</div>
 <div class="lb" data-l="k" style="margin-top:2vw"><span>授权密钥　LICENSE KEY</span></div><div class="fl key" data-f="k"><input id="kzk2" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" autocorrect="off"><span class="ok" id="kzko"></span></div>
 <div class="lock"><svg viewBox="0 0 24 24" style="width:3.4vw"><rect x="5" y="11" width="14" height="10" fill="none" stroke="#666" stroke-width="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke="#666" stroke-width="1.5"/></svg><b>一机一码</b> · 密钥与本机绑定，换机需重新授权</div>
 <button class="lgo" id="kzgo2">登 录 并 激 活</button><div class="msg" id="kzm"></div><div class="reg" id="kzrg">还没有账号？<a>免费注册</a></div></div>
 <div class="kzsh" id="kzsh"><div style="font-size:4vw;font-weight:900;letter-spacing:.2em">免费注册</div><div class="en" style="margin-top:1vw">NEW ACCOUNT · THIS DEVICE</div><div class="lb">账号　ACCOUNT</div><div class="fl"><input id="kzru" placeholder="字母、数字或手机号" autocapitalize="off"></div><div class="lb">密码　PASSWORD</div><div class="fl"><input id="kzrp" type="password" placeholder="至少 6 位"></div><div class="lb">确认密码</div><div class="fl"><input id="kzrp2" type="password" placeholder="再输一次"></div><div class="msg" id="kzrm"></div><button class="lgo ok" id="kzrgo">注 册</button><div class="reg" id="kzrx">已有账号？<a>去登录</a></div></div>
 <div class="wel" id="kzw"><div class="wax"><b>枯</b></div><div class="w1">欢迎回来，<i id="kzwn"></i></div><div class="w2">本机已绑定 · 永久免费使用</div><div class="w3">DEVICE　${code}</div><div class="rl2"></div></div>`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>b.querySelector('#kzf').classList.add('on')));
 const $=s=>b.querySelector(s),u=$('#kzu'),p=$('#kzp'),k=$('#kzk2'),go=$('#kzgo2'),m=$('#kzm');if(A)u.value=A.u;
 $('#kzdv').onclick=async()=>{try{await navigator.clipboard.writeText(code)}catch(_){const r=document.createRange();r.selectNodeContents($('#kzdv span'));const s=getSelection();s.removeAllRanges();s.addRange(r)}$('#kztt').classList.add('on');$('#kzdvi').innerHTML='✓';setTimeout(()=>$('#kztt').classList.remove('on'),1600)};
 const fmtK=()=>{const v=k.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,16);const s=(v.match(/.{1,4}/g)||[]).join('-');if(k.value!==s)k.value=s;$('#kzko').textContent=v.length===16?'格式正确':'';return v};
 const chk=()=>{const v=fmtK();go.classList.toggle('ok',!!u.value.trim()&&p.value.length>0&&v.length===16);m.textContent=''};
 [u,p,k].forEach(el=>{el.addEventListener('input',chk);el.addEventListener('focus',()=>{b.querySelector(`[data-f="${el===u?'u':el===p?'p':'k'}"]`).classList.add('f');b.querySelector(`[data-l="${el===u?'u':el===p?'p':'k'}"]`).classList.add('f')});el.addEventListener('blur',()=>{b.querySelector(`[data-f="${el===u?'u':el===p?'p':'k'}"]`).classList.remove('f');b.querySelector(`[data-l="${el===u?'u':el===p?'p':'k'}"]`).classList.remove('f')})});
 $('.ey').onclick=()=>{p.type=p.type==='password'?'text':'password'};
 const sh=$('#kzsh');$('#kzrg').onclick=()=>sh.classList.add('on');$('#kzrx').onclick=()=>sh.classList.remove('on');
 $('#kzrgo').onclick=async()=>{const ru=$('#kzru').value.trim(),rp=$('#kzrp').value,rp2=$('#kzrp2').value,rm=$('#kzrm');if(!/^[\w.@+-]{3,32}$/.test(ru)){rm.textContent='账号 3 到 32 位，字母、数字或手机号';return}if(rp.length<6){rm.textContent='密码至少 6 位';return}if(rp!==rp2){rm.textContent='两次密码不一样';return}
  const h=(await sha(SALT+'#'+ru+'#'+rp)).map(x=>x.toString(16).padStart(2,'0')).join('');SV('acct',{u:ru,h});u.value=ru;p.value='';sh.classList.remove('on');m.textContent='注册好了 · 输入密码和密钥登录';chk()};
 $('#kzfp').onclick=()=>{m.textContent='账号只存在这台设备上。填好授权密钥，再点「免费注册」重设即可。'};
 go.onclick=async()=>{const v=fmtK();if(!u.value.trim()||!p.value||v.length<16){m.textContent='账号、密码、密钥，缺一不可。';return}
  go.innerHTML='<i class="spin"></i>';const A2=LS('acct',null);await wait(900);
  const h=(await sha(SALT+'#'+u.value.trim()+'#'+p.value)).map(x=>x.toString(16).padStart(2,'0')).join('');
  const fail=t=>{go.textContent='登 录 并 激 活';m.textContent=t;b.querySelector('#kzf').animate([{transform:'translateX(0)'},{transform:'translateX(-1.6vw)'},{transform:'translateX(1.6vw)'},{transform:'translateX(0)'}],{duration:300})};
  if(!A2||A2.u!==u.value.trim())return fail('还没有这个账号 · 先免费注册');if(A2.h!==h)return fail('密码不对');
  const key=v.match(/.{4}/g).join('-');if(key!==await keyFor(code))return fail('这把密钥，打不开这台设备。');
  go.innerHTML='<svg viewBox="0 0 24 24" style="width:6vw"><path d="M4 12l5 5L20 6" fill="none" stroke="#fff" stroke-width="1.6"/></svg>';m.style.color='#8a1f2a';m.textContent='登录成功 · 已绑定本机';$('#kzrg').style.visibility='hidden';
  SV('act',{code,key,u:u.value.trim(),ts:Date.now()});await wait(900);$('#kzwn').textContent=nm||u.value.trim().split(/[_@.]/)[0];$('#kzw').classList.add('on');await wait(2800);g.classList.remove('on');setTimeout(()=>{g.remove();G=null;res()},800)}})}
/* ===== v50: 入镇函 · 一机一码（原创：邮政信函式） ===== */
const css5=`
#kze{position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:199;background:#f3f2ee;color:#1b1b1b;font-family:-apple-system,'PingFang SC',sans-serif;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;opacity:0;transition:opacity .7s}
#kze.on{opacity:1}#kze *{box-sizing:border-box}
#kze .w{padding:calc(env(safe-area-inset-top) + 7vw) 5vw 12vw;perspective:1400px}
#kze .hd{display:flex;justify-content:space-between;align-items:baseline;padding:0 1vw 2.6vw}
#kze .hd b{font-family:'Songti SC',serif;font-weight:900;font-size:4.4vw;letter-spacing:.08em}#kze .hd em{font-style:normal;font-size:2.3vw;letter-spacing:.18em;color:#555;margin-left:1.6vw}
#kze .hd .r{font-family:'Songti SC',serif;font-weight:900;font-size:4.2vw}#kze .hd .r s{text-decoration:none;font:400 2.1vw 'Courier New',monospace;letter-spacing:.24em;color:#777;border-left:1px solid #bbb;padding-left:1.6vw;margin-left:1.6vw}
#kze .cd{background:#faf9f6;border:1px solid #d9d6cf;border-radius:2.4vw;padding:4vw;position:relative;transition:transform 1.1s cubic-bezier(.6,0,.25,1),opacity .7s,max-height .9s,margin .9s,padding .9s;transform-origin:top center}
#kze .env{padding:0;overflow:hidden}
#kze .air{height:1.6vw;background:repeating-linear-gradient(135deg,#7d1d27 0 3.4vw,#faf9f6 3.4vw 4.8vw,#26306b 4.8vw 8.2vw,#faf9f6 8.2vw 9.6vw)}
#kze .eb{padding:4vw 4vw 4.4vw;position:relative}
#kze .k{font-size:2.3vw;color:#777;letter-spacing:.04em}#kze .v{font-size:3.6vw;font-weight:700;margin-top:1vw;min-height:4.6vw;font-family:'Courier New',monospace;letter-spacing:.02em}
#kze .v.ph{color:#bbb;font-weight:400;font-size:2.6vw;border-bottom:1px dotted #bbb;width:16vw;min-height:3vw}
#kze .nm{font-family:'Songti SC',serif;font-size:5vw;font-weight:900;margin-top:1vw;min-height:6.4vw;border-bottom:1px dotted #ccc;width:44vw;color:#1b1b1b}
#kze .nm:empty:before{content:'—';color:#ccc;font-weight:400}
#kze .dv{font:700 2.9vw 'Courier New',monospace;margin-top:1.6vw;color:#444;display:inline-flex;gap:1.6vw;align-items:center}#kze .dv i{font-style:normal;font-size:2vw;color:#8a1f2a;border:1px solid #d8c3c5;padding:.2vw 1.4vw;border-radius:2vw}
#kze .stp{position:absolute;right:4vw;top:4vw;width:19vw;height:23vw;background:#faf9f6;padding:1.4vw;filter:drop-shadow(0 .3vw .6vw rgba(0,0,0,.12));-webkit-mask:radial-gradient(circle at 50% 50%,#000 70%,transparent 71%) -.9vw -.9vw/1.8vw 1.8vw,linear-gradient(#000,#000) center/calc(100% - 1.8vw) calc(100% - 1.8vw) no-repeat;mask:radial-gradient(circle,#000 0 .55vw,transparent .6vw) 0 0/1.8vw 1.8vw round,linear-gradient(#000,#000) center/calc(100% - 1.2vw) calc(100% - 1.2vw) no-repeat}
#kze .stp div{width:100%;height:100%;background:#e8e3da url(tree.png) center 70%/130% no-repeat;border:1px solid #cfc8bc;display:flex;flex-direction:column;justify-content:space-between;padding:1vw;font-family:'Songti SC',serif}
#kze .stp b{font-size:2.2vw;color:#7d1d27}#kze .stp s{text-decoration:none;font:2vw 'Courier New',monospace;text-align:right;color:#555}
#kze .rt{display:flex;align-items:center;gap:2.4vw;margin:5vw 0 4vw}
#kze .rt .p b{display:block;font-family:'Songti SC',serif;font-weight:900;font-size:5.6vw;letter-spacing:.06em}#kze .rt .p s{text-decoration:none;font-size:2vw;letter-spacing:.24em;color:#666}
#kze .ln{flex:1;position:relative;height:6vw;display:flex;align-items:center}
#kze .ln:before{content:'';position:absolute;left:0;right:0;top:50%;border-top:1.5px dotted #666}
#kze .ln:after{content:'';position:absolute;right:-1vw;top:calc(50% - .9vw);width:1.8vw;height:1.8vw;border:1px solid #666;border-radius:50%;background:#faf9f6}
#kze .ln i{position:relative;left:14%;width:6.4vw;height:4.4vw;background:#faf9f6;transition:left 1.6s cubic-bezier(.5,0,.3,1)}
#kze .ln i svg{width:100%;height:100%}
#kze.done .ln i{left:66%}
#kze .gd{display:grid;grid-template-columns:1fr 1fr 1fr;gap:3.4vw 2vw}
#kze .gd .v{font-size:3.4vw}
#kze .st{position:absolute;right:16vw;bottom:1.6vw;width:23vw;height:23vw;border-radius:50%;border:1.6px solid rgba(125,29,39,.75);color:rgba(125,29,39,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;transform:scale(2.4) rotate(-30deg);opacity:0;mix-blend-mode:multiply;pointer-events:none;font-family:'Songti SC',serif}
#kze .st:before{content:'';position:absolute;inset:1.3vw;border:1px solid rgba(125,29,39,.5);border-radius:50%}
#kze .st b{font-size:4.4vw;font-weight:900;letter-spacing:.1em}#kze .st s{text-decoration:none;font:1.8vw 'Courier New',monospace;letter-spacing:.06em;margin-top:.8vw}
#kze .st u{text-decoration:none;font:1.7vw 'Courier New',monospace;position:absolute;top:3.2vw;letter-spacing:.2em}
#kze .st.on{animation:kzst .5s cubic-bezier(.3,1.5,.6,1) forwards}
#kze .tear{display:flex;align-items:center;gap:2vw;margin:2.2vw 1vw;font:1.9vw 'Courier New',monospace;color:#aaa;letter-spacing:.1em}#kze .tear:after,#kze .tear .m{content:'';flex:1;border-top:1px dashed #ccc}#kze .tear .m{display:block}
#kze .two{display:grid;grid-template-columns:1fr 30vw;gap:2.4vw;margin-bottom:2.6vw}
#kze h4{margin:0 0 2.4vw;font-size:3.3vw;font-weight:800;letter-spacing:.06em}
#kze .rl{margin:0;padding:0;list-style:none;font-size:2.55vw;line-height:1.75;color:#333}#kze .rl li{padding-left:2.6vw;text-indent:-2.6vw}#kze .rl li:before{content:'· '}
#kze .ky{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center}
#kze .ky svg{width:15vw;margin:1.4vw 0 2vw}#kze .ky p{margin:0;font-size:2.3vw;color:#666;line-height:1.6}#kze .ky p b{color:#1b1b1b}
#kze .fm{margin-bottom:2.6vw}
#kze .fm .tb{display:flex;gap:4vw;margin-bottom:1.4vw}#kze .fm .tb a{font-size:3.3vw;font-weight:800;color:#bbb;letter-spacing:.06em;padding-bottom:1vw;border-bottom:2px solid transparent}#kze .fm .tb a.on{color:#1b1b1b;border-color:#1b1b1b}
#kze .fi{position:relative;border-bottom:1px solid #d6d2cb;transition:border-color .3s}#kze .fi.f{border-color:#1b1b1b}
#kze .fi input{width:100%;border:0;background:none;outline:none;font-size:16px;padding:3vw 16vw 3vw 0;color:#1b1b1b;border-radius:0;font-family:inherit}
#kze .fi input::placeholder{color:#bbb;font-size:14px}#kze .fi.key input{font-family:'Courier New',monospace;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
#kze .fi span{position:absolute;right:0;top:50%;transform:translateY(-50%);font-size:2.2vw;color:#999}#kze .fi span.ok{color:#26306b}
#kze .fi.r2{display:none}#kze .fm.reg .fi.r2{display:block}
#kze .ag{display:flex;gap:2vw;align-items:center;font-size:2.6vw;color:#444;margin-top:3.6vw}#kze .ag i{width:3.8vw;height:3.8vw;border:1px solid #888;border-radius:.8vw;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:background .2s}#kze .ag.on i{background:#1b1b1b;border-color:#1b1b1b}#kze .ag.on i:after{content:'';width:1.4vw;height:2.2vw;border:solid #fff;border-width:0 1.5px 1.5px 0;transform:rotate(45deg) translate(-.2vw,-.2vw)}#kze .ag u{text-underline-offset:.6vw}
#kze .fl{margin-bottom:2.6vw}
#kze .sx{display:flex;justify-content:space-between;position:relative;margin-top:1vw}
#kze .sx:before{content:'';position:absolute;left:6%;right:6%;top:1.4vw;border-top:1px dotted #aaa}
#kze .sx div{position:relative;width:20%;text-align:center;font-size:2.2vw;color:#777}
#kze .sx i{display:block;margin:0 auto 1.2vw;width:2.8vw;height:2.8vw;border:1px solid #888;border-radius:50%;background:#faf9f6;position:relative}
#kze .sx .on i:after{content:'';position:absolute;inset:.55vw;border-radius:50%;background:#1b1b1b}
#kze .sx b{display:block;font:700 2.5vw 'Courier New',monospace;color:#bbb;margin-bottom:.4vw}#kze .sx .ok b{color:#1b1b1b}#kze .sx .on b{color:#1b1b1b;font-family:inherit}
#kze .ft{text-align:center;font-size:2.4vw;color:#555;margin-top:2.6vw;font-weight:600;min-height:3.4vw;transition:color .3s}#kze .ft.er{color:#8a1f2a}
#kze .bt{display:flex;justify-content:center;gap:2.4vw;margin-top:3.6vw}
#kze .bt button{font:inherit;font-size:3vw;padding:2.2vw 7vw;border-radius:1.6vw;border:1px solid #1b1b1b;background:#1b1b1b;color:#f3f2ee;letter-spacing:.3em;opacity:.3;transition:opacity .3s}#kze .bt button.ok{opacity:1}
#kze .bt .gh{background:none;color:#555;border-color:#ccc;opacity:1;letter-spacing:.1em}
#kze .spin{display:inline-block;width:3.4vw;height:3.4vw;border:1.5px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:kzsp .8s linear infinite;vertical-align:middle}
#kze .typ{animation:kzty .5s steps(6)}@keyframes kzty{0%{opacity:0;filter:blur(2px)}100%{opacity:1;filter:none}}
#kze.fold .cd.x{max-height:0!important;opacity:0;padding-top:0;padding-bottom:0;margin:0;border-width:0}
#kze.fold .tear,#kze.fold .hd,#kze.fold .ft2{opacity:0;transition:opacity .5s}
#kze .cd.x{max-height:200vw;overflow:hidden}

#kze .wx{position:fixed;left:50%;top:var(--wy,52%);width:22vw;height:22vw;margin:-11vw 0 0 -11vw;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 40% 35%,#a5232e,#7d1d27 70%);clip-path:polygon(50% 0,61% 4%,72% 2%,80% 10%,90% 13%,93% 24%,100% 33%,97% 45%,100% 56%,94% 66%,95% 78%,85% 85%,78% 95%,66% 95%,55% 100%,44% 96%,33% 99%,24% 91%,13% 88%,9% 77%,2% 67%,4% 55%,0 44%,5% 33%,6% 21%,16% 14%,25% 5%,37% 4%);transform:scale(2);opacity:0;pointer-events:none;z-index:5}
#kze.seal .wx{animation:kzwx .55s cubic-bezier(.3,1.5,.6,1) .7s forwards}
#kze .wx b{width:15vw;height:15vw;border-radius:50%;border:1px solid rgba(255,220,220,.5);display:flex;align-items:center;justify-content:center;color:#f6e3e3;font:900 8vw 'Songti SC',serif}
#kze .wlc{position:fixed;left:0;right:0;top:var(--ly,70%);text-align:center;opacity:0;transition:opacity .8s 1.3s;font-family:'Songti SC',serif}#kze.seal .wlc{opacity:1}
@keyframes kzst{0%{transform:scale(2.4) rotate(-30deg);opacity:0}60%{transform:scale(.95) rotate(-10deg);opacity:1}100%{transform:scale(1) rotate(-12deg);opacity:1}}@keyframes kzsp{to{transform:rotate(360deg)}}@keyframes kzwx{to{transform:scale(1);opacity:1}}
#kze .wlc b{font-size:4.6vw;letter-spacing:.06em}#kze .wlc s{display:block;text-decoration:none;font:2vw 'Courier New',monospace;color:#999;letter-spacing:.2em;margin-top:2vw}

/* v51 premium */
#kze{background:#efeee9}
#kze:before{content:'';position:fixed;inset:0;pointer-events:none;opacity:.35;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#kze .w{padding-top:calc(env(safe-area-inset-top) + 9vw);position:relative}
#kze .hd{align-items:flex-end;padding:0 1vw 4vw;border-bottom:.5px solid #bdb8ae;margin-bottom:4vw}
#kze .hd b{font-size:7.4vw;letter-spacing:.14em;display:block}#kze .hd em{display:block;margin:1.2vw 0 0;font:italic 2.5vw Georgia,serif;letter-spacing:.12em;color:#8a857c}
#kze .hd .r{text-align:right;font-size:3.4vw;letter-spacing:.3em}#kze .hd .r s{display:block;border:0;padding:0;margin:1vw 0 0;font-size:1.8vw;letter-spacing:.32em;color:#9a958c}
#kze .cd{border:0;border-radius:.8vw;background:#faf9f5;box-shadow:0 0 0 .5px rgba(60,50,40,.16),0 2.4vw 5vw -2.4vw rgba(60,45,30,.22)}
#kze .cd,#kze .tear,#kze .bt{animation:kzup 1s cubic-bezier(.2,.7,.2,1) both}
#kze .two{animation:kzup 1s .18s cubic-bezier(.2,.7,.2,1) both}#kze .two .cd{animation:none}
#kze .fm{animation-delay:.3s}#kze .fl{animation-delay:.42s}#kze .bt{animation-delay:.54s}#kze .tear{animation-delay:.1s}
@keyframes kzup{from{opacity:0;transform:translateY(5vw)}to{opacity:1;transform:none}}
#kze .air{height:1.1vw;opacity:.92}
#kze .eb{padding:5vw 5vw 5.4vw 7.4vw}
#kze .sr{position:absolute;left:1.8vw;top:5vw;bottom:5vw;writing-mode:vertical-rl;font:1.7vw 'Courier New',monospace;letter-spacing:.34em;color:#b3ada2;border-right:.5px solid #ddd8cf;padding-right:.8vw}
#kze .k{font-size:2vw;letter-spacing:.16em;color:#9a958c}
#kze .nm{font-size:6.4vw;letter-spacing:.06em;border-bottom:.5px solid #cfc9bf;min-height:8vw;padding-bottom:.6vw}
#kze .dv{font-size:2.5vw;letter-spacing:.12em;color:#6b665e}#kze .dv i{border:.5px solid #c9b3b5;border-radius:0;font-size:1.8vw;letter-spacing:.2em;padding:.4vw 1.6vw}
#kze .stp{width:18vw;height:22vw;transform:rotate(2deg)}
#kze .stp div{border:.5px solid #bfb6a7;filter:sepia(.25) contrast(.96)}
#kze .wv{position:absolute;right:20vw;top:6.6vw;width:20vw;height:10vw;opacity:0;transition:opacity .3s}#kze.done .wv{opacity:.8}
#kze .wv path{stroke:#7d1d27;stroke-width:.9;fill:none;stroke-dasharray:120;stroke-dashoffset:120}#kze.done .wv path{animation:kzdr 1s ease forwards}#kze.done .wv path:nth-child(2){animation-delay:.08s}#kze.done .wv path:nth-child(3){animation-delay:.16s}#kze.done .wv path:nth-child(4){animation-delay:.24s}
@keyframes kzdr{to{stroke-dashoffset:0}}
#kze .rt{margin:6vw 0 5vw}#kze .rt .p b{font-size:6.2vw;letter-spacing:.12em}#kze .rt .p s{font:italic 1.9vw Georgia,serif;letter-spacing:.3em;color:#9a958c}
#kze .ln:before{border-top:.5px dashed #8d887f}#kze .ln:after{border:.5px solid #555;width:1.4vw;height:1.4vw;top:calc(50% - .7vw)}
#kze .ln i{background:#faf9f5}
#kze .gd{gap:4vw 2vw;border-top:.5px solid #e4dfd6;padding-top:4vw}
#kze .gd .v{font-size:3.2vw;letter-spacing:.04em}#kze .v.ph{border-bottom:.5px solid #cfc9bf;width:15vw}
#kze .tear{position:relative;margin:3vw -5vw;padding:0 5vw;font-size:1.7vw;letter-spacing:.3em;color:#aaa49a}
#kze .tear:before{content:'';position:absolute;left:3.4vw;right:3.4vw;top:50%;border-top:.5px dashed #bdb7ad;z-index:0}
#kze .tear span{position:relative;background:#efeee9;padding:0 1.6vw}#kze .tear .m{visibility:hidden}#kze .tear:after{display:none}
#kze .two{gap:3vw;margin-bottom:3vw}
#kze h4{font-family:'Songti SC',serif;font-size:3.6vw;font-weight:900;letter-spacing:.2em;margin-bottom:3vw;display:flex;justify-content:space-between;align-items:baseline}
#kze h4 small{font:italic 400 1.9vw Georgia,serif;letter-spacing:.14em;color:#a29d93}
#kze .rl{counter-reset:r;font-size:2.45vw;line-height:1.85;color:#4a463f}
#kze .rl li{counter-increment:r;padding-left:4.4vw;text-indent:-4.4vw;margin-bottom:.8vw}#kze .rl li:before{content:counter(r,upper-roman)'.';display:inline-block;width:4.4vw;text-indent:0;font:italic 2.2vw Georgia,serif;color:#7d1d27}
#kze .ky svg{width:13vw}#kze .ky svg circle:first-child{animation:kzrot 30s linear infinite;transform-origin:center}@keyframes kzrot{to{transform:rotate(360deg)}}
#kze .ky p{font-size:2.2vw;letter-spacing:.06em}
#kze .fm{padding:5vw}
#kze .fm .tb{gap:6vw;margin-bottom:3vw;border-bottom:.5px solid #e4dfd6}#kze .fm .tb a{font-family:'Songti SC',serif;font-size:3.6vw;letter-spacing:.2em;border-bottom-width:1px;margin-bottom:-.5px;padding-bottom:2vw;transition:color .3s}
#kze .fi{border-bottom:.5px solid #cfc9bf;padding-top:4.6vw}
#kze .fi:before{content:attr(data-l);position:absolute;left:0;top:1.4vw;font:1.75vw 'Courier New',monospace;letter-spacing:.24em;color:#a8a297;transition:color .3s}
#kze .fi.f:before{color:#7d1d27}#kze .fi.f{border-color:#1b1b1b}
#kze .fi:after{content:'';position:absolute;left:0;bottom:-.5px;height:1px;width:100%;background:#7d1d27;transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.2,.7,.2,1)}#kze .fi.f:after{transform:none}
#kze .fi input{padding:1.6vw 16vw 2.6vw 0;letter-spacing:.04em}#kze .fi input::placeholder{color:#c6c0b6;font-size:13px}
#kze .fi span{top:auto;bottom:2.8vw;transform:none;font-size:1.9vw;letter-spacing:.14em}
#kze .ag{font-size:2.35vw;color:#6b665e;margin-top:4.4vw;letter-spacing:.03em}#kze .ag i{border-radius:0;border:.5px solid #777;width:3.4vw;height:3.4vw}
#kze .sx:before{border-top:.5px solid #d2ccc2;top:1.2vw}#kze .sx i{width:2.4vw;height:2.4vw;border:.5px solid #888}
#kze .sx .ok i{background:#1b1b1b;border-color:#1b1b1b}#kze .sx .on i{border-color:#7d1d27;box-shadow:0 0 0 0 rgba(125,29,39,.4);animation:kzpl 1.8s infinite}#kze .sx .on i:after{background:#7d1d27;inset:.5vw}
@keyframes kzpl{0%{box-shadow:0 0 0 0 rgba(125,29,39,.35)}100%{box-shadow:0 0 0 2.4vw rgba(125,29,39,0)}}
#kze .sx b{font-size:2.2vw;letter-spacing:.06em}#kze .sx div{font-size:2vw;letter-spacing:.12em}#kze .sx .on b{color:#7d1d27}
#kze .ft{font-size:2.2vw;letter-spacing:.08em;color:#8a857c;font-weight:400;margin-top:4vw}
#kze .bt{flex-direction:column;align-items:center;gap:3.4vw;margin-top:5vw}
#kze .bt #ezgo{width:100%;height:13vw;border-radius:0;font-family:'Songti SC',serif;font-size:3.6vw;letter-spacing:.7em;padding:0 0 0 .7em;position:relative;background:#1b1b1b;outline:.5px solid #1b1b1b;outline-offset:1vw;opacity:.28;transition:opacity .4s,letter-spacing .4s}
#kze .bt #ezgo.ok{opacity:1}#kze .bt #ezgo.ok:active{letter-spacing:.9em}
#kze .bt .gh{order:2;border:0;padding:0;font:1.9vw 'Courier New',monospace;letter-spacing:.3em;color:#8a857c;text-decoration:underline;text-underline-offset:1vw}
#kze .ftn{text-align:center;font:italic 2vw Georgia,serif;color:#b0aaa0;letter-spacing:.14em;margin-top:9vw}

/* v52 compact ticket */
#kze .eb{padding:3.4vw 4vw 3.6vw 6.4vw}
#kze .sr{font-size:1.4vw;left:1.6vw;top:3.4vw;bottom:3.4vw;letter-spacing:.26em}
#kze .k{font-size:1.75vw}
#kze .nm{font-size:4.4vw;min-height:5.6vw;width:36vw;margin-top:.6vw}
#kze .dv{font-size:2.1vw;margin-top:1.2vw}#kze .dv i{font-size:1.6vw;padding:.2vw 1.2vw}
#kze .stp{width:13vw;height:16vw;right:4vw;top:3.4vw;padding:1vw}#kze .stp b{font-size:1.7vw}#kze .stp s{font-size:1.5vw}
#kze .wv{right:17vw;top:4vw;width:15vw;height:7.5vw}
#kze .rt{margin:3.6vw 0 3.2vw;gap:2vw}#kze .rt .p b{font-size:4.4vw}#kze .rt .p s{font-size:1.6vw}
#kze .ln{height:4.4vw}#kze .ln i{width:4.8vw;height:3.3vw}
#kze .gd{gap:2.6vw 2vw;padding-top:2.8vw}#kze .gd .v{font-size:2.6vw;margin-top:.6vw;min-height:3.4vw}#kze .v.ph{width:12vw;min-height:2.6vw}
#kze .gd .v[style]{font-size:2.4vw!important}#kze #ez5{font-size:2.6vw}
#kze .st{width:17vw;height:17vw;right:13vw;bottom:1vw}#kze .st:before{inset:1vw}#kze .st b{font-size:3.3vw}#kze .st s{font-size:1.4vw}#kze .st u{font-size:1.3vw;top:2.3vw}
#kze .air{height:.9vw}
#kze .wx{width:16vw;height:16vw;margin:-8vw 0 0 -8vw}#kze .wx b{width:11vw;height:11vw;font-size:5.8vw}
`;
const PLANE='<svg viewBox="0 0 32 22"><path d="M2 3l28 8-28 8 5-8z" fill="#1b1b1b"/><path d="M7 11h23" stroke="#faf9f6" stroke-width=".8"/></svg>';
function entry(){return new Promise(res=>{const cs=document.createElement('style');cs.textContent=css5;document.head.appendChild(cs);
 const code=devCode(),A=LS('acct',null),ag0=LS('agree',null);const R=document.createElement('div');R.id='kze';
 const now=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 const T={};const stp=['签署','注册','登录','授权','入镇'];
 R.innerHTML=`<div class="w"><div class="hd"><div><b>入镇函</b><em>a letter of entry</em></div><div class="r">枯枝镇<s>KUZHI · POST OFFICE</s></div></div>
 <div class="cd env"><div class="air"></div><div class="eb"><div class="sr">KUZHI POST · ${code}</div><svg class="wv" viewBox="0 0 80 40"><path d="M0 8q5-5 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0"/><path d="M0 16q5-5 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0"/><path d="M0 24q5-5 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0"/><path d="M0 32q5-5 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0"/></svg>
  <div class="k">收件人</div><div class="nm" id="ezn"></div>
  <div class="dv" id="ezdv">${code}<i>复制</i></div>
  <div class="stp"><div><b>枯枝</b><s>¥0.00</s></div></div>
  <div class="rt"><div class="p"><b>人间</b><s>HUMAN</s></div><div class="ln"><i>${PLANE}</i></div><div class="p"><b>枯枝镇</b><s>KUZHI</s></div></div>
  <div class="gd"><div><div class="k">投递日期</div><div class="v ph" id="ez1"></div></div><div><div class="k">投递时刻</div><div class="v ph" id="ez2"></div></div><div><div class="k">函件编号</div><div class="v ph" id="ez3"></div></div>
  <div><div class="k">寄发</div><div class="v" style="font-family:inherit;font-weight:400;font-size:3vw">枯枝镇邮局</div></div><div><div class="k">授权码</div><div class="v ph" id="ez4"></div></div><div><div class="k">状态</div><div class="v" id="ez5" style="font-family:'Songti SC',serif;color:#999">待投递</div></div></div>
  <div class="st" id="ezst"><u>KUZHI · POST</u><b>已签收</b><s id="ezsd"></s></div>
 </div><div class="air"></div></div>
 <div class="tear"><span>✂ TEAR HERE</span><span class="m"></span><span>沿虚线撕开</span></div>
 <div class="two"><div class="cd x"><h4>入镇须知<small>notice</small></h4><ul class="rl"><li>仅限年满 18 周岁、有小手机游玩经验的女性。</li><li>一机一码，一台设备一把钥匙，不得共用。</li><li>账号、密码、密钥，缺一不可。</li><li>尊重每一部作品，链接不二传、不二贩。</li><li>遇到问题请反馈，意见和建议都欢迎。</li></ul></div>
  <div class="cd x ky"><h4>一把钥匙</h4><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="none" stroke="#bbb" stroke-dasharray="2 3"/><circle cx="30" cy="25" r="7" fill="none" stroke="#1b1b1b" stroke-width="1.4"/><path d="M26.5 31l-3 14h13l-3-14" fill="none" stroke="#1b1b1b" stroke-width="1.4"/></svg><p>只开<b>这一扇门</b><br>换机需重新授权</p></div></div>
 <div class="cd x fm ${A?'':'reg'}" id="ezf"><div class="tb"><a data-m="l" class="${A?'on':''}">登录</a><a data-m="r" class="${A?'':'on'}">注册</a></div>
  <div class="fi" data-l="01 · 账号 ACCOUNT"><input id="ezu" placeholder="字母、数字或手机号" autocomplete="username" autocapitalize="off" value="${A?A.u:''}"></div>
  <div class="fi" data-l="02 · 密码 PASSWORD"><input id="ezp" type="password" placeholder="密码（至少 6 位）" autocomplete="current-password"><span id="ezey">显示</span></div>
  <div class="fi r2" data-l="03 · 确认 CONFIRM"><input id="ezp2" type="password" placeholder="再输一次密码"></div>
  <div class="fi r2" data-l="04 · 收件人 NAME"><input id="ezn2" placeholder="你想在镇上被叫的名字" maxlength="16" value="${ag0&&ag0.name||''}"></div>
  <div class="fi key" data-l="05 · 授权密钥 LICENSE KEY"><input id="ezk" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" autocorrect="off"><span id="ezko"></span></div>
  <div class="ag ${ag0&&ag0.v===2?'on':''}" id="ezag"><i></i><span>我确认符合入镇资格，已阅读并同意<u>入镇须知</u></span></div></div>
 <div class="cd x fl"><h4>投递流程<small>route</small></h4><div class="sx" id="ezsx">${stp.map((s,i)=>`<div data-s="${i}"><i></i><b>--:--</b>${s}</div>`).join('')}</div><div class="ft" id="ezm">把设备码发给作者，换一把钥匙。</div></div>
 <div class="bt ft2"><button class="gh" id="ezcp">复制设备码</button><button id="ezgo">盖戳入镇</button></div><div class="ftn">every branch ends at a letter.</div></div>
 <div class="wx"><b>枯</b></div><div class="wlc"><b id="ezwl">欢迎来到枯枝镇</b><s>DEVICE ${code}</s></div>`;
 document.body.appendChild(R);requestAnimationFrame(()=>R.classList.add('on'));
 const $=s=>R.querySelector(s),u=$('#ezu'),p=$('#ezp'),p2=$('#ezp2'),n2=$('#ezn2'),k=$('#ezk'),go=$('#ezgo'),m=$('#ezm'),f=$('#ezf'),ag=$('#ezag');
 const step=(i,st)=>{const d=R.querySelector(`[data-s="${i}"]`);if(!d)return;d.classList.remove('on');if(st==='on'){d.classList.add('on');d.querySelector('b').textContent='进行中'}else if(st==='ok'){d.classList.add('ok');d.querySelector('b').textContent=T[i]||(T[i]=now())}};
 const reg=()=>f.classList.contains('reg');
 const paint=()=>{[0,1,2,3,4].forEach(i=>{const d=R.querySelector(`[data-s="${i}"]`);d.className='';d.querySelector('b').textContent=T[i]||'--:--';if(T[i])d.classList.add('ok')});
  const cur=!T[0]?0:!T[1]?(reg()?1:2):!T[2]?2:!T[3]?3:4;step(cur,'on')};
 if(ag0&&ag0.v===2)T[0]=now();if(A)T[1]=now();
 const setN=()=>{const v=(reg()?n2.value.trim():'')||(ag0&&ag0.name)||u.value.trim();$('#ezn').textContent=v};
 const fmtK=()=>{const v=k.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,16);const s=(v.match(/.{1,4}/g)||[]).join('-');if(k.value!==s)k.value=s;$('#ezko').textContent=v.length===16?'格式正确':v.length?v.length+'/16':'';$('#ezko').className=v.length===16?'ok':'';return v};
 const ready=()=>{const v=fmtK();return u.value.trim()&&p.value.length>=(reg()?6:1)&&(!reg()||p2.value)&&v.length===16&&ag.classList.contains('on')};
 const chk=()=>{go.classList.toggle('ok',!!ready());m.classList.remove('er');setN();
  if(ag.classList.contains('on')&&!T[0]){T[0]=now()}if(!ag.classList.contains('on')&&T[0]&&!(ag0&&ag0.v===2))delete T[0];
  if(u.value.trim()&&p.value.length>=6&&!T[1]&&reg()&&p2.value===p.value)T[1]=now();if(fmtK().length===16&&!T[3]){}paint()};
 [u,p,p2,n2,k].forEach(el=>{el.addEventListener('input',chk);el.addEventListener('focus',()=>el.parentNode.classList.add('f'));el.addEventListener('blur',()=>el.parentNode.classList.remove('f'))});
 ag.onclick=()=>{ag.classList.toggle('on');chk()};
 R.querySelectorAll('.tb a').forEach(a=>a.onclick=()=>{R.querySelectorAll('.tb a').forEach(x=>x.classList.toggle('on',x===a));f.classList.toggle('reg',a.dataset.m==='r');if(a.dataset.m==='r'&&!LS('acct',null))delete T[1];else if(LS('acct',null))T[1]=T[1]||now();m.textContent=a.dataset.m==='r'&&LS('acct',null)?'重新注册会覆盖本机旧账号 · 需要密钥':'把设备码发给作者，换一把钥匙。';chk()});
 $('#ezey').onclick=()=>{p.type=p.type==='password'?'text':'password';$('#ezey').textContent=p.type==='password'?'显示':'隐藏'};
 const copy=async()=>{try{await navigator.clipboard.writeText(code)}catch(_){}$('#ezdv i').textContent='已复制';$('#ezcp').textContent='已复制';setTimeout(()=>{$('#ezdv i').textContent='复制';$('#ezcp').textContent='复制设备码'},1600)};
 $('#ezdv').onclick=copy;$('#ezcp').onclick=copy;
 const fail=t=>{go.textContent='盖戳入镇';m.textContent=t;m.classList.add('er');R.querySelector('.env').animate([{transform:'translateX(0)'},{transform:'translateX(-1.4vw)'},{transform:'translateX(1.4vw)'},{transform:'translateX(0)'}],{duration:320});try{navigator.vibrate&&navigator.vibrate([10,40,10])}catch(_){}};
 const typ=async(id,t)=>{const e=$(id);e.classList.remove('ph');e.textContent='';for(const ch of t){e.textContent+=ch;await wait(38)}};
 go.onclick=async()=>{if(!ready()){const v=fmtK();m.classList.add('er');m.textContent=!ag.classList.contains('on')?'先勾选同意入镇须知。':!u.value.trim()?'账号还空着。':reg()&&p.value.length<6?'密码至少 6 位。':reg()&&!p2.value?'再输一次密码。':!p.value?'密码还空着。':v.length<16?'授权密钥是 16 位。':'';return}
  const un=u.value.trim(),v=fmtK();if(reg()){if(!/^[\w.@+-]{3,32}$/.test(un))return fail('账号 3 到 32 位，字母、数字或手机号。');if(p.value!==p2.value)return fail('两次密码不一样。')}
  go.innerHTML='<i class="spin"></i>';await wait(700);
  const h=(await sha(SALT+'#'+un+'#'+p.value)).map(x=>x.toString(16).padStart(2,'0')).join('');const A2=LS('acct',null);
  if(!reg()){if(!A2||A2.u!==un)return fail('镇上没有这个账号 · 先注册');if(A2.h!==h)return fail('密码不对。')}
  const key=v.match(/.{4}/g).join('-');if(key!==await keyFor(code))return fail('这把钥匙，打不开这台设备。');
  if(reg())SV('acct',{u:un,h});const nm=(reg()&&n2.value.trim())||(ag0&&ag0.name)||un.split(/[_@.]/)[0];SV('agree',{v:2,name:nm,ts:(ag0&&ag0.ts)||Date.now()});SV('act',{code,key,u:un,ts:Date.now()});
  [0,1,2,3].forEach(i=>T[i]=T[i]||now());paint();step(4,'on');go.innerHTML='✓';m.textContent='持函人已确认入镇资格，并同意遵守以上须知。';
  R.scrollTo({top:0,behavior:'smooth'});$('#ezn').textContent=nm;await wait(500);R.classList.add('done');
  const d=new Date(),ds=d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0');
  let no=(LS('entryNo',0)||0)+1;SV('entryNo',no);
  await typ('#ez1',ds);await typ('#ez2',now());await typ('#ez3','No.'+String(no).padStart(4,'0'));await typ('#ez4',key.slice(-4)+code.slice(-2));
  const s5=$('#ez5');s5.textContent='已签收';s5.style.color='#1b1b1b';$('#ezsd').textContent=ds;$('#ezst').classList.add('on');try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}
  T[4]=now();paint();R.querySelector('[data-s="4"] b').textContent=T[4];await wait(1300);
  R.classList.add('fold');await wait(900);R.querySelectorAll('.cd.x,.two,.tear,.bt,.ftn').forEach(x=>x.style.display='none');{const ev=R.querySelector('.env');ev.style.animation='none';const r=ev.getBoundingClientRect(),H=R.clientHeight,sc=.9,dy=H/2-(r.top+r.height/2)-H*.06;ev.style.transform=`translateY(${dy}px) scale(${sc}) rotate(-1.5deg)`;ev.style.boxShadow='0 3vw 8vw rgba(0,0,0,.12)';R.style.setProperty('--wy',(H/2-H*.06)+'px');R.style.setProperty('--ly',(H/2-H*.06+r.height*sc/2+24)+'px')}await wait(400);$('#ezwl').textContent='欢迎来到枯枝镇，'+nm;R.classList.add('seal');await wait(3000);R.classList.remove('on');setTimeout(()=>{R.remove();cs.remove();res()},750)};
 chk()})}
async function valid(){const a=LS('act',null);if(!a||a.code!==devCode()||!a.u)return false;return a.key===await keyFor(a.code)}
async function boot(){if(new URLSearchParams(location.search).has('keygen'))return keygen();
 const seen=sessionStorage.getItem('kz_splash');sessionStorage.setItem('kz_splash','1');
 const sp=splash(!!seen);const ok=await valid();await sp;const ag=LS('agree',null);if(!ok||!ag||ag.v!==2)await entry()}

/* owner keygen: ?keygen */
function keygen(){const r=document.createElement('div');r.id='kzr';r.innerHTML=`<div class="in"><div class="hd"><div class="l"><i class="sq"></i><em>· · · KEYGEN</em><b>(作者发钥</b></div></div><div class="slip"><div class="fg">作者口令</div><input class="kin" id="kzg1" type="password" style="text-transform:none"><div class="fg" style="margin-top:6vw">玩家的机器码</div><input class="kin" id="kzg2" placeholder="KZX-XXXX-XXXX-XXXX"><button class="btn" id="kzg3">生 成 密 钥</button><div class="code" id="kzg4" style="color:#7d1d27"></div></div></div>`;
 document.body.appendChild(r);r.classList.add('on');r.querySelector('#kzg3').onclick=async()=>{const b=await sha(r.querySelector('#kzg1').value.trim());const hex=b.map(x=>x.toString(16).padStart(2,'0')).join('');if(hex!==SALT){r.querySelector('#kzg4').textContent='口令不对';return}
  const c=r.querySelector('#kzg2').value.trim().toUpperCase();r.querySelector('#kzg4').textContent=await keyFor(c,hex)}}
window.KZboot=boot();
})();
