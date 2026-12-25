/* GENERATED from Kalaidos/fl3/seance10-pas.js by _build/from_fl3.py — do not edit */
/* Thème 9.1 — six « Pas à pas » widgets, one per numbered card (15 Dec 2026).
   Jan Erik: "this is to complicated. can you build a widget for each of the
   steps that shows (step by step - click by click) how these accounts start,
   change and end for each of the 6 steps". Second round the same day: "it is
   too unclear who is mother and who is daughter and in the accounts which are
   consolidation and which are individual" — every account now has an owner
   (own: 'm' mother's own books, 'f' daughter's own books, 'c' consolidation),
   every company booking a `who`, and the Cumul arrives as its own click (cum)
   where the companies' bookings are shown first.
   Every figure is a figure the page already uses: cards 1, 2, 4, 5 and 6 =
   cas 2 (Alpibois = mère, Charpente Muller = fille, 80 %, 2028; WS_ROWS and
   its corrigé), card 3 = cas 1 (the machine 90 / 60, five years).
   Engine: twalk.js. Counts nothing. */
(function(){
  if(!window.buildTWalk)return;
  var W={};(window.WS_ROWS||[]).forEach(function(r){W[r.k]=r;});
  /* « Cumul 11'300 = mère 9'800 + fille 1'500 » from the sheet's own rows */
  function C(k){var r=W[k];if(!r)return '';
    var parts=[];if(r.m)parts.push('mère '+fmt(r.m));if(r.t)parts.push('fille '+fmt(r.t));
    return 'Cumul '+fmt(r.m+r.t)+' = '+(parts.join(' + ')||'0')+(r.m&&r.t?'':r.m?' (la fille : 0)':' (la mère : 0)');}
  var ONLY='N’existe que dans la consolidation : ni la mère ni la fille n’ont ce compte.';

  /* ---- 1 · créances/dettes et charges/produits : rien ne change au bénéfice ---- */
  buildTWalk('tw1',{
    title:'Les quatre éliminations qui ne changent pas le bénéfice — cas 2, 2028, en KCHF',
    who:{flow:'Dans cet exemple, la mère a prêté 200 à la fille et lui a vendu des marchandises pour 300. Chaque opération est donc inscrite deux fois : une fois chez la mère, une fois chez la fille.'},
    acc:[
      {k:'pa',l:'Prêt à Charpente Muller',side:'A',o:200,from:C('pret_a')+'. C’est la créance de la mère sur sa fille.'},
      {k:'pp',l:'Prêt d’Alpibois',side:'P',o:200,from:C('pret_p')+'. C’est la dette de la fille envers sa mère.'},
      {k:'ara',l:'Actifs de régularisation',side:'A',o:4,from:C('ara')+'.'},
      {k:'pra',l:'Passifs de régularisation',side:'P',o:4,from:C('pra')+'.'},
      {k:'ven',l:'Ventes',side:'R',o:11300,from:C('ven')+'.'},
      {k:'cm',l:'Charges de marchandises',side:'C',o:7880,from:C('cmar')+'.'},
      {k:'pf',l:'Produits financiers',side:'R',o:32,from:C('pfin')+'.'},
      {k:'cf',l:'Charges financières',side:'C',o:8,from:C('cfin')+'.'}
    ],
    start:{t:'Au départ : la colonne Cumul de la feuille',x:'Les huit comptes ci-dessous sont des comptes de la consolidation. Chacun montre la somme du compte de la mère (Alpibois) et du compte de la fille (Charpente Muller) au 31.12.2028 ; la petite ligne sous le nom dit combien vient de chaque société. Ces sommes contiennent encore quatre opérations que la mère et la fille ont faites entre elles. Pour le groupe, vu comme une seule entreprise, ces opérations n’ont pas eu lieu. Cliquez sur « Commencer » pour les éliminer une par une.'},
    steps:[
      {t:'Clic 1 · Le prêt de 200 disparaît des deux côtés du bilan',x:'Le 1.7.2027, la mère (Alpibois) a prêté 200 à la fille (Charpente Muller). Le cumul montre ce prêt deux fois : une créance à l’actif de la mère et une dette au passif de la fille. Une entreprise ne se doit rien à elle-même. L’écriture de consolidation débite la dette et crédite la créance de 200 : les deux comptes tombent à 0.',e:[{d:'pp',c:'pa',a:200}]},
      {t:'Clic 2 · Les intérêts courus de 4 disparaissent aussi',x:'Les intérêts du prêt se paient chaque 30 juin, pour les douze mois précédents. Au 31.12.2028, les intérêts de juillet à décembre 2028 ne sont donc pas encore payés : 200 × 4 % × 6 ÷ 12 = 4. Ils seront payés le 30.6.2029. La mère les a inscrits comme actif de régularisation (elle les recevra), la fille comme passif de régularisation (elle les doit). On les élimine l’un contre l’autre.',e:[{d:'pra',c:'ara',a:4}]},
      {t:'Clic 3 · Les ventes internes de 300 sortent du compte de résultat',x:'En 2028, la mère a vendu à la fille des marchandises pour 300. Ces 300 sont dans les ventes de la mère et dans les charges de marchandises de la fille. Le groupe n’a rien vendu à un client du dehors. On débite les ventes et on crédite les charges de marchandises de 300 : les deux baissent du même montant.',e:[{d:'ven',c:'cm',a:300}]},
      {t:'Clic 4 · Les intérêts internes de 8 sortent aussi',x:'La charge d’intérêts de la fille pour 2028 est de 8 : une année entière, 200 × 4 %. Elle comprend 4 pour janvier à juin 2028, payés le 30.6.2028, et 4 pour juillet à décembre 2028, pas encore payés : ce sont les intérêts courus du clic 2. Les 8 sont un produit financier chez la mère et une charge financière chez la fille. On élimine les deux du même montant.',e:[{d:'pf',c:'cf',a:8}]}
    ],
    end:{t:'À la fin : le groupe est plus petit, son bénéfice est le même',x:'Le bilan consolidé a perdu 204 à l’actif et 204 au passif. Le compte de résultat consolidé a perdu 308 de produits et 308 de charges. Le bénéfice du groupe n’a pas bougé, parce que chaque écriture enlève le même montant des deux côtés. Les comptes de la mère et de la fille, eux, ne changent jamais : les écritures de consolidation n’y sont pas inscrites. Les produits financiers gardent 24 : c’est le dividende que la fille a versé à la mère, éliminé dans le pas à pas 4.'}
  });

  /* ---- 2 · bénéfice intermédiaire sur stocks (cas 2 : la mère livre) ---- */
  buildTWalk('tw2',{
    title:'Le bénéfice intermédiaire sur le stock — cas 2 : la mère vend des marchandises à la fille, marge 25 % du prix de vente, en KCHF',
    who:{flow:'Sens de la livraison : la <b>mère</b> (Alpibois) vend des marchandises à la <b>fille</b> (Charpente Muller). On dit « downstream » : du haut du groupe vers le bas. La marge est donc dans le bénéfice de la mère, et les marchandises dans le stock de la fille.'},
    acc:[
      {k:'st',l:'Stock venant de la mère, au prix payé à la mère',side:'A',own:'f',o:40,note:'Une partie du stock de la fille : seulement les marchandises achetées à la mère.'},
      {k:'sto',l:'Stocks',side:'A',from:C('sto')+'. Les 60 venant de la mère sont dans les 160 de la fille.'},
      {k:'res',l:'Réserves',side:'P',from:C('res')+'.'},
      {k:'cm',l:'Charges de marchandises',side:'C',from:C('cmar')+'.'}
    ],
    start:{t:'Au départ : un stock de la fille qui contient une marge de la mère',x:'La mère vend à la fille avec une marge de 25 % du prix de vente : sur 100 facturés, 75 sont le prix de revient de la mère et 25 sont son bénéfice. Le compte brun est dans les comptes de la fille : il montre le stock qu’elle a acheté à la mère, au prix payé. Au 1.1.2028, il vaut 40, dont 10 de marge de la mère (40 × 25 %). Les trois comptes de la consolidation sont vides : on les remplit avec le cumul à la fin de l’année (clic 3).'},
    steps:[
      {t:'Clic 1 · La fille achète à la mère pour 300 pendant l’année',x:'En 2028, la fille achète des marchandises à la mère pour 300. Ce prix contient 75 de marge de la mère (300 × 25 %). La mère a inscrit cette marge dans son propre bénéfice 2028.',e:[{d:'st',a:300,who:'f',ot:'Dette envers la mère (fournisseur)',lab:'achats à la mère'}]},
      {t:'Clic 2 · La fille revend à ses clients des marchandises payées 280',x:'La fille revend à des clients du dehors des marchandises qu’elle avait payées 280 à la mère. Pour ces marchandises, la marge de la mère est maintenant gagnée par le groupe : un client du dehors a payé. Il reste 60 dans le stock de la fille au 31.12.2028, dont 15 de marge de la mère (60 × 25 %). Cette marge n’est pas encore gagnée par le groupe : c’est le bénéfice intermédiaire.',e:[{c:'st',a:280,who:'f',ot:'Charges de marchandises de la fille',lab:'vendu à des clients'}]},
      {t:'Clic 3 · Fin d’année : on additionne les comptes des deux sociétés',x:'La consolidation commence par le cumul : pour chaque compte, le montant de la mère plus le montant de la fille. Les 60 de stock venant de la mère sont dans le stock de la fille, donc dans le cumul des stocks, toujours au prix payé à la mère.',e:[{d:'sto',a:1510,cum:true,txt:'mère 1’350 + fille 160'},{c:'res',a:2070,cum:true,txt:'mère 1’830 + fille 240'},{d:'cm',a:7880,cum:true,txt:'mère 6’900 + fille 980'}]},
      {t:'Clic 4 · La marge du début (10) sort des réserves',x:'La marge de 10 dans le stock du 1.1.2028 a déjà été enlevée du bénéfice consolidé 2027, l’année passée. Mais les comptes des sociétés ne le savent pas : elle est encore dans les réserves de la mère et dans le stock de la fille. L’écriture de consolidation la retire des réserves, pas du résultat 2028.',e:[{d:'res',c:'sto',a:10}]},
      {t:'Clic 5 · La variation de l’année (5) sort du résultat',x:'La marge dans le stock de la fille est passée de 10 à 15 : elle a augmenté de 5. Ces 5 sont dans le bénéfice 2028 de la mère, mais le groupe ne les a pas encore gagnés. On augmente les charges de marchandises de 5 : le bénéfice du groupe baisse de 5.',e:[{d:'cm',c:'sto',a:5}]}
    ],
    end:{t:'À la fin : le stock consolidé est au prix de revient du groupe',x:'Le stock consolidé vaut 1’495. Les 60 venant de la mère y sont maintenant à 45, le prix de revient du groupe. En tout, 15 ont été retirés du stock : 10 contre les réserves et 5 contre le résultat. Le stock de la fille, dans ses propres comptes, vaut toujours 60 : la consolidation ne le touche pas. Ici, c’est la mère qui a livré (downstream) : le groupe supporte toute la correction. Dans le cas 1, c’est la fille, détenue à 80 %, qui livre (upstream) : chaque écriture se partage, 80 % au groupe et 20 % aux minoritaires (8 et 2 pour le début, 4 et 1 pour la variation).'}
  });

  /* ---- 3 · bénéfice intermédiaire sur une machine (cas 1 : la filiale livre) ---- */
  buildTWalk('tw3',{
    title:'Le bénéfice intermédiaire sur une machine — cas 1 : la fille vend une machine à la mère, en KCHF',
    who:{flow:'Sens de la vente : la <b>fille</b> (Charpente Muller) vend une machine à la <b>mère</b> (Alpibois). On dit « upstream » : du bas du groupe vers le haut. Le gain est donc dans le bénéfice de la fille, dont 20 % appartiennent aux minoritaires.'},
    acc:[
      {k:'fmac',l:'Machines',side:'A',own:'f',o:60,note:'Seulement cette machine.'},
      {k:'fgain',l:'Gain sur cession de machines',side:'R',own:'f',o:0},
      {k:'mmac',l:'Machines',side:'A',own:'m',o:0,note:'Seulement cette machine.'},
      {k:'mamo',l:'Amortissements',side:'C',own:'m',o:0,note:'Seulement cette machine.'},
      {k:'mac',l:'Machines',side:'A',from:'Cumul 72 = mère 72 + fille 0 (seulement cette machine).'},
      {k:'gain',l:'Gain sur cession de machines',side:'R',from:'Cumul 30 = mère 0 + fille 30.'},
      {k:'amo',l:'Amortissements',side:'C',from:'Cumul 18 = mère 18 + fille 0 (seulement cette machine).'},
      {k:'pmb',l:'Part des minoritaires au bénéfice (PMB)',side:'C',o:0,delta:true,note:ONLY+' Seulement cette correction : son solde n’est pas donné.'},
      {k:'pmc',l:'Minoritaires (PMC)',side:'P',o:0,delta:true,note:ONLY+' Seulement cette correction : son solde n’est pas donné.'}
    ],
    start:{t:'Au départ : la machine est chez la fille, à sa valeur comptable de 60',x:'Au 1.1.2028, la machine appartient à la fille (Charpente Muller), détenue à 80 % par la mère. Elle vaut 60 dans les comptes de la fille. Il lui reste 5 ans d’utilisation. Les clics 1 et 2 montrent ce que la fille et la mère inscrivent dans leurs propres comptes (en brun et en bleu). Le clic 3 fait le cumul. Les clics 4 à 6 sont les écritures de consolidation (en vert).'},
    steps:[
      {t:'Clic 1 · La fille vend la machine à la mère pour 90',x:'Le 1.1.2028, la fille vend la machine à la mère pour 90. Dans ses propres comptes, la fille sort une machine de 60 et inscrit un gain de 30. Dans ses propres comptes, la mère inscrit une machine de 90.',e:[{c:'fmac',a:60,who:'f',ot:'Créance sur la mère',lab:'vendue'},{c:'fgain',a:30,who:'f',ot:'Créance sur la mère',lab:'gain'},{d:'mmac',a:90,who:'m',ot:'Dette envers la fille',lab:'achetée'}]},
      {t:'Clic 2 · La mère amortit 18 sur le prix qu’elle a payé',x:'La mère amortit ce qu’elle a payé : 90 ÷ 5 ans = 18 par an. Fin 2028, la machine vaut 72 dans les comptes de la mère.',e:[{d:'mamo',c:'mmac',a:18,who:'m',lab:'amortissement'}]},
      {t:'Clic 3 · Fin d’année : on additionne les comptes des deux sociétés',x:'La consolidation commence par le cumul. La machine vaut 72 chez la mère et 0 chez la fille, qui l’a vendue. Le gain de 30 est chez la fille, l’amortissement de 18 chez la mère. Dans le cumul, la machine vaut 72 au lieu des 48 que le groupe aurait sans la vente (60 − 12).',e:[{d:'mac',a:72,cum:true,txt:'mère 72 + fille 0'},{c:'gain',a:30,cum:true,txt:'mère 0 + fille 30'},{d:'amo',a:18,cum:true,txt:'mère 18 + fille 0'}]},
      {t:'Clic 4 · Le gain de 30 est éliminé',x:'Pour le groupe, la machine est restée dans la même entreprise : il n’y a pas eu de gain. L’écriture de consolidation enlève les 30 du résultat et de la machine. La machine consolidée tombe à 72 − 30 = 42. Le bénéfice du groupe baisse de 30.',e:[{d:'gain',c:'mac',a:30}]},
      {t:'Clic 5 · L’amortissement est corrigé de 6',x:'Le groupe amortit la valeur d’origine, celle de la fille : 60 ÷ 5 = 12 par an, pas les 18 de la mère. On réduit l’amortissement de 6 : la machine consolidée monte à 48 et le bénéfice remonte de 6. Effet net de l’année : −30 + 6 = −24.',e:[{d:'mac',c:'amo',a:6}]},
      {t:'Clic 6 · Les minoritaires supportent 20 % de l’effet',x:'C’est la fille qui a réalisé le gain (upstream). Ses actionnaires minoritaires (20 %) en ont profité dans les comptes de la fille. Ils supportent donc 20 % de l’effet net : 20 % × 24 = 4,8. Leur part au bénéfice (PMB) baisse de 4,8, et leur part au bilan (PMC) aussi. Le groupe supporte le reste : −19,2.',e:[{d:'pmc',c:'pmb',a:4.8}]}
    ],
    end:{t:'À la fin de 2028, et ensuite',x:'La machine vaut 48 au bilan consolidé (60 − 12) et 72 dans les comptes de la mère. La différence de 24 est le bénéfice intermédiaire qui reste dans la machine. Les comptes de la mère et de la fille ne changent pas : la correction se refait chaque année dans la consolidation. Chaque année jusqu’en 2032, la correction de l’amortissement rend 6 au résultat : la différence passe à 18, 12, 6, puis 0. Fin 2032, la machine vaut 0 partout, et les 30 de gain éliminés sont revenus au résultat.'}
  });

  /* ---- 4 · dividende interne (cas 2) ---- */
  buildTWalk('tw4',{
    title:'Le dividende interne — cas 2 : la fille verse un dividende de 30, dont 24 à la mère, en KCHF',
    who:{flow:'Sens du dividende : la <b>fille</b> (Charpente Muller) paie ; la <b>mère</b> (Alpibois) reçoit 80 % ; les minoritaires reçoivent 20 %.'},
    acc:[
      {k:'rt',l:'Réserves',side:'P',own:'f',o:270},
      {k:'mpf',l:'Produits financiers',side:'R',own:'m',o:8,note:'Avant le dividende : 8 d’intérêts de la fille pour l’année 2028 (200 × 4 %).'},
      {k:'pf',l:'Produits financiers',side:'R',from:C('pfin')+'.'},
      {k:'res',l:'Réserves',side:'P',from:C('res')+'. Les 240 de la fille sont après le dividende.'}
    ],
    start:{t:'Au départ : les réserves de la fille avant le dividende',x:'Fin 2027, les réserves de la fille (Charpente Muller) valent 270 : 220 à l’acquisition plus le bénéfice 2027 de 50. Les produits financiers de la mère valent 8 avant le dividende. Les deux comptes de la consolidation sont vides : on les remplit avec le cumul à la fin de l’année (clic 2).'},
    steps:[
      {t:'Clic 1 · La fille verse un dividende de 30',x:'En 2028, la fille verse 30 à ses actionnaires. Dans ses propres comptes, ses réserves baissent à 240. La mère, qui détient 80 %, reçoit 24 et les inscrit dans ses propres produits financiers : 8 + 24 = 32. Les minoritaires, qui détiennent 20 %, reçoivent 6.',e:[{d:'rt',a:30,who:'f',ot:'Liquidités de la fille (24 à la mère, 6 aux minoritaires)',lab:'dividende versé'},{c:'mpf',a:24,who:'m',ot:'Liquidités de la mère',lab:'dividende reçu'}]},
      {t:'Clic 2 · Fin d’année : on additionne les comptes des deux sociétés',x:'Dans le cumul, les produits financiers valent 32 : tout vient de la mère (24 de dividende et 8 d’intérêts). Les réserves valent 2’070 : 1’830 chez la mère et 240 chez la fille, après le dividende.',e:[{c:'pf',a:32,cum:true,txt:'mère 32 + fille 0'},{c:'res',a:2070,cum:true,txt:'mère 1’830 + fille 240'}]},
      {t:'Clic 3 · Les 24 sont éliminés des produits et rendus aux réserves',x:'Le dividende versé en 2028 est pris sur le bénéfice 2027 de la fille, approuvé par son assemblée générale au printemps 2028. Ce bénéfice de la fille a déjà été compté dans le bénéfice consolidé de 2027, l’année où la fille l’a gagné. Le compter encore en 2028 comme produit de la mère le compterait deux fois. L’écriture de consolidation enlève les 24 des produits financiers et les remet dans les réserves, où le bénéfice 2027 de la fille se trouvait. Le bénéfice du groupe baisse de 24.',e:[{d:'pf',c:'res',a:24}]},
      {t:'Clic 4 · Les 6 des minoritaires : rien à faire',x:'Les 6 versés aux minoritaires ont vraiment quitté le groupe : un actionnaire du dehors les a reçus. Il n’y a rien à éliminer. Ils ont déjà réduit les réserves de la fille, donc la part des minoritaires : 20 % × 240 = 48, au lieu de 20 % × 270 = 54.',hi:['rt']}
    ],
    end:{t:'À la fin : un produit en moins, des réserves en plus',x:'Les produits financiers consolidés restent à 8 : ce sont les intérêts internes, éliminés dans le pas à pas 1. Les réserves consolidées ont regagné 24. Le bénéfice du groupe a baissé de 24. Dans les propres comptes de la mère, les 32 de produits financiers restent : la consolidation ne les touche pas.'}
  });

  /* ---- 5 · consolidation subséquente et goodwill (cas 2) ---- */
  buildTWalk('tw5',{
    title:'La consolidation du capital refaite fin 2028, et le goodwill dans le temps — cas 2, en KCHF',
    who:{m:'Elle a acheté ces 80 % le 1.1.2027 pour 400 : le compte « Participation Charpente Muller » est dans ses comptes.'},
    acc:[
      {k:'part',l:'Participation Charpente Muller',side:'A',o:400,from:C('part')+'. Seule la mère a ce compte.'},
      {k:'ca',l:'Capital-actions',side:'P',o:3850,from:C('ca')+'.'},
      {k:'res',l:'Réserves',side:'P',o:2070,from:C('res')+'.'},
      {k:'gw',l:'Goodwill',side:'A',o:0,note:ONLY},
      {k:'pmc',l:'Minoritaires (PMC)',side:'P',o:0,note:ONLY},
      {k:'agw',l:'Amortissement du goodwill',side:'C',o:0,note:ONLY}
    ],
    start:{t:'Au départ : la colonne Cumul au 31.12.2028',x:'Les six comptes ci-dessous sont des comptes de la consolidation. La mère (Alpibois) a acheté 80 % de la fille (Charpente Muller) le 1.1.2027 pour 400. À cette date, les fonds propres de la fille (BC 2) valaient 320 : capital-actions 100 et réserves 220. Fin 2028, les réserves de la fille valent 240. Le cumul contient donc deux fois la même valeur : la participation chez la mère, et les fonds propres de la fille. Chaque année, on refait la consolidation du capital avec les montants du 1.1.2027.'},
    steps:[
      {t:'Clic 1 · 80 % du capital de la fille contre la participation',x:'Avec les 400, la mère a acheté 80 % du capital de la fille : 80 % × 100 = 80. On élimine ce capital contre la participation : pour le groupe, il n’y a que le capital de la mère.',e:[{d:'ca',c:'part',a:80}]},
      {t:'Clic 2 · 20 % du capital de la fille aux minoritaires',x:'Les 20 % restants du capital de la fille appartiennent aux minoritaires : 20 % × 100 = 20. On les déplace dans leur propre ligne, la part des minoritaires au capital (PMC). Le capital-actions consolidé est maintenant celui de la mère seule : 3’750.',e:[{d:'ca',c:'pmc',a:20}]},
      {t:'Clic 3 · 80 % des réserves de la fille à l’acquisition contre la participation',x:'Les réserves de la fille à l’acquisition étaient de 220. La mère en a acheté 80 % : 176. On les élimine contre la participation.',e:[{d:'res',c:'part',a:176}]},
      {t:'Clic 4 · 20 % des réserves à l’acquisition aux minoritaires',x:'20 % × 220 = 44 des réserves de la fille à l’acquisition appartiennent aux minoritaires.',e:[{d:'res',c:'pmc',a:44}]},
      {t:'Clic 5 · Le goodwill : ce que la mère a payé en plus',x:'La mère a payé 400 pour 80 % de fonds propres de 320, soit 256. La différence, 144, est le goodwill. Il reste dans la participation : on le sort et on le met dans son propre compte, qui n’existe que dans la consolidation. La participation tombe à 0 : c’est le premier contrôle de la feuille.',e:[{d:'gw',c:'part',a:144}]},
      {t:'Clic 6 · Les réserves gagnées depuis : 20 % aux minoritaires',x:'Depuis l’acquisition, la fille a gagné et gardé 20 de réserves (240 − 220). 80 % restent dans les réserves du groupe ; 20 % × 20 = 4 vont aux minoritaires.',e:[{d:'res',c:'pmc',a:4}]},
      {t:'Clic 7 · L’amortissement 2027 du goodwill, contre les réserves',x:'Le goodwill s’amortit sur 5 ans : 144 ÷ 5 = 28,8 par an. L’amortissement de 2027 a déjà réduit le bénéfice consolidé 2027. Dans la feuille 2028, il va donc contre les réserves, pas contre le résultat.',e:[{d:'res',c:'gw',a:28.8}]},
      {t:'Clic 8 · L’amortissement 2028 du goodwill, contre le résultat',x:'L’amortissement de 2028 est une charge de l’année : le bénéfice du groupe baisse de 28,8. Le goodwill restant vaut 144 − 2 × 28,8 = 86,4.',e:[{d:'agw',c:'gw',a:28.8}]}
    ],
    end:{t:'À la fin de 2028, et en 2029',x:'La participation vaut 0 et le goodwill 86,4. Les minoritaires valent ici 68 ; la feuille y ajoute leur part au bénéfice 2028 (12) pour arriver à 80. Dans ses propres comptes, la mère garde sa participation de 400 : c’est pourquoi on refait ces écritures chaque année. En 2029, les clics 1 à 5 seront exactement les mêmes. Le clic 6 prendra les réserves de la fille de fin 2029, et deux amortissements passés (57,6) iront contre les réserves. Si le goodwill était compensé avec les fonds propres au lieu d’être activé, il n’y aurait ni compte Goodwill ni amortissement : une seule écriture, Réserves à Participation 144, faite à l’acquisition.'}
  });

  /* ---- 6 · la feuille entière (cas 2), seize écritures ---- */
  if(window.buildSheetWalk&&window.WS_ROWS){
    var X=function(t,d,c,a,x){return {t:t,d:d,c:c,a:a,x:x};};
    buildSheetWalk('tw6',{
      title:'La feuille de consolidation 2028 du cas 2, écriture par écriture — les seize écritures du corrigé, dans l’ordre du § 6, en KCHF',
      rows:WS_ROWS,
      start:{t:'Au départ : la colonne Cumul',x:'Les colonnes <b>Mère</b> et <b>Fille</b> sont les comptes 2028 (BC 2) de chaque société, tels qu’elles les ont tenus : ils ne changent jamais. La colonne <b>Cumul</b> les additionne. Les trois colonnes de droite sont la consolidation : la colonne <b>Écritures de consolidation</b> garde le numéro de chaque écriture, et la colonne <b>Consolidé</b> montre le résultat pour le groupe. Le bénéfice du cumul est de 504 : 444 chez la mère et 60 chez la fille. Chaque clic passe une écriture : la ligne débitée et la ligne créditée s’allument. Sur un téléphone, les colonnes Mère et Fille sont cachées.'},
      steps:[
        X('(1) Le capital de la fille, part du groupe','ca','part',80,'80 % du capital de la fille est éliminé contre la participation de la mère.'),
        X('(1) Le capital de la fille, part des minoritaires','ca','min',20,'20 % du capital de la fille passe aux minoritaires.'),
        X('(1) Les réserves de la fille à l’acquisition, part du groupe','res','part',176,'80 % des 220 de réserves de la fille à l’acquisition.'),
        X('(1) Les réserves à l’acquisition, part des minoritaires','res','min',44,'20 % des 220.'),
        X('(1) Le goodwill','gw','part',144,'400 payés par la mère − 80 % × 320 de fonds propres de la fille. La participation est maintenant à 0.'),
        X('(2) Les réserves gagnées depuis, part des minoritaires','res','min',4,'20 % × (240 − 220) : les réserves que la fille a gagnées depuis l’acquisition.'),
        X('(3) Le goodwill de 2027, contre les réserves','res','gw',28.8,'Il a déjà réduit le bénéfice consolidé 2027.'),
        X('(3) Le goodwill de 2028, contre le résultat','amgw','gw',28.8,'Une charge de l’année : le bénéfice du groupe baisse de 28,8.'),
        X('(4) La part des minoritaires au bénéfice','pmb','min',12,'20 % du bénéfice 2028 de la fille (60). Le bénéfice du groupe baisse de 12 ; le bénéfice total, lui, ne change pas.'),
        X('(6) Les ventes internes','ven','cmar',300,'La mère a vendu à la fille pour 300. Même montant des deux côtés : le bénéfice ne change pas.'),
        X('(7) La marge du stock du début, contre les réserves','res','sto',10,'La marge de la mère dans le stock de la fille au 1.1.2028. Déjà enlevée du bénéfice 2027.'),
        X('(7) La variation de la marge, contre le résultat','cmar','sto',5,'La marge de la mère dans le stock de la fille passe de 10 à 15 : le bénéfice baisse de 5.'),
        X('(5) Le prêt interne','pret_p','pret_a',200,'La créance de la mère contre la dette de la fille : bilan contre bilan.'),
        X('(5) Les intérêts courus','pra','ara',4,'Bilan contre bilan.'),
        X('(6) Les intérêts internes','pfin','cfin',8,'Le produit de la mère contre la charge de la fille : même montant des deux côtés.'),
        X('(8) Le dividende interne','pfin','res',24,'Le dividende que la fille a versé à la mère. Il a déjà été compté en 2027 : le bénéfice baisse de 24.')
      ],
      end:{t:'À la fin : la colonne Consolidé, et les trois contrôles',x:'Toutes les lignes ont maintenant leur valeur consolidée, la même que dans la feuille du cas 2 (section 9.3). Les colonnes Mère et Fille n’ont pas changé. Vérifiez les trois contrôles du § 6 :'},
      checks:function(V,p){
        var A=0;WS_ROWS.forEach(function(r){if(r.side==='A')A+=V[r.k];});
        return '<ul class="tw-chk"><li>La participation vaut <b>'+fmt(V.part)+'</b>.</li>'+
          '<li>Les minoritaires valent <b>'+fmt(V.min)+'</b> = 20 % × (capital 100 + réserves 240 + bénéfice 2028 60 de la fille).</li>'+
          '<li>Le bénéfice du groupe vaut <b>'+fmt(p,1)+'</b> = 504 − 24 (dividende) − 28,8 (goodwill) − 5 (marge du stock) − 12 (minoritaires).</li>'+
          '<li>Le total du bilan consolidé vaut <b>'+fmt(A,1)+'</b>.</li></ul>';
      }
    });
  }
})();
