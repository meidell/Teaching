#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""FL&C · everything that must agree about "four blocs, ten themes".

Run AFTER from_fl3.py (it reads the theme pages):   python3 _build/blocs.py

Writes, from the one table below (BLOCS) and from the theme pages themselves:
  bloc1.html … bloc4.html     the plan of each evening: what is done in class, in
                              order, what is left to do alone, what to read before
  courseprogress.js           CHAPTERS (t1 … t10, totals counted in the pages)
  presence.js                 SESSIONS (one per bloc, keys w1 … w4)
  index.html                  the BLOCS array between its two markers
  /courses.json               flc: modules, project.sections, schedule.labels/hrefs
"""
import io, os, re, json, html

HERE = os.path.dirname(os.path.abspath(__file__))
FLC = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(FLC))
import sys
sys.path.insert(0, HERE)
from from_fl3 import NAME, BLOC, DATE
from patches import INCLASS

INCLASS = dict(INCLASS)
INCLASS[10] = ['s1', 's2', 's3']

BLOCS = [
    {'n': 1, 'iso': '2027-01-19', 'title': 'Création, transformation, assainissement, liquidation',
     'lead': 'Quatre moments de la vie juridique d’une société : elle est fondée, elle change de forme, elle est assainie quand ses pertes ont entamé le capital, elle est liquidée. Pour chacun, l’enseignant explique la règle, puis vous passez les écritures d’un premier cas avec la classe. Les autres cas se font seul·e après le bloc ; la page vérifie chaque montant.',
     'read': '<i>Comptabilité financière 3</i>, chapitres 2 (création), 4 (transformation), 6 (assainissement) et 7 (liquidation).',
     'order': [(1, 's1'), (1, 's2'), (1, 's3'), (2, 's1'), (2, 's2'), (3, 's1'), (3, 's3'), (3, 's2'), (4, 's1'), (4, 's2')]},
    {'n': 2, 'iso': '2027-01-26', 'title': 'Évaluation d’entreprise · fusion · scission et transfert de patrimoine',
     'lead': 'L’évaluation vient avant la fusion, parce que le rapport d’échange d’une fusion se calcule à partir de la valeur des deux sociétés. Vous évaluez deux sociétés, vous faites absorber l’une par l’autre, puis vous séparez une société en deux.',
     'read': '<i>Fondements de l’évaluation d’entreprise</i> (BRW112), chapitres 1 à 4 ; <i>Comptabilité financière 3</i>, chapitres 5 (fusion) et 8 (scission, transfert de patrimoine).',
     'order': [(5, 's1'), (5, 's2'), (5, 's4'), (6, 's1'), (6, 's2'), (7, 's1'), (7, 's4'), (7, 's3')]},
    {'n': 3, 'iso': '2027-01-28', 'title': 'Comptes consolidés I · le groupe, le capital, la mise en équivalence',
     'lead': 'Un groupe présente ses comptes comme s’il n’était qu’une seule entreprise. Ce bloc dit qui doit consolider et quelles sociétés entrent dans les comptes, puis élimine la participation de la mère contre les fonds propres de la filiale (goodwill, part des minoritaires). Il se termine par la méthode utilisée pour une participation de 20 % à 50 % : la mise en équivalence.',
     'read': '<i>Comptes consolidés</i>, chapitres 10, 11 et 13 ; pour la mise en équivalence, les chapitres 14 à 16.',
     'order': [(8, 's1'), (8, 's2'), (8, 's3'), (8, 's5'), (9, 's5')]},
    {'n': 4, 'iso': '2027-02-09', 'title': 'Comptes consolidés II · coûts de processus · préparation de l’examen',
     'lead': 'Les sociétés d’un groupe se vendent des marchandises, se prêtent de l’argent et se versent des dividendes : tout cela est éliminé dans les comptes consolidés. Vous établissez une feuille de consolidation complète. Ensuite, la méthode des coûts de processus, puis la forme de l’examen du 15 mars 2027 et un examen d’essai.',
     'read': '<i>Comptes consolidés</i>, chapitre 12 (éliminations) ; Winiger et Prochinig, <i>Comptabilité analytique d’exploitation</i>, le chapitre sur la méthode des coûts de processus.',
     'order': [(9, 's1'), (9, 's3'), (10, 's1'), (10, 's2'), (10, 's3')]},
]
THEMES_OF = {1: [1, 2, 3, 4], 2: [5, 6, 7], 3: [8, 9], 4: [9, 10]}
SHORT = {1: 'Création', 2: 'Transformation', 3: 'Assainissement', 4: 'Liquidation', 5: 'Évaluation', 6: 'Fusion',
         7: 'Scission et transfert', 8: 'Consolidés : groupe et capital', 9: 'Consolidés : éliminations, mise en équivalence',
         10: 'Coûts de processus · examen'}
MODE = {'ex': '🎤 Exposé', 'do': '🛠 Cas', 'quiz': '✅ Quiz', 'co': '🔁 Bilan'}


def rd(p):
    return io.open(p, encoding='utf-8').read()


def wr(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)


def unjs(s):
    return s.replace("\\'", "'")


SECS, FIELDS = {}, {}
for t in range(1, 11):
    txt = rd(os.path.join(FLC, 'theme%d.html' % t))
    SECS[t] = [dict(id=a, num=b, name=unjs(c), tag=unjs(d), mode=m) for a, b, c, d, m in
               re.findall(r"\{id:'(s\d+)',num:'([\d.]+)',name:'((?:[^'\\]|\\.)*)',tag:'((?:[^'\\]|\\.)*)',mode:'(\w+)'", txt)]
    assert SECS[t], t
    FIELDS[t] = [(a, html.unescape(b)) for a, b in re.findall(r'data-work="([^"]+)" data-worklabel="([^"]*)"', txt)]


def sec(t, sid):
    return [s for s in SECS[t] if s['id'] == sid][0]


def in_class_bloc(t, sid):
    ic = INCLASS.get(t)
    if isinstance(ic, dict):
        return ic.get(sid, 0)
    return BLOC[t] if ic and sid in ic else 0


def e(s):
    return html.escape(s, quote=False)


def bloc_page(b):
    n = b['n']
    rows = ''
    for t, sid in b['order']:
        s = sec(t, sid)
        assert in_class_bloc(t, sid) == n, (t, sid)
        rows += ('      <li><a href="theme%d.html#%s"><b>%s · %s</b></a> <span class="mode m-%s">%s</span><br><span class="bt">Thème %d · %s. %s</span></li>\n'
                 % (t, sid, s['num'], e(s['name']), s['mode'], MODE.get(s['mode'], ''), t, e(SHORT[t]), e(s['tag'])))
    alone = ''
    for t in THEMES_OF[n]:
        left = [s for s in SECS[t] if not in_class_bloc(t, s['id'])]
        if n == 3 and t == 9:
            left = [s for s in left if s['id'] == 's6']
        if n == 4 and t == 9:
            left = [s for s in left if s['id'] != 's6']
        if not left:
            continue
        alone += '    <h4><a href="theme%d.html">Thème %d · %s</a></h4>\n    <ul class="exlist">\n' % (t, t, e(NAME[t]))
        for s in left:
            alone += '      <li><a href="theme%d.html#%s">%s · %s</a> <span class="mode m-%s">%s</span></li>\n' % (
                t, s['id'], s['num'], e(s['name']), s['mode'], MODE.get(s['mode'], ''))
        alone += '    </ul>\n'
    themes = ' · '.join('<a href="theme%d.html">thème %d</a>' % (t, t) for t in THEMES_OF[n])
    prev_next = ''
    if n > 1:
        prev_next += '<a class="btn ghost" href="bloc%d.html">← Bloc %d</a> ' % (n - 1, n - 1)
    if n < 4:
        prev_next += '<a class="btn" href="bloc%d.html">Bloc %d →</a>' % (n + 1, n + 1)
    return '''<!doctype html>
<!-- GENERATED by _build/blocs.py — edit the table in that file, never this page -->
<html lang="fr">
<head>
<meta charset="UTF-8" />
<base href="/Kalaidos/flc/">
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Bloc %(n)d · %(title)s · FL&amp;C · Jan Erik Meidell</title>
<meta name="description" content="Financial Leadership &amp; Controlling, bloc %(n)d, %(date)s : ce qui se fait en classe, dans l’ordre, ce qui se fait seul·e après le bloc, et ce qu’il faut lire avant.">
<meta name="theme-color" content="#007A87">
<meta name="robots" content="noindex, follow">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📊</text></svg>">
<link rel="stylesheet" href="/shared/themes/kalaidos-full.css">
<script src="/shared/theme.js"></script>
<script src="lang.js"></script>
<link rel="stylesheet" href="flc.css">
<style>
.plan li{margin:0 0 12px;}
.plan .bt{font-size:13.5px;color:var(--grey);}
.plan .mode,.exlist .mode{margin-left:6px;}
.card h4{font-size:15px;margin:14px 0 4px;}
.screen{display:block;}
</style>
<script src="/shared/admin-gate.js"></script>
<script src="/shared/fb-auth.js"></script>
<link rel="stylesheet" href="/shared/strict.css">
</head>
<body data-course="flc">

<div class="topbar">
  <div class="topbar-inner">
    <img class="brand" src="kalaidos-logo.png" alt="Kalaidos Haute École Spécialisée Suisse">
    <span class="course">FL&amp;C · BLOC %(n)d</span>
    <span class="who" id="topWho"></span>
    <span class="tb-spacer"></span>
    <a class="home" href="index.html">← Cours</a>
  </div>
  <div class="topbar-bars">
    <div class="tbar"><span class="tbl">Cours</span><div class="cbar" id="courseBar"></div><span class="tp" id="coursePct">0%%</span></div>
  </div>
</div>

<div class="wrap">
<section class="screen active" id="home">
  <div class="hero">
    <div class="eyebrow">Bloc %(n)d · %(date)s · 17h30–21h00 · en ligne (Zoom)</div>
    <h1>%(title)s</h1>
    <p class="sub">%(lead)s</p>
    <div class="liveinfo">
      <span class="li">💻 Zoom (identifiants sur OpenOlat) · ce site dans un autre onglet · 🧮 calculatrice</span>
      <span class="li">📚 Les pages de ce bloc : %(themes)s</span>
    </div>
  </div>

  <div id="presSlot"></div>

  <div class="card">
    <span class="label why">À lire avant le bloc</span>
    <p>%(read)s</p>
  </div>

  <div class="card">
    <span class="label def">En classe, dans cet ordre</span>
    <p>Chaque ligne ouvre la section de la page du thème. Une section que la classe n’a pas terminée pendant le bloc se termine seul·e : la page corrige chaque réponse.</p>
    <ol class="jour plan">
%(rows)s    </ol>
  </div>

  <div class="card">
    <span class="label play">Seul·e, après le bloc</span>
    <p>Ces sections ne sont pas traitées en classe. Elles contiennent la théorie écrite en entier et des cas que la page corrige. Elles font partie de la matière de l’examen. Posez vos questions par le bouton « Messages » en bas à droite ; l’enseignant y répond avant le bloc suivant.</p>
%(alone)s  </div>

  <div class="nav-foot">%(nav)s</div>
  <div class="foot"><a class="backlink" href="index.html">← Page du cours</a></div>
</section>
</div>

<script src="/shared/config.js"></script>
<script src="presence.js"></script>
<script>if(window.AdminGate&&AdminGate.isUnlocked())window.COURSE_LOGIN_AUTO=false;</script>
<script src="/shared/login.js" defer></script>
<script src="/shared/progress.js" defer></script>
<script src="courseprogress.js"></script>
<script>
CourseProgress.render({bar:document.getElementById('courseBar'),pct:document.getElementById('coursePct'),compact:true});
window.addEventListener('DOMContentLoaded',function(){
  if(window.StatsPresence)StatsPresence.mount({el:document.getElementById('presSlot'),mod:'w%(n)d',label:'Bloc %(n)d'});
  try{var a=JSON.parse(localStorage.getItem('flc_auth')||'null');var w=document.getElementById('topWho');if(a&&a.name&&w){w.textContent='👤 '+a.name;w.style.display='inline-flex';}}catch(e){}
});
</script>
<script src="/shared/announce.js" defer></script>
<script src="/shared/chat.js" defer></script>
<script src="/track.js" defer></script>
</body>
</html>
''' % dict(n=n, title=e(b['title']), date=DATE[n], lead=b['lead'], themes=themes, read=b['read'], rows=rows, alone=alone, nav=prev_next)


def js(s):
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"


def sub1(txt, pat, repl, what):
    new, n = re.subn(pat, lambda m: repl, txt, count=1, flags=re.S)
    assert n == 1, what
    return new


def main():
    for b in BLOCS:
        wr(os.path.join(FLC, 'bloc%d.html' % b['n']), bloc_page(b))

    # courseprogress.js
    p = os.path.join(FLC, 'courseprogress.js')
    rows = ',\n'.join("    {mod:'t%d', short:'T%d', name:%s, total:%d, live:true, href:'theme%d.html'}"
                      % (t, t, js('Thème %d · %s' % (t, NAME[t])), len(SECS[t]), t) for t in range(1, 11))
    txt = sub1(rd(p), r'var CHAPTERS=\[.*?\n  \];', 'var CHAPTERS=[\n' + rows + '\n  ];', 'CHAPTERS')
    if 'Four blocs of 3 h 30' in txt:
      txt = sub1(txt, r'   Four blocs of 3 h 30.*?stay out of CHAPTERS altogether\.',
               '   Ten THEMES under four blocs (25 Dec 2026): module ids t1…t10, pages\n'
               '   theme1.html … theme10.html. CHAPTERS is WRITTEN by _build/blocs.py\n'
               '   (`total` = the number of sections counted in each theme page): do not\n'
               '   edit it by hand. The exam (15 Mar 2027) is not a chapter.', 'cp comment')
    wr(p, txt)

    # presence.js
    p = os.path.join(FLC, 'presence.js')
    rows = ',\n'.join("    {mod:'w%d', n:%d, name:%s, pages:[%s]}" % (
        b['n'], b['n'], js('Bloc %d · %s' % (b['n'], b['title'])), ','.join("'t%d'" % t for t in THEMES_OF[b['n']])) for b in BLOCS)
    wr(p, sub1(rd(p), r'(?:/\* written by _build/blocs\.py[^\n]*\*/\s*)*var SESSIONS=\[.*?\n  \];', '/* written by _build/blocs.py: one session per bloc; `pages` = the theme modules taught in it */\n  var SESSIONS=[\n' + rows + '\n  ];', 'SESSIONS'))

    # index.html
    p = os.path.join(FLC, 'index.html')
    rows = []
    for b in BLOCS:
        n = b['n']
        rows.append("  {n:%d,date:'%s',time:'17h30–21h00',where:'Zoom',title:%s,\n   themes:[%s],read:%s,href:'bloc%d.html'}" % (
            n, b['iso'], js(b['title']),
            ','.join("{t:%d,name:%s,href:'theme%d.html'%s}" % (t, js(SHORT[t]), t,
                     (",part:" + js('sections 9.4 et 9.5' if n == 3 else 'sections 9.1 à 9.3')) if t == 9 else '') for t in THEMES_OF[n]),
            js(re.sub(r'<[^>]+>', '', b['read'])), n))
    wr(p, sub1(rd(p), r'var BLOCS=\[.*?\n\];', 'var BLOCS=[\n' + ',\n'.join(rows) + '\n];', 'hub BLOCS'))

    # courses.json — text surgery inside the flc entry, the rest of the file is untouched
    p = os.path.join(ROOT, 'courses.json')
    txt = rd(p)
    i = txt.index('"id": "flc"')
    j = txt.index('"id": "fl3"', i)
    head, body, tail = txt[:i], txt[i:j], txt[j:]

    def block(obj, indent):
        s = json.dumps(obj, ensure_ascii=False, indent=2)
        return s.replace('\n', '\n' + ' ' * indent)
    modules = [{'id': 't%d' % t, 'label': 'T%d · %s' % (t, SHORT[t]), 'href': 'Kalaidos/flc/theme%d.html' % t} for t in range(1, 11)]
    sections = [{'id': str(t), 'label': 'Thème %d · %s' % (t, NAME[t]), 'from': 'Thème %d' % t,
                 'fields': [{'id': a, 'label': l} for a, l in FIELDS[t]]} for t in range(1, 11) if FIELDS[t]]
    body = sub1(body, r'"modules": \[.*?\n      \]', '"modules": ' + block(modules, 6), 'modules')
    body = sub1(body, r'"sections": \[.*?\n        \]\n      \}', '"sections": ' + block(sections, 8) + '\n      }', 'project.sections')
    body = sub1(body, r'"blurb": "[^"]*"', '"blurb": "Ce que chaque étudiant écrit dans les pages des thèmes."', 'blurb')
    labels = json.dumps(['Bloc %d · %s' % (b['n'], b['title']) for b in BLOCS], ensure_ascii=False)
    hrefs = json.dumps(['Kalaidos/flc/bloc%d.html' % b['n'] for b in BLOCS])
    body = re.sub(r'\n        "labels": \[[^\n]*\],\n        "hrefs": \[[^\n]*\],', '', body)
    body = sub1(body, r'\n        "exam": "2027-03-15"', '\n        "labels": %s,\n        "hrefs": %s,\n        "exam": "2027-03-15"' % (labels, hrefs), 'schedule')
    wr(p, head + body + tail)
    json.loads(rd(p))
    print('blocs.py: 4 bloc pages, CHAPTERS, SESSIONS, hub BLOCS, courses.json — sections per theme:',
          [len(SECS[t]) for t in range(1, 11)])


if __name__ == '__main__':
    main()
