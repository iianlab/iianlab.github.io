
fetch('data/students.json').then(r=>r.json()).then(items=>{
  function render(id,list,empty){
    const box=document.getElementById(id);
    if(!list.length)return;
    box.innerHTML='<table class="kv">'+list.map(s=>
      `<tr><th>${s.name||''}</th><td>${[s.year,s.degree,s.direction,s.destination].filter(Boolean).join(' · ')}</td></tr>`).join('')+'</table>';
  }
  render('current-students',items.filter(s=>s.status==='current'));
  render('alumni',items.filter(s=>s.status==='alumni'));
}).catch(()=>{});
