# eats julaï · livre de recettes

Un livre de recettes en ligne, sans build ni dépendance : du HTML, du CSS et du JavaScript.

## Fichiers

```
index.html          la page (en-tête + emplacement du contenu)
recipes.json        les recettes : la source officielle
assets/style.css    la mise en page et les couleurs
assets/app.js       le fonctionnement du livre
assets/content.js   le contenu fixe : saisons, tips, œufs, icônes
```

Pour ajouter ou corriger une recette, on ne touche qu'à `recipes.json`.

## Format d'une recette

```json
{
  "chap": 6,
  "groups": [
    { "t": "", "i": ["350 g de coquillettes", "4 gros poireaux"] },
    { "t": "Sauce", "i": ["1 citron"] }
  ],
  "meta": [["Portions", "4 personnes"], ["Préparation", "10 min"], ["Cuisson", "20 min"]],
  "name": "Coquillettes aux poireaux",
  "note": "Texte du cadre « À savoir » (facultatif)",
  "order": 20,
  "saison": "Automne",
  "steps": ["Première étape.", "Deuxième étape."],
  "sub": "fêta, citron confit, herbes fraîches",
  "id": "r02"
}
```

- `chap` : 1 Dips & sauces · 2 Bases · 3 Entrées · 4 Viandes · 5 Poissons · 6 Légumes, pâtes & autres · 7 Desserts
- `saison` : `Printemps`, `Été`, `Automne`, `Hiver` ou `Toutes`
- `groups` : les ingrédients, par groupe ; `t` est le titre du groupe (vide s'il n'y en a pas)
- `steps` : une étape par ligne. Une ligne qui commence par `## ` devient un titre de partie
- `photo` (facultatif) : chemin d'une image dans `photos/`, par ex. `"photos/r46.webp"`
- `une` (facultatif) : `true` pour mettre la recette à la une. Si plusieurs recettes l'ont, c'est la plus récente qui gagne (une nouvelle recette créée dans le livre est cochée « à la une » d'office). Sans aucune, la une est la recette la plus récente de saison qui a une photo
- `date` (facultatif) : date de publication, `"2026-12-21"`. Affichée à la une et sur la fiche (« Publiée le 21 décembre 2026 »)
- `mot` (facultatif) : ton petit commentaire sur la recette, affiché dans un encadré « Mon mot » à la une et sur la fiche
- `order` : l'ordre d'affichage dans le chapitre
- `id` : identifiant unique, jamais réutilisé (il sert dans les liens `#recette-r02`)
- Le temps affiché partout est le total de toutes les durées de `meta` (préparation, repos, cuisson…), arrondi : 15, 30, 45 min, 1 h, 1 h 30… 1 nuit
- Les quantités en début d'ingrédient (`350 g`, `½`, `2–3`) s'ajustent toutes seules au nombre de portions

## Modifier depuis le livre

Les boutons d'édition sont cachés par défaut. Pour les afficher sur un appareil : touche trois fois « eats julaï » en bas de n'importe quelle page (ou ouvre le livre avec `#admin` à la fin de l'adresse). Même geste, ou `#lecture`, pour les recacher.

1. Dans le livre, « + Ajouter une recette » ou « Modifier cette recette ». Le changement est gardé dans le navigateur.
2. En bas de page, « Télécharger recipes.json ».
3. Remplace `recipes.json` dans le dépôt par ce fichier et committe-le.
4. Une fois sur GitHub, « Annuler mes modifications » remet le navigateur à zéro.

Les modifications du navigateur s'ajoutent par-dessus `recipes.json` : une recette ajoutée sur GitHub apparaît même s'il y a des modifications en cours.

## Ouvrir le livre

- **En ligne** : avec GitHub Pages (Settings → Pages → branche `main`, dossier racine), à l'adresse https://jujuchassaing-png.github.io/foodie/. Sur un dépôt privé, Pages demande un compte payant.
- **Sur l'ordinateur** : en double-cliquant sur `index.html`, le navigateur refuse de lire `recipes.json` tout seul ; le livre propose alors de le choisir. Pour éviter ça, lance un petit serveur dans le dossier : `python3 -m http.server`, puis ouvre http://localhost:8000.

## Mise à jour visible tout de suite

Les navigateurs gardent les fichiers en mémoire une dizaine de minutes. Après un changement de
style, de script, de logo ou de photo, change le numéro `20261223a` partout dans `index.html`
(par exemple `20261222a`) : tout le monde recharge alors la nouvelle version.

## Publications et recettes

- `#accueil` : la une, les trois dernières publications, les chapitres illustrés, des liens vers les tips.
- `#publications` : le fil complet des publications.
- `#publication-rXX` : une publication, avec ton mot (`mot`), la photo et un lien vers la recette.
- `#recettes` : toutes les recettes par chapitre, avec un filtre Tout / Salé / Sucré (`#sale`, `#sucre`).
- `#recette-rXX` : la recette seule, claire.
- `#guide` : les tips, avec le calendrier des saisons (`#saisons`).
