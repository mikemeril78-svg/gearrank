const PRODUCTS = [{"id": 1, "name": "Logitech G502 HERO", "cat": "Souris", "price": 39.99, "brand": "Logitech", "desc": "Souris filaire polyvalente avec capteur HERO et boutons programmables.", "tag": "Polyvalente", "url": "https://www.logitechg.com/"}, {"id": 2, "name": "Logitech PRO X SUPERLIGHT 2", "cat": "Souris", "price": 159.99, "brand": "Logitech", "desc": "Souris sans fil légère pensée pour le jeu compétitif.", "tag": "Compétition", "url": "https://www.logitechg.com/"}, {"id": 3, "name": "Razer Viper V3 Pro", "cat": "Souris", "price": 146.99, "brand": "Razer", "desc": "Souris sans fil orientée performance et précision.", "tag": "Esport", "url": "https://www.razer.com/"}, {"id": 4, "name": "Razer DeathAdder V3", "cat": "Souris", "price": 69.99, "brand": "Razer", "desc": "Forme ergonomique pour une prise en main classique.", "tag": "Ergonomie", "url": "https://www.razer.com/"}, {"id": 5, "name": "SteelSeries Aerox 3", "cat": "Souris", "price": 59.99, "brand": "SteelSeries", "desc": "Souris légère avec coque ajourée et éclairage RGB.", "tag": "Légèreté", "url": "https://steelseries.com/"}, {"id": 6, "name": "Razer Huntsman V3 Pro TKL", "cat": "Clavier", "price": 249.99, "brand": "Razer", "desc": "Clavier compact avec switches analogiques réglables.", "tag": "Premium", "url": "https://www.razer.com/"}, {"id": 7, "name": "SteelSeries Apex Pro TKL Gen 3", "cat": "Clavier", "price": 199.99, "brand": "SteelSeries", "desc": "Clavier compact avec réglage de l’activation des touches.", "tag": "Réglable", "url": "https://steelseries.com/"}, {"id": 8, "name": "Corsair K70 CORE", "cat": "Clavier", "price": 99.99, "brand": "Corsair", "desc": "Clavier mécanique avec commandes multimédias pratiques.", "tag": "Mécanique", "url": "https://www.corsair.com/"}, {"id": 9, "name": "Logitech G413 SE", "cat": "Clavier", "price": 79.99, "brand": "Logitech", "desc": "Clavier mécanique au design sobre et robuste.", "tag": "Sobre", "url": "https://www.logitechg.com/"}, {"id": 10, "name": "ASUS ROG Azoth", "cat": "Clavier", "price": 289.99, "brand": "ASUS", "desc": "Clavier compact haut de gamme avec écran OLED.", "tag": "Enthousiaste", "url": "https://rog.asus.com/"}, {"id": 11, "name": "ZOWIE XL2546K", "cat": "Écran", "price": 511.2, "brand": "BenQ ZOWIE", "desc": "Écran esports conçu pour privilégier la lisibilité en mouvement.", "tag": "Esport", "url": "https://zowie.benq.com/"}, {"id": 12, "name": "ASUS TUF Gaming VG249Q1A", "cat": "Écran", "price": 169.99, "brand": "ASUS", "desc": "Écran gaming Full HD avec fréquence élevée.", "tag": "Accessible", "url": "https://www.asus.com/"}, {"id": 13, "name": "LG UltraGear 27GP850", "cat": "Écran", "price": 299.99, "brand": "LG", "desc": "Écran 27 pouces QHD orienté jeu et polyvalence.", "tag": "QHD", "url": "https://www.lg.com/"}, {"id": 14, "name": "Razer BlackShark V2 Pro", "cat": "Casque", "price": 183.99, "brand": "Razer", "desc": "Casque sans fil gaming avec microphone selon version.", "tag": "Sans fil", "url": "https://www.razer.com/"}, {"id": 15, "name": "Logitech G435", "cat": "Casque", "price": 59.99, "brand": "Logitech", "desc": "Casque sans fil léger pour jeu et usage quotidien.", "tag": "Léger", "url": "https://www.logitechg.com/"}, {"id": 16, "name": "SteelSeries Arctis Nova 7", "cat": "Casque", "price": 149.99, "brand": "SteelSeries", "desc": "Casque sans fil polyvalent avec connexions multiples selon version.", "tag": "Polyvalent", "url": "https://steelseries.com/"}, {"id": 17, "name": "Corsair MM100", "cat": "Tapis", "price": 10.99, "brand": "Corsair", "desc": "Tapis de souris en tissu au format classique.", "tag": "Essentiel", "url": "https://www.corsair.com/"}, {"id": 18, "name": "Razer Gigantus V2", "cat": "Tapis", "price": 24.99, "brand": "Razer", "desc": "Tapis souple en tissu, disponible en plusieurs tailles.", "tag": "Contrôle", "url": "https://www.razer.com/"}];
const $ = (selector) => document.querySelector(selector);
const money = (amount) => new Intl.NumberFormat("fr-FR", {style:"currency", currency:"EUR"}).format(amount);
let category = "Tous";
const selected = new Set();

function visibleProducts() {
  const query = $("#search").value.trim().toLocaleLowerCase("fr");
  const items = PRODUCTS.filter(p =>
    (category === "Tous" || p.cat === category) &&
    [p.name,p.brand,p.cat,p.desc,p.tag].join(" ").toLocaleLowerCase("fr").includes(query)
  );
  const sort = $("#sort").value;
  if (sort === "low") items.sort((a,b)=>a.price-b.price);
  if (sort === "high") items.sort((a,b)=>b.price-a.price);
  if (sort === "name") items.sort((a,b)=>a.name.localeCompare(b.name,"fr"));
  return items;
}

function render() {
  const items = visibleProducts();
  $("#count").textContent = `${items.length} produit${items.length>1?"s":""}`;
  $("#empty").hidden = items.length !== 0;
  $("#products").innerHTML = items.map(p => {
    const isSelected = selected.has(p.id);
    return `<article class="card">
      <div class="card-visual">
        <img class="product-art" src="assets/${p.id}.svg" alt="Illustration de ${escapeHTML(p.name)}" loading="lazy" width="300" height="300">
        <span class="tag">${escapeHTML(p.tag)}</span>
        <button class="pick ${isSelected?"selected":""}" data-pick="${p.id}" aria-pressed="${isSelected}">${isSelected?"✓ Ajouté":"+ Comparer"}</button>
      </div>
      <div class="card-body">
        <div class="meta"><span>${escapeHTML(p.cat)}</span><span>${escapeHTML(p.brand)}</span></div>
        <h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.desc)}</p>
        <div class="price">${money(p.price)} <small>· indicatif</small></div>
        <div class="card-actions"><a href="${p.url}" target="_blank" rel="noopener noreferrer">Site officiel ↗</a><button data-pick="${p.id}">${isSelected?"Retirer":"Ajouter au comparateur"}</button></div>
      </div>
    </article>`;
  }).join("");
  updateCompare();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function updateCompare() {
  const count = selected.size;
  $("#compare-number").textContent = count;
  $("#header-count").textContent = count;
  $("#comparebtn").disabled = count < 2;
  $("#compare-hint").textContent = count === 0 ? "Sélectionne au moins deux produits dans le catalogue." : count === 1 ? "Encore un produit pour lancer la comparaison." : "Ta sélection est prête : compare les caractéristiques côte à côte.";
}
function toggleProduct(id) {
  if (selected.has(id)) selected.delete(id);
  else if (selected.size < 4) selected.add(id);
  render();
}
$("#products").addEventListener("click", event => {
  const button = event.target.closest("[data-pick]");
  if (button) toggleProduct(Number(button.dataset.pick));
});
$("#filters").addEventListener("click", event => {
  const button = event.target.closest("[data-cat]");
  if (!button) return;
  category = button.dataset.cat;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  render();
});
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);
$("#clear").addEventListener("click", () => { selected.clear(); render(); });
$("#reset").addEventListener("click", () => {
  $("#search").value = ""; category = "Tous"; $("#sort").value = "featured";
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.cat === "Tous"));
  render();
});
$("#comparebtn").addEventListener("click", () => {
  const chosen = PRODUCTS.filter(p => selected.has(p.id));
  const rows = [
    ["Catégorie", p=>p.cat],["Marque",p=>p.brand],["Prix indicatif",p=>money(p.price)],
    ["Profil",p=>p.tag],["Description",p=>p.desc]
  ];
  $("#comparecontent").innerHTML = `<table class="compare-table"><thead><tr><th>Caractéristique</th>${chosen.map(p=>`<th>${escapeHTML(p.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label,fn])=>`<tr><th>${label}</th>${chosen.map(p=>`<td>${escapeHTML(fn(p))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  $("#compareDialog").showModal();
});
$("#closeDialog").addEventListener("click", () => $("#compareDialog").close());
$("#compareDialog").addEventListener("click", event => { if (event.target === $("#compareDialog")) $("#compareDialog").close(); });
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search").focus(); }
});
$("#year").textContent = new Date().getFullYear();
render();
