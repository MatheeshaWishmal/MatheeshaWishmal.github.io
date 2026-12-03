const menu=document.querySelector('.menu');
const nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.textContent=open?'Close':'Menu';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu?.setAttribute('aria-expanded','false');nav.classList.remove('open');if(menu)menu.textContent='Menu';}));
const cards=[...document.querySelectorAll('[data-project]')];
const filters=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('#project-search');
let category='All';
function filterProjects(){const query=(search?.value||'').trim().toLowerCase();let count=0;cards.forEach(card=>{const show=(category==='All'||card.dataset.category===category)&&card.dataset.search.includes(query);card.hidden=!show;if(show)count++;});const result=document.querySelector('#result-count');if(result)result.textContent=`${count} ${count===1?'project':'projects'}${category==='All'?'':` in ${category}`}${query?` matching “${search.value.trim()}”`:''}`;const empty=document.querySelector('#no-results');if(empty)empty.hidden=count>0;}
filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterProjects();}));
search?.addEventListener('input',filterProjects);
document.querySelectorAll('[data-enhance]').forEach(el=>el.hidden=false);
if(cards.length)filterProjects();
