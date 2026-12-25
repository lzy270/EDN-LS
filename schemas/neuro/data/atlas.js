/* Atlas IRM réel + crâne 3D + angio-IRM réelle — Neuro EDN atlas */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- Structures de l'atlas (Allen Human Reference Atlas, index → [nom, groupe]) ---------- */
const G={fr:["Lobe frontal","#3d7be8"],pa:["Lobe pariétal","#f2b705"],te:["Lobe temporal","#16a085"],oc:["Lobe occipital","#8e44ad"],li:["Système limbique","#e84393"],in:["Insula","#ff7a1a"],ng:["Noyaux gris centraux","#e02424"],th:["Thalamus","#f4a261"],hy:["Hypothalamus","#e9c46a"],ve:["Ventricules et LCR","#00c8ff"],sb:["Substance blanche","#ffffff"],ca:["Capsules interne et externe","#ff4fd8"],tr:["Tronc cérébral","#a0522d"],ce:["Cervelet","#7cc242"],ol:["Voies olfactives","#bfa6ff"],vi:["Voies visuelles","#ffd166"]};
const LB=["",
["Bulbe olfactif","ol"],["Noyau olfactif antérieur","ol"],["Cortex piriforme (olfactif)","ol"],["Cortex fronto-insulaire","in"],["Cortex temporo-insulaire","in"],
["Tête du noyau caudé","ng"],["Corps du noyau caudé","ng"],["Queue du noyau caudé","ng"],["Putamen","ng"],["Noyau accumbens","ng"],["Pallidum externe","ng"],["Pallidum interne","ng"],["Claustrum","ng"],["Noyau basal de Meynert (télencéphale basal)","ng"],["Noyaux septaux","li"],
["Amygdale","li"],["Amygdale, aire antérieure","li"],["Amygdale, noyau central","li"],["Amygdale, noyau latéral","li"],["Amygdale, noyau basolatéral","li"],["Amygdale, noyau basomédial","li"],["Amygdale, noyau cortical antérieur","li"],["Amygdale, noyau cortical postérieur","li"],["Amygdale, noyau médial","li"],["Aire amygdalo-hippocampique","li"],["Noyau du lit de la strie terminale","li"],
["Thalamus","th"],["Noyaux antérieurs du thalamus","th"],["Noyau latéro-dorsal du thalamus","th"],["Noyau dorso-médian du thalamus","th"],["Noyau reuniens (thalamus)","th"],["Noyau latéro-postérieur du thalamus","th"],["Pulvinar","th"],["Noyau ventral antérieur du thalamus","th"],["Noyau ventral latéral du thalamus","th"],["Noyau ventral postéro-latéral (VPL)","th"],["Noyau ventral postéro-médian (VPM)","th"],["Corps géniculé latéral","vi"],["Corps géniculé médial","th"],["Noyau centre médian du thalamus","th"],["Noyau parafasciculaire du thalamus","th"],["Habénula","th"],["Glande pinéale (épiphyse)","th"],["Zona incerta","ng"],["Noyau subthalamique","ng"],
["Hypothalamus","hy"],["Hypothalamus, aire préoptique","hy"],["Hypothalamus, région supra-optique","hy"],["Hypothalamus, région tubérale","hy"],["Hypothalamus, région mamillaire","hy"],
["Substance blanche hémisphérique","sb"],["Commissure blanche antérieure","sb"],["Corps calleux","sb"],["Fornix","li"],["Faisceau mamillo-thalamique","li"],["Bandelette optique","vi"],
["Corne frontale du ventricule latéral","ve"],["Corps du ventricule latéral","ve"],["Corne occipitale du ventricule latéral","ve"],["Corne temporale du ventricule latéral","ve"],["3e ventricule","ve"],
["Vermis cérébelleux","ce"],["Noyau dentelé","ce"],["Substance blanche du cervelet","ce"],["Tractus olfactif","ol"],
["Gyrus précentral (cortex moteur primaire)","fr"],["Gyrus frontal supérieur","fr"],["Gyrus frontal moyen","fr"],["Gyrus frontal inférieur, pars triangularis","fr"],["Gyrus frontal inférieur, pars opercularis","fr"],["Gyrus droit (gyrus rectus)","fr"],["Gyrus orbitaire médial","fr"],["Gyrus orbitaire antérieur","fr"],["Gyrus orbitaire postérieur","fr"],["Gyrus orbitaire latéral","fr"],["Lobule paracentral, partie antérieure","fr"],["Opercule frontal","fr"],
["Gyrus postcentral (cortex somesthésique primaire)","pa"],["Lobule pariétal supérieur","pa"],["Gyrus supramarginal","pa"],["Gyrus angulaire","pa"],["Précunéus","pa"],["Lobule paracentral, partie postérieure","pa"],
["Gyrus temporal supérieur","te"],["Gyrus temporal moyen","te"],["Gyrus temporal inférieur","te"],["Gyrus fusiforme (partie temporale)","te"],["Gyrus de Heschl (cortex auditif primaire)","te"],["Planum temporale","te"],["Pôle temporal","te"],["Planum polare","te"],
["Pôle occipital","oc"],["Cunéus","oc"],["Gyrus lingual","oc"],["Gyrus fusiforme (partie occipitale)","oc"],["Gyrus occipital inférieur","oc"],["Gyrus occipital supérieur","oc"],
["Gyrus cingulaire antérieur","li"],["Gyrus cingulaire postérieur","li"],["Isthme du gyrus cingulaire","li"],["Gyrus subcalleux","li"],["Gyrus parahippocampique antérieur (entorhinal)","li"],["Gyrus parahippocampique postérieur","li"],["Gyrus ambiens","li"],["Tête de l'hippocampe","li"],["Corps de l'hippocampe","li"],["Queue de l'hippocampe","li"],
["Gyrus longs de l'insula","in"],["Gyrus courts de l'insula","in"],["Limen de l'insula","in"],
["Région prétectale","tr"],["Tegmentum du mésencéphale","tr"],["Noyau rouge","tr"],["Substance noire (locus niger)","tr"],["Colliculus supérieur","tr"],["Colliculus inférieur","tr"],["Pied du pédoncule cérébral","tr"],["Pédoncule cérébelleux supérieur","ce"],["Aqueduc du mésencéphale","ve"],
["Cortex cérébelleux paravermien","ce"],["Hémisphère cérébelleux","ce"],["Pied (base) du pont","tr"],["Tegmentum du pont","tr"],["Pyramide bulbaire","tr"],["Tegmentum du bulbe","tr"],["Olive bulbaire","tr"],["Pédoncule cérébelleux inférieur","ce"],["Pédoncule cérébelleux moyen","ce"],["4e ventricule","ve"],["Canal épendymaire","ve"],
["Noyaux de la ligne médiane du thalamus","th"],["Gyrus olfactif latéral","ol"],["Opercule pariétal","pa"],["Région ventrale du putamen","ng"],["","sb"],["","sb"],["","sb"],["Pôle frontal","fr"],["Cortex périrhinal","li"],["Radiations optiques","vi"],["Carrefour du ventricule latéral","ve"],
["Capsule interne, bras antérieur","ca"],["Capsule interne, genou","ca"],["Capsule interne, bras postérieur","ca"],["Capsules externe et extrême","ca"]];
/* Fiches : t = territoire artériel, c = en clinique */
const NT={
1:{t:"ACA (artères orbito-frontales)",c:"Anosmie : traumatisme de l'étage antérieur, méningiome olfactif (syndrome de Foster-Kennedy), maladie de Parkinson."},
6:{t:"Artère récurrente de Heubner (ACA) et lenticulo-striées",c:"Atrophie de la tête du caudé (cornes frontales « en ailes de papillon ») : chorée de Huntington."},
9:{t:"Lenticulo-striées (ACM profonde)",c:"Site n°1 de l'<b>hématome profond hypertensif</b>. Lacunes. Hypersignal T1 du pallidum/putamen : encéphalopathie hépatique, manganèse."},
11:{t:"Lenticulo-striées",c:"Voie indirecte des noyaux gris. Lésions bilatérales : intoxication au monoxyde de carbone."},
12:{t:"Choroïdienne antérieure et lenticulo-striées",c:"Cible de la stimulation cérébrale profonde dans les dystonies. Nécrose pallidale bilatérale : CO."},
10:{t:"Récurrente de Heubner",c:"Circuit de la récompense : addictions."},
14:{t:"Perforantes de l'ACA et de l'AComA",c:"Dégénérescence des neurones cholinergiques dans la maladie d'Alzheimer (cible des anticholinestérasiques)."},
16:{t:"Choroïdienne antérieure",c:"Émotions, peur. Crises temporales internes (sensation épigastrique ascendante, peur)."},
27:{t:"ACP : perforantes thalamiques (et tubéro-thalamique, issue de l'AComP)",c:"Infarctus ou hématome thalamique : <b>hémianesthésie</b> controlatérale, puis douleurs neuropathiques (Dejerine-Roussy). Infarctus thalamique paramédian bilatéral (artère de Percheron) : troubles de vigilance, troubles oculomoteurs verticaux, amnésie."},
33:{t:"ACP (choroïdiennes postérieures)",c:"Hypersignal FLAIR du pulvinar (« signe du pulvinar ») : variant de la maladie de Creutzfeldt-Jakob."},
36:{t:"ACP (thalamo-géniculées)",c:"Relais de la sensibilité du membre controlatéral : lésion = hémianesthésie, syndrome thalamique."},
37:{t:"ACP (thalamo-géniculées)",c:"Relais de la sensibilité de l'hémiface (trijumeau)."},
38:{t:"Choroïdienne antérieure et ACP",c:"Relais visuel : lésion = hémianopsie latérale homonyme controlatérale."},
39:{t:"ACP",c:"Relais auditif."},
43:{t:"ACP (choroïdiennes postérieures)",c:"Tumeur pinéale : <b>syndrome de Parinaud</b> (paralysie de la verticalité vers le haut) et hydrocéphalie par compression de l'aqueduc. Calcifiée au scanner chez l'adulte (repère de la ligne médiane)."},
45:{t:"Perforantes de l'ACP et de l'AComP",c:"Lésion : <b>hémiballisme</b> controlatéral. Cible de la stimulation cérébrale profonde dans la maladie de Parkinson."},
46:{t:"Perforantes de l'AComA, de l'AComP et de l'ACP",c:"Diabète insipide, troubles de la thermorégulation, de la faim et de la vigilance."},
50:{t:"Perforantes de l'AComP",c:"Atrophie et hypersignal des corps mamillaires : <b>encéphalopathie de Gayet-Wernicke</b> (carence en B1, alcool)."},
51:{t:"ACM (centre semi-ovale), ACA en dedans, ACP en arrière",c:"Hypersignaux FLAIR : leucopathie vasculaire (sujet âgé, HTA) ou plaques de SEP (ovoïdes, périventriculaires)."},
52:{t:"ACA",c:"Repère de la ligne CA-CP qui sert à orienter les coupes axiales."},
53:{t:"ACA (péricalleuse) ; splénium : ACP",c:"Lésions calleuses ovoïdes à l'interface calloso-septale : <b>SEP</b>. Glioblastome « en ailes de papillon ». Lésion antérieure : apraxie de la main gauche."},
54:{t:"ACA et choroïdiennes",c:"Circuit de Papez (mémoire) : section bilatérale = amnésie antérograde."},
56:{t:"Choroïdienne antérieure",c:"Lésion : hémianopsie latérale homonyme controlatérale (souvent incongruente)."},
57:{t:"",c:"Dilatation des cornes frontales et temporales avec sillons effacés : <b>hydrocéphalie</b>. Avec sillons élargis : atrophie."},
60:{t:"",c:"Corne temporale dilatée : signe précoce d'hydrocéphalie ; ou atrophie hippocampique (Alzheimer)."},
61:{t:"",c:"Largeur augmentée : hydrocéphalie. Colloïde du 3e ventricule (trou de Monro) : céphalées positionnelles, mort subite."},
62:{t:"PICA (inférieur) et ACS (supérieur)",c:"<b>Syndrome cérébelleux statique</b> : ataxie du tronc et de la marche, élargissement du polygone. Atrophie du vermis supérieur : alcool."},
63:{t:"ACS",c:"Noyau de sortie du cervelet : lésion = tremblement intentionnel, dysmétrie."},
119:{t:"",c:"Sténose de l'aqueduc : hydrocéphalie triventriculaire (3e ventricule et ventricules latéraux dilatés, 4e normal)."},
129:{t:"",c:"Tumeur de fosse postérieure (médulloblastome de l'enfant, métastase de l'adulte) : compression du 4e ventricule et hydrocéphalie."},
66:{t:"ACM (face, main) ; ACA en haut et en dedans (membre inférieur)",c:"Somatotopie de l'homonculus : face en bas, main au milieu, membre inférieur sur la face médiale. Lésion : déficit moteur controlatéral, crises motrices (marche bravais-jacksonienne)."},
67:{t:"ACA (sa partie latérale : ACM)",c:"Aire motrice supplémentaire (en avant du lobule paracentral) : akinésie, mutisme transitoire, grasping."},
68:{t:"ACM (division supérieure)",c:"Aire oculomotrice frontale : lésion destructrice = <b>déviation conjuguée des yeux vers la lésion</b> ; crise = déviation vers le côté opposé."},
69:{t:"ACM (division supérieure)",c:"Avec la pars opercularis : <b>aire de Broca</b> (hémisphère dominant) → aphasie non fluente, réduction du langage, compréhension relativement préservée."},
70:{t:"ACM (division supérieure)",c:"<b>Aire de Broca</b> (hémisphère dominant) : aphasie non fluente."},
71:{t:"ACA (orbito-frontale)",c:"Contusions frontales basales du traumatisé crânien. Méningiome olfactif sous-jacent."},
72:{t:"ACA",c:"Lésions orbito-frontales : désinhibition, troubles du comportement social."},
75:{t:"ACM",c:"Lésions orbito-frontales : désinhibition."},
76:{t:"ACA (calloso-marginale)",c:"Représentation du <b>membre inférieur</b> : infarctus de l'ACA = déficit à prédominance crurale. Méningiome de la faux : paraparésie."},
78:{t:"ACM ; ACA pour la partie haute",c:"Lésion : hypoesthésie controlatérale de type cortical (astéréognosie, perte de la discrimination)."},
79:{t:"Jonction ACM-ACA-ACP (zone jonctionnelle)",c:"Ataxie optique ; infarctus jonctionnel après hypotension (bas débit)."},
80:{t:"ACM (division inférieure)",c:"Hémisphère dominant : aphasie de conduction (répétition altérée). Mineur : héminégligence."},
81:{t:"ACM (division inférieure)",c:"Hémisphère dominant : <b>syndrome de Gerstmann</b> (agraphie, acalculie, agnosie digitale, indistinction droite-gauche), alexie avec agraphie."},
82:{t:"ACA",c:"Hypométabolisme et atrophie précoces dans la maladie d'Alzheimer précoce."},
83:{t:"ACA",c:"Sensibilité du membre inférieur."},
84:{t:"ACM (division inférieure)",c:"Partie postérieure de l'hémisphère dominant : <b>aire de Wernicke</b> → aphasie fluente, jargon, troubles de la compréhension, anosognosie."},
85:{t:"ACM",c:"Langage (sémantique). Siège fréquent des contusions temporales."},
86:{t:"ACM et ACP",c:"Reconnaissance visuelle des objets."},
87:{t:"ACP",c:"Gyrus fusiforme droit : reconnaissance des visages (prosopagnosie)."},
88:{t:"ACM",c:"Cortex auditif primaire, représentation bilatérale : une lésion unilatérale ne rend pas sourd."},
89:{t:"ACM",c:"Asymétrique (plus grand à gauche) : langage."},
90:{t:"ACM (temporale antérieure) et choroïdienne antérieure",c:"Atrophie dans la démence sémantique. Encéphalite herpétique : temporal interne et pôle temporal."},
93:{t:"ACP (calcarine, pariéto-occipitale)",c:"Berge supérieure de la calcarine = <b>quadrant visuel inférieur</b> controlatéral."},
94:{t:"ACP (calcarine)",c:"Berge inférieure de la calcarine = <b>quadrant visuel supérieur</b> controlatéral. Infarctus de l'ACP : HLH avec épargne maculaire."},
92:{t:"ACP (+ ACM pour la macula)",c:"Vision maculaire : souvent épargnée dans l'infarctus de l'ACP grâce à la double vascularisation."},
98:{t:"ACA (péricalleuse)",c:"Lésion bilatérale : <b>mutisme akinétique</b>, apathie. Engagement sous-falcoriel du gyrus cingulaire sous la faux."},
99:{t:"ACA",c:"Hypométabolisme précoce dans la maladie d'Alzheimer."},
102:{t:"ACP et choroïdienne antérieure",c:"Cortex entorhinal : première région atteinte par la pathologie tau dans la maladie d'Alzheimer."},
105:{t:"Choroïdienne antérieure (tête) et ACP",c:"<b>Atrophie hippocampique</b> (score de Scheltens) : maladie d'Alzheimer. Sclérose hippocampique (hypersignal T2, atrophie) : épilepsie temporale. Encéphalite herpétique, limbique auto-immune."},
106:{t:"ACP (hippocampiques)",c:"Mémoire épisodique. Lésion bilatérale (ACP, amnésie globale transitoire avec petits hypersignaux diffusion) : amnésie antérograde."},
107:{t:"ACP",c:"Partie postérieure de la formation hippocampique."},
108:{t:"ACM (M2)",c:"Insula : effacement du <b>ruban insulaire</b> au scanner = signe précoce d'infarctus sylvien."},
109:{t:"ACM (M2)",c:"Effacement du ruban insulaire : infarctus sylvien précoce."},
112:{t:"ACP et tronc basilaire (perforantes paramédianes)",c:"Noyaux du III et du IV, formation réticulée (vigilance)."},
113:{t:"Perforantes de l'ACP",c:"Lésion du tegmentum : <b>syndrome de Benedikt</b> (III homolatéral + tremblement et mouvements anormaux controlatéraux)."},
114:{t:"Perforantes de l'ACP",c:"Perte des neurones dopaminergiques : <b>maladie de Parkinson</b> (perte du « swallow tail sign » en SWI)."},
115:{t:"ACP et ACS",c:"Compression (tumeur pinéale) : <b>syndrome de Parinaud</b>."},
117:{t:"Perforantes de l'ACP",c:"Contient le faisceau pyramidal : <b>syndrome de Weber</b> (III homolatéral + hémiplégie controlatérale). Engagement temporal : compression du pédoncule et du III."},
118:{t:"ACS",c:"Voie de sortie du cervelet (décussation dans le mésencéphale)."},
121:{t:"PICA (face inférieure), AICA, ACS (face supérieure)",c:"<b>Syndrome cérébelleux cinétique homolatéral</b> : dysmétrie, adiadococinésie, tremblement intentionnel. Infarctus cérébelleux étendu : œdème, compression du 4e ventricule et du tronc → craniectomie, DVE."},
120:{t:"PICA, ACS",c:"Coordination des membres homolatéraux."},
64:{t:"PICA, AICA, ACS",c:"Lésions de SEP fréquentes (pédoncules cérébelleux)."},
122:{t:"Tronc basilaire (paramédianes)",c:"Faisceau pyramidal : lésion bilatérale = <b>locked-in syndrome</b>. Unilatérale avec VII : Millard-Gubler. Myélinolyse centropontine (correction trop rapide d'une hyponatrémie)."},
123:{t:"Tronc basilaire (circonférentielles), AICA",c:"Noyaux du VI et du VII, FLM : ophtalmoplégie internucléaire (SEP chez le jeune), syndrome de Foville."},
124:{t:"Spinale antérieure, vertébrale",c:"Faisceau pyramidal avant sa décussation : <b>syndrome de Dejerine</b> (bulbaire médial) avec le XII."},
125:{t:"PICA, vertébrale",c:"Bulbe latéral : <b>syndrome de Wallenberg</b>. Noyaux IX, X, XII, centres respiratoires et cardiovasculaires."},
126:{t:"Vertébrale, spinale antérieure",c:"Repère du sillon pré-olivaire (XII) et rétro-olivaire (IX, X, XI)."},
128:{t:"AICA",c:"Relie le pont au cervelet. Hypersignal T2 bilatéral : atrophie multisystématisée, SEP."},
140:{t:"ACM (anse de Meyer, temporal) ; ACP (en arrière)",c:"Partie temporale (anse de Meyer) : <b>quadranopsie supérieure</b> controlatérale ; partie pariétale : quadranopsie inférieure."},
141:{t:"Choroïdienne antérieure et postérieure",c:"Plexus choroïdes souvent calcifiés (repère). Hémorragie intraventriculaire : niveau liquide déclive dans les cornes occipitales."},
142:{t:"Artère récurrente de Heubner et lenticulo-striées",c:"Fibres fronto-pontiques et thalamo-corticales. Lacune : déficit moteur à prédominance brachio-faciale possible, dysarthrie."},
143:{t:"Lenticulo-striées (± choroïdienne antérieure)",c:"Contient le <b>faisceau géniculé</b> (cortico-nucléaire, face) : lacune du genou = dysarthrie-main malhabile, paralysie faciale centrale."},
144:{t:"Lenticulo-striées (partie haute) et choroïdienne antérieure (partie basse)",c:"Contient le <b>faisceau pyramidal</b> concentré : lacune = <b>hémiplégie motrice pure proportionnelle</b>. Partie la plus postérieure : radiations optiques et sensitives."},
145:{t:"Lenticulo-striées latérales",c:"Entre putamen et claustrum (externe) et claustrum et insula (extrême). L'hématome putaminal s'étend volontiers vers la capsule externe."}
};
const GN={fr:"Territoire variable selon la face : convexité = ACM, face médiale = ACA.",pa:"Convexité = ACM, face médiale = ACA, en arrière = jonction avec l'ACP.",te:"Surtout ACM ; face inférieure et interne = ACP.",oc:"ACP (calcarine).",li:"ACA en avant (cingulaire), ACP et choroïdienne antérieure en temporal interne.",in:"ACM (M2).",ng:"Lenticulo-striées (ACM profonde), récurrente de Heubner.",th:"ACP (perforantes thalamiques) et AComP.",hy:"Perforantes du polygone de Willis.",tr:"Tronc basilaire et vertébrales.",ce:"PICA, AICA, ACS.",ve:"",sb:"",ca:"Lenticulo-striées, choroïdienne antérieure.",ol:"ACA.",vi:"Choroïdienne antérieure, ACM, ACP."};

/* ---------- Volumes ---------- */
const VOL={
 atlas:{n:"Atlas annoté (IRM T1)",f:["atlas.jpg"],lab:"lab.png",dim:[153,189,155],cols:14,mm:1,org:[-75.5,-110.5,-71.5],d:"Moyenne de 152 IRM normalisées (ICBM 2009, MNI) avec la segmentation de l'Allen Human Reference Atlas : chaque voxel porte le nom de sa structure."},
 t1:{n:"Patient · T1",f:["patient.jpg"],dim:[188,256,189],cols:17,mm:.88,d:"Vraie IRM T1 d'un volontaire sain : LCR noir, substance blanche plus claire que la grise, graisse blanche."},
 t2:{n:"Patient · T2",f:["patient_b.jpg"],dim:[188,256,189],cols:17,mm:.88,d:"Même sujet en T2 : LCR blanc, substance blanche plus sombre que la grise. Compare la même coupe en T1."},
 ctb:{n:"Scanner · cerveau",f:["ct.jpg"],dim:[185,227,256],cols:18,mm:.963,d:"Vrai scanner sans injection, fenêtre cérébrale (0 à 100 UH) : LCR noir, substance grise un peu plus dense que la blanche, os saturé en blanc."},
 cto:{n:"Scanner · os",f:["ct_b.jpg"],dim:[185,227,256],cols:18,mm:.963,d:"Même scanner en fenêtre osseuse : on lit la voûte, la base du crâne, les rochers, les sinus et les cellules mastoïdiennes."}};
const cache={};
function loadTag(src,cors){return new Promise((ok,ko)=>{const i=new Image();if(cors)i.crossOrigin="anonymous";i.onload=()=>ok(i);i.onerror=()=>ko(new Error("image "+src));i.src=src})}
async function loadImg(src){/* fetch + ImageBitmap : pixels lisibles même si les fichiers sont servis depuis une autre origine */
 try{const r=await fetch(src,{credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);const b=await r.blob();if(window.createImageBitmap)return await createImageBitmap(b);
  const u=URL.createObjectURL(b);return await loadTag(u)}catch(e){console.warn("fetch",src,e);try{return await loadTag(src,true)}catch(e2){throw e}}}
async function getVol(k){if(cache[k])return cache[k];const v=VOL[k],[X,Y,Z]=v.dim,cols=v.cols;
 const unpack=img=>{const c=document.createElement("canvas");c.width=img.width;c.height=img.height;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0);
  const px=x.getImageData(0,0,c.width,c.height).data,W=c.width,o=new Uint8Array(X*Y*Z);
  for(let z=0;z<Z;z++){const r=Math.floor(z/cols),cc=z%cols;for(let y=0;y<Y;y++){let s=((r*Y+y)*W+cc*X)*4,d=X*(y+Y*z);for(let xx=0;xx<X;xx++,s+=4)o[d+xx]=px[s]}}return o};
 const imgs=await Promise.all([v.f[0],v.lab].filter(Boolean).map(f=>loadImg("data/"+f)));
 const out={g:unpack(imgs[0]),l:v.lab?unpack(imgs[1]):null};cache[k]=out;return out}

/* ---------- Visionneuse ---------- */
const S={vol:"atlas",mode:"lobes",op:.45,names:true,cross:true,p:[76,108,76],sel:null,data:null};
const PL={ax:{n:"Axiale",a:2},co:{n:"Coronale",a:1},sa:{n:"Sagittale",a:0}};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const PAL=LB.map((l,i)=>{if(!l)return null;const g=G[l[1]];let c=hex(g[1]);
 if(S&&i){/* nuance par structure */const h=(i*47)%60-30;c=c.map(v=>Math.max(0,Math.min(255,v+h)))}return c});
const GPAL=LB.map(l=>l?hex(G[l[1]][1]):null);
function dims(){return VOL[S.vol].dim}
/* coordonnées image (col,row) <-> voxel, convention radiologique */
function sliceSize(pl){const [X,Y,Z]=dims();return pl==="ax"?[X,Y]:pl==="co"?[X,Z]:[Y,Z]}
function toVox(pl,c,r){const [X,Y,Z]=dims(),p=S.p.slice();c=Math.max(0,Math.min(sliceSize(pl)[0]-1,c));r=Math.max(0,Math.min(sliceSize(pl)[1]-1,r));if(pl==="ax"){p[0]=X-1-c;p[1]=Y-1-r}else if(pl==="co"){p[0]=X-1-c;p[2]=Z-1-r}else{p[1]=Y-1-c;p[2]=Z-1-r}return p}
function toImg(pl,p){const [X,Y,Z]=dims();return pl==="ax"?[X-1-p[0],Y-1-p[1]]:pl==="co"?[X-1-p[0],Z-1-p[2]]:[Y-1-p[1],Z-1-p[2]]}
function vidx(x,y,z){const [X,Y]=dims();return x+X*(y+Y*z)}
function labAt(p){const d=S.data;if(!d||!d.l)return 0;const [X,Y,Z]=dims();if(p.some((v,i)=>v<0||v>=[X,Y,Z][i]))return 0;return d.l[vidx(...p)]}
const off={};
function render(pl){const cv=$("#av-"+pl);if(!cv||!S.data)return;const [w,h]=sliceSize(pl),[X,Y,Z]=dims(),d=S.data;
 const o=off[pl]||(off[pl]=document.createElement("canvas"));o.width=w;o.height=h;const ox=o.getContext("2d"),im=ox.createImageData(w,h),a=im.data;
 const lab=S.vol==="atlas"&&S.mode!=="none"&&d.l,pal=S.mode==="lobes"?GPAL:PAL,op=S.op,hl=S.sel;
 const cnt={},mid=VOL[S.vol].org?-VOL[S.vol].org[0]/VOL[S.vol].mm:0;
 for(let r=0;r<h;r++)for(let c=0;c<w;c++){let x,y,z;if(pl==="ax"){x=X-1-c;y=Y-1-r;z=S.p[2]}else if(pl==="co"){x=X-1-c;y=S.p[1];z=Z-1-r}else{x=S.p[0];y=Y-1-c;z=Z-1-r}
  const i=x+X*(y+Y*z),g=d.g[i],k=(r*w+c)*4;let R=g,Gc=g,B=g;
  if(d.l){const L=d.l[i];if(L&&S.names){const kk=pl==="sa"?L:L+(x<mid?"_g":"_d");const e=cnt[kk]||(cnt[kk]=[0,0,0]);e[0]++;e[1]+=c;e[2]+=r}
   if(lab&&L&&L!==51){const col=pal[L];if(col){let q=op;if(hl&&L===hl)q=Math.min(.85,op+.35);else if(hl)q=op*.55;R=g*(1-q)+col[0]*q;Gc=g*(1-q)+col[1]*q;B=g*(1-q)+col[2]*q}}
   else if(S.vol==="atlas"&&hl&&L===hl){R=g*.3+255*.7;Gc=g*.3+220*.7;B=g*.3}}
  a[k]=R;a[k+1]=Gc;a[k+2]=B;a[k+3]=255}
 ox.putImageData(im,0,0);
 const W=cv.clientWidth,H=Math.round(W*h/w);const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";
 const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=true;x.drawImage(o,0,0,W,H);
 const sc=W/w,[ic,ir]=toImg(pl,S.p);
 if(S.cross){x.strokeStyle="rgba(255,209,102,.55)";x.lineWidth=1;x.setLineDash([4,4]);x.beginPath();x.moveTo((ic+.5)*sc,0);x.lineTo((ic+.5)*sc,H);x.moveTo(0,(ir+.5)*sc);x.lineTo(W,(ir+.5)*sc);x.stroke();x.setLineDash([])}
 if(S.names&&d.l&&S.vol==="atlas"){const fs=W<330?10:12;x.font=`700 ${fs}px "Source Sans 3",sans-serif`;x.textAlign="center";x.textBaseline="middle";
  const boxes=[],min=w*h*.0025;
  Object.entries(cnt).map(([k,e])=>[parseInt(k),e]).filter(([k,e])=>k!==51&&LB[k]&&LB[k][0]&&e[0]>min).sort((a,b)=>b[1][0]-a[1][0]).forEach(([k,e])=>{
   const t=short(+k),cx=e[1]/e[0]*sc+sc/2,cy=e[2]/e[0]*sc+sc/2,tw=x.measureText(t).width+6,bh=fs+4;
   const b=[cx-tw/2,cy-bh/2,cx+tw/2,cy+bh/2];if(b[0]<0||b[2]>W||b[1]<0||b[3]>H)return;if(boxes.some(o=>!(b[2]<o[0]||b[0]>o[2]||b[3]<o[1]||b[1]>o[3])))return;boxes.push(b);
   x.lineWidth=3;x.strokeStyle="rgba(0,0,0,.85)";x.strokeText(t,cx,cy);x.fillStyle=+k===S.sel?"#ffd166":"#fff";x.fillText(t,cx,cy)})}
 x.font='700 11px "Source Sans 3",sans-serif';x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#ffd166";
 const sl=pl==="ax"?S.p[2]:pl==="co"?S.p[1]:S.p[0];
 if(pl!=="sa"){x.fillText("D",5,H/2);x.textAlign="right";x.fillText("G",W-5,H/2)}else{x.fillText("Avant",5,14);x.textAlign="right";x.fillText("Arrière",W-5,14)}
 x.textAlign="left";x.fillStyle="#9aa8b5";x.fillText(`${PL[pl].n} · ${coordTxt(pl,sl)}`,6,H-7);
 const sr=$("#as-"+pl);if(sr){sr.max=[dims()[0],dims()[1],dims()[2]][PL[pl].a]-1;sr.value=sl}}
function coordTxt(pl,s){const v=VOL[S.vol];if(v.org){const a=PL[pl].a,mm=Math.round(v.org[a]+s*v.mm);return `${["x","y","z"][a]} = ${mm} mm (MNI)`}return `coupe ${s+1}/${dims()[PL[pl].a]}`}
const SH={"Gyrus précentral (cortex moteur primaire)":"Précentral","Gyrus postcentral (cortex somesthésique primaire)":"Postcentral","Substance blanche hémisphérique":"SB","Gyrus de Heschl (cortex auditif primaire)":"Heschl","Glande pinéale (épiphyse)":"Pinéale","Noyau basal de Meynert (télencéphale basal)":"Meynert","Gyrus parahippocampique antérieur (entorhinal)":"Entorhinal","Gyrus droit (gyrus rectus)":"Gyrus droit"};
function short(k){const n=LB[k][0];if(SH[n])return SH[n];return n.replace("Gyrus frontal inférieur, pars ","").replace("Capsule interne, ","Caps. int. ").replace("Capsules externe et extrême","Caps. ext.").replace(/^Gyrus /,"").replace(" du ventricule latéral","").replace("Corne ","C. ").replace(/ du thalamus$/,"").replace("Noyau ","N. ").replace("Hypothalamus, ","").replace("Amygdale, noyau","Amyg.").replace(" (partie temporale)","").replace(" (partie occipitale)","").replace("cérébelleux","cérébell.").replace("Pédoncule","Ped.").replace("Lobule ","")}
function side(p){const v=VOL[S.vol];if(!v.org)return"";const x=v.org[0]+p[0]*v.mm;return Math.abs(x)<3?"":x>0?" droit(e)":" gauche"}
function renderAll(){["ax","co","sa"].forEach(render);info()}
function info(){const L=labAt(S.p),f=$("#afiche");if(!f)return;const v=VOL[S.vol];
 if(S.vol!=="atlas"){f.innerHTML=`<div class="k">${esc(v.n)}</div><h4>${S.vol.startsWith("ct")?"Vrai scanner cérébral":"Vraie IRM cérébrale"}</h4><p style="margin:0 0 10px">${v.d}</p><div class="clin"><b>Exercice</b>Repère sur cette coupe ce que tu as appris sur l'atlas annoté : noyaux gris, capsule interne, thalamus, ventricules, vallée sylvienne, cervelet. Passe sur l'atlas avec le même niveau pour vérifier.</div><div class="ref">Images réelles d'un sujet sain, sans lésion.</div>`;return}
 if(!L||!LB[L]||!LB[L][0]){f.innerHTML=`<div class="k">Atlas</div><h4>Clique sur une structure</h4><p style="margin:0">Clique dans une coupe : la croix se place, les deux autres coupes suivent et la structure s'affiche ici. Molette pour défiler. Ou cherche une structure dans la liste « Aller à ».</p>`;return}
 const l=LB[L],n=NT[L]||{},g=G[l[1]];let nm=l[0];
 if(L===51){const zmm=v.org[2]+S.p[2];nm=zmm>22?"Centre semi-ovale (substance blanche)":"Substance blanche hémisphérique"}
 f.innerHTML=`<div class="k" style="color:${l[1]==="sb"?"var(--mut)":g[1]}">${g[0]}</div><h4>${esc(nm)}${side(S.p)}</h4><dl>${(n.t||GN[l[1]])?`<div><dt>Vascularisation</dt><dd>${n.t||GN[l[1]]}</dd></div>`:""}</dl>${n.c?`<div class="clin"><b>En clinique</b>${n.c}</div>`:""}<div class="ref">Allen Human Reference Atlas sur le template ICBM 2009 · territoires : CEN, LiSA 2026</div>`}
function legend(){const el=$("#aleg");if(!el)return;if(S.vol!=="atlas"||S.mode==="none"){el.innerHTML=S.vol==="atlas"?"Voile coupé : tu vois l'IRM seule.":"";return}
 el.innerHTML=Object.entries(G).filter(([k])=>k!=="sb").map(([k,g])=>`<span><i style="background:${g[1]}"></i>${g[0]}</span>`).join("")+(S.mode==="detail"?`<span style="flex-basis:100%">Mode structures : chaque structure a sa propre nuance dans la couleur de son groupe.</span>`:"")}
async function setVol(k){const old=S.vol,oldD=dims();S.vol=k;$("#aload").textContent="Chargement des images…";
 try{S.data=await getVol(k)}catch(e){console.error(e);$("#aload").textContent="Les images n'ont pas pu se charger ("+(e&&e.message||e)+"). Recharge la page.";return}
 $("#aload").textContent="";const nd=dims();S.p=S.p.map((v,i)=>Math.round(v/oldD[i]*nd[i]));if(old===k)S.p=nd.map(v=>v>>1);
 $$("#aovl [data-ov]").forEach(b=>b.disabled=k!=="atlas");$("#aop").disabled=k!=="atlas";$("#ago").disabled=k!=="atlas";
 legend();renderAll()}
function bindView(pl){const cv=$("#av-"+pl);
 const pos=e=>{const r=cv.getBoundingClientRect(),[w,h]=sliceSize(pl);return[Math.floor((e.clientX-r.left)/r.width*w),Math.floor((e.clientY-r.top)/r.height*h)]};
 let down=false;
 cv.addEventListener("pointerdown",e=>{down=true;cv.setPointerCapture(e.pointerId);const [c,r]=pos(e);S.p=toVox(pl,c,r);S.sel=labAt(S.p)||null;renderAll()});
 cv.addEventListener("pointermove",e=>{const [c,r]=pos(e),p=toVox(pl,c,r);if(down){S.p=p;S.sel=labAt(S.p)||null;renderAll();return}
  const L=labAt(p),tip=$("#atip");if(S.vol==="atlas"&&L&&LB[L]&&LB[L][0]){tip.textContent=L===51?"Substance blanche":LB[L][0];tip.style.left=(e.clientX+12)+"px";tip.style.top=(e.clientY+12)+"px";tip.hidden=false}else tip.hidden=true});
 cv.addEventListener("pointerup",()=>down=false);cv.addEventListener("pointerleave",()=>{$("#atip").hidden=true});
 cv.addEventListener("wheel",e=>{e.preventDefault();const a=PL[pl].a;S.p[a]=Math.max(0,Math.min(dims()[a]-1,S.p[a]+(e.deltaY<0?1:-1)));renderAll()},{passive:false});
 $("#as-"+pl).addEventListener("input",e=>{S.p[PL[pl].a]=+e.target.value;renderAll()})}
let REP=null;
async function goTo(key){if(S.vol!=="atlas"){const b=$("#avol .pill");if(b){$$("#avol .pill").forEach(x=>x.setAttribute("aria-pressed",x===b));await setVol("atlas")}}if(!REP){try{REP=await (await fetch("data/rep.json")).json()}catch(e){return}}const p=REP[key];if(!p)return;S.p=p.slice();S.sel=+key.replace(/\D/g,"");renderAll()}
function initAtlas(){const sec=$('section[data-p="atlas"]');if(!sec||sec.dataset.ok)return;sec.dataset.ok=1;
 const vb=$("#avol");Object.entries(VOL).forEach(([k,v],i)=>{const b=document.createElement("button");b.className="pill";b.textContent=v.n;b.setAttribute("aria-pressed",i?"false":"true");b.onclick=()=>{$$("#avol .pill").forEach(x=>x.setAttribute("aria-pressed",x===b));setVol(k)};vb.appendChild(b)});
 $$("#aovl [data-ov]").forEach(b=>b.onclick=()=>{$$("#aovl [data-ov]").forEach(x=>x.setAttribute("aria-pressed",x===b));S.mode=b.dataset.ov;legend();renderAll()});
 $("#aop").oninput=e=>{S.op=+e.target.value/100;renderAll()};
 $("#anm").onclick=e=>{S.names=!S.names;e.target.setAttribute("aria-pressed",S.names);renderAll()};
 $("#acr").onclick=e=>{S.cross=!S.cross;e.target.setAttribute("aria-pressed",S.cross);renderAll()};
 const opts=[];LB.forEach((l,i)=>{if(!l||!l[0]||i===51)return;["D","G"].forEach(sd=>opts.push([`${i}${sd}`,`${l[0]} ${sd==="D"?"droit(e)":"gauche"}`]))});
 opts.sort((a,b)=>a[1].localeCompare(b[1],"fr"));$("#ago").innerHTML=`<option value="">Aller à une structure…</option>`+opts.map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join("");
 $("#ago").onchange=e=>{if(e.target.value)goTo(e.target.value)};
 $$("#aquick [data-q]").forEach(b=>b.onclick=()=>goTo(b.dataset.q));
 ["ax","co","sa"].forEach(bindView);new ResizeObserver(()=>renderAll()).observe($("#agrid"));
 setVol("atlas").then(()=>goTo("144G"))}

/* ---------- Angio-IRM réelle ---------- */
function initMRA(){const box=$("#mrabox");if(!box||box.dataset.ok)return;box.dataset.ok=1;
 const cv=$("#mrarot"),sl=$("#mraang");let sprite=null,fr=0,auto=true;
 loadImg("data/mra_rot.jpg").then(i=>{sprite=i;draw()});
 function draw(){if(!sprite)return;const W=cv.clientWidth,H=Math.round(W*120/205),dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";
  const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);const r=Math.floor(fr/6),c=fr%6;x.drawImage(sprite,c*205,r*120,205,120,0,0,W,H);
  x.font='700 12px "Source Sans 3",sans-serif';x.fillStyle="#ffd166";x.fillText(`${fr*10}°`,8,16)}
 sl.oninput=e=>{auto=false;fr=+e.target.value;draw()};
 let last=0;(function tick(t){if(auto&&t-last>140&&!document.hidden&&box.offsetParent){fr=(fr+1)%36;sl.value=fr;draw();last=t}requestAnimationFrame(tick)})(0);
 cv.addEventListener("pointerdown",()=>{auto=!auto});new ResizeObserver(draw).observe(cv)}

/* ---------- Crâne 3D (vrai scanner) ---------- */
const LM=[
["selle",[3,-10,-22],"Selle turcique","Base · étage moyen","Loge l'<b>hypophyse</b>, sous le chiasma. Adénome : <b>hémianopsie bitemporale</b> ; apoplexie hypophysaire (céphalée brutale, troubles visuels, insuffisance surrénale aiguë). De chaque côté : <b>sinus caverneux</b> (ACI, III, IV, V1, V2, VI).","endo"],
["clivus",[3,-30,-32],"Clivus","Base · étage postérieur","Le <b>tronc basilaire</b> et le pont reposent dessus. Le <b>VI</b> monte le long du clivus : paralysie du VI = signe non localisateur d'HTIC. Chordome.","endo"],
["fmag",[8,-62,-46],"Foramen magnum","Base · étage postérieur","Passage du <b>bulbe</b>, des <b>artères vertébrales</b>, des racines spinales du XI. <b>Engagement des amygdales cérébelleuses</b> : torticolis, troubles respiratoires, arrêt cardio-respiratoire ; jamais de PL devant une HTIC avec effet de masse. Malformation de Chiari I.","endo"],
["fa",[22,41,-17],"Étage antérieur","Fosse crânienne antérieure","Lobes frontaux, sur le toit des orbites. Au milieu : <b>lame criblée</b> de l'ethmoïde (nerfs olfactifs). Fracture : <b>rhinorrhée de LCR</b>, anosmie, risque de méningite à pneumocoque, ecchymose en lunettes.","endo"],
["fm",[40,-6,-36],"Étage moyen","Fosse crânienne moyenne","Lobes temporaux. Foramens : fissure orbitaire supérieure (III, IV, V1, VI), <b>rond</b> (V2), <b>ovale</b> (V3), <b>épineux</b> (artère méningée moyenne). Fracture temporale : <b>hématome extradural</b>.","endo"],
["roch",[40.6,-29,-21],"Rocher","Os temporal : pyramide pétreuse","Sa crête sépare les fosses moyenne et postérieure (insertion de la tente du cervelet). Contient l'oreille interne et le <b>méat acoustique interne</b> (VII, VIII). Fracture du rocher : <b>paralysie faciale périphérique</b>, otorragie, surdité, vertige. Pointe du rocher : VI (syndrome de Gradenigo).","endo"],
["fp",[37,-56,-40],"Étage postérieur","Fosse crânienne postérieure","Cervelet, pont, bulbe, 4e ventricule ; gouttières des sinus transverse et sigmoïde jusqu'au <b>foramen jugulaire</b> (IX, X, XI, veine jugulaire interne). Une lésion expansive ici comprime le 4e ventricule : hydrocéphalie.","endo"],
["sphen",[3,4,-32],"Sinus sphénoïdal","Sous la selle","Voie d'abord <b>transsphénoïdale</b> des adénomes hypophysaires. Sinusite sphénoïdale : céphalée rétro-orbitaire, thrombose du sinus caverneux.","endo"],
["sfront",[-4,67,-22],"Sinus frontal","Os frontal","Sinusite frontale compliquée : <b>empyème sous-dural</b>, abcès cérébral frontal, thrombose veineuse.","ext"],
["orb",[32,48,-36],"Orbite","Face","Au fond : <b>canal optique</b> (II, artère ophtalmique) et <b>fissure orbitaire supérieure</b> (III, IV, V1, VI). Syndrome de l'apex orbitaire : ophtalmoplégie + baisse d'acuité.","ext"],
["pter",[68,16,-14],"Ptérion","Face latérale","Jonction frontal-pariétal-temporal-sphénoïde, os le plus mince de la voûte, juste au-dessus de l'<b>artère méningée moyenne</b> : un choc ici donne l'<b>hématome extradural</b> (intervalle libre, mydriase homolatérale). Voie d'abord ptérionale des anévrismes.","ext"],
["mast",[61.6,-51.5,-54.4],"Mastoïde","Os temporal","Cellules aériques en continuité avec l'oreille moyenne : mastoïdite → <b>thrombose du sinus latéral</b>, abcès cérébelleux. Ecchymose rétro-auriculaire (<b>signe de Battle</b>) : fracture du rocher.","ext"],
["vertex",[4.8,-20.3,88.5],"Voûte (calvaria)","Sutures coronale, sagittale, lambdoïde","Os plats en trois couches (diploé). L'hématome extradural ne franchit pas les sutures ; le sous-dural, si. Sous la suture sagittale : sinus longitudinal supérieur.","ext"],
["occ",[5.3,-114,-10],"Écaille de l'occipital","Protubérance occipitale","En dedans de la protubérance : <b>torcular</b> (confluent des sinus). Fracture occipitale : contusions frontales et temporales par contrecoup.","ext"],
["c2",[3.7,-48.3,-95.2],"Rachis cervical haut","C1-C2","La dent de l'axis (C2) s'articule avec l'atlas (C1) juste sous le foramen magnum. Dissection vertébrale lors des manipulations cervicales.","ext"]];
const K={};
function initSkull(){const box=$("#sk3");if(!box||box.dataset.ok)return;box.dataset.ok=1;
 const go=()=>build().catch(e=>{console.error(e);box.innerHTML='<p class="note" style="padding:18px">La vue 3D n\'a pas pu démarrer (WebGL ou connexion).</p>'});
 if(window.THREE)go();else{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";s.onload=go;s.onerror=()=>box.innerHTML='<p class="note" style="padding:18px">Le moteur 3D n\'a pas pu se charger.</p>';document.head.appendChild(s)}}
async function build(){const T=THREE,box=$("#sk3");box.innerHTML='<p class="note" style="padding:18px">Chargement du crâne…</p>';
 const si=await loadImg("data/skull.png"),sc=document.createElement("canvas");sc.width=si.width;sc.height=si.height;const sx=sc.getContext("2d",{willReadFrequently:true});sx.drawImage(si,0,0);const px=sx.getImageData(0,0,sc.width,sc.height).data,u8=new Uint8Array(px.length/4);for(let i=0;i<u8.length;i++)u8[i]=px[i*4];const buf=u8.buffer;const h=new Float32Array(buf,0,8),nv=h[0],nf=h[1],lo=[h[2],h[3],h[4]],hi=[h[5],h[6],h[7]];
 const q=new Uint16Array(buf,32,nv*3),f=new Uint16Array(buf,32+nv*6,nf*3),pos=new Float32Array(nv*3);
 const map=(x,y,z)=>[-x,z,y]; /* RAS -> scène (gauche du patient en +X, haut en +Y, avant en +Z) */
 for(let i=0;i<nv;i++){const x=lo[0]+q[i*3]/65535*(hi[0]-lo[0]),y=lo[1]+q[i*3+1]/65535*(hi[1]-lo[1]),z=lo[2]+q[i*3+2]/65535*(hi[2]-lo[2]);const m=map(x,y,z);pos[i*3]=m[0];pos[i*3+1]=m[1];pos[i*3+2]=m[2]}
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setIndex(new T.BufferAttribute(new Uint32Array(f),1));geo.computeVertexNormals();
 box.innerHTML="";const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.localClippingEnabled=true;box.appendChild(R.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,1,2000);let dist=430;
 scene.add(new T.HemisphereLight(0xfff6e8,0x6b5a48,.75));const dl=new T.DirectionalLight(0xffffff,.65);dl.position.set(1,1.2,1.5);scene.add(dl);
 const clipL=new T.Plane(new T.Vector3(0,-1,0),3),clipSL=new T.Plane(new T.Vector3(-1,0,0),-4),clip=new T.Plane(),clipS=new T.Plane();
 const mat=new T.MeshStandardMaterial({color:0xe9dcc3,roughness:.72,metalness:0,side:T.DoubleSide,clippingPlanes:[],clipShadows:true});
 const mesh=new T.Mesh(geo,mat);const root=new T.Group(),inner=new T.Group();inner.add(mesh);root.add(inner);scene.add(root);
 inner.position.set(4,30,28);inner.rotation.z=.07;
 function planes(){root.updateMatrixWorld(true);clip.copy(clipL).applyMatrix4(inner.matrixWorld);clipS.copy(clipSL).applyMatrix4(inner.matrixWorld)}
 /* repères */
 const lay=document.createElement("div");lay.style.cssText="position:absolute;inset:0;pointer-events:none";box.appendChild(lay);box.style.position="relative";
 const pts=[];LM.forEach(([id,p,n,k,c,where])=>{[1,-1].forEach(sd=>{if(sd<0&&Math.abs(p[0])<12)return;const P=map(p[0]*sd,p[1],p[2]);const v=new T.Vector3(...P);
  const b=document.createElement("button");b.className="sklm";b.textContent=n+(Math.abs(p[0])<12?"":sd>0?" D":" G");b.style.pointerEvents="auto";b.onclick=()=>showLM(id,sd);lay.appendChild(b);pts.push({id,v,b,where,sd})})});
 const opt={cut:"none",lm:true};
 function showLM(id,sd){const l=LM.find(x=>x[0]===id);$("#skfiche").innerHTML=`<div class="k">${l[3]}</div><h4>${l[2]}${Math.abs(l[1][0])<12?"":sd>0?" droit(e)":" gauche"}</h4><div class="clin"><b>À retenir</b>${l[4]}</div><div class="ref">Crâne reconstruit à partir d'un vrai scanner · CEN, LiSA 2026</div>`;pts.forEach(p=>p.b.classList.toggle("on",p.id===id&&p.sd===sd))}
 const ray=new T.Raycaster(),tmp=new T.Vector3();let occT=0;
 function labels(full){const W=box.clientWidth,H=box.clientHeight;root.updateMatrixWorld();
  pts.forEach(p=>{const w=p.v.clone();inner.localToWorld(w);let vis=opt.lm;
   if(opt.cut==="base"&&p.where==="ext")vis=false;if(opt.cut==="none"&&p.where==="endo")vis=false;
   if(clipped(w))vis=false;
   tmp.copy(w).project(cam);if(tmp.z>1)vis=false;
   if(!full&&!vis)p.occ=false;if(vis&&full){const dir=w.clone().sub(cam.position);const d=dir.length();ray.set(cam.position,dir.normalize());ray.far=d-6;const hit=ray.intersectObject(mesh,false).find(i=>!clipped(i.point));p.occ=!!hit}
   p.b.style.display=vis&&!p.occ?"block":"none";p.b.style.left=((tmp.x+1)/2*W)+"px";p.b.style.top=((1-tmp.y)/2*H)+"px"})}
 function clipped(pt){return mat.clippingPlanes.some(pl=>pl.distanceToPoint(pt)<0)}
 let raf=0;function draw(full){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;planes();cam.position.set(0,0,dist);cam.lookAt(0,0,0);R.render(scene,cam);labels(false);clearTimeout(occT);occT=setTimeout(()=>labels(true),160)})}
 function size(){const W=box.clientWidth,H=box.clientHeight;R.setSize(W,H,false);R.domElement.style.width="100%";R.domElement.style.height="100%";cam.aspect=W/H;cam.updateProjectionMatrix();draw()}
 new ResizeObserver(size).observe(box);
 const el=R.domElement;el.style.touchAction="none";el.style.cursor="grab";let drag=null;
 el.addEventListener("pointerdown",e=>{drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId);el.style.cursor="grabbing"});
 el.addEventListener("pointermove",e=>{if(!drag)return;root.rotation.y+=(e.clientX-drag[0])*.01;root.rotation.x=Math.max(-1.6,Math.min(1.6,root.rotation.x+(e.clientY-drag[1])*.01));drag=[e.clientX,e.clientY];draw()});
 el.addEventListener("pointerup",()=>{drag=null;el.style.cursor="grab"});
 el.addEventListener("wheel",e=>{e.preventDefault();dist=Math.max(220,Math.min(900,dist*(e.deltaY>0?1.08:.92)));draw()},{passive:false});
 K.view=v=>{const V={face:[0,0],profil:[0,-Math.PI/2],dessus:[Math.PI/2,Math.PI],dessous:[-Math.PI/2,0],oblique:[.3,-.6],arriere:[0,Math.PI]}[v];root.rotation.set(V[0],V[1],0);draw()};
 K.cut=c=>{opt.cut=c;mat.clippingPlanes=c==="base"?[clip]:c==="sag"?[clipS]:[];if(c==="base")K.view("dessus");else if(c==="sag")root.rotation.set(0,-Math.PI/2,0);draw();$$("#skcut .pill").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c))};
 K.lm=b=>{opt.lm=b;draw()};
 size();K.view("oblique");showLM("pter",1)}
function initSkUI(){const sec=$('section[data-p="crane"]');if(!sec||sec.dataset.ok)return;sec.dataset.ok=1;
 $$("#skview [data-v]").forEach(b=>b.onclick=()=>K.view&&K.view(b.dataset.v));
 $$("#skcut [data-c]").forEach(b=>b.onclick=()=>K.cut&&K.cut(b.dataset.c));
 $("#sklm").onclick=e=>{const v=e.target.getAttribute("aria-pressed")!=="true";e.target.setAttribute("aria-pressed",v);K.lm&&K.lm(v)};initSkull()}

/* ---------- Activation à l'ouverture des onglets ---------- */
function check(){const a=$('section[data-p="atlas"]'),c=$('section[data-p="crane"]'),v=$('section[data-p="vasc"]');
 if(a&&!a.hidden)initAtlas();if(c&&!c.hidden)initSkUI();if(v&&!v.hidden)initMRA()}
new MutationObserver(check).observe(document.querySelector("main"),{attributes:true,subtree:true,attributeFilter:["hidden"]});check();
})();
