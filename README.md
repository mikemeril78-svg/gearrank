# GearRank

Site comparateur de périphériques gaming (souris, claviers, casques, écrans, tapis).

## Contenu

- HTML + CSS + JavaScript purs
- Compatible GitHub Pages (hébergement gratuit)
- Recherche, filtres par marque et positionnement, comparateur jusqu’à 3 produits
- Aucun prix, score ou caractéristique technique inventée
- Boutons « Voir le prix » prêts pour de futurs liens d’affiliation
- Mention de transparence sur chaque page

## Structure

```
gearrank/
├── index.html
├── souris.html
├── claviers.html
├── casques.html
├── ecrans.html
├── tapis.html
├── compare.html
├── css/style.css
├── js/products.js
├── js/app.js
├── robots.txt
├── sitemap.xml
└── README.md
```

## Publier gratuitement sur GitHub Pages

1. Crée un compte sur [github.com](https://github.com) si besoin
2. Crée un **nouveau dépôt** public nommé par exemple `gearrank`
3. Clique sur **Add file → Upload files** et envoie **tout le contenu** du dossier `gearrank` (pas le dossier parent)
4. Une fois les fichiers en ligne, va dans **Settings → Pages**
5. Sous **Source**, choisis **Deploy from a branch**
6. Branch : `main` (ou `master`), dossier `/ (root)`
7. Clique **Save**
8. Attends 1 à 2 minutes. Ton site sera accessible à :
   `https://TON-USERNAME.github.io/gearrank/`

Remplace ensuite dans `robots.txt` et `sitemap.xml` la partie `TON-USERNAME` par ton vrai nom d’utilisateur GitHub.

## Prochaines étapes recommandées

1. Tester localement : ouvre `index.html` dans ton navigateur
2. Publier sur GitHub Pages
3. Créer un compte d’affiliation (Amazon, etc.) et remplacer les `onclick="return handleAffiliate(event)"` par de vrais liens
4. Soumettre le sitemap dans Google Search Console
5. Ajouter progressivement plus de contenu (guides, pages produits détaillées) pour le SEO

## Notes importantes

- Le site est conçu pour construire une audience organique d’abord.
- La monétisation via affiliation arrive après avoir du trafic.
- Respecte toujours la transparence sur les liens d’affiliation.