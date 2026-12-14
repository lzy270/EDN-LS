/* Conf HGE 1 portée depuis sa page à part */
(function(){

const BIL1=`<ul><li><b>Bilirubine totale et conjuguée</b> (non conjuguée si &gt; 70 % du total)</li><li><b>ASAT, ALAT, GGT, PAL</b></li><li><b>NFS-plaquettes</b></li><li><b>Échographie hépatobiliaire</b> : voies biliaires dilatées ?</li></ul>`;
const ASPUNC=`<ul><li><b>Ponction exploratrice</b> devant toute ascite, <b>en urgence</b> si cirrhose ou suspicion d'infection</li><li>Fosse iliaque gauche, en pleine matité (1/3 externe ombilic – épine iliaque antéro-supérieure)</li><li><b>Protides</b> (seuil 25 g/L) + <b>gradient d'albumine</b> sérum − ascite (seuil 11 g/L)</li><li><b>PNN</b> (décompte, systématique), ascite en <b>flacons d'hémocultures</b>, cytologie si doute néoplasique</li><li>Liquide hémorragique : hématocrite (&lt; 1 % écarte un hémopéritoine)</li><li>Selon le contexte : <b>triglycérides</b> (ascite chyleuse = rupture lymphatique), <b>lipase</b></li></ul>`;
const SUIVI_CIR={h:"🔁 Pour toute cirrhose",i:["<b>Traiter la cause</b> : arrêt total de l'alcool, antiviraux B ou C","<b>Écho-doppler tous les 6 mois</b> par un opérateur expérimenté (CHC : 1 à 5 %/an) ; pas de scanner ni d'IRM en 1re ligne","<b>Transplantation</b> : y penser tôt dès une complication sévère (délai &gt; 6 mois) ; CI : alcool actif, affection sévère, âge &gt; 65 ans ; possible si petit CHC","<b>Vaccins</b> : VHA et VHB si non immunisé, pneumocoque, grippe, COVID",]};

const N={
root:{q:"Par quoi commence la situation ?",help:"La conf HGE 1 tourne autour de 3 items liés : l'ictère (278), la cirrhose et ses complications (279), l'ascite (280).",o:[["Un ictère","item 278","ic"],["Un patient cirrhotique qui se complique","item 279","ci"],["Une ascite","item 280","as"],["Une suspicion de cirrhose","fibrose, foie dysmorphique, bilan perturbé","cd"]]},

ic:{q:"Quelle bilirubine augmente ?",help:"Ictère = bilirubine &gt; 50 µmol/L. Bilan de 1re intention :"+BIL1,o:[["Non conjuguée","> 70 % du total","inc"],["Conjuguée + PAL et GGT ↑","cholestase","icc"],["Mixte, PAL < 2 N","pense insuffisance hépatique","imx"]]},
inc:{q:"Le reste du bilan est-il normal ?",help:"Urines claires, selles normales dans les deux cas.",o:[["Oui : bilan hépatique et NFS normaux","ictère modéré, fluctuant","L_gil"],["Non : anémie ou contexte d'hémolyse","urines « coca-cola »","L_hem"]]},
icc:{q:"Fièvre, frissons, douleur biliaire ?",help:"Triade de Charcot : <b>douleur</b> de l'hypocondre droit → <b>fièvre</b> avec frissons → <b>ictère</b>, en 24-48 h.",o:[["Oui","","L_ang"],["Non","","icd"]]},
icd:{q:"Les voies biliaires sont-elles dilatées à l'écho ?",help:"C'est l'objectif principal de l'échographie devant un ictère à bilirubine conjuguée.",o:[["Oui, dilatées","obstacle sur la voie biliaire principale","ico"],["Non","cholestase « intrahépatique »","L_nod"]]},
ico:{q:"Comment est le tableau ?",help:"3 causes principales d'obstacle : cancer du pancréas, cholangiocarcinome, lithiase de la VBP.",o:[["Ictère progressif, indolore, prurit, AEG","± grosse vésicule palpable","L_tum"],["Douleurs biliaires, ictère fluctuant","calculs vésiculaires","L_lit"]]},
imx:{q:"Quel est le contexte ?",help:"Ictère mixte = le plus souvent <b>insuffisance hépatocellulaire grave</b> (cirrhose ou hépatite aiguë). Demander <b>TP, facteur V, albumine</b>.",o:[["Cirrhose connue","","L_cic"],["Alcool, ictère récent (< 3 mois)","ASAT < 10 N, fièvre modérée, PNN ↑","L_hal"],["Transaminases très élevées","> 20 N","ihf"]]},
ihf:{q:"TP ou facteur V < 50 % ?",o:[["Non","","L_hai"],["Oui","insuffisance hépatique sévère","ihe"]]},
ihe:{q:"Y a-t-il une encéphalopathie ?",help:"Astérixis, confusion, inversion du rythme veille-sommeil, jusqu'au coma.",o:[["Non","","L_ihs"],["Oui","","L_ihg"]]},

cd:{q:"Y a-t-il des signes de décompensation ?",help:"Décompensation = <b>ascite, ictère, encéphalopathie, hémorragie digestive</b>.",o:[["Non","cirrhose compensée, souvent asymptomatique","L_cco"],["Oui","","ci"]]},
ci:{q:"Que présente-t-il ?",help:"4 complications sévères : hémorragie digestive, encéphalopathie, infection du liquide d'ascite, syndrome hépatorénal (+ CHC à dépister).",o:[["Hématémèse ou méléna","± tachycardie, choc","L_hd"],["Confusion, astérixis","","L_eh"],["Une ascite","poussée, fièvre, douleur…","cia"],["Créatinine qui monte","oligurie","L_shr"],["Un ictère qui apparaît","","L_cic"],["Un nodule à l'écho de dépistage","","L_chc"]]},
cia:{q:"PNN dans l'ascite > 250/mm³ ?",help:"Ponction exploratrice <b>systématique</b> à chaque poussée : l'infection est asymptomatique dans plus de 20 % des cas.",o:[["Oui","","L_isl"],["Non","","cib"]]},
cib:{q:"L'ascite est-elle tendue ?",help:"Tendue = volumineuse, gêne respiratoire ou douleur.",o:[["Oui","","L_pev"],["Non","","L_dia"]]},

as:{q:"L'ascite est-elle certaine ?",help:"Matité déclive des flancs : ≥ 1 500 mL, sensibilité et spécificité ≈ 70 %. Diagnostics différentiels : <b>globe vésical</b>, volumineux <b>kyste</b> (ovaire, rein, foie).",o:[["Oui, ascite franche","","asp"],["Doute (obésité, petit volume)","","L_ech"]]},
asp:{q:"Taux de protides dans l'ascite ?",help:ASPUNC,o:[["< 25 g/L","ascite pauvre","asl"],["> 25 g/L","ascite riche","asr"]]},
asl:{q:"Gradient d'albumine sérum − ascite ?",help:"Gradient ≥ 11 g/L = très spécifique d'une <b>hypertension portale</b>.",o:[["≥ 11 g/L","hypertension portale","asl2"],["< 11 g/L","","asl3"]]},
asl2:{q:"Qu'en dit l'écho-doppler ?",o:[["Foie de cirrhose","dysmorphie, contours bosselés","L_cas"],["Thrombose de la veine porte","","L_tpo"]]},
asl3:{q:"Quel est le contexte ?",o:[["Œdèmes massifs, protéinurie","","L_nep"],["Dénutrition protéique sévère","albumine très basse","L_den"]]},
asr:{q:"Gradient d'albumine sérum − ascite ?",help:"Ascite riche + gradient ≥ 11 = obstacle « en amont » du foie (cœur, veines hépatiques).",o:[["< 11 g/L","atteinte du péritoine","asr2"],["≥ 11 g/L","","asc"]]},
asr2:{q:"Quel est le contexte ?",o:[["Cancer connu, ascite cloisonnée","","L_car"],["Liquide riche en lymphocytes, contexte de tuberculose","","L_tbp"]]},
asc:{q:"Quel est le contexte ?",o:[["Cardiopathie, signes d'insuffisance cardiaque droite","","L_icd"],["Sujet jeune, thrombophilie","","L_bud"],["Chirurgie cardiaque récente ou tuberculose","","L_per"]]},

L_gil:{c:"g",t:"Syndrome de Gilbert",s:"Bénin, très fréquent (5-8 %) · rang B",x:[
 {h:"🧪 Arguments",i:["Bilirubine <b>non conjuguée modérée et fluctuante</b>, <b>jamais &gt; 80 µmol/L</b>","ASAT, ALAT, GGT, PAL <b>normales</b>, <b>pas d'hémolyse</b>","Augmente avec le <b>jeûne</b>, la <b>fatigue</b>, une <b>infection</b>"]},
 {h:"🧬 Mécanisme",i:["Baisse d'activité de la <b>glucuronyl-transférase (UGT1A1)</b>, autosomique récessive","Le foie conjugue moins bien (forme sévère : <b>Crigler-Najjar</b>)"]},
 {h:"✋ Conduite",i:["<b>Rassurer</b> : ce n'est pas une maladie","<b>Pas de suivi</b>, pas d'autre examen"]}],
 tip:"Étudiant qui jaunit pendant le Ramadan ou les partiels, bilan normal par ailleurs : c'est Gilbert."},
L_hem:{c:"o",t:"Ictère hémolytique",s:"Bilirubine non conjuguée · rang A",x:[
 {h:"🔎 Clinique",i:["Urines <b>claires ou « coca-cola »</b>, <b>selles normales</b>","± anémie, splénomégalie"]},
 {h:"🧪 Bilan d'hémolyse",i:["<b>Réticulocytes ↑</b> (avec ou sans anémie)","<b>LDH ↑</b>, <b>haptoglobine ↓</b>","<b>Avis hématologique</b>"]},
 {h:"📌 Autre cause",i:["<b>Dysérythropoïèse</b> (érythropoïèse inefficace)"]}]},
L_ang:{c:"r",t:"Angiocholite",s:"Urgence · rang A (cf. item 277)",x:[
 {h:"🔎 Diagnostic",i:["<b>Douleur → fièvre avec frissons → ictère</b> en 24-48 h","Cholestase biologique, hyperleucocytose, CRP ↑","<b>Hémocultures</b>, lipase, créatinine","Échographie : calculs, voie biliaire dilatée"]},
 {h:"🚨 Gravité",i:["Sepsis, choc, insuffisance rénale, troubles de conscience"]},
 {h:"💊 Traitement",i:["<b>Antibiothérapie IV probabiliste</b> active sur les entérobactéries et les anaérobies","<b>Drainage biliaire</b> : CPRE + sphinctérotomie, <b>en urgence</b> si sepsis grave ou échec","Puis cholécystectomie si lithiase"]}]},
L_tum:{c:"r",t:"Obstacle tumoral",s:"Cancer du pancréas, cholangiocarcinome, ampullome · rang B",x:[
 {h:"🔎 Arguments",i:["Ictère <b>progressif, sans douleur ni fièvre</b>","<b>Prurit</b>, urines foncées, selles décolorées, AEG","<b>Grosse vésicule</b> palpable = obstacle <b>sous</b> l'abouchement du canal cystique"]},
 {h:"🧪 Examens",i:["<b>TDM avec injection</b> (± bili-IRM)","<b>Écho-endoscopie</b> : bilan local et biopsie"]},
 {h:"⚠️ Cholestase prolongée",i:["Carence en vitamines A, D, E, <b>K</b> : <b>TP bas avec facteur V normal</b> → vitamine K","Ostéoporose, <b>xanthélasma</b>, cirrhose biliaire secondaire"]},
 {h:"📋 Autres obstacles (conf)",i:["Adénopathie compressive, sténose post-opératoire, cholangite sclérosante, pancréatite chronique"]}]},
L_lit:{c:"o",t:"Lithiase de la voie biliaire principale",s:"Rang B",x:[
 {h:"🔎 Arguments",i:["<b>Douleurs biliaires</b> typiques, ictère <b>fluctuant</b>","Calculs vésiculaires à l'écho"]},
 {h:"🧪 Examens",i:["Écho, puis <b>bili-IRM</b> ou <b>écho-endoscopie</b> pour voir le calcul"]},
 {h:"💊 Traitement",i:["<b>CPRE + sphinctérotomie</b> pour extraire le calcul","Puis <b>cholécystectomie</b>"]}],
 tip:"Si fièvre et frissons s'ajoutent : c'est une angiocholite, on bascule en urgence."},
L_nod:{c:"b",t:"Cholestase sans dilatation des voies biliaires",s:"Bilan de 2e intention · rang B",x:[
 {h:"🔍 Chercher",i:["<b>Médicaments</b> (interrogatoire), <b>contexte septique</b>, hépatite virale aiguë","<b>Anticorps anti-mitochondries (M2)</b> → <b>cholangite biliaire primitive</b> : femme d'âge mûr, prurit","<b>Cholangio-IRM</b> → <b>cholangite sclérosante primitive</b> : homme jeune avec une MICI"]},
 {h:"🧪 Si rien n'est trouvé",i:["<b>Biopsie hépatique</b> : cholangite séronégative, cholestase hépatocytaire, surcharge, granulomes…"]}]},
L_cic:{c:"o",t:"Ictère chez un cirrhotique",s:"Chercher le facteur aggravant · rang A",x:[
 {h:"🔍 Causes à chercher",i:["<b>Hépatite alcoolique</b> aiguë","Poussée d'hépatite <b>virale</b> ou <b>auto-immune</b>","<b>Carcinome hépatocellulaire</b>","<b>Infection bactérienne</b> (dont infection du liquide d'ascite)"]},
 {h:"🧪 Bilan",i:["TP, facteur V, albumine, créatinine, NFS","Écho-doppler (CHC, thrombose porte)","<b>Ponction d'ascite</b> si ascite, hémocultures, ECBU, radio de thorax"]},
 SUIVI_CIR]},
L_hal:{c:"o",t:"Hépatite alcoolique aiguë",s:"Souvent sur cirrhose · rang B",x:[
 {h:"🔎 Arguments",i:["Ictère <b>récent (&lt; 3 mois)</b>, fièvre modérée","Bilirubine &gt; 50 µmol/L, <b>ASAT &gt; ALAT</b> mais &lt; 10 N","TP bas, <b>hyperleucocytose à PNN</b>, syndrome inflammatoire"]},
 {h:"📊 Gravité",i:["<b>Score de Maddrey</b> (TP + bilirubine)"]},
 {h:"💊 Conduite",i:["<b>Arrêt total et définitif de l'alcool</b>, prévention du sevrage","Forme sévère : <b>avis spécialisé</b>"]}]},
L_hai:{c:"b",t:"Hépatite aiguë non sévère",s:"TP et facteur V > 50 % · cf. item 167",x:[
 {h:"🔍 Bilan étiologique",i:["Virus (A, B, E…), <b>médicaments</b>, toxiques, auto-immune…"]},
 {h:"📈 Surveillance",i:["<b>TP et facteur V</b> répétés : le passage sous 50 % change tout"]}]},
L_ihs:{c:"r",t:"Insuffisance hépatique aiguë sévère",s:"TP ou facteur V < 50 %, pas d'encéphalopathie · rang A",x:[
 {h:"🚨 Conduite",i:["<b>Hospitalisation</b>, contact avec un <b>centre de transplantation</b>","Surveillance <b>neurologique</b> et du TP rapprochée","Bilan étiologique en urgence (paracétamol ?)"]}],
 tip:"Le passage à l'encéphalopathie la rend « grave » : mortalité spontanée d'environ 80 %."},
L_ihg:{c:"r",t:"Insuffisance hépatique aiguë grave",s:"Avec encéphalopathie · rang A",x:[
 {h:"🚨 Conduite",i:["<b>Réanimation</b> spécialisée, <b>transfert vers un centre de transplantation</b>","Mortalité spontanée <b>≈ 80 %</b>"]},
 {h:"⚠️ Complications à surveiller",i:["<b>Œdème cérébral</b> (seulement dans l'IH aiguë)","Hypoglycémie, hyponatrémie, acidose, hyperlactatémie","Insuffisance rénale, infections, détresse respiratoire, vasoplégie"]}]},

L_cco:{c:"b",t:"Cirrhose compensée",s:"Diagnostic et suivi · rang A/B",x:[
 {h:"🧪 Confirmer",i:["<b>Écho-doppler</b> : contours bosselés, parenchyme nodulaire, dysmorphie (<b>segment I et lobe gauche hypertrophiés</b>, segment IV et foie droit atrophiés), signes d'HTP (splénomégalie, voies de dérivation, ascite)","<b>Élastométrie</b> (à jeun ≥ 2 h) : <b>&gt; 13 kPa évocateur</b>, <b>&gt; 20 kPa = HTP endoscopique</b> (seuils variables selon la cause)","Tests sanguins : Fib-4, FibroTest®…","<b>Biopsie</b> seulement si discordance : invasive, <b>20 % de faux négatifs</b> (transjugulaire si ascite ou troubles de l'hémostase)"]},
 {h:"🏛️ Définition",i:["Désorganisation diffuse de l'architecture : <b>fibrose annulaire</b> autour de <b>nodules de régénération</b>"]},
 {h:"🔍 Bilan étiologique de 1re intention",i:["Sérologies <b>VHB, VHC</b>, glycémie, cholestérol, triglycérides","<b>Ferritine + coefficient de saturation</b> (à jeun), électrophorèse des protéines"]},
 {h:"📊 Child-Pugh (1 / 2 / 3 points)",i:["Ascite : absente / modérée / importante","Encéphalopathie : absente / modérée / coma","Bilirubine : &lt; 35 / 35-50 / &gt; 50 µmol/L","Albumine : &gt; 35 / 28-35 / &lt; 28 g/L","TP : &gt; 50 / 40-50 / &lt; 40 %","<b>A = 5-6 · B = 7-9 · C = 10-15</b> · MELD : bilirubine, INR, créatinine"]},
 {h:"💊 Traitement de la cause (conf)",i:["Alcool : <b>arrêt</b> · VHB : <b>entécavir ou ténofovir</b> · VHC : antiviraux directs","Syndrome métabolique : perte de poids, diabète, lipides, HTA","Cholangite biliaire primitive : <b>acide ursodésoxycholique</b>"]},
 {h:"🩺 Varices",i:["<b>FOGD de dépistage</b>, sauf si plaquettes normales et élastométrie &lt; 20 kPa","Varices sans saignement : <b>bêtabloquant non cardiosélectif</b> (ou ligatures si contre-indication)"]},
 SUIVI_CIR]},
L_hd:{c:"r",t:"Hémorragie digestive sur hypertension portale",s:"Urgence · soins intensifs · rang A",x:[
 {h:"🚑 Réanimation",i:["2 voies veineuses, remplissage","<b>Transfusion si Hb &lt; 7 g/dL</b>, cible 7-8","<b>Pas</b> de sonde gastrique, <b>pas</b> de plasma pour corriger le TP"]},
 {h:"💊 Avant l'endoscopie, d'emblée",i:["<b>Vasoactif IV</b> : terlipressine ou somatostatine/octréotide, 2 à 5 jours","<b>Antibioprophylaxie : C3G</b> (céfotaxime)","<b>Érythromycine IV</b> pour vider l'estomac (sauf QT long)"]},
 {h:"🔦 Endoscopie dans les 12 h",i:["<b>Ligature</b> des varices œsophagiennes","Varices gastriques : <b>colle (cyanoacrylate)</b>","Échec : sonde de Blakemore ou <b>TIPS</b>"]},
 {h:"📊 Causes (conf)",i:["Hypertension portale 80 % : varices œsophagiennes ≫ gastriques, gastropathie","Ulcérations 20 % (en attendant l'endoscopie : IPP)"]},
 {h:"🛡️ Ensuite",i:["<b>Bêtabloquant non cardiosélectif + ligatures itératives</b> (prévention de la récidive)"]}],
 tip:"Le trio systématique : vasoactif + antibiotique + endoscopie."},
L_eh:{c:"o",t:"Encéphalopathie hépatique",s:"Rang A (diagnostic) / B (traitement)",x:[
 {h:"🔍 Chercher le facteur déclenchant",i:["<b>Infection</b> bactérienne (ponction d'ascite !)","<b>Hémorragie digestive</b> (toucher rectal)","<b>Sédatifs</b>, insuffisance rénale, <b>hyponatrémie</b>, <b>constipation</b>","Shunt porto-systémique (TIPS)"]},
 {h:"💊 Traitement",i:["Corriger le facteur déclenchant","<b>Lactulose</b>, <b>rifaximine</b> si échec","Troubles de conscience sévères : position demi-assise, sonde gastrique, voire intubation"]},
 {h:"🛡️ Prévention",i:["<b>Contre-indication des psychotropes</b>","Après un épisode : lactulose ± rifaximine","<b>Transplantation</b> si encéphalopathie réfractaire"]}]},
L_isl:{c:"r",t:"Infection du liquide d'ascite",s:"PNN > 250/mm³ · urgence · rang A/B",x:[
 {h:"🔎 Y penser",i:["Devant <b>toute cirrhose qui s'aggrave</b> : encéphalopathie, ictère, insuffisance rénale","Douleurs, diarrhée, iléus, fièvre… mais <b>souvent apyrétique</b>","8 à 30 % des cirrhotiques hospitalisés avec ascite ; survie à 1 an 30-50 %, récidive 70 %","Translocation bactérienne : <b>BGN 65 %</b>, cocci Gram + 30 %"]},
 {h:"🧪 Avant l'antibiotique",i:["Ascite en <b>flacons d'hémocultures</b>, <b>hémocultures</b>, <b>ECBU</b>","Germe trouvé dans ≈ 40 % des cas (entérobactéries)"]},
 {h:"💊 Traitement",i:["Antibiotique IV anti-BGN <b>5 jours</b> : <b>céfotaxime ou ceftriaxone</b> (communautaire), pipéracilline-tazobactam (nosocomiale)","<b>Albumine 20 % à J1 et J3</b> (prévient le syndrome hépatorénal)"]},
 {h:"📈 Contrôle",i:["<b>Ponction à 48 h</b> : les PNN doivent baisser d'au moins 25 %","Plusieurs milliers de PNN : chercher une <b>perforation</b>"]},
 {h:"🛡️ Après",i:["Prévention secondaire : <b>norfloxacine</b>"]}]},
L_pev:{c:"o",t:"Ascite tendue",s:"Rang B",x:[
 {h:"💉 Ponction évacuatrice",i:["Pas plus de <b>6 à 8 L</b> par ponction","<b>Albumine 20 % : 1 flacon pour 2 L</b> retirés (LiSA) ; la conf retient <b>albumine IV au-delà de 4 L</b>"]},
 {h:"💊 Ensuite",i:["<b>Régime hyposodé</b> + <b>diurétiques</b> (voir ascite non tendue)","Ascite réfractaire : avis spécialisé"]}]},
L_dia:{c:"g",t:"Ascite de cirrhose non compliquée",s:"Traitement au long cours · rang B",x:[
 {h:"🧂 Régime",i:["<b>Hyposodé large</b> : 80-120 mmol/j (≈ 5 g de sel), à garder"]},
 {h:"💊 Diurétiques",i:["<b>Spironolactone</b> (sauf insuffisance rénale), ± <b>furosémide</b>","Effets indésirables : hyperkaliémie (spiro), hypokaliémie (furo), hyponatrémie, gynécomastie, insuffisance rénale fonctionnelle","Diminuer jusqu'à l'arrêt quand l'ascite est contrôlée"]},
 {h:"📈 Efficacité",i:["Poids, périmètre abdominal, diurèse, <b>natriurèse</b>, ionogramme"]}]},
L_shr:{c:"r",t:"Syndrome hépatorénal",s:"Cirrhose avancée · rang A",x:[
 {h:"🔎 Définition",i:["Insuffisance rénale <b>fonctionnelle</b>, souvent TP &lt; 50 % et ascite importante","<b>Non corrigée</b> par l'albumine, l'arrêt des diurétiques et des néphrotoxiques","Mécanisme : vasodilatation splanchnique → hypovolémie efficace → vasoconstriction rénale"]},
 {h:"✅ Critères (conf)",i:["Cirrhose + ascite, <b>créatinine &gt; 133 µmol/L</b>","Pas de choc, pas d'hypovolémie, pas de néphrotoxique récent","<b>Pas d'amélioration après 2 jours</b> d'arrêt des diurétiques et de remplissage","Protéinurie &lt; 0,5 g/j, pas d'hématurie, <b>écho rénale normale</b>, natriurèse effondrée"]},
 {h:"📊 IRA du cirrhotique",i:["68 % pré-rénales : 2/3 répondent au remplissage (infection, hémorragie), 1/3 = SHR","32 % organiques, &lt; 1 % obstructives"]},
 {h:"💊 Traitement",i:["<b>Vasoconstricteur (terlipressine) + albumine</b>","Effet souvent transitoire : la <b>transplantation</b> est le seul traitement durable"]}]},
L_chc:{c:"v",t:"Nodule sur foie de cirrhose",s:"CHC jusqu'à preuve du contraire · rang B",x:[
 {h:"🧪 Examens",i:["<b>TDM injectée et/ou IRM</b>","Typique : <b>wash-in artériel</b> puis <b>wash-out portal</b> → diagnostic sans biopsie","Sinon : <b>biopsie</b> écho-guidée du nodule + du foie non tumoral"]},
 {h:"🛡️ Dépistage",i:["<b>Écho + AFP tous les 6 mois</b> chez tout cirrhotique"]}]},

L_ech:{c:"b",t:"Doute sur l'ascite",s:"Rang A",x:[
 {h:"🧪 Examen",i:["<b>Écho-doppler abdominale</b> en 1re intention : détecte de très petits volumes","Montre aussi les signes de cirrhose et d'hypertension portale","<b>Guide la ponction</b> (obésité, petite ascite, ascite cloisonnée)"]},
 {h:"📌 Plus tard",i:["TDM ou IRM pour la cause, surtout sans cirrhose"]}]},
L_cas:{c:"o",t:"Ascite de la cirrhose",s:"Protides < 25 g/L, gradient ≥ 11 · 1re cause en France",x:[
 {h:"🔎 Profil",i:["Ascite <b>volumineuse</b>, peu douloureuse, <b>œdèmes des membres inférieurs</b>","Signes d'insuffisance hépatique et d'hypertension portale"]},
 {h:"⚠️ Toujours",i:["<b>PNN</b> : &gt; 250/mm³ = infection","Risque d'<b>étranglement</b> ou de rupture d'une hernie ombilicale"]},
 {h:"💊 Traitement",i:["Régime hyposodé + spironolactone ± furosémide, ponction si tendue"]}]},
L_nep:{c:"v",t:"Syndrome néphrotique",s:"Protides < 25, gradient < 11 · cf. item 259",x:[
 {h:"🔎 Arguments",i:["<b>Œdèmes importants</b>, prise de poids","<b>Protéinurie abondante</b> (&gt; 3 g), hypoalbuminémie"]}]},
L_car:{c:"r",t:"Carcinose péritonéale",s:"Protides > 25, gradient < 11 · 2e cause en France",x:[
 {h:"🔎 Profil",i:["<b>Cancer connu</b>, douleurs, <b>signes occlusifs</b>","Ascite plutôt <b>modérée</b>, parfois <b>cloisonnée</b>"]},
 {h:"🧪 Examens",i:["<b>Cytologie</b> du liquide","<b>TDM thoraco-abdomino-pelvienne injectée</b>","FOGD, coloscopie, examen gynécologique pour le primitif","<b>Cœlioscopie</b> si doute"]}]},
L_tpo:{c:"v",t:"Thrombose de la veine porte",s:"Protides < 25, gradient ≥ 11 · conf",x:[
 {h:"🔎 Diagnostic",i:["<b>Écho-doppler</b> puis scanner injecté (tronc porte non perméable)","Sur cirrhose : chercher un <b>CHC</b> (thrombose tumorale)"]},
 {h:"📌 Conduite",i:["Avis spécialisé, discuter l'anticoagulation"]}]},
L_den:{c:"v",t:"Dénutrition protéique sévère",s:"Protides < 25, gradient < 11 · conf",x:[
 {h:"🔎 Arguments",i:["<b>Hypoalbuminémie</b> profonde + signes de dénutrition sévère"]}]},
L_tbp:{c:"r",t:"Tuberculose péritonéale",s:"Protides > 25, gradient < 11 · conf",x:[
 {h:"🔎 Arguments",i:["Ascite <b>riche en lymphocytes</b>, fièvre, AEG","Terrain : migrant, immunodépression, contage"]},
 {h:"🧪 Examens",i:["<b>BK dans l'ascite</b> (examen direct, culture)","<b>Cœlioscopie</b> avec biopsies si doute"]}]},
L_icd:{c:"v",t:"Insuffisance cardiaque droite",s:"Protides > 25, gradient ≥ 11 · cf. item 234",x:[
 {h:"🔎 Arguments",i:["Cardiopathie connue, <b>turgescence jugulaire</b>, reflux hépato-jugulaire, œdèmes","<b>BNP</b>, <b>ETT</b>, veines sus-hépatiques dilatées à l'écho"]}]},
L_bud:{c:"r",t:"Syndrome de Budd-Chiari",s:"Protides > 25, gradient ≥ 11",x:[
 {h:"🔎 Arguments",i:["<b>Femme jeune</b>, douleur de l'hypocondre droit","<b>Sujet jeune</b>, <b>thrombophilie</b> (affection prothrombotique)","<b>Obstruction des veines hépatiques</b> à l'écho-doppler ou au scanner"]},
 {h:"📌 Conduite",i:["Avis spécialisé, bilan de thrombophilie"]}]},
L_per:{c:"v",t:"Péricardite constrictive",s:"Protides > 25, gradient ≥ 11",x:[
 {h:"🔎 Arguments",i:["<b>Chirurgie cardiaque</b> récente ou <b>tuberculose</b>","Signes d'insuffisance cardiaque droite, ETT, imagerie du péricarde"]}]}
};
const BRANCH={root:"Situation",ic:"Ictère",inc:"Non conjuguée",icc:"Cholestase",icd:"Écho",ico:"Obstacle",imx:"Mixte",ihf:"TP / FV",ihe:"Encéphalopathie",cd:"Suspicion de cirrhose",ci:"Cirrhose",cia:"Ascite du cirrhotique",cib:"Tendue ?",as:"Ascite",asp:"Ponction",asl:"Gradient",asr:"Gradient",asl2:"Doppler",asl3:"Contexte",asr2:"Contexte",asc:"Contexte"};

const RX={L_gil:"Rassurer · pas de suivi ni d'autre examen",L_hem:"Réticulocytes, LDH, haptoglobine · avis hématologique",L_ang:"Hémocultures · antibiotique IV · drainage biliaire par CPRE (en urgence si sepsis grave)",L_tum:"TDM injectée + écho-endoscopie avec biopsie · vitamine K si TP bas",L_lit:"Bili-IRM ou écho-endoscopie · CPRE + sphinctérotomie puis cholécystectomie",L_nod:"Médicaments ? · anticorps anti-mitochondries · cholangio-IRM · biopsie si rien",L_cic:"Chercher le facteur aggravant : hépatite alcoolique, virus, CHC, infection (ponction d'ascite)",L_hal:"Arrêt total de l'alcool · score de Maddrey · avis spécialisé si sévère",L_hai:"Bilan étiologique · surveiller TP et facteur V",L_ihs:"Hospitaliser · contacter un centre de transplantation · surveillance neurologique",L_ihg:"Réanimation · transfert en centre de transplantation (mortalité ≈ 80 %)",L_cco:"Élastométrie + écho-doppler · bilan étiologique · FOGD · écho + AFP tous les 6 mois",L_hd:"Transfusion si Hb < 7 · vasoactif + C3G + érythromycine · endoscopie < 12 h (ligature)",L_eh:"Chercher et corriger le facteur déclenchant · lactulose (± rifaximine)",L_isl:"Prélèvements puis céfotaxime 5 j + albumine J1-J3 · ponction de contrôle à 48 h",L_pev:"Ponction évacuatrice + albumine 20 % (1 flacon / 2 L) · puis régime et diurétiques",L_dia:"Régime hyposodé (≈ 5 g de sel) · spironolactone ± furosémide · surveiller le ionogramme",L_shr:"Arrêt diurétiques et néphrotoxiques · terlipressine + albumine · discuter la greffe",L_chc:"TDM ou IRM injectée (wash-in / wash-out) · biopsie si atypique",L_ech:"Écho-doppler abdominale en 1re intention",L_cas:"PNN systématiques · régime hyposodé + diurétiques · traiter la cause de la cirrhose",L_nep:"Protéinurie, albuminémie · bilan néphrologique",L_car:"Cytologie du liquide · TDM thoraco-abdomino-pelvienne injectée",L_icd:"ETT · traiter l'insuffisance cardiaque",L_bud:"Écho-doppler des veines hépatiques · bilan de thrombophilie · avis spécialisé",L_per:"ETT et imagerie du péricarde · chercher une tuberculose",L_tpo:"Écho-doppler + scanner injecté · chercher un CHC · avis spécialisé (anticoagulation ?)",L_den:"Albuminémie, état nutritionnel · renutrition",L_tbp:"BK dans l'ascite · cœlioscopie avec biopsies si doute"};
const GRP=[["L_gil","L_hem"],["L_ang","L_tum","L_lit","L_nod"],["L_cic","L_hal","L_hai","L_ihs","L_ihg"],["L_hd","L_eh","L_isl","L_pev","L_dia","L_shr","L_chc","L_cco"],["L_ech","L_cas","L_nep","L_car","L_icd","L_bud","L_per","L_tpo","L_den","L_tbp"]];
const EXTRA=["Plasma frais congelé pour corriger le TP avant tout geste","Ponction-biopsie hépatique percutanée en urgence","Restriction hydrique stricte et furosémide IV à forte dose"];
const CASES=[
{v:"Karim, 22 ans, étudiant, a les yeux jaunes pendant ses partiels (il saute des repas). Bilirubine 48 µmol/L, <b>non conjuguée à 90 %</b>. ASAT, ALAT, GGT, PAL et NFS normales.",p:["root","ic","inc","L_gil"]},
{v:"Mme L., 30 ans, fatigue, urines très foncées « coca-cola », selles normales. Hb 9 g/dL, <b>réticulocytes ↑, LDH ↑, haptoglobine effondrée</b>, bilirubine non conjuguée.",p:["root","ic","inc","L_hem"]},
{v:"M. P., 75 ans, douleur de l'hypocondre droit hier, puis <b>fièvre à 39,5 °C avec frissons</b>, et ce matin un ictère. PAL et GGT ↑, bilirubine conjuguée.",p:["root","ic","icc","L_ang"]},
{v:"M. R., 68 ans, ictère <b>progressif et indolore</b> depuis 3 semaines, prurit, −6 kg, apyrétique. Vésicule palpable. L'écho montre des voies biliaires <b>dilatées</b>.",p:["root","ic","icc","icd","ico","L_tum"]},
{v:"Mme S., 52 ans, apyrétique, plusieurs <b>crises douloureuses</b> de l'hypocondre droit, ictère qui va et vient. Écho : calculs vésiculaires, voie biliaire principale <b>dilatée</b>.",p:["root","ic","icc","icd","ico","L_lit"]},
{v:"Mme T., 55 ans, <b>prurit</b> depuis 6 mois, PAL 4 N, GGT ↑, bilirubine conjuguée. Écho : voies biliaires <b>non dilatées</b>. Aucun médicament.",p:["root","ic","icc","icd","L_nod"]},
{v:"M. V., 45 ans, 10 verres par jour. Ictère <b>depuis 3 semaines</b>, 38 °C, ASAT 5 N &gt; ALAT, PNN 15 000, TP 45 %, bilirubine mixte, PAL à peine augmentées.",p:["root","ic","imx","L_hal"]},
{v:"Julie, 19 ans, ictère après une intoxication volontaire au paracétamol. <b>ALAT 60 N</b>, <b>TP 30 %, facteur V 35 %</b>, confuse avec un astérixis.",p:["root","ic","imx","ihf","ihe","L_ihg"]},
{v:"M. B., 35 ans, de retour du Maroc, ictère et nausées. <b>ALAT 30 N</b>, <b>TP 80 %</b>, bilirubine mixte, parfaitement conscient.",p:["root","ic","imx","ihf","L_hai"]},
{v:"M. C., 58 ans, cirrhose alcoolique, <b>hématémèse abondante</b>. FC 120/min, PA 95/60, Hb 6,5 g/dL.",p:["root","ci","L_hd"]},
{v:"Mme D., 63 ans, cirrhose virale C, ramenée par sa fille : <b>confuse</b>, inverse jour et nuit, <b>astérixis</b>. Constipée depuis 5 jours.",p:["root","ci","L_eh"]},
{v:"M. E., 60 ans, cirrhose avec ascite, 38,2 °C et douleurs abdominales diffuses. Ponction : <b>PNN 650/mm³</b>.",p:["root","ci","cia","L_isl"]},
{v:"M. F., 66 ans, cirrhose, ventre énorme qui le gêne pour respirer. Ponction : <b>PNN 40/mm³</b>.",p:["root","ci","cia","cib","L_pev"]},
{v:"M. G., 57 ans, cirrhose alcoolique sevrée, ascite modérée qui revient, non gênante. Ponction : <b>PNN 30/mm³</b>.",p:["root","ci","cia","cib","L_dia"]},
{v:"M. H., 62 ans, cirrhose Child C, ascite importante, TP 35 %. <b>Créatinine 250 µmol/L</b> qui ne baisse pas malgré l'arrêt des diurétiques et l'albumine.",p:["root","ci","L_shr"]},
{v:"M. I., 59 ans, cirrhose virale B, échographie de dépistage : <b>nodule de 2 cm</b> qui n'était pas là il y a 6 mois.",p:["root","ci","L_chc"]},
{v:"M. J., 55 ans, diabétique et obèse, Fib-4 élevé, <b>élastométrie à 25 kPa</b>. Pas d'ascite, pas d'ictère, jamais saigné.",p:["root","cd","L_cco"]},
{v:"M. K., 50 ans, alcool, ascite franche. Ponction : <b>protides 12 g/L, gradient d'albumine 18 g/L</b>, PNN 80/mm³.",p:["root","as","asp","asl","asl2","L_cas"]},
{v:"Mme M., 64 ans, opérée d'un cancer de l'ovaire il y a 2 ans, douleurs et ballonnement. Ascite cloisonnée : <b>protides 42 g/L, gradient 6 g/L</b>.",p:["root","as","asp","asr","asr2","L_car"]},
{v:"M. N., 72 ans, cardiopathie ischémique, <b>turgescence jugulaire</b>, œdèmes. Ascite : <b>protides 32 g/L, gradient 15 g/L</b>.",p:["root","as","asp","asr","asc","L_icd"]},
{v:"Mme O., 28 ans, <b>syndrome des antiphospholipides</b>, douleur de l'hypocondre droit et ascite récente : <b>protides 30 g/L, gradient 14 g/L</b>.",p:["root","as","asp","asr","asc","L_bud"]},
{v:"M. Q., 40 ans, œdèmes massifs, +8 kg. Ascite : <b>protides 8 g/L, gradient 6 g/L</b>. Protéinurie à 7 g/24 h.",p:["root","as","asp","asl","asl3","L_nep"]},
{v:"<b>Conf ·</b> M. A., 57 ans, fonctionnaire, 2 verres de vin par repas, 89 kg pour 1,69 m, asymptomatique. Médecine du travail : <b>ASAT 115, ALAT 65, GGT 298</b>. Écho : foie dysmorphique. Élastométrie à 22 kPa.",p:["root","cd","L_cco"]},
{v:"<b>Conf ·</b> Le même, perdu de vue, revient 5 ans plus tard : <b>confus, désorienté, astérixis</b>, ictérique, apyrétique, PA 90/60.",p:["root","ci","L_eh"]},
{v:"<b>Conf ·</b> Au toucher rectal, il a du <b>méléna</b> ; Hb 6,4 g/dL, PA 90/60, marbrures.",p:["root","ci","L_hd"]},
{v:"<b>Conf ·</b> À J6 de l'hospitalisation : ascite, douleurs abdominales, diarrhée, 38 °C, désorienté. Ponction : <b>PNN 900/mm³</b>.",p:["root","ci","cia","L_isl"]},
{v:"<b>Conf ·</b> À J15, insuffisance hépatique qui s'aggrave, <b>créatinine 280 µmol/L</b>, natriurèse effondrée, écho rénale normale, rien après 2 jours d'arrêt des diurétiques et d'albumine.",p:["root","ci","L_shr"]},
{v:"M. Y., 35 ans, arrivé du Mali il y a un an, fièvre, amaigrissement, ascite : <b>protides 45 g/L, gradient 7 g/L</b>, liquide riche en lymphocytes.",p:["root","as","asp","asr","asr2","L_tbp"]},
{v:"M. Z., 50 ans, ascite récente : <b>protides 18 g/L, gradient 14 g/L</b>. Foie d'aspect normal, mais le doppler ne voit pas de flux dans la veine porte.",p:["root","as","asp","asl","asl2","L_tpo"]},
{v:"Mme X., 82 ans, en EHPAD, cachectique, albumine 15 g/L, sans protéinurie. Ascite : <b>protides 9 g/L, gradient 5 g/L</b>.",p:["root","as","asp","asl","asl3","L_den"]},
{v:"Mme W., 48 ans, IMC 41, ventre augmenté de volume : impossible de trouver une matité nette des flancs.",p:["root","as","L_ech"]}
];
window.BIG=window.BIG||{};window.BIG['HGE 1 · ictère, cirrhose, ascite']={u:'dig',title:'Conf HGE 1 · arbre interactif',sub:'Item 278 (ictère) · 279 (cirrhose et complications) · 280 (ascite) · enrichi avec la conf du Pr Nault (Avicenne)',src:'Sources : LiSA 2026 items 278, 279, 280 · CDU-HGE · conf « Cirrhose, ascite et ictère », J.-C. Nault et P. Nahon, hôpital Avicenne.',N,RX,GRP,EXTRA,CASES};
})();
