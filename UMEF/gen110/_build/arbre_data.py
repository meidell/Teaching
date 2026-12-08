#!/usr/bin/env python3
"""GEN 110 séance 7, part 4: the invented dataset for the decision tree.
800 accounts of the invented platform Ondeo, each labelled real or fake.
Writes data/comptes.csv (French headers) and data/accounts.csv (English).
Run: python3 _build/arbre_data.py   (fixed seed: the files never change)"""
import random, os, csv
R=random.Random(7127); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows=[]
for i in range(800):
    fake=R.random()<0.30
    if fake:
        age=max(1,int(R.gauss(45,30)))            # days since the account was created
        per_day=max(5,int(R.gauss(160,70)))       # streams per day
        secs=max(20,round(R.gauss(38,9),1))       # mean seconds listened per stream
        night=min(98,max(5,round(R.gauss(58,18)))) # % of streams between 0h and 6h
        tracks=max(1,int(R.gauss(9,6)))           # different tracks played in a month
        paid=1 if R.random()<0.25 else 0          # pays a subscription
    else:
        age=max(1,int(R.gauss(520,330)))
        per_day=max(1,int(R.gauss(38,28)))
        secs=max(20,round(R.gauss(128,48),1))
        night=min(98,max(0,round(R.gauss(14,11))))
        tracks=max(1,int(R.gauss(85,45)))
        paid=1 if R.random()<0.45 else 0
    if R.random()<0.07: fake=not fake             # 7 % of labels do not follow the pattern
    rows.append((age,per_day,secs,night,tracks,paid,fake))
R.shuffle(rows)
def write(fn,head,yes,no):
    with open(os.path.join(ROOT,'data',fn),'w',newline='',encoding='utf-8') as f:
        w=csv.writer(f); w.writerow(head)
        for i,r in enumerate(rows): w.writerow(['C%04d'%(i+1)]+list(r[:6])+[yes if r[6] else no])
write('comptes.csv',['compte','age_du_compte_jours','ecoutes_par_jour','secondes_par_ecoute','part_nuit_pct','titres_differents','abonnement_payant','type'],'faux','vrai')
write('accounts.csv',['account','account_age_days','streams_per_day','seconds_per_stream','night_share_pct','different_tracks','paid_subscription','type'],'fake','real')
print(len(rows),'rows')
