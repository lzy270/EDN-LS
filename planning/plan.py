import datetime as dt, json, collections
D=dt.date
start,end=D(2026,10,18),D(2026,11,15)
days=[start+dt.timedelta(i) for i in range((end-start).days+1)]
work=[d for d in days if d.weekday()!=5]
NAMES={}
PREP={'209','188','208','75','205','110'}
def jh(n,h):
    if n in PREP: return max(1.0,round(h*1.25*4)/4)
    return min(2.5,max(1.0,round(h*1.7*4)/4))
def it(n,name,mat,h,dl=None,pre=None): NAMES[n]=(name,mat); return dict(n=n,h=jh(n,h),dl=dl,pre=pre)
# items to do (J0)
todo=[
 it('209','BPCO','Pneumo',1.0,D(2026,10,18)), it('188','Asthme, rhinite','Pneumo',1.0,D(2026,10,18)), it('208','Insuffisance respiratoire chronique','Pneumo',0.9,D(2026,10,18)),
 it('75','Addiction au tabac','Pneumo',0.8,D(2026,10,19)), it('205','Hémoptysie','Pneumo',0.7,D(2026,10,19)), it('110','Troubles du sommeil','Pneumo',0.7,D(2026,10,19)),
 it('170','Paludisme','Infectio',1.5,D(2026,10,22)), it('171','Gale et pédiculose','Infectio',0.5,D(2026,10,22)), it('172','Parasitoses digestives','Infectio',0.75,D(2026,10,22)),
 it('174','Infections chez les migrants','Infectio',0.75,D(2026,10,22)), it('175','Voyage en pays tropical','Infectio',0.75,D(2026,10,22)), it('218','Éosinophilie','Infectio',0.75,D(2026,10,22)),
 it('186','Allergies respiratoires','Pneumo',0.75,D(2026,10,27)), it('203','Dyspnée aiguë et chronique','Pneumo/Cardio',1.0,D(2026,10,27)), it('204','Toux chez l’adulte','Pneumo',0.75,D(2026,10,27)),
 it('162','IST','Infectio',0.5,D(2026,10,29)), it('169','VIH','Infectio',1.5,D(2026,10,29)), it('166','Grippe','Infectio',0.75,D(2026,10,29)), it('366','AES','Infectio',0.6,D(2026,10,29)),
 it('190','Fièvre prolongée','Infectio',0.75,D(2026,10,29)), it('217','Syndrome mononucléosique','Infectio',0.75,D(2026,10,29)), it('220','Adénopathies superficielles','Infectio',0.75,D(2026,10,29)),
 it('165','Oreillons','Infectio',0.5,D(2026,10,29)), it('168','Herpès virus','Infectio',1.0,D(2026,10,29)), it('173','Zoonoses (dont rage)','Infectio',0.75,D(2026,10,29)),
 it('231','ECG','Cardio',1.5,D(2026,11,3)), it('236','Troubles de conduction','Cardio',1.0,D(2026,11,3)), it('235','Péricardite aiguë','Cardio',0.9,D(2026,11,3)), it('226','TVP et embolie pulmonaire','Cardio/Pneumo',1.4,D(2026,11,3)),
 it('163','Coqueluche','Infectio',0.5,D(2026,11,5)), it('176','Diarrhées infectieuses','Infectio',1.0,D(2026,11,5)),
 it('234','Insuffisance cardiaque','Cardio',1.5,D(2026,11,8)),
 it('167','Hépatites virales','Infectio',1.25,D(2026,11,1)), it('177','Prescription des anti-infectieux','Infectio',1.25,D(2026,11,2)), it('330','Antithrombotiques','Cardio/Pneumo',1.25,D(2026,11,3)),
 it('206','Épanchement pleural','Pneumo',1.0,D(2026,11,3)), it('207','Opacités et masses intrathoraciques','Pneumo',1.0,D(2026,11,5)), it('360','Pneumothorax','Pneumo',0.8,D(2026,11,5)),
 it('359','Détresse respiratoire aiguë','Pneumo',0.9,D(2026,11,5)), it('309','Tumeurs du poumon','Pneumo',1.25,D(2026,11,6)), it('210','Pneumopathies interstitielles diffuses','Pneumo',1.25,D(2026,11,7)),
 it('211','Sarcoïdose','Pneumo',0.9,D(2026,11,8)), it('338','Œdème de Quincke, anaphylaxie','Pneumo',0.6,D(2026,11,9)), it('359b','Corps étranger des voies aériennes','Pneumo',0.4,D(2026,11,10)),
 it('331','Arrêt cardiocirculatoire','Cardio',0.8,D(2026,11,8)), it('342','Malaise, perte de connaissance','Cardio',0.8,D(2026,11,9)), it('237','Palpitations','Cardio',0.6,D(2026,11,9)), it('238','Souffle cardiaque de l’enfant','Cardio',0.4,D(2026,11,10)),
 it('215','Purpuras','Infectio',0.6,D(2026,11,8)), it('357','Péritonite aiguë','Infectio',0.6,D(2026,11,9)), it('191','Fièvre chez l’immunodéprimé','Infectio',0.6,D(2026,11,10)), it('178','Risques émergents, bioterrorisme','Infectio',0.4,D(2026,11,10)),
]
old=[('4','Sécurité du patient, IAS','Infectio'),('27','Risques fœtaux','Infectio'),('145','Surveillance des maladies transmissibles','Infectio'),('146','Vaccinations','Infectio'),
('147','Fièvre aiguë','Infectio'),('148','Infections naso-sinusiennes','Infectio'),('149','Angines','Infectio'),('150','Otites','Infectio'),('151','Méningites','Infectio'),
('152','Endocardite','Infectio/Cardio'),('153','Porteurs de valve','Infectio/Cardio'),('154','Infections bronchopulmonaires','Infectio/Pneumo'),('155','Infections cutanées','Infectio'),
('156','IOA','Infectio'),('157','Bactériémie','Infectio'),('159','Tuberculose','Infectio/Pneumo'),('160','Tétanos','Infectio'),('161','Infections urinaires','Infectio'),
('221','Athérome','Cardio'),('222','FDR cardiovasculaire','Cardio'),('223','Dyslipidémies','Cardio'),('230','Douleur thoracique','Cardio/Pneumo'),('224','HTA','Cardio'),
('339','SCA','Cardio'),('225','Artériopathies','Cardio'),('233','Valvulopathies','Cardio'),('232','Fibrillation atriale','Cardio')]
for n,name,m in old: NAMES[n]=(name,m)
# old items order: priority to upcoming conferences
oldorder=['151','157','152','161','156','147','339','230','233','153','232','224','221','222','159','146','160','154','155','148','149','150','4','27','145','223','225']
CONF={D(2026,10,19):('Pneumo','Conf pneumo 1 · 14h-16h · Amphi Gutenberg',2.5),D(2026,10,23):('Infectio','Conf infectio · myco-parasito-migrants · 14h-17h',3.0),
D(2026,10,28):('Pneumo','Conf pneumo 2 · 14h-16h · salle 2.262',2.5),D(2026,10,30):('Infectio','Conf infectio · viro, IST · 14h-17h · Amphi Harvey',3.0),
D(2026,11,4):('Cardio','Conf cardio 1 · 14h-16h · Amphi Harvey',2.5),D(2026,11,6):('Infectio','Conf infectio · bactério 2 · 14h-17h',3.0),
D(2026,11,9):('Cardio','Conf cardio 2 · 14h-16h · Amphi Escarpit',2.5),D(2026,11,12):('Pneumo','Conf pneumo 3 · imagerie, GDS, EFR · 14h-16h',2.5),D(2026,11,13):('Cardio','Conf cardio 3 · 14h-16h · Amphi Paracelse',2.5)}
CAP=8.0
def nextwork(d):
    while d.weekday()==5: d+=dt.timedelta(1)
    return d
rev=collections.defaultdict(list)   # date -> [(item,label,h)]
def sched_reviews(n,d0,offsets,labels):
    for o,l in zip(offsets,labels):
        d=nextwork(d0+dt.timedelta(o))
        if d<=D(2026,11,11): rev[d].append((n,l,{'J1':0.15,'J3':0.2}.get(l,0.25)))
plan={}
queue=sorted(todo,key=lambda x:x['dl'])
oldq=list(oldorder)
anc_left=600
for d in work:
    day=dict(date=d,tasks=[],load=0.0)
    def add(kind,txt,h,item=None):
        day['tasks'].append(dict(kind=kind,txt=txt,h=round(h,2),item=item)); day['load']+=h
    if d in CONF: add('conf',CONF[d][1],CONF[d][2])
    # anchors
    if anc_left>0 and d<=D(2026,10,30):
        k=min(50,anc_left); anc_left-=k; add('anc',f'Ancrages Hypocampus : {k} en retard + ceux du jour',1.0)
    else: add('anc','Ancrages Hypocampus du jour',0.5)
    if d<D(2026,11,12): add('anki','Anki : révisions du jour (tous les paquets)',0.5)
    # reviews due
    for n,l,h in rev[d]: add('rev',f'{l} · item {n}',h,n)
    final = d>=D(2026,11,12)
    if final:
        continue_flag=True
    if not final:
        while queue and queue[0]['dl']<=d:
            x=queue.pop(0); add('j0',f'J0 · item {x["n"]}',x['h'],x['n']); sched_reviews(x['n'],d,[1,3,7,15],['J1','J3','J7','J15'])
        k=0
        while oldq and k<2 and day['load']+0.4<=CAP:
            n=oldq.pop(0); add('catch',f'Rattrapage (J de reprise) · item {n}',0.4,n); k+=1; sched_reviews(n,d,[6,16],['J+7','J+15'])
        while queue and day['load']+queue[0]['h']<=CAP+0.1:
            x=queue.pop(0); add('j0',f'J0 · item {x["n"]}',x['h'],x['n']); sched_reviews(x['n'],d,[1,3,7,15],['J1','J3','J7','J15'])
        while oldq and k<5 and day['load']+0.4<=CAP:
            n=oldq.pop(0); add('catch',f'Rattrapage (J de reprise) · item {n}',0.4,n); k+=1; sched_reviews(n,d,[6,16],['J+7','J+15'])
    # QCM fill
    if not final:
        rest=CAP-day['load']
        if rest>=0.5: add('qcm','QCM Hypocampus / annales sur les items vus récemment',min(rest,1.0))
    plan[d]=day
# final phase
FIN={D(2026,11,12):[('fin','Révision finale Pneumo : fiches 75, 110, 186, 188, 203-211',3.0),('qcm','Annales Pneumo (série chronométrée)',1.5)],
D(2026,11,13):[('fin','Révision finale Cardio : fiches 221-239, 339, 342, 330, 331',3.0),('qcm','Annales Cardio (série chronométrée)',1.0)],
D(2026,11,15):[('fin','Révision finale Infectio : fiches 4 à 366, priorité rang A',3.0),('fin','Relecture des « pièges » de toutes les fiches + points faibles notés',1.5),('qcm','Annales Infectio',1.0)]}
FIN[D(2026,11,10)]=[('fin','Annales mixtes chronométrées (cardio + pneumo + infectio) puis correction',1.75)]
FIN[D(2026,11,11)]=[('fin','Liste de tes points faibles : relire les fiches correspondantes',2.0)]
for d,l in FIN.items():
    for k,t,h in l: plan[d]['tasks'].append(dict(kind=k,txt=t,h=h,item=None)); plan[d]['load']+=h
print('restants J0:',[x['n'] for x in queue],'rattrapage restant',oldq,'ancrages restants',anc_left)
for d in work:
    p=plan[d]; j0=[t['item'] for t in p['tasks'] if t['kind']=='j0']; nrev=sum(1 for t in p['tasks'] if t['kind']=='rev')
    print(d.strftime('%a %d/%m'),round(p['load'],1),'J0',j0,'rev',nrev,'catch',[t['item'] for t in p['tasks'] if t['kind']=='catch'])
json.dump({'names':NAMES,'plan':[dict(date=d.isoformat(),load=round(plan[d]['load'],2),tasks=plan[d]['tasks']) for d in work],'conf':{k.isoformat():v for k,v in CONF.items()}},open('plan.json','w'),ensure_ascii=False,indent=1)
