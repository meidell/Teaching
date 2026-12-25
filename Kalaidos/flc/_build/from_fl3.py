#!/usr/bin/env python3
"""FL&C theme pages, generated from the FL III séance pages (25 Dec 2026).

Jan Erik: "I want Financial Leadership & Controlling to use, where appropriate,
the material from Financial Leadership III, so that I already know what to
teach". FL&C has four blocs; each bloc is made of THEMES, and a theme page is
the FL III séance page on the same subject, renumbered and reworded.

  python3 _build/from_fl3.py            write flc/theme1.html … theme9.html + engine files
  python3 _build/from_fl3.py --left     also print every line that still names a séance,
                                         the EEA or a 2026 date (must be empty)

Never edit a generated file: edit the FL III page, or PATCHES below, and re-run.
theme10.html (coûts de processus, the exam) is FL&C's own page and is NOT generated.
"""
import re, sys, os, io

HERE = os.path.dirname(os.path.abspath(__file__))
FLC = os.path.dirname(HERE)
FL3 = os.path.join(os.path.dirname(FLC), 'fl3')

# FL III séance -> FL&C theme
MAP = {1: 1, 2: 2, 5: 3, 6: 4, 7: 5, 3: 6, 4: 7, 8: 8, 10: 9}
NAME = {1: 'Création', 2: 'Transformation', 3: 'Assainissement', 4: 'Liquidation',
        5: 'Évaluation d’entreprise', 6: 'Fusion', 7: 'Scission et transfert de patrimoine',
        8: 'Comptes consolidés : le groupe et son capital',
        9: 'Comptes consolidés : éliminations et mise en équivalence',
        10: 'Coûts de processus · l’examen'}
BLOC = {1: 1, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 2, 8: 3, 9: 4, 10: 4}
DATE = {1: 'mardi 19 janvier 2027', 2: 'mardi 26 janvier 2027', 3: 'jeudi 28 janvier 2027', 4: 'mardi 9 février 2027'}
BLOCS_OF = {9: 'blocs 3 et 4 · jeudi 28 janvier et mardi 9 février 2027'}


def generic(txt, t):
    """the parts of a séance page that are rewritten the same way on every theme page"""
    b = BLOC[t]
    when = BLOCS_OF.get(t, 'bloc %d · %s' % (b, DATE[b]))
    txt, n = re.subn(r'<div class="eyebrow">[^<]*</div>', '<div class="eyebrow">Thème %d · %s · 17h30–21h00 · en ligne (Zoom)</div>' % (t, when), txt, count=1)
    assert n == 1, 'eyebrow'
    txt, n = re.subn(r'<div class="liveinfo">.*?</div>',
                     '<div class="liveinfo">\n      <span class="li">💻 Zoom (identifiants sur OpenOlat) · ce site dans un autre onglet · 🧮 calculatrice</span>'
                     '<span class="li">🎤 <b>En classe</b> : les sections marquées « En classe » dans le menu ci-dessous</span>'
                     '<span class="li">🛠 <b>Seul·e, après le bloc</b> : toutes les autres sections, avec leur correction immédiate</span>\n    </div>',
                     txt, count=1, flags=re.S)
    assert n == 1, 'liveinfo'
    # the EEA is an FL III assessment; FL&C has none
    txt = re.sub(r'\s*<div class="card">\s*<span class="label why">L’EEA[^<]*</span>(?:(?!<div).)*?</div>', '', txt, flags=re.S)
    txt = re.sub(r'\s*<li>(?:(?!</li>).)*?EEA(?:(?!</li>).)*?</li>', '', txt, flags=re.S)
    txt = re.sub(r'(<span class="(?:mode|label)[^"]*">[^<]*?) · \d+ min(?= ·|<)', r'\1', txt)   # WRITING.md rule 7
    txt = re.sub(r'(<span class="label[^"]*">)\d+ min · (\w)', lambda m: m.group(1) + m.group(2).upper(), txt)
    txt = re.sub(r"(mode:'[a-z]+'),min:\d+", r'\1', txt)
    txt = re.sub(r"\{n:(\d),t:'[^']*',name:", r"{n:\1,t:'',name:", txt)   # no clock: a theme is a part of a bloc
    txt = txt.replace(' · avec la classe</div>', '</div>').replace("tag:'Avec la classe · ", "tag:'")   # the menu label says it
    txt = re.sub(r'\n\s*<a class="home" id="tbScript"[^\n]*</a>', '', txt)   # FL III's word-for-word transcripts are not carried over
    txt = re.sub(r'L’enseignant lit ce champ avant [^.<]*\.', 'L’enseignant lit ce champ avant le bloc suivant.', txt)
    txt = re.sub(r" avant (?:mardi|jeudi|samedi)\.'", ".'", txt)
    txt = txt.replace('sur le même compte qu’aux séances précédentes', 'avec votre adresse e-mail')
    txt = txt.replace('Le champ termine cette section — et la séance.', 'Le champ termine cette section — et le thème.')
    txt = txt.replace('(identifiants sur OpenOLAT, « Zoom – Login »)', '(identifiants sur OpenOlat)')
    return txt

sys.path.insert(0, HERE)
from patches import PATCHES, INCLASS, DECK_PATCHES   # noqa: E402


def mapnum(m):
    n = int(m)
    return MAP.get(n)


SEC = re.compile(r'(?<![\d,])(?<!\d\.)(\d{1,2})\.(\d{1,2})(?!\d)(?!\.\d)(?!,\d)')


def renumber_sections(txt):
    def f(m):
        t = MAP.get(int(m.group(1)))
        if t is None or int(m.group(2)) == 0 or int(m.group(2)) > 12:
            return m.group(0)
        return '%d.%s' % (t, m.group(2))
    return SEC.sub(f, txt)


def nums(s):
    """map every séance number in a list like '1, 2 et 4' or '1 à 4'"""
    def f(m):
        t = MAP.get(int(m.group(0)))
        return str(t) if t else '‹' + m.group(0) + '›'
    return re.sub(r'\d+', f, s)


STR = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"")
LIST = r'(\d+(?:(?:, | et | à |–| ou )\d+)*)'
WORDS = [
    (r'\b([Dd])e la (<a [^>]*>)séance (\d+)', lambda m: ('D' if m.group(1) == 'D' else 'd') + 'u ' + m.group(2) + 'thème ' + nums(m.group(3))),
    (r'\b([Ll])a (<a [^>]*>)séance (\d+)', lambda m: m.group(1) + 'e ' + m.group(2) + 'thème ' + nums(m.group(3))),
    # plural, numbered
    (r'Jeopardy des séances ' + LIST, lambda m: 'Jeopardy des thèmes ' + nums(m.group(1))),
    (r'des séances ' + LIST, lambda m: 'des thèmes ' + nums(m.group(1))),
    (r'aux séances ' + LIST, lambda m: 'aux thèmes ' + nums(m.group(1))),
    (r'les séances ' + LIST, lambda m: 'les thèmes ' + nums(m.group(1))),
    (r'Les séances ' + LIST, lambda m: 'Les thèmes ' + nums(m.group(1))),
    (r'Séances ' + LIST, lambda m: 'Thèmes ' + nums(m.group(1))),
    (r'séances ' + LIST, lambda m: 'thèmes ' + nums(m.group(1))),
    # singular, numbered
    (r'de la séance (\d+)', lambda m: 'du thème ' + nums(m.group(1))),
    (r'à la séance (\d+)', lambda m: 'au thème ' + nums(m.group(1))),
    (r'À la fin de la séance (\d+)', lambda m: 'À la fin du thème ' + nums(m.group(1))),
    (r'la séance (\d+)', lambda m: 'le thème ' + nums(m.group(1))),
    (r'La séance (\d+)', lambda m: 'Le thème ' + nums(m.group(1))),
    (r'SÉANCE (\d+)', lambda m: 'THÈME ' + nums(m.group(1))),
    (r'Séance (\d+)', lambda m: 'Thème ' + nums(m.group(1))),
    (r'séance (\d+)', lambda m: 'thème ' + nums(m.group(1))),
    # not numbered
    (r'Avant la séance', lambda m: 'Avant le bloc'),
    (r'avant la séance', lambda m: 'avant le bloc'),
    (r'Après la séance', lambda m: 'Après le bloc'),
    (r'après la séance', lambda m: 'après le bloc'),
    (r'Menu de la séance', lambda m: 'Menu du thème'),
    (r'Quiz de la séance', lambda m: 'Quiz du thème'),
    (r'Cette séance', lambda m: 'Ce thème'),
    (r'de cette séance', lambda m: 'de ce thème'),
    (r'après cette séance', lambda m: 'après ce thème'),
    (r'cette séance', lambda m: 'ce thème'),
    (r'À la fin de la séance', lambda m: 'À la fin du thème'),
    (r'Fin de la séance', lambda m: 'Fin du thème'),
    (r'de la séance', lambda m: 'du thème'),
]


def words(txt):
    for pat, fn in WORDS:
        txt = re.sub(pat, fn, txt)
    return txt


def split_scripts(txt):
    """yield (is_script, chunk)"""
    out, pos = [], 0
    for m in re.finditer(r'<script\b[^>]*>.*?</script>', txt, flags=re.S):
        out.append((False, txt[pos:m.start()]))
        out.append((True, m.group(0)))
        pos = m.end()
    out.append((False, txt[pos:]))
    return out


def convert(txt, s, kind='page'):
    """one FL III file of séance s -> FL&C text"""
    t = MAP[s]
    if kind == 'page':
        txt = generic(txt, t)
    # 2. files and keys
    def fname(m):
        n = int(m.group(1))
        return 'theme%d' % MAP[n] if n in MAP else m.group(0)
    txt = re.sub(r'FL3-seance(\d+)', lambda m: 'FLC-theme%d' % MAP.get(int(m.group(1)), 0), txt)
    txt = re.sub(r'seance(\d+)', fname, txt)
    txt = re.sub(r'fl3_w(\d+)_progress_v\d', lambda m: 'flc_t%d_progress_v1' % MAP[int(m.group(1))], txt)
    txt = re.sub(r'fl3_w(\d+)_', lambda m: 'flc_t%d_' % MAP.get(int(m.group(1)), 0), txt)
    txt = re.sub(r'\bw(\d+)_(?=[a-z])', lambda m: ('t%d_' % MAP[int(m.group(1))]) if int(m.group(1)) in MAP else m.group(0), txt)
    txt = re.sub(r"mod:'w(\d+)'", lambda m: "mod:'t%d'" % MAP[int(m.group(1))], txt)
    txt = txt.replace('/Kalaidos/fl3/', '/Kalaidos/flc/').replace('data-course="fl3"', 'data-course="flc"')
    txt = txt.replace('fl3.css', 'flc.css').replace("'fl3'", "'flc'").replace('fl3_', 'flc_')
    # 3. words and section numbers
    out = []
    for is_script, chunk in split_scripts(txt):
        if is_script:
            # section numbers inside string literals only: a bare 7.5 in the code is a number
            chunk = STR.sub(lambda m: renumber_sections(m.group(0)), chunk)
            chunk = chunk.replace('FL III', 'FL&C').replace('Financial Leadership III', 'Financial Leadership & Controlling')
        else:
            chunk = renumber_sections(chunk)
            chunk = chunk.replace('FL III', 'FL&amp;C').replace('Financial Leadership III', 'Financial Leadership &amp; Controlling')
        out.append(words(chunk))
    txt = ''.join(out)
    # hand-written replacements, on the converted wording
    missing = []
    for old, new in (PATCHES if kind == 'page' else DECK_PATCHES).get(s if kind == 'page' else (s, kind), []):
        if isinstance(old, str):
            if old not in txt:
                missing.append(old[:110])
            txt = txt.replace(old, new)
        else:
            txt, n = old.subn(new, txt)
            if not n:
                missing.append(old.pattern[:110])
    if missing:
        raise SystemExit('PATCH NOT FOUND (séance %d → thème %d, %s):\n  ' % (s, t, kind) + '\n  '.join(missing))
    return txt


LEFT = re.compile(r'séance|EEA|OpenOLAT|novembre|(?<!31 )(?<!30 )décembre|samedi|25 janvier|FL III|fl3|‹|breakout|sous-groupe|dix séances|mardi|jeudi|ce soir|dernière heure|ce matin|cet après-midi|en salle|\d+ min\b|Lausanne|à deux ou trois', re.I)


def engine():
    """the engine files are FL III's, renamed"""
    for src, dst in [('bloc.js', 'bloc.js'), ('fl3.css', 'flc.css'), ('viz45.js', 'viz45.js'), ('twalk.js', 'twalk.js'),
                     ('seance10-pas.js', 'theme9-pas.js'), ('seance10-nav.js', 'theme9-nav.js')]:
        txt = io.open(os.path.join(FL3, src), encoding='utf-8').read()
        txt = txt.replace('fl3_w10_', 'flc_t9_').replace('fl3', 'flc').replace('Financial Leadership III', 'Financial Leadership & Controlling').replace('FL III', 'FL&C')
        if src == 'bloc.js':
            txt = words(txt)
            for old, new in PATCHES.get('bloc.js', []):
                if old not in txt:
                    raise SystemExit('PATCH NOT FOUND (bloc.js): %r' % old[:90])
                txt = txt.replace(old, new)
        if src in ('seance10-pas.js', 'seance10-nav.js'):
            txt = words(txt)
            txt = re.sub(r'((?:[Ss]ections?|§§?|cartes?)\s)(\d{1,2}\.\d{1,2})', lambda m: m.group(1) + renumber_sections(m.group(2)), txt)
        if src == 'fl3.css':
            txt += '\n/* FL&C: what is done in class, in a theme menu */\n.mode.m-ic{background:var(--accent,#007A87);color:#fff;}\n.mode.m-al{background:transparent;color:var(--grey,#5B6770);border:1px dashed var(--line,#D5DADF);}\n'
        io.open(os.path.join(FLC, dst), 'w', encoding='utf-8').write('/* GENERATED from Kalaidos/fl3/%s by _build/from_fl3.py — do not edit */\n' % src + txt)


def pages(left):
    for s, t in sorted(MAP.items(), key=lambda x: x[1]):
        txt = io.open(os.path.join(FL3, 'seance%d.html' % s), encoding='utf-8').read()
        txt = convert(txt, s)
        ic = INCLASS.get(t)
        if ic:
            import json
            assert '\n  secCheck:function(a){' in txt
            txt = txt.replace('\n  secCheck:function(a){', "\n  bloc:%d, inclass:%s,\n  secCheck:function(a){" % (BLOC[t], json.dumps(ic)), 1)
        txt = txt.replace('<!doctype html>', '<!doctype html>\n<!-- GENERATED from Kalaidos/fl3/seance%d.html by _build/from_fl3.py — edit the FL III page or _build/patches.py, never this file -->' % s, 1)
        io.open(os.path.join(FLC, 'theme%d.html' % t), 'w', encoding='utf-8').write(txt)
        if left:
            for i, line in enumerate(txt.split('\n'), 1):
                if line.strip().startswith('/*') or 'GENERATED from' in line or 'class="eyebrow"' in line or 'class="vm"' in line or 'identifiants sur OpenOlat' in line:
                    continue
                if LEFT.search(line):
                    for m in LEFT.finditer(line):
                        a = max(0, m.start() - 260); b = min(len(line), m.end() + 330)
                        print('theme%d:%d: …%s…' % (t, i, line[a:b]))


DROP = re.compile(r'EEA|exercice d’étude autonome|a été annulée|n’a pas eu lieu|Questions \\?|examen blanc|L’examen du lundi 25 janvier|'
                  r'Avant le thème|ce qu’il faut faire avant|[Ff]in du samedi|Prochaine séance|Cet après-midi à|Travail de groupe|salle par groupe')
SLIDE = re.compile(r'<section class="slide[^"]*"[^>]*>.*?</section>\s*', re.S)


def deck_generic(txt, t):
    """a deck keeps its content slides; the slides about the FL III calendar, its graded exercise and its exam go"""
    b = BLOC[t]
    when = BLOCS_OF.get(t, 'bloc %d · %s' % (b, DATE[b]))
    first = [True]

    def slide(m):
        sl = m.group(0)
        head = re.match(r'<section class="slide[^"]*"[^>]*>', sl).group(0)
        body = sl[len(head):]
        if first[0]:
            first[0] = False       # the title slide stays, with the FL&C date
            body = re.sub(r'(<div class="eyebrow">)[^<]*(</div>)', lambda k: k.group(1) + 'Financial Leadership &amp; Controlling · thème %d · %s' % (t, when) + k.group(2), body, count=1)
            body = re.sub(r'(<div class="meta">)[^<]*\d{4}[^<]*(</div>)', lambda k: k.group(1) + when[0].upper() + when[1:] + ' · 17h30–21h00 · en ligne (Zoom)' + k.group(2), body, count=1)
        elif DROP.search(body):
            return ''
        if LEFT.search(head):
            head = re.sub(r' data-note="[^"]*"', ' data-note=""', head)
        return head + body
    txt = SLIDE.sub(slide, txt)
    for pat, rep in [
        (r'<h2>(?:Ce soir|Ce matin|Cet après-midi|Aujourd’hui) : (\w)', lambda m: '<h2>' + m.group(1).upper()),
        (r'<div class="eyebrow">Ce soir, en deux parties</div>', '<div class="eyebrow">Le thème, en deux parties</div>'),
        (r'Dans les cas de ce soir', 'Dans les cas de ce thème'), (r'celle de ce soir', 'celle de ce thème'),
        (r'Les deux sociétés de ce soir', 'Les deux sociétés de ce thème'),
        (r' · vous travaillez à deux ou trois', ''),
        (r'(<span[^>]*>9\.6) Examen(</span>)', r'\1 Suite\2'), (r'(<span[^>]*>\d\.\d) Fin(</span>)', r'\1 Suite\2'),
        (r'<tr><td class="k">9\.6</td><td>[^<]*</td></tr>', ''),
        (r', la mise en équivalence et l’examen du 25 janvier\.', ' et la mise en équivalence.'),
        (r'<b>Section (\d\.\d)</b> \(fin du samedi\)', r'<b>Section \1</b> (ce qui reste flou)'),
        (r'janerikmeidell\.com/Kalaidos/fl3', 'janerikmeidell.com/Kalaidos/flc'),
        (r', que vous résolvez et que vous montrez à la classe', ', que vous résolvez'),
    ]:
        txt = re.sub(pat, rep, txt)
    return txt


def jeopardy():
    """the three revision boards of FL III (the questions are unchanged)"""
    txt = io.open(os.path.join(FL3, 'jeopardy.html'), encoding='utf-8').read()
    for old, new in [
        ('/Kalaidos/fl3/', '/Kalaidos/flc/'), ('data-course="fl3"', 'data-course="flc"'), ("'fl3_jeo_'", "'flc_jeo_'"),
        ('<title>Jeopardy · FL III · Kalaidos</title>', '<title>Jeopardy · FL&amp;C</title>'),
        ("name:'Révision des séances 1 et 2 · création et transformation'", "name:'Révision des thèmes 1 et 2 · création et transformation'"),
        ("name:'Révision des séances 1 à 4 · samedi 21 novembre'", "name:'Révision · création, transformation, fusion, scission'"),
        ("name:'Révision des dix séances · avant l’examen'", "name:'Révision de tout le module · avant l’examen'"),
    ]:
        if old not in txt:
            raise SystemExit('jeopardy: not found: ' + old)
        txt = txt.replace(old, new)
    txt = re.sub(r'/\* =+\s+Kalaidos FL III · Jeopardy.*?\*/', '/* GENERATED from Kalaidos/fl3/jeopardy.html by _build/from_fl3.py — do not edit.\n   ?set=s12 (themes 1–2) · ?set=sam (création, transformation, fusion, scission) · ?set=rev (the whole module) */', txt, count=1, flags=re.S)
    txt = txt.replace('FL III', 'FL&amp;C').replace('fl3', 'flc')
    io.open(os.path.join(FLC, 'jeopardy.html'), 'w', encoding='utf-8').write(txt)


def decks(left):
    """the slide decks and the instructor transcripts of the séances that became themes"""
    for s, t in sorted(MAP.items(), key=lambda x: x[1]):
        for kind in ('slides',):   # the transcripts are word-for-word scripts of the FL III evenings: not carried over
            src = os.path.join(FL3, 'seance%d-%s.html' % (s, kind))
            if not os.path.exists(src):
                continue
            txt = deck_generic(convert(io.open(src, encoding='utf-8').read(), s, kind), t)
            txt = re.sub(r'(?i)<!doctype html>', lambda m: m.group(0) + '\n<!-- GENERATED from Kalaidos/fl3/seance%d-%s.html by _build/from_fl3.py — never edit this file -->' % (s, kind), txt, count=1)
            io.open(os.path.join(FLC, 'theme%d-%s.html' % (t, kind)), 'w', encoding='utf-8').write(txt)
            if left:
                for i, line in enumerate(txt.split('\n'), 1):
                    if 'GENERATED from' in line:
                        continue
                    for m in LEFT.finditer(line):
                        a = max(0, m.start() - 200); b = min(len(line), m.end() + 200)
                        print('theme%d-%s:%d: …%s…' % (t, kind, i, line[a:b]))


if __name__ == '__main__':
    engine()
    pages('--left' in sys.argv)
    decks('--left' in sys.argv)
    jeopardy()
    print('ok')
