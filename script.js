document.getElementById('year')&&(document.getElementById('year').textContent=new Date().getFullYear());
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
if(menu&&nav)menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const counters=document.querySelectorAll('[data-n]');
if(counters.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;let x=0,t=+e.target.dataset.n,s=Math.max(1,Math.ceil(t/35));let id=setInterval(()=>{x=Math.min(t,x+s);e.target.textContent=x.toLocaleString('ar-IQ');if(x>=t)clearInterval(id)},25);io.unobserve(e.target)}),{threshold:.5});counters.forEach(x=>io.observe(x));}
const form=document.getElementById('volunteerForm');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));const arr=JSON.parse(localStorage.getItem('qalb_volunteers')||'[]');d.date=new Date().toLocaleString('ar-IQ');arr.push(d);localStorage.setItem('qalb_volunteers',JSON.stringify(arr));document.getElementById('volMsg').textContent='تم استلام طلبك بنجاح ❤️';document.getElementById('volMsg').className='success';form.reset();});
const list=document.getElementById('adminList');
if(list){const arr=JSON.parse(localStorage.getItem('qalb_volunteers')||'[]');list.innerHTML=arr.length?arr.map((x,i)=>`<div class="admin-row"><b>${i+1}. ${x.name}</b><span>${x.phone} — ${x.department||''} — ${x.city||''}</span><small>${x.date||''}</small></div>`).join(''):'<div class="empty">لا توجد طلبات تطوع محفوظة.</div>';document.getElementById('clearData')?.addEventListener('click',()=>{localStorage.removeItem('qalb_volunteers');location.reload()});}
