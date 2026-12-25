/* Défilé du corps humain : visionneuse multiplanaire avec voile des organes */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const REG={
 tete_ct:{n:"Tête et cou",m:"Scanner",d:"Scanner cérébral et cervical sans injection : voûte, base du crâne, encéphale, rachis cervical.",w:["cerveau","os","mous"]},
 tete_irm:{n:"Tête",m:"IRM T1 et T2",d:"IRM cérébrale d'un volontaire sain. Le détail des structures cérébrales est dans ton atlas neuro.",w:["t1","t2"]},
 tap:{n:"Cou, thorax, abdomen",m:"Scanner injecté (temps portal)",d:"Du cou à l'abdomen : thyroïde, gros vaisseaux, cœur, poumons, foie, rate, reins, tube digestif.",w:["mous","poumon","os"]},
 thorax:{n:"Thorax",m:"Scanner sans injection",d:"Thorax en coupes fines : la fenêtre parenchymateuse montre les lobes, les scissures, les bronches et les vaisseaux pulmonaires.",w:["poumon","mous","os"]},
 abdo:{n:"Abdomen et pelvis",m:"Angioscanner (temps artériel)",d:"Abdomen et pelvis au temps artériel : aorte et branches très blanches, cortex rénal rehaussé, foie encore peu rehaussé.",w:["mous","os","poumon"]},
 pelvis_irm:{n:"Pelvis (homme)",m:"IRM T2 de la prostate",d:"IRM pelvienne en T2 centrée sur la prostate : zone périphérique en hypersignal, zone de transition, vessie, rectum.",w:["t2p"]}};
const WIN={mous:["Tissus mous",40,400],poumon:["Parenchyme pulmonaire",-600,1500],os:["Os",500,2000],cerveau:["Cerveau",40,90],t1:["T1"],t2:["T2"],t2p:["T2"]};
const ORDER=["tete_ct","tete_irm","tap","thorax","abdo","pelvis_irm"];
let VOLS=null;const S={v:"tap",win:"mous",mode:"anat",op:.45,names:true,cross:true,p:[0,0,0],sel:null,data:null,cine:null,focus:"ax",drag:"aim",speed:90,solo:null,tab:"etage"};
const cache={};
async function loadImg(src){try{const r=await fetch(src);if(!r.ok)throw new Error("HTTP "+r.status);const b=await r.blob();return await createImageBitmap(b)}
 catch(e){return await new Promise((ok,ko)=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>ok(i);i.onerror=()=>ko(new Error(src));i.src=src})}}
function unpack(img,X,Y,Z,cols){const c=document.createElement("canvas");c.width=img.width;c.height=img.height;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0);
 const px=x.getImageData(0,0,c.width,c.height).data,W=c.width,o=new Uint8Array(X*Y*Z);
 for(let z=0;z<Z;z++){const r=Math.floor(z/cols),cc=z%cols;for(let y=0;y<Y;y++){let s=((r*Y+y)*W+cc*X)*4,d=X*(y+Y*z);for(let xx=0;xx<X;xx++,s+=4)o[d+xx]=px[s]}}return o}
async function getVol(id){if(cache[id])return cache[id];const m=VOLS[id],[X,Y,Z]=m.dim;const f=[id+".jpg"];if(m.b)f.push(id+"_b.jpg");if(m.cls)f.push(id+"_lab.png");
 const ims=await Promise.all(f.map(x=>loadImg("data/"+x)));const o={g:unpack(ims[0],X,Y,Z,m.cols)};let k=1;if(m.b)o.b=unpack(ims[k++],X,Y,Z,m.cols);if(m.cls){o.l=unpack(ims[k],X,Y,Z,m.cols);o.ext=extents(o.l,X,Y,Z,m)}cache[id]=o;return o}
/* étendue de chaque organe sur l'axe tête-pieds + vertèbre dominante à chaque étage */
function extents(l,X,Y,Z,m){const zr={},vz=new Array(Z).fill(0),vert={};Object.entries(m.cls).forEach(([i,k])=>{if(k.startsWith("vertebrae_"))vert[i]=k.slice(10)});
 const XY=X*Y;for(let z=0;z<Z;z++){const c={};for(let j=z*XY,e=j+XY;j<e;j++){const v=l[j];if(v){c[v]=(c[v]||0)+1}}
  let best=0,bv=0;for(const v in c){const e=zr[v]||(zr[v]=[z,z,0]);if(z<e[0])e[0]=z;if(z>e[1])e[1]=z;e[2]+=c[v];if(vert[v]&&c[v]>best){best=c[v];bv=v}}vz[z]=bv?vert[bv]:""}
 return{zr,vz,cnt:z=>{const c={};for(let j=z*XY,e=j+XY;j<e;j++){const v=l[j];if(v)c[v]=(c[v]||0)+1}return c}}}
/* décodage HU du scanner (compression non linéaire à l'export) */
const HU=new Float32Array(256);for(let v=0;v<256;v++)HU[v]=v<=60?v/60*800-1000:v<230?(v-60)/170*500-200:300+(v-230)/25*1200;
function lut(){const L=new Uint8Array(256),w=WIN[S.win];for(let v=0;v<256;v++){if(w.length<3){L[v]=v;continue}const lo=w[1]-w[2]/2;L[v]=Math.max(0,Math.min(255,(HU[v]-lo)/w[2]*255))}return L}
const info=k=>{const o=window.orgKey(k);return o};
let PALA=[],PALS=[];
function buildPal(){const m=VOLS[S.v];PALA=[];PALS=[];if(!m.cls)return;for(const [i,k] of Object.entries(m.cls)){const o=info(k);if(!o)continue;PALA[i]=hex(o[2]);PALS[i]=hex(SYS[o[1]][1])}}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const dims=()=>VOLS[S.v].dim;
const PL={ax:{n:"Axiale",a:2},co:{n:"Coronale",a:1},sa:{n:"Sagittale",a:0}};
function sz(pl){const [X,Y,Z]=dims();return pl==="ax"?[X,Y]:pl==="co"?[X,Z]:[Y,Z]}
function toVox(pl,c,r){const [X,Y,Z]=dims(),[w,h]=sz(pl),p=S.p.slice();c=Math.max(0,Math.min(w-1,c));r=Math.max(0,Math.min(h-1,r));
 if(pl==="ax"){p[0]=X-1-c;p[1]=Y-1-r}else if(pl==="co"){p[0]=X-1-c;p[2]=Z-1-r}else{p[1]=Y-1-c;p[2]=Z-1-r}return p}
function toImg(pl,p){const [X,Y,Z]=dims();return pl==="ax"?[X-1-p[0],Y-1-p[1]]:pl==="co"?[X-1-p[0],Z-1-p[2]]:[Y-1-p[1],Z-1-p[2]]}
const labAt=p=>{const d=S.data;if(!d||!d.l)return 0;const [X,Y,Z]=dims();if(p[0]<0||p[1]<0||p[2]<0||p[0]>=X||p[1]>=Y||p[2]>=Z)return 0;return d.l[p[0]+X*(p[1]+Y*p[2])]};
const off={};
function render(pl){const cv=$("#bv-"+pl);if(!cv||!S.data)return;const [w,h]=sz(pl),[X,Y,Z]=dims(),d=S.data,G=(S.win==="t2"&&d.b)?d.b:d.g,L=lut();
 const o=off[pl]||(off[pl]=document.createElement("canvas"));o.width=w;o.height=h;const ox=o.getContext("2d"),im=ox.createImageData(w,h),a=im.data;
 const lab=S.mode!=="none"&&d.l,pal=S.mode==="sys"?PALS:PALA,op=S.op,hl=S.sel,cnt={},mid=X/2,cls=VOLS[S.v].cls||{};
 for(let r=0;r<h;r++)for(let c=0;c<w;c++){let x,y,z;if(pl==="ax"){x=X-1-c;y=Y-1-r;z=S.p[2]}else if(pl==="co"){x=X-1-c;y=S.p[1];z=Z-1-r}else{x=S.p[0];y=Y-1-c;z=Z-1-r}
  const i=x+X*(y+Y*z),g=L[G[i]],k=(r*w+c)*4;let R=g,Gc=g,B=g;
  if(d.l){const l=d.l[i];if(l){if(S.names){const e=cnt[l]||(cnt[l]=[0,0,0]);e[0]++;e[1]+=c;e[2]+=r}
   if(lab){const col=pal[l];if(col){let q=op;if(hl){q=l===hl?Math.min(.85,op+.35):op*.45}R=g*(1-q)+col[0]*q;Gc=g*(1-q)+col[1]*q;B=g*(1-q)+col[2]*q}}
   else if(hl&&l===hl){R=g*.35+255*.65;Gc=g*.35+214*.65;B=g*.35+102*.65}}}
  a[k]=R;a[k+1]=Gc;a[k+2]=B;a[k+3]=255}
 ox.putImageData(im,0,0);
 const W=cv.clientWidth,H=Math.round(W*h/w),dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";
 const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(o,0,0,W,H);
 const sc=W/w,[ic,ir]=toImg(pl,S.p);
 if(S.cross&&!S.cine){x.strokeStyle="rgba(255,209,102,.5)";x.lineWidth=1;x.setLineDash([4,4]);x.beginPath();x.moveTo((ic+.5)*sc,0);x.lineTo((ic+.5)*sc,H);x.moveTo(0,(ir+.5)*sc);x.lineTo(W,(ir+.5)*sc);x.stroke();x.setLineDash([])}
 if(S.names&&d.l){const fs=W<330?10:12;x.font=`700 ${fs}px "Source Sans 3",sans-serif`;x.textAlign="center";x.textBaseline="middle";const boxes=[],min=w*h*.004;
  Object.entries(cnt).filter(([k,e])=>e[0]>min&&cls[k]).sort((a,b)=>b[1][0]-a[1][0]).forEach(([k,e])=>{const o=info(cls[k]);if(!o)return;const t=short(o[0]);
   const cx=e[1]/e[0]*sc+sc/2,cy=e[2]/e[0]*sc+sc/2,tw=x.measureText(t).width+6,bh=fs+4,b=[cx-tw/2,cy-bh/2,cx+tw/2,cy+bh/2];
   if(b[0]<0||b[2]>W||b[1]<0||b[3]>H||boxes.some(q=>!(b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3])))return;boxes.push(b);
   x.lineWidth=3;x.strokeStyle="rgba(0,0,0,.85)";x.strokeText(t,cx,cy);x.fillStyle=+k===S.sel?"#ffd166":"#fff";x.fillText(t,cx,cy)})}
 x.font='700 11px "Source Sans 3",sans-serif';x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#ffd166";
 if(pl!=="sa"){x.fillText("D",5,H/2);x.textAlign="right";x.fillText("G",W-5,H/2)}else{x.fillText("Avant",5,14);x.textAlign="right";x.fillText("Arrière",W-5,14)}
 x.textAlign="left";x.fillStyle="#9aa8b5";const a2=PL[pl].a;const lv=pl==="ax"&&d.ext&&d.ext.vz[S.p[2]];x.fillText(`${PL[pl].n} · ${S.p[a2]+1}/${dims()[a2]}${lv?" · niveau "+lv:""}`,6,H-7);
 if(S.focus===pl&&!S.solo){x.strokeStyle="rgba(255,209,102,.7)";x.lineWidth=2;x.strokeRect(1,1,W-2,H-2)}
 const sr=$("#bs-"+pl);if(sr){sr.max=dims()[a2]-1;sr.value=S.p[a2]}}
function short(n){return n.replace("Tronc veineux brachio-céphalique","TVBC").replace("Tronc artériel brachio-céphalique","TABC").replace("Muscles érecteurs du rachis","Érecteurs").replace("Veine porte et veine splénique","V. porte / splénique").replace("Carotide commune","Carotide").replace("Artère ","A. ").replace("Veine ","V. ").replace(" (gauche)"," G").replace(" (droit)"," D").replace(/ gauche$/," G").replace(/ droite?$/," D").replace("Lobe supérieur","LS").replace("Lobe inférieur","LI").replace("Vertèbre ","").replace(/ \((cervicale|thoracique|lombaire|sacrée)\)/,"")}
function renderAll(){["ax","co","sa"].forEach(render);etage();save()}
function save(){try{localStorage.setItem("coupes.v1",JSON.stringify({v:S.v,p:S.p,drag:S.drag,speed:S.speed}))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem("coupes.v1")||"null")}catch(e){return null}}
/* panneau « À cet étage » : ce que traverse la coupe axiale + frise tête-pieds par système */
let lastZ=-1,lastV="";
function etage(){const el=$("#betage");if(!el||S.tab!=="etage")return;const d=S.data,m=VOLS[S.v];
 const fr=$("#bfrise");if(!d||!d.ext){fr.style.display="none";$("#bet-h").textContent=d?`Coupe ${S.p[2]+1}/${dims()[2]}`:"";$("#bet-l").innerHTML='<p class="emp">Pas de segmentation des organes sur cet examen : utilise les fenêtres et le défilé pour repérer les structures.</p>';lastV=S.v;return}fr.style.display="";
 drawFrise();const z=S.p[2];if(z===lastZ&&lastV===S.v&&!S.selChanged)return;lastZ=z;lastV=S.v;S.selChanged=false;
 const c=d.ext.cnt(z),lv=d.ext.vz[z],by={};Object.entries(c).filter(([i,n])=>n>15&&m.cls[i]).forEach(([i,n])=>{const o=info(m.cls[i]);if(!o||o[1]==="os"&&/^(Vertèbre|\d+e côte)/.test(o[0]))return;(by[o[1]]=by[o[1]]||[]).push([i,o[0],n])});
 const ribs=Object.keys(c).filter(i=>m.cls[i]&&m.cls[i].startsWith("rib_")).length;
 $("#bet-h").innerHTML=`Coupe ${z+1}/${dims()[2]}${lv?` · <b>niveau ${lv}</b>`:""}${ribs?` · ${ribs} arcs costaux`:""}`;
 $("#bet-l").innerHTML=Object.keys(SYS).filter(s=>by[s]).map(s=>`<div class="sysrow"><span class="sysn"><i style="background:${SYS[s][1]}"></i>${SYS[s][0]}</span>${by[s].sort((a,b)=>b[2]-a[2]).map(([i,n])=>`<button class="chip sm${+i===S.sel?" on":""}" data-l="${i}">${esc(n)}</button>`).join("")}</div>`).join("")||'<p class="emp">Rien de segmenté à cet étage.</p>';
 $$("#bet-l [data-l]").forEach(b=>b.onclick=()=>{const i=+b.dataset.l;S.sel=i;const r=m.rep[i];S.p[0]=r[0];S.p[1]=r[1];S.selChanged=true;renderAll();fiche(i)})}
function drawFrise(){const cv=$("#bfrise");if(!cv||!S.data||!S.data.ext)return;const m=VOLS[S.v],Z=dims()[2],zr=S.data.ext.zr,sys=Object.keys(SYS).filter(s=>s!=="mus");
 const W=cv.clientWidth,H=cv.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
 x.fillStyle="#05080b";x.fillRect(0,0,W,H);const cw=W/sys.length,yz=z=>(Z-1-z)/(Z-1)*(H-8)+4;
 sys.forEach((s,j)=>{x.fillStyle="rgba(255,255,255,.04)";if(j%2)x.fillRect(j*cw,0,cw,H)});
 Object.entries(zr).forEach(([i,e])=>{const k=m.cls[i],o=k&&info(k);if(!o)return;const j=sys.indexOf(o[1]);if(j<0)return;const sel=+i===S.sel;
  x.fillStyle=sel?"#ffd166":o[2];x.globalAlpha=sel?1:.55;const y1=yz(e[1]),y2=yz(e[0]);x.fillRect(j*cw+(sel?1:cw*.22),y1,sel?cw-2:cw*.56,Math.max(2,y2-y1))});
 x.globalAlpha=1;const y=yz(S.p[2]);x.strokeStyle="#ffd166";x.lineWidth=2;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();
 x.font='700 9px "Source Sans 3",sans-serif';x.textAlign="center";x.fillStyle="#9aa8b5";sys.forEach((s,j)=>{x.fillStyle=SYS[s][1];x.fillRect(j*cw+cw/2-3,H-7,6,4)})}
function fiche(l){const f=$("#bfiche"),m=VOLS[S.v],k=m.cls&&m.cls[l],o=k&&info(k),r=REG[S.v];
 if(!o){f.innerHTML=`<div class="k">${esc(r.m)}</div><h4>${esc(r.n)}</h4><p style="margin:0 0 10px">${r.d}</p><div class="clin"><b>Mode d'emploi</b>Clique sur un organe dans une coupe, ou choisis-le dans « À cet étage » / « Tous les organes ». <br>Molette, curseur ou flèches <kbd>↑</kbd> <kbd>↓</kbd> pour changer d'étage, <kbd>PgUp/PgDn</kbd> pour sauter de 10 coupes, <kbd>Espace</kbd> pour le défilé, <kbd>F</kbd> pour agrandir la coupe active, <kbd>N</kbd> pour les noms. <br>Sur iPad : touche « Glisser : défiler » puis fais glisser le doigt verticalement sur une coupe.</div>`;return}
 const sy=SYS[o[1]],other=ORDER.filter(v=>v!==S.v&&VOLS[v].cls&&Object.values(VOLS[v].cls).includes(k)).map(v=>`<button class="mini" data-goto="${v}|${k}">${esc(REG[v].n)} · ${esc(REG[v].m)}</button>`).join("");
 f.innerHTML=`<div class="k" style="color:${o[1]==="os"?"var(--mut)":sy[1]}">${esc(sy[0])}</div><h4>${esc(o[0])}</h4><dl><div><dt>Anatomie</dt><dd>${o[3]}</dd></div></dl>
 <div class="clin"><b>Maladies à connaître</b><ul class="mal">${o[4].map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ul></div>
 <div class="mn"><b>Examen de référence</b> · ${o[5]}</div>${other?`<div class="ref" style="margin-top:10px">Aussi visible sur :<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px">${other}</div></div>`:""}`;
 f.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>{const [v,kk]=b.dataset.goto.split("|");jump(v,kk)})}
async function jump(v,key){if(v!==S.v)await setVol(v);const m=VOLS[S.v];const id=Object.keys(m.cls||{}).find(i=>m.cls[i]===key);if(!id)return;S.p=m.rep[id].slice();S.sel=+id;renderAll();fiche(+id);
 if(innerWidth<900)$("#bviewer").scrollIntoView({behavior:"smooth",block:"start"})}
function organList(){const m=VOLS[S.v],el=$("#borg");if(!m.cls){el.innerHTML="";return}const by={};
 Object.entries(m.cls).forEach(([i,k])=>{const o=info(k);if(!o)return;if(/^(Vertèbre|\d+e côte)/.test(o[0])&&o[1]==="os"){const g=o[0].startsWith("Vertèbre")?"Vertèbres":"Côtes";(by.os=by.os||{})[g]=(by.os[g]||[]).concat([[i,o[0].replace(/ \(.*\)/,"").replace("Vertèbre ","")]]);return}
  (by[o[1]]=by[o[1]]||{})[o[0]]=[[i,o[0]]]});
 el.innerHTML=Object.keys(SYS).filter(s=>by[s]).map(s=>`<div class="sysrow"><span class="sysn"><i style="background:${SYS[s][1]}"></i>${SYS[s][0]}</span>${Object.entries(by[s]).map(([n,arr])=>arr.length>1?`<span class="grp">${n} :</span>${arr.sort((a,b)=>a[1].localeCompare(b[1],"fr",{numeric:true})).map(([i,t])=>`<button class="chip sm" data-l="${i}">${esc(t)}</button>`).join("")}`:`<button class="chip" data-l="${arr[0][0]}">${esc(arr[0][1])}</button>`).join("")}</div>`).join("");
 el.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const i=+b.dataset.l;S.p=m.rep[i].slice();S.sel=i;S.selChanged=true;renderAll();fiche(i)})}
function winBar(){const el=$("#bwin");el.innerHTML='<span class="lab">Fenêtre</span>'+REG[S.v].w.map(k=>`<button class="pill" data-w="${k}" aria-pressed="${k===S.win}">${WIN[k][0]}</button>`).join("");
 el.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{S.win=b.dataset.w;el.querySelectorAll("[data-w]").forEach(x=>x.setAttribute("aria-pressed",x===b));renderAll()})}
async function setVol(v){stopCine();S.v=v;S.win=REG[v].w[0];$$("#breg [data-v]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));$("#bload").textContent="Chargement des images…";
 try{S.data=await getVol(v)}catch(e){console.error(e);$("#bload").textContent="Les images n'ont pas pu se charger ("+(e.message||e)+"). Recharge la page.";return}
 $("#bload").textContent="";S.p=dims().map(x=>x>>1);S.sel=null;lastZ=-1;try{history.replaceState(null,"","#"+v)}catch(e){}buildPal();winBar();organList();renderAll();fiche(0);legend()}
function legend(){const m=VOLS[S.v];const el=$("#bleg");if(!m.cls||S.mode==="none"){el.innerHTML=m.cls?"Voile coupé : l'examen seul.":"Pas de segmentation sur cet examen.";return}
 if(S.mode==="sys"){el.innerHTML=Object.entries(SYS).map(([k,s])=>`<span><i style="background:${s[1]}"></i>${s[0]}</span>`).join("");return}
 el.innerHTML="Couleurs proches des vrais organes : foie brun-rouge, rate violette, reins rouge brique, poumons roses, artères rouges, veines bleues, os ivoire, muscles bordeaux."}
function startCine(){clearInterval(S.cine);const b=$("#bplay");b.textContent="⏸ Pause";b.setAttribute("aria-pressed","true");let dir=-1;
 S.cine=setInterval(()=>{const a=PL[S.focus].a,n=dims()[a];let v=S.p[a]+dir;if(v<0||v>=n){dir=-dir;v=S.p[a]+dir}S.p[a]=v;render("ax");render("co");render("sa");etage()},S.speed)}
function stopCine(){if(S.cine){clearInterval(S.cine);S.cine=null;const b=$("#bplay");if(b){b.textContent="▶ Défilé";b.setAttribute("aria-pressed","false")}}}
function bind(pl){const cv=$("#bv-"+pl);const pos=e=>{const r=cv.getBoundingClientRect(),[w,h]=sz(pl);return[Math.floor((e.clientX-r.left)/r.width*w),Math.floor((e.clientY-r.top)/r.height*h)]};let down=false;
 let y0=0,s0=0;
 cv.addEventListener("pointerdown",e=>{stopCine();down=true;S.focus=pl;cv.setPointerCapture(e.pointerId);if(S.drag==="scroll"){y0=e.clientY;s0=S.p[PL[pl].a];renderAll();return}S.p=toVox(pl,...pos(e));S.sel=labAt(S.p)||null;S.selChanged=true;renderAll();fiche(S.sel)});
 cv.addEventListener("dblclick",()=>solo(S.solo?null:pl));
 cv.addEventListener("pointermove",e=>{if(down&&S.drag==="scroll"){const a=PL[pl].a;S.p[a]=Math.max(0,Math.min(dims()[a]-1,s0+Math.round((y0-e.clientY)/4)));renderAll();return}
  const p=toVox(pl,...pos(e));if(down){S.p=p;S.sel=labAt(p)||null;renderAll();fiche(S.sel);return}
  const l=labAt(p),m=VOLS[S.v],t=$("#btip"),o=l&&m.cls&&info(m.cls[l]);if(o){t.textContent=o[0];t.style.left=(e.clientX+12)+"px";t.style.top=(e.clientY+12)+"px";t.hidden=false}else t.hidden=true});
 cv.addEventListener("pointerup",()=>down=false);cv.addEventListener("pointerleave",()=>$("#btip").hidden=true);
 cv.addEventListener("wheel",e=>{e.preventDefault();const a=PL[pl].a;S.focus=pl;S.p[a]=Math.max(0,Math.min(dims()[a]-1,S.p[a]+(e.deltaY<0?1:-1)*(e.shiftKey?5:1)));renderAll()},{passive:false});
 $("#bs-"+pl).addEventListener("input",e=>{stopCine();S.focus=pl;S.p[PL[pl].a]=+e.target.value;renderAll()})}
/* catalogue par organes */
function solo(pl){S.solo=pl;const g=$("#bgrid");g.classList.toggle("solo",!!pl);$$(".vc").forEach(v=>v.classList.toggle("big",v.dataset.pl===pl));$$(".vc .zoom").forEach(b=>{b.textContent=pl?"⤡":"⤢";b.title=pl?"Revenir aux 3 plans (Échap)":"Agrandir (F)"});if(pl)S.focus=pl;requestAnimationFrame(renderAll)}
function dragLbl(){const b=$("#bdrag");b.textContent=S.drag==="aim"?"Glisser : viser":"Glisser : défiler";b.setAttribute("aria-pressed",S.drag==="scroll");save()}
function catalogue(){const el=$("#cat");const where={};ORDER.forEach(v=>Object.values(VOLS[v].cls||{}).forEach(k=>{(where[k]=where[k]||[]).push(v)}));
 const keys=Object.keys(ORG).filter(k=>k!=="vertebrae"||where.vertebrae);keys.push("rib_left_1");
 const by={};keys.forEach(k=>{const o=info(k);if(!o)return;(by[o[1]]=by[o[1]]||[]).push([k,o])});
 const ribs=["rib_left_1"],verts=Object.keys(where).filter(k=>k.startsWith("vertebrae_"));
 el.innerHTML=Object.keys(SYS).filter(s=>by[s]).map(s=>`<details class="sysd" ${s==="car"?"open":""}><summary><i style="background:${SYS[s][1]}"></i>${SYS[s][0]} <span class="cnt">${by[s].length} fiches</span></summary><div class="cards">${by[s].map(([k,o])=>{
   const ws=(k==="rib_left_1"?ORDER.filter(v=>Object.values(VOLS[v].cls||{}).some(x=>x.startsWith("rib_"))):k==="vertebrae"?ORDER.filter(v=>Object.values(VOLS[v].cls||{}).some(x=>x.startsWith("vertebrae"))):(where[k]||[]));
   const nm=k==="rib_left_1"?"Côtes":o[0];
   return `<article class="oc"><h4><i style="background:${o[2]}"></i>${esc(nm)}</h4><p>${o[3]}</p><ul>${o[4].map(x=>`<li><b>${x[0]}</b> : ${x[1]}</li>`).join("")}</ul><p class="ref">Examen : ${o[5]}</p>${ws.length?`<div class="wh">${ws.map(v=>`<button class="mini" data-goto="${v}|${k==="rib_left_1"?(Object.values(VOLS[v].cls).find(x=>x.startsWith("rib_"))):k==="vertebrae"?Object.values(VOLS[v].cls).find(x=>x.startsWith("vertebrae")):k}">Voir · ${esc(REG[v].n)}</button>`).join("")}</div>`:`<p class="ref">Pas visible sur les examens de cette page.</p>`}</article>`}).join("")}</div></details>`).join("");
 el.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>{const [v,k]=b.dataset.goto.split("|");jump(v,k);$("#bviewer").scrollIntoView({behavior:"smooth",block:"start"})})}
async function init(){try{VOLS=Object.fromEntries((await (await fetch("data/vols.json")).json()).map(v=>[v.id,v]))}catch(e){$("#bload").textContent="Impossible de lire la liste des examens.";return}
 const rb=$("#breg");rb.innerHTML=ORDER.map(v=>`<button class="regc" data-v="${v}" aria-pressed="false"><img src="data/${v}_th.jpg" alt=""><b>${REG[v].n}</b><span>${REG[v].m}</span></button>`).join("");
 rb.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>setVol(b.dataset.v));
 $$("#bovl [data-ov]").forEach(b=>b.onclick=()=>{S.mode=b.dataset.ov;$$("#bovl [data-ov]").forEach(x=>x.setAttribute("aria-pressed",x===b));legend();renderAll()});
 $("#bop").oninput=e=>{S.op=e.target.value/100;renderAll()};
 $("#bnm").onclick=e=>{S.names=!S.names;e.target.setAttribute("aria-pressed",S.names);renderAll()};
 $("#bcr").onclick=e=>{S.cross=!S.cross;e.target.setAttribute("aria-pressed",S.cross);renderAll()};
 $("#bplay").onclick=e=>{if(S.cine){stopCine();renderAll();return}e.target.textContent="⏸ Pause";e.target.setAttribute("aria-pressed","true");startCine()};
 ["ax","co","sa"].forEach(bind);
 $$(".vc .zoom").forEach(b=>b.onclick=()=>solo(S.solo?null:b.dataset.pl));
 $$("#btabs [data-tab]").forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;$$("#btabs [data-tab]").forEach(x=>x.setAttribute("aria-selected",x===b));$("#betage").hidden=S.tab!=="etage";$("#borg").hidden=S.tab!=="org";lastZ=-1;etage()});
 {const fr=$("#bfrise");let fd=false;const fz=e=>{const r=fr.getBoundingClientRect(),Z=dims()[2];S.p[2]=Math.max(0,Math.min(Z-1,Math.round((1-(e.clientY-r.top-4)/(r.height-8))*(Z-1))));stopCine();renderAll()};
  fr.addEventListener("pointerdown",e=>{fd=true;fr.setPointerCapture(e.pointerId);fz(e)});fr.addEventListener("pointermove",e=>{if(fd)fz(e)});fr.addEventListener("pointerup",()=>fd=false)}
 $("#bdrag").onclick=e=>{S.drag=S.drag==="aim"?"scroll":"aim";dragLbl()};
 $("#bspeed").onchange=e=>{S.speed=+e.target.value;if(S.cine)startCine();save()};
 document.addEventListener("keydown",e=>{if(e.target.closest("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey)return;const a=PL[S.focus].a,n=dims()[a];let st=0;
  if(e.key==="ArrowUp")st=1;else if(e.key==="ArrowDown")st=-1;else if(e.key==="PageUp")st=10;else if(e.key==="PageDown")st=-10;
  else if(e.key===" "){e.preventDefault();$("#bplay").click();return}else if(e.key==="f"||e.key==="F"){solo(S.solo?null:S.focus);return}
  else if(e.key==="n"||e.key==="N"){$("#bnm").click();return}else if(e.key==="Escape"){if(S.solo)solo(null);return}
  else if(e.key==="1"||e.key==="2"||e.key==="3"){S.focus=["ax","co","sa"][+e.key-1];if(S.solo)solo(S.focus);else renderAll();return}else return;
  e.preventDefault();stopCine();S.p[a]=Math.max(0,Math.min(n-1,S.p[a]+st));renderAll()});new ResizeObserver(()=>renderAll()).observe($("#bgrid"));catalogue();const st=load(),h=decodeURIComponent(location.hash.slice(1)).split("|");if(st){S.drag=st.drag||"aim";S.speed=st.speed||90;$("#bspeed").value=String(S.speed)}else if(matchMedia("(pointer:coarse)").matches)S.drag="scroll";dragLbl();
 if(h[0]&&VOLS[h[0]]){await setVol(h[0]);if(h[1])jump(h[0],h[1])}else if(st&&VOLS[st.v]){await setVol(st.v);const D=dims();if(st.p&&st.p.every((v,i)=>v>=0&&v<D[i])){S.p=st.p;renderAll()}}else await setVol("tap")}
init();
})();
