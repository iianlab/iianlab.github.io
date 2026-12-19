
fetch('data/projects.json').then(r=>r.json()).then(items=>{
  const box=document.getElementById('projects');
  if(!items.length)return;
  box.innerHTML='<table class="kv">'+items.map(p=>
    `<tr><th>${p.period||''}</th><td><strong>${p.name||''}</strong>${p.funding?`，${p.funding}`:''}${p.status?`（${p.status}）`:''}</td></tr>`).join('')+'</table>';
}).catch(()=>{});
