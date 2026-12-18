#!/usr/bin/env python3
"""
HEG · Applied Statistics — generator for the scaffold week pages (7–16).

Each scaffold is a REAL page on the same chrome as week1/week2 (stats.css,
top banner, course bar, ▶ Lecture) whose content is the plan for that week:
objectives, the sections it will have and the interaction each one is meant
to carry, the Saylor sections it maps to, a workbook outline and a slide
outline the Lecture button actually plays. It records NOTHING — no
StatsTrack.init, no progress steps — and courseprogress.js lists it as
live:false, so nobody's percentage moves until the week is written.

Re-run after editing SPEC:   python3 HEG/statistics/_build/scaffold.py
When a week is written by hand, delete its entry from SPEC (or the
generator will overwrite the hand-written file).
"""
import os, html, json
ROOT=os.path.join(os.path.dirname(__file__),'..')
SAY='https://saylordotorg.github.io/text_introductory-statistics/'

def S(u): return SAY+u

SPEC=[
 # Week 7 was written by hand on 26 Oct 2026 (a port of SUMAS/mba401/week4a.html) — its SPEC entry is gone.
 # Week 8 likewise, on 1 Nov 2026 (a port of SUMAS/mba401/week4b.html, extended).
 # Week 9 likewise, on 9 Nov 2026 (a port of SUMAS/mba401/week5.html, with Week 8's ribbons).

 dict(n=10,slug='Chi-square tests and F-tests',emoji='🧮',
  title='Does topping preference depend on the <em>neighbourhood</em>?',
  sub='The last chapter of the textbook, and the first that handles categories and more than two groups: the chi-square test for independence on a contingency table, the goodness-of-fit test against a claimed distribution, the F test for two variances, and one-way ANOVA for comparing several means at once.',
  ch='Saylor ch. 11',
  reads=[('Saylor §11.1 — Chi-square tests for independence',S('s15-01-chi-square-tests-for-independe.html')),('Saylor §11.2 — Chi-square goodness-of-fit tests',S('s15-02-chi-square-one-sample-goodness.html')),('Saylor §11.3 — F-tests for equality of two variances',S('s15-03-f-tests-for-equality-of-two-va.html')),('Saylor §11.4 — F-tests in one-way ANOVA',S('s15-04-f-tests-in-one-way-anova.html'))],
  objectives=['Compute expected counts and the chi-square statistic for a contingency table, and test independence.','Run a goodness-of-fit test against a claimed distribution.','Compare two variances with an F test.','Run a one-way ANOVA and read its table.','Choose among the semester\'s tests for a given business question — the "which test?" reflex.'],
  sections=[
   ('The hook','Toppings by neighbourhood','Estimate whether the 3×2 table shows dependence',['Slider: "how confident are you that topping choice depends on neighbourhood?" Lock it.'],'Hook'),
   ('Independence','Observed vs expected','The chi-square test on a contingency table (§11.1)',['Widget: a 3×2 table of orders; click any cell for its expected count (row × column ÷ total); the chi-square statistic builds cell by cell; df = (r−1)(c−1). Exam card c24.'],'χ² independence'),
   ('Goodness of fit','Are orders even across the week?','Observed vs a claimed distribution (§11.2)',['Widget: seven weekday counts against "all days equal"; then against "Friday and Saturday double". Exam card c25.'],'χ² fit'),
   ('Two variances','Is Rive really riskier than Pâquis?','F = s₁²/s₂² (§11.3)',['Widget: the two neighbourhoods from Week 2, at last tested. Exam card c26.'],'F'),
   ('ANOVA','Four branches, one question','Between vs within variance, the F ratio, the table (§11.4)',['Widget: four branches × six days; between-group and within-group sums of squares as stacked bars; F and its p-value. The case is built so F is clearly significant while a naïve pairwise look would over-claim. Exam card c27.','Classify (8 rows): which test? — every procedure of the semester on eight pizzeria questions.'],'ANOVA'),
   ('Checkpoint','Prove it to yourself','Self-check quiz & where this goes next',['Ten questions: expected counts, df, a chi-square decision, goodness of fit, an F for variances, an ANOVA table reading, and three "which test?" items.'],'Quiz'),
   ('Workshop','The pizzeria file · instalment ten','Workbook fields',['w10_table — a contingency table your pizzeria could collect, and the hypothesis it would test.','w10_which — for three questions you actually have about your pizzeria, name the test and why.'],'Exercise')],
  slides=['Applied Statistics · Week 10 — Chi-square and F','Recap → today: categories and many groups','Poll: does topping depend on neighbourhood?','Observed vs expected — the chi-square idea','The test for independence','Goodness of fit: the weekday counts','Two variances: F','ANOVA: between vs within','Reading the ANOVA table','Which test? — the semester in one tree','Your turn — checkpoint live','Takeaways · homework · Week 11'],
  ex=[('Expected counts',15,'row × column ÷ total, cell by cell'),
      ('The chi-square statistic',18,'Σ(O − E)²/E, and df = (r−1)(c−1)'),
      ('Decide',10,'against the critical value — and what it means for the menu'),
      ('Goodness of fit',15,'weekday orders against “all days equal”'),
      ('A second claim',12,'the same counts against “Friday and Saturday double”'),
      ('F for two variances',15,'Pâquis vs Rive, at last tested'),
      ('One-way ANOVA',20,'four branches: between, within, F, and the table'),
      ('Which test?',15,'twelve pizzeria questions, twelve procedures')],
  tools=[('exam-cards.html','Exam cards c24–c27')]),

 # Weeks 11–15 became exam-preparation pages on 9 Dec 2026 (presence box only, written by hand); their SPEC entries are gone.

 dict(n=16,slug='Final exam',emoji='🎓',
  title='The final exam',
  sub='Ninety minutes, closed book, six exercises. Everything below is the syllabus\'s own rules, so that nothing about the format is a surprise on the day. The date and room are on Cyberlearn.',
  ch='Week 16 · exam week',
  reads=[],
  objectives=['Know the format: 90 minutes, six exercises of ten points, graded to the half point, 60% of the course grade.','Bring exactly what is allowed: a simple non-programmable calculator and two hand-written sheets (both sides).','Leave at home what is not: computers, phones, communication devices of any kind.','Hand in the pizzeria file — the individual project — by the deadline on Cyberlearn.'],
  sections=[
   ('The format','What the paper looks like','Six exercises · ten points each · 90 minutes',['One exercise per block of the course: describe · probability and the normal · sampling and estimation · a test · two samples or regression · chi-square or ANOVA. Each is one of the archetypes in the exam cards, with fresh numbers.'],'Format'),
   ('The rules','What you may bring','Calculator and two hand-written sheets',['A simple, non-programmable calculator. A personal summary of two sheets, two-sided (four pages), hand-written — printed or photocopied sheets are not allowed. No computers, smartphones or communication devices.'],'Rules'),
   ('The project','Hand in the pizzeria file','15% · individual · graded to the half point',['The workshop pages from Weeks 1–12, finished and argued, as one document. The deadline and the upload are on Cyberlearn.'],'Project'),
   ('After','Results and the viva that never was','How the grade is built',['Final grade = 20% presence (pro rata) + 20% project + 60% exam. Results on the school\'s schedule.'],'Grade')],
  slides=['Applied Statistics · Week 16 — the final exam','The format: six exercises, 90 minutes','What you may bring','The project deadline','Good luck'],
  tools=[('exam-cards.html','Exam cards')]),
]

def esc(s): return html.escape(s,quote=True)

def page(w):
  n=w['n']; sections=w['sections']
  exl=w.get('ex') or []
  exmins=sum(m for _,m,_ in exl)
  _secs=[dict(id='s%d'%(i+1),num='%d.%d'%(n,i+1),name=s[1],tag=s[2],badge=s[4],part=1) for i,s in enumerate(sections)]
  if exl:
    _secs.insert(len(sections)-2 if len(sections)>2 else len(sections),
      dict(id='ex',num='%d.X'%n,name='Exercises — worked together',
           tag='%d exercises · ~%d min · solutions released in class'%(len(exl),exmins),
           badge='Part 2',part=2))
    for j,x in enumerate(_secs): x['num']='%d.%d'%(n,j+1)
  secs_js=json.dumps(_secs,ensure_ascii=False)
  slides_js=json.dumps([dict(cls=('dk' if i==0 else None),k=('HEG Genève · Applied Statistics' if i==0 else 'Week %d · slide %d'%(n,i+1)),t=t,
                             b=('<p style="font-size:1.15em"><b>Week %d · %s</b></p><p>Jan Erik Meidell · Haute école de gestion de Genève</p><div class="onproj"><b>Outline deck →</b> this week\'s slides are an outline. Each title becomes a full slide, with an "On the pizzeria →" callout and speaker notes, when the week is written.</div>'%(n,w['slug']) if i==0 else '<ul><li>Outline slide — content to write.</li><li>Kicker, body and an <b>On the pizzeria →</b> callout follow the Week 1–2 pattern.</li></ul>'),
                             logo=(True if i==0 else None),n='Outline — speaker notes to write.') for i,t in enumerate(w['slides'])],ensure_ascii=False)
  reads=''.join('<div class="mi" data-read="r%d"><span class="box">✓</span><span><a href="%s"%s>%s%s</a></span></div>'%(i+1,esc(u),(' target="_blank" rel="noopener"' if u.startswith('http') else ''),esc(t),(' ↗' if u.startswith('http') else '')) for i,(t,u) in enumerate(w['reads']))
  objs=''.join('<li>%s</li>'%o for o in w['objectives'])
  tools=''.join('<a href="%s">%s</a>'%(esc(h),esc(t)) for h,t in w['tools'])
  screens=[]
  for i,(kick,name,tag,plan,badge) in enumerate(sections):
    sid='s%d'%(i+1); prev='s%d'%i if i>0 else None; nxt='s%d'%(i+2) if i<len(sections)-1 else None
    plan_html=''.join('<li>%s</li>'%p for p in plan)
    lab='problem' if badge=='Hook' else ('play' if badge in ('Quiz','Exercise','Drill','Hands-on') else 'idea')
    nav='<div class="nav-foot">'+('<button class="btn ghost" data-prev="%s">← Back</button>'%prev if prev else '<button class="btn ghost" data-home>Menu</button>')+('<button class="btn" data-next="%s">Next: %s →</button>'%(nxt,sections[i+1][1].lower()) if nxt else '<a class="btn" href="index.html" style="text-decoration:none;display:inline-block;">Course page →</a>')+'</div>'
    screens.append('''
<!-- ============================ %d.%d ============================ -->
<section class="screen" id="%s" data-num="%d">
  <button class="crumb" data-home>← Week menu</button>
  <div class="sec-head"><div class="kicker">Section %d.%d · %s</div><h2>%s</h2></div>
  <div class="card">
    <span class="label %s">Planned · %s</span>
    <h3>%s</h3>
    <ul class="plan-list">%s</ul>
    <div class="case-note"><b>Status →</b> this section is an outline. When the week is written it becomes an interactive screen on the Week 1–2 pattern: an earned completion, a classify exercise or lab where one is listed, and its own share of the progress bar.</div>
  </div>
  %s
</section>'''%(n,i+1,sid,i+1,n,i+1,kick,name,lab,badge,tag,plan_html,nav))
  ex_rows=''.join('<li><b>Exercise %d · %s</b> &nbsp;<span class="exm">%d min</span><br><span style="color:var(--grey)">%s</span></li>'
                  %(j+1,html.escape(t),mn,html.escape(wht)) for j,(t,mn,wht) in enumerate(exl))
  ex_screen=('''
<!-- ==================== PART 2 · EXERCISES (outline) ==================== -->
<section class="screen" id="ex" data-num="99">
  <button class="crumb" data-home>&larr; Week menu</button>
  <div class="sec-head"><div class="kicker">Part 2 &middot; Exercises</div><h2>%d exercises, worked together</h2></div>
  <div class="card">
    <span class="label play">Planned &middot; ~%d min</span>
    <h3>The second half of the session</h3>
    <p class="lead">When this week is written, each exercise below becomes a <em>form on this page</em> and a <em>slide in the deck</em>, generated from one array so the two can never disagree &mdash; and its solution opens when the instructor reveals it in class. Same engine as Weeks 1&ndash;2 (<code>exercises.js</code>).</p>
    <ul class="plan-list">%s</ul>
    <div class="case-note"><b>Status &rarr;</b> outline only. Nothing here is interactive or counted yet.</div>
  </div>
  <div class="nav-foot"><button class="btn ghost" data-home>Menu</button><a class="btn" href="index.html" style="text-decoration:none;display:inline-block;">Course page &rarr;</a></div>
</section>''' % (len(exl), exmins, ex_rows)) if exl else ''
  return '''<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<base href="/HEG/statistics/">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Week %d · %s · Applied Statistics · HEG</title>
<meta name="description" content="Applied Statistics, Week %d — %s (%s). In preparation: objectives, planned sections and the lecture outline.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#002C46">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>%s</text></svg>">
<link rel="stylesheet" href="/shared/themes/heg.css">
<script src="/shared/theme.js"></script>
<link rel="stylesheet" href="stats.css">
<link rel="stylesheet" href="/shared/strict.css">
</head>
<body data-course="statistics">
<!-- GENERATED by _build/scaffold.py — edit the SPEC there, not this file.
     Delete this week's SPEC entry once the page is written by hand. -->

<div class="topbar">
  <div class="topbar-inner">
    <img class="brand" src="logo_heg-ge.svg" alt="HEG Genève">
    <span class="course">APPLIED STATISTICS · WEEK %d</span>
    <span class="tb-spacer"></span>
    <a class="home" href="index.html">← Course</a>
    <button class="lect-btn" id="lectOpen" title="The slide outline for this week">▶ Lecture</button>
  </div>
  <div class="topbar-bars">
    <div class="tbar"><span class="tbl">This week</span><div class="tk"><div class="tf" id="progFill" style="width:0"></div></div><span class="tp" id="progPct">—</span></div>
    <div class="tbar"><span class="tbl">Course</span><div class="cbar" id="courseBar"></div><span class="tp" id="coursePct">0%%</span></div>
  </div>
</div>
<div class="draft-banner">🔧 <b>Week %d is in preparation.</b> What follows is the plan for the 3-hour session — objectives, the Part 1 sections, the Part 2 exercise outline and the slide outline. Nothing here is counted yet.</div>

<div class="wrap">

<section class="screen active" id="home">
  <div class="hero">
    <div class="eyebrow">Week %d · Applied Statistics · HEG Genève</div>
    <h1>%s</h1>
    <p class="sub">%s</p>
    <div class="liveinfo">
      <span class="li">🏫 In class: <b>3 h</b> · lesson ~1 h, then exercises ~2 h</span>
      <span class="li">📖 <b>%s</b></span>
      <span class="li">▶ The <b>Lecture</b> button shows the slide outline</span>
    </div>
  </div>

  <div class="objectives">
    <h4>By the end of Week %d you will be able to</h4>
    <ul>%s</ul>
  </div>

  <div class="materials">
    <h4>Resources</h4>
    %s
    <div class="note" style="font-size:12.5px;color:var(--grey);margin-top:8px;font-style:italic;">Homework for this week is written with the week itself, on the Week 1–2 pattern: a fresh dataset, hints and worked solutions.</div>
  </div>

  <div class="section-list" id="sectionList"></div>

  %s

  <div class="foot">
    <a class="backlink" href="index.html">← Course page</a>
  </div>
</section>
%s
%s
</div>

<div id="lect" role="dialog" aria-label="Lecture deck">
  <div class="lect-stage" id="lectStage">
    <div class="lect-zone prev" title="Previous (←)"></div>
    <div class="lect-zone next" title="Next (→ or space)"></div>
  </div>
  <div id="lectNotes"></div>
  <div class="lect-foot">
    <img src="logo_heg-ge.svg" alt="HEG Genève">
    <span class="lf-t">Applied Statistics · Week %d · %s · outline · Jan Erik Meidell · HEG Genève</span>
    <button id="lectNotesBtn" title="Toggle speaker notes (N)">Notes</button>
    <button onclick="window.print()" title="Print / save the deck as PDF">PDF</button>
    <button id="lectClose" title="Exit (Esc)">✕ Exit</button>
    <span class="lf-n" id="lectCount">1 / 1</span>
  </div>
</div>
<div id="printDeck"></div>

<script>
/* Scaffold engine: navigation + lecture outline only. Records nothing. */
var SECTIONS=%s;
function renderList(){
  var list=document.getElementById('sectionList');if(!list)return;list.innerHTML='';
  var part=0;
  SECTIONS.forEach(function(s){
    if(s.part!==part){
      part=s.part;
      var h=document.createElement('div');h.className='part-head';
      h.innerHTML=part===1?'<span class="pt">Part 1 · the lesson</span><span class="pd">~1 hour · presented from the deck, followed here</span>'
                          :'<span class="pt">Part 2 · exercises</span><span class="pd">~2 hours · worked together</span>';
      list.appendChild(h);
    }
    var c=document.createElement('div');c.className='section-card'+(s.part===2?' part2':'');
    c.innerHTML='<div class="num">'+s.num+'</div><div class="info"><div class="name">'+s.name+'</div><div class="tag">'+s.tag+'</div><span class="badge">'+s.badge+' · planned</span></div><div class="status">▸</div>';
    c.onclick=function(){show(s.id);};list.appendChild(c);
  });
}
function show(id){
  document.querySelectorAll('.screen').forEach(function(s){s.classList.remove('active');});
  var t=document.getElementById(id);if(t)t.classList.add('active');
  if(id==='home')renderList();
  window.scrollTo({top:0,behavior:'instant'in window?'instant':'auto'});
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-next],[data-prev],[data-home]');if(!b)return;
  if(b.hasAttribute('data-home'))return show('home');
  if(b.hasAttribute('data-prev'))return show(b.getAttribute('data-prev'));
  var n=b.getAttribute('data-next');if(n)show(n);
});
var SLIDES=%s;
(function lecture(){
  var idx=0,open=false,cur=null;
  var lect=document.getElementById('lect'),stage=document.getElementById('lectStage'),count=document.getElementById('lectCount'),notes=document.getElementById('lectNotes');
  function slideHTML(s){return (s.logo?'<img class="lect-logo-big" src="logo_heg-ge.svg" alt="HEG Genève">':'')+'<div class="lect-kicker">'+s.k+'</div><h2>'+s.t+'</h2><div class="lect-body">'+s.b+'</div>';}
  function render(){var s=SLIDES[idx];if(cur)cur.remove();cur=document.createElement('div');cur.className='lect-slide'+(s.cls?' '+s.cls:'');cur.innerHTML=slideHTML(s);stage.appendChild(cur);lect.classList.toggle('dkbg',s.cls==='dk');count.textContent=(idx+1)+' / '+SLIDES.length;notes.innerHTML='<span class="nt">Speaker notes · slide '+(idx+1)+'</span>'+(s.n||'—');}
  function go(d){idx=Math.max(0,Math.min(SLIDES.length-1,idx+d));render();}
  function openLect(){open=true;lect.classList.add('on');render();if(document.documentElement.requestFullscreen){document.documentElement.requestFullscreen().catch(function(){});}}
  function closeLect(){open=false;lect.classList.remove('on');if(document.fullscreenElement&&document.exitFullscreen){document.exitFullscreen().catch(function(){});}}
  document.getElementById('lectOpen').addEventListener('click',openLect);
  document.getElementById('lectClose').addEventListener('click',closeLect);
  document.getElementById('lectNotesBtn').addEventListener('click',function(){notes.classList.toggle('on');});
  stage.querySelector('.lect-zone.next').addEventListener('click',function(){go(1);});
  stage.querySelector('.lect-zone.prev').addEventListener('click',function(){go(-1);});
  document.addEventListener('keydown',function(e){if(!open)return;
    if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();go(1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(-1);}
    else if(e.key==='Escape'){closeLect();}else if(e.key==='n'||e.key==='N'){notes.classList.toggle('on');}
    else if(e.key==='Home'){idx=0;render();}else if(e.key==='End'){idx=SLIDES.length-1;render();}});
  if(location.hash==='#lecture')setTimeout(openLect,150);
  document.getElementById('printDeck').innerHTML=SLIDES.map(function(s,i){return '<div class="p-slide'+(s.cls?' '+s.cls:'')+'">'+slideHTML(s)+'<span class="pnum">Applied Statistics · Week %d · outline · '+(i+1)+'/'+SLIDES.length+'</span></div>';}).join('');
})();
renderList();
</script>
<script src="/shared/config.js"></script>
<script src="courseprogress.js"></script>
<script>CourseProgress.render({bar:document.getElementById('courseBar'),pct:document.getElementById('coursePct'),compact:true});</script>
<script src="/shared/announce.js" defer></script>
<script src="/shared/chat.js" defer></script>
<script src="/track.js" defer></script>
</body>
</html>
'''%(n,w['slug'],n,w['slug'],w['ch'],w['emoji'],n,n,n,w['title'],w['sub'],esc(w['ch']),n,objs,reads,
     ('<div class="card" style="margin-top:22px;"><span class="label play">Tools for this week</span><div class="tool-links">%s</div></div>'%tools if tools else ''),
     ''.join(screens),ex_screen,n,w['slug'],secs_js,slides_js,n)

if __name__=='__main__':
  for w in SPEC:
    p=os.path.join(ROOT,'week%d.html'%w['n'])
    open(p,'w',encoding='utf-8').write(page(w))
    print('wrote week%d.html · %s · %d sections · %d slides'%(w['n'],w['slug'],len(w['sections']),len(w['slides'])))
