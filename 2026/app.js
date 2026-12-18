const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const modal=$('dialog'),gallery=$('#gallery'),article=$('article');
const names={dh100:'Theory and Method in the Digital Humanities',dh160:'Critical Digital Humanities'};
let current='',group='all',visible=[];
function closePanel(){location.hash=group}
$('#close').onclick=closePanel;
modal.oncancel=e=>{e.preventDefault();closePanel()};
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}};
$('#about').onclick=()=>location.hash=group+'/about';
all('.layout button').forEach((button,i)=>button.onclick=()=>{
 gallery.classList.toggle('list',!!i);
 all('.layout button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
});
function projectURL(p){return p.id+'/'+(group==='all'?'':'?course='+group)}
function render(){
 const [filter,id]=location.hash.slice(1).split('/');
 group=Object.hasOwn(names,filter)?filter:'all';
 if(current!==group){
  current=group;
  visible=projects.filter(p=>group==='all'||'dh'+p.course===group);
  all('nav a').forEach(a=>{if(a.hash==='#'+group)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#course').textContent=names[group]||'';
  gallery.innerHTML=visible.map(p=>'<a class="card" href="'+projectURL(p)+'"><span class="cover">'+cover(projects.indexOf(p))+'</span><div><div class="meta">DH '+p.course+'<span>'+p.method+'</span></div><h2>'+p.title+'</h2><p>'+p.deck+'</p><span class="read">Read project →</span></div></a>').join('');
 }
 const match=visible.find(p=>p.id===id);
 if(id==='about'){
  $('#label').textContent='UC Berkeley  /  Summer 2026';
  article.innerHTML='<h2 id="title">About the collection</h2><p>This collection includes five final projects from each of two courses in UC Berkeley’s Digital Humanities Summer Minor and Certificate Program in 2026.</p><h3>DH 100 · Theory and Method in the Digital Humanities</h3><p>Students used public datasets and image audits to study household spending, wedding costs, drinking water contamination, recidivism predictions and image accessibility.</p><h3>DH 160 · Critical Digital Humanities</h3><p>Students combined computational text analysis with close reading to study Reddit posts and comments. Their methods included phrase counts, term weighting and comparisons by thread position and post score.</p><h3>Project sources</h3><p>The project pages reproduce selected sections of student reports, websites and computational notebooks. Editors supplied titles and captions, edited section headings and removed identifying information. The DH 160 pages include excerpts of Python code. Charts of wedding costs and household finances have been adapted from the original data and calculations. Other figures come directly from the submissions. Links to original submissions, author profiles and individual Reddit posts are omitted.</p>';
 }else if(match){location.replace(projectURL(match));return}
 else{modal.close();document.title='Student projects · Digital Humanities · Summer 2026';return}
 if(!modal.open)modal.showModal();
 $('#close').focus({preventScroll:true});modal.scrollTop=0;document.title=$('#title').textContent+' · Digital Humanities';
}
window.addEventListener('hashchange',render);render();
