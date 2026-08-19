// =====================================================================
// OLTAO CATALOGUE — APP LOGIC
// You should not need to touch this file to add products or categories —
// edit data.js instead. This file just reads PRODUCTS / CATEGORY_ORDER
// and renders them.
// =====================================================================

const grid = document.getElementById('grid');
const catNav = document.getElementById('catNav');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalBody = document.getElementById('modalBody');

let activeCategory = 'All';
let searchTerm = '';

function buildCatNav(){
  const cats = ['All', ...CATEGORY_ORDER];
  catNav.innerHTML = cats.map(c => {
    const count = c === 'All' ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c).length;
    return `<button class="cat-pill${c===activeCategory?' active':''}" data-cat="${c}">${c} <span style="opacity:.55">(${count})</span></button>`;
  }).join('');

  catNav.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      buildCatNav();
      render();
      document.getElementById('catalogue').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

function matches(p){
  const inCat = activeCategory === 'All' || p.category === activeCategory;
  const term = searchTerm.trim().toLowerCase();
  const inSearch = !term ||
    p.name.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term) ||
    String(p.id).includes(term);
  return inCat && inSearch;
}

function render(){
  const list = PRODUCTS.filter(matches);
  resultsCount.textContent = `${list.length} product${list.length===1?'':'s'}${activeCategory!=='All' ? ' in '+activeCategory : ''}`;

  if(list.length === 0){
    grid.innerHTML = '';
    grid.insertAdjacentHTML('afterend', '');
    grid.innerHTML = `<div class="empty-state">No products match your search.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="card" data-id="${p.id}">
      <div class="card-img">
        <span class="card-id">No. ${String(p.id).padStart(3,'0')}</span>
        <img src="${p.image}" alt="${p.name} ${p.size}" loading="lazy" onerror="this.closest('.card-img').innerHTML+='<div style=\\'color:#6b6b6b;font-size:12px;padding:10px;text-align:center\\'>Image not found<br>${p.image}</div>'">
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-name">${p.name}</div>
        ${p.size ? `<div class="card-size">${p.size}</div>` : ''}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openModal(Number(card.dataset.id)));
  });
}

function openModal(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const specRows = Object.entries(p.specs).map(([k,v]) => `
    <div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>
  `).join('');

  modalBody.innerHTML = `
    <div class="modal-img"><img src="${p.image}" alt="${p.name}"></div>
    <div class="modal-info">
      <div class="modal-cat">${p.category} · No. ${String(p.id).padStart(3,'0')}</div>
      <h2 class="modal-title">${p.name}</h2>
      ${p.size ? `<div class="modal-size">${p.size}</div>` : ''}
      <div class="modal-specs">${specRows}</div>
      <div class="modal-note">Specifications as listed in the OLTAO 2026 catalogue. Contact us for current availability and pricing.</div>
    </div>
  `;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

modalBackdrop.addEventListener('click', e => {
  if(e.target === modalBackdrop) closeModal();
});
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

searchInput.addEventListener('input', e => {
  searchTerm = e.target.value;
  render();
});

buildCatNav();
render();
