let S=SITE;try{const l=localStorage.getItem('siteContent');if(l){const j=JSON.parse(l);if((j.version||0)>=(SITE.version||0))S=j}}catch(e){}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.documentElement.dataset.theme=S.theme;
document.querySelectorAll('[data-k]').forEach(e=>{const v=S.text[e.dataset.k];if(v!=null)e.innerHTML=esc(v).replace(/\*(.+?)\*/g,'<span>$1</span>')});
const $=id=>document.getElementById(id);
if($('photo')&&S.photo){$('photo').src=S.photo;$('photo').hidden=false}
const th=p=>`<div class="thumb">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.title)} thumbnail" loading="lazy">`:esc(p.title)}</div>`;
if($('feat'))$('feat').innerHTML=S.projects.slice(0,3).map(p=>`<a class="card rv" href="portfolio.html">${th(p)}<div class="t">${p.metric?`<span class="metric">${esc(p.metric)}</span>`:''}<h3>${esc(p.title)}</h3><p>${esc(p.desc.split('. ')[0].replace(/\.$/,''))}.</p><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></a>`).join('');
if($('awards'))$('awards').innerHTML=S.awards.map(a=>`<div class="box rv"><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p></div>`).join('');
if($('cl')){const c=S.contact,wa=String(c.whatsapp).replace(/\D/g,''),L=[['Email',c.email,'mailto:'+c.email],['WhatsApp',c.whatsapp,'https://wa.me/'+wa],['LinkedIn',c.linkedin,c.linkedin],['GitHub',c.github,c.github],['Kaggle',c.kaggle,c.kaggle]].filter(x=>x[1]);
$('cl').innerHTML=L.map(x=>`<a href="${esc(x[2])}" target="_blank" rel="noopener">${x[0]} <span>${esc(x[1].replace('https://www.','').replace('https://',''))}</span></a>`).join('')}
