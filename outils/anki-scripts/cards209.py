from ankilib import Deck, build
d = Deck(1791480002209, "EDN::Pneumologie::Item 209 - BPCO",
         "Item 209 · BPCO", "Collège de Pneumologie 9e éd., item 209", "item209")
d.C("BPCO = {{c1::symptômes respiratoires chroniques}} (dyspnée, toux, expectoration ou infections basses répétées) ET {{c2::trouble ventilatoire obstructif non complètement réversible}} aux EFR à l'état stable.", "A", 230)
d.C("TVO = rapport {{c1::VEMS/CVF < 0,70}} {{c2::après bronchodilatateur}}, en valeur {{c3::mesurée (pas en % de la théorique)}}.", "A", 234)
d.C("Bronchite chronique : définition {{c1::clinique}} = toux productive quotidienne au moins {{c2::3 mois par an}} pendant au moins {{c3::2 années consécutives}}. Sans TVO, ce {{c4::n'est pas une BPCO}}.", "A", 230)
d.C("Emphysème : définition {{c1::anatomopathologique}} = élargissement permanent des espaces aériens distaux avec {{c2::destruction des parois alvéolaires}}, sans fibrose. Il est affirmé au {{c3::scanner}}.", "A", 230)
d.C("Exacerbation de BPCO : majoration de la dyspnée et/ou toux/expectoration qui s'aggravent sur moins de {{c1::14 jours}}. Elle est dite grave si elle nécessite {{c2::une hospitalisation}}.", "A", 230)
d.C("Principal facteur de risque de BPCO : {{c1::le tabac}} (> {{c2::80 %}} des patients). Expositions professionnelles : au moins {{c3::15 %}} des BPCO.", "A", 231)
d.C("Facteur génétique de BPCO : {{c1::déficit en alpha-1 antitrypsine}}, responsable d'un emphysème {{c2::panlobulaire}} précoce. Dosage recommandé {{c3::au moins une fois chez tout patient BPCO}}.", "B", 232)
d.C("Les 3 principales causes de décès dans la BPCO : {{c1::insuffisance respiratoire aiguë}}, {{c2::causes cardiovasculaires}}, {{c3::cancer bronchique}}.", "A", 232)
d.C("Symptôme principal de la BPCO : {{c1::la dyspnée d'effort}}, tardive et sous-estimée, à rechercher chez {{c2::tout fumeur}} et à coter avec l'échelle {{c3::mMRC}}.", "A", 233)
d.T("Échelle mMRC de la dyspnée", ["Stade", "Le patient est essoufflé…"], [
 ["0", "{{c1::Uniquement pour un effort important}}"],
 ["1", "{{c2::Quand il se dépêche à plat ou monte une pente légère}}"],
 ["2", "{{c3::Marche moins vite que les gens de son âge ou doit s'arrêter à son rythme}}"],
 ["3", "{{c4::S'arrête après 90 m ou quelques minutes à plat}}"],
 ["4", "{{c5::Ne peut pas quitter la maison, essoufflé à l'habillage}}"],
], "A", 233)
d.C("Réversibilité significative du TVO = augmentation du VEMS de {{c1::200 mL ET 12 %}} après bronchodilatateur. Une réversibilité {{c2::complète}} écarte la BPCO et oriente vers {{c3::un asthme}}.", "A", 234)
d.C("Distension en pléthysmographie : CPT > {{c1::120 %}} et VR/CPT > {{c2::30 %}}. DLCO pathologique si < {{c3::70 %}} (emphysème).", "B", 234)
d.C("Radiographie thoracique dans la BPCO : {{c1::aucun intérêt pour le diagnostic positif}}. Elle peut montrer une distension : {{c2::coupoles aplaties, horizontalisation des côtes, élargissement des espaces clairs rétrosternal et rétrocardiaque}}.", "B", 236)
d.C("Gaz du sang dans la BPCO : {{c1::pas systématiques}}, indiqués en cas de suspicion {{c2::d'insuffisance respiratoire chronique}}.", "B", 235)
d.T("Classification GOLD 1-4 (VEMS post-BD, si VEMS/CVF < 0,70)", ["Grade", "VEMS"], [
 ["GOLD 1 (léger)", "{{c1::≥ 80 %}}"],
 ["GOLD 2 (modéré)", "{{c2::50 à 79 %}}"],
 ["GOLD 3 (sévère)", "{{c3::30 à 49 %}}"],
 ["GOLD 4 (très sévère)", "{{c4::< 30 %}}"],
], "A", 239)
d.T("Classification GOLD A-B-E", ["Groupe", "Critères"], [
 ["A", "{{c1::0-1 exacerbation/an sans hospitalisation et mMRC < 2}}"],
 ["B", "{{c2::0-1 exacerbation/an sans hospitalisation et mMRC ≥ 2}}"],
 ["E", "{{c3::≥ 2 exacerbations/an ou ≥ 1 exacerbation hospitalisée}}"],
], "A", 239)
d.C("Diagnostics différentiels principaux de la BPCO : {{c1::l'asthme}} et {{c2::la dilatation des bronches}}.", "A", 238)
d.C("Seule mesure qui modifie de façon certaine l'histoire naturelle de la BPCO : {{c1::le sevrage tabagique}}.", "A", 240)
d.C("Escalade du traitement de fond de la BPCO selon {{c1::la dyspnée et les exacerbations}} (et non selon le VEMS) : 1 bronchodilatateur de longue durée → {{c2::bithérapie LAMA + LABA}} → {{c3::trithérapie avec corticoïde inhalé}} si exacerbations persistantes.", "A", 240)
d.C("Dans la BPCO, les corticoïdes inhalés ne sont {{c1::jamais prescrits en monothérapie}}. Ils exposent à un risque accru de {{c2::pneumonie}} et ne sont pas indiqués si les éosinophiles sont < {{c3::300/mm³}}.", "A", 242)
d.B("Mesures à proposer à tout patient BPCO ?", "<ul><li>Sevrage tabagique</li><li>Vaccins : grippe, pneumocoque (VPC 20 ou 21), SARS-CoV-2</li><li>Activité physique, conseils nutritionnels</li><li>Bronchodilatateur de courte durée à la demande</li><li>Vérifier la technique d'inhalation</li><li>EFR au moins annuelle</li></ul>", "A", 241)
d.C("Réadaptation respiratoire : indiquée en cas de {{c1::handicap respiratoire persistant}}, et à débuter dans les {{c2::3 mois}} suivant une exacerbation grave (réduit la mortalité).", "A", 243)
d.C("BPCO et bêtabloquants : {{c1::pas de contre-indication}} s'il existe une indication cardiologique (choisir un {{c2::cardiosélectif}}). Mucolytiques et antitussifs : {{c3::aucun intérêt}}.", "B", 242)
d.C("Bactéries des exacerbations de BPCO : {{c1::<i>H. influenzae</i>, pneumocoque, <i>M. catarrhalis</i>}}. <i>P. aeruginosa</i> si {{c2::VEMS < 30 %, DDB, hospitalisations ou antibiothérapies antérieures}}.", "A", 244)
d.B("Critères d'hospitalisation d'une exacerbation de BPCO ?", "<ul><li>Signes de gravité immédiate</li><li>Aggravation rapide, échec du traitement initial, doute diagnostique</li><li>Dyspnée à l'habillage à l'état basal</li><li>Âge avancé, fragilité, absence de soutien à domicile</li><li>OLD ou ventilation à domicile, ATCD de réanimation</li><li>Comorbidités (cardiovasculaires, neurologiques, alcool…)</li></ul>", "A", 244)
d.C("Exacerbation de BPCO : diagnostics différentiels à éliminer : {{c1::pneumonie, OAP, embolie pulmonaire, pneumothorax}}, prise de sédatifs ou d'O<sub>2</sub> à haut débit, traumatisme thoracique.", "A", 244)
d.C("Exacerbation de BPCO : traitement essentiel = {{c1::bronchodilatateurs inhalés de courte durée à fortes doses}} (nébulisation à l'hôpital).", "A", 245)
d.C("Antibiotiques dans l'exacerbation de BPCO : si expectoration {{c1::purulente}}, d'emblée si {{c2::VEMS < 30 %}}, sinon si elle persiste {{c3::48 h}}. 1<sup>re</sup> intention : {{c4::amoxicilline ± acide clavulanique}}, pendant {{c5::5 jours}}.", "A", 246)
d.C("Exacerbation de BPCO : oxygène pour une SpO<sub>2</sub> cible de {{c1::88-92 %}} ; corticoïdes oraux en 2<sup>e</sup> intention à {{c2::30-40 mg/j pendant 5 jours}} ; ventilation (VNI) si {{c3::acidose respiratoire, pH < 7,35}}.", "A", 246)
d.C("Après une exacerbation de BPCO : consultation du médecin traitant dans {{c1::la semaine}} et réadaptation respiratoire dans les {{c2::90 jours}}.", "A", 247)
print(len(d.notes)); print(build("pneumo_out/EDN_Item209_BPCO.apkg", [d]))
