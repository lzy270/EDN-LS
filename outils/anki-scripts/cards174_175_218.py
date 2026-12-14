from ankilib import Deck, build
m = Deck(1791480001174, "EDN::Maladies infectieuses::Item 174 - Migrants",
         "Item 174 · Pathologie infectieuse des migrants", "Pilly Étudiant 2023, item 174", "item174")
m.C("Selon l'Insee, un immigré est une personne {{c1::née à l'étranger sans la nationalité française}}, installée durablement en France (depuis au moins {{c2::1 an}}).", "A", 246)
m.T("Infections des migrants : 2 types", ["Type", "Exemples"], [
 ["Importées (pays d'origine)", "{{c1::Tuberculose, VIH, hépatites B et C, parasitoses tropicales, teignes}}"],
 ["Acquises en France (précarité)", "{{c2::Infections respiratoires et digestives, IST, tuberculose, VIH}}"],
], "A", 246)
m.C("Les prévalences de {{c1::l'infection à VIH, de la tuberculose et de l'hépatite B}} sont plus élevées chez les migrants que dans la population générale.", "A", 246)
m.C("Dépistage systématique chez un migrant : sérologies {{c1::VIH, VHB (Ag HBs, Ac anti-HBs, Ac anti-HBc) et VHC}}. Si pays à forte incidence de tuberculose : {{c2::radiographie thoracique}} (et IDR ou IGRA avant 18 ans).", "A", 247)
m.C("Migrant d'Afrique subsaharienne : demander une {{c1::sérologie de schistosomose}}. Troubles digestifs : {{c2::3 EPS}}. Hématurie : {{c3::parasitologie des urines + sérologie de schistosomose}}.", "B", 247)
m.C("Le dépistage du VIH chez un migrant doit être {{c1::répété}}, car de nombreuses infections ont lieu {{c2::après l'arrivée en France}}.", "A", 250)
m.C("Chez le migrant, le risque de tuberculose est maximal pendant les {{c1::5 premières années}} après l'arrivée.", "A", 249)
m.C("Avant une corticothérapie chez tout patient ayant vécu en zone tropicale : traitement présomptif de {{c1::l'anguillulose par ivermectine}}.", "A", 247)
m.C("Ankylostomose : à évoquer devant une {{c1::anémie par carence martiale}} chez un migrant.", "B", 247)
m.C("Neurocysticercose : à évoquer devant une {{c1::comitialité}} chez un migrant venant d'une zone d'élevage porcin (<i>Taenia solium</i>).", "B", 247)
m.C("Filarioses : microfilarémie maximale {{c1::à midi}} pour la loase et {{c2::à minuit}} pour les filarioses lymphatiques.", "B", 247)
m.C("Leishmaniose viscérale (kala-azar) : {{c1::fièvre, splénomégalie, pancytopénie}}. Diagnostic sur {{c2::myélogramme et sérologie}}.", "B", 248)
m.C("Forte prévalence du VHC chez les migrants originaires {{c1::d'Égypte}}.", "B", 250)
m.T("Accès aux soins des migrants", ["Dispositif", "Conditions"], [
 ["AME", "{{c1::En France depuis > 3 mois, sans titre de séjour, faibles ressources}}"],
 ["PUMa", "{{c2::Séjour régulier > 3 mois ou demande d'asile}}"],
 ["Soins urgents", "{{c3::Pronostic vital engagé, sans autre droit}}"],
], "A", 250)
m.C("Lieux de soins gratuits pour les migrants : {{c1::PASS}} (hôpital public), CeGIDD, {{c2::CLAT}}, centres de vaccination, PMI, CPEF.", "A", 250)
m.C("Pour l'entretien avec un migrant, on recommande un {{c1::interprète professionnel, extérieur à l'entourage}} (neutralité, confidentialité).", "A", 250)
m.C("Rattrapage vaccinal du migrant : {{c1::DTCP, rougeole, méningocoque C}} ; {{c2::BCG}} chez les moins de 15 ans nés dans un pays de forte prévalence.", "B", 251)
m.C("Migrant retournant dans son pays : conseils aux voyageurs, {{c1::prophylaxie antipalustre}} et, si zone d'endémie, vaccin contre {{c2::la fièvre jaune}}.", "B", 251)

v = Deck(1791480001175, "EDN::Maladies infectieuses::Item 175 - Voyage en pays tropical",
         "Item 175 · Voyage en pays tropical", "Pilly Étudiant 2023, item 175", "item175")
v.C("Au retour d'un séjour tropical, le premier diagnostic à évoquer devant toute fièvre est {{c1::le paludisme à <i>P. falciparum</i>}}. La 2<sup>e</sup> cause de fièvre au retour est {{c2::la dengue}}.", "A", 253)
v.C("Infection la plus fréquente au cours d'un voyage tropical : {{c1::la diarrhée}}. Premières causes de rapatriement et de décès : {{c2::traumatismes et accidents cardiovasculaires}}.", "A", 253)
v.C("Voyageurs les plus à risque : {{c1::adultes jeunes en voyage non organisé de plusieurs semaines}}, {{c2::migrants retournant dans leur pays}}, immunodéprimés.", "A", 253)
v.C("Moustique vecteur de la dengue, du zika et du chikungunya : {{c1::<i>Aedes</i>}}, qui pique {{c2::le jour}} (l'anophèle pique la nuit).", "A", 254)
v.C("Prévention du péril fécal en voyage : {{c1::eau en bouteille capsulée}}, pas de glaçons, viandes et poissons bien cuits, fruits pelés, pas de crudités ni de coquillages, lavage des mains.", "A", 254)
v.C("Ne pas se baigner en eau douce stagnante en zone tropicale : risque de {{c1::schistosomose}} et de leptospirose. Ne pas marcher pieds nus : {{c2::anguillulose, ankylostomose, larva migrans}}.", "A", 254)
v.C("Turista : d'origine bactérienne dans plus de la moitié des cas, surtout {{c1::<i>E. coli</i> entérotoxinogène}}. Elle survient la {{c2::1<sup>re</sup> semaine}} et guérit en 3-5 jours.", "A", 255)
v.C("Traitement de la turista : {{c1::réhydratation}} toujours, {{c2::racécadotril}} si besoin. Antibiotique seulement si diarrhée invasive ou terrain à risque : {{c3::azithromycine}}. Pas d'antibioprophylaxie.", "A", 255)
v.T("Vaccins du voyageur", ["Vaccin", "Indication"], [
 ["Fièvre jaune", "{{c1::Afrique intertropicale et Amazonie, en centre agréé}}"],
 ["Méningocoque ACYW", "{{c2::Obligatoire pour les pèlerinages en Arabie saoudite}}"],
 ["Hépatite A", "{{c3::Tout séjour en pays à hygiène précaire, dès 1 an}}"],
 ["Typhoïde", "{{c4::Séjour prolongé ou précaire (sous-continent indien)}}"],
], "A", 256)
v.C("Avant un vaccin hépatite A, une sérologie IgG anti-VHA est proposée aux sujets {{c1::nés avant 1945, ayant vécu en zone d'endémie ou ayant un antécédent d'ictère}}.", "A", 256)
v.C("Le vaccin rabique pré-exposition {{c1::ne dispense pas}} des injections après une morsure, mais il évite {{c2::les immunoglobulines}} (2 rappels suffisent).", "A", 256)
v.C("Le vaccin contre la fièvre jaune est un vaccin {{c1::vivant atténué}}, authentifié par un {{c2::centre agréé de vaccinations internationales}}.", "A", 256)
v.C("Voyage : vaccin contre la rougeole possible dès {{c1::6 mois}} chez l'enfant en zone de forte endémie.", "A", 256)
v.T("Fièvre au retour : incubation", ["Délai", "Causes"], [
 ["< 7 jours", "{{c1::Arboviroses (dengue, chikungunya, zika), diarrhées bactériennes}}"],
 ["7 à 14 jours", "{{c2::Paludisme, typhoïde, leptospirose, rickettsioses, primo-infection VIH}}"],
 ["> 14 jours", "{{c3::Paludisme, hépatites, schistosomose en invasion ; plus tard amœbose hépatique, leishmaniose}}"],
], "A", 257)
v.C("Dengue : {{c1::leucopénie et thrombopénie marquées, CRP basse}}, éruption vers J3-J5. Diagnostic : {{c2::PCR les 5 premiers jours}}, puis sérologie.", "A", 258)
v.C("Fièvre au retour avec ALAT > 10 N et ictère suivant la fièvre : {{c1::hépatite virale}}.", "A", 258)
v.C("Fièvre au retour avec escarre d'inoculation : {{c1::rickettsiose}}.", "A", 259)
v.C("Fièvre au retour avec hyperéosinophilie et urticaire après baignade en eau douce : {{c1::schistosomose en phase d'invasion}}.", "A", 258)
v.C("Courbe thermique : fièvre {{c1::récurrente}} → paludisme, borréliose ; fièvre {{c2::en plateau}} → typhoïde, viroses.", "B", 257)
v.C("Fièvre avec signes hémorragiques au retour : paludisme, hépatite fulminante, leptospirose, dengue, {{c1::fièvres hémorragiques virales}} (Ebola, Lassa) qui imposent des {{c2::précautions complémentaires}} et l'avis du CNR.", "A", 257)
v.C("Fièvre typhoïde : {{c1::pouls dissocié}}, fièvre en plateau à 40 °C, {{c2::tuphos}}, leuconeutropénie. Confirmation par {{c3::hémocultures}}. Déclaration obligatoire.", "B", 261)
v.T("Diarrhée au retour", ["Type", "Causes"], [
 ["Fébrile", "{{c1::Paludisme d'abord, salmonelles, shigelles, <i>Campylobacter</i>, <i>C. difficile</i>, hépatites A et E}}"],
 ["Non fébrile prolongée", "{{c2::Giardiose (la plus fréquente), amœbose, helminthoses, choléra}}"],
], "A", 258)
v.C("Lésion cutanée serpigineuse du pied après marche sur une plage : {{c1::larva migrans cutanée ankylostomienne}}.", "A", 259)

e = Deck(1791480001218, "EDN::Maladies infectieuses::Item 218 - Éosinophilie",
         "Item 218 · Éosinophilie", "Pilly Étudiant 2023, item 218", "item218")
e.C("Éosinophilie : éosinophiles > {{c1::0,5 G/L}}, confirmés sur {{c2::une 2<sup>e</sup> NFS}}. Hyperéosinophilie : > {{c3::1,5 G/L}}.", "A", 310)
e.C("Causes d'éosinophilie par fréquence : {{c1::allergiques (médicaments, atopie)}}, puis {{c2::parasitaires}}, plus rarement néoplasiques ou systémiques.", "A", 310)
e.C("Parmi les parasitoses, seules les {{c1::helminthoses}} donnent une éosinophilie.", "A", 310)
e.C("Complications d'une éosinophilie chronique : {{c1::fibrose endomyocardique (endocardite de Löffler)}}, {{c2::thromboses}}, atteintes digestives, pulmonaires, cutanées, neurologiques.", "B", 310)
e.T("Éosinophilie : situations d'urgence", ["Situation", "Contexte"], [
 ["{{c1::Hyperinfestation à <i>Strongyloides</i>}}", "Immunodéprimé (anguillulose maligne)"],
 ["{{c2::DRESS}}", "Médicament, éruption, fièvre, atteinte viscérale"],
 ["{{c3::GEPA}}", "Vascularite, asthme"],
], "A", 313)
e.C("DRESS : éruption, {{c1::hyperéosinophilie}}, fièvre, adénopathies et atteinte viscérale ({{c2::hépatite fulminante, néphropathie interstitielle}}).", "A", 311)
e.C("Éosinophilie médicamenteuse : apparition {{c1::2 à 8 semaines}} après l'introduction ; surveiller {{c2::créatinine et bilan hépatique}} jusqu'à normalisation ; déclarer à la {{c3::pharmacovigilance}}.", "A", 311)
e.C("Atopie : éosinophilie {{c1::modérée (< 1 G/L) et fluctuante}} selon la saison.", "A", 311)
e.C("Helminthoses cosmopolites (acquises en France) : {{c1::toxocarose}}, ténia, oxyure, distomatose, trichinellose, anisakidose, échinococcoses.", "A", 310)
e.C("Helminthoses tropicales donnant une éosinophilie : {{c1::anguillulose, ascaridiose, filarioses (loase), schistosomoses}}.", "A", 310)
e.C("L'EPS ne devient positif que {{c1::2 à 3 mois}} après l'infestation (maturation des vers).", "A", 311)
e.T("Bilan parasitaire d'une éosinophilie", ["Contexte", "Bilan"], [
 ["Pas de voyage tropical", "{{c1::3 EPS + sérologie toxocarose}}"],
 ["Voyage tropical", "{{c2::EPS avec Baermann × 3, sérologies anguillulose et toxocarose, IgE ± schistosomose, filarioses}}"],
], "A", 313)
e.B("Bilan de débrouillage d'une éosinophilie ?", "<ul><li>NFS avec frottis</li><li>Ionogramme, créatinine</li><li>Bilan hépatique complet</li><li>CPK, CRP</li><li>Radiographie thoracique</li><li>ECG</li></ul>", "A", 313)
e.C("Interrogatoire devant une éosinophilie : médicaments introduits dans les {{c1::6 derniers mois}}, voyages (même anciens), habitudes alimentaires, contacts avec les animaux.", "A", 313)
e.C("Asthme + éosinophilie : penser à {{c1::l'aspergillose bronchopulmonaire allergique}}, à {{c2::la GEPA}} et à la triade de Widal.", "B", 313)
e.C("Syndrome hyperéosinophilique : éosinophilie > {{c1::1,5 G/L}} depuis plus de {{c2::6 mois}}, sans autre cause, liée à une anomalie clonale.", "B", 311)
e.C("Causes systémiques et endocriniennes d'éosinophilie : GEPA, polyarthrite rhumatoïde, pemphigoïde bulleuse, {{c1::emboles de cholestérol}}, {{c2::insuffisance surrénale}}.", "B", 311)
e.C("Après un bilan tropical non contributif, un traitement présomptif associant {{c1::albendazole, ivermectine et praziquantel}} peut être proposé sur avis spécialisé.", "B", 311)
print(len(m.notes), len(v.notes), len(e.notes)); print(build("inf/EDN_Items174-175-218.apkg", [m, v, e]))
