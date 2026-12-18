const dimensions={"replies": [2370, 1765], "filtering": [1800, 1350], "vision": [712, 298], "history": [4200, 1800], "vocabulary": [3798, 2603], "water": [1302, 868], "verbs": [1800, 750], "risk": [2048, 1363]};
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const modal=$('dialog'),gallery=$('#gallery'),article=$('article');
const names={dh100:'Theory and Method in the Digital Humanities',dh160:'Critical Digital Humanities'};
let current='',group='all',visible=[];
const bar=(label,v,w,ref=false)=>'<div class="row '+(ref?'us':'')+'"><span>'+label+'</span><i style="width:'+w+'%"></i><b>'+v+'</b></div>';
function interactive(id){
 const controls=$('.controls'), plot=$('.plot');
 if(id==='weddings'){
  const update=percent=>{
   all('.controls button').forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(percent)));
   const data=weddings.map(([name,cost,income])=>[name,percent?cost*100/income:cost]).sort((a,b)=>b[1]-a[1]);
   plot.innerHTML=data.map(([n,v])=>bar(n,percent?v.toFixed(1)+'%':'$'+v.toLocaleString('en-US'),v*100/data[0][1],n==='United States')).join('');
   plot.scrollTop=0;
   plot.setAttribute('aria-label',percent?'Average wedding cost as a share of median household income':'Average wedding cost in dollars');
  };
  controls.innerHTML='<button>Average cost</button><button>Share of income</button>';
  all('.controls button').forEach((b,i)=>b.onclick=()=>update(!!i));update(false);
 }else{
  const categories={'Housing':[35,38,36,33,31,28,26,24],'Pensions and insurance':[4,6,8,10,12,15,18,22],Food:[18,16,15,14,13,12,11,10],Transportation:[14,15,16,17,17,18,17,16],Healthcare:[12,10,9,8,8,7,7,6],Education:[3,2,2,2,2,3,3,4],Entertainment:[4,4,5,5,5,5,5,5],Other:[10,9,9,11,12,12,13,13]};
  const labels=['Under $15k','$15–29k','$30–39k','$40–49k','$50–69k','$70–99k','$100–149k','$150k+'];
  controls.innerHTML='<label for="category">Spending on</label><select id="category">'+Object.keys(categories).map(n=>'<option>'+n+'</option>').join('')+'</select>';
  const update=()=>{plot.innerHTML=categories[$('select').value].map((v,i)=>bar(labels[i],v+'%',v*2.5)).join('');plot.setAttribute('aria-label','Share of expenditure by income group for '+$('select').value)};
  $('select').onchange=update;update();
 }
}
function show(p){
 const adapted=['weddings','budgets'].includes(p.id);
 $('#label').textContent='DH '+p.course+'   /   '+p.method;
 const next=visible[(visible.indexOf(p)+1)%visible.length];
 article.innerHTML='<h2 id="title">'+p.title+'</h2><p>'+p.finding+'</p><figure>'+
 (adapted?'<div class="controls"></div><div class="plot" role="region" tabindex="0"></div>':'<a href="'+p.id+'.png" rel="noopener" target="_blank" aria-label="Open full-size figure in a new tab"><img width="'+dimensions[p.id]?.[0]+'" height="'+dimensions[p.id]?.[1]+'" src="'+p.id+'.png" alt="'+p.alt+'"></a>')+
 '<figcaption><strong>'+(adapted?'Interactive adaptation of the student chart':'Original student visualization')+'</strong>'+p.alt+(p.id==='weddings'?' The orange bar marks the U.S. estimate.':'')+'</figcaption></figure><h3>Methods and limitations</h3><p>'+p.reading+'</p><div class="end"><button>Back to collection</button><a href="#'+group+'/'+next.id+'">Next project</a></div>';
 $('.end button').onclick=closePanel;
 if(adapted)interactive(p.id);
}
function closePanel(){location.hash=group}
$('#close').onclick=closePanel;
modal.oncancel=e=>{e.preventDefault();closePanel()};
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}};
$('#about').onclick=()=>location.hash=group+'/about';
all('.layout button').forEach((button,i)=>button.onclick=()=>{
 gallery.classList.toggle('list',!!i);
 all('.layout button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
});
function render(){
 const [filter,id]=location.hash.slice(1).split('/');
 group=Object.hasOwn(names,filter)?filter:'all';
 if(current!==group){
  current=group;
  visible=projects.filter(p=>group==='all'||'dh'+p.course===group);
  all('nav a').forEach(a=>{if(a.hash==='#'+group)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#course').textContent=names[group]||'';
  gallery.innerHTML=visible.map(p=>'<a class="card" href="#'+group+'/'+p.id+'"><span class="cover">'+cover(projects.indexOf(p))+'</span><div><div class="meta">DH '+p.course+'<span>'+p.method+'</span></div><h2>'+p.title+'</h2><p>'+p.deck+'</p></div></a>').join('');
 }
 const match=visible.find(p=>p.id===id);
 if(id==='about'){
  $('#label').textContent='UC Berkeley  /  Summer 2026';
  article.innerHTML='<h2 id="title">About the collection</h2><p>This collection includes five final projects from each of two courses in UC Berkeley’s Digital Humanities Summer Minor and Certificate Program in 2026.</p><h3>DH 100 · Theory and Method in the Digital Humanities</h3><p>Students used public datasets and image audits to study household spending, wedding costs, drinking water contamination, recidivism predictions and image accessibility.</p><h3>DH 160 · Critical Digital Humanities</h3><p>Students combined computational text analysis with close reading to study Reddit posts and comments. Their methods included phrase counts, term weighting and comparisons by thread position and post score.</p><h3>Project sources</h3><p>The summaries report the students’ findings. Eight charts come directly from student projects. The interactive charts on wedding costs and household spending use the values reported by the student groups. Editors supplied the titles and summaries and omitted student names, profiles and links to the submissions.</p>';
 }else if(match)show(match);
 else{modal.close();document.title='Student projects · Digital Humanities · Summer 2026';return}
 if(!modal.open)modal.showModal();
 $('#close').focus({preventScroll:true});modal.scrollTop=0;document.title=$('#title').textContent+' · Digital Humanities';
}
window.addEventListener('hashchange',render);render();
