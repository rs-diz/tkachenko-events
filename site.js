const menu=document.querySelector('nav');
const toggle=document.querySelector('.toggle');
function closeMenu(){menu.hidden=false;menu.classList.remove('shown');toggle.setAttribute('aria-expanded','false')}
toggle?.addEventListener('click',()=>toggle.setAttribute('aria-expanded',menu.classList.toggle('shown')));
menu?.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle) closeMenu()});
const tabs=[...document.querySelectorAll('.tabs button')];
tabs.forEach((button,i)=>button.onclick=()=>{
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 document.querySelectorAll('.service').forEach((panel,j)=>panel.hidden=i!==j);
});
const privacy=document.getElementById('privacy');
document.querySelectorAll('form a[href="#privacy"]').forEach(link=>link.addEventListener('click',()=>{privacy.open=true}));
let service='';
document.querySelectorAll('[data-order]').forEach(a=>a.onclick=()=>service=a.dataset.order);
document.querySelectorAll('form').forEach(form=>form.onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(form);
 const body=['Имя: '+data.get('person'),'Телефон: '+data.get('phone'),'Почта: '+data.get('email')].join('\n');
 location.href='mailto:Tkachenko.event@mail.ru?subject='+encodeURIComponent('Заявка с сайта · '+(service||'Консультация'))+'&body='+encodeURIComponent(body);
});
const viewer=document.querySelector('dialog');
const shots=[...document.querySelectorAll('.album img')];
let index=0;
function show(i){
 index=(i+shots.length)%shots.length;
 const pic=viewer.querySelector('img');
 pic.src=shots[index].src;pic.alt=shots[index].alt;
 if(!viewer.open)viewer.showModal()
}
shots.forEach((img,i)=>img.parentNode.onclick=()=>show(i));
viewer.querySelector('.close').onclick=()=>viewer.close();
viewer.querySelector('.prev').onclick=()=>show(index-1);
viewer.querySelector('.next').onclick=()=>show(index+1);
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
