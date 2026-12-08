#!/usr/bin/env python3
"""FL III — a short extra deck for séance 9: the four recognised accounting
frameworks (Swiss GAAP RPC, IFRS, US GAAP, IPSAS) compared. Built 8 Dec 2026
from a text Jan Erik supplied; the facts on the slides are his text, shortened
and put into French. Nothing here is on the séance page, so the slides carry
no "same text on the site" band.

Run:  python3 _build/slides_s9_normes.py && python3 _build/slides_pdf.py seance9
"""
import io, os, re
from deck import Deck

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FIT = re.search(r'FIT = """(.*?)"""', io.open(os.path.join(HERE, 'slides_s8.py'), encoding='utf-8').read(), re.S).group(1)

d = Deck(9, [], gen='slides_s9_normes.py')

d.raw('title', """<div class="eyebrow">Financial Leadership III · séance 9 · complément</div>
<h1>Les quatre normes comptables reconnues : Swiss GAAP RPC, IFRS, US GAAP et IPSAS</h1>
<p>Une norme comptable est un ensemble de règles qui disent comment une entité comptabilise, évalue et présente ses opérations. Ces diapositives comparent les quatre normes que le droit suisse reconnaît (art. 963b CO).</p>""",
      'Rappel de la séance 8 : une société cotée doit consolider selon une norme reconnue. Ces six diapositives disent en quoi les quatre normes diffèrent. Dans ce cours, la norme reste Swiss GAAP RPC.')

d.slide('', '', 'Les quatre normes répondent à la même question, pour des utilisateurs différents', """
<table class="t">
<tr><th>Norme</th><th>Qui la fixe</th><th>Qui l’utilise</th><th>Pour qui les comptes sont faits</th></tr>
<tr><td class="k">Swiss GAAP RPC<br><span class="small">(FER en allemand)</span></td><td>La fondation RPC, privée, en Suisse</td><td>Les entreprises moyennes, les groupes nationaux, les caisses de pension, les sociétés cotées au segment suisse de la bourse SIX</td><td>Une image fidèle pour les propriétaires et les créanciers suisses</td></tr>
<tr><td class="k">IFRS</td><td>L’IASB, à Londres</td><td>Les groupes cotés hors des États-Unis ; en Suisse, les grands groupes internationaux</td><td>Les investisseurs des marchés de capitaux</td></tr>
<tr><td class="k">US GAAP</td><td>Le FASB, aux États-Unis</td><td>Les sociétés américaines cotées, surveillées par la SEC</td><td>Les investisseurs</td></tr>
<tr><td class="k">IPSAS</td><td>L’IPSASB, pour le secteur public</td><td>Les Nations unies, l’OCDE ; la Confédération, avec des exceptions</td><td>Les citoyens, les parlements, les donateurs</td></tr>
</table>""",
        'Une société étrangère cotée aux États-Unis peut y déposer des comptes IFRS sans les retraiter : Novartis n’a pas besoin des US GAAP. La SEC est l’autorité boursière américaine. Le segment suisse de SIX s’appelle « Swiss Reporting Standard » ; s’y ajoutent les organisations sans but lucratif parmi les utilisateurs des RPC. Image fidèle = true and fair view : les comptes montrent la situation réelle, sans réserves latentes. Les RPC se situent entre le CO, qui admet les réserves latentes, et les IFRS. Les RPC ne sont pas admises au segment « International Reporting Standard » de SIX.')

d.slide('', '', 'Swiss GAAP RPC est construit en modules, selon la taille de l’entité', """
<table class="t">
<tr><th>Module</th><th>Pour qui</th></tr>
<tr><td class="k">Le cadre conceptuel et les RPC fondamentales</td><td>Les petites entités</td></tr>
<tr><td class="k">L’ensemble des RPC</td><td>Les entités moyennes et grandes</td></tr>
<tr><td class="k">RPC 30</td><td>Les groupes : les comptes consolidés</td></tr>
<tr><td class="k">RPC 31</td><td>Les sociétés cotées</td></tr>
<tr><td class="k">RPC 21, RPC 26, RPC 41</td><td>Les organisations sans but lucratif, les caisses de pension, les assureurs</td></tr>
</table>
<ul class="pts">
<li>Les RPC tiennent en quelques centaines de pages. Les IFRS en comptent plusieurs milliers.</li>
<li>Les RPC laissent beaucoup d’options à l’entreprise ; les établir coûte peu. Les IFRS et les US GAAP coûtent cher à établir.</li>
</ul>""",
        'RPC 30 est la recommandation des séances 8 à 10. Les IFRS reposent sur des principes, avec beaucoup de détail ; les US GAAP reposent sur des règles précises et des seuils chiffrés.')

d.slide('', '', 'Quatre différences qui changent le bilan : goodwill, leasing, prévoyance, juste valeur', """
<table class="t">
<tr><th>Sujet</th><th>Swiss GAAP RPC</th><th>IFRS</th><th>US GAAP</th></tr>
<tr><td class="k">Goodwill</td><td>Compensé avec les fonds propres, ou activé et amorti (5 ans en général, 20 ans au plus)</td><td>Pas d’amortissement ; un test de dépréciation chaque année</td><td>Test de dépréciation ; les sociétés non cotées peuvent amortir</td></tr>
<tr><td class="k">Leasing, chez le preneur</td><td>Le leasing opérationnel reste hors bilan</td><td>Presque tous les contrats sont au bilan (IFRS 16)</td><td>Au bilan, deux modèles pour le résultat</td></tr>
<tr><td class="k">Prévoyance</td><td>L’engagement économique, lu dans les comptes de la caisse de pension</td><td>Un calcul actuariel, inscrit au bilan (IAS 19)</td><td>Un calcul actuariel, proche d’IAS 19</td></tr>
<tr><td class="k">Juste valeur</td><td>Limitée aux titres et aux dérivés</td><td>Très utilisée ; réévaluation des immobilisations permise</td><td>Plus limitée ; pas de réévaluation des immobilisations</td></tr>
</table>""",
        'IPSAS suit les IFRS sur ces quatre sujets, avec une réévaluation fréquente des infrastructures. Quand le goodwill RPC est compensé avec les fonds propres, l’amortissement théorique est montré dans l’annexe. Juste valeur = le prix auquel l’actif se vendrait aujourd’hui sur le marché. Calcul actuariel = l’engagement de retraite estimé à partir des salaires futurs, de l’espérance de vie et d’un taux d’actualisation. Le goodwill RPC 30 a été vu en séance 8.')

d.slide('', '', 'Quatre autres différences : développement, stocks, dépréciations, produits', """
<table class="t">
<tr><th>Sujet</th><th>Swiss GAAP RPC</th><th>IFRS</th><th>US GAAP</th><th>IPSAS</th></tr>
<tr><td class="k">Frais de développement</td><td>L’entreprise peut les activer (option)</td><td>Elle doit les activer si les critères sont remplis</td><td>En charges, sauf les logiciels</td><td>Comme IFRS</td></tr>
<tr><td class="k">Stocks : méthode LIFO</td><td>Interdite</td><td>Interdite</td><td>Permise</td><td>Interdite</td></tr>
<tr><td class="k">Reprise d’une dépréciation</td><td>Permise, sauf pour le goodwill</td><td>Permise, sauf pour le goodwill</td><td>Interdite pour les actifs utilisés</td><td>Permise</td></tr>
<tr><td class="k">Produits (chiffre d’affaires)</td><td>Quelques principes courts</td><td>IFRS 15 : cinq étapes</td><td>ASC 606, presque identique à IFRS 15</td><td>Produits avec et sans contrepartie : impôts, subventions</td></tr>
</table>
<p class="small">LIFO (« last in, first out ») : la méthode qui suppose que les derniers articles entrés en stock sont les premiers vendus.</p>""",
        'Activer = inscrire à l’actif du bilan au lieu de passer en charges. Les IPSAS ajoutent des normes propres au secteur public : impôts et subventions, prestations sociales, patrimoine et infrastructures, comparaison du budget et du réalisé.')

d.slide('', '', 'Trois changements entrent en vigueur autour du 1er janvier 2027', """
<ul class="pts">
<li><b>IFRS 18 remplace IAS 1</b> dès le 1<sup>er</sup> janvier 2027. Le compte de résultat doit montrer des sous-totaux imposés, classés en trois catégories : exploitation, investissement, financement. L’entreprise doit aussi expliquer dans l’annexe les indicateurs de performance que sa direction a définis elle-même.</li>
<li><b>Swiss GAAP RPC 16 (prévoyance) est révisée</b> : adoptée le 2 décembre 2025, elle s’applique dès le 1<sup>er</sup> janvier 2027. Elle garde l’approche suisse, fondée sur les chiffres de la caisse de pension, et ne passe pas à IAS 19.</li>
<li><b>IPSAS 47 et IPSAS 48</b> traitent des produits et des charges de transfert. Leur structure rapproche les IPSAS d’IFRS 15.</li>
</ul>""",
        'IFRS 18 est le plus grand changement de présentation des IFRS depuis des années ; il éloigne le compte de résultat IFRS de celui des US GAAP. Une application anticipée est permise.')

d.slide('', '', 'Deux erreurs fréquentes quand on compare des comptes établis selon deux normes', """
<div class="two">
<div><p class="def"><b>Erreur 1 : comparer directement une société RPC et une société IFRS.</b></p>
<ul class="pts">
<li>Une société RPC qui compense le goodwill avec ses fonds propres montre des fonds propres plus bas. Sa rentabilité des fonds propres et son endettement paraissent très différents de ceux d’une société IFRS identique.</li>
<li>Avant de comparer, retraitez trois postes : le goodwill, les leasings et la prévoyance.</li>
</ul></div>
<div><p class="def"><b>Erreur 2 : croire que les IFRS et les US GAAP sont devenus identiques.</b></p>
<ul class="pts">
<li>La comptabilisation des produits est presque la même.</li>
<li>Le goodwill, les leasings dans le compte de résultat, la méthode LIFO, les reprises de dépréciation, les frais de développement et le classement des instruments financiers restent différents.</li>
</ul></div>
</div>""",
        'Lien avec la séance 5 (analyse financière) : un ratio ne se compare qu’entre des comptes établis selon les mêmes règles, ou après retraitement.')

html = d.html('Séance 9 · Les quatre normes comptables · Diapositives · FL III',
              'Financial Leadership III, séance 9 — complément : Swiss GAAP RPC, IFRS, US GAAP et IPSAS comparés en six diapositives.').replace('</body>', FIT).replace('files/seance9-slides.pdf','files/seance9-normes-slides.pdf').replace('FL3-seance9-diapositives.pdf','FL3-seance9-normes-comptables.pdf')
io.open(os.path.join(ROOT, 'seance9-normes-slides.html'), 'w', encoding='utf-8').write(html)
print('seance9-normes-slides.html', len(d.out), 'slides')
