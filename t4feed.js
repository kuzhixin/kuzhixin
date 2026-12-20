/* v58 · 第四页 app 的活内容：下拉刷新 / 此刻动态 / 互动回应 / 你的足迹 */
(function(){
const {LS,SV,esc,tt,CN,p2}=window.T4;
const H=()=>Math.floor(Date.now()/36e5);
const hs=a=>[...a].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7)>>>0;const seed=a=>{const o=LS('t4seed',{});return (o[a]||0)+H()+hs(a)%9973};
const bump=a=>{const o=LS('t4seed',{});o[a]=(o[a]||0)+1+Math.floor(Math.random()*7);SV('t4seed',o)};
const rnd=s=>{let x=s*2654435761%4294967296;return()=>{x=(x*1664525+1013904223)%4294967296;return x/4294967296}};
const pick=(arr,n,s)=>{const r=rnd(s+7);const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)};
const P={
'枝上听':{t:'此刻在听',k:'人在听',i:[['《雨停之前》· 枯枝乐队','循环中'],['睡前电台 · 第 47 夜','直播'],['钢琴 · 窗外第七场雨','新上架'],['播客 · 我们为什么怀念旧物','更新'],['黑胶 · 1987 年的夏天','有人收藏'],['白噪音 · 老屋屋檐','热播'],['《白鸦》· 未发行 demo','独家'],['合唱 · 小镇放映厅散场','新歌'],['电台 · 写给没寄出的信','回放'],['专辑 · 十二月的长夜','今日推荐'],['单曲 · 晚安，雨眠','你可能喜欢'],['ASMR · 翻书和雨','新上架']]},
'雨帘':{t:'此刻上新',k:'次观看',i:[['一镜到底 · 雨里的放学路','新作品'],['vlog · 镇上最后一家书店','热门'],['短片 · 窗玻璃上的字','剪辑挑战'],['教程 · 用一盏台灯拍出电影感','干货'],['合拍 · 同一场雨的两个人','合拍中'],['延时 · 枯枝镇的黄昏','精选'],['慢镜头 · 落在伞上的第一滴','新作品'],['旧胶片 · 外婆的厨房','回忆'],['街拍 · 雨后的青石板','今日热门'],['话题 · #今天谁也没说话','话题'],['花絮 · 小剧场排练夜','幕后'],['剪辑模板 · 雨声转场','模板']]},
'枝瓣':{t:'小组新帖',k:'人回应',i:[['【雨天互助组】今天有人一起去旧书市吗','小组'],['豆列 · 适合下雨天看的 20 部片子','豆列'],['日记 · 我把那封信又读了一遍','日记'],['【失眠的人】凌晨三点你们在做什么','小组'],['影评 · 《情书》为什么永远不过时','影评'],['同城 · 周六放映厅《海上钢琴师》','活动'],['【旧物修复】一台坏了的收音机','小组'],['书评 · 《雪国》的那一页','书评'],['【养猫】它今天不理我','小组'],['日记 · 镇上下了今年第一场雪','日记'],['投票 · 你更喜欢雨天还是雪天','投票'],['【写信的人】交换一封慢信','小组']]},
'问枝':{t:'此刻有人在问',k:'个回答',i:[['怎样才能不再害怕一个人吃饭？','情感'],['旧手机里的照片怎么才能永久保存？','数码'],['下雨天为什么会让人想起从前？','心理'],['第一次写信，开头该写什么？','生活'],['毕业以后，朋友越来越少正常吗？','成长'],['有什么适合睡前听的播客？','推荐'],['怎么跟家里人说「我想慢一点」？','家庭'],['一个人住，晚上会怕吗？','生活'],['喜欢一个人，要不要说出口？','情感'],['冬天总是很丧，怎么办？','心理'],['有没有一本书改变过你？','读书'],['城市越大，越孤独吗？','社会']]},
'镇声':{t:'实时新闻',k:'阅读',i:[['寒潮来袭，多地气温骤降','社会'],['春运火车票开售，热门线路紧俏','社会'],['新能源车销量创新高','财经'],['国际股市波动，美联储会议受关注','国际'],['镇图书馆延长冬季开放时间','本地'],['冬至将至，镇上饺子馆排起长队','本地'],['AI 大模型新一轮发布','科技'],['南方多地迎来今冬首场雪','社会'],['旧城改造：老街青石板将保留','本地'],['跨年夜放映厅加映《情书》','本地'],['气象台：本周末仍有小雨','本地'],['数字人民币试点扩容','财经']]},
'转手':{t:'心愿求购',k:'人报价',i:[['求购 · 复古黑胶唱机','预算 ¥800'],['求购 · 一台能用的拍立得','预算 ¥300'],['求购 · 旧版《小王子》','预算 ¥60'],['求购 · 胶片相机 50mm 镜头','预算 ¥1,200'],['求购 · 老式台灯（铜色）','预算 ¥150'],['求购 · 二手钢琴凳','预算 ¥200'],['求购 · 毛线围巾（手织）','预算 ¥80'],['求购 · 绝版磁带','预算 ¥120'],['求购 · 木质书架','预算 ¥260'],['求购 · 一把长柄黑伞','预算 ¥90']]},
'弹幕回放':{t:'正在热放',k:'弹幕',i:[['一段关于夏天的影像','今日精选'],['那些值得反复观看的动画镜头','动画'],['重新认识我们生活的世界','纪录'],['本周游戏精彩时刻','游戏'],['十分钟理解一个科学问题','知识'],['示例动画 · 第 9 集','番剧'],['雨夜电台 · 直播回放','直播'],['旧影像修复 · 1998 年的春节','回忆'],['《情书》名场面合集','影视'],['城市夜景延时 4K','风景'],['考研人的凌晨四点','vlog'],['钢琴即兴 · 下雨天','音乐']]}
};
const RE=['我也是。','这条我收藏了。','下次一起。','你这么说，我就懂了。','嗯，我在听。','别熬太晚。','我刚好也在看这个。','这句话我想抄下来。','会好的。','你总能发现这些。'];
const now=()=>{const d=new Date();return p2(d.getHours())+':'+p2(d.getMinutes())};
const ago=(r)=>{const m=Math.floor(r()*58)+1;return m<60?m+' 分钟前':'1 小时前'};
const fmtN=n=>n>=1e4?(n/1e4).toFixed(1)+'万':String(n);
const st=document.createElement('style');st.textContent=`
#t4z .lv{text-align:left;line-height:1.4;margin:4px 0 12px;border-top:1px solid currentColor;border-bottom:1px solid currentColor;padding:6px 0 2px;color:inherit}
#t4z .lv .hd{display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:.75;margin-bottom:2px}
#t4z .lv .hd b{font-weight:600;font-size:13px;opacity:1;letter-spacing:.05em}#t4z .lv .hd span{cursor:pointer}
#t4z .lv .it{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px dashed rgba(127,127,127,.35);cursor:pointer;font-size:14px}
#t4z .lv .it:first-of-type{border-top:0}#t4z .lv .it em{font-style:normal;font-size:10px;border:1px solid currentColor;padding:0 4px;opacity:.7;flex-shrink:0}
#t4z .lv .it .x{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#t4z .lv .it s{text-decoration:none;font-size:11px;opacity:.55;flex-shrink:0}
#t4z .lv .it.me .x{color:#8a1f2a}#t4z .lv .it i.h{font-style:normal;color:#8a1f2a;font-size:12px;flex-shrink:0}
#t4z .ptr{position:absolute;left:0;right:0;top:0;height:0;display:flex;align-items:flex-end;justify-content:center;font-size:12px;color:#8a8a8a;overflow:hidden;z-index:5;pointer-events:none;transition:height .2s}
#t4z .lvo{line-height:1.4;position:absolute;background:#f6f5f1;display:flex;flex-direction:column;justify-content:space-around;font-size:13px;color:#1b1b1b;padding:0 4px}
#t4z .lvo div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}#t4z .lvo b{font-weight:400;color:#555;margin-right:10px;font-family:'Courier New',monospace}`;
document.head.appendChild(st);
/* 互动记录 */
const LV=()=>LS('t4lv',{}),SVL=o=>SV('t4lv',o);
const key=(a,x)=>a+'|'+x;
const mine=a=>(LS('t4foot',[]).filter(f=>f.a===a)).slice(0,2);
window.T4L=s=>{if(!window.T4.app)return;const a=window.T4.app();if(!a||s==='已回应'||!/^(已|发布|找到)/.test(s))return;const F=LS('t4foot',[]);F.unshift({a:a.name,x:s.slice(0,40),t:now(),ts:Date.now()});SV('t4foot',F.slice(0,60))};
function detail(a,x,k2){const o=LV();const r=o[key(a,x)]||{l:0,me:0,c:[]};
 const S=window.T4.sheet(`<div style="font-size:16px;margin-bottom:6px">${esc(x)}</div><div class="mut" style="font-size:12px;margin-bottom:10px">${esc(k2)}</div>
 <div id="lc" style="max-height:34vh;overflow:auto;font-size:14px;line-height:1.6">${r.c.map(c=>`<div style="padding:5px 0;border-bottom:1px dashed #ddd"><b style="font-weight:500">${esc(c.w)}</b>：${esc(c.x)}</div>`).join('')||'<div class="mut" style="font-size:13px">还没有人回应，说第一句吧。</div>'}</div>
 <div style="display:flex;gap:10px;align-items:center;margin-top:12px"><span id="lk" style="cursor:pointer;font-size:14px;color:${r.me?'#8a1f2a':'#555'}">${r.me?'♥':'♡'} ${r.l+(r.me?1:0)}</span><input id="li" placeholder="说点什么…" style="flex:1;border-bottom:1px solid #1b1b1b;font-size:15px;padding:5px 0"><span id="ls" style="cursor:pointer;font-size:14px">发送</span></div>`,(sh,cl)=>{
  sh.querySelector('#lk').onclick=()=>{const o=LV();const r=o[key(a,x)]||{l:0,me:0,c:[]};r.me^=1;o[key(a,x)]=r;SVL(o);sh.querySelector('#lk').textContent=(r.me?'♥ ':'♡ ')+(r.l+(r.me?1:0));sh.querySelector('#lk').style.color=r.me?'#8a1f2a':'#555'};
  const send=()=>{const v=sh.querySelector('#li').value.trim();if(!v)return;const o=LV();const r=o[key(a,x)]||{l:0,me:0,c:[]};r.c.push({w:'我',x:v,t:Date.now()});o[key(a,x)]=r;SVL(o);sh.querySelector('#li').value='';
   const F=LS('t4foot',[]);F.unshift({a,x:'回应了「'+x.slice(0,16)+'」',t:now(),ts:Date.now()});SV('t4foot',F.slice(0,60));
   cl();tt('已回应');setTimeout(()=>{const o=LV();const r=o[key(a,x)];if(!r)return;const y=RE[Math.floor(Math.random()*RE.length)];r.c.push({w:CN(),x:y,t:Date.now()});SVL(o);tt(CN()+' 回应了你：'+y);try{window.T4.re()}catch(_){}} ,4000+Math.random()*5000)};
  sh.querySelector('#ls').onclick=send;sh.querySelector('#li').onkeydown=e=>{if(e.key==='Enter')send()}})}
function card(a,root){const p=P[a];if(!p)return null;const s=seed(a),r=rnd(s);const it=pick(p.i,3,s);const o=LV();const F=mine(a);
 const d=document.createElement('div');d.className='lv';
 d.innerHTML=`<div class="hd"><b>${p.t}</b><span data-rf>更新于 ${now()} ↻</span></div>`+F.map(f=>`<div class="it me" data-me><em>我</em><span class="x">${esc(f.x)}</span><s>${esc(f.t)}</s></div>`).join('')+
  it.map(([x,k2])=>{const n=Math.floor(r()*9000)+30,rr=o[key(a,x)],c=rr?rr.c.length:0;return `<div class="it" data-x="${esc(x)}" data-k="${esc(k2+' · '+fmtN(n)+' '+p.k)}"><em>${esc(k2)}</em><span class="x">${esc(x)}</span>${rr&&rr.me?'<i class="h">♥</i>':''}<s>${c?c+' 条回应':ago(r)}</s></div>`}).join('');
 d.querySelector('[data-rf]').onclick=e=>{e.stopPropagation();refresh()};
 d.querySelectorAll('[data-x]').forEach(el=>el.onclick=e=>{e.stopPropagation();detail(a,el.dataset.x,el.dataset.k)});
 d.querySelectorAll('[data-me]').forEach(el=>el.onclick=e=>{e.stopPropagation();const L=LS('t4foot',[]).filter(f=>f.a===a);window.T4.sheet(`<div style="font-size:16px;margin-bottom:10px">你在${esc(a)}的足迹</div>${L.map(f=>`<div style="padding:6px 0;border-bottom:1px dashed #ddd;font-size:14px">${esc(f.x)} <span class="mut" style="font-size:11px">${esc(f.t)}</span></div>`).join('')}`)});
 return d}
function refresh(){const A=window.T4.app();if(!A)return;bump(A.name);try{window.T4.re()}catch(_){}tt('刷新了 · '+now())}
/* 全图 app 的活区域 */
function overlay(a,v,id){const fi=v.querySelector('.fi');if(!fi)return;const s=seed(a);
 if(a==='镇声'&&id==='1'){const it=pick(P['镇声'].i,4,s);const d=document.createElement('div');d.className='lvo';d.style.cssText+='left:13%;top:68.4%;width:74%;height:18.2%;font-size:13px';
  const t=new Date();d.innerHTML=it.map((x,i)=>{const m=new Date(t-((i*37+((s*13)%29))*60000));return `<div data-x="${esc(x[0])}" data-k="${esc(x[1])}"><b>${p2(m.getHours())}:${p2(m.getMinutes())}</b>${esc(x[0])}</div>`}).join('');fi.appendChild(d);
  d.querySelectorAll('[data-x]').forEach(el=>el.onclick=e=>{e.stopPropagation();detail(a,el.dataset.x,el.dataset.k)})}
 if(a==='转手'&&id==='5'){const it=pick(P['转手'].i,1,s)[0];const d=document.createElement('div');d.className='lvo';d.style.cssText+='left:13.6%;top:52.4%;width:47%;height:11.4%;font-size:19px;justify-content:center;gap:2px';
  d.innerHTML=`<div data-x="${esc(it[0])}" data-k="${esc(it[1])}" style="line-height:1.3">${esc(it[0])}<br>${esc(it[1])}</div><div style="font-size:12px;color:#555">${2+s%7} 人报价</div>`;fi.appendChild(d);d.querySelector('[data-x]').onclick=e=>{e.stopPropagation();detail(a,it[0],it[1])}}
 }
function ptr(v){if(v._ptr)return;v._ptr=1;let y0=null,dy=0;const ind=document.createElement('div');ind.className='ptr';v.appendChild(ind);
 v.addEventListener('touchstart',e=>{y0=v.scrollTop<=0?e.touches[0].clientY:null;dy=0},{passive:true});
 v.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){ind.style.height=Math.min(70,dy*.5)+'px';ind.textContent=dy>110?'松开刷新':'下拉刷新'}},{passive:true});
 v.addEventListener('touchend',()=>{if(y0!=null&&dy>110){ind.textContent='刷新中…';setTimeout(refresh,250)}else ind.style.height='0';y0=null})}
window.T4F=(v,id,root,A)=>{try{ptr(v);const a=A.name;
 if(root||A.S[id].live){const lo=v.querySelector('.lo');if(lo&&P[a]){const c=card(a,root);if(c)lo.insertBefore(c,lo.firstChild)}}
 overlay(a,v,id);
 const nv=v.querySelector('.nav span:last-child');if(nv&&!nv._rf){nv._rf=1;nv.style.cursor='pointer';nv.onclick=refresh}}catch(e){console.warn(e)}};
})();
