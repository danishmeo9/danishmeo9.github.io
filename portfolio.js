const grid=document.getElementById('grid'),dlg=document.getElementById('dlg');
const tg=p=>p.tags.map(t=>`<span>${esc(t)}</span>`).join('');
const mt=p=>p.metric?`<span class="metric">${esc(p.metric)}</span>`:'';
grid.innerHTML=S.projects.map((p,i)=>`<a class="card rv" data-cat="${esc(p.cat)}" data-i="${i}" tabindex="0" role="button">${th(p)}<div class="t">${mt(p)}<h3>${esc(p.title)}</h3><p>${esc(p.desc.split('. ')[0].replace(/\.$/,''))}.</p><div class="tags">${tg(p)}</div></div></a>`).join('');
const sec=(l,v)=>v?`<h4>${l}</h4><p>${esc(v)}</p>`:'';
const open=c=>{const p=S.projects[c.dataset.i];dlg.innerHTML=`<button class="x" onclick="dlg.close()">Close</button>${th(p)}<div class="t">${mt(p)}<h3>${esc(p.title)}</h3><p class="sum">${esc(p.desc)}</p>${sec('Problem',p.problem)}${sec('Data',p.data)}${sec('Approach',p.approach)}${sec('Results',p.results)}${sec('Business takeaway',p.takeaway)}${p.note?`<p class="note">${esc(p.note)}</p>`:''}<div class="tags">${tg(p)}</div>${p.link?`<a class="btn p" href="${esc(p.link)}" target="_blank" rel="noopener">View project</a>`:''}</div>`;dlg.showModal()};
grid.querySelectorAll('.card').forEach(c=>{c.onclick=()=>open(c);c.onkeydown=e=>{if(e.key==='Enter')open(c)}});
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');grid.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))});
