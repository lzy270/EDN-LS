/* Conf psy-addicto 2 (16/12/2026, Dr Oudin) : items 71, 75, 76, 77, 78, 79, 80 — arbre à choix + cas cliniques */
(function(){
const N={
root:{q:"Quelle est la situation ?",help:"La conf du 16/12 couvre toute l'addictologie (75 à 80) et les TCA (71).",o:[["Un fumeur","item 75","tab"],["L'alcool","item 76","alc"],["Les benzodiazépines","item 77","bzd"],["Une drogue","item 78","drg"],["Le jeu, les écrans","item 79","comp"],["Un sportif","item 80","dop"],["L'alimentation","item 71","tca"]]},

/* ---------- Tabac ---------- */
tab:{q:"Où en est-il ?",help:"75 000 décès par an : 1re cause de mortalité évitable. PA (paquets-années) = cigarettes/j ÷ 20 × années : c'est l'exposition, pas la dépendance.",o:[["Il fume, il n'a rien demandé","","L_5a"],["Il veut arrêter","","tabd"],["Sous substituts : irritable, insomnie, envies fortes","","L_tsous"],["Échec malgré des substituts bien conduits","","L_t2"]]},
tabd:{q:"Quel est son score de Fagerström ?",help:"Les 2 items majeurs : délai réveil-1re cigarette (≤ 5 min = 3 points) et nombre de cigarettes par jour (≥ 31 = 3 points). 0-2 pas de dépendance · 3-4 faible · 5-6 moyenne · 7-10 forte.",o:[["≤ 6 : dépendance faible à moyenne","","L_tsn"],["7 ou plus : 1re cigarette dans les 5 min, 40 par jour","","L_tsnf"]]},

/* ---------- Alcool ---------- */
alc:{q:"Dans quel contexte ?",help:"Verre standard = 10 g d'alcool (10 cL de vin, 25 cL de bière, 3 cL d'alcool fort). Repères : ≤ 10 verres par semaine, ≤ 2 par jour, des jours sans.",o:[["Repérage en consultation","","alcr"],["Hospitalisé, quelques heures à 3 jours après le dernier verre","","alcs"],["Il est sevré : comment tenir ?","","L_amaint"]]},
alcr:{q:"Que donne l'AUDIT-C ?",help:"AUDIT-C = 3 questions sur 12 mois. Positif à ≥ 4 chez l'homme, ≥ 3 chez la femme : il pose le mésusage, pas la dépendance.",o:[["Négatif, dans les repères","","L_afr"],["Positif, sans signe de dépendance","","L_aris"],["Besoin de boire dès le matin, perte de contrôle, accidents","","L_adep"]]},
alcs:{q:"Que présente-t-il ?",help:"Sevrage : débute quelques heures après l'arrêt, maximal à 72 h. Score de Cushman toutes les 4 h.",o:[["Tremblements, sueurs, tachycardie, il est orienté","","L_asev"],["Crise tonico-clonique dans les 48 h","","L_aconv"],["Confusion, zoopsies, fièvre, déshydratation","","L_adt"],["Confusion, ataxie, troubles oculomoteurs","","L_agw"]]},

/* ---------- BZD ---------- */
bzd:{q:"Quelle situation ?",help:"Benzodiazépines : agonistes GABA-A ; anxiolytiques, sédatives, hypnotiques, myorelaxantes, anticonvulsivantes. CI : SAOS, myasthénie, insuffisance respiratoire ou hépatique sévère.",o:[["Patient âgé sous BZD au long cours qui est hospitalisé","","L_bhosp"],["Somnolence, ataxie, chutes, voire coma","","L_bint"],["Doses croissantes, tension à chaque tentative d'arrêt","","L_bdep"]]},

/* ---------- Drogues ---------- */
drg:{q:"Quel tableau ?",help:"Produits : cannabis (Δ9-THC), cocaïne, amphétamines et MDMA, opiacés, NPS (nouveaux produits de synthèse).",o:[["Coma, bradypnée, myosis serré","","L_od"],["Héroïnomane qui veut se soigner","","L_tso"],["Ado qui fume du cannabis","","L_can"],["Agitation, douleur thoracique, mydriase","","L_coc"]]},

/* ---------- Comportementales ---------- */
comp:{q:"Quelle addiction ?",help:"Seulement 2 addictions comportementales reconnues : jeux de hasard et d'argent, jeux vidéo.",o:[["Ado qui joue 10 h par jour en ligne","","L_jv"],["Joueur de casino qui s'endette","","L_jha"],["Campagne de prévention","","L_jprev"]]},

/* ---------- Dopage ---------- */
dop:{q:"Quelle situation ?",help:"Dopage = sportif en compétition + substance ou méthode de la liste de l'AMA. Conduite dopante = n'importe qui, pour améliorer ses performances.",o:[["Tu dois prescrire à un compétiteur","","L_dpres"],["Acné, calvitie, atrophie testiculaire","","L_ds1"],["Embolie pulmonaire chez un cycliste","","L_ds2"],["Tu découvres un dopage","","L_dampd"]]},

/* ---------- TCA ---------- */
tca:{q:"Quel comportement alimentaire ?",help:"Bilan de tout TCA : IMC, FC, PA, température, ECG, ionogramme, créatinine, bilan hépatique, NFS.",o:[["Restriction, peur de grossir, IMC bas","","tcah"],["Crises + vomissements ou laxatifs","","L_bou"],["Crises sans compensation, surpoids","","L_hyp"]]},
tcah:{q:"Y a-t-il un critère d'hospitalisation ?",help:"Anamnèse : perte ≥ 20 % en 3 mois. Clinique : bradycardie, hypotension, hypothermie. Biologie : hypoglycémie, ASAT/ALAT > 10 N, troubles ioniques, leucopénie. Psychiatrie : idées suicidaires. Échec ambulatoire.",o:[["Non, constantes et biologie correctes","","L_anamb"],["Oui : FC 38, K 2,9, ASAT 12 N","","L_anhosp"]]},

/* ================= FEUILLES ================= */
L_5a:{c:"g",t:"Conseil d'arrêt : les 5A",s:"À chaque consultation · rang A",x:[
 {h:"🗣️ Démarche",i:["<b>Ask</b> : statut tabagique","<b>Advise</b> : conseil d'arrêt clair","<b>Assess</b> : motivation, Fagerström","<b>Assist</b> : aides (substituts, Tabac Info Service 3989, support écrit)","<b>Arrange</b> : suivi"]},
 {h:"🚫 Pas en 1re intention",i:["Varénicline, orientation systématique vers un tabacologue"]}]},
L_tsn:{c:"o",t:"Substituts nicotiniques",s:"1re intention · rang A",x:[
 {h:"💊 Prescription",i:["<b>Patch</b> (16 ou 24 h) + <b>formes orales</b> (gommes, pastilles, spray, inhaleur)","Dose ≈ <b>1 mg par cigarette</b>","Remboursés, peu d'effets indésirables, <b>pas de bilan cardiologique</b>, pas CI chez le coronarien"]},
 {h:"🤝 Accompagnement",i:["Entretien motivationnel, TCC (thérapie cognitivo-comportementale), 3989","Facteurs de succès : faible consommation, début tardif, entourage non fumeur, motivation, bon niveau socio-économique"]}]},
L_tsnf:{c:"o",t:"Dépendance forte : TSN à bonne dose",s:"Rang A",x:[
 {h:"💊 Dose",i:["40 cigarettes = ≈ <b>40 mg/j</b> (ex. patch 21 mg + 14 mg + formes orales)","La <b>nicotine n'est pas cancérigène</b> : goudrons = cancers, CO = artères"]},
 {h:"❤️ Risque à expliquer",i:["Tabac = <b>1er facteur de risque CV de la femme non ménopausée</b>, 1re cause de mortalité CV évitable"]}]},
L_tsous:{c:"o",t:"Sous-dosage en nicotine",s:"Syndrome de sevrage",x:[
 {h:"🔎 Signes",i:["Craving, irritabilité, anxiété, troubles de concentration, insomnie, humeur dépressive, faim et prise de poids"]},
 {h:"✋ Conduite",i:["<b>Augmenter la dose</b>","Surdosage inverse : nausées, céphalées, palpitations, bouche pâteuse → baisser"]}]},
L_t2:{c:"b",t:"2e ligne : varénicline",s:"Rang B",x:[
 {h:"💊 Options",i:["<b>Varénicline</b> (agoniste partiel nicotinique) : nausées, cauchemars, surveiller l'humeur","Bupropion en dernière intention","Rechute : chercher l'alcool, le cannabis, un EDC ; sevrage réussi = ≥ 1 an"]},
 {h:"🚫 Inutile",i:["Baclofène, BZD ; la cigarette électronique n'est pas un TSN (pas de CO, outil de réduction des risques)"]}]},

L_afr:{c:"g",t:"Consommation à faible risque",s:"Rappeler les repères",x:[{h:"🧠",i:["≤ 10 verres par semaine, ≤ 2 par jour, des jours sans ; 0 pendant la grossesse, avant de conduire, chez le mineur"]}]},
L_aris:{c:"o",t:"Mésusage sans dépendance",s:"RPIB",x:[
 {h:"🗣️ Conduite",i:["<b>RPIB</b> (repérage précoce et intervention brève) : restituer le score, informer, fixer un objectif","Marqueurs : GGT, <b>VGM</b> (normalisation la plus lente, ≈ 3 mois), CDT, ASAT &gt; ALAT"]}]},
L_adep:{c:"r",t:"Alcoolodépendance",s:"Prise en charge spécialisée",x:[
 {h:"🔎 Critères",i:["Besoin dès le matin, perte de contrôle, poursuite malgré les dommages, sevrage, tolérance"]},
 {h:"🤝 Conduite",i:["Orientation addictologique (CSAPA, ELSA) : une intervention brève seule ne suffit pas","Risque de syndrome de sevrage à l'arrêt : sevrage encadré"]}]},
L_asev:{c:"o",t:"Sevrage simple",s:"Rang A",x:[
 {h:"🔎 Signes",i:["Tremblements, sueurs, anxiété, nausées, <b>tachycardie</b> (pas de bradycardie), HTA, insomnie"]},
 {h:"💊 Traitement",i:["<b>Diazépam</b> (demi-vie longue) en doses décroissantes, 7-10 j maximum","<b>Hydratation</b> 2-3 L/j, <b>vitamine B1</b> systématique, correction ionique","Hospitalier si ATCD d'accident de sevrage, dépendance sévère, co-dépendance, précarité"]}]},
L_aconv:{c:"r",t:"Convulsion de sevrage",s:"Rang A",x:[
 {h:"✋ Conduite",i:["Glycémie, natrémie ; scanner si chute ou premier épisode","Diazépam forte dose dégressif ; pas d'antiépileptique au long cours"]}]},
L_adt:{c:"r",t:"Delirium tremens",s:"Urgence vitale",x:[
 {h:"🚑 Traitement",i:["Soins intensifs, chambre calme et éclairée","<b>B1 IV AVANT tout glucosé</b>","Diazépam IV jusqu'à sédation, réhydratation IV, ionogramme, phosphore","Scanner si chute ou plaie du scalp ; <b>pas de neuroleptique</b> (seuil épileptogène)"]},
 {h:"📊 Surveillance",i:["PA, FC, température, conscience, ionogramme, créatinine, phosphorémie"]}]},
L_agw:{c:"r",t:"Encéphalopathie de Gayet-Wernicke",s:"Carence en B1",x:[
 {h:"🔎 Triade",i:["Confusion, ataxie, troubles oculomoteurs","Précipitée par un <b>glucosé sans B1</b>","Évolution vers le syndrome de Korsakoff (amnésie, fabulations)"]},
 {h:"💊",i:["Vitamine B1 IV à forte dose en urgence"]}]},
L_amaint:{c:"b",t:"Après le sevrage",s:"Rang B",x:[
 {h:"💊 Médicaments",i:["Maintien de l'abstinence : <b>acamprosate, naltrexone, disulfirame</b>","Réduction : <b>nalméfène</b> (CI avec la méthadone et tout opioïde), <b>baclofène</b>"]},
 {h:"🤝",i:["CSAPA, groupes d'entraide, entretien motivationnel, traiter les comorbidités"]}]},

L_bhosp:{c:"o",t:"Ne pas arrêter la BZD",s:"Prévenir la confusion",x:[
 {h:"✋ Conduite",i:["<b>Poursuivre la BZD habituelle</b> : l'arrêt brutal donne un sevrage (anxiété, tremblements, confusion, convulsions)","Hydratation, rappel de la date et du lieu, lunettes, appareils auditifs, mobilisation"]}]},
L_bint:{c:"r",t:"Intoxication aux BZD",s:"Sujet âgé surtout",x:[
 {h:"🔎 Signes",i:["Sédation, ataxie, dysarthrie, confusion, chutes ; coma avec dépression respiratoire si alcool ou opioïdes"]},
 {h:"✋ Conduite",i:["Surveillance, réduction progressive ; éviter les BZD à demi-vie longue chez le sujet âgé"]}]},
L_bdep:{c:"o",t:"Dépendance aux BZD",s:"Rang A",next:"L_bsev",x:[
 {h:"🔎 Critères",i:["<b>Tolérance</b> (doses croissantes), poursuite malgré les troubles, <b>sevrage</b> à chaque tentative","Règles : anxiolytiques ≤ 12 semaines, hypnotiques ≤ 4 semaines ; zolpidem sur ordonnance sécurisée, 28 j"]}]},
L_bsev:{c:"o",t:"Sevrage des BZD",s:"Progressif · rang B",x:[
 {h:"✋ Conduite",i:["<b>Attendre la rémission d'un EDC</b>","Approche motivationnelle, <b>impliquer le pharmacien</b> et le médecin traitant","Décroissance progressive sur semaines ou mois ; jamais de flumazénil, pas de relais rapide par antihistaminique","Une baisse de dose est déjà un succès"]}]},

L_od:{c:"r",t:"Overdose opioïde",s:"Urgence vitale",next:"L_rdr",x:[
 {h:"🔎 Triade",i:["Coma + bradypnée + <b>myosis serré</b>","Piège : <b>perte de tolérance</b> à la sortie de prison"]},
 {h:"🚑 Traitement",i:["Voies aériennes, ventilation","<b>Naloxone</b> IV, IM ou intranasale en titration ; méthadone = demi-vie longue → <b>perfusion continue</b> et surveillance prolongée"]}]},
L_rdr:{c:"b",t:"Réduction des risques",s:"RDRD",x:[
 {h:"🛡️ Mesures",i:["Seringues stériles, récupération du matériel, préservatifs, testing","Sérologies VIH, VHB, VHC, vaccin VHB, kit de naloxone, CAARUD"]}]},
L_tso:{c:"o",t:"Traitement de substitution aux opiacés",s:"Rang B",x:[
 {h:"💊 TSO",i:["<b>Méthadone</b> : initiation en CSAPA ou à l'hôpital, ordonnance sécurisée (sirop 14 j, gélule 28 j)","<b>Buprénorphine haut dosage</b> : tout médecin, ordonnance sécurisée 28 j","Critères de dépendance (5C) : chronique, perte de contrôle, craving, compulsif, conséquences"]}]},
L_can:{c:"o",t:"Cannabis",s:"Rang A",x:[
 {h:"⚠️ Risques",i:["Aigu : tachycardie, anxiété, confusion, symptômes psychotiques","Chronique : syndrome amotivationnel, <b>précipite une schizophrénie</b> chez le vulnérable","<b>Sevrage</b> 24-72 h ; pas d'état de mal convulsif"]},
 {h:"🤝",i:["Pas de médicament : TCC, entretien motivationnel, thérapie familiale multidimensionnelle"]}]},
L_coc:{c:"r",t:"Cocaïne",s:"Rang A",x:[
 {h:"⚠️ Risques",i:["Agitation, tachycardie, HTA, mydriase, paranoïa ; <b>SCA</b>, AVC, perforation de la cloison","Sevrage d'allure dépressive"]},
 {h:"💊",i:["Aucun antidote, aucun TSO ; <b>hydroxyzine</b> en 1re intention si agitation ou anxiété"]}]},

L_jv:{c:"o",t:"Trouble du jeu vidéo",s:"Rang A",x:[
 {h:"🔎 Chercher",i:["EDC (l'addiction au jeu n'est pas un critère d'EDC), trouble bipolaire, <b>risque suicidaire</b>, TDAH, anxiété, co-addictions"]},
 {h:"🤝",i:["TCC, entretien motivationnel, thérapie familiale ; aucun médicament"]}]},
L_jha:{c:"o",t:"Jeu de hasard et d'argent pathologique",s:"Rang B",x:[
 {h:"🛡️ Protection",i:["<b>Interdiction volontaire de jeu</b> (casinos, sites agréés)","Accompagnement bancaire, surendettement ; sauvegarde de justice, curatelle, tutelle ; aide à l'entourage","0,5 % de jeu pathologique, ≈ 5 % de jeu à risque ; 10-20 % seulement demandent des soins"]}]},
L_jprev:{c:"g",t:"Prévention des addictions au jeu",s:"Rang B",x:[
 {h:"📢",i:["<b>Primaire</b> : informer le public et les jeunes (affichage dans les points de vente, lycées)","<b>Secondaire</b> : former les croupiers au repérage"]}]},

L_dpres:{c:"b",t:"Prescrire à un sportif",s:"Rang A",x:[
 {h:"✅ Réflexes",i:["Demander s'il fait de la compétition","Vérifier la notice et le site de l'<b>AFLD</b> ; sinon molécule alternative ou <b>AUT</b> (autorisation d'usage à des fins thérapeutiques)","Bêta-2 inhalés (salbutamol, formotérol, salmétérol) autorisés ; corticoïdes systémiques interdits en compétition"]}]},
L_ds1:{c:"v",t:"Anabolisants (S1)",s:"Interdits en permanence",x:[{h:"🔎",i:["Acné, calvitie, LH et FSH basses, atrophie testiculaire, infertilité ; risques CV, hépatiques, psy"]}]},
L_ds2:{c:"v",t:"EPO (S2)",s:"Interdite en permanence",x:[{h:"🔎",i:["Polyglobulie → thromboses ; passeport biologique","Classes : S0-S5 en permanence, S6-S9 en compétition, P1 bêtabloquants selon le sport ; la caféine n'est pas interdite"]}]},
L_dampd:{c:"r",t:"Dopage découvert",s:"Rang B",x:[{h:"✋",i:["Refuser le certificat, informer des risques, orienter vers l'<b>AMPD</b> (antenne médicale de prévention du dopage), transmission obligatoire (loi de 2006)"]}]},

L_anamb:{c:"o",t:"Anorexie mentale en ambulatoire",s:"Rang A",x:[
 {h:"🔎 DSM-5",i:["Restriction → poids bas, <b>peur intense de grossir</b>, <b>trouble de l'image du corps</b> (l'aménorrhée n'est plus un critère)"]},
 {h:"🤝",i:["Prise en charge multidisciplinaire ; <b>thérapie familiale en 1re intention</b> chez l'ado ± TCC ; <b>aucun médicament</b> avec AMM"]}]},
L_anhosp:{c:"r",t:"Hospitalisation",s:"Rang B, la moitié des annales",next:"L_sri",x:[
 {h:"🚨 Critères",i:["Perte ≥ 20 % en 3 mois, cassure de courbe","<b>Bradycardie</b>, hypotension, hypothermie, anomalies ECG","Hypoglycémie, <b>transaminases &gt; 10 N</b>, troubles ioniques sévères, insuffisance rénale, leucopénie","Idées ou geste suicidaire ; échec ambulatoire, épuisement familial"]}]},
L_sri:{c:"r",t:"Syndrome de renutrition inappropriée",s:"Le piège de la renutrition",x:[
 {h:"⚠️",i:["<b>Hypophosphorémie</b> (+ hypokaliémie, hypomagnésémie) → troubles du rythme, insuffisance cardiaque","Renutrition progressive, supplémentation, ionogramme et phosphorémie rapprochés"]}]},
L_bou:{c:"o",t:"Boulimie",s:"Rang A",x:[
 {h:"🔎",i:["Crises avec perte de contrôle + <b>compensations</b> (vomissements, laxatifs, sport, jeûne)","<b>Hypokaliémie</b>, alcalose, parotides, érosions dentaires, Mallory-Weiss"]}]},
L_hyp:{c:"o",t:"Hyperphagie boulimique",s:"Rang A",x:[
 {h:"🔎",i:["Crises <b>sans compensation</b> → surpoids, obésité, syndrome métabolique","Autres TCA : pica, mérycisme"]}]}
};
const RX={L_5a:"Conseil d'arrêt systématique (5A), aides et suivi",L_tsn:"Patch + formes orales ≈ 1 mg/cigarette, accompagnement",L_tsnf:"TSN ≈ 40 mg/j, expliquer que la nicotine n'est pas cancérigène",L_tsous:"Augmenter la dose de TSN",L_t2:"Varénicline en 2e intention",
L_afr:"Rappeler les repères de consommation",L_aris:"Intervention brève (RPIB)",L_adep:"Orientation addictologique spécialisée",L_asev:"Diazépam décroissant, hydratation, vitamine B1",L_aconv:"Glycémie, scanner si chute, diazépam forte dose dégressif",L_adt:"USI, B1 IV avant glucosé, diazépam IV, réhydratation",L_agw:"Vitamine B1 IV forte dose en urgence",L_amaint:"Acamprosate, naltrexone ou disulfirame ; nalméfène ou baclofène pour réduire",
L_bhosp:"Poursuivre la BZD habituelle, prévenir la confusion",L_bint:"Surveillance, réduction progressive de la BZD",L_bdep:"Évaluer la dépendance, respecter les durées de prescription",L_bsev:"Décroissance progressive avec le pharmacien, après l'EDC",
L_od:"Ventilation + naloxone en titration puis perfusion continue",L_rdr:"Matériel stérile, sérologies, kit de naloxone",L_tso:"Méthadone (CSAPA) ou buprénorphine haut dosage",L_can:"TCC, entretien motivationnel, thérapie familiale",L_coc:"Hydroxyzine, surveillance cardiaque, pas d'antidote",
L_jv:"Chercher EDC, risque suicidaire, TDAH · TCC",L_jha:"Interdiction volontaire de jeu, curatelle, surendettement",L_jprev:"Information du public et des jeunes",
L_dpres:"Vérifier sur le site de l'AFLD, alternative ou AUT",L_ds1:"Penser anabolisants (S1)",L_ds2:"Penser EPO (S2)",L_dampd:"Refuser le certificat, orienter vers l'AMPD",
L_anamb:"Thérapie familiale ± TCC, suivi multidisciplinaire",L_anhosp:"Hospitaliser, renutrition prudente",L_sri:"Renutrition progressive, surveiller le phosphore",L_bou:"Ionogramme (kaliémie), TCC",L_hyp:"Prise en charge des crises et du poids, TCC"};
const GRP=[["L_5a","L_tsn","L_tsnf","L_tsous","L_t2"],["L_afr","L_aris","L_adep","L_amaint"],["L_asev","L_aconv","L_adt","L_agw"],["L_bhosp","L_bint","L_bdep","L_bsev"],["L_od","L_rdr","L_tso","L_can","L_coc"],["L_jv","L_jha","L_jprev"],["L_dpres","L_ds1","L_ds2","L_dampd"],["L_anamb","L_anhosp","L_sri","L_bou","L_hyp"]];
const EXTRA=["Neuroleptique sédatif en première intention","Flumazénil pour sevrer","Benzodiazépine au long cours en remplacement"];
const CASES=[
{v:"M. D., 50 ans, consulte pour une entorse. Il fume un paquet par jour et n'a jamais parlé du tabac.",p:["root","tab","L_5a"]},
{v:"Mme T., 44 ans, veut arrêter : <b>1re cigarette dans les 5 min</b>, <b>40 par jour</b>. Elle refuse les substituts « qui donnent le cancer ».",p:["root","tab","tabd","L_tsnf"]},
{v:"Un patient sous patch 21 mg depuis 15 jours est <b>irritable, dort mal</b> et a des envies très fortes.",p:["root","tab","L_tsous"]},
{v:"M. B., 48 ans, AUDIT-C à 4 : 3 verres trois fois par semaine, jamais le matin, aucun signe de manque.",p:["root","alc","alcr","L_aris"]},
{v:"M. A., 50 ans, hospitalisé pour anémie macrocytaire (16 verres par jour) : à H24, <b>tremblements, sueurs, tachycardie</b>, bien orienté.",p:["root","alc","alcs","L_asev"]},
{v:"Mme C., hospitalisée pour une chute avec plaie du scalp : à J3, <b>désorientée, zoopsies, 38,5 °C</b>, déshydratée.",p:["root","alc","alcs","L_adt"]},
{v:"Un patient alcoolodépendant reçoit un sérum glucosé aux urgences ; il devient <b>confus, ataxique</b>, avec un nystagmus.",p:["root","alc","alcs","L_agw"]},
{v:"Mme B., 87 ans, sous lorazépam depuis des années, est hospitalisée pour une pneumonie.",p:["root","bzd","L_bhosp"]},
{v:"M. R. prend de plus en plus de BZD depuis des années ; chaque tentative d'arrêt le rend très tendu. Il est en plein EDC.",p:["root","bzd","L_bdep","L_bsev"]},
{v:"Un homme est retrouvé inconscient <b>4 jours après sa sortie de prison</b> ; il a acheté de la méthadone dans la rue. <b>Myosis serré</b>, FR à 6/min.",p:["root","drg","L_od","L_rdr"]},
{v:"La mère d'un garçon de 17 ans qui fume du cannabis tous les soirs s'inquiète pour sa santé mentale.",p:["root","drg","L_can"]},
{v:"Léo, 16 ans, joue 10 h par jour en ligne, ne va plus au lycée, s'isole.",p:["root","comp","L_jv"]},
{v:"Un cycliste licencié de 24 ans a besoin d'un traitement pour son asthme d'effort avant une course.",p:["root","dop","L_dpres"]},
{v:"Un culturiste de 28 ans a de l'acné, une calvitie précoce et des testicules petits ; LH et FSH effondrées.",p:["root","dop","L_ds1"]},
{v:"Camille, 15 ans, IMC 14,5 : <b>FC 38/min, K 2,9 mmol/L, ASAT à 12 N</b>, perte de 9 kg en 3 mois.",p:["root","tca","tcah","L_anhosp","L_sri"]},
{v:"Julie, 19 ans, poids normal, crises nocturnes suivies de <b>vomissements provoqués</b> ; kaliémie à 3,1.",p:["root","tca","L_bou"]}
];
window.BIG=window.BIG||{};window.BIG['Addicto · conf 16/12']={u:'psy',title:'Conf psy-addicto 2 · arbre à choix',sub:'Tabac (75) · alcool (76) · benzodiazépines (77) · drogues (78) · addictions comportementales (79) · dopage (80) · TCA (71) · conf du Dr Oudin, 16/12',src:'Sources : diaporama de la conf du 16/12/2026 · LiSA 2026 items 71, 75 à 80 · annales 2017-2025 des rapports d\'annales.',N,RX,GRP,EXTRA,CASES};
})();
