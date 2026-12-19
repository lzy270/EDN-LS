/* Moteur « arbre du Collège + cas cliniques » (format conf HGE 1), monté dans #big.
   window.BIG[nomDuGroupe] = {u, title, sub, src, N, RX, GRP, EXTRA, CASES} */
(function(){
const css=`
#big{margin:6px 0 22px}
.cx{--g:#17803d;--gs:#e8f7ee;--o:#b45309;--os:#fff1e3;--r:#b91c1c;--rs:#fdecec;--b:#1d4ed8;--bs:#eaf2fe;--v:#6d28d9;--vs:#f2ecfd;--p:#a3245f;--ps:#fdf0f6;--acc:#c2410c;--accs:#fdeee3;--ln:#8a9aab;border:1px solid var(--line);border-radius:18px;background:var(--surf);padding:16px}
@media (prefers-color-scheme:dark){.cx{--g:#5fd08f;--gs:#12301f;--o:#f2b45a;--os:#3a2a12;--r:#ff8a80;--rs:#3a1a18;--b:#7fb0ff;--bs:#15284a;--v:#c4a6ff;--vs:#2a1f45;--p:#f59ac4;--ps:#3a1a2a;--acc:#fb923c;--accs:#3a2112}}
.cx-hd{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.cx-hd h2{font-size:22px}.cx-hd p{margin:2px 0 0;color:var(--mut);font-size:14px}
.cx-tabs{margin-left:auto;display:flex;gap:6px}
.cx-tabs button{border:1.5px solid var(--line);background:var(--bg);border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;min-height:42px}
.cx-tabs button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.cx-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}.cx-bar .hint{color:var(--mut);font-size:13.5px;margin-left:auto}
.cx-btn{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;min-height:40px}
.cx-btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}
.cx-wrap{overflow-x:auto;padding:6px 2px 14px;background:var(--bg);border:1px solid var(--line);border-radius:14px}
.cx-tree{min-width:max-content;padding:10px 14px}
.cx-tree ul{padding-top:16px;position:relative;margin:0;display:flex;justify-content:center;padding-left:0}
.cx-tree li{list-style:none;position:relative;padding:16px 6px 0;text-align:center;display:flex;flex-direction:column;align-items:center}
.cx-tree li::before,.cx-tree li::after{content:"";position:absolute;top:0;right:50%;border-top:2px solid var(--ln);width:50%;height:16px}
.cx-tree li::after{right:auto;left:50%;border-left:2px solid var(--ln)}
.cx-tree li:only-child::after,.cx-tree li:only-child::before{display:none}.cx-tree li:only-child{padding-top:0}
.cx-tree li:first-child::before,.cx-tree li:last-child::after{border:0 none}
.cx-tree li:last-child::before{border-right:2px solid var(--ln);border-radius:0 8px 0 0}.cx-tree li:first-child::after{border-radius:8px 0 0 0}
.cx-tree ul ul::before{content:"";position:absolute;top:0;left:50%;border-left:2px solid var(--ln);width:0;height:16px}
.cx-tree>ul{padding-top:0}
.cx-e{display:inline-block;font-size:12px;font-weight:700;color:var(--mut);background:var(--surf);border:1px solid var(--line);border-radius:12px;padding:2px 9px;max-width:175px;line-height:1.3}
.cx-e.click{cursor:pointer;border-style:dashed}.cx-e.click:hover{border-color:var(--acc)}.cx-e .plus{color:var(--acc)}
.cx-arr{width:2px;height:10px;background:var(--ln);margin:0 auto}.cx-ah{width:0;height:0;border:6px solid transparent;border-top:8px solid var(--ln);border-bottom:0;margin:0 auto 2px}
.cx-nd{display:inline-block;max-width:215px;border-radius:11px;padding:8px 11px;border:2px solid #94a3b8;background:var(--surf);text-align:left;cursor:pointer;font-size:13.5px;line-height:1.35}
.cx-nd:hover{box-shadow:0 2px 10px rgba(0,0,0,.12)}
.cx-nd .t{display:block;font-weight:800;font-size:14px}.cx-nd .s{display:block;color:var(--mut);font-size:12px;margin-top:2px}.cx-nd .more{display:block;font-size:11.5px;color:var(--acc);font-weight:700;margin-top:4px}
.cx-nd.open{border-color:var(--acc);background:var(--accs)}
.cx-nd.g{background:var(--gs);border-color:var(--g)}.cx-nd.g .t{color:var(--g)}
.cx-nd.o{background:var(--os);border-color:var(--o)}.cx-nd.o .t{color:var(--o)}
.cx-nd.r{background:var(--rs);border-color:var(--r)}.cx-nd.r .t{color:var(--r)}
.cx-nd.v{background:var(--vs);border-color:var(--v)}.cx-nd.v .t{color:var(--v)}
.cx-nd.p{background:var(--ps);border-color:var(--p)}.cx-nd.p .t{color:var(--p)}
.cx-nd.bl{background:var(--bs);border-color:var(--b)}.cx-nd.bl .t{color:var(--b)}
.cx-nd.sel{outline:3px solid var(--acc);outline-offset:2px}
.cx-nd.mys{background:var(--accs);border:2px dashed var(--acc);cursor:default}
.cx-lg{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin:10px 2px 0}.cx-lg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
.cx-pan{margin:14px auto 0;max-width:900px}
.cx-card{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.cx-step{font:800 12px Figtree,sans-serif;letter-spacing:.06em;color:var(--acc);text-transform:uppercase}
.cx-q{font:700 19px Figtree,sans-serif;margin:6px 0 4px;line-height:1.3}
.cx-help{color:var(--mut);font-size:15px}.cx-help ul{margin:6px 0;padding-left:20px}
.cx-leaf{border-width:2px}
.cx-leaf.g{border-color:var(--g)}.cx-leaf.o{border-color:var(--o)}.cx-leaf.r{border-color:var(--r)}.cx-leaf.v{border-color:var(--v)}.cx-leaf.p{border-color:var(--p)}.cx-leaf.bl{border-color:var(--b)}
.cx-ttl{font:800 22px Figtree,sans-serif;margin:2px 0}
.cx-leaf.g .cx-ttl{color:var(--g)}.cx-leaf.o .cx-ttl{color:var(--o)}.cx-leaf.r .cx-ttl{color:var(--r)}.cx-leaf.v .cx-ttl{color:var(--v)}.cx-leaf.p .cx-ttl{color:var(--p)}.cx-leaf.bl .cx-ttl{color:var(--b)}
.cx-sub{color:var(--mut);font-size:14.5px;margin-bottom:8px}
.cx-sec{margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)}.cx-sec h3{margin:0 0 6px;font-size:16px}.cx-sec ul{margin:0;padding-left:20px}.cx-sec li{margin:3px 0}
.cx-tip{margin-top:12px;background:#0f3b2e;color:#e6fffa;border-radius:12px;padding:10px 14px;font-size:15px}
.cx-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.cx-vig{background:var(--bg);border:2px solid var(--acc);border-radius:16px;padding:14px 18px;margin-bottom:12px}
.cx-vig .hd2{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.cx-vig .num{font:800 12px Figtree,sans-serif;color:var(--acc);text-transform:uppercase}
.cx-vig .score{margin-left:auto;font-weight:700;font-size:13px;background:var(--accs);color:var(--acc);border-radius:14px;padding:3px 10px}
.cx-vig .txt{font-size:17px;margin-top:6px}
.cx-ans{cursor:pointer;border:2px dashed var(--acc)!important;background:var(--bg)!important;color:var(--ink)!important;font-size:13px!important;padding:6px 11px!important;max-width:195px}
.cx-ans.bad{border-color:var(--r)!important;background:var(--rs)!important;color:var(--r)!important;text-decoration:line-through;cursor:default}
.cx-ans.good{border-style:solid!important;border-color:var(--g)!important;background:var(--gs)!important;color:var(--g)!important}
.cx-fb{margin-top:10px;border-radius:12px;padding:10px 14px;font-size:15px}.cx-fb.ko{background:var(--rs);border:1px solid var(--r)}.cx-fb.ok{background:var(--gs);border:1px solid var(--g)}
.cx-qcm{display:grid;gap:8px;margin-top:10px}
.cx-qcm button{text-align:left;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:10px 13px;font-size:15px;cursor:pointer}
.cx-qcm button.good{border-color:var(--g);background:var(--gs);font-weight:700}.cx-qcm button.bad{border-color:var(--r);background:var(--rs)}
.cx-sep{font:800 20px Figtree,sans-serif;margin:22px 0 4px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const q=s=>document.querySelector(s);
let B,N,mode="ex",open,all,sel,C,PAR;
const kids=id=>{const n=N[id];if(!n)return[];if(n.o)return n.o.map(o=>({lab:o[0],sub:o[1],to:o[2]}));if(n.next)return[{lab:"puis",to:n.next}];return[]};
const ccls=c=>c==="b"?"bl":c;
function parentMap(){const P={};const w=id=>kids(id).forEach(k=>{if(!(k.to in P)){P[k.to]=id;w(k.to)}});w("root");return P}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function leafCard(id,back){const n=N[id];return `<div class="cx-card cx-leaf ${ccls(n.c)}"><div class="cx-step">Conduite à tenir</div><div class="cx-ttl">${n.t}</div><div class="cx-sub">${n.s}</div>`+n.x.map(s=>`<div class="cx-sec"><h3>${s.h}</h3><ul>${s.i.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")+(n.tip?`<div class="cx-tip">🧠 ${n.tip}</div>`:"")+(back?`<div class="cx-act"><button class="cx-btn" id="cxUp">↑ Revenir à l'arbre</button></div>`:"")+`</div>`}
/* ---------- Explorer ---------- */
function box(id){const n=N[id],isQ=!!n.q,hasK=kids(id).length>0,op=all||open.has(id);
 let cls="cx-nd "+(isQ?"":ccls(n.c))+(isQ&&op&&hasK?" open":"")+(sel===id?" sel":"");
 let inner=isQ?`<span class="t">${n.q}</span>${n.help?`<span class="more">ℹ️ critères</span>`:""}${!op?`<span class="s">▸ cliquer pour répondre</span>`:""}`:`<span class="t">${n.t}</span><span class="s">${n.s}</span><span class="more">voir la conduite à tenir</span>`;
 return `<div class="${cls}" data-id="${id}" tabindex="0">${inner}</div>`}
function sub(id){const op=all||open.has(id),ks=kids(id);if(!ks.length||!op)return"";
 const anyOpen=!all&&ks.some(k=>open.has(k.to)&&kids(k.to).length);
 return "<ul>"+ks.map(k=>{const lab=`${k.lab}${k.sub?`<br><span style="font-weight:400">${k.sub}</span>`:""}`;
  if(anyOpen&&!open.has(k.to))return `<li><span class="cx-e click" data-id="${k.to}" tabindex="0">${lab}<br><span class="plus">＋ ouvrir</span></span></li>`;
  return `<li><span class="cx-e">${lab}</span><div class="cx-arr"></div><div class="cx-ah"></div>${box(k.to)}${sub(k.to)}</li>`}).join("")+"</ul>"}
function center(){const el=document.querySelector(`#big .cx-nd.sel, #big .cx-ans:not(.bad):not(.good), #big .cx-nd.mys`),w=q("#big .cx-wrap");if(el&&w){const r=el.getBoundingClientRect(),R=w.getBoundingClientRect();w.scrollLeft+=r.left+r.width/2-(R.left+R.width/2)}}
function draw(){q("#cxTree").innerHTML=`<ul><li>${box("root")}${sub("root")}</li></ul>`;
 document.querySelectorAll("#cxTree .cx-nd,#cxTree .cx-e.click").forEach(el=>{el.onclick=()=>clickNode(el.dataset.id);el.onkeydown=e=>{if(e.key==="Enter")clickNode(el.dataset.id)}});
 q("#cxAll").textContent=all?"Replier":"Tout déplier";requestAnimationFrame(center)}
function closeSub(id){kids(id).forEach(k=>{open.delete(k.to);closeSub(k.to)})}
function clickNode(id){const n=N[id];sel=id;
 if(!all){const p=PAR[id];if(p!==undefined)kids(p).forEach(k=>{if(k.to!==id){open.delete(k.to);closeSub(k.to)}});
  if(kids(id).length){if(open.has(id)&&n.q){open.delete(id);closeSub(id)}else open.add(id)}}
 draw();showPanel(id);if(!n.q)q("#cxPan").scrollIntoView({behavior:"smooth",block:"start"})}
function showPanel(id){const n=N[id];let h="";
 if(n.q)h=n.help?`<div class="cx-card"><div class="cx-step">Pour répondre</div><div class="cx-q">${n.q}</div><div class="cx-help">${n.help}</div></div>`:"";
 else h=leafCard(id,true);
 q("#cxPan").innerHTML=h;const u=q("#cxUp");if(u)u.onclick=()=>q("#big .cx-wrap").scrollIntoView({behavior:"smooth"})}
/* ---------- Cas cliniques ---------- */
function choices(leaf){const RX=B.RX,g=(B.GRP||[]).find(x=>x.includes(leaf))||[];let pool=shuffle(g.filter(x=>x!==leaf)).map(x=>RX[x]);
 if(pool.length<3)pool=pool.concat(shuffle(Object.keys(RX).filter(x=>x!==leaf&&!g.includes(x))).map(x=>RX[x]).slice(0,3-pool.length));
 if(pool.length<3)pool=pool.concat(B.EXTRA||[]);return shuffle([RX[leaf]].concat(pool.slice(0,3)))}
function newRun(){C={order:shuffle(B.CASES.map((_,i)=>i)),k:0,good:0,tot:0};startCase()}
function startCase(){C.c=B.CASES[C.order[C.k]];C.step=1;C.bad=new Set();C.fb="";C.leafDone=false;C.qcm=null;drawCase()}
function caseBox(id,i){const n=N[id];if(n.q)return `<div class="cx-nd open"><span class="t">${n.q}</span></div>`;
 if(i===C.step-1&&!C.leafDone)return `<div class="cx-nd mys"><span class="t">❓ Ta conduite à tenir ?</span><span class="s">réponds en dessous</span></div>`;
 return `<div class="cx-nd ${ccls(n.c)}"><span class="t">${n.t}</span><span class="s">${n.s}</span></div>`}
function level(i){const p=C.c.p,id=p[i],n=N[id];if(i>=C.step)return"";
 if(!n.q){if(n.next&&i+1<C.step)return `<ul><li><span class="cx-e">puis</span><div class="cx-arr"></div><div class="cx-ah"></div>${caseBox(p[i+1],i+1)}${level(i+1)}</li></ul>`;return""}
 const ks=kids(id);
 if(i+1===C.step)return "<ul>"+ks.map(k=>`<li><span class="cx-e cx-ans${C.bad.has(k.to)?" bad":""}" data-to="${k.to}">${k.lab}${k.sub?`<br><span style="font-weight:400">${k.sub}</span>`:""}</span></li>`).join("")+"</ul>";
 return "<ul>"+ks.map(k=>k.to===p[i+1]?`<li><span class="cx-e cx-ans good">${k.lab}</span><div class="cx-arr"></div><div class="cx-ah"></div>${caseBox(k.to,i+1)}${level(i+1)}</li>`:`<li><span class="cx-e" style="opacity:.35">${k.lab}</span></li>`).join("")+"</ul>"}
function drawCase(){q("#cxTop").innerHTML=`<div class="cx-vig"><div class="hd2"><span class="num">Cas ${C.k+1} / ${C.order.length}</span><span class="score">Score : ${C.good} / ${C.tot}</span></div><div class="txt">${C.c.v}</div></div>`;
 q("#cxTree").innerHTML=`<ul><li>${caseBox("root",0)}${level(0)}</li></ul>`;
 document.querySelectorAll("#cxTree .cx-ans[data-to]").forEach(el=>el.onclick=()=>pick(el));casePanel();requestAnimationFrame(center)}
function pick(el){const to=el.dataset.to,p=C.c.p;if(C.bad.has(to))return;
 if(to===p[C.step]){if(!C.bad.size)C.good++;C.tot++;C.fb=`<div class="cx-fb ok">✅ Bien vu${C.bad.size?" (après correction)":""}.</div>`;C.bad=new Set();C.step++;C.leafDone=false;C.qcm=null;drawCase()}
 else{C.bad.add(to);const n=N[p[C.step-1]];C.fb=`<div class="cx-fb ko">❌ Pas cette branche. Relis le cas${n.help?" et les critères :<div class='cx-help'>"+n.help+"</div>":"."}</div>`;drawCase()}}
function casePanel(){const p=C.c.p,id=p[C.step-1],n=N[id];let h=C.fb||"";
 if(!n.q){if(!C.leafDone){if(!C.qcm)C.qcm=choices(id);h+=`<div class="cx-card"><div class="cx-step">Avant de voir la réponse</div><div class="cx-q">Que fais-tu ?</div><div class="cx-qcm">${C.qcm.map((t,i)=>`<button data-i="${i}">${t}</button>`).join("")}</div></div>`}
  else{h+=leafCard(id,false);const last=C.step===p.length;h+=`<div class="cx-act" style="justify-content:center">${last?`<button class="cx-btn pri" id="cxNext">${C.k+1<C.order.length?"Cas suivant →":"Voir mon score"}</button>`:`<button class="cx-btn pri" id="cxGo">Continuer →</button>`}</div>`}}
 q("#cxPan").innerHTML=h;
 document.querySelectorAll("#cxPan .cx-qcm button").forEach(b=>b.onclick=()=>{const ok=C.qcm[+b.dataset.i]===B.RX[id];C.tot++;if(ok)C.good++;
  document.querySelectorAll("#cxPan .cx-qcm button").forEach(x=>{x.disabled=true;if(C.qcm[+x.dataset.i]===B.RX[id])x.classList.add("good")});if(!ok)b.classList.add("bad");
  setTimeout(()=>{C.leafDone=true;C.fb=ok?`<div class="cx-fb ok">✅ C'est ça.</div>`:`<div class="cx-fb ko">❌ Non : la bonne réponse est en vert, détaillée ci-dessous.</div>`;drawCase()},900)});
 const g=q("#cxGo");if(g)g.onclick=()=>{C.step++;C.leafDone=false;C.qcm=null;C.fb="";drawCase()};
 const nc=q("#cxNext");if(nc)nc.onclick=()=>{C.k++;if(C.k<C.order.length)startCase();else endRun();q("#big").scrollIntoView({behavior:"smooth"})}}
function endRun(){const pc=Math.round(100*C.good/Math.max(1,C.tot));q("#cxTop").innerHTML=`<div class="cx-vig"><div class="num">Terminé</div><div class="txt" style="font-size:22px;font-weight:800">${C.good} / ${C.tot} bonnes réponses du premier coup (${pc} %)</div><div class="cx-act"><button class="cx-btn pri" id="cxAgain">Nouvelle série</button><button class="cx-btn" id="cxToEx">Revenir à l'arbre</button></div></div>`;
 q("#cxTree").innerHTML="";q("#cxPan").innerHTML="";q("#cxAgain").onclick=newRun;q("#cxToEx").onclick=()=>setMode("ex")}
function setMode(m){mode=m;q("#cxEx").classList.toggle("on",m==="ex");q("#cxCa").classList.toggle("on",m==="ca");q("#cxBar").style.display=m==="ex"?"":"none";q("#cxLg").style.display=m==="ex"?"":"none";
 if(m==="ex"){q("#cxTop").innerHTML="";q("#cxPan").innerHTML="";draw()}else newRun()}
window.renderBig=function(g){const el=q("#big");B=(window.BIG||{})[g];if(!B){el.innerHTML="";el.hidden=true;return}el.hidden=false;N=B.N;PAR=parentMap();open=new Set(["root"]);all=false;sel=null;
 el.innerHTML=`<div class="cx"><div class="cx-hd"><div><h2>🌳 ${B.title}</h2><p>${B.sub}</p></div><div class="cx-tabs"><button id="cxEx" class="on">🌳 Explorer l'arbre</button><button id="cxCa">🩺 Cas cliniques (${B.CASES.length})</button></div></div>
 <div id="cxTop"></div><div class="cx-bar" id="cxBar"><button class="cx-btn pri" id="cxRe">↺ Repartir du début</button><button class="cx-btn" id="cxAll">Tout déplier</button><span class="hint">Case grise = question · case colorée = conduite à tenir</span></div>
 <div class="cx-wrap"><div class="cx-tree" id="cxTree"></div></div>
 <div class="cx-lg" id="cxLg"><span><i style="background:#17803d"></i>bénin / simple</span><span><i style="background:#b45309"></i>à prendre en charge</span><span><i style="background:#b91c1c"></i>grave / urgence</span><span><i style="background:#6d28d9"></i>autre cause</span><span><i style="background:#1d4ed8"></i>diagnostic / bilan</span><span><i style="background:#a3245f"></i>terrain particulier</span></div>
 <div class="cx-pan" id="cxPan"></div><p class="note" style="margin:10px 2px 0">${B.src}</p></div>`;
 q("#cxEx").onclick=()=>setMode("ex");q("#cxCa").onclick=()=>setMode("ca");
 q("#cxRe").onclick=()=>{open=new Set(["root"]);all=false;sel=null;q("#cxPan").innerHTML="";draw()};
 q("#cxAll").onclick=()=>{all=!all;if(!all)open=new Set(["root"]);draw()};setMode("ex")};
})();
