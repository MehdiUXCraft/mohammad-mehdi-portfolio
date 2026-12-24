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
const icon='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>';
const link=(url,label,cls,title)=>url?`<a class="btn ${cls}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${title} (opens in a new tab)">${label} ${icon}</a>`:'';
const card=p=>`<article><figure><img loading="lazy" src="${p.cover}" alt="${p.title} cover"></figure><div><small>${p.category}</small><h3>${p.title}</h3><p>${p.description}</p><div class="acts">${link(p.prototypeUrl,'View Prototype','',p.title)}${link(p.caseStudyUrl,'View Case Study','alt',p.title)}</div></div></article>`;
function gallery(id,items){
 const root=$(id);if(!root)return;
 const bar=root.querySelector('.filters'),grid=root.querySelector('.grid');
 function show(cat){
  if(!grid.hasAttribute('data-featured'))bar.innerHTML=['All',...new Set(items.map(p=>p.category))].map(c=>`<button data-c="${c}" aria-pressed="${c===cat}">${c} (${c==='All'?items.length:items.filter(p=>p.category===c).length})</button>`).join('');
  const feat=grid.hasAttribute('data-featured');const list=items.filter(p=>!feat||p.featured).filter(p=>cat==='All'||p.category===cat);
  grid.innerHTML=list.map(p=>'prototypeUrl' in p?card(p):`<a href="${p.url}" target="_blank" rel="noopener"><figure><img loading="lazy" src="${p.cover}" alt="${p.title} cover"></figure><div><small>${p.category}</small><h3>${p.title}</h3><p>${p.description}</p><span>View Project →</span></div></a>`).join('');
 }
 bar.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.c)};show('All');
}
gallery('#uiux',window.uiuxProjects);gallery('#graphic',window.graphicProjects);
const spy=new IntersectionObserver(es=>es.forEach(e=>{const a=nav.querySelector(`a[href$="#${e.target.id}"]`);if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=$('header');
addEventListener('scroll',()=>{header.classList.toggle('scrolled',scrollY>8);$('#up').classList.toggle('show',scrollY>600);$('#progress').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`},{passive:true});
if(!still){
 document.documentElement.classList.add('js');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
  const t=e.target.querySelector('dt');if(t){const end=parseInt(t.textContent),t0=performance.now();const step=n=>{const k=Math.max(0,Math.min(1,(n-t0)/900));t.textContent=Math.round(end*k)+'+';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}));
 document.querySelectorAll('h2,dl div,.cards article,.row').forEach(el=>{el.classList.add('reveal');io.observe(el)});
}
const form=$('form');
if(form)form.onsubmit=async e=>{
 e.preventDefault();const d=new FormData(form),status=$('#status'),btn=form.querySelector('button');
 const body=`${d.get('message')}\n\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nProject type: ${d.get('type')}\nBudget: ${d.get('budget')||'Not given'}`;
 const mail=`mailto:${P.email}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
 if(!P.formEndpoint){status.textContent='Your email app should open. Press send there to deliver the message. If nothing opens, email '+P.email;location.href=mail;return}
 btn.disabled=true;status.textContent='Sending…';
 try{const r=await fetch(P.formEndpoint,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;form.reset();status.textContent='Thank you. Your message was sent.'}
 catch{status.textContent='Sending failed. Please email '+P.email}
 btn.disabled=false;
};

const tl=$('#toollist');if(tl)tl.innerHTML=Object.entries(window.tools).map(([g,l])=>`<h3>${g}</h3><ul class="tools">${l.map(([n,i])=>`<li>${i||'<b>'+n[0]+'</b>'}<span>${n}</span></li>`).join('')}</ul>`).join('');
const glyph={email:'✉',linkedin:'in',behance:'Bē'};
document.querySelectorAll('footer [data-link],#social a').forEach(a=>{const k=a.dataset.link;a.setAttribute('aria-label',k);a.title=k;a.textContent=glyph[k];a.classList.add('soc')});
const dlg=document.createElement('dialog');document.body.append(dlg);
const all=[...window.uiuxProjects,...window.graphicProjects];
document.addEventListener('click',e=>{
 if(e.target===dlg||e.target.closest('.close'))return dlg.close();
 const c=e.target.closest('.grid>*');if(!c||e.target.closest('.acts a'))return;
 e.preventDefault();const p=all.find(x=>x.title===c.querySelector('h3').textContent);
 dlg.innerHTML=`<button class="close" aria-label="Close">✕</button>${[p.cover,...(p.images||[])].map(i=>`<img src="${i}" alt="${p.title}">`).join('')}<h3>${p.title}</h3><p>${p.category}. ${p.description}</p><div class="acts">${'prototypeUrl' in p?link(p.prototypeUrl,'View Prototype','',p.title)+link(p.caseStudyUrl,'View Case Study','alt',p.title):link(p.url,'Open Project','',p.title)}</div>`;
 dlg.showModal();
});
document.querySelectorAll('.grid article figure').forEach(f=>f.tabIndex=0);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.grid figure'))e.target.click()});
