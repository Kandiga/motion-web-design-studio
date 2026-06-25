(function(){var idx=window.__WIKI__||[];var q=document.getElementById('q'),r=document.getElementById('results');
if(!q)return;
function score(p,terms){var s=0,t=(p.title||'').toLowerCase(),tg=(p.tags||[]).join(' ').toLowerCase();
terms.forEach(function(w){if(!w)return;if(t.indexOf(w)>=0)s+=8;if(tg.indexOf(w)>=0)s+=4;var m=p.text.split(w).length-1;s+=Math.min(m,5);});return s;}
function clear(el){while(el.firstChild)el.removeChild(el.firstChild);}
function row(href,title,sub){var a=document.createElement('a');if(href)a.setAttribute('href',href);
var sp=document.createElement('span');sp.className='hit';sp.textContent=title;a.appendChild(sp);
if(sub!=null){var sm=document.createElement('small');sm.textContent=sub;a.appendChild(sm);}return a;}
function run(){var v=q.value.trim().toLowerCase();clear(r);if(!v){r.hidden=true;return;}var terms=v.split(/\s+/);
var hits=idx.map(function(p){return{p:p,s:score(p,terms)};}).filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s;}).slice(0,8);
r.hidden=false;
if(!hits.length){r.appendChild(row(null,'No matches',null));return;}
hits.forEach(function(h){r.appendChild(row(h.p.slug+'.html',h.p.title,h.p.section+' · '+h.p.excerpt.slice(0,90)+'…'));});}
q.addEventListener('input',run);})();