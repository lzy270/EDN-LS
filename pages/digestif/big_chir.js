/* Conf chir dig 14/12 : arbre complet du Collège, appendicite (356) + péritonite (357) */
(function(){
const N={
root:{q:"Par quoi commence la situation ?",help:"La conf couvre deux items liés : l'<b>appendicite</b> (356) et la <b>péritonite aiguë</b> (357). Toute douleur de FID (fosse iliaque droite) doit faire évoquer une appendicite.",o:[["Douleur de la fosse iliaque droite","item 356","ap"],["Douleur avec défense ou contracture généralisée","item 357","pe"],["Appendicite sur un terrain particulier","enfant, sujet âgé, grossesse, position atypique","tp"]]},

/* ---------- APPENDICITE ---------- */
ap:{q:"Est-ce une femme en âge de procréer ?",help:"Chez la femme jeune, <b>toujours éliminer une cause gynécologique</b> : <b>β-hCG</b> systématique, ± échographie pelvienne.",o:[["Oui","","apf"],["Non (homme, femme ménopausée)","","ap2"]]},
apf:{q:"β-hCG et orientation gynécologique ?",help:"<ul><li>β-hCG positifs + douleur pelvienne = GEU (grossesse extra-utérine) jusqu'à preuve du contraire</li><li>Leucorrhées, douleur à la mobilisation utérine, fièvre = IGH (infection génitale haute)</li><li>Douleur brutale + vomissements, masse latéro-utérine = torsion d'annexe</li></ul>",o:[["β-hCG positifs","","L_geu"],["Leucorrhées, douleur à la mobilisation utérine","","L_igh"],["Douleur brutale, vomissements, masse annexielle","","L_tor"],["β-hCG négatifs, examen gynéco normal","","ap2"]]},
ap2:{q:"Y a-t-il une péritonite généralisée ou un sepsis ?",help:"Défense ou contracture <b>généralisée</b>, T° &gt; 38 °C ou &lt; 36 °C, FC &gt; 90/min, FR &gt; 20/min, hypotension, marbrures.",o:[["Oui","défense diffuse, sepsis","L_ppa"],["Non, douleur localisée en FID","","ap3"]]},
ap3:{q:"Que donnent la clinique et la biologie ?",help:"Bilan : <b>NFS, CRP</b>, ionogramme, créatinine, hémostase, <b>BU</b> (bandelette urinaire). Appendicite <b>très peu probable</b> si : <b>pas de défense en FID ET GB &lt; 10 000/mm³ ET CRP &lt; 8 mg/L</b>. Les scores (Alvarado, AIR) orientent, ils ne posent pas le diagnostic.",o:[["Pas de défense, GB < 10 000, CRP < 8","","L_peu"],["BU : hématurie, douleur lombaire irradiant aux OGE","","L_cn"],["Défense en FID et/ou syndrome inflammatoire","","ap4"]]},
ap4:{q:"Que montre l'imagerie ?",help:"<b>Adulte : scanner abdomino-pelvien injecté</b> (référence). <b>Enfant, femme jeune mince : échographie</b>. Grossesse : écho puis IRM. L'imagerie est <b>indispensable</b> : le diagnostic n'est jamais clinique seul.",o:[["Appendice > 6 mm, infiltration de la graisse, pas de collection","","L_anc"],["Collection péri-appendiculaire","","L_abc"],["Masse inflammatoire mal limitée, douleur depuis > 5 jours","","L_pla"],["Appendice normal","","ap5"]]},
ap5:{q:"Appendice normal : qu'est-ce qu'on voit d'autre ?",o:[["Adénopathies mésentériques (enfant, ado)","","L_ade"],["Épaississement de la dernière anse iléale","","L_ile"],["Diverticule inflammatoire sur l'iléon","","L_mec"]]},

L_geu:{c:"r",t:"Grossesse extra-utérine",s:"Urgence gynécologique · rang A",x:[
 {h:"🔎 Diagnostic",i:["<b>β-hCG positifs</b> + douleur pelvienne ± métrorragies","<b>Échographie endovaginale</b> : utérus vide, masse latéro-utérine, épanchement du Douglas"]},
 {h:"🚨 Gravité",i:["<b>Rupture</b> : choc hémorragique, défense, hémopéritoine → <b>cœlioscopie en urgence</b>"]},
 {h:"✋ Conduite",i:["Avis gynécologique ; méthotrexate si critères (stable, β-hCG bas), sinon cœlioscopie","Groupe, Rhésus, RAI ; immunoglobulines anti-D si Rhésus négatif"]}],
 tip:"Femme jeune + douleur de FID : β-hCG AVANT le scanner."},
L_igh:{c:"v",t:"Infection génitale haute (salpingite)",s:"Diagnostic différentiel · rang A",x:[
 {h:"🔎 Arguments",i:["Leucorrhées, métrorragies, fièvre, douleur <b>bilatérale</b>","<b>Douleur à la mobilisation utérine</b> au TV (toucher vaginal)"]},
 {h:"✋ Conduite",i:["Prélèvements vaginaux et endocervicaux (chlamydia, gonocoque), échographie pelvienne","Antibiothérapie : <b>ceftriaxone + doxycycline + métronidazole</b> ; traiter le partenaire"]}]},
L_tor:{c:"r",t:"Torsion d'annexe",s:"Urgence chirurgicale gynécologique",x:[
 {h:"🔎 Arguments",i:["Douleur <b>brutale</b>, latéralisée, <b>vomissements</b>","Masse latéro-utérine (kyste) à l'échographie, doppler parfois normal"]},
 {h:"✋ Conduite",i:["<b>Cœlioscopie en urgence</b> : détorsion, conserver l'ovaire"]}]},
L_peu:{c:"g",t:"Appendicite très peu probable",s:"Pas de défense + GB < 10 000 + CRP < 8",x:[
 {h:"🧪 Pourquoi",i:["Cette association a une excellente <b>valeur prédictive négative</b>"]},
 {h:"✋ Conduite",i:["Retour à domicile avec antalgiques et <b>consignes de reconsultation</b> (fièvre, aggravation)","Réévaluation clinique à 12-24 h si doute"]}]},
L_cn:{c:"v",t:"Colique néphrétique droite",s:"Diagnostic différentiel",x:[
 {h:"🔎 Arguments",i:["Douleur lombaire brutale irradiant aux organes génitaux, agitation","<b>BU : hématurie</b> ; leucocyturie et fièvre si pyélonéphrite (urgence : obstacle infecté)"]},
 {h:"✋ Conduite",i:["Scanner sans injection (calcul) ; <b>AINS</b> en 1re intention","Fièvre + obstacle = drainage urinaire en urgence"]}]},
L_anc:{c:"o",t:"Appendicite aiguë non compliquée",s:"Item 356 · rang A",x:[
 {h:"🔎 Clinique",i:["Douleur <b>péri-ombilicale qui migre en FID</b>, nausées, fébricule","Défense au <b>point de McBurney</b> ; <b>Blumberg</b> (décompression), <b>Rovsing</b> (palper la FIG → douleur en FID), <b>psoïtis</b>, TR douloureux à droite"]},
 {h:"🔪 Traitement standard",i:["<b>Appendicectomie cœlioscopique dans les 24 h</b> : pas d'urgence « immédiate » la nuit","Antibioprophylaxie peropératoire (amoxicilline-acide clavulanique), <b>pas d'antibiotique après</b>","<b>Anatomopathologie systématique</b> de la pièce (tumeur neuroendocrine, mucocèle)"]},
 {h:"💊 Alternative (Collège)",i:["Antibiothérapie seule chez l'adulte informé, sans stercolithe : ~ 30 % de récidive à 5 ans"]}],
 tip:"Le diagnostic n'est jamais clinique seul : bio + imagerie avant le bloc, même chez l'homme jeune."},
L_ppa:{c:"r",t:"Péritonite appendiculaire",s:"Appendicite compliquée · urgence chirurgicale",x:[
 {h:"🔎 Tableau",i:["Douleur de FID puis <b>diffuse</b>, <b>défense généralisée</b>, fièvre élevée, tachycardie","Chez la femme : β-hCG même ici"]},
 {h:"🚑 Aux urgences",i:["<b>Voie veineuse, monitorage</b>, remplissage, correction hydro-électrolytique, antalgie, <b>à jeun</b>","<b>Antibiothérapie probabiliste IV préopératoire</b> : <b>amoxicilline-acide clavulanique + aminoside</b>, ou <b>C3G + métronidazole</b> ; allergie : ciprofloxacine + métronidazole + aminoside","Préparation chirurgicale + avis anesthésique"]},
 {h:"🔪 Bloc",i:["<b>Appendicectomie en urgence</b>, prélèvements, <b>toilette péritonéale</b>","Antibiotiques ~ <b>4 jours</b> si foyer contrôlé"]}]},
L_abc:{c:"o",t:"Abcès appendiculaire",s:"Appendicite compliquée localisée",x:[
 {h:"🔎 Imagerie",i:["Collection péri-appendiculaire au scanner"]},
 {h:"✋ Conduite",i:["Antibiothérapie IV + <b>drainage percutané radioguidé</b> si collection &gt; 3-4 cm","Appendicectomie d'emblée ou différée selon l'équipe"]}]},
L_pla:{c:"o",t:"Plastron appendiculaire",s:"Masse inflammatoire, évolution > 5 jours",x:[
 {h:"🔎 Clinique",i:["Empâtement douloureux et fixé de la FID, fièvre, douleur ancienne"]},
 {h:"✋ Conduite",i:["<b>Antibiothérapie seule</b> (pas de chirurgie d'emblée : dissection hémorragique)","Appendicectomie <b>différée à 3-6 mois</b> discutée","<b>Coloscopie</b> à distance après 40-50 ans : éliminer un cancer du côlon droit"]}]},
L_ade:{c:"v",t:"Adénolymphite mésentérique",s:"Différentiel typique de l'enfant",x:[
 {h:"🔎 Arguments",i:["Enfant, souvent après une <b>rhinopharyngite</b>, fièvre, douleur moins localisée","Écho : <b>adénopathies mésentériques</b>, appendice normal"]},
 {h:"✋ Conduite",i:["Antalgiques, surveillance clinique ; pas de chirurgie"]}]},
L_ile:{c:"v",t:"Iléite terminale",s:"Crohn ou Yersinia",x:[
 {h:"🔎 Arguments",i:["Diarrhée, douleur de FID ; épaississement de l'iléon terminal"]},
 {h:"✋ Conduite",i:["Coprocultures, sérologie <i>Yersinia</i>","Suspicion de <b>Crohn</b> : entéro-IRM, iléocoloscopie avec biopsies"]}]},
L_mec:{c:"v",t:"Diverticulite de Meckel",s:"Mime une appendicite",x:[
 {h:"🔎 Repères",i:["Diverticule de l'iléon, règle des 2 : 2 % de la population, à ~ 60 cm de la valvule, muqueuse gastrique ectopique possible"]},
 {h:"✋ Conduite",i:["Résection chirurgicale du diverticule"]}]},

/* ---------- TERRAINS ---------- */
tp:{q:"Quel terrain ou quelle forme ?",o:[["Enfant","","L_enf"],["Sujet âgé","","L_age"],["Femme enceinte","","L_gro"],["Position atypique de l'appendice","","tpos"]]},
tpos:{q:"Quelle présentation ?",help:"Les variations anatomiques donnent les formes atypiques.",o:[["Douleur lombaire, psoïtis","","L_rc"],["Signes urinaires ou rectaux, TR douloureux","","L_pel"],["Douleur de l'hypocondre droit","","L_sh"],["Occlusion fébrile","","L_mc"]]},
L_enf:{c:"p",t:"Appendicite de l'enfant",s:"Enfant ≠ adulte",x:[
 {h:"📌 Particularités",i:["Exceptionnelle chez le <b>nourrisson</b> (avant 3 ans), fréquente chez l'enfant","Diagnostic <b>plus difficile</b> que chez l'adulte, <b>perforation plus fréquente</b>"]},
 {h:"🔎 Démarche",i:["<b>Échographie</b> en 1re intention","DD typique : <b>adénolymphite mésentérique</b>"]}]},
L_age:{c:"p",t:"Appendicite du sujet âgé",s:"Piège diagnostique",x:[
 {h:"📌 Particularités",i:["Présentation <b>souvent atypique</b> : pseudo-occlusive, pseudo-tumorale, peu de fièvre","Diagnostic tardif, plus de formes compliquées, <b>mortalité plus élevée</b>"]},
 {h:"🔎 Démarche",i:["Scanner injecté ; éliminer un <b>cancer du cæcum</b> (coloscopie à distance)"]}]},
L_gro:{c:"p",t:"Appendicite pendant la grossesse",s:"1re urgence chirurgicale non obstétricale",x:[
 {h:"📌 Particularités",i:["Douleur <b>plus haute</b> au 3e trimestre (l'utérus refoule l'appendice)","Hyperleucocytose physiologique : la biologie aide moins"]},
 {h:"🔎 Démarche",i:["<b>Échographie puis IRM</b> sans injection"]},
 {h:"🔪 Traitement",i:["<b>Grossesse ≠ contre-indication</b> : appendicectomie (cœlioscopie possible) si le diagnostic est confirmé","Un retard expose à la perforation : risque de perte fœtale"]}]},
L_rc:{c:"p",t:"Appendice rétro-cæcal",s:"Position atypique",x:[{h:"🔎 Tableau",i:["Douleur <b>lombaire</b> ou du flanc droit, <b>psoïtis</b> (douleur à l'extension de hanche)","Défense antérieure discrète"]}]},
L_pel:{c:"p",t:"Appendice pelvien",s:"Position atypique",x:[{h:"🔎 Tableau",i:["<b>Signes urinaires</b> (dysurie, pollakiurie) ou <b>rectaux</b> (ténesme, diarrhée)","<b>TR douloureux</b> à droite, peu de défense abdominale"]}]},
L_sh:{c:"p",t:"Appendice sous-hépatique",s:"Position atypique",x:[{h:"🔎 Tableau",i:["Tableau <b>pseudo-biliaire</b> (cholécystite) : douleur de l'hypocondre droit"]}]},
L_mc:{c:"p",t:"Appendice méso-cœliaque",s:"Position atypique",x:[{h:"🔎 Tableau",i:["<b>Occlusion fébrile du grêle</b> : vomissements, arrêt des matières et des gaz, fièvre"]}]},

/* ---------- PÉRITONITE ---------- */
pe:{q:"Y a-t-il des signes de choc ou de défaillance d'organe ?",help:"Défaillances : hypotension, marbrures, oligurie, confusion, hypoxémie, créatinine &gt; 176 µmol/L, thrombopénie, <b>lactates &gt; 4 mmol/L</b>. Fièvre ou hyperleucocytose isolées ne suffisent pas.",o:[["Oui : hypotension, lactates élevés, confusion","","L_cho"],["Non","patient stable","pe2"]]},
pe2:{q:"Quel est le contexte ?",help:"<b>Classification de Hambourg</b> : primaire (sans perforation), secondaire (perforation digestive, la plus fréquente), tertiaire (persistante après traitement).",o:[["Cirrhose avec ascite, pas de perforation","primaire","L_isl"],["Quelques jours après une chirurgie digestive","secondaire postopératoire","L_pop"],["Infection qui persiste après un 1er traitement","tertiaire","L_ter"],["Sujet âgé, corticoïdes, immunodéprimé : signes frustes","","L_ast"],["Péritonite communautaire","secondaire","pe3"]]},
pe3:{q:"Quel est le tableau, et que montre le scanner injecté ?",help:"<b>Le diagnostic est clinique.</b> Le scanner abdomino-pelvien injecté (référence chez l'adulte, écho chez l'enfant) cherche la <b>cause</b> et prépare la chirurgie ; il ne doit <b>jamais retarder</b> le bloc. Pneumopéritoine = <b>perforation d'un organe creux</b>.",o:[["Douleur épigastrique brutale « en coup de poignard », pneumopéritoine","","L_ulc"],["Douleur de FIG, sigmoïde perforé, épanchement","","L_div"],["Douleur partie de la FID, appendice perforé","","L_ppa"],["Pas de pneumopéritoine : lipase > 3 N","","L_pa"],["Douleur intense, ventre souple au début, terrain vasculaire","","L_ism"]]},

L_cho:{c:"r",t:"Péritonite avec choc septique",s:"Réanimation + antibiotiques + bloc, sans attendre",x:[
 {h:"🚨 Définition",i:["<b>Choc septique</b> : sepsis + vasopresseurs pour une PAM (pression artérielle moyenne) ≥ 65 mmHg + lactates &gt; 2 mmol/L malgré un remplissage adapté"]},
 {h:"🚑 Tout de suite (3 mesures)",i:["<b>Voies veineuses + remplissage</b> (cristalloïdes), noradrénaline si besoin","<b>Évaluer et traiter les défaillances</b> (oxygène, monitorage, réanimation)","<b>Antibiothérapie probabiliste IV</b> après hémocultures, sans les attendre"]},
 {h:"🔪 Chirurgie",i:["Patient instable : <b>bloc sans scanner</b>","Exploration, <b>prélèvements</b>, <b>contrôle du foyer</b>, <b>toilette péritonéale</b>","Stratégie courte si instable (stomie plutôt qu'anastomose)"]}],
 tip:"La réanimation accompagne la préparation au bloc : on ne retarde pas la chirurgie pour normaliser la biologie."},
L_isl:{c:"bl",t:"Péritonite primaire : infection du liquide d'ascite",s:"Hambourg primaire · traitement médical",x:[
 {h:"🔎 Diagnostic",i:["Ponction d'ascite : <b>PNN &gt; 250/mm³</b>, liquide en flacons d'hémocultures","Germe unique (entérobactérie, souvent <i>E. coli</i>)"]},
 {h:"💊 Traitement",i:["<b>Céfotaxime</b> (C3G) IV + <b>albumine</b> (1,5 g/kg à J1, 1 g/kg à J3)","<b>Pas de chirurgie</b>","Prophylaxie secondaire ensuite (norfloxacine ou équivalent)"]}],
 tip:"Plusieurs germes ou pneumopéritoine chez un cirrhotique : pense à une péritonite secondaire (perforation)."},
L_pop:{c:"r",t:"Péritonite postopératoire",s:"Secondaire · nosocomiale",x:[
 {h:"🔎 Diagnostic",i:["Souvent <b>fistule anastomotique</b>, entre J3 et J7","Signes <b>frustes</b> (patient sous antalgiques) : fièvre, iléus prolongé, défaillance d'organe inexpliquée, confusion","Scanner injecté"]},
 {h:"💊 Antibiotiques",i:["Germes résistants : <b>pipéracilline-tazobactam ± amikacine</b>, <b>± antifongique</b> (échinocandine) si facteurs de risque"]},
 {h:"🔪 Traitement",i:["<b>Réintervention</b> (démontage, stomie, drainage) ou drainage radiologique si collection localisée"]}]},
L_ter:{c:"r",t:"Péritonite tertiaire",s:"Hambourg tertiaire",x:[
 {h:"🔎 Définition",i:["Infection intra-abdominale <b>persistante ou récidivante</b> après une 1re infection documentée et traitée"]},
 {h:"✋ Conduite",i:["Germes résistants, levures (<i>Candida</i>), entérocoques : antibiothérapie élargie + antifongique","Drainage, réanimation ; pronostic sombre"]}]},
L_ast:{c:"p",t:"Péritonite asthénique",s:"Forme pauci-symptomatique",x:[
 {h:"📌 Terrain",i:["<b>Âge élevé</b>, <b>immunodépression</b>, corticoïdes, <b>dénutrition majeure</b>, <b>antibiothérapie préalable</b>"]},
 {h:"🔎 Démarche",i:["Défense discrète, pas de contracture, fièvre absente : des signes peu marqués <b>n'éliminent pas</b> une péritonite","Scanner injecté largement, chercher les défaillances d'organe"]}]},
L_ulc:{c:"r",t:"Perforation d'ulcère gastro-duodénal",s:"Péritonite secondaire · rang A",x:[
 {h:"🔎 Arguments",i:["Douleur épigastrique <b>brutale</b>, maximale d'emblée, « <b>en coup de poignard</b> », puis <b>contracture</b>","Facteurs de risque : <b>tabac</b>, <b>AINS</b>, aspirine, corticoïdes, <b>antécédent d'ulcère</b>, <b>arrêt des IPP</b>","<i>H. pylori</i> éradiqué = protecteur (pas un facteur de risque)","Scanner : <b>pneumopéritoine</b>"]},
 {h:"🔪 Traitement",i:["Réanimation + antibiotiques IV (amoxicilline-acide clavulanique + gentamicine, ou ceftriaxone + métronidazole, ~ 4 jours)","<b>Cœlioscopie</b> : <b>suture</b> de la perforation ± épiplooplastie, <b>lavage abondant</b>, prélèvements","<b>IPP IV</b>, SNG (sonde nasogastrique)","Rang B : méthode de Taylor (aspiration + IPP, sans chirurgie) si vu tôt, à jeun, stable, sans péritonite diffuse"]},
 {h:"🔁 Après",i:["Recherche et <b>éradication de <i>H. pylori</i></b>, arrêt AINS et tabac","Ulcère <b>gastrique</b> : endoscopie de contrôle avec <b>biopsies</b> (cancer)"]}]},
L_div:{c:"r",t:"Diverticulite sigmoïdienne perforée",s:"Péritonite secondaire",x:[
 {h:"🔎 Arguments",i:["Douleur de FIG, fièvre, sujet de plus de 50 ans ; scanner : sigmoïde épaissi, diverticules, épanchement ± pneumopéritoine","Hinchey III = péritonite <b>purulente</b> ; Hinchey IV = <b>stercorale</b> (la plus grave)"]},
 {h:"🔪 Traitement",i:["Réanimation + antibiotiques IV","<b>Résection sigmoïdienne</b> : <b>intervention de Hartmann</b> (colostomie, rétablissement différé) si péritonite stercorale ou patient grave ; sinon résection-anastomose ± stomie de protection","Coloscopie à distance (cancer)"]}]},
L_pa:{c:"v",t:"Pancréatite aiguë",s:"Diagnostic différentiel",x:[
 {h:"🔎 Arguments",i:["Douleur épigastrique transfixiante, <b>lipase &gt; 3 N</b>","Pas de pneumopéritoine"]},
 {h:"✋ Conduite",i:["Traitement <b>médical</b> (réhydratation, antalgie) ; scanner à 72-96 h pour la gravité","Cause : lithiase biliaire, alcool"]}]},
L_ism:{c:"v",t:"Ischémie mésentérique aiguë",s:"Diagnostic différentiel urgent",x:[
 {h:"🔎 Arguments",i:["Douleur <b>intense</b> contrastant avec un abdomen <b>souple</b> au début, terrain cardiovasculaire, FA (fibrillation atriale)","<b>Angioscanner</b> ; lactates élevés (tardifs)"]},
 {h:"✋ Conduite",i:["Anticoagulation, revascularisation en urgence, résection si nécrose (péritonite)"]}]}
};
const RX={L_geu:"β-hCG + échographie endovaginale · avis gynéco, cœlioscopie si rupture",L_igh:"Prélèvements · ceftriaxone + doxycycline + métronidazole",L_tor:"Cœlioscopie en urgence pour détorsion",L_peu:"Retour à domicile avec consignes · réévaluation à 12-24 h",L_cn:"Scanner sans injection · AINS · drainage si fièvre",L_anc:"Appendicectomie cœlioscopique dans les 24 h · anapath",L_ppa:"Réanimation, ATB IV, appendicectomie en urgence + toilette",L_abc:"ATB IV + drainage percutané radioguidé",L_pla:"Antibiothérapie seule, appendicectomie différée à 3-6 mois",L_ade:"Antalgiques, surveillance, pas de chirurgie",L_ile:"Coprocultures, sérologie Yersinia · iléocoloscopie si Crohn",L_mec:"Résection chirurgicale du diverticule",L_enf:"Échographie en 1re intention · penser adénolymphite",L_age:"Scanner injecté · penser cancer du cæcum",L_gro:"Écho puis IRM · appendicectomie si diagnostic confirmé",L_rc:"Chercher le psoïtis et la douleur lombaire",L_pel:"Toucher rectal · signes urinaires ou rectaux",L_sh:"Tableau pseudo-biliaire : scanner",L_mc:"Tableau d'occlusion fébrile : scanner",L_cho:"Remplissage, défaillances, ATB IV, bloc sans scanner",L_isl:"Céfotaxime + albumine · pas de chirurgie",L_pop:"Pipéracilline-tazobactam ± amikacine ± antifongique · réintervention",L_ter:"ATB élargie + antifongique, drainage",L_ast:"Scanner large : des signes frustes n'éliminent rien",L_ulc:"Réanimation, ATB, cœlioscopie avec suture + lavage, IPP",L_div:"Réanimation, ATB, résection sigmoïdienne (Hartmann si stercorale)",L_pa:"Traitement médical · scanner à 72-96 h",L_ism:"Angioscanner · anticoagulation + revascularisation"};
const GRP=[["L_geu","L_igh","L_tor"],["L_peu","L_cn","L_anc"],["L_anc","L_ppa","L_abc","L_pla"],["L_ade","L_ile","L_mec"],["L_enf","L_age","L_gro"],["L_rc","L_pel","L_sh","L_mc"],["L_cho","L_isl","L_pop","L_ter","L_ast"],["L_ulc","L_div","L_ppa","L_pa","L_ism"]];
const EXTRA=["Surveillance simple sans imagerie","Antalgiques et retour à domicile","Laparotomie exploratrice sans réanimation préalable"];
const CASES=[
{v:"<b>M. Jeckson</b>, 25 ans, douleur péri-ombilicale depuis hier, migrée en FID, nausées, 38 °C. Défense en FID. GB 13 500, CRP 45, BU négative. Scanner : appendice de 10 mm, infiltration de la graisse, pas de collection. <i>(conf)</i>",p:["root","ap","ap2","ap3","ap4","L_anc"]},
{v:"<b>Mme Britny Spirs</b>, 23 ans, douleur péri-ombilicale migrée en FID depuis 48 h, puis diffuse depuis 12 h. T° 39,2 °C, FC 115, TA 105/65, FR 22. Défense généralisée. β-hCG négatifs, examen gynécologique normal. <i>(conf)</i>",p:["root","ap","apf","ap2","L_ppa"]},
{v:"<b>M. Martin</b>, 55 ans, ATCD d'ulcère gastrique, tabac 20 PA. Douleur épigastrique brutale « en coup de poignard ». FC 110, TA 95/60 qui remonte après remplissage, lactates normaux. Scanner : pneumopéritoine. <i>(conf)</i>",p:["root","pe","pe2","pe3","L_ulc"]},
{v:"Mme A., 28 ans, douleur de FID depuis 6 h, petites métrorragies, retard de règles. TA 90/55, FC 120. <b>β-hCG positifs</b>.",p:["root","ap","apf","L_geu"]},
{v:"Mme B., 21 ans, douleur pelvienne bilatérale, fièvre 38,5 °C, <b>leucorrhées</b>, douleur à la <b>mobilisation utérine</b>. β-hCG négatifs.",p:["root","ap","apf","L_igh"]},
{v:"M. C., 30 ans, douleur de FID depuis 8 h, apyrétique. Pas de défense. <b>GB 7 800, CRP 4</b>. BU négative.",p:["root","ap","ap2","ap3","L_peu"]},
{v:"M. D., 40 ans, douleur brutale du flanc droit irradiant vers les bourses, agité, ne trouve pas de position. <b>BU : hématurie</b>.",p:["root","ap","ap2","ap3","L_cn"]},
{v:"M. E., 35 ans, douleur de FID depuis 4 jours, 38,8 °C, défense. Scanner : <b>collection de 5 cm</b> au contact d'un appendice perforé.",p:["root","ap","ap2","ap3","ap4","L_abc"]},
{v:"M. F., 62 ans, douleur de FID depuis 8 jours, fébricule. Empâtement douloureux et fixé de la FID. Scanner : <b>masse inflammatoire mal limitée</b>, sans collection drainable.",p:["root","ap","ap2","ap3","ap4","L_pla"]},
{v:"Théo, 9 ans, rhinopharyngite la semaine dernière, fièvre 38,5 °C, douleur abdominale diffuse. Échographie : <b>appendice normal</b>, nombreuses <b>adénopathies mésentériques</b>.",p:["root","ap","ap2","ap3","ap4","ap5","L_ade"]},
{v:"Mme G., 24 ans, diarrhée depuis 3 mois, −5 kg, douleur et défense de FID, CRP 35. β-hCG négatifs, examen gynécologique normal. Scanner : appendice normal, <b>épaississement de l'iléon terminal</b>.",p:["root","ap","apf","ap2","ap3","ap4","ap5","L_ile"]},
{v:"Mme H., 26 ans, <b>enceinte de 28 SA</b>, douleur du flanc droit, 38 °C, nausées. Que retenir sur ce terrain ?",p:["root","tp","L_gro"]},
{v:"Mme I., 84 ans, vomissements, ballonnement, arrêt des gaz depuis 2 jours, apyrétique, douleur peu localisée. Que retenir sur ce terrain ?",p:["root","tp","L_age"]},
{v:"M. J., 30 ans, fièvre, <b>dysurie et pollakiurie</b>, ténesme ; peu de défense abdominale mais <b>TR très douloureux à droite</b>. BU négative.",p:["root","tp","tpos","L_pel"]},
{v:"M. K., 45 ans, fièvre et <b>douleur de l'hypocondre droit</b> ; échographie : vésicule normale, pas de calcul.",p:["root","tp","tpos","L_sh"]},
{v:"M. L., 70 ans, ulcère perforé, TA 75/40 <b>malgré 2 L de remplissage</b>, lactates 5 mmol/L, confus.",p:["root","pe","L_cho"]},
{v:"M. M., 58 ans, <b>cirrhose alcoolique</b> avec ascite, douleur abdominale diffuse, 38 °C. Ponction : <b>PNN 800/mm³</b>, un seul germe, pas de pneumopéritoine.",p:["root","pe","pe2","L_isl"]},
{v:"Mme N., 65 ans, <b>J5 d'une colectomie</b> gauche : fièvre, iléus qui ne se lève pas, confusion. Scanner : épanchement et bulles au contact de l'anastomose.",p:["root","pe","pe2","L_pop"]},
{v:"Mme O., 82 ans, sous <b>corticoïdes</b> au long cours : fatigue, abdomen à peine sensible, apyrétique, mais lactates à 3 et créatinine qui monte.",p:["root","pe","pe2","L_ast"]},
{v:"M. P., 68 ans, diverticulose connue : douleur de FIG depuis 3 jours puis diffuse, contracture. Scanner : sigmoïde perforé, <b>épanchement avec matières</b>, pneumopéritoine. TA stable.",p:["root","pe","pe2","pe3","L_div"]},
{v:"M. Q., 50 ans, alcool : douleur épigastrique transfixiante, défense épigastrique. <b>Lipase 12 N</b>. Scanner : pas de pneumopéritoine.",p:["root","pe","pe2","pe3","L_pa"]},
{v:"Mme R., 78 ans, <b>fibrillation atriale</b> sans anticoagulant : douleur abdominale atroce depuis 3 h, abdomen <b>souple</b>, lactates élevés.",p:["root","pe","pe2","pe3","L_ism"]}
];
window.BIG=window.BIG||{};
window.BIG["Chir dig · 14/12"]={u:"dig",title:"Conf chir dig 14/12 · arbre du Collège",sub:"Item 356 (appendicite de l'enfant et de l'adulte) · 357 (péritonite aiguë) · tous les cas du Collège + ceux de la conf",src:"Sources : conf chir dig du 14/12 (Wooclap IHGNINK et OJXBAPS) · Collège de chirurgie viscérale et digestive 2025 · LiSA items 356-357. « (conf) » = cas de la conférence ; les autres sont construits sur le modèle des dossiers EDN.",N,RX,GRP,EXTRA,CASES};
})();
