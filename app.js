const $=s=>document.querySelector(s),P=window.profile;
const menu=$('#menu'),nav=$('nav');menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
$('#year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-link]').forEach(a=>{const k=a.dataset.link;a.href=k==='email'?'mailto:'+P.email:P[k];if(k!=='email'){a.target='_blank';a.rel='noopener'}});
const rows=(id,list,f)=>{const el=$(id);if(el)el.innerHTML=list.map(f).join('')};
rows('#stats',P.stats,([n,l])=>`<div><dt>${n}</dt><dd>${l}</dd></div>`);
rows('#jobs',P.experience,([c,r,d,t])=>`<div class="row"><p><b>${c}</b><br>${d}</p><p><b>${r}</b><br>${t}</p></div>`);
rows('#edu',P.education,([a,b])=>`<div class="row"><p><b>${a}</b></p><p>${b}</p></div>`);
rows('#skilllist',Object.entries(P.skills),([a,b])=>`<div class="row"><p><b>${a}</b></p><p>${b}</p></div>`);
rows('#collage',window.uiuxProjects.filter(p=>/Mexil|Handyman/.test(p.title)),p=>`<img src="${p.cover}" alt="${p.title}">`);
function gallery(id,items){
 const root=$(id);if(!root)return;
 const bar=root.querySelector('.filters'),grid=root.querySelector('.grid');
 function show(cat){
  bar.innerHTML=['All',...new Set(items.map(p=>p.category))].map(c=>`<button data-c="${c}" aria-pressed="${c===cat}">${c} (${c==='All'?items.length:items.filter(p=>p.category===c).length})</button>`).join('');
  grid.innerHTML=items.filter(p=>cat==='All'||p.category===cat).map(p=>`<a href="${p.url}" target="_blank" rel="noopener"><img loading="lazy" src="${p.cover}" alt="${p.title} cover"><h3>${p.title}</h3><p>${p.category}. ${p.description}</p><span>${p.url.includes('figma')?'View prototype':'View on Behance'}</span></a>`).join('');
 }
 bar.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.c)};show('All');
}
gallery('#uiux',window.uiuxProjects);gallery('#graphic',window.graphicProjects);
const spy=new IntersectionObserver(es=>es.forEach(e=>{const a=nav.querySelector(`a[href$="#${e.target.id}"]`);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
const form=$('form');if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),enc=encodeURIComponent;location.href=`mailto:${P.email}?subject=${enc(d.get('subject'))}&body=${enc(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'))}`};
