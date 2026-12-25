// GearRank - Logique principale (recherche, filtres, comparaison)

let compareList = JSON.parse(localStorage.getItem('gearrank_compare') || '[]');

document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initFilters();
  initCompareButtons();
  updateCompareBar();
  renderProductsIfNeeded();
});

function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;

  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    filterAndRender(q);
  });
}

function initFilters() {
  document.querySelectorAll('[data-filter]').forEach(el => {
    el.addEventListener('click', () => {
      const group = el.dataset.filterGroup;
      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach(c => c.classList.remove('active'));
      el.classList.add('active');
      filterAndRender();
    });
  });

  const brandSelect = document.getElementById('filter-brand');
  if (brandSelect) {
    brandSelect.addEventListener('change', () => filterAndRender());
  }
}

function getActiveFilters() {
  const tier = document.querySelector('[data-filter-group="tier"].active')?.dataset.filter || 'all';
  const brand = document.getElementById('filter-brand')?.value || 'all';
  const search = document.getElementById('search-input')?.value.toLowerCase().trim() || '';
  return { tier, brand, search };
}

function filterAndRender(searchOverride) {
  const grid = document.getElementById('product-grid');
  if (!grid || typeof products === 'undefined') return;

  const category = grid.dataset.category || null;
  const { tier, brand, search } = getActiveFilters();
  const q = searchOverride !== undefined ? searchOverride : search;

  let list = products;
  if (category) list = list.filter(p => p.category === category);

  if (tier && tier !== 'all') list = list.filter(p => p.tier === tier);
  if (brand && brand !== 'all') list = list.filter(p => p.brand === brand);
  if (q) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.short.toLowerCase().includes(q) ||
      (p.tags && p.tags.some(t => t.includes(q)))
    );
  }

  renderProductCards(list, grid);
}

function renderProductsIfNeeded() {
  const grid = document.getElementById('product-grid');
  if (grid && typeof products !== 'undefined') {
    filterAndRender();
  }
}

function renderProductCards(list, container) {
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;padding:40px 0;text-align:center;">Aucun produit trouvé.</p>`;
    return;
  }

  container.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="brand">${p.brand}</div>
      <h3>${p.name}</h3>
      <p class="desc">${p.short}</p>
      <div class="tags">
        <span class="tag tier-${p.tier}">${tierLabel(p.tier)}</span>
        ${(p.tags || []).slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="card-actions">
        <a href="#" class="btn btn-sm" onclick="return handleAffiliate(event)" data-product="${p.name}">Voir le prix</a>
        <button class="btn btn-outline btn-sm" onclick="toggleCompare('${p.id}')">
          ${compareList.includes(p.id) ? 'Retirer' : 'Comparer'}
        </button>
      </div>
    </article>
  `).join('');
}

function tierLabel(tier) {
  const map = { premium: 'Premium', milieu: 'Milieu de gamme', accessible: 'Accessible' };
  return map[tier] || tier;
}

function handleAffiliate(e) {
  e.preventDefault();
  alert('Emplacement pour ton futur lien d\'affiliation.\n\nRemplace ce comportement par ton lien une fois ton compte affilié créé.');
  return false;
}

function toggleCompare(id) {
  const idx = compareList.indexOf(id);
  if (idx > -1) {
    compareList.splice(idx, 1);
  } else {
    if (compareList.length >= 3) {
      alert('Tu peux comparer maximum 3 produits à la fois.');
      return;
    }
    compareList.push(id);
  }
  localStorage.setItem('gearrank_compare', JSON.stringify(compareList));
  updateCompareBar();
  filterAndRender(); // refresh buttons
}

function updateCompareBar() {
  const bar = document.getElementById('compare-bar');
  if (!bar) return;

  if (compareList.length === 0) {
    bar.classList.remove('visible');
    return;
  }

  bar.classList.add('visible');
  const items = document.getElementById('compare-items');
  if (items) {
    items.innerHTML = compareList.map(id => {
      const p = getProductById(id);
      return p ? `<div class="compare-item">${p.name} <button onclick="toggleCompare('${id}')" aria-label="Retirer">×</button></div>` : '';
    }).join('');
  }
}

function goToCompare() {
  window.location.href = 'compare.html';
}

function clearCompare() {
  compareList = [];
  localStorage.setItem('gearrank_compare', '[]');
  updateCompareBar();
  filterAndRender();
}

// Pour la page compare.html
function renderComparePage() {
  const container = document.getElementById('compare-container');
  if (!container || typeof products === 'undefined') return;

  if (compareList.length === 0) {
    container.innerHTML = `
      <p style="color:var(--text-muted);margin:40px 0;">Aucun produit sélectionné.</p>
      <a href="index.html" class="btn">Retour à l'accueil</a>
    `;
    return;
  }

  const selected = compareList.map(id => getProductById(id)).filter(Boolean);

  let html = `
    <div style="overflow-x:auto;">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Caractéristique</th>
            ${selected.map(p => `<th>${p.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Marque</td>
            ${selected.map(p => `<td>${p.brand}</td>`).join('')}
          </tr>
          <tr>
            <td>Catégorie</td>
            ${selected.map(p => `<td>${p.category}</td>`).join('')}
          </tr>
          <tr>
            <td>Positionnement</td>
            ${selected.map(p => `<td>${tierLabel(p.tier)}</td>`).join('')}
          </tr>
          <tr>
            <td>Description</td>
            ${selected.map(p => `<td>${p.short}</td>`).join('')}
          </tr>
          <tr>
            <td>Tags</td>
            ${selected.map(p => `<td>${(p.tags || []).join(', ')}</td>`).join('')}
          </tr>
          <tr>
            <td>Prix</td>
            ${selected.map(p => `<td><a href="#" class="btn btn-sm" onclick="return handleAffiliate(event)">Voir le prix</a></td>`).join('')}
          </tr>
        </tbody>
      </table>
    </div>
    <p style="margin-top:24px;">
      <button class="btn btn-outline" onclick="clearCompare(); window.location.href='index.html';">Vider la comparaison</button>
    </p>
  `;
  container.innerHTML = html;
}