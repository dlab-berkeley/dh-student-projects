const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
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
interactive(document.body.dataset.project);
if(document.body.dataset.project==='budgets'){
 const labels=['Under $15k','$15–29k','$30–39k','$40–49k','$50–69k','$70–99k','$100–149k','$150–199k','$200k+','$200k+ (15%)'];
 const deposits=[419,905,1994,2843,4514,7214,12006,18575,32642,32642];
 const years=$('#years');
 function project(){
  const elapsed=Number(years.value);
  $('#year').textContent=2024+elapsed;
  years.setAttribute('aria-valuetext',String(2024+elapsed));
  const amounts=deposits.map((deposit,i)=>{
   let balance=deposit;
   const rate=i===9?0.15:0.07;
   for(let y=0;y<elapsed;y++)balance=balance*(1+rate)+deposit;
   return Math.round(balance);
  });
  $('#balance').innerHTML=amounts.map((v,i)=>bar(labels[i],'$'+v.toLocaleString('en-US'),v*100/Math.max(...amounts),i===9)).join('');
 }
 years.oninput=project;
 project();
}
