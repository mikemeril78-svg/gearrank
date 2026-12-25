// GearRank - Données produits (noms réels uniquement)
// Aucun prix, score, poids ou caractéristique technique inventée.
// Les boutons "Voir le prix" sont des emplacements pour de futurs liens d'affiliation.

const products = [
  // === SOURIS ===
  {
    id: "logitech-g-pro-x-superlight-2",
    name: "Logitech G Pro X Superlight 2",
    brand: "Logitech",
    category: "souris",
    tier: "premium",
    short: "Souris sans fil très utilisée par les joueurs professionnels d'esport.",
    tags: ["sans-fil", "esport", "légère"]
  },
  {
    id: "logitech-g-pro-x2-superstrike",
    name: "Logitech G Pro X2 SUPERSTRIKE",
    brand: "Logitech",
    category: "souris",
    tier: "premium",
    short: "Modèle flagship Logitech orienté compétition avec nouvelles technologies de clic.",
    tags: ["sans-fil", "esport", "compétition"]
  },
  {
    id: "razer-viper-v4-pro",
    name: "Razer Viper V4 Pro",
    brand: "Razer",
    category: "souris",
    tier: "premium",
    short: "Souris ambidextre sans fil conçue pour le jeu compétitif.",
    tags: ["sans-fil", "esport", "ambidextre"]
  },
  {
    id: "razer-viper-v3-pro",
    name: "Razer Viper V3 Pro",
    brand: "Razer",
    category: "souris",
    tier: "premium",
    short: "Souris légère très présente chez les joueurs pros FPS.",
    tags: ["sans-fil", "esport", "légère"]
  },
  {
    id: "razer-deathadder-v4-pro",
    name: "Razer DeathAdder V4 Pro",
    brand: "Razer",
    category: "souris",
    tier: "premium",
    short: "Évolution de la forme DeathAdder, très appréciée en grip palm et claw.",
    tags: ["sans-fil", "ergonomique", "droitier"]
  },
  {
    id: "razer-basilisk-v4-pro",
    name: "Razer Basilisk V4 Pro",
    brand: "Razer",
    category: "souris",
    tier: "premium",
    short: "Souris polyvalente avec de nombreuses options de personnalisation.",
    tags: ["sans-fil", "polyvalente", "boutons"]
  },
  {
    id: "logitech-g502-x-plus",
    name: "Logitech G502 X Plus",
    brand: "Logitech",
    category: "souris",
    tier: "milieu",
    short: "Souris iconique avec de nombreux boutons programmables.",
    tags: ["sans-fil", "boutons", "polyvalente"]
  },
  {
    id: "logitech-g305",
    name: "Logitech G305 LIGHTSPEED",
    brand: "Logitech",
    category: "souris",
    tier: "accessible",
    short: "Souris sans fil abordable et fiable, très populaire en entrée de gamme.",
    tags: ["sans-fil", "budget", "compacte"]
  },
  {
    id: "corsair-sabre-v2-pro",
    name: "Corsair Sabre v2 Pro Ultralight",
    brand: "Corsair",
    category: "souris",
    tier: "milieu",
    short: "Souris ultralégère orientée performance.",
    tags: ["légère", "compétition"]
  },

  // === CLAVIERS ===
  {
    id: "wooting-60he",
    name: "Wooting 60HE",
    brand: "Wooting",
    category: "claviers",
    tier: "premium",
    short: "Clavier 60% à switches magnétiques très utilisé en compétition.",
    tags: ["magnétique", "rapid-trigger", "60%"]
  },
  {
    id: "wooting-80he",
    name: "Wooting 80HE",
    brand: "Wooting",
    category: "claviers",
    tier: "premium",
    short: "Version TKL du clavier magnétique Wooting, très présente chez les pros.",
    tags: ["magnétique", "rapid-trigger", "tkl"]
  },
  {
    id: "steelseries-apex-pro-tkl",
    name: "SteelSeries Apex Pro TKL",
    brand: "SteelSeries",
    category: "claviers",
    tier: "premium",
    short: "Clavier TKL avec switches OmniPoint ajustables.",
    tags: ["magnétique", "tkl", "ajustable"]
  },
  {
    id: "razer-huntsman-v3-pro",
    name: "Razer Huntsman V3 Pro",
    brand: "Razer",
    category: "claviers",
    tier: "premium",
    short: "Clavier à switches optiques analogiques orienté performance.",
    tags: ["optique", "analogique", "compétition"]
  },
  {
    id: "logitech-g-pro-x-tkl-rapid",
    name: "Logitech G Pro X TKL Rapid",
    brand: "Logitech",
    category: "claviers",
    tier: "premium",
    short: "Clavier TKL Logitech orienté esport avec switches Rapid.",
    tags: ["tkl", "esport"]
  },

  // === CASQUES ===
  {
    id: "steelseries-arctis-nova-pro-omni",
    name: "SteelSeries Arctis Nova Pro Omni",
    brand: "SteelSeries",
    category: "casques",
    tier: "premium",
    short: "Casque multi-plateforme avec connexion simultanée et batteries interchangeables.",
    tags: ["sans-fil", "multi-plateforme", "anc"]
  },
  {
    id: "audeze-maxwell-2",
    name: "Audeze Maxwell 2",
    brand: "Audeze",
    category: "casques",
    tier: "premium",
    short: "Casque à drivers planar magnetic reconnu pour la qualité audio.",
    tags: ["sans-fil", "planar", "audio"]
  },
  {
    id: "razer-blackshark-v3-pro",
    name: "Razer BlackShark V3 Pro",
    brand: "Razer",
    category: "casques",
    tier: "premium",
    short: "Casque orienté compétition avec réduction de bruit active.",
    tags: ["sans-fil", "compétition", "anc"]
  },
  {
    id: "hyperx-cloud-iii-s-wireless",
    name: "HyperX Cloud III S Wireless",
    brand: "HyperX",
    category: "casques",
    tier: "milieu",
    short: "Casque sans fil polyvalent avec bonne autonomie annoncée.",
    tags: ["sans-fil", "polyvalent"]
  },
  {
    id: "steelseries-arctis-nova-7",
    name: "SteelSeries Arctis Nova 7 Wireless",
    brand: "SteelSeries",
    category: "casques",
    tier: "milieu",
    short: "Casque sans fil milieu de gamme compatible multi-appareils.",
    tags: ["sans-fil", "multi-appareils"]
  },

  // === ÉCRANS (références réelles haut niveau) ===
  {
    id: "msi-mpg-321urx",
    name: "MSI MPG 321URX",
    brand: "MSI",
    category: "ecrans",
    tier: "premium",
    short: "Moniteur gaming OLED 4K de la gamme MPG.",
    tags: ["oled", "4k", "gaming"]
  },
  {
    id: "alienware-aw2725q",
    name: "Alienware AW2725Q",
    brand: "Alienware",
    category: "ecrans",
    tier: "premium",
    short: "Moniteur QD-OLED 27 pouces orienté gaming.",
    tags: ["oled", "qd-oled", "27"]
  },
  {
    id: "gigabyte-mo27q",
    name: "Gigabyte MO27Q",
    brand: "Gigabyte",
    category: "ecrans",
    tier: "milieu",
    short: "Moniteur gaming 27 pouces de la série MO.",
    tags: ["27", "gaming"]
  },

  // === TAPIS ===
  {
    id: "logitech-g-sr",
    name: "Logitech G SR",
    brand: "Logitech",
    category: "tapis",
    tier: "accessible",
    short: "Tapis de souris cloth classique très répandu.",
    tags: ["cloth", "classique"]
  },
  {
    id: "razer-gigantus-v2",
    name: "Razer Gigantus V2",
    brand: "Razer",
    category: "tapis",
    tier: "accessible",
    short: "Tapis cloth grand format de la gamme Razer.",
    tags: ["cloth", "grand-format"]
  },
  {
    id: "artisan-zero",
    name: "Artisan Zero",
    brand: "Artisan",
    category: "tapis",
    tier: "premium",
    short: "Tapis cloth japonais très apprécié en esport.",
    tags: ["cloth", "esport", "premium"]
  }
];

// Helper
function getProductsByCategory(cat) {
  return products.filter(p => p.category === cat);
}

function getProductById(id) {
  return products.find(p => p.id === id);
}

function getAllBrands() {
  return [...new Set(products.map(p => p.brand))].sort();
}