/* 枯枝信 · 第四页 · 枝上听 / 雨帘 / 枝瓣 / 问枝 —— 按用户设计图复刻 (v54) */
(function(){
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem('yl_'+k))??d}catch(_){return d}},SV=(k,v)=>{try{localStorage.setItem('yl_'+k,JSON.stringify(v))}catch(_){}};
const esc=s=>String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const CN=()=>(typeof S!=='undefined'&&S.char)||'温迟';
const tt=s=>{try{toast(s)}catch(_){};try{window.T4L&&window.T4L(s)}catch(_){}};
const p2=v=>String(v).padStart(2,'0');
const E={ting1:518,ting2:518,ting3:495,ting4:518,ting5:519,ting6:519,ting7:519,ting8:519,lian1:518,lian2:518,lian3:518,lian4:518,lian5:512,lian6:519,lian7:519,lian8:519,ban1:439,ban2:323,ban3:404,ban4:518,ban5:519,ban6:519,ban7:323,ban8:380,wen1:519,wen2:518,wen3:462,wen4:518,wen5:519,wen6:390,wen7:470,wen8:519,dan1:518,dan2:518,dan3:518,dan4:518,dan5:421,dan6:519,dan7:519,dan8:519};
const BX={ting5:[60,82,374,437],wen1:[97,96,311,423],dan7:[60,48,380,471]};
const box=k=>BX[k]||[0,0,491,E[k]];
/* overlay rect in tile px → % of top image */
const ov=(k,x0,y0,x1,y1,attr,inner)=>{const [bx,by,bw,bh]=box(k);return `<div class="ov" ${attr||''} style="left:${(x0-bx)/bw*100}%;top:${(y0-by)/bh*100}%;width:${(x1-x0)/bw*100}%;height:${(y1-y0)/bh*100}%">${inner||''}</div>`};
const top=(k,o)=>`<div class="tp"><img src="t4/${k}.jpg" alt="">${o||''}</div>`;
const IC={
home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',cmp:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',disc:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',
wave:'<path d="M4 12v0M7 9v6M10 6v12M13 9v6M16 7v10M19 11v2"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-4 4-5.5 7.5-5.5s6.3 1.5 7.5 5.5"/>',
edit:'<path d="M14 4H5v15h14v-8"/><path d="M10 14l.5-3 8-8 2.5 2.5-8 8z"/>',chat:'<path d="M4 6h16v10H9l-5 4z"/>',srch:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>',star:'<path d="M12 3.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.8l6-.7z"/>',
radio:'<circle cx="12" cy="12" r="2"/><path d="M8 8a5.5 5.5 0 000 8M16 8a5.5 5.5 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14"/>',users:'<circle cx="9" cy="8.5" r="3.2"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M3 19c.8-3.4 3.2-4.8 6-4.8s5.2 1.4 6 4.8M15 14.5c2.6 0 4.6 1.2 5.5 4"/>',
plus:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',q:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 114 2c-1 .7-1.6 1.2-1.6 2.6M12 17v.2"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
book:'<path d="M4 5.5c3-1 5.5-.8 8 1 2.5-1.8 5-2 8-1V19c-3-1-5.5-.8-8 1-2.5-1.8-5-2-8-1z"/><path d="M12 6.5V20"/>',note:'<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
shuf:'<path d="M4 7h3.5c4 0 5 10 9 10H20M17 14l3 3-3 3M4 17h3.5c1.4 0 2.4-1.2 3.2-2.8M13.3 9.8C14.1 8.2 15 7 16.5 7H20M17 4l3 3-3 3"/>',
prev:'<path d="M7 5v14M19 5L9 12l10 7z" fill="currentColor"/>',next:'<path d="M17 5v14M5 5l10 7-10 7z" fill="currentColor"/>',play:'<path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor"/>',pause:'<path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor"/>',
loop:'<path d="M5 10a5 5 0 015-5h8M15 2l3 3-3 3M19 14a5 5 0 01-5 5H6M9 22l-3-3 3-3"/>',moon:'<path d="M19 15A8 8 0 019 5a7.5 7.5 0 1010 10z" fill="currentColor"/>',cal:'<rect x="4" y="5.5" width="16" height="14" rx="1"/><path d="M4 10h16M8 3.5v4M16 3.5v4"/>',
clk:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',cut:'<circle cx="7" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M8.8 15.2L17 4M15.2 15.2L7 4"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',
cloud:'<path d="M7 18h10a4 4 0 00.5-8 5.5 5.5 0 00-10.6 1.2A3.5 3.5 0 007 18z"/>',fold:'<path d="M3 7h6l2 2h10v10H3z"/>',net:'<circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="12" cy="12" r="1.6"/><path d="M8 12h2.4M13.4 11l3-3.6M13.4 13l3 3.6"/>',
out:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',off:'<path d="M5 15a4 4 0 01.6-8 6 6 0 0111.3 1.5M4 4l16 16"/>'};
const ic=(n,s=22,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" width="${s}" height="${s}">${IC[n]||''}</svg>`;
const css=`
body.t4open #kz{visibility:hidden}#t4z{touch-action:manipulation;position:fixed;left:0;right:0;top:0;height:var(--appH,100%);z-index:29;background:#0d0d0d;overflow:hidden;opacity:0;transition:opacity .3s;font-family:'Songti SC','Noto Serif SC','Noto Serif CJK SC',serif;color:#1b1b1b;-webkit-user-select:none;user-select:none}
#t4z.on{opacity:1}#t4z *{box-sizing:border-box}
#t4z .v{position:absolute;inset:0;background:#f0efea;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:none;transform:translateX(100%);transition:transform .26s cubic-bezier(.2,.8,.2,1);padding-bottom:calc(70px + env(safe-area-inset-bottom))}
#t4z .v::-webkit-scrollbar{display:none}#t4z .v.in,#t4z .v.root{transform:none}#t4z .v.root{transition:none}#t4z .v.back{transform:translateX(-22%)}
#t4z .v.nt{padding-bottom:calc(24px + env(safe-area-inset-bottom))}
#t4z .sa{height:env(safe-area-inset-top);background:#0d0d0d}
#t4z .tp{position:relative;line-height:0;background:#0d0d0d}#t4z .tp img{width:100%;display:block}
#t4z .ov{position:absolute;cursor:pointer;line-height:normal}
#t4z .nav{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 2px);display:flex;justify-content:space-between;padding:6px 12px;z-index:6;pointer-events:none}
#t4z .nav span{pointer-events:auto;color:#e9e6df;font-size:12px;letter-spacing:.1em;padding:4px 8px;background:rgba(13,13,13,.45);border-radius:12px;font-family:-apple-system,sans-serif}
#t4z .nav .bk{font-size:20px;line-height:1;padding:2px 10px 4px}
#t4z .lo{position:relative;padding:4px 22px 10px;margin-top:-2px;background:#f0efea}
#t4z .ic{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
#t4z .tb{position:fixed;left:0;right:0;bottom:0;z-index:7;display:flex;justify-content:space-around;align-items:flex-start;padding:7px 4px calc(4px + env(safe-area-inset-bottom));background:#f6f5f1;border-top:1px solid #dedbd3}
#t4z .tb b{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-weight:400;font-size:10px;color:#2a2a2a;font-family:-apple-system,'PingFang SC',sans-serif;cursor:pointer}
#t4z .tb b.on{color:#8a1f2a}#t4z .tb.dk{background:#121212;border-top:1px solid #222}#t4z .tb.dk b{color:#9a9890}#t4z .tb.dk b.on{color:#f3f2ee}
#t4z h3{font-size:18px;font-weight:600;margin:16px 0 8px;letter-spacing:.04em}
#t4z .cd{min-height:0;background:#f7f5ef;border:1px solid #d9d5cb;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.07)}
#t4z .pp{display:inline-block;padding:4px 12px;border:1px solid #2a2a2a;border-radius:14px;font-size:13px;margin:0 6px 7px 0;background:#f4f2ec;cursor:pointer;transition:all .2s}
#t4z .pp.on{background:#1b1b1b!important;color:#f3f2ee!important}#t4z .pp.r.on{background:#8a1f2a!important;border-color:#8a1f2a}#t4z .pp.tx.on{background:none!important;color:#1b1b1b!important}
#t4z .ln{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #d9d6ce;font-size:15px;cursor:pointer}
#t4z .mut{color:#777;font-size:12px}#t4z .red{color:#8a1f2a}
#t4z .sw{width:42px;height:24px;border-radius:12px;background:#cfccc4;position:relative;transition:background .2s;flex-shrink:0;cursor:pointer}#t4z .sw:after{content:"";position:absolute;left:2px;top:2px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:left .2s}
#t4z .sw.on{background:#8a1f2a}#t4z .sw.on:after{left:20px}
#t4z .btn{display:block;text-align:center;background:#1b1b1b;color:#f3f2ee;padding:11px;border-radius:6px;font-size:15px;letter-spacing:.12em;cursor:pointer}
#t4z .btn.r{background:#8a1f2a;box-shadow:inset 0 0 0 1px #5e1219,0 2px 6px rgba(0,0,0,.25)}
#t4z .thr{position:absolute;pointer-events:none;z-index:0}#t4z .thr path{fill:none;stroke:#8a1f2a;stroke-width:.9;opacity:.55}
#t4z .z1{position:relative;z-index:1}
#t4z .paper{background:linear-gradient(135deg,#efe4cf,#e6d8bd);border:1px solid #c9b994;box-shadow:0 3px 8px rgba(80,60,20,.18)}
#t4z .hw{font-family:'Kaiti SC','STKaiti','Noto Serif CJK SC',serif}
#t4z .msk{position:absolute;inset:0;z-index:20;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;opacity:0;transition:opacity .25s}#t4z .msk.on{opacity:1}
#t4z .sh{width:100%;background:#f4f2ec;border-radius:14px 14px 0 0;padding:18px 22px calc(24px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .3s;max-height:80%;overflow:auto}#t4z .msk.on .sh{transform:none}
#t4z input,#t4z textarea{font:inherit;color:inherit;background:transparent;border:0;outline:0;width:100%}
#t4z .chip-on{position:absolute;inset:0;border-radius:20px;background:#f3f0e8;color:#1b1b1b;display:flex;align-items:center;justify-content:center;font-size:13px;opacity:0;transition:opacity .2s}
#t4z .sel .chip-on{opacity:1}
#t4z .hz{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}#t4z .hz::-webkit-scrollbar{display:none}
#t4z .tr{display:flex;align-items:center;gap:10px;margin:8px 0}#t4z .tr .lb{width:88px;font-size:13px;flex-shrink:0}#t4z .tr .tk{flex:1;height:30px;border:1px solid #bdb8ad;border-radius:3px;background:#e9e5dc;position:relative;overflow:hidden}
#t4z .dm{position:absolute;top:50%;width:9px;height:9px;margin:-4.5px;transform:rotate(45deg);border:1px solid #1b1b1b;background:#f3f2ee}#t4z .dm.r{background:#8a1f2a;border-color:#8a1f2a}
#t4z table{border-collapse:collapse;width:100%}#t4z td,#t4z th{border:1px solid #1b1b1b;padding:5px 6px;font-size:12px;text-align:left;font-weight:400}
#t4z .calg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:12px}#t4z .calg i{font-style:normal;padding:4px 0;border-radius:2px;cursor:pointer}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let Z=null,stack=[],APP=null;
function boot(a){if(!Z){Z=document.createElement('div');Z.id='t4z';document.body.appendChild(Z);requestAnimationFrame(()=>Z.classList.add('on'));setTimeout(()=>{if(Z)document.body.classList.add('t4open')},340)}pre(a);Z.innerHTML='';stack=[];APP=a;const v=mk('root');stack=[{v,id:a.tab||a.first}];draw(v,a.tab||a.first,1)}
function mk(c){const v=document.createElement('div');v.className='v '+(c||'');Z.appendChild(v);return v}
function close(){if(!Z)return;document.body.classList.remove('t4open');Z.classList.remove('on');const z=Z;Z=null;setTimeout(()=>z.remove(),320)}
const PRE={};function pre(a){const src=Object.values(a.S).map(x=>String(x.h)).join(' ');const ks=new Set();(src.match(/t4\/\w+\.jpg/g)||[]).forEach(k=>ks.add(k));(src.match(/(?:top|full)\('(\w+)'/g)||[]).forEach(m=>ks.add('t4/'+m.split("'")[1]+'.jpg'));let d=0;ks.forEach(k=>{if(PRE[k])return;const i=new Image();i.decoding='async';PRE[k]=i;setTimeout(()=>{i.src=k;i.decode&&i.decode().catch(()=>{})},d+=60)})}
function go(id){const pv=stack[stack.length-1].v;const v=mk('nt');stack.push({v,id});draw(v,id,0);requestAnimationFrame(()=>requestAnimationFrame(()=>{v.classList.add('in');pv.classList.add('back')}))}
function back(){if(stack.length<2)return close();const t=stack.pop();t.v.classList.remove('in');stack[stack.length-1].v.classList.remove('back');setTimeout(()=>t.v.remove(),330)}
function tab(id){APP.tab=id;const r=stack[0];r.id=id;while(stack.length>1){const t=stack.pop();t.v.remove()}r.v.classList.remove('back');draw(r.v,id,1);r.v.scrollTop=0}
function draw(v,id,root){const s=APP.S[id];v.innerHTML=s.h()+`<div class="nav">${root?`<span data-home>回桌面</span>`:`<span class="bk" data-back>‹</span>`}<span>${esc(APP.name)}</span></div>`+(root&&APP.tabs?tabsH(id):'');
 v.querySelectorAll('[data-home]').forEach(b=>b.onclick=close);v.querySelectorAll('[data-back]').forEach(b=>b.onclick=back);
 v.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();go(b.dataset.go)}));
 v.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
 v.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>tt(b.dataset.t)));
 v.querySelectorAll('.pg-one').forEach(g=>g.querySelectorAll('.pp').forEach(p=>p.addEventListener('click',()=>{g.querySelectorAll('.pp').forEach(x=>x.classList.remove('on'));p.classList.add('on')})));
 v.querySelectorAll('.pg-many .pp').forEach(p=>p.addEventListener('click',()=>p.classList.toggle('on')));
 v.querySelectorAll('.sw').forEach(w=>w.addEventListener('click',()=>{w.classList.toggle('on');if(w.dataset.k){const o=LS('t4sw',{});o[w.dataset.k]=w.classList.contains('on')?1:0;SV('t4sw',o)}}));
 if(s.b)s.b(v);if(window.T4F)window.T4F(v,id,root,APP)}
function re(){const t=stack[stack.length-1];const y=t.v.scrollTop;draw(t.v,t.id,stack.length===1);t.v.scrollTop=y}
function tabsH(id){const t=APP.tabs;return `<div class="tb ${APP.tbdk?'dk':''}">${t.map(([n,i,to])=>`<b class="${(APP.S[id].tab||id)===to?'on':''}" data-tab="${to}">${ic(i,22)}<span>${n}</span></b>`).join('')}</div>`}
function sheet(html,on){const m=document.createElement('div');m.className='msk';m.innerHTML=`<div class="sh">${html}</div>`;stack[stack.length-1].v.appendChild(m);requestAnimationFrame(()=>m.classList.add('on'));const cl=()=>{m.classList.remove('on');setTimeout(()=>m.remove(),300)};m.onclick=e=>{if(e.target===m)cl()};if(on)on(m.querySelector('.sh'),cl);return cl}
const swK=(k,d)=>{const o=LS('t4sw',{});return (o[k]??d)?'on':''};
const thr=(st,d)=>`<svg class="thr" style="${st}" viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="${d}"/></svg>`;
const fmtT=s=>p2(Math.floor(s/60))+':'+p2(Math.floor(s%60));
window.T4={app:()=>APP,pre,re,boot,go,back,tab,sheet,close,ov,top,ic,thr,esc,LS,SV,tt,CN,swK,fmtT,p2};
})();
