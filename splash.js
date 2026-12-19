/* 枯枝信 · 开屏 + 入镇须知 + 一机一码 */
(function(){
const SALT='04c64390a33d8d9016f8269e46973e1436941214f4b1f9aeb5cecd11c0877622';
const AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem('yl_'+k))??d}catch(_){return d}},SV=(k,v)=>localStorage.setItem('yl_'+k,JSON.stringify(v));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)]}
async function keyFor(code,salt){const b=await sha((salt||SALT)+'|'+code);let k='';for(let i=0;i<12;i++)k+=AL[b[i]%AL.length];return k.slice(0,4)+'-'+k.slice(4,8)+'-'+k.slice(8)}
function devCode(){let c=LS('dev',null);if(!c){const r=crypto.getRandomValues(new Uint8Array(8));c='KZ'+[...r].map(x=>AL[x%AL.length]).join('');c=c.slice(0,2)+'-'+c.slice(2,6)+'-'+c.slice(6);SV('dev',c)}return c}
window.KZkey={keyFor,devCode};

const css=`
#kzsp{position:fixed;inset:0;z-index:200;background:#f4f3f0;color:#1b1b1b;font-family:var(--serif,'Songti SC',serif);overflow:hidden;transition:opacity .9s}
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
#kzr{position:fixed;inset:0;z-index:199;background:#f4f3f0;overflow-y:auto;font-family:var(--serif,'Songti SC',serif);color:#1b1b1b;opacity:0;transition:opacity .8s;-webkit-overflow-scrolling:touch}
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

/* ---------- rules + key ---------- */
const RULES=[['仅限成年女性','枯枝信只为年满十八岁的女性玩家准备。信里会有心跳、雨夜与很近的距离。'],['需有小手机经验','玩过同类小手机或 AI 角色扮演，懂得填写人设、世界书与 API，知道它会犯错。'],['会反馈，会 report','遇到 bug、穿帮、OOC，记下时间和截图反馈给作者；有意见就直说。它靠你一封一封修好。'],['一机一码，密钥一体','每台设备只有一个机器码，密钥与它绑定。不外借、不转卖、不公开截图密钥。']];
function rules(){return new Promise(res=>{const r=document.createElement('div');r.id='kzr';const ok=new Set();
 r.innerHTML=`<div class="in"><img class="tr" src="tree.png"><div class="hd"><div class="l"><i class="sq"></i><em>· · · REGISTERED</em><b>(入镇须知</b></div><div class="no"><s>slip</s>no. 03:10</div></div>
 <div class="slip"><div class="pm"><span style="font-size:2.4vw;letter-spacing:.2em">枯枝镇</span><span style="font-style:italic">03:10</span><span>旧邮局</span></div>
 <div class="fg">fig. 01 — registered mail · receipt</div><div class="t1" style="margin-top:2vw">挂号回执</div><div style="font-size:2.6vw;color:#999;margin-top:1.4vw;line-height:1.7">这是一封挂号信。签收之前，请逐条读完，<br>并在每一条旁按下你的指印。</div>
 <div style="margin-top:4vw;border-top:1.3px solid #1b1b1b">${RULES.map((x,i)=>`<div class="rule"><span class="n">0${i+1}</span><div style="flex:1"><b>${x[0]}</b><p>${x[1]}</p></div><span class="ck" data-i="${i}">按印<i>阅</i></span></div>`).join('')}</div>
 <div style="font-size:2.4vw;color:#aaa;margin-top:4vw;line-height:1.8">签收即表示你确认以上四条属实。若不符合，请轻轻合上它，枯枝信会一直在这里等真正的收信人。</div>
 <button class="btn" id="kzgo" disabled>签 收</button></div></div>`;
 document.body.appendChild(r);requestAnimationFrame(()=>r.classList.add('on'));
 const gob=r.querySelector('#kzgo');$$(r,'.ck').forEach(el=>el.addEventListener('pointerdown',e=>{e.preventDefault();const i=el.dataset.i;if(ok.has(i)){ok.delete(i);el.classList.remove('on')}else{ok.add(i);el.classList.add('on')}gob.disabled=ok.size<RULES.length}));
 r.querySelector('#kzgo').onclick=()=>{SV('agree',{v:1,ts:Date.now()});r.classList.remove('on');setTimeout(()=>{r.remove();res()},700)}})}
const css2=`
#kzl{position:fixed;inset:0;z-index:199;background:#f4f3f0;overflow-y:auto;font-family:var(--serif,'Songti SC',serif);color:#1b1b1b;opacity:0;transition:opacity .8s;-webkit-overflow-scrolling:touch}
#kzl.on{opacity:1}#kzl *{box-sizing:border-box}
#kzl .in{padding:calc(env(safe-area-inset-top) + 7vw) 6vw 16vw;position:relative;min-height:100%}
#kzl .smk{position:absolute;left:-14vw;top:30vw;width:90vw;height:90vw;background:radial-gradient(closest-side,rgba(0,0,0,.06),transparent);pointer-events:none}
#kzl .hd{display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:2}
#kzl .hd .l{font-size:3vw}#kzl .hd i.sq{display:inline-block;width:2.4vw;height:2.4vw;background:#7d1d27;vertical-align:-1px;margin-right:2vw}
#kzl .hd em{font-style:italic;color:#666;letter-spacing:.05em}#kzl .hd b{display:block;margin:.8vw 0 0 4.4vw;font-size:3.2vw}
#kzl .no{font-style:italic;color:#2b3a7a;font-size:4.6vw;text-align:right}#kzl .no s{display:block;text-decoration:none;font-size:2.2vw;color:#bbb}
#kzl .fg{font-size:2.3vw;font-style:italic;color:#b7a2a4}
#kzl .stage{position:relative;height:66vw;margin-top:2vw}
#kzl .stage svg{position:absolute;inset:0;width:100%;height:100%}
#kzl .stage .hrt{position:absolute;left:36vw;top:13vw;width:16vw;opacity:.9}
#kzl .tag{position:relative;margin:-6vw 0 0 3vw;width:82vw;background:#fbfaf6;padding:6vw 6vw 6vw 15vw;clip-path:polygon(9vw 0,100% 0,100% 100%,9vw 100%,0 calc(100% - 9vw),0 9vw);filter:drop-shadow(0 .6vw 1.6vw rgba(0,0,0,.07));transform:rotate(-1.4deg)}
#kzl .tag:before{content:'';position:absolute;left:4.2vw;top:50%;width:4.4vw;height:4.4vw;margin-top:-2.2vw;border-radius:50%;background:#f4f3f0;box-shadow:inset 0 0 0 .5vw #e4dfd6}
#kzl .tag:after{content:'';position:absolute;left:12vw;top:3vw;bottom:3vw;border-left:1px dashed #d5cfc6}
#kzl .cd{display:flex;align-items:baseline;gap:1.6vw;margin:3vw 0 2.4vw;font-size:6vw;letter-spacing:.04em}
#kzl .cd span{font-style:italic;color:#1b1b1b}#kzl .cd i{font-style:normal;color:#c9a0a4;font-size:4vw}
#kzl .cp{display:inline-block;font-size:2.4vw;letter-spacing:.3em;color:#2b3a7a;border:1px solid #9aa0c0;padding:1.2vw 3vw}
#kzl .keys{position:relative;margin-top:9vw}
#kzl .cells{display:flex;justify-content:space-between;align-items:center;margin-top:3vw}
#kzl .grp{display:flex;gap:1.4vw}#kzl .dash{width:3vw;height:1px;background:#999}
#kzl .cell{width:6.4vw;height:9.6vw;border-bottom:1px solid #1b1b1b;display:flex;align-items:flex-end;justify-content:center;padding-bottom:1vw;font-size:5vw;font-style:italic;color:#7d1d27;position:relative}
#kzl .cell.cur:after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:#7d1d27;animation:kzbl 1s steps(1) infinite}
@keyframes kzbl{50%{opacity:0}}
#kzl .cell.f{border-color:#7d1d27}
#kzl .hid{display:block;width:100%;margin-top:5vw;font-size:16px;border:1px solid #d8d2ca;background:#fbfaf6;color:#7d1d27;text-align:center;padding:3.2vw 2vw;letter-spacing:.14em;font-family:'Courier New',monospace;outline:none;border-radius:0;-webkit-user-select:text;user-select:text}#kzl .hid::placeholder{color:#bbb;letter-spacing:.1em;font-family:var(--serif,serif);font-style:italic}#kzl .hid:focus{border-color:#7d1d27}
#kzl .err{color:#8a2a33;font-size:2.6vw;text-align:center;min-height:4vw;margin-top:3vw;letter-spacing:.06em}
#kzl .go{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:6vw;padding:4vw 5vw;background:#1b1b1b;color:#f4f3f0;border:0;font:inherit;font-size:3.4vw;letter-spacing:.4em;transition:background .4s}
#kzl .go.ready{background:#7d1d27}#kzl .go em{font-size:2.2vw;letter-spacing:.1em;opacity:.6}
#kzl .note{font-size:2.3vw;color:#aaa;margin-top:5vw;line-height:1.9;border-top:1px solid #e2dfda;padding-top:3vw}
#kzl .done{position:fixed;inset:0;z-index:3;background:rgba(244,243,240,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .5s}
#kzl .done.on{opacity:1;pointer-events:auto}
#kzl .wax{width:34vw;height:34vw;border-radius:47% 53% 50% 50%/52% 48% 52% 48%;background:radial-gradient(circle at 36% 30%,#b23a46,#7a1520 60%,#5c0e16);display:flex;align-items:center;justify-content:center;box-shadow:0 1.4vw 4vw rgba(92,14,22,.35),inset 0 0 0 2.2vw rgba(0,0,0,.08);transform:scale(2.4) rotate(-28deg);opacity:0;will-change:transform}
#kzl .done.on .wax{animation:kzwax .7s cubic-bezier(.25,1.4,.5,1) .15s forwards}
@keyframes kzwax{0%{transform:scale(2.4) rotate(-28deg);opacity:0}55%{transform:scale(.94) rotate(-10deg);opacity:1}100%{transform:scale(1) rotate(-12deg);opacity:1}}
#kzl .wax b{width:24vw;height:24vw;border-radius:50%;border:1px solid rgba(255,255,255,.28);display:flex;flex-direction:column;align-items:center;justify-content:center;color:rgba(255,236,236,.92);font-size:8vw;font-weight:700;line-height:1}
#kzl .wax b s{text-decoration:none;font-size:1.8vw;letter-spacing:.3em;font-weight:400;margin-top:1.4vw}
#kzl .dt{margin-top:8vw;text-align:center;opacity:0;transition:opacity .8s .9s}#kzl .done.on .dt{opacity:1}
`;
function login(){return new Promise(res=>{const code=devCode();const cs=document.createElement('style');cs.textContent=css2;document.head.appendChild(cs);
 const r=document.createElement('div');r.id='kzl';const raw=code.replace(/-/g,'');
 r.innerHTML=`<div class="in"><div class="smk"></div><div class="hd"><div class="l"><i class="sq"></i><em>· · · P.O. BOX — ONE DEVICE, ONE KEY</em><b>(一机一码 · 密钥</b></div><div class="no"><s>box</s>no. ${raw.slice(-4)}</div></div>
 <div class="stage"><svg viewBox="0 0 100 70"><path d="M14 60 A36 36 0 0 1 86 60" fill="none" stroke="#26306b" stroke-width=".45"/><path d="M8 58 A42 42 0 0 1 92 56" fill="none" stroke="#c8c8c8" stroke-width=".22"/><path d="M-2 8 L40 40" stroke="#777" stroke-width=".2" stroke-dasharray="1.4 1.4"/><path d="M50 34 L20 70" stroke="#c9a0a4" stroke-width=".18"/><circle cx="20" cy="69" r=".8" fill="none" stroke="#8a2a33" stroke-width=".2"/><rect x="85" y="26" width="1.6" height="1.6" fill="#26306b"/><text x="62" y="12" font-size="2.2" font-style="italic" fill="#bbb">fig. 01 — a box that only opens once</text></svg><img class="hrt" src="heart.png"></div>
 <div class="tag"><div class="fg">fig. 02 — your device · 本机信箱号</div><div class="cd" id="kqc">${raw.slice(0,2).split('').map(c=>`<span>${c}</span>`).join('')}<i>·</i>${raw.slice(2,6).split('').map(c=>`<span>${c}</span>`).join('')}<i>·</i>${raw.slice(6).split('').map(c=>`<span>${c}</span>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;align-items:center"><span class="fg" style="color:#aaa">枯枝镇旧邮局 · 仅此一台</span><span class="cp" id="kqcp">复 制</span></div></div>
 <div class="keys"><div style="display:flex;justify-content:space-between"><span class="fg">fig. 03 — key · 与这台设备合为一体</span><span style="display:flex;gap:3vw;align-items:center"><span class="fg" style="color:#2b3a7a" id="kqn">0 / 12</span><span class="cp" id="kqps">粘 贴</span></span></div>
 <div class="cells" id="kqcells">${[0,1,2].map(g=>`<div class="grp">${[0,1,2,3].map(j=>`<span class="cell" data-c="${g*4+j}"></span>`).join('')}</div>${g<2?'<i class="dash"></i>':''}`).join('')}</div>
 <input class="hid" id="kqk" maxlength="40" autocomplete="one-time-code" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" placeholder="长按这里 · 粘贴钥匙，或直接输入"></div>
 <div class="err" id="kqe"></div>
 <button class="go" id="kqin"><span>盖 印 入 镇</span><em>ENTER ⟶</em></button>
 <div class="note">把信箱号发给作者，换回一把十二位的钥匙。钥匙只认这一台设备。<br>删除主屏图标或清除数据后，信箱号会换新，需要重新申请。</div></div>
 <div class="done" id="kqd"><div class="wax"><b>枯<s>已签收</s></b></div><div class="dt"><div style="font-size:4.4vw;font-weight:700;letter-spacing:.3em">欢迎回到枯枝镇</div><div class="fg" style="margin-top:2vw">signed · 03:10 · box no. ${raw.slice(-4)}</div></div></div>`;
 document.body.appendChild(r);requestAnimationFrame(()=>r.classList.add('on'));
 const k=r.querySelector('#kqk'),cells=[...r.querySelectorAll('.cell')],btn=r.querySelector('#kqin'),err=r.querySelector('#kqe');
 const paint=()=>{const v=k.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,12);const show=v.replace(/(.{4})(?=.)/g,'$1-');if(k.value!==show)k.value=show;cells.forEach((c,i)=>{c.textContent=v[i]||'';c.classList.toggle('f',!!v[i]);c.classList.toggle('cur',i===v.length&&v.length<12)});r.querySelector('#kqn').textContent=v.length+' / 12';btn.classList.toggle('ready',v.length===12);err.textContent=''};
 k.addEventListener('input',paint);k.addEventListener('paste',e=>{const t=(e.clipboardData||window.clipboardData)?.getData('text')||'';if(t){e.preventDefault();k.value=t;paint()}});r.querySelector('#kqps').onclick=async e=>{e.stopPropagation();try{const t=await navigator.clipboard.readText();if(t){k.value=t;paint();return}}catch(_){}err.textContent='长按下面的输入框，选「粘贴」';k.focus()};k.addEventListener('focus',paint);k.addEventListener('blur',paint);r.querySelector('#kqcells').onclick=()=>k.focus();
 r.querySelector('#kqcp').onclick=async()=>{const el=r.querySelector('#kqcp');try{await navigator.clipboard.writeText(code);el.textContent='已 复 制'}catch(_){el.textContent=code}setTimeout(()=>el.textContent='复 制',1800)};
 btn.onclick=async()=>{const v=k.value.replace(/-/g,'');if(v.length<12){err.textContent='钥匙是十二位，还差 '+(12-v.length)+' 位';k.focus();return}const key=v.slice(0,4)+'-'+v.slice(4,8)+'-'+v.slice(8);
  if(key!==await keyFor(code)){err.textContent='这把钥匙，打不开这只信箱。';r.querySelector('#kqcells').animate([{transform:'translateX(0)'},{transform:'translateX(-2vw)'},{transform:'translateX(2vw)'},{transform:'translateX(0)'}],{duration:320});return}
  k.blur();SV('act',{code,key,ts:Date.now()});r.querySelector('#kqd').classList.add('on');await wait(2600);r.classList.remove('on');setTimeout(()=>{r.remove();cs.remove();res()},800)}})}
async function valid(){const a=LS('act',null);if(!a||a.code!==devCode())return false;return a.key===await keyFor(a.code)}

/* boot: blocks the app until splash + rules + key */
async function boot(){if(new URLSearchParams(location.search).has('keygen'))return keygen();
 const seen=sessionStorage.getItem('kz_splash');sessionStorage.setItem('kz_splash','1');
 const sp=splash(!!seen);const ok=await valid();await sp;if(!LS('agree',null))await rules();if(!ok)await login()}
/* owner keygen: ?keygen */
function keygen(){const r=document.createElement('div');r.id='kzr';r.innerHTML=`<div class="in"><div class="hd"><div class="l"><i class="sq"></i><em>· · · KEYGEN</em><b>(作者发钥</b></div></div><div class="slip"><div class="fg">作者口令</div><input class="kin" id="kzg1" type="password" style="text-transform:none"><div class="fg" style="margin-top:6vw">玩家的机器码</div><input class="kin" id="kzg2" placeholder="KZ-XXXX-XXXX"><button class="btn" id="kzg3">生 成 密 钥</button><div class="code" id="kzg4" style="color:#7d1d27"></div></div></div>`;
 document.body.appendChild(r);r.classList.add('on');r.querySelector('#kzg3').onclick=async()=>{const b=await sha(r.querySelector('#kzg1').value.trim());const hex=b.map(x=>x.toString(16).padStart(2,'0')).join('');if(hex!==SALT){r.querySelector('#kzg4').textContent='口令不对';return}
  const c=r.querySelector('#kzg2').value.trim().toUpperCase();r.querySelector('#kzg4').textContent=await keyFor(c,hex)}}
window.KZboot=boot();
})();
