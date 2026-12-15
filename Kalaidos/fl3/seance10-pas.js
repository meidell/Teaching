/* Séance 10.1 — six « Pas à pas » widgets, one per numbered card (15 Dec 2026).
   Jan Erik: "this is to complicated. can you build a widget for each of the
   steps that shows (step by step - click by click) how these accounts start,
   change and end for each of the 6 steps".
   Every figure is a figure the page already uses: cards 1, 2, 4, 5 and 6 =
   cas 2 (Alpibois M + Charpente Muller T, 80 %, 2028; the sheet WS_ROWS and
   its corrigé), card 3 = cas 1 (the machine 90 / 60, five years). Opening
   balances = the Cumul column (M + T). Engine: twalk.js. Counts nothing. */
(function(){
  if(!window.buildTWalk)return;

  /* ---- 1 · créances/dettes et charges/produits : rien ne change au bénéfice ---- */
  buildTWalk('tw1',{
    title:'Les quatre éliminations qui ne changent pas le bénéfice — cas 2, Alpibois (M) et Charpente Muller (T), 2028, en KCHF',
    acc:[
      {k:'pa',l:'Prêt à Charpente Muller',side:'A',o:200},
      {k:'pp',l:'Prêt d’Alpibois',side:'P',o:200},
      {k:'ara',l:'Actifs de régularisation',side:'A',o:4},
      {k:'pra',l:'Passifs de régularisation',side:'P',o:4},
      {k:'ven',l:'Ventes',side:'R',o:11300},
      {k:'cm',l:'Charges de marchandises',side:'C',o:7880},
      {k:'pf',l:'Produits financiers',side:'R',o:32},
      {k:'cf',l:'Charges financières',side:'C',o:8}
    ],
    start:{t:'Au départ : la colonne Cumul de la feuille',x:'Chaque compte montre la somme des comptes d’Alpibois (M) et de Charpente Muller (T) au 31.12.2028. Ces sommes contiennent encore quatre opérations que les deux sociétés ont faites entre elles. Pour le groupe, vu comme une seule entreprise, ces opérations n’ont pas eu lieu. Cliquez sur « Commencer » pour les éliminer une par une.'},
    steps:[
      {t:'Clic 1 · Le prêt de 200 disparaît des deux côtés du bilan',x:'Le 1.7.2027, Alpibois a prêté 200 à Charpente Muller. Le cumul montre ce prêt deux fois : une créance à l’actif chez M et une dette au passif chez T. Une entreprise ne se doit rien à elle-même. On débite la dette et on crédite la créance de 200 : les deux comptes tombent à 0.',e:[{d:'pp',c:'pa',a:200}]},
      {t:'Clic 2 · Les intérêts courus de 4 disparaissent aussi',x:'Au 31.12.2028, six mois d’intérêts ne sont pas encore payés : 200 × 4 % × 6 ÷ 12 = 4. M les a inscrits comme actif de régularisation, T comme passif de régularisation. On les élimine l’un contre l’autre.',e:[{d:'pra',c:'ara',a:4}]},
      {t:'Clic 3 · Les ventes internes de 300 sortent du compte de résultat',x:'En 2028, M a vendu à T des marchandises pour 300. Ces 300 sont dans les ventes de M et dans les charges de marchandises de T. Le groupe n’a rien vendu à un client du dehors. On débite les ventes et on crédite les charges de marchandises de 300 : les deux baissent du même montant.',e:[{d:'ven',c:'cm',a:300}]},
      {t:'Clic 4 · Les intérêts internes de 8 sortent aussi',x:'T a payé 8 d’intérêts à M en 2028 (200 × 4 %). C’est un produit financier chez M et une charge financière chez T. On élimine les deux du même montant.',e:[{d:'pf',c:'cf',a:8}]}
    ],
    end:{t:'À la fin : le groupe est plus petit, son bénéfice est le même',x:'Le bilan a perdu 204 à l’actif et 204 au passif. Le compte de résultat a perdu 308 de produits et 308 de charges. Le bénéfice du groupe n’a pas bougé, parce que chaque écriture enlève le même montant des deux côtés. Les produits financiers gardent 24 : c’est le dividende de T, éliminé dans le pas à pas 4. Les deux autres familles, les bénéfices intermédiaires et les dividendes, changent le bénéfice : voir les pas à pas 2, 3 et 4.'}
  });

  /* ---- 2 · bénéfice intermédiaire sur stocks (cas 2 : la mère livre) ---- */
  buildTWalk('tw2',{
    title:'Le bénéfice intermédiaire sur le stock — cas 2 : Alpibois (M) livre à Charpente Muller (T), marge 25 % du prix de vente, en KCHF',
    acc:[
      {k:'st',l:'Stock de T venant de M, au prix payé à M',side:'A',o:40,memo:true,note:'Dans les comptes de T seulement. Il est compris dans le compte Stocks à côté.'},
      {k:'sto',l:'Stocks',side:'A',o:1510},
      {k:'res',l:'Réserves',side:'P',o:2070},
      {k:'cm',l:'Charges de marchandises',side:'C',o:7880}
    ],
    start:{t:'Au départ : un stock qui contient une marge de la mère',x:'M vend à T avec une marge de 25 % du prix de vente : sur 100 facturés, 75 sont le prix de revient de M et 25 sont son bénéfice. Le compte gris montre ce stock dans les comptes de T, au prix que T a payé à M. Au 1.1.2028, il vaut 40, dont 10 de marge de M (40 × 25 %). Les trois autres comptes montrent la colonne Cumul au 31.12.2028.'},
    steps:[
      {t:'Clic 1 · T achète à M pour 300 pendant l’année',x:'En 2028, T achète des marchandises à M pour 300. Ce prix contient 75 de marge de M (300 × 25 %). M a inscrit cette marge dans son bénéfice 2028.',e:[{d:'st',a:300,memo:true,ot:'Fournisseurs (M)',lab:'achats à M'}]},
      {t:'Clic 2 · T revend à ses clients des marchandises payées 280',x:'T revend à des clients du dehors des marchandises qu’elle avait payées 280 à M. Pour ces marchandises, la marge de M est maintenant gagnée par le groupe : un client du dehors a payé. Il reste 60 en stock au 31.12.2028, dont 15 de marge (60 × 25 %). Cette marge n’est pas encore gagnée par le groupe : c’est le bénéfice intermédiaire.',e:[{c:'st',a:280,memo:true,ot:'Charges de marchandises de T',lab:'vendu à des clients'}]},
      {t:'Clic 3 · La marge du début (10) sort des réserves',x:'La marge de 10 dans le stock du 1.1.2028 a déjà été enlevée du bénéfice 2027, dans la consolidation de l’an passé. Mais les comptes individuels ne le savent pas : elle est encore dans les réserves de M et dans le stock de T. On la retire des réserves, pas du résultat 2028.',e:[{d:'res',c:'sto',a:10}]},
      {t:'Clic 4 · La variation de l’année (5) sort du résultat',x:'La marge dans le stock est passée de 10 à 15 : elle a augmenté de 5. Ces 5 sont dans le bénéfice 2028 de M, mais le groupe ne les a pas encore gagnés. On augmente les charges de marchandises de 5 : le bénéfice du groupe baisse de 5.',e:[{d:'cm',c:'sto',a:5}]}
    ],
    end:{t:'À la fin : le stock est au prix de revient du groupe',x:'Le stock consolidé vaut 1’495. Les 60 de stock interne y sont maintenant à 45, le prix de revient du groupe. En tout, 15 ont été retirés du stock : 10 contre les réserves et 5 contre le résultat. Ici, c’est la mère qui a livré (downstream) : le groupe supporte toute la correction. Dans le cas 1, c’est la filiale à 80 % qui livre (upstream) : chaque écriture se partage, 80 % au groupe et 20 % aux minoritaires (8 et 2 pour le début, 4 et 1 pour la variation).'}
  });

  /* ---- 3 · bénéfice intermédiaire sur une machine (cas 1 : la filiale livre) ---- */
  buildTWalk('tw3',{
    title:'Le bénéfice intermédiaire sur une machine — cas 1 : Charpente Muller (T, 80 %) vend une machine à Alpibois (M), en KCHF',
    acc:[
      {k:'mac',l:'Machines',side:'A',o:60,note:'Seulement cette machine.'},
      {k:'gain',l:'Gain sur cession de machines',side:'R',o:0},
      {k:'amo',l:'Amortissements',side:'C',o:0,note:'Seulement cette machine.'},
      {k:'pmb',l:'Part des minoritaires au bénéfice (PMB)',side:'C',o:0,delta:true,note:'Seulement cette correction : son solde n’est pas donné.'},
      {k:'pmc',l:'Minoritaires (PMC)',side:'P',o:0,delta:true,note:'Seulement cette correction : son solde n’est pas donné.'}
    ],
    start:{t:'Au départ : la machine est chez T, à sa valeur comptable de 60',x:'Au 1.1.2028, la machine appartient à Charpente Muller (T), la filiale détenue à 80 %. Elle vaut 60 dans ses comptes. Il lui reste 5 ans d’utilisation. Les deux premiers clics montrent ce que T et M inscrivent dans leurs propres comptes ; les trois suivants sont les écritures de consolidation.'},
    steps:[
      {t:'Clic 1 · T vend la machine à M pour 90',x:'Le 1.1.2028, T vend la machine à Alpibois (M) pour 90. T sort une machine de 60 et inscrit un gain de 30. M inscrit une machine de 90. Dans le cumul, la machine vaut donc 30 de plus qu’avant (90 au lieu de 60), et le gain de 30 est dans le résultat.',e:[{d:'mac',c:'gain',a:30,memo:true,lab:'la vente'}]},
      {t:'Clic 2 · M amortit 18 sur le prix qu’elle a payé',x:'M amortit ce qu’elle a payé : 90 ÷ 5 ans = 18 par an. Fin 2028, la machine vaut 72 dans les comptes de M. C’est le point de départ de la consolidation.',e:[{d:'amo',c:'mac',a:18,memo:true,lab:'amortissement de M'}]},
      {t:'Clic 3 · Le gain de 30 est éliminé',x:'Pour le groupe, la machine est restée dans la même entreprise : il n’y a pas eu de gain. On enlève les 30 du résultat et de la machine. La machine tombe à 72 − 30 = 42. Le bénéfice baisse de 30.',e:[{d:'gain',c:'mac',a:30}]},
      {t:'Clic 4 · L’amortissement est corrigé de 6',x:'Le groupe amortit la valeur d’origine : 60 ÷ 5 = 12 par an, pas 18. On réduit l’amortissement de 6 : la machine monte à 48 et le bénéfice remonte de 6. Effet net de l’année : −30 + 6 = −24.',e:[{d:'mac',c:'amo',a:6}]},
      {t:'Clic 5 · Les minoritaires supportent 20 % de l’effet',x:'C’est la filiale qui a réalisé le gain (upstream). Ses actionnaires minoritaires (20 %) en ont profité dans les comptes de T. Ils supportent donc 20 % de l’effet net : 20 % × 24 = 4,8. Leur part au bénéfice (PMB) baisse de 4,8, et leur part au bilan (PMC) aussi. Le groupe supporte le reste : −19,2.',e:[{d:'pmc',c:'pmb',a:4.8}]}
    ],
    end:{t:'À la fin de 2028, et ensuite',x:'La machine vaut 48 au bilan consolidé (60 − 12) et 72 chez M. La différence de 24 est le bénéfice intermédiaire qui reste dans la machine. Chaque année jusqu’en 2032, la correction de l’amortissement rend 6 au résultat : la différence passe à 18, 12, 6, puis 0. Fin 2032, la machine vaut 0 partout, et les 30 de gain éliminés sont revenus au résultat.'}
  });

  /* ---- 4 · dividende interne (cas 2) ---- */
  buildTWalk('tw4',{
    title:'Le dividende interne — cas 2 : Charpente Muller (T) verse 30, dont 24 à Alpibois (M), en KCHF',
    acc:[
      {k:'rt',l:'Réserves de Charpente Muller',side:'P',o:270,memo:true,note:'Dans les comptes de T seulement.'},
      {k:'pf',l:'Produits financiers',side:'R',o:32},
      {k:'res',l:'Réserves',side:'P',o:2070}
    ],
    start:{t:'Au départ : les réserves de T avant le dividende',x:'Fin 2027, les réserves de Charpente Muller (T) valent 270 : 220 à l’acquisition plus le bénéfice 2027 de 50. Les deux autres comptes montrent la colonne Cumul de la feuille au 31.12.2028.'},
    steps:[
      {t:'Clic 1 · T verse un dividende de 30',x:'En 2028, T verse 30 à ses actionnaires. Ses réserves baissent à 240. Alpibois, qui détient 80 %, reçoit 24. Les minoritaires, qui détiennent 20 %, reçoivent 6.',e:[{d:'rt',a:30,memo:true,ot:'Liquidités (24 à M, 6 aux minoritaires)',lab:'dividende versé'}]},
      {t:'Clic 2 · M a compté les 24 dans ses produits financiers',x:'Alpibois a inscrit les 24 reçus dans ses produits financiers. Ils sont déjà dans le cumul : les 32 de produits financiers sont 24 de dividende et 8 d’intérêts payés par T.',hi:['pf']},
      {t:'Clic 3 · Les 24 sont éliminés des produits et rendus aux réserves',x:'Ce bénéfice de T a déjà été compté dans le bénéfice consolidé de 2027, l’année où T l’a gagné. Le compter encore en 2028 comme produit de M le compterait deux fois. On enlève les 24 des produits financiers et on les remet dans les réserves, où le bénéfice 2027 de T se trouvait. Le bénéfice du groupe baisse de 24.',e:[{d:'pf',c:'res',a:24}]},
      {t:'Clic 4 · Les 6 des minoritaires : rien à faire',x:'Les 6 versés aux minoritaires ont vraiment quitté le groupe : un actionnaire du dehors les a reçus. Il n’y a rien à éliminer. Ils ont déjà réduit les réserves de T, donc la part des minoritaires : 20 % × 240 = 48, au lieu de 20 % × 270 = 54.',hi:['rt']}
    ],
    end:{t:'À la fin : un produit en moins, des réserves en plus',x:'Les produits financiers restent à 8 : ce sont les intérêts internes, éliminés dans le pas à pas 1. Les réserves consolidées ont regagné 24. Le bénéfice du groupe a baissé de 24.'}
  });

  /* ---- 5 · consolidation subséquente et goodwill (cas 2) ---- */
  buildTWalk('tw5',{
    title:'La consolidation du capital refaite fin 2028, et le goodwill dans le temps — cas 2, en KCHF',
    acc:[
      {k:'part',l:'Participation Charpente Muller',side:'A',o:400},
      {k:'ca',l:'Capital-actions',side:'P',o:3850},
      {k:'res',l:'Réserves',side:'P',o:2070},
      {k:'gw',l:'Goodwill',side:'A',o:0},
      {k:'pmc',l:'Minoritaires (PMC)',side:'P',o:0},
      {k:'agw',l:'Amortissement du goodwill',side:'C',o:0}
    ],
    start:{t:'Au départ : la colonne Cumul au 31.12.2028',x:'Alpibois (M) a acheté 80 % de Charpente Muller (T) le 1.1.2027 pour 400. À cette date, les fonds propres de T (BC 2) valaient 320 : capital-actions 100 et réserves 220. Fin 2028, les réserves de T valent 240. Chaque année, on refait la consolidation du capital avec les montants du 1.1.2027.'},
    steps:[
      {t:'Clic 1 · 80 % du capital de T contre la participation',x:'Avec les 400, M a acheté 80 % du capital de T : 80 % × 100 = 80. On élimine ce capital contre la participation : il n’appartient à personne d’autre que les actionnaires de M.',e:[{d:'ca',c:'part',a:80}]},
      {t:'Clic 2 · 20 % du capital de T aux minoritaires',x:'Les 20 % restants du capital de T appartiennent aux minoritaires : 20 % × 100 = 20. On les déplace dans leur propre ligne, la part des minoritaires au capital (PMC). Le capital-actions consolidé est maintenant celui de M seul : 3’750.',e:[{d:'ca',c:'pmc',a:20}]},
      {t:'Clic 3 · 80 % des réserves à l’acquisition contre la participation',x:'Les réserves de T à l’acquisition étaient de 220. M en a acheté 80 % : 176. On les élimine contre la participation.',e:[{d:'res',c:'part',a:176}]},
      {t:'Clic 4 · 20 % des réserves à l’acquisition aux minoritaires',x:'20 % × 220 = 44 des réserves à l’acquisition appartiennent aux minoritaires.',e:[{d:'res',c:'pmc',a:44}]},
      {t:'Clic 5 · Le goodwill : ce que M a payé en plus',x:'M a payé 400 pour 80 % de fonds propres de 320, soit 256. La différence, 144, est le goodwill. Il reste dans la participation : on le sort et on le met dans son propre compte. La participation tombe à 0 : c’est le premier contrôle de la feuille.',e:[{d:'gw',c:'part',a:144}]},
      {t:'Clic 6 · Les réserves gagnées depuis : 20 % aux minoritaires',x:'Depuis l’acquisition, T a gagné et gardé 20 de réserves (240 − 220). 80 % restent dans les réserves du groupe ; 20 % × 20 = 4 vont aux minoritaires.',e:[{d:'res',c:'pmc',a:4}]},
      {t:'Clic 7 · L’amortissement 2027 du goodwill, contre les réserves',x:'Le goodwill s’amortit sur 5 ans : 144 ÷ 5 = 28,8 par an. L’amortissement de 2027 a déjà réduit le bénéfice 2027. Dans la feuille 2028, il va donc contre les réserves, pas contre le résultat.',e:[{d:'res',c:'gw',a:28.8}]},
      {t:'Clic 8 · L’amortissement 2028 du goodwill, contre le résultat',x:'L’amortissement de 2028 est une charge de l’année : le bénéfice du groupe baisse de 28,8. Le goodwill restant vaut 144 − 2 × 28,8 = 86,4.',e:[{d:'agw',c:'gw',a:28.8}]}
    ],
    end:{t:'À la fin de 2028, et en 2029',x:'La participation vaut 0 et le goodwill 86,4. Les minoritaires valent ici 68 ; la feuille y ajoute leur part au bénéfice 2028 (12) pour arriver à 80. En 2029, les clics 1 à 5 seront exactement les mêmes. Le clic 6 prendra les réserves de T de fin 2029, et deux amortissements passés (57,6) iront contre les réserves. Si le goodwill était compensé avec les fonds propres au lieu d’être activé, il n’y aurait ni compte Goodwill ni amortissement : une seule écriture, Réserves à Participation 144, faite à l’acquisition.'}
  });

  /* ---- 6 · la feuille entière (cas 2), seize écritures ---- */
  if(window.buildSheetWalk&&window.WS_ROWS){
    var X=function(t,d,c,a,x){return {t:t,d:d,c:c,a:a,x:x};};
    buildSheetWalk('tw6',{
      title:'La feuille de consolidation 2028 du cas 2, écriture par écriture — les seize écritures du corrigé, dans l’ordre du § 6, en KCHF',
      rows:WS_ROWS,
      start:{t:'Au départ : la colonne Cumul',x:'La colonne Cumul additionne les BC 2 d’Alpibois (M) et de Charpente Muller (T). Le bénéfice du cumul est de 504 : 444 chez M et 60 chez T. Chaque clic passe une écriture : la ligne débitée et la ligne créditée s’allument, la colonne Écritures garde le numéro, et la colonne Consolidé change. Sur un téléphone, les colonnes M et T sont cachées.'},
      steps:[
        X('(1) Le capital, part du groupe','ca','part',80,'80 % du capital de T est éliminé contre la participation.'),
        X('(1) Le capital, part des minoritaires','ca','min',20,'20 % du capital de T passe aux minoritaires.'),
        X('(1) Les réserves à l’acquisition, part du groupe','res','part',176,'80 % des 220 de réserves à l’acquisition.'),
        X('(1) Les réserves à l’acquisition, part des minoritaires','res','min',44,'20 % des 220.'),
        X('(1) Le goodwill','gw','part',144,'400 − 80 % × 320. La participation est maintenant à 0.'),
        X('(2) Les réserves gagnées depuis, part des minoritaires','res','min',4,'20 % × (240 − 220).'),
        X('(3) Le goodwill de 2027, contre les réserves','res','gw',28.8,'Il a déjà réduit le bénéfice 2027.'),
        X('(3) Le goodwill de 2028, contre le résultat','amgw','gw',28.8,'Une charge de l’année : le bénéfice baisse de 28,8.'),
        X('(4) La part des minoritaires au bénéfice','pmb','min',12,'20 % du bénéfice 2028 de T (60). Le bénéfice du groupe baisse de 12 ; le bénéfice total, lui, ne change pas.'),
        X('(6) Les ventes internes','ven','cmar',300,'Même montant des deux côtés : le bénéfice ne change pas.'),
        X('(7) La marge du stock du début, contre les réserves','res','sto',10,'Déjà enlevée du bénéfice 2027.'),
        X('(7) La variation de la marge, contre le résultat','cmar','sto',5,'La marge dans le stock passe de 10 à 15 : le bénéfice baisse de 5.'),
        X('(5) Le prêt interne','pret_p','pret_a',200,'Bilan contre bilan.'),
        X('(5) Les intérêts courus','pra','ara',4,'Bilan contre bilan.'),
        X('(6) Les intérêts internes','pfin','cfin',8,'Même montant des deux côtés.'),
        X('(8) Le dividende interne','pfin','res',24,'Il a déjà été compté en 2027 : le bénéfice baisse de 24.')
      ],
      end:{t:'À la fin : la colonne Consolidé, et les trois contrôles',x:'Toutes les lignes ont maintenant leur valeur consolidée, la même que dans la feuille du cas 2 (section 10.3). Vérifiez les trois contrôles du § 6 :'},
      checks:function(V,p){
        var A=0;WS_ROWS.forEach(function(r){if(r.side==='A')A+=V[r.k];});
        return '<ul class="tw-chk"><li>La participation vaut <b>'+fmt(V.part)+'</b>.</li>'+
          '<li>Les minoritaires valent <b>'+fmt(V.min)+'</b> = 20 % × (capital 100 + réserves 240 + bénéfice 2028 60).</li>'+
          '<li>Le bénéfice du groupe vaut <b>'+fmt(p,1)+'</b> = 504 − 24 (dividende) − 28,8 (goodwill) − 5 (marge du stock) − 12 (minoritaires).</li>'+
          '<li>Le total du bilan consolidé vaut <b>'+fmt(A,1)+'</b>.</li></ul>';
      }
    });
  }
})();
