/* Item 176 · Diarrhées infectieuses de l'adulte et de l'enfant : arbre à choix + cas cliniques */
(function(){
const N={
root:{q:"Quel est le tableau ?",help:"Diarrhée aiguë = au moins 3 selles molles ou liquides par jour depuis moins de 14 jours. Le 1er tri se fait sur l'aspect des selles et la fièvre : c'est lui qui dit le mécanisme, donc les germes.",o:[["Selles aqueuses, abondantes, sans sang","syndrome cholériforme","aq"],["Glaires, sang, épreintes, ténesme","syndrome dysentérique","dys"],["Diarrhée + fièvre + vomissements, sans sang","syndrome gastro-entéritique","ge"],["Plusieurs malades après le même repas","TIAC","tiac"],["Sous antibiotiques ou hospitalisé","C. difficile","cdif"],["Au retour d'un voyage","zone tropicale","voy"],["Un nourrisson ou un enfant","déshydratation","enf"],["Gravité, examens, traitement pour tous","réflexes communs","grav"]]},

/* ---------- Cholériforme ---------- */
aq:{q:"Que veux-tu savoir ?",help:"Selles « eau de riz » ou aqueuses, volumineuses, peu ou pas de fièvre, pas de sang. Le danger, c'est la déshydratation.",o:[["Pourquoi pas de fièvre ni de sang ?","le mécanisme","L_mtox"],["Adulte sans fièvre ni gravité","","L_aqs"],["Immunodéprimé, diarrhée qui traîne","VIH, CD4 bas","L_immu"]]},

/* ---------- Dysentérique ---------- */
dys:{q:"Quel indice d'orientation ?",help:"Sang + glaires + épreintes (douleurs coliques) + ténesme (fausse envie douloureuse) = atteinte du côlon par un germe invasif.",o:[["Pourquoi du sang ? Le mécanisme","","L_minv"],["Pas d'indice : conduite à tenir","","L_dyscat"],["Fièvre élevée, volaille peu cuite il y a 2-5 jours","","L_campy"],["Fièvre, collectivité, crèche, retour de voyage","","L_shig"],["Sang ++, peu de fièvre, viande hachée, lait cru","","L_ehec"],["Pas de fièvre, début progressif, retour des tropiques","","L_amib"]]},

/* ---------- Gastro-entérite ---------- */
ge:{q:"Quel indice d'orientation ?",help:"Fièvre modérée, vomissements, douleurs diffuses, selles sans sang : germe qui traverse la muqueuse et diffuse (ganglions, sang).",o:[["Pourquoi de la fièvre ? Le mécanisme","","L_mdiff"],["Hiver, vomissements ++, épidémie en collectivité","","L_noro"],["Douleur de fosse iliaque droite, « fausse appendicite »","","L_yers"],["Fièvre, œufs ou volaille, un seul malade","","L_salm"]]},

/* ---------- TIAC ---------- */
tiac:{q:"Quel délai entre le repas et les symptômes ?",help:"TIAC (toxi-infection alimentaire collective) = au moins 2 cas groupés, mêmes symptômes, même origine alimentaire. Le délai d'incubation oriente : court = toxine déjà présente dans l'aliment.",o:[["Moins de 8 h : vomissements ++, pas de fièvre","toxine préformée","tiac1"],["8 à 24 h : diarrhée et douleurs, pas de fièvre","","L_perf"],["Plus de 24 h : diarrhée fébrile","germe qui se multiplie","L_tsalm"],["Que faire en dehors des soins ?","déclaration","L_tdecl"]]},
tiac1:{q:"Quel aliment ?",help:"Les deux grandes toxines préformées : staphylocoque doré (manipulation) et Bacillus cereus (riz).",o:[["Pâtisserie à la crème, jambon, plat manipulé","2 à 4 h","L_staph"],["Riz ou féculents cuits puis gardés à température ambiante","","L_cereus"]]},

/* ---------- C. difficile ---------- */
cdif:{q:"Comment est-il ?",help:"Penser à C. difficile devant toute diarrhée pendant ou dans les 3 mois après des antibiotiques, ou après 72 h d'hospitalisation. Diagnostic : GDH (glutamate déshydrogénase) puis toxines A/B ou PCR du gène des toxines, sur selles non moulées.",o:[["1er épisode, pas de signe de gravité","","L_cd1"],["Fièvre, leucocytes > 15 G/L, créatinine qui monte, iléus","","L_cdg"],["Récidive dans les 8 semaines","","L_cdr"]]},

/* ---------- Voyage ---------- */
voy:{q:"Que présente-t-il ?",help:"La diarrhée du voyageur est la 1re pathologie du voyage. Mais au retour de zone d'endémie, toute fièvre est un paludisme jusqu'à preuve du contraire.",o:[["Diarrhée aqueuse de quelques jours, sans fièvre","turista","L_tur"],["De la fièvre","","L_palu"],["Selles « eau de riz » très abondantes, déshydratation rapide","","L_chol"],["Fièvre en plateau, tête dans le brouillard, pouls lent","","L_typh"],["Diarrhée qui dure plus de 7 jours","","L_para"]]},

/* ---------- Enfant ---------- */
enf:{q:"Combien de poids a-t-il perdu ?",help:"Chez l'enfant, la gravité, c'est la déshydratation : on la chiffre en % de perte de poids. Virus en tête (rotavirus, norovirus).",o:[["Moins de 5 %","","L_e1"],["5 à 10 %","","L_e2"],["Plus de 10 %, troubles de conscience, choc","","L_e3"],["Diarrhée sanglante puis pâleur et peu d'urines","","L_shu"]]},

/* ---------- Réflexes communs ---------- */
grav:{q:"Que cherches-tu ?",help:"Trois questions devant toute diarrhée aiguë : est-ce grave ? faut-il des examens ? faut-il un antibiotique ?",o:[["Les signes de gravité","","L_grav"],["Quand demander des examens de selles","","L_exam"],["Le traitement que tout le monde reçoit","","L_symp"],["Quand donner un antibiotique","","L_atb"]]},

/* ===== FEUILLES ===== */
L_mtox:{c:"b",t:"Mécanisme toxinique (sécrétoire)",s:"Intestin grêle, muqueuse intacte",x:[
 {h:"⚙️ Ce qui se passe",i:["Le germe <b>reste en surface</b> et sécrète une <b>entérotoxine</b>","La toxine fait sécréter de l'eau et du chlore par l'entérocyte (AMPc ↑) : <b>fuite d'eau dans la lumière</b>","Pas de destruction de la muqueuse : <b>pas de sang, pas de pus</b>, peu ou pas de fièvre"]},
 {h:"🦠 Germes",i:["<b><i>Vibrio cholerae</i></b>, <b>ETEC</b> (<i>E. coli</i> entérotoxinogène, la turista)","Toxines préformées des TIAC : <b><i>S. aureus</i></b>, <b><i>B. cereus</i></b>, <b><i>C. perfringens</i></b>","Virus (rotavirus, norovirus) et parasites du grêle (<i>Giardia</i>, cryptosporidies) donnent le même tableau"]},
 {h:"⚠️ Risque",i:["<b>Déshydratation</b>, d'autant plus vite que la personne est jeune ou âgée"]}]},
L_aqs:{c:"g",t:"Diarrhée aqueuse simple",s:"Rien à chercher",x:[
 {h:"🧪 Examens",i:["<b>Aucun</b> : guérison spontanée en 2 à 4 jours le plus souvent"]},
 {h:"💧 Traitement",i:["<b>Réhydratation orale</b> (eau, bouillon salé, boissons sucrées, SRO)","Racécadotril (antisécrétoire) ou lopéramide si pas de fièvre ni de sang","<b>Pas d'antibiotique</b>"]},
 {h:"🔁 Revoir si",i:["Fièvre, sang, signes de déshydratation, durée > 3 jours"]}]},
L_immu:{c:"v",t:"Diarrhée de l'immunodéprimé",s:"Chercher large",x:[
 {h:"🦠 Germes à évoquer",i:["VIH avec CD4 < 200 : <b>cryptosporidies</b>, <b>microsporidies</b>, <i>Cyclospora</i>, CMV (cytomégalovirus), mycobactéries atypiques","Salmonelles plus souvent bactériémiques"]},
 {h:"🧪 Examens",i:["Coproculture + <b>examen parasitologique des selles</b> avec recherches spécifiques demandées","Hémocultures, endoscopie avec biopsies si négatif"]},
 {h:"💊 Clé",i:["Le meilleur traitement des parasitoses opportunistes : <b>restaurer l'immunité</b> (antirétroviraux)"]}]},
L_minv:{c:"b",t:"Mécanisme invasif (lésionnel)",s:"Côlon, muqueuse détruite",x:[
 {h:"⚙️ Ce qui se passe",i:["Le germe <b>pénètre dans les cellules du côlon</b> et les détruit (ou les abîme par une cytotoxine)","Ulcérations : <b>sang, glaires, pus</b> dans les selles","Inflammation : <b>fièvre</b> fréquente (sauf amibe et souvent EHEC)"]},
 {h:"🦠 Germes",i:["<b><i>Shigella</i></b>, <b><i>Campylobacter</i></b>, salmonelles","<b>EHEC</b> (<i>E. coli</i> entérohémorragique, shigatoxine)","<b><i>Entamoeba histolytica</i></b> (amibe), <b><i>C. difficile</i></b>"]},
 {h:"🧠 Retenir",i:["Dysenterie = <b>coproculture</b> + <b>antibiotique probabiliste</b> (sauf suspicion d'EHEC)","<b>Jamais de lopéramide</b> : il bloque l'élimination du germe (risque de colectasie)"]}]},
L_dyscat:{c:"o",t:"Syndrome dysentérique : conduite à tenir",s:"Examens et antibiotique",x:[
 {h:"🧪 Examens",i:["<b>Coproculture</b> (ou PCR multiplex) avant tout antibiotique","<b>Hémocultures</b> si fièvre","Examen parasitologique des selles si retour des tropiques"]},
 {h:"💊 Antibiotique probabiliste",i:["<b>Azithromycine</b> (1 à 3 jours) ou <b>ciprofloxacine</b> (3 jours)","Azithromycine si retour d'Asie (<i>Campylobacter</i> résistants aux fluoroquinolones)","Adapter à la coproculture et à l'antibiogramme"]},
 {h:"🚫 À éviter",i:["Lopéramide","Antibiotique si EHEC suspecté (viande hachée, enfant, peu de fièvre)"]}]},
L_campy:{c:"o",t:"<i>Campylobacter jejuni</i>",s:"1re bactérie des diarrhées en France",x:[
 {h:"🍗 Indices",i:["<b>Volaille</b> peu cuite, lait cru","Incubation <b>2 à 5 jours</b>, fièvre, douleurs abdominales, parfois sang"]},
 {h:"💊 Traitement",i:["<b>Azithromycine</b> (résistance fréquente aux fluoroquinolones)"]},
 {h:"⚠️ Complication à connaître",i:["<b>Syndrome de Guillain-Barré</b> 1 à 3 semaines après","Arthrite réactionnelle"]}]},
L_shig:{c:"o",t:"<i>Shigella</i>",s:"Dysenterie fébrile",x:[
 {h:"🔎 Indices",i:["Transmission <b>interhumaine</b> (très faible inoculum) : crèches, collectivités, voyage, rapports sexuels oro-anaux","Fièvre élevée, dysenterie franche"]},
 {h:"💊 Traitement",i:["Antibiotique <b>toujours</b> : azithromycine, ciprofloxacine ou ceftriaxone selon l'antibiogramme (résistances croissantes)","Hygiène des mains, éviction de collectivité"]},
 {h:"⚠️ Complication",i:["<i>S. dysenteriae</i> type 1 (shigatoxine) : <b>SHU</b> (syndrome hémolytique et urémique)"]}]},
L_ehec:{c:"r",t:"<i>E. coli</i> entérohémorragique (EHEC, STEC)",s:"Risque de SHU",x:[
 {h:"🍔 Indices",i:["<b>Viande de bœuf hachée</b> peu cuite, lait cru, fromages au lait cru, légumes souillés","Diarrhée <b>sanglante</b>, douleurs ++, <b>fièvre absente ou modérée</b>","Surtout le <b>jeune enfant</b> et le sujet âgé"]},
 {h:"⚙️ Mécanisme",i:["<b>Shigatoxine</b> : lèse l'endothélium du côlon puis des capillaires du rein"]},
 {h:"🚫 Traitement",i:["<b>Pas d'antibiotique</b> (libère la toxine, augmente le risque de SHU)","<b>Pas de ralentisseur du transit</b>","Réhydratation, surveiller NFS (numération formule sanguine), plaquettes, créatinine"]}]},
L_amib:{c:"o",t:"Amibiase intestinale",s:"<i>Entamoeba histolytica</i>",x:[
 {h:"🌍 Indices",i:["Séjour en zone tropicale (incubation de 1 à 4 semaines, parfois plus)","Dysenterie <b>sans fièvre</b>, début progressif"]},
 {h:"🧪 Diagnostic",i:["<b>Examen parasitologique des selles</b> fraîches (formes hématophages) ou PCR"]},
 {h:"💊 Traitement en 2 temps",i:["<b>Métronidazole</b> (amœbicide tissulaire) 7 à 10 jours","<b>Puis amœbicide de contact</b> (tiliquinol-tilbroquinol) pour les kystes de la lumière"]},
 {h:"⚠️ Complication",i:["<b>Abcès amibien du foie</b> : fièvre + hépatalgie, même sans diarrhée, sérologie positive"]}]},
L_mdiff:{c:"b",t:"Mécanisme entéro-invasif à diffusion",s:"Iléon, ganglions, sang",x:[
 {h:"⚙️ Ce qui se passe",i:["Le germe <b>traverse la muqueuse</b> sans trop la détruire (plaques de Peyer de l'iléon)","Il gagne les <b>ganglions mésentériques</b>, parfois le <b>sang</b>","D'où <b>fièvre</b>, douleurs, selles sans sang ou peu"]},
 {h:"🦠 Germes",i:["<b>Salmonelles mineures</b> (non typhiques)","<b><i>Yersinia enterocolitica</i></b>","À l'extrême : <b><i>Salmonella</i> Typhi et Paratyphi</b> (fièvre typhoïde, bactériémie)"]},
 {h:"🧪 Conséquence",i:["Fièvre = <b>hémocultures</b> en plus de la coproculture"]}]},
L_noro:{c:"g",t:"Gastro-entérite virale (norovirus)",s:"La plus fréquente",x:[
 {h:"🔎 Indices",i:["Épidémies <b>hivernales</b>, collectivités (EHPAD, bateaux, écoles)","Incubation <b>24-48 h</b>, <b>vomissements ++</b>, guérison en 2-3 jours"]},
 {h:"💧 Traitement",i:["Réhydratation, symptomatique","<b>Pas d'examen</b> sauf épidémie en collectivité"]},
 {h:"🧼 Prévention",i:["Très contagieux, virus résistant : <b>lavage des mains à l'eau et au savon</b>, désinfection à l'eau de Javel"]}]},
L_yers:{c:"o",t:"<i>Yersinia enterocolitica</i>",s:"Pseudo-appendicite",x:[
 {h:"🔎 Indices",i:["Porc, fièvre, <b>douleur de fosse iliaque droite</b> : <b>adénolymphite mésentérique</b> (iléite terminale)","Peut faire opérer à tort pour appendicite"]},
 {h:"🧪 Diagnostic",i:["Coproculture en <b>demandant la recherche de <i>Yersinia</i></b> (milieu spécial), sérologie"]},
 {h:"⚠️ Complications",i:["Érythème noueux, arthrite réactionnelle (HLA-B27)"]}]},
L_salm:{c:"o",t:"Salmonellose mineure (non typhique)",s:"<i>S.</i> Enteritidis, <i>S.</i> Typhimurium",x:[
 {h:"🥚 Indices",i:["<b>Œufs</b> peu cuits (mayonnaise, mousse au chocolat), volaille","Incubation <b>12-48 h</b>, <b>fièvre</b>, diarrhée, douleurs"]},
 {h:"💊 Traitement",i:["<b>Pas d'antibiotique</b> chez l'adulte sain (allonge le portage)","Antibiotique si <b>terrain à risque</b> (âges extrêmes, immunodépression, drépanocytose, prothèse vasculaire) ou bactériémie : fluoroquinolone, azithromycine ou C3G"]}]},
L_staph:{c:"o",t:"TIAC à <i>Staphylococcus aureus</i>",s:"Toxine préformée thermostable",x:[
 {h:"🍰 Indices",i:["Aliment <b>manipulé</b> par un porteur (plaie, panaris) : pâtisseries à la crème, jambon, plats préparés","Incubation <b>2 à 4 h</b>, <b>vomissements incoercibles</b>, douleurs, <b>pas de fièvre</b>"]},
 {h:"💧 Traitement",i:["Symptomatique, réhydratation, guérison en 24 h","<b>Pas d'antibiotique</b> : c'est la toxine qui rend malade, pas le germe"]}]},
L_cereus:{c:"o",t:"TIAC à <i>Bacillus cereus</i>",s:"Toxine préformée",x:[
 {h:"🍚 Indices",i:["<b>Riz</b> ou féculents cuits puis laissés à température ambiante","Forme émétique : vomissements en 1 à 6 h","Forme diarrhéique : 8 à 16 h"]},
 {h:"💧 Traitement",i:["Symptomatique, pas d'antibiotique"]}]},
L_perf:{c:"o",t:"TIAC à <i>Clostridium perfringens</i>",s:"Restauration collective",x:[
 {h:"🍲 Indices",i:["<b>Plats en sauce</b>, viandes préparées à l'avance et <b>réchauffées</b> (cantines)","Incubation <b>8 à 24 h</b>, diarrhée et douleurs, <b>pas de fièvre</b>, peu de vomissements"]},
 {h:"💧 Traitement",i:["Symptomatique, guérison spontanée en 24 h"]}]},
L_tsalm:{c:"o",t:"TIAC à salmonelles",s:"1re cause de TIAC en France",x:[
 {h:"🔎 Indices",i:["<b>Plus de 24 h</b> d'incubation (12-48 h), <b>fièvre</b>, diarrhée","Œufs, produits à base d'œufs crus, volaille"]},
 {h:"🧪 Examens",i:["<b>Coprocultures</b> des malades, prélèvements des restes alimentaires (repas témoins en collectivité)"]},
 {h:"🧠 Autres causes de TIAC à > 24 h",i:["<i>Campylobacter</i>, norovirus, EHEC"]}]},
L_tdecl:{c:"r",t:"Déclaration obligatoire de la TIAC",s:"Maladie à déclaration obligatoire",x:[
 {h:"📢 Qui et à qui",i:["Tout médecin (ou responsable d'établissement) qui la constate","À l'<b>ARS</b> (agence régionale de santé), <b>sans attendre</b> les résultats"]},
 {h:"🔍 Pourquoi",i:["<b>Enquête épidémiologique</b> (ARS) et <b>vétérinaire</b> (DDPP) : trouver l'aliment, arrêter la source"]},
 {h:"🧪 À faire",i:["Prélever selles et vomissements des malades, conserver les restes alimentaires"]}]},
L_cd1:{c:"o",t:"Infection à <i>C. difficile</i> simple",s:"1er épisode",x:[
 {h:"✋ D'abord",i:["<b>Arrêter l'antibiotique</b> inducteur si possible (et les IPP)","<b>Précautions contact</b> : chambre seule, gants, surblouse","<b>Lavage des mains à l'eau et au savon</b> : les spores résistent aux solutions hydro-alcooliques ; nettoyage à l'eau de Javel"]},
 {h:"💊 Traitement",i:["<b>Fidaxomicine</b> per os 10 jours (moins de récidives) <b>ou vancomycine per os</b> 10 jours","Le métronidazole n'est plus le traitement de 1re intention"]},
 {h:"🚫",i:["Pas de ralentisseur du transit"]}]},
L_cdg:{c:"r",t:"Infection à <i>C. difficile</i> grave",s:"Colite pseudomembraneuse sévère",x:[
 {h:"🔎 Critères de gravité",i:["Fièvre > 38,5 °C, <b>leucocytes > 15 G/L</b>, <b>créatinine > 1,5 fois la base</b>","Formes compliquées : choc, <b>iléus</b>, <b>mégacôlon toxique</b>, perforation"]},
 {h:"🧪 Imagerie",i:["Scanner abdominal : épaississement colique, colectasie"]},
 {h:"💊 Traitement",i:["Vancomycine per os (± par sonde ou lavement si iléus) ou fidaxomicine, ± métronidazole IV","<b>Avis chirurgical</b> : colectomie si mégacôlon toxique ou perforation"]}]},
L_cdr:{c:"o",t:"Récidive de <i>C. difficile</i>",s:"Environ 20 % après un 1er épisode",x:[
 {h:"💊 1re récidive",i:["<b>Fidaxomicine</b> (ou vancomycine en schéma dégressif)","± bezlotoxumab (anticorps anti-toxine B)"]},
 {h:"💩 Récidives multiples",i:["<b>Transplantation de microbiote fécal</b>"]},
 {h:"🧠 Prévenir",i:["Limiter les antibiotiques et les IPP inutiles"]}]},
L_tur:{c:"g",t:"Turista (diarrhée du voyageur)",s:"<i>E. coli</i> entérotoxinogène (ETEC)",x:[
 {h:"🔎 Indices",i:["Dans les premiers jours du séjour, diarrhée aqueuse, guérison spontanée en <b>1 à 3 jours</b>"]},
 {h:"💧 Traitement",i:["Réhydratation ; racécadotril ou lopéramide chez l'adulte sans fièvre ni sang","Antibiotique seulement si forme invalidante, fébrile ou dysentérique : <b>azithromycine dose unique</b>"]},
 {h:"🧼 Prévention",i:["Mains, eau en bouteille, aliments cuits ou pelés. Pas d'antibioprophylaxie"]}]},
L_palu:{c:"r",t:"Fièvre au retour : paludisme d'abord",s:"Urgence diagnostique",x:[
 {h:"🦟 Pourquoi",i:["Le paludisme à <i>P. falciparum</i> peut se présenter avec une <b>diarrhée</b> et des vomissements","Retour de zone d'endémie dans les 2 mois (surtout Afrique subsaharienne)"]},
 {h:"🧪 Examens",i:["<b>Frottis-goutte épaisse</b> (ou test rapide) <b>en urgence</b>, résultat dans les 2 h","Plus hémocultures, coproculture"]},
 {h:"🧠 Retenir",i:["Fièvre au retour des tropiques = paludisme jusqu'à preuve du contraire"]}]},
L_chol:{c:"r",t:"Choléra",s:"<i>Vibrio cholerae</i> O1/O139",x:[
 {h:"🔎 Indices",i:["Zone d'endémie, catastrophes, camps : eau souillée","Selles <b>« eau de riz »</b>, jusqu'à 1 L/h, <b>sans fièvre</b>, vomissements"]},
 {h:"💧 Traitement",i:["<b>Réhydratation massive</b> : SRO, voie IV (Ringer lactate) si sévère. C'est elle qui sauve","Antibiotique en dose unique (doxycycline ou azithromycine) pour raccourcir la diarrhée"]},
 {h:"📢",i:["Isolement entérique, déclaration"]}]},
L_typh:{c:"r",t:"Fièvre typhoïde",s:"<i>Salmonella</i> Typhi ou Paratyphi",x:[
 {h:"🔎 Indices",i:["Retour d'Asie du Sud (Inde, Pakistan), incubation 1 à 3 semaines","<b>Fièvre en plateau</b>, <b>tuphos</b> (obnubilation), <b>dissociation pouls-température</b>","Diarrhée « jus de melon » ou constipation, splénomégalie, taches rosées"]},
 {h:"🧪 Diagnostic",i:["<b>Hémocultures</b> (1re semaine), coproculture"]},
 {h:"💊 Traitement",i:["<b>Ceftriaxone</b> ou azithromycine (résistances aux fluoroquinolones en Asie)","Complications : perforation et hémorragie digestives, myocardite","Maladie à <b>déclaration obligatoire</b>"]}]},
L_para:{c:"o",t:"Diarrhée prolongée au retour : parasites",s:"Plus de 7 jours",x:[
 {h:"🧪 Examen",i:["<b>Examen parasitologique des selles × 3</b>, sur plusieurs jours"]},
 {h:"🦠 Parasites",i:["<b><i>Giardia intestinalis</i></b> : diarrhée graisseuse, ballonnements, malabsorption → métronidazole ou tinidazole","Amibe, cryptosporidies, <i>Cyclospora</i>"]},
 {h:"🧠 Penser aussi",i:["Intolérance au lactose post-infectieuse, MICI révélée par le voyage"]}]},
L_e1:{c:"g",t:"Déshydratation absente ou légère",s:"Prise en charge à domicile",x:[
 {h:"💧 Traitement",i:["<b>SRO</b> (soluté de réhydratation orale) à volonté, par petites quantités","<b>Réalimentation précoce</b> (après 4 h), <b>poursuivre l'allaitement</b>","Pas de jus de fruits ni de sodas (trop sucrés, pas assez salés)"]},
 {h:"💊",i:["Racécadotril possible, <b>pas de lopéramide avant 2 ans</b>, pas d'antibiotique"]},
 {h:"👀 Surveiller",i:["Poids, couches mouillées, vigilance ; reconsulter si vomissements empêchant de boire"]}]},
L_e2:{c:"o",t:"Déshydratation modérée",s:"5 à 10 % du poids",x:[
 {h:"🔎 Signes",i:["Soif, muqueuses sèches, yeux creux, pli cutané, fontanelle déprimée"]},
 {h:"💧 Traitement",i:["<b>SRO</b> en 4 h, sous surveillance (aux urgences si besoin)","Échec (vomissements incoercibles, refus) : <b>sonde nasogastrique</b> ou perfusion"]}]},
L_e3:{c:"r",t:"Déshydratation sévère",s:"Plus de 10 % du poids",x:[
 {h:"🔎 Signes",i:["Troubles de conscience, tachycardie, temps de recoloration > 3 s, hypotension (tardive), oligurie"]},
 {h:"🚑 Traitement",i:["<b>Hospitalisation</b>, remplissage IV (sérum physiologique 20 mL/kg), puis réhydratation IV","Ionogramme sanguin, glycémie, fonction rénale"]},
 {h:"🛡️ Prévention",i:["<b>Vaccin rotavirus</b> recommandé chez tous les nourrissons dès 6 semaines"]}]},
L_shu:{c:"r",t:"Syndrome hémolytique et urémique (SHU)",s:"Complication des EHEC",x:[
 {h:"🔎 Triade",i:["<b>Anémie hémolytique</b> avec <b>schizocytes</b>, <b>thrombopénie</b>, <b>insuffisance rénale aiguë</b>","5 à 10 jours après une diarrhée sanglante, enfant < 5 ans"]},
 {h:"🚑 Conduite",i:["Hospitalisation en <b>néphrologie pédiatrique</b> (dialyse possible)","<b>Pas d'antibiotique</b>, pas de ralentisseur du transit","Coproculture et PCR shigatoxine, déclaration obligatoire chez l'enfant de moins de 15 ans"]}]},
L_grav:{c:"r",t:"Signes de gravité",s:"Hospitaliser si présents",x:[
 {h:"💧 Déshydratation",i:["Perte de poids > 10 % (enfant), soif, oligurie, hypotension, tachycardie, troubles de conscience"]},
 {h:"🔥 Sepsis",i:["Fièvre élevée, frissons, signes de choc"]},
 {h:"👤 Terrain fragile",i:["<b>Âges extrêmes</b>, immunodépression, comorbidités lourdes, grossesse"]},
 {h:"🧠 Retenir",i:["La plupart des diarrhées aiguës guérissent seules : la question, c'est de repérer celles qui ne guériront pas"]}]},
L_exam:{c:"b",t:"Quand faire des examens de selles",s:"Pas pour tout le monde",x:[
 {h:"🧪 Coproculture (ou PCR multiplex)",i:["<b>Syndrome dysentérique</b>, <b>fièvre</b> élevée, <b>signes de gravité</b>, <b>terrain à risque</b>","<b>TIAC</b>, diarrhée qui dure plus de 3 jours malgré le traitement symptomatique","Elle cherche <i>Salmonella</i>, <i>Shigella</i>, <i>Campylobacter</i> ; <i>Yersinia</i> et EHEC sur demande"]},
 {h:"🦠 <i>C. difficile</i>",i:["Diarrhée sous antibiotique ou dans les 3 mois après, ou après 72 h d'hospitalisation"]},
 {h:"🔬 Parasitologie des selles",i:["Retour des tropiques, diarrhée > 7 jours, immunodépression"]},
 {h:"🩸 Hémocultures",i:["Dès qu'il y a de la fièvre"]}]},
L_symp:{c:"g",t:"Le traitement de tout le monde",s:"Symptomatique",x:[
 {h:"💧 Réhydratation",i:["<b>Orale</b> en 1re intention : SRO, eau + sucre + sel, bouillons","IV si vomissements incoercibles, déshydratation sévère"]},
 {h:"💊 Antidiarrhéiques",i:["<b>Racécadotril</b> (antisécrétoire) : possible dans tous les cas","<b>Lopéramide</b> (ralentisseur) : adulte sans fièvre ni sang ; <b>contre-indiqué</b> si dysenterie, <i>C. difficile</i>, et avant 2 ans"]},
 {h:"🧼 Hygiène",i:["Lavage des mains, éviction de collectivité selon le germe"]}]},
L_atb:{c:"o",t:"Quand donner un antibiotique",s:"Rarement",x:[
 {h:"✅ Oui",i:["<b>Syndrome dysentérique</b> (sauf EHEC)","<b>Terrain à risque</b> ou sepsis","<i>Shigella</i>, choléra, typhoïde, <i>C. difficile</i>, turista invalidante"]},
 {h:"❌ Non",i:["Diarrhée aqueuse simple, virus, toxines préformées","Salmonellose mineure de l'adulte sain (allonge le portage)","<b>EHEC</b> (risque de SHU)"]},
 {h:"💊 Probabiliste",i:["<b>Azithromycine</b> ou ciprofloxacine, courtes durées (1 à 3 jours)"]}]}
};
const RX={L_mtox:"Toxine sans invasion : eau sans sang, risque de déshydratation",L_aqs:"Réhydratation orale, symptomatique, pas d'examen ni d'antibiotique",L_immu:"Coproculture + parasitologie ciblée (cryptosporidies, microsporidies), restaurer l'immunité",
L_minv:"Germe invasif du côlon : coproculture, antibiotique probabiliste, pas de lopéramide",L_dyscat:"Coproculture ± hémocultures puis azithromycine ou ciprofloxacine",L_campy:"Azithromycine, surveiller un Guillain-Barré",L_shig:"Antibiotique toujours, selon l'antibiogramme, éviction",L_ehec:"Ni antibiotique ni ralentisseur, surveiller plaquettes et créatinine",L_amib:"Métronidazole puis amœbicide de contact",
L_mdiff:"Germe qui diffuse : coproculture + hémocultures",L_noro:"Réhydratation, hygiène des mains au savon",L_yers:"Coproculture avec recherche de Yersinia",L_salm:"Pas d'antibiotique chez l'adulte sain, sauf terrain à risque",
L_staph:"Symptomatique : la toxine, pas le germe",L_cereus:"Symptomatique, pas d'antibiotique",L_perf:"Symptomatique, guérison en 24 h",L_tsalm:"Coprocultures et prélèvement des restes alimentaires",L_tdecl:"Déclaration à l'ARS sans attendre les résultats",
L_cd1:"Arrêt de l'antibiotique, fidaxomicine ou vancomycine per os, précautions contact",L_cdg:"Vancomycine per os ± métronidazole IV, avis chirurgical",L_cdr:"Fidaxomicine, puis transplantation fécale si récidives multiples",
L_tur:"Réhydratation, azithromycine dose unique si invalidante",L_palu:"Frottis-goutte épaisse en urgence",L_chol:"Réhydratation massive, antibiotique en dose unique",L_typh:"Hémocultures, ceftriaxone ou azithromycine",L_para:"Parasitologie des selles × 3",
L_e1:"SRO à domicile, réalimentation précoce",L_e2:"SRO sous surveillance, sonde nasogastrique si échec",L_e3:"Hospitalisation, remplissage IV",L_shu:"Néphrologie pédiatrique, pas d'antibiotique",
L_grav:"Hospitaliser : déshydratation, sepsis, terrain fragile",L_exam:"Coproculture si dysenterie, fièvre, gravité, terrain, TIAC",L_symp:"Réhydratation orale, racécadotril, lopéramide si ni fièvre ni sang",L_atb:"Antibiotique si dysenterie (hors EHEC), terrain ou germe ciblé"};
const GRP=[["L_mtox","L_minv","L_mdiff"],["L_aqs","L_immu","L_symp"],["L_dyscat","L_campy","L_shig","L_ehec","L_amib"],["L_noro","L_yers","L_salm"],["L_staph","L_cereus","L_perf","L_tsalm","L_tdecl"],["L_cd1","L_cdg","L_cdr"],["L_tur","L_palu","L_chol","L_typh","L_para"],["L_e1","L_e2","L_e3","L_shu"],["L_grav","L_exam","L_atb"]];
const EXTRA=["Lopéramide pour stopper la diarrhée sanglante","Antibiotique pour éviter le SHU","Métronidazole en 1re intention d'une infection à C. difficile","Coproculture systématique dès le 1er jour"];
const CASES=[
{v:"M. L., 32 ans, a <b>6 selles liquides par jour</b> depuis hier, sans fièvre ni sang. Il va bien par ailleurs.",p:["root","aq","L_aqs"]},
{v:"Un patient VIH, <b>CD4 à 80/mm³</b>, a une diarrhée aqueuse depuis 3 semaines et a perdu 6 kg.",p:["root","aq","L_immu"]},
{v:"Mme B., 25 ans, a de la fièvre à 39,5 °C, des <b>selles glaireuses et sanglantes</b> avec ténesme. Elle a mangé du <b>poulet rosé au barbecue</b> il y a 3 jours.",p:["root","dys","L_campy"]},
{v:"Hugo, 3 ans, a une <b>diarrhée sanglante</b> sans fièvre depuis 2 jours, après un hamburger mal cuit. Ses parents demandent un antibiotique.",p:["root","dys","L_ehec"]},
{v:"M. K., 40 ans, rentre de 2 mois au Mali : selles glairo-sanglantes depuis 10 jours, <b>apyrétique</b>, début progressif.",p:["root","dys","L_amib"]},
{v:"Un étudiant de 22 ans a de la fièvre et une <b>douleur de la fosse iliaque droite</b> ; l'échographie montre des <b>adénopathies mésentériques</b> et un appendice normal.",p:["root","ge","L_yers"]},
{v:"Après un mariage, 12 invités <b>vomissent abondamment 3 h après</b> le repas ; aucun n'a de fièvre. Le dessert : un <b>fraisier à la crème</b>.",p:["root","tiac","tiac1","L_staph"]},
{v:"Dans une cantine, 30 élèves ont une diarrhée fébrile <b>36 h après</b> un repas avec mayonnaise maison.",p:["root","tiac","L_tsalm"]},
{v:"Mme R., 78 ans, sous <b>amoxicilline-acide clavulanique</b> depuis 8 jours pour une pneumopathie, a 8 selles liquides par jour. Leucocytes 9 G/L, créatinine normale.",p:["root","cdif","L_cd1"]},
{v:"M. D., hospitalisé, a une ICD (infection à <i>C. difficile</i>) : <b>fièvre à 39 °C, leucocytes à 24 G/L</b>, abdomen distendu, le côlon transverse mesure 8 cm.",p:["root","cdif","L_cdg"]},
{v:"Une femme rentre de Côte d'Ivoire il y a 10 jours : diarrhée, vomissements et <b>fièvre à 39,8 °C</b>.",p:["root","voy","L_palu"]},
{v:"Un homme rentre du Pakistan : <b>fièvre en plateau</b> depuis 8 jours, obnubilé, pouls à 70/min pour 40 °C.",p:["root","voy","L_typh"]},
{v:"Léa, 14 mois, gastro-entérite depuis 2 jours : elle a perdu <b>12 % de son poids</b>, elle est geignarde, TRC (temps de recoloration) à 4 s.",p:["root","enf","L_e3"]},
{v:"Tom, 4 ans, a eu une diarrhée sanglante il y a 6 jours ; il est <b>pâle</b>, urine peu. Plaquettes 45 G/L, schizocytes.",p:["root","enf","L_shu"]}
];
window.BIG=window.BIG||{};window.BIG['Diarrhées infectieuses · item 176']={u:'infectio',title:'Diarrhées infectieuses · arbre à choix',sub:'Item 176 · syndromes cholériforme, dysentérique, gastro-entéritique · TIAC · C. difficile · voyageur · enfant',src:'Sources : Collège des universitaires de maladies infectieuses et tropicales (E. Pilly) · LiSA item 176. Les seuils et molécules sont ceux du référentiel ; vérifie les doses dans ta fiche.',N,RX,GRP,EXTRA,CASES};
})();
