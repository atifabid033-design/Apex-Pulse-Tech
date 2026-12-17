(()=>{
if(document.getElementById('intro'))document.body.classList.add('home');
const nav=document.querySelector('.ax');
if(nav){const up=()=>nav.classList.toggle('up',scrollY>10),h=()=>document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px');
addEventListener('scroll',up,{passive:true});addEventListener('resize',h);up();h()}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')));
document.querySelectorAll('header.scene,section,main').forEach(s=>{
const p=s.parentElement,d=getComputedStyle(p).display;
if(!(p===document.body||p.tagName==='MAIN')||d.includes('grid')||d==='flex'&&getComputedStyle(p).flexDirection==='row')return;
if(s.tagName==='MAIN'&&s.querySelector(':scope>section'))return;
const l=document.createElement('div');l.className='ln';s.after(l);io.observe(l)});
})();
