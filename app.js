/* GearRank — catalogue et interactions */
const PRODUCTS = [{"id": 1, "name": "Logitech G502 HERO", "cat": "Souris", "brand": "Logitech", "tag": "Polyvalente", "desc": "Souris filaire avec capteur HERO et boutons programmables.", "url": "https://www.logitechg.fr/fr-fr/shop/p/g502-hero-gaming-mouse.910-005471"}, {"id": 2, "name": "Logitech PRO X SUPERLIGHT 2", "cat": "Souris", "brand": "Logitech", "tag": "Compétition", "desc": "Souris sans fil légère conçue pour le jeu compétitif.", "url": "https://www.logitechg.com/fr-fr/shop/p/pro-x2-superlight-wireless-mouse.910-005943"}, {"id": 3, "name": "Razer Viper V3 Pro", "cat": "Souris", "brand": "Razer", "tag": "Esport", "desc": "Souris sans fil orientée performance et précision.", "url": "https://www.razer.com/fr-fr/gaming-mice/razer-viper-v3-pro"}, {"id": 4, "name": "Razer DeathAdder V3", "cat": "Souris", "brand": "Razer", "tag": "Ergonomie", "desc": "Souris ergonomique pour une prise en main classique.", "url": "https://www.razer.com/fr-fr/gaming-mice/razer-deathadder-v3"}, {"id": 5, "name": "SteelSeries Aerox 3", "cat": "Souris", "brand": "SteelSeries", "tag": "Légèreté", "desc": "Souris légère avec coque ajourée.", "url": "https://steelseries.com/gaming-mice/aerox-3"}, {"id": 6, "name": "Razer Huntsman V3 Pro TKL", "cat": "Clavier", "brand": "Razer", "tag": "Premium", "desc": "Clavier compact avec switches analogiques réglables.", "url": "https://www.razer.com/fr-fr/gaming-keyboards/razer-huntsman-v3-pro-tenkeyless"}, {"id": 7, "name": "SteelSeries Apex Pro TKL Gen 3", "cat": "Clavier", "brand": "SteelSeries", "tag": "Réglable", "desc": "Clavier compact avec activation des touches réglable.", "url": "https://steelseries.com/gaming-keyboards/apex-pro-tkl-gen-3"}, {"id": 8, "name": "Corsair K70 CORE", "cat": "Clavier", "brand": "Corsair", "tag": "Mécanique", "desc": "Clavier mécanique avec commandes multimédias.", "url": "https://www.corsair.com/fr/fr/p/keyboards/ch-910971e-fr/k70-core-rgb-mechanical-gaming-keyboard"}, {"id": 9, "name": "Logitech G413 SE", "cat": "Clavier", "brand": "Logitech", "tag": "Sobre", "desc": "Clavier mécanique au design sobre.", "url": "https://www.logitechg.com/fr-fr/products/gaming-keyboards/g413-se-mechanical-gaming-keyboard.html"}, {"id": 10, "name": "ASUS ROG Azoth", "cat": "Clavier", "brand": "ASUS", "tag": "Enthousiaste", "desc": "Clavier compact haut de gamme avec écran OLED.", "url": "https://rog.asus.com/fr/keyboards/keyboards/compact/rog-azoth-model/"}, {"id": 11, "name": "ZOWIE XL2546K", "cat": "Écran", "brand": "BenQ ZOWIE", "tag": "Esport", "desc": "Écran esports Full HD 240 Hz avec DyAc+.", "url": "https://zowie.benq.eu/fr-fr/monitor/xl2546k.html"}, {"id": 12, "name": "ASUS TUF Gaming VG249Q1A", "cat": "Écran", "brand": "ASUS", "tag": "Accessible", "desc": "Écran gaming Full HD IPS jusqu'à 165 Hz.", "url": "https://www.asus.com/fr/displays-desktops/monitors/tuf-gaming/tuf-gaming-vg249q1a/"}, {"id": 13, "name": "LG UltraGear 27GP850", "cat": "Écran", "brand": "LG", "tag": "QHD", "desc": "Écran 27 pouces QHD orienté jeu et polyvalence.", "url": "https://www.lg.com/fr/moniteurs/lg-27gp850-b"}, {"id": 14, "name": "Razer BlackShark V2 Pro", "cat": "Casque", "brand": "Razer", "tag": "Sans fil", "desc": "Casque gaming sans fil avec microphone.", "url": "https://www.razer.com/fr-fr/gaming-headsets/razer-blackshark-v2-pro"}, {"id": 15, "name": "Logitech G435", "cat": "Casque", "brand": "Logitech", "tag": "Léger", "desc": "Casque sans fil léger pour jeu et usage quotidien.", "url": "https://www.logitechg.com/fr-fr/products/gaming-audio/g435-wireless-bluetooth-gaming-headset.html"}, {"id": 16, "name": "SteelSeries Arctis Nova 7", "cat": "Casque", "brand": "SteelSeries", "tag": "Polyvalent", "desc": "Casque sans fil polyvalent avec connexions multiples.", "url": "https://steelseries.com/gaming-headsets/arctis-nova-7"}, {"id": 17, "name": "Corsair MM100", "cat": "Tapis", "brand": "Corsair", "tag": "Essentiel", "desc": "Tapis de souris en tissu au format classique.", "url": ""}, {"id": 18, "name": "Razer Gigantus V2", "cat": "Tapis", "brand": "Razer", "tag": "Contrôle", "desc": "Tapis souple en tissu, disponible en plusieurs tailles.", "url": "https://www.razer.com/fr-fr/gaming-mouse-mats/razer-gigantus-v2"}];
const FAQ = {
"Souris":[["Quelle forme choisir ?","Une forme symétrique est souvent plus facile à prendre en main des deux côtés ; une forme ergonomique est dessinée pour une main précise. Le confort réel dépend de ta prise en main."],["Le poids est-il le seul critère important ?","Non. La forme, les patins, le capteur, la connexion et la qualité des clics comptent aussi."],["Filaire ou sans fil ?","Les modèles sans fil récents peuvent être très réactifs. Le fil évite simplement la recharge et la batterie."]],
"Clavier":[["TKL ou format complet ?","Un TKL retire le pavé numérique et libère de la place sur le bureau. Le format complet conserve toutes les touches."],["Mécanique ou membrane ?","Les claviers mécaniques utilisent des interrupteurs individuels ; la membrane repose sur une couche souple. Le ressenti dépend surtout du modèle et des switches."],["Les switches sont-ils interchangeables ?","Pas toujours. Vérifie la compatibilité hot-swap dans la fiche technique avant de compter sur cette possibilité."]],
"Écran":[["Quelle fréquence choisir ?","Une fréquence plus élevée peut rendre le mouvement plus fluide, si le PC peut produire suffisamment d'images par seconde."],["Full HD ou QHD ?","Le Full HD demande moins de puissance graphique. Le QHD offre plus de définition, notamment sur les écrans de 27 pouces."],["IPS ou TN ?","L'IPS offre généralement de meilleurs angles de vision et couleurs ; le TN peut être choisi pour certaines caractéristiques de réactivité. Vérifie les mesures du modèle précis."]],
"Casque":[["Filaire ou sans fil ?","Le fil évite la recharge. Le sans-fil apporte plus de liberté, mais il faut regarder l'autonomie, la latence et la compatibilité."],["Le micro est-il important ?","Si tu joues en équipe ou fais des appels, regarde les tests du micro séparément de la qualité audio."],["Le surround virtuel est-il indispensable ?","Non. Il dépend des préférences et du jeu. Un bon rendu stéréo peut déjà convenir à beaucoup d'usages."]],
"Tapis":[["Tissu ou surface rigide ?","Le tissu donne souvent une sensation plus contrôlée ; une surface rigide peut glisser davantage. Les sensations varient selon les modèles."],["Quelle taille choisir ?","Pense à l'espace disponible et à l'amplitude habituelle de tes mouvements, sans te baser uniquement sur les dimensions annoncées."],["Comment l'entretenir ?","Suis les consignes du fabricant. Évite les produits agressifs et laisse sécher complètement avant de le réutiliser."]]
};

(() => {
  'use strict';
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const fold = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr-FR').trim();
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let activeCategory = 'Tous';
  const selected = new Set();

  function visibleProducts() {
    const query = fold($('#search')?.value || '');
    const sort = $('#sort')?.value || 'featured';
    let list = PRODUCTS.filter(product => {
      const categoryMatches = activeCategory === 'Tous' || fold(product.cat) === fold(activeCategory);
      const text = fold([product.name, product.brand, product.cat, product.desc, product.tag].join(' '));
      return categoryMatches && (!query || text.includes(query));
    });
    if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name, 'fr'));
    if (sort === 'brand') list.sort((a,b) => a.brand.localeCompare(b.brand, 'fr') || a.name.localeCompare(b.name, 'fr'));
    return list;
  }

  function updateCompare() {
    const count = selected.size;
    const number = $('#compare-number');
    const header = $('#header-count');
    const button = $('#comparebtn');
    const hint = $('#compare-hint');
    if (number) number.textContent = `${count} / 4`;
    if (header) header.textContent = count;
    if (button) button.disabled = count < 2;
    if (hint) hint.textContent = count < 2 ? 'Sélectionne au moins deux produits.' : 'Sélection prête : tu peux comparer les modèles.';
  }

  function renderProducts() {
    const grid = $('#products');
    if (!grid) return;
    const list = visibleProducts();
    const count = $('#count');
    const empty = $('#empty');
    if (count) count.textContent = `${list.length} produit${list.length > 1 ? 's' : ''} affiché${list.length > 1 ? 's' : ''}`;
    if (empty) empty.hidden = list.length !== 0;
    grid.innerHTML = list.map(product => {
      const imagePath = `./assets/${product.id}.svg`;
      const hasLink = Boolean(product.url);
      return `<article class="product">
        <div class="visual"><img src="${imagePath}" alt="Visuel de ${escapeHTML(product.name)}" loading="lazy"><span>${escapeHTML(product.tag)}</span></div>
        <div class="product-body"><small>${escapeHTML(product.cat)} · ${escapeHTML(product.brand)}</small>
          <h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(product.desc)}</p>
          <div class="product-meta"><span class="price-note">Prix et disponibilité à vérifier</span></div>
          <div class="actions">${hasLink ? `<a href="${escapeHTML(product.url)}" target="_blank" rel="noopener noreferrer">Voir la fiche officielle ↗</a>` : '<span class="link-unavailable">Lien officiel à confirmer</span>'}
          <button type="button" data-pick="${product.id}" aria-pressed="${selected.has(product.id)}">${selected.has(product.id) ? 'Retirer' : 'Comparer +'}</button></div>
        </div></article>`;
    }).join('');
    updateCompare();
  }

  function renderFAQ(category) {
    const target = $('#faq-content');
    const entries = FAQ[category] || [];
    if (!target) return;
    target.innerHTML = entries.map(([question, answer], index) => `<details class="faq-item" ${index === 0 ? 'open' : ''}><summary>${escapeHTML(question)}</summary><p>${escapeHTML(answer)}</p></details>`).join('');
  }

  function openComparison() {
    const chosen = PRODUCTS.filter(product => selected.has(product.id));
    if (chosen.length < 2) return;
    const rows = [
      ['Catégorie', product => product.cat],
      ['Marque', product => product.brand],
      ['Profil', product => product.tag],
      ['Description', product => product.desc]
    ];
    const head = `<tr><th>Critère</th>${chosen.map(product => `<th>${escapeHTML(product.name)}</th>`).join('')}</tr>`;
    const body = rows.map(([label, getter]) => `<tr><th>${escapeHTML(label)}</th>${chosen.map(product => `<td>${escapeHTML(getter(product))}</td>`).join('')}</tr>`).join('');
    const content = $('#comparecontent');
    if (content) content.innerHTML = `<div class="table-wrap"><table>${head}${body}</table></div><p class="compare-note">Comparaison des informations éditoriales disponibles. Vérifie les caractéristiques détaillées sur les fiches des fabricants.</p>`;
    const dialog = $('#compareDialog');
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
    else if (dialog) dialog.setAttribute('open', '');
  }

  function init() {
    const grid = $('#products');
    if (!grid) return;
    // Catalogue: render dès l'initialisation, même si les filtres ne sont pas utilisés.
    renderProducts();
    $('#search')?.addEventListener('input', renderProducts);
    $('#sort')?.addEventListener('change', renderProducts);

    $('#filters')?.addEventListener('click', event => {
      const button = event.target.closest('[data-cat]');
      if (!button) return;
      activeCategory = button.dataset.cat || 'Tous';
      $$('[data-cat]', $('#filters')).forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderProducts();
    });

    grid.addEventListener('click', event => {
      const button = event.target.closest('[data-pick]');
      if (!button) return;
      const id = Number(button.dataset.pick);
      if (selected.has(id)) selected.delete(id);
      else if (selected.size < 4) selected.add(id);
      else {
        const hint = $('#compare-hint');
        if (hint) hint.textContent = 'Limite de quatre produits atteinte. Retire-en un pour en ajouter un autre.';
      }
      renderProducts();
    });

    $('#clear')?.addEventListener('click', () => { selected.clear(); renderProducts(); });
    $('#comparebtn')?.addEventListener('click', openComparison);
    $('#closeDialog')?.addEventListener('click', () => $('#compareDialog')?.close());
    $('#compareDialog')?.addEventListener('click', event => {
      if (event.target === $('#compareDialog')) $('#compareDialog').close();
    });

    $('#faq-tabs')?.addEventListener('click', event => {
      const button = event.target.closest('[data-faq]');
      if (!button) return;
      const category = button.dataset.faq;
      $$('[data-faq]', $('#faq-tabs')).forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderFAQ(category);
    });
    renderFAQ('Souris');
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
