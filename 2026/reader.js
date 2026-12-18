(()=>{
 const id=document.body.dataset.project;
 const course=new URLSearchParams(location.search).get('course');
 const current=projects.find(p=>p.id===id);
 if(current && course==='dh'+current.course){
  const group=projects.filter(p=>p.course===current.course);
  for(const link of document.querySelectorAll('.back')){
   link.href='../#'+course;
   link.textContent='DH '+current.course+' projects';
  }
  const next=group[(group.indexOf(current)+1)%group.length];
  document.querySelector('#next').href='../'+next.id+'/?course='+course;
 }
 const links=Array.from(document.querySelectorAll('.contents a'));
 const sections=links.map(link=>document.querySelector(link.hash));
 let selected;
 function highlight(){
  const active=sections.reduce((n,section,i)=>section.getBoundingClientRect().top<=90?i:n,0);
  if(active===selected)return;
  if(selected!==undefined)links[selected].removeAttribute('aria-current');
  selected=active;
  links[active].setAttribute('aria-current','location');
 }
 highlight();
 window.addEventListener('scroll',highlight,{passive:true});
 window.addEventListener('resize',highlight);
 document.querySelector('.print').onclick=()=>window.print();
 let closed=[];
 window.addEventListener('beforeprint',()=>{
  closed=Array.from(document.querySelectorAll('details:not([open])'));
  closed.forEach(item=>item.open=true);
 });
 window.addEventListener('afterprint',()=>closed.forEach(item=>item.open=false));
})();
