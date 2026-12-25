/* GENERATED from Kalaidos/fl3/seance10-nav.js by _build/from_fl3.py — do not edit */
/* Thème 9 — easier to follow, same content (15 Dec 2026).
   1. A sticky bar of the section's cards (their own labels), the card on screen highlighted, a click scrolls to it.
   2. Each « Pas à pas » widget of 10.1 folded behind one button; opened state remembered on this device.
   3. « Oui » / « Non » in the « Le résultat change ? » column drawn as coloured marks.
   Adds no teaching text and changes none. */
(function(){
  var KEY='flc_t9_twopen',OPEN={};try{OPEN=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(OPEN));}catch(e){}}

  /* 2 · fold the widgets */
  document.querySelectorAll('[id^="tw"]').forEach(function(w){
    if(!/^tw\d+$/.test(w.id)||!w.querySelector('.tw-title'))return;
    var t=w.querySelector('.tw-title').textContent;
    var d=document.createElement('details');d.className='twfold';if(OPEN[w.id])d.open=true;
    var s=document.createElement('summary');
    s.innerHTML='<span class="twf-btn">▶ Pas à pas</span><span class="twf-t">'+t.replace(/</g,'&lt;')+'</span><span class="twf-h">Cliquez pour ouvrir</span>';
    w.parentNode.insertBefore(d,w);d.appendChild(s);d.appendChild(w);
    d.addEventListener('toggle',function(){OPEN[w.id]=d.open?1:0;save();});
  });

  /* 3 · Oui / Non marks */
  document.querySelectorAll('table.fx').forEach(function(tb){
    var head=tb.querySelector('tr'),col=-1;if(!head)return;
    [].forEach.call(head.children,function(th,i){if(/change/i.test(th.textContent))col=i;});
    if(col<0)return;
    [].forEach.call(tb.querySelectorAll('tr'),function(tr,k){if(!k)return;var td=tr.children[col],b=td&&td.querySelector('b');
      if(b&&/^(Oui|Non)$/.test(b.textContent.trim())){b.className='yn '+(b.textContent.trim()==='Oui'?'yes':'no');}});
  });

  /* 1 · the section bar */
  var topH=function(){var t=document.querySelector('.topbar');return t?t.getBoundingClientRect().height:0;};
  document.querySelectorAll('section.screen[id^="s"]').forEach(function(sec){
    var cards=[].filter.call(sec.querySelectorAll(':scope > .card, :scope > details.card'),function(c){return c.querySelector(':scope > .label, :scope > summary .label');});
    if(cards.length<3)return;
    var items=[],ctl=null;
    cards.forEach(function(c){
      var l=c.querySelector('.label').textContent.trim();
      if(/^Contrôle \d/.test(l)){if(ctl)return;ctl=c;items.push({c:c,t:'Les contrôles'});return;}
      items.push({c:c,t:l.replace(/\s*·\s*(KCHF|en milliers de francs \(KCHF\))$/,'')});
    });
    var bar=document.createElement('nav');bar.className='secnav';bar.setAttribute('aria-label','Les parties de cette section');
    bar.innerHTML=items.map(function(it,i){return '<button type="button" data-i="'+i+'">'+it.t.replace(/</g,'&lt;')+'</button>';}).join('');
    var head=sec.querySelector('.sec-head');var after=sec.querySelector(':scope > .ex-note')||head;
    after.parentNode.insertBefore(bar,after.nextSibling);
    bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=items[+b.dataset.i].c;
      window.scrollTo({top:c.getBoundingClientRect().top+window.scrollY-topH()-bar.offsetHeight-12,behavior:'smooth'});});
    function mark(){
      if(!sec.classList.contains('active'))return;
      bar.style.top=topH()+'px';
      var y=topH()+bar.offsetHeight+40,on=0;
      items.forEach(function(it,i){if(it.c.getBoundingClientRect().top<=y)on=i;});
      [].forEach.call(bar.children,function(b,i){b.classList.toggle('on',i===on);});
      var b=bar.children[on];if(b&&bar.scrollWidth>bar.clientWidth){var l=b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2;if(Math.abs(bar.scrollLeft-l)>40)bar.scrollLeft=l;}
    }
    window.addEventListener('scroll',mark,{passive:true});window.addEventListener('resize',mark);
    new MutationObserver(mark).observe(sec,{attributes:true,attributeFilter:['class']});mark();
  });
})();
