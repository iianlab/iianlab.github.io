
fetch('data/publications.json').then(r=>r.json()).then(items=>{
  const box=document.getElementById('publications');
  const typeSel=document.getElementById('pub-type');
  const search=document.getElementById('pub-search');
  function render(){
    const t=typeSel.value, q=search.value.trim().toLowerCase();
    const list=items.filter(p=>(!t||p.type===t)&&(!q||JSON.stringify(p).toLowerCase().includes(q)));
    if(!list.length){box.innerHTML='<div class="empty">暂无符合条件的成果，学术成果整理中。</div>';return;}
    box.innerHTML=list.map(p=>`
      <article class="pub">
        ${p.image?`<img src="${p.image}" alt="">`:''}
        <div class="pub-body">
          <p>${p.authors||''} ${p.doi?`<a href="https://doi.org/${p.doi}"><strong>“${p.title}”</strong></a>`:`<strong>“${p.title}”</strong>`}
          ${p.venue?`, <em>${p.venue}</em>`:''}${p.year?`, ${p.year}`:''}.</p>
          <p>${(p.tags||[]).map(tag=>`<span class="badge">${tag}</span>`).join('')}</p>
        </div>
      </article>`).join('');
  }
  typeSel.addEventListener('change',render);
  search.addEventListener('input',render);
  render();
}).catch(()=>{});
