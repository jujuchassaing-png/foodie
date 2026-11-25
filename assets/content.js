/* Contenu fixe du livre : guide des saisons, tips, œufs et icônes.
   Les recettes, elles, sont dans recipes.json. */

/* Tips. V : vocabulaire · T : outils · F : frigo et placard · M : techniques */
const GUIDE = {
  "V": [
    [
      "Blanchir",
      "Plonger quelques minutes dans l'eau bouillante, puis dans l'eau glacée pour stopper la cuisson."
    ],
    [
      "Déglacer",
      "Verser un liquide (vin, bouillon, vinaigre) dans la poêle chaude pour décoller les sucs."
    ],
    [
      "Réduire",
      "Faire bouillir un liquide pour l'épaissir et concentrer le goût."
    ],
    [
      "Saisir",
      "Cuire à feu vif pour colorer vite l'extérieur."
    ],
    [
      "Faire revenir",
      "Cuire dans un peu de gras, à feu moyen, sans trop colorer."
    ],
    [
      "Suer",
      "Cuire doucement à couvert : les légumes rendent leur eau sans brunir."
    ],
    [
      "Mijoter",
      "Cuire à tout petits frémissements, longtemps."
    ],
    [
      "Pocher",
      "Cuire dans un liquide frémissant, jamais bouillant."
    ],
    [
      "Rôtir",
      "Cuire au four à chaleur sèche et vive, pour dorer."
    ],
    [
      "Confire",
      "Cuire lentement dans de la graisse ou du sucre."
    ],
    [
      "Torréfier",
      "Griller à sec, sans matière grasse (noix, graines, épices)."
    ],
    [
      "Émulsionner",
      "Lier deux ingrédients qui ne se mélangent pas, comme l'huile et l'eau."
    ],
    [
      "Monter",
      "Fouetter pour faire entrer de l'air (blancs en neige, crème)."
    ],
    [
      "Singer",
      "Saupoudrer de farine en cours de cuisson pour épaissir."
    ],
    [
      "Ciseler",
      "Couper très finement (herbes, oignon, échalote)."
    ],
    [
      "Émincer",
      "Couper en fines lamelles."
    ],
    [
      "Concasser",
      "Couper ou écraser grossièrement (tomates, pistaches)."
    ],
    [
      "Zester",
      "Prélever la partie colorée de l'écorce d'un agrume, sans le blanc."
    ],
    [
      "Sabler",
      "Frotter beurre et farine du bout des doigts jusqu'à obtenir une texture de sable."
    ],
    [
      "Chemiser",
      "Tapisser un moule (beurre, farine ou papier cuisson) pour démouler facilement."
    ],
    [
      "Napper",
      "Recouvrir un plat ou un dessert de sauce."
    ],
    [
      "Al dente",
      "Cuit mais encore ferme sous la dent (pâtes, riz, légumes)."
    ]
  ],
  "T": [
    [
      "Couteau de chef",
      "Le seul vrai investissement. Bien aiguisé, il fait 90 % du travail."
    ],
    [
      "Couteau d'office",
      "Pour éplucher, tailler les petites choses."
    ],
    [
      "Couteau à pain",
      "Aussi utile pour les tomates et les gâteaux."
    ],
    [
      "Grande planche en bois",
      "Stable, assez grande pour ne pas déborder."
    ],
    [
      "Poêle antiadhésive",
      "Pour les œufs, les pancakes, les crêpes."
    ],
    [
      "Poêle inox ou fonte",
      "Pour saisir et déglacer."
    ],
    [
      "Cocotte en fonte",
      "Mijotés, currys, pain, cuisson lente."
    ],
    [
      "Casserole + grande casserole",
      "Sauces, œufs, pâtes, riz."
    ],
    [
      "Plaque de four + papier cuisson",
      "La base des légumes rôtis et des cookies."
    ],
    [
      "Saladiers",
      "Un grand, un moyen, un petit."
    ],
    [
      "Fouet et maryse",
      "Sauces, pâtes, blancs en neige, racler le bol."
    ],
    [
      "Passoire",
      "Pâtes, légumes, rinçage."
    ],
    [
      "Râpe fine",
      "Citron, parmesan, ail, gingembre."
    ],
    [
      "Économe",
      "Légumes, mais aussi copeaux de parmesan."
    ],
    [
      "Balance",
      "Indispensable en pâtisserie."
    ],
    [
      "Mixeur plongeant",
      "Soupes, sauces, pralinés."
    ],
    [
      "Presse-agrumes",
      "Du vrai citron change tout."
    ],
    [
      "Torchon propre",
      "Essorer, saisir un plat chaud, sécher les herbes."
    ]
  ],
  "F": [
    [
      "Au frigo",
      [
        "Yaourt grec",
        "Crème",
        "Beurre",
        "Œufs",
        "Citrons",
        "Ail",
        "Herbes fraîches (coriandre, persil, menthe)",
        "Fêta ou ricotta",
        "Parmesan",
        "Moutarde",
        "Harissa",
        "Légumes de saison"
      ]
    ],
    [
      "Au placard",
      [
        "Huile d'olive",
        "Huile neutre",
        "Vinaigre (cidre, vin)",
        "Sauce soja",
        "Farine, sucre",
        "Riz, pâtes, semoule",
        "Pois chiches, lentilles",
        "Tomates concassées en boîte",
        "Lait de coco",
        "Bouillon",
        "Cumin, paprika, curry, zaatar, cannelle",
        "Sel, fleur de sel, poivre",
        "Miel",
        "Chocolat noir",
        "Tahini",
        "Pistaches, amandes",
        "Graines de sésame"
      ]
    ]
  ],
  "M": [
    [
      "Réussir une mayonnaise",
      "Tous les ingrédients à température ambiante.",
      [
        "Dans un bol, fouette 1 jaune d'œuf, 1 c. à c. de moutarde et une pincée de sel.",
        "Ajoute 150 à 200 ml d'huile neutre en filet très fin, en fouettant sans t'arrêter.",
        "Quand elle épaissit, tu peux verser un peu plus vite.",
        "Termine avec 1 c. à c. de vinaigre ou de jus de citron."
      ],
      "Si elle tourne : mets 1 c. à c. de moutarde dans un bol propre et incorpore la mayonnaise ratée petit à petit en fouettant."
    ],
    [
      "Vinaigrette qui tient",
      "Environ 3 parts d'huile pour 1 d'acide.",
      [
        "Mélange 1 c. à c. de moutarde, du sel et l'acide (citron ou vinaigre).",
        "Ajoute l'huile en filet en fouettant.",
        "Goûte, rectifie au sel ou au citron."
      ],
      "La moutarde sert de liant : sans elle, la sauce se sépare vite."
    ],
    [
      "Caramel",
      "Surveille, ça va vite.",
      [
        "Mets le sucre avec un peu d'eau dans une casserole à fond épais.",
        "Chauffe à feu moyen sans remuer.",
        "Arrête quand la couleur est ambrée."
      ],
      "Pour un caramel crémeux, ajoute la crème chaude hors du feu : ça éclabousse."
    ]
  ]
};

/* Cuisson des œufs : [nom, temps, illustration, description] */
const EGGS = [
  ["Œuf à la coque", "3 min", "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M32 6C21 6 12 26 12 38C12 52 22 58 32 58C42 58 52 52 52 38C52 26 43 6 32 6Z\" fill=\"#fffdf8\" stroke=\"#3b2616\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M18 22C22 18 42 18 46 22L44 26L40 22L36 28L32 22L28 28L24 22L20 27Z\" fill=\"#fffdf8\" stroke=\"#3b2616\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"40\" r=\"11\" fill=\"#f2992e\"/><path d=\"M26 49C25 53 27 55 29 53M37 50C38 54 36 56 34 54\" stroke=\"#f2992e\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"40\" r=\"11\" fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\"/></svg>", "Blanc juste pris, jaune coulant. À manger à la cuillère, avec des mouillettes."],
  ["Œuf mollet", "6 min", "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M32 6C21 6 12 26 12 38C12 52 22 58 32 58C42 58 52 52 52 38C52 26 43 6 32 6Z\" fill=\"#fffdf8\" stroke=\"#3b2616\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"40\" r=\"12\" fill=\"#f6c46a\" stroke=\"#3b2616\" stroke-width=\"1.5\"/><circle cx=\"32\" cy=\"40\" r=\"6.5\" fill=\"#ee8a22\"/></svg>", "Blanc ferme, jaune crémeux et coulant. Écale-le délicatement sous l'eau froide."],
  ["Œuf dur", "9 à 10 min", "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M32 6C21 6 12 26 12 38C12 52 22 58 32 58C42 58 52 52 52 38C52 26 43 6 32 6Z\" fill=\"#fffdf8\" stroke=\"#3b2616\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"40\" r=\"11\" fill=\"#f2cf5a\" stroke=\"#3b2616\" stroke-width=\"1.5\"/><path d=\"M27 38L29 40M35 42L37 44M32 35L33 37\" stroke=\"#3b2616\" stroke-width=\"1.2\" stroke-linecap=\"round\"/></svg>", "Blanc et jaune bien fermes. Parfait pour les salades et les tartines."],
  ["Œuf poché", "3 min", "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M10 40C8 26 20 14 34 16C48 18 56 30 52 44C48 56 30 58 18 54C12 52 11 46 10 40Z\" fill=\"#fffdf8\" stroke=\"#3b2616\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"31\" cy=\"36\" r=\"10\" fill=\"#ee8a22\" stroke=\"#3b2616\" stroke-width=\"1.5\"/><path d=\"M26 33C27 31 29 30 31 30\" stroke=\"#fff3d6\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></svg>", "Dans une eau frémissante avec un peu de vinaigre. Blanc enveloppant, jaune coulant."]
];

/* Calendrier : un objet par mois. v légumes · f fruits · h herbes · m mer · c champignons */
const SAISONS = [
  {"months": "Janvier", "v": ["betterave", "carotte", "céleri-rave", "chou blanc", "chou rouge", "chou frisé", "chou de Bruxelles", "chou-fleur", "endive", "épinard", "mâche", "navet", "panais", "poireau", "potimarron", "butternut", "potiron", "radis noir", "topinambour"], "f": ["citron", "clémentine", "kiwi", "mandarine", "orange", "pamplemousse", "poire", "pomme"], "h": ["persil", "thym", "romarin", "sauge", "laurier", "ciboulette"], "m": ["saint-jacques", "huître", "cabillaud"], "c": ["truffe noire"]},
  {"months": "Février", "v": ["betterave", "carotte", "céleri-rave", "chou blanc", "chou rouge", "chou frisé", "chou-fleur", "endive", "épinard", "mâche", "navet", "panais", "poireau", "radis noir", "topinambour"], "f": ["citron", "clémentine", "kiwi", "orange", "pamplemousse", "poire", "pomme"], "h": ["persil", "thym", "romarin", "sauge", "laurier", "ciboulette"], "m": ["saint-jacques", "huître", "cabillaud"], "c": ["truffe noire"]},
  {"months": "Mars", "v": ["betterave", "blette", "carotte", "chou-fleur", "chou rouge", "endive", "épinard", "mâche", "navet", "panais", "poireau", "radis", "topinambour"], "f": ["citron", "kiwi", "orange", "pamplemousse", "poire", "pomme"], "h": ["ciboulette", "persil", "cerfeuil", "oseille", "ail des ours", "thym"], "m": ["saint-jacques", "huître", "cabillaud"], "c": ["morille"]},
  {"months": "Avril", "v": ["asperge", "blette", "carotte", "épinard", "laitue", "navet", "oignon nouveau", "poireau", "radis", "roquette"], "f": ["fraise", "kiwi", "pomme", "rhubarbe"], "h": ["ciboulette", "persil", "cerfeuil", "estragon", "oseille", "menthe", "ail des ours"], "m": ["saint-jacques", "huître", "sardine", "maquereau"], "c": ["morille"]},
  {"months": "Mai", "v": ["artichaut", "asperge", "blette", "carotte", "concombre", "épinard", "fève", "laitue", "navet", "oignon nouveau", "petit pois", "radis", "roquette"], "f": ["cerise", "fraise", "rhubarbe"], "h": ["cerfeuil", "ciboulette", "estragon", "menthe", "oseille", "persil", "aneth"], "m": ["saint-jacques", "sardine", "maquereau"], "c": ["morille"]},
  {"months": "Juin", "v": ["artichaut", "aubergine", "betterave", "brocoli", "carotte", "chou-fleur", "concombre", "courgette", "fenouil", "fève", "haricot vert", "laitue", "petit pois", "poivron", "radis", "tomate"], "f": ["abricot", "cerise", "fraise", "framboise", "groseille", "melon", "myrtille", "pêche", "rhubarbe"], "h": ["basilic", "coriandre", "menthe", "aneth", "estragon", "persil", "ciboulette", "origan"], "m": ["sardine", "maquereau", "thon"], "c": ["girolle"]},
  {"months": "Juillet", "v": ["aubergine", "betterave", "brocoli", "carotte", "concombre", "courgette", "fenouil", "haricot vert", "laitue", "maïs", "poivron", "radis", "tomate"], "f": ["abricot", "cassis", "cerise", "framboise", "groseille", "melon", "mirabelle", "myrtille", "nectarine", "pastèque", "pêche", "prune"], "h": ["basilic", "coriandre", "menthe", "aneth", "estragon", "persil", "ciboulette", "origan", "thym", "romarin"], "m": ["moule", "sardine", "maquereau", "thon"], "c": ["girolle"]},
  {"months": "Août", "v": ["aubergine", "betterave", "blette", "carotte", "concombre", "courgette", "fenouil", "haricot vert", "maïs", "piment", "poivron", "tomate"], "f": ["figue", "framboise", "melon", "mirabelle", "mûre", "nectarine", "pastèque", "pêche", "poire", "prune", "raisin", "reine-claude"], "h": ["basilic", "coriandre", "menthe", "aneth", "persil", "ciboulette", "origan", "thym", "sauge"], "m": ["moule", "sardine", "maquereau", "thon"], "c": ["girolle"]},
  {"months": "Septembre", "v": ["aubergine", "betterave", "brocoli", "carotte", "céleri", "champignon", "chou-fleur", "courge", "courgette", "épinard", "fenouil", "haricot vert", "poireau", "poivron", "potiron", "tomate"], "f": ["figue", "framboise", "mûre", "noix", "pêche", "poire", "pomme", "prune", "raisin"], "h": ["basilic", "coriandre", "persil", "ciboulette", "origan", "thym", "romarin", "sauge", "menthe"], "m": ["huître", "moule", "sardine", "maquereau", "thon"], "c": ["cèpe", "girolle"]},
  {"months": "Octobre", "v": ["betterave", "brocoli", "carotte", "céleri-rave", "champignon", "chou", "chou-fleur", "butternut", "épinard", "fenouil", "mâche", "navet", "panais", "poireau", "potimarron", "potiron", "topinambour"], "f": ["châtaigne", "coing", "noisette", "noix", "poire", "pomme", "raisin"], "h": ["persil", "sauge", "thym", "romarin", "laurier", "ciboulette", "cerfeuil"], "m": ["saint-jacques", "huître", "moule", "sardine", "maquereau"], "c": ["cèpe", "girolle"]},
  {"months": "Novembre", "v": ["betterave", "carotte", "céleri-rave", "chou", "chou-fleur", "courge", "endive", "épinard", "mâche", "navet", "panais", "poireau", "potimarron", "salsifis", "topinambour"], "f": ["châtaigne", "clémentine", "coing", "kiwi", "noix", "poire", "pomme", "raisin"], "h": ["persil", "thym", "romarin", "sauge", "laurier", "ciboulette"], "m": ["saint-jacques", "huître", "moule"], "c": ["cèpe", "truffe noire"]},
  {"months": "Décembre", "v": ["betterave", "carotte", "céleri-rave", "chou de Bruxelles", "chou-fleur", "endive", "épinard", "mâche", "navet", "panais", "poireau", "potimarron", "radis noir", "topinambour"], "f": ["citron", "clémentine", "kiwi", "mandarine", "orange", "pamplemousse", "poire", "pomme"], "h": ["persil", "thym", "romarin", "sauge", "laurier", "ciboulette"], "m": ["saint-jacques", "huître", "moule", "cabillaud"], "c": ["truffe noire"]}
];

/* Produit → icône (les produits absents prennent l'icône « feuille ») */
const ICMAP = {
  "tomate": "tomate",
  "aubergine": "aubergine",
  "carotte": "carotte",
  "poireau": "poireau",
  "betterave": "betterave",
  "potimarron": "courge",
  "butternut": "courge",
  "potiron": "courge",
  "courge": "courge",
  "poivron": "poivron",
  "champignon": "champignon",
  "chou-fleur": "chou-fleur",
  "oignon nouveau": "oignon",
  "pomme": "pomme",
  "poire": "poire",
  "citron": "citron",
  "orange": "orange",
  "clémentine": "clementine",
  "mandarine": "clementine",
  "pamplemousse": "pamplemousse",
  "fraise": "fraise",
  "cerise": "cerise",
  "raisin": "raisin",
  "radis": "radis",
  "radis noir": "radis",
  "navet": "navet",
  "petit pois": "petit-pois",
  "fève": "petit-pois",
  "courgette": "courgette",
  "concombre": "concombre",
  "artichaut": "artichaut",
  "figue": "figue",
  "pêche": "peche",
  "abricot": "peche",
  "nectarine": "peche",
  "melon": "melon",
  "pastèque": "pasteque",
  "chou blanc": "chou",
  "chou rouge": "chou",
  "chou frisé": "chou",
  "chou de Bruxelles": "chou",
  "chou": "chou",
  "haricot vert": "haricot",
  "framboise": "framboise",
  "myrtille": "myrtille",
  "prune": "prune",
  "mirabelle": "prune",
  "reine-claude": "prune",
  "blette": "blette",
  "maïs": "mais",
  "épinard": "blette",
  "laitue": "blette",
  "brocoli": "brocoli",
  "fenouil": "fenouil",
  "asperge": "asperge",
  "kiwi": "kiwi",
  "groseille": "groseille",
  "cassis": "groseille",
  "mûre": "mure",
  "noix": "noix",
  "noisette": "noix",
  "châtaigne": "chataigne",
  "endive": "endive",
  "rhubarbe": "rhubarbe",
  "panais": "panais",
  "topinambour": "topinambour",
  "céleri-rave": "topinambour",
  "salsifis": "panais",
  "coing": "poire",
  "céleri": "feuille",
  "mâche": "feuille",
  "roquette": "feuille",
  "piment": "poivron",
  "saint-jacques": "coquille",
  "moule": "moule",
  "huître": "huitre",
  "sardine": "poisson",
  "maquereau": "poisson",
  "thon": "poisson",
  "cabillaud": "poisson",
  "truffe noire": "truffe",
  "morille": "champignon",
  "girolle": "champignon",
  "cèpe": "champignon",
  "coriandre": "herbe",
  "thym": "herbe",
  "origan": "herbe",
  "basilic": "herbe",
  "menthe": "herbe",
  "cerfeuil": "herbe",
  "ciboulette": "herbe",
  "estragon": "herbe",
  "romarin": "herbe",
  "aneth": "herbe",
  "oseille": "herbe",
  "persil": "herbe",
  "ail des ours": "herbe",
  "sauge": "herbe",
  "laurier": "herbe"
};

/* Icônes dessinées (SVG) */
const ICO = {
  "tomate": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 28C9 17 19 13 24 14C30 13 40 18 39 29C38 38 30 42 24 41C16 42 8 37 9 28Z\" fill=\"#ef5a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 28C9 17 19 13 24 14C30 13 40 18 39 29C38 38 30 42 24 41C16 42 8 37 9 28Z\"/><path d=\"M24 14L19 9M24 14L24 8M24 14L30 10M22 15L18 17M26 15L30 17\"/></g></svg>",
  "aubergine": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M15 14C8 24 9 38 20 42C31 45 39 31 34 18C32 13 27 12 24 13Z\" fill=\"#7a6aaa\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 14C8 24 9 38 20 42C31 45 39 31 34 18C32 13 27 12 24 13Z\"/><path d=\"M24 13C24 9 22 7 19 7M24 13L30 9\"/></g></svg>",
  "carotte": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M7 41C9 31 30 14 38 12C41 20 22 37 7 41Z\" fill=\"#f4b36a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 41C9 31 30 14 38 12C41 20 22 37 7 41Z\"/><path d=\"M38 12L40 5M38 12L45 9M38 12L43 16M16 30L20 28M24 22L28 20\"/></g></svg>",
  "poireau": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M19 44C18 34 18 27 20 22L28 22C30 27 30 34 29 44Z\" fill=\"#f3ead2\"/><path d=\"M20 22C13 15 13 8 17 5C21 8 22 15 22 22Z\" fill=\"#3f8a4a\"/><path d=\"M26 22C26 14 28 8 32 5C36 8 35 15 28 22Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 44C18 34 18 27 20 22L28 22C30 27 30 34 29 44Z\"/><path d=\"M20 22C13 15 13 8 17 5C21 8 22 15 22 22Z\"/><path d=\"M26 22C26 14 28 8 32 5C36 8 35 15 28 22Z\"/></g></svg>",
  "betterave": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 42C14 42 8 34 12 26C16 19 33 19 36 26C40 34 34 42 24 42Z\" fill=\"#c47aa8\"/><path d=\"M24 22C20 14 18 10 13 8C14 15 18 20 24 22Z\" fill=\"#8fcf5a\"/><path d=\"M25 22C26 14 29 10 34 9C33 16 29 20 25 22Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 42C14 42 8 34 12 26C16 19 33 19 36 26C40 34 34 42 24 42Z\"/><path d=\"M24 42L25 47\"/><path d=\"M24 22C20 14 18 10 13 8C14 15 18 20 24 22Z\"/><path d=\"M25 22C26 14 29 10 34 9C33 16 29 20 25 22Z\"/></g></svg>",
  "courge": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M7 31C7 21 16 17 24 18C32 17 41 21 41 31C41 39 33 42 24 42C15 42 7 39 7 31Z\" fill=\"#f4b36a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 31C7 21 16 17 24 18C32 17 41 21 41 31C41 39 33 42 24 42C15 42 7 39 7 31Z\"/><path d=\"M24 18C19 25 19 36 24 42M15 20C10 27 11 37 17 41M33 20C38 27 37 37 31 41\"/><path d=\"M24 18L24 12L29 10\"/></g></svg>",
  "poivron": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M11 21C9 33 14 42 24 42C34 42 39 33 37 21C32 16 28 19 24 17C20 19 16 16 11 21Z\" fill=\"#ef5a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 21C9 33 14 42 24 42C34 42 39 33 37 21C32 16 28 19 24 17C20 19 16 16 11 21Z\"/><path d=\"M24 17L24 10L29 8M18 22C16 30 18 36 21 40M30 22C32 30 30 36 27 40\"/></g></svg>",
  "champignon": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M7 27C7 14 17 8 24 8C32 8 41 14 41 27Z\" fill=\"#f3ead2\"/><path d=\"M19 27C20 34 19 40 20 43L28 43C29 40 28 34 29 27Z\" fill=\"#e8dccb\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 27C7 14 17 8 24 8C32 8 41 14 41 27Z\"/><path d=\"M19 27C20 34 19 40 20 43L28 43C29 40 28 34 29 27Z\"/></g></svg>",
  "chou-fleur": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 29C3 25 7 16 14 16C16 9 27 8 30 14C37 12 43 18 38 24C43 30 36 34 32 32L16 32C12 35 7 33 9 29Z\" fill=\"#f3ead2\"/><path d=\"M14 32C9 38 18 45 24 45C31 45 39 38 34 32Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 29C3 25 7 16 14 16C16 9 27 8 30 14C37 12 43 18 38 24C43 30 36 34 32 32L16 32C12 35 7 33 9 29Z\"/><path d=\"M14 32C9 38 18 45 24 45C31 45 39 38 34 32Z\"/><path d=\"M17 20C20 19 21 22 20 24M28 18C31 17 33 20 31 23\"/></g></svg>",
  "oignon": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 8C26 15 38 19 38 30C38 38 31 42 24 42C17 42 10 38 10 30C10 19 22 15 24 8Z\" fill=\"#d98a8a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 8C26 15 38 19 38 30C38 38 31 42 24 42C17 42 10 38 10 30C10 19 22 15 24 8Z\"/><path d=\"M24 11C17 21 17 36 24 42M24 11C31 21 31 36 24 42\"/></g></svg>",
  "pomme": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 17C18 12 8 16 9 28C10 38 18 44 24 41C30 44 38 38 39 28C40 16 30 12 24 17Z\" fill=\"#ef5a4a\"/><path d=\"M26 12C30 7 36 8 36 8C34 13 29 14 26 12Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 17C18 12 8 16 9 28C10 38 18 44 24 41C30 44 38 38 39 28C40 16 30 12 24 17Z\"/><path d=\"M24 17C24 13 25 10 27 7\"/><path d=\"M26 12C30 7 36 8 36 8C34 13 29 14 26 12Z\"/></g></svg>",
  "poire": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 12C29 12 28 18 31 24C39 30 38 43 24 43C10 43 9 30 17 24C20 18 19 12 24 12Z\" fill=\"#b9d36a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 12C29 12 28 18 31 24C39 30 38 43 24 43C10 43 9 30 17 24C20 18 19 12 24 12Z\"/><path d=\"M24 12C24 9 25 7 27 6\"/></g></svg>",
  "citron": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M5 25C9 16 18 14 24 14C30 14 39 16 43 25C39 33 30 35 24 35C18 35 9 33 5 25Z\" fill=\"#f3dc5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 25C9 16 18 14 24 14C30 14 39 16 43 25C39 33 30 35 24 35C18 35 9 33 5 25Z\"/><path d=\"M5 25L2 25M43 25L46 25\"/></g></svg>",
  "orange": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\" fill=\"#f59a3a\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\"/></g></svg>",
  "fraise": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 18C9 14 38 14 39 18C38 30 30 42 24 43C18 42 10 30 9 18Z\" fill=\"#ef5a4a\"/><path d=\"M10 17C15 12 33 12 38 17C32 20 16 20 10 17Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18C9 14 38 14 39 18C38 30 30 42 24 43C18 42 10 30 9 18Z\"/><path d=\"M10 17C15 12 33 12 38 17C32 20 16 20 10 17Z\"/><path d=\"M17 25L18 27M24 26L25 28M30 25L31 27M21 33L22 35M27 33L28 35\"/></g></svg>",
  "cerise": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M6 33C6 27 11 24 15 24C20 24 24 28 23 34C22 40 16 42 12 41C8 40 6 37 6 33Z\" fill=\"#ef5a4a\"/><path d=\"M26 33C26 27 31 24 35 24C40 24 44 28 43 34C42 40 36 42 32 41C28 40 26 37 26 33Z\" fill=\"#ef5a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 33C6 27 11 24 15 24C20 24 24 28 23 34C22 40 16 42 12 41C8 40 6 37 6 33Z\"/><path d=\"M26 33C26 27 31 24 35 24C40 24 44 28 43 34C42 40 36 42 32 41C28 40 26 37 26 33Z\"/><path d=\"M15 24C16 17 20 10 28 7M35 24C33 17 30 11 28 7\"/></g></svg>",
  "raisin": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M12 14C12 10 18 10 18 14C18 18 12 18 12 14Z\" fill=\"#7a6aaa\"/><path d=\"M20 14C20 10 26 10 26 14C26 18 20 18 20 14Z\" fill=\"#7a6aaa\"/><path d=\"M28 14C28 10 34 10 34 14C34 18 28 18 28 14Z\" fill=\"#7a6aaa\"/><path d=\"M15 24C15 20 21 20 21 24C21 28 15 28 15 24Z\" fill=\"#7a6aaa\"/><path d=\"M24 24C24 20 30 20 30 24C30 28 24 28 24 24Z\" fill=\"#7a6aaa\"/><path d=\"M19 34C19 30 25 30 25 34C25 38 19 38 19 34Z\" fill=\"#7a6aaa\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 14C12 10 18 10 18 14C18 18 12 18 12 14Z\"/><path d=\"M20 14C20 10 26 10 26 14C26 18 20 18 20 14Z\"/><path d=\"M28 14C28 10 34 10 34 14C34 18 28 18 28 14Z\"/><path d=\"M15 24C15 20 21 20 21 24C21 28 15 28 15 24Z\"/><path d=\"M24 24C24 20 30 20 30 24C30 28 24 28 24 24Z\"/><path d=\"M19 34C19 30 25 30 25 34C25 38 19 38 19 34Z\"/><path d=\"M22 9L22 4\"/></g></svg>",
  "radis": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 43C14 40 10 30 14 24C18 19 30 19 34 24C38 30 34 40 24 43Z\" fill=\"#e8607a\"/><path d=\"M24 21C20 14 17 11 12 10C14 16 18 20 24 21Z\" fill=\"#8fcf5a\"/><path d=\"M25 21C26 14 29 11 34 10C33 16 29 20 25 21Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43C14 40 10 30 14 24C18 19 30 19 34 24C38 30 34 40 24 43Z\"/><path d=\"M24 40L24 47\"/><path d=\"M24 21C20 14 17 11 12 10C14 16 18 20 24 21Z\"/><path d=\"M25 21C26 14 29 11 34 10C33 16 29 20 25 21Z\"/></g></svg>",
  "navet": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 43C14 41 9 31 13 25C17 20 31 20 35 25C39 31 34 41 24 43Z\" fill=\"#f3ead2\"/><path d=\"M14 24C20 18 30 18 34 24C30 27 18 27 14 24Z\" fill=\"#b58ac4\"/><path d=\"M24 21C21 14 19 11 14 10C16 16 19 20 24 21Z\" fill=\"#8fcf5a\"/><path d=\"M25 21C27 14 29 11 34 10C32 16 29 20 25 21Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43C14 41 9 31 13 25C17 20 31 20 35 25C39 31 34 41 24 43Z\"/><path d=\"M14 24C20 18 30 18 34 24C30 27 18 27 14 24Z\"/><path d=\"M24 21C21 14 19 11 14 10C16 16 19 20 24 21Z\"/><path d=\"M25 21C27 14 29 11 34 10C32 16 29 20 25 21Z\"/></g></svg>",
  "petit-pois": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M5 30C14 40 35 38 43 20C32 24 14 24 5 30Z\" fill=\"#8fcf5a\"/><path d=\"M14 29C14 27 17 27 17 29C17 31 14 31 14 29Z\" fill=\"#3f8a4a\"/><path d=\"M22 29C22 27 25 27 25 29C25 31 22 31 22 29Z\" fill=\"#3f8a4a\"/><path d=\"M30 27C30 25 33 25 33 27C33 29 30 29 30 27Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 30C14 40 35 38 43 20C32 24 14 24 5 30Z\"/><path d=\"M14 29C14 27 17 27 17 29C17 31 14 31 14 29Z\"/><path d=\"M22 29C22 27 25 27 25 29C25 31 22 31 22 29Z\"/><path d=\"M30 27C30 25 33 25 33 27C33 29 30 29 30 27Z\"/></g></svg>",
  "courgette": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M6 40C8 32 28 12 37 10C41 12 40 18 38 22C28 32 14 42 6 40Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 40C8 32 28 12 37 10C41 12 40 18 38 22C28 32 14 42 6 40Z\"/><path d=\"M37 10C38 6 41 5 44 6M16 33L20 30M24 26L28 23\"/></g></svg>",
  "concombre": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M6 38C8 30 28 10 36 9C41 11 40 17 38 21C28 31 14 41 6 38Z\" fill=\"#7cc06a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 38C8 30 28 10 36 9C41 11 40 17 38 21C28 31 14 41 6 38Z\"/><path d=\"M14 31L16 33M22 24L24 26M30 17L32 19\"/></g></svg>",
  "artichaut": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M12 26C10 38 17 44 24 44C31 44 38 38 36 26C32 22 16 22 12 26Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 26C10 38 17 44 24 44C31 44 38 38 36 26C32 22 16 22 12 26Z\"/><path d=\"M24 44L24 22M17 42C14 36 15 28 19 24M31 42C34 36 33 28 29 24\"/><path d=\"M24 22L24 12\"/></g></svg>",
  "figue": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 9C28 15 40 22 38 33C36 42 28 44 24 44C20 44 12 42 10 33C8 22 20 15 24 9Z\" fill=\"#7a6aaa\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 9C28 15 40 22 38 33C36 42 28 44 24 44C20 44 12 42 10 33C8 22 20 15 24 9Z\"/><path d=\"M24 9L24 5M24 14C20 24 20 36 24 44\"/></g></svg>",
  "peche": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 27C8 17 16 12 24 12C32 12 40 17 40 27C40 37 32 43 24 43C16 43 8 37 8 27Z\" fill=\"#f6a35c\"/><path d=\"M24 12C26 8 31 7 33 8C31 12 27 13 24 12Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 27C8 17 16 12 24 12C32 12 40 17 40 27C40 37 32 43 24 43C16 43 8 37 8 27Z\"/><path d=\"M24 12C20 20 20 36 24 43\"/><path d=\"M24 12C26 8 31 7 33 8C31 12 27 13 24 12Z\"/></g></svg>",
  "melon": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M7 26C7 16 15 10 24 10C33 10 41 16 41 26C41 36 33 42 24 42C15 42 7 36 7 26Z\" fill=\"#bfe08a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 26C7 16 15 10 24 10C33 10 41 16 41 26C41 36 33 42 24 42C15 42 7 36 7 26Z\"/><path d=\"M24 10C19 18 19 34 24 42M15 12C11 20 11 33 15 40M33 12C37 20 37 33 33 40\"/></g></svg>",
  "pasteque": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M4 22C8 36 40 36 44 22Z\" fill=\"#ef5a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 22C8 36 40 36 44 22Z\"/><path d=\"M4 22C8 40 40 40 44 22\"/><path d=\"M4 22L44 22\"/><path d=\"M16 27L17 29M24 29L25 31M32 27L33 29\"/></g></svg>",
  "chou": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 28C8 17 16 10 24 10C32 10 40 17 40 28C40 38 32 43 24 43C16 43 8 38 8 28Z\" fill=\"#a9d67a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 28C8 17 16 10 24 10C32 10 40 17 40 28C40 38 32 43 24 43C16 43 8 38 8 28Z\"/><path d=\"M24 10C19 18 19 34 24 43M24 10C30 16 34 28 28 42M24 10C16 17 14 30 20 42\"/></g></svg>",
  "haricot": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 40C16 38 26 30 34 8C38 12 36 22 28 32C22 40 14 44 8 40Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 40C16 38 26 30 34 8C38 12 36 22 28 32C22 40 14 44 8 40Z\"/><path d=\"M34 8L37 4\"/></g></svg>",
  "framboise": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 12C16 12 11 18 12 26C13 35 19 43 24 43C29 43 35 35 36 26C37 18 32 12 24 12Z\" fill=\"#e8607a\"/><path d=\"M24 12C20 9 17 9 15 10C18 13 21 13 24 12Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 12C16 12 11 18 12 26C13 35 19 43 24 43C29 43 35 35 36 26C37 18 32 12 24 12Z\"/><path d=\"M18 20L19 22M26 19L27 21M21 28L22 30M29 27L30 29M24 35L25 37\"/><path d=\"M24 12C20 9 17 9 15 10C18 13 21 13 24 12Z\"/></g></svg>",
  "myrtille": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 28C8 21 14 17 20 18C26 19 30 24 29 31C28 38 21 41 15 39C10 37 8 33 8 28Z\" fill=\"#5a6fb5\"/><path d=\"M26 24C26 18 31 15 36 16C41 17 43 23 41 29C39 35 33 37 29 35C25 33 26 28 26 24Z\" fill=\"#5a6fb5\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 28C8 21 14 17 20 18C26 19 30 24 29 31C28 38 21 41 15 39C10 37 8 33 8 28Z\"/><path d=\"M26 24C26 18 31 15 36 16C41 17 43 23 41 29C39 35 33 37 29 35C25 33 26 28 26 24Z\"/><path d=\"M16 24L18 26M35 24L37 26\"/></g></svg>",
  "prune": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 27C9 17 17 11 25 12C33 13 40 20 39 29C38 38 30 43 22 42C14 41 9 35 9 27Z\" fill=\"#7a6aaa\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 27C9 17 17 11 25 12C33 13 40 20 39 29C38 38 30 43 22 42C14 41 9 35 9 27Z\"/><path d=\"M25 12C23 8 24 6 26 5M25 12C20 22 20 34 23 42\"/></g></svg>",
  "blette": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 18C8 8 20 4 24 6C28 4 40 8 40 18C40 24 34 26 24 26C14 26 8 24 8 18Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 44L22 22M26 44L26 22\"/><path d=\"M8 18C8 8 20 4 24 6C28 4 40 8 40 18C40 24 34 26 24 26C14 26 8 24 8 18Z\"/><path d=\"M24 6L24 26M24 12L16 16M24 12L32 16\"/></g></svg>",
  "mais": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M18 44C14 36 14 18 24 6C34 18 34 36 30 44Z\" fill=\"#f3d96b\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 44C14 36 14 18 24 6C34 18 34 36 30 44Z\"/><path d=\"M24 8L24 44M18 18L30 18M16 28L32 28M17 37L31 37\"/><path d=\"M18 44C8 40 8 28 14 20M30 44C40 40 40 28 34 20\"/></g></svg>",
  "brocoli": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 26C3 20 8 12 15 14C17 7 29 7 31 13C38 11 44 18 39 25C38 29 32 29 30 28L18 28C13 30 10 29 8 26Z\" fill=\"#3f8a4a\"/><path d=\"M21 28L20 43L28 43L27 28Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 26C3 20 8 12 15 14C17 7 29 7 31 13C38 11 44 18 39 25C38 29 32 29 30 28L18 28C13 30 10 29 8 26Z\"/><path d=\"M21 28L20 43L28 43L27 28Z\"/><path d=\"M20 36L14 32M28 36L34 32\"/></g></svg>",
  "fenouil": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 40C12 40 8 32 12 25C16 20 32 20 36 25C40 32 36 40 24 40Z\" fill=\"#f3ead2\"/><path d=\"M24 22L24 8M24 22L16 10M24 22L32 10M24 13L20 6M24 13L28 6\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 40C12 40 8 32 12 25C16 20 32 20 36 25C40 32 36 40 24 40Z\"/><path d=\"M24 22L24 8M24 22L16 10M24 22L32 10M24 13L20 6M24 13L28 6\"/><path d=\"M24 40L24 44\"/></g></svg>",
  "asperge": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M10 44L14 12C18 8 22 12 22 16L18 44Z\" fill=\"#8fcf5a\"/><path d=\"M24 44L28 14C32 10 36 14 35 18L30 44Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 44L14 12C18 8 22 12 22 16L18 44Z\"/><path d=\"M24 44L28 14C32 10 36 14 35 18L30 44Z\"/><path d=\"M13 20L18 22M27 22L32 24\"/></g></svg>",
  "kiwi": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 26C8 16 16 10 24 10C32 10 40 16 40 26C40 36 32 42 24 42C16 42 8 36 8 26Z\" fill=\"#9bd05a\"/><path d=\"M24 18C20 18 16 21 16 26C16 31 20 35 24 35C28 35 32 31 32 26C32 21 28 18 24 18Z\" fill=\"#f1f0c8\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 26C8 16 16 10 24 10C32 10 40 16 40 26C40 36 32 42 24 42C16 42 8 36 8 26Z\"/><path d=\"M24 18C20 18 16 21 16 26C16 31 20 35 24 35C28 35 32 31 32 26C32 21 28 18 24 18Z\"/><path d=\"M24 22L24 30M20 26L28 26\"/></g></svg>",
  "groseille": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M12 22C12 18 18 18 18 22C18 26 12 26 12 22Z\" fill=\"#ef5a4a\"/><path d=\"M22 22C22 18 28 18 28 22C28 26 22 26 22 22Z\" fill=\"#ef5a4a\"/><path d=\"M32 22C32 18 38 18 38 22C38 26 32 26 32 22Z\" fill=\"#ef5a4a\"/><path d=\"M17 33C17 29 23 29 23 33C23 37 17 37 17 33Z\" fill=\"#ef5a4a\"/><path d=\"M27 33C27 29 33 29 33 33C33 37 27 37 27 33Z\" fill=\"#ef5a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22C12 18 18 18 18 22C18 26 12 26 12 22Z\"/><path d=\"M22 22C22 18 28 18 28 22C28 26 22 26 22 22Z\"/><path d=\"M32 22C32 18 38 18 38 22C38 26 32 26 32 22Z\"/><path d=\"M17 33C17 29 23 29 23 33C23 37 17 37 17 33Z\"/><path d=\"M27 33C27 29 33 29 33 33C33 37 27 37 27 33Z\"/><path d=\"M24 6L24 14M24 14L15 20M24 14L35 20\"/></g></svg>",
  "mure": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M10 30C10 22 16 18 22 20C28 18 36 22 36 30C36 38 30 42 23 42C16 42 10 38 10 30Z\" fill=\"#4a3a6a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 30C10 22 16 18 22 20C28 18 36 22 36 30C36 38 30 42 23 42C16 42 10 38 10 30Z\"/><path d=\"M18 28L19 30M24 26L25 28M29 31L30 33M20 36L21 38M26 36L27 38\"/><path d=\"M23 20L24 12L30 10\"/></g></svg>",
  "noix": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 28C8 17 16 11 24 11C32 11 40 17 40 28C40 37 32 42 24 42C16 42 8 37 8 28Z\" fill=\"#c9a070\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 28C8 17 16 11 24 11C32 11 40 17 40 28C40 37 32 42 24 42C16 42 8 37 8 28Z\"/><path d=\"M24 11C20 20 20 32 24 42M16 18C20 22 20 30 16 35M32 18C28 22 28 30 32 35\"/></g></svg>",
  "chataigne": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 30C9 20 17 14 24 14C31 14 39 20 39 30C39 39 31 43 24 43C17 43 9 39 9 30Z\" fill=\"#a8653a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 30C9 20 17 14 24 14C31 14 39 20 39 30C39 39 31 43 24 43C17 43 9 39 9 30Z\"/><path d=\"M24 14L24 8M16 17L13 13M32 17L35 13M12 28L7 28M36 28L41 28\"/><path d=\"M18 24C21 22 27 22 30 24\"/></g></svg>",
  "endive": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M18 44C12 34 14 18 24 6C34 18 36 34 30 44Z\" fill=\"#eef0c0\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 44C12 34 14 18 24 6C34 18 36 34 30 44Z\"/><path d=\"M24 8C21 20 21 34 24 44M19 20C17 28 18 36 20 42M29 20C31 28 30 36 28 42\"/></g></svg>",
  "rhubarbe": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M12 44L16 18L20 18L18 44Z\" fill=\"#e8607a\"/><path d=\"M22 44L24 14L28 14L27 44Z\" fill=\"#e8607a\"/><path d=\"M32 44L32 18L36 18L35 44Z\" fill=\"#e8607a\"/><path d=\"M10 18C8 8 20 4 24 6C30 4 40 8 38 18C30 20 18 20 10 18Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 44L16 18L20 18L18 44Z\"/><path d=\"M22 44L24 14L28 14L27 44Z\"/><path d=\"M32 44L32 18L36 18L35 44Z\"/><path d=\"M10 18C8 8 20 4 24 6C30 4 40 8 38 18C30 20 18 20 10 18Z\"/></g></svg>",
  "panais": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 38C9 30 20 14 29 11C33 11 34 17 31 22C26 31 16 42 11 41C9 40 9 39 9 38Z\" fill=\"#f3ead2\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 38C9 30 20 14 29 11C33 11 34 17 31 22C26 31 16 42 11 41C9 40 9 39 9 38Z\"/><path d=\"M29 11C30 6 33 4 36 5M29 11L35 8\"/></g></svg>",
  "topinambour": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 30C8 22 14 20 18 18C22 14 30 14 34 18C40 20 42 28 38 34C34 42 24 44 18 40C12 38 8 36 8 30Z\" fill=\"#c9a070\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 30C8 22 14 20 18 18C22 14 30 14 34 18C40 20 42 28 38 34C34 42 24 44 18 40C12 38 8 36 8 30Z\"/><path d=\"M16 24L22 26M26 22L32 25M20 34L28 33\"/></g></svg>",
  "feuille": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M10 40C8 24 20 8 40 8C40 28 28 42 10 40Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 40C8 24 20 8 40 8C40 28 28 42 10 40Z\"/><path d=\"M10 40C18 30 26 22 36 14M20 30L20 22M26 25L32 27\"/></g></svg>",
  "coquille": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 40C10 38 4 26 8 16C16 10 32 10 40 16C44 26 38 38 24 40Z\" fill=\"#f4c3a0\"/><path d=\"M18 40L30 40L28 44L20 44Z\" fill=\"#e0b090\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 40C10 38 4 26 8 16C16 10 32 10 40 16C44 26 38 38 24 40Z\"/><path d=\"M24 40L24 14M24 40L14 14M24 40L34 14M24 40L8 20M24 40L40 20\"/><path d=\"M18 40L30 40L28 44L20 44Z\"/></g></svg>",
  "moule": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 6C12 10 8 26 14 42C22 44 34 42 36 30C38 20 32 10 24 6Z\" fill=\"#4a4a6a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 6C12 10 8 26 14 42C22 44 34 42 36 30C38 20 32 10 24 6Z\"/><path d=\"M24 6C22 20 22 32 20 42M30 12C28 22 28 32 27 42M17 12C16 22 16 32 15 40\"/></g></svg>",
  "huitre": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 26C6 16 14 8 26 9C38 10 44 20 40 30C36 40 22 42 14 38C10 36 9 31 8 26Z\" fill=\"#c9c2b0\"/><path d=\"M14 24C16 16 24 14 30 17C35 20 35 28 29 31C22 34 14 32 14 24Z\" fill=\"#efe9da\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 26C6 16 14 8 26 9C38 10 44 20 40 30C36 40 22 42 14 38C10 36 9 31 8 26Z\"/><path d=\"M14 24C16 16 24 14 30 17C35 20 35 28 29 31C22 34 14 32 14 24Z\"/><path d=\"M12 20C16 14 22 12 28 12\"/></g></svg>",
  "poisson": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M5 24C12 12 28 10 36 24C28 38 12 36 5 24Z\" fill=\"#8fb7d6\"/><path d=\"M36 24L45 15L45 33Z\" fill=\"#8fb7d6\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 24C12 12 28 10 36 24C28 38 12 36 5 24Z\"/><path d=\"M36 24L45 15L45 33Z\"/><path d=\"M12 22L12 22\"/><path d=\"M16 18C19 22 19 26 16 30\"/></g></svg>",
  "herbe": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M24 36C16 36 12 30 12 24C20 24 24 30 24 36Z\" fill=\"#8fcf5a\"/><path d=\"M24 28C32 28 36 22 36 16C28 16 24 22 24 28Z\" fill=\"#3f8a4a\"/><path d=\"M24 18C20 16 18 12 18 8C22 8 25 12 24 18Z\" fill=\"#8fcf5a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 44L24 12\"/><path d=\"M24 36C16 36 12 30 12 24C20 24 24 30 24 36Z\"/><path d=\"M24 28C32 28 36 22 36 16C28 16 24 22 24 28Z\"/><path d=\"M24 18C20 16 18 12 18 8C22 8 25 12 24 18Z\"/></g></svg>",
  "truffe": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M8 28C8 18 16 12 24 12C32 12 40 18 40 28C40 37 32 42 24 42C16 42 8 37 8 28Z\" fill=\"#5a4a3a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 28C8 18 16 12 24 12C32 12 40 18 40 28C40 37 32 42 24 42C16 42 8 37 8 28Z\"/><path d=\"M16 22L20 24M26 20L30 23M18 32L23 33M28 31L33 33\"/></g></svg>",
  "clementine": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\" fill=\"#f59a3a\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\"/></g></svg>",
  "pamplemousse": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g opacity=\".92\" transform=\"translate(1.6 1.6)\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\" fill=\"#f59a3a\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\" fill=\"#3f8a4a\"/></g><g fill=\"none\" stroke=\"#3b2616\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 26C9 16 16 11 24 11C32 11 39 16 39 26C39 36 32 42 24 42C16 42 9 36 9 26Z\"/><path d=\"M24 11L24 8M24 11C27 7 32 7 33 8C31 11 27 12 24 11Z\"/></g></svg>"
};

/* Cuissons. Les temps sont des repères : le thermomètre à sonde (température à cœur) fait foi.
   Pour le calculateur : min = minutes par kg, plus = minutes fixes à ajouter, mini = temps minimum. */
const CUISSON = {
  viande: {
    intro: "Rôtis au four préchauffé. Sors la viande du frigo 1 h avant, sale-la, et laisse-la reposer sous une feuille d'aluminium après cuisson : au moins 10 min, la moitié du temps de cuisson pour les gros morceaux.",
    items: [
      {nom:"Rôti de bœuf", four:"240 °C 10 min, puis 210 °C", cuissons:[
        {c:"Bleu", min:15, coeur:"45–50 °C"}, {c:"Saignant", min:20, coeur:"50–55 °C"}, {c:"À point", min:30, coeur:"58–60 °C"}]},
      {nom:"Côte de bœuf", four:"Poêle 3 min par face, puis four 200 °C", cuissons:[
        {c:"Saignant", min:12, coeur:"50–55 °C"}, {c:"À point", min:18, coeur:"58–60 °C"}]},
      {nom:"Gigot d'agneau", four:"200 °C", cuissons:[
        {c:"Rosé", min:30, coeur:"58–60 °C"}, {c:"À point", min:40, coeur:"65 °C"}]},
      {nom:"Épaule d'agneau confite", four:"150 °C, couverte", cuissons:[
        {c:"Fondante", min:180, mini:240, coeur:"La viande se détache à la cuillère"}]},
      {nom:"Rôti de veau", four:"180 °C", cuissons:[
        {c:"Rosé", min:45, coeur:"62–64 °C"}, {c:"À point", min:60, coeur:"68 °C"}]},
      {nom:"Rôti de porc", four:"180 °C", cuissons:[
        {c:"Juste cuit", min:60, coeur:"65–68 °C"}]},
      {nom:"Poulet entier", four:"200 °C", cuissons:[
        {c:"Cuit", min:45, plus:15, coeur:"75 °C dans la cuisse (le jus est clair)"}]},
      {nom:"Canard entier", four:"180 °C", cuissons:[
        {c:"Cuit", min:50, coeur:"70 °C dans la cuisse"}]}
    ],
    poele: [
      ["Steak, entrecôte (2 cm)", "Bleu 1 min par face · saignant 2 min · à point 3 min"],
      ["Magret de canard", "Côté peau 8–10 min à feu moyen (vide la graisse), côté chair 3–4 min, repos 5 min"],
      ["Côtelettes d'agneau", "2 min par face à feu vif"],
      ["Escalope de veau ou de poulet", "3–4 min par face à feu moyen"],
      ["Côte de porc (2 cm)", "4–5 min par face, à cœur 65 °C"]
    ]
  },
  poisson: {
    intro: "Le poisson est cuit quand la chair devient opaque et nacrée et se détache de l'arête. Trop cuit, il sèche en quelques minutes : vérifie tôt. Repère simple : 10 min par 2,5 cm d'épaisseur, quelle que soit la méthode.",
    items: [
      {nom:"Poisson entier (daurade, bar…)", four:"200 °C", cuissons:[
        {c:"Cuit", min:25, mini:18, coeur:"52–55 °C, la nageoire dorsale s'arrache facilement"}]},
      {nom:"Gros poisson entier, en croûte de sel", four:"200 °C", cuissons:[
        {c:"Cuit", min:30, mini:25, coeur:"52–55 °C"}]},
      {nom:"Poché au court-bouillon (entier)", four:"Frémissement, jamais d'ébullition", cuissons:[
        {c:"Cuit", min:15, mini:10, coeur:"52–55 °C"}]}
    ],
    poele: [
      ["Pavé de saumon (3 cm)", "Poêle côté peau 5–6 min, puis 1–2 min côté chair · four 180 °C 12–15 min · à cœur 45–50 °C pour un saumon fondant"],
      ["Filet de poisson blanc (cabillaud, lieu)", "Four 200 °C 10–12 min · poêle 3 min côté peau, 1–2 min de l'autre"],
      ["En papillote", "Four 200 °C, 12–15 min pour un filet, 20–25 min pour un poisson portion"],
      ["À la vapeur", "Filet 8–10 min"],
      ["Thon (mi-cuit)", "1 min par face à feu très vif, le centre reste rouge"],
      ["Saint-jacques", "1 min 30 par face à feu vif, sans les toucher"],
      ["Crevettes crues", "2–3 min, dès qu'elles sont roses et en forme de C"],
      ["Moules", "5–6 min à couvert, jusqu'à ce qu'elles s'ouvrent"]
    ]
  },
  eau: {
    intro: "Dans une grande casserole d'eau bouillante salée (10 g de sel par litre), sauf mention « départ à froid ». Pour garder la couleur verte, plonge les légumes verts dans de l'eau glacée en sortant.",
    rows: [
      ["Pommes de terre entières", "20–25 min", "Départ à froid. La pointe du couteau entre sans résistance"],
      ["Pommes de terre en morceaux", "12–15 min", "Départ à froid"],
      ["Carottes en rondelles", "10–12 min", ""],
      ["Haricots verts", "6–8 min", "Encore un peu croquants"],
      ["Brocoli en fleurettes", "3–4 min", ""],
      ["Chou-fleur en fleurettes", "6–8 min", ""],
      ["Courgettes en rondelles", "3–4 min", ""],
      ["Poireaux en tronçons", "10–12 min", ""],
      ["Asperges vertes", "4–6 min", "Selon la grosseur"],
      ["Asperges blanches", "12–15 min", "Épluchées"],
      ["Petits pois frais", "3–5 min", ""],
      ["Fèves", "2–3 min", "Puis retire la peau"],
      ["Épinards", "1–2 min", "Ou juste tombés à la poêle"],
      ["Artichaut entier", "25–30 min", "Cuit quand une feuille s'arrache facilement"],
      ["Betterave entière", "40–60 min", "Départ à froid, avec la peau"],
      ["Œufs", "", "Voir « Cuire un œuf » plus bas"]
    ]
  },
  four: {
    intro: "Four préchauffé à 200–220 °C. Coupe en morceaux de même taille, enrobe d'huile d'olive et de sel, étale en une seule couche sans entasser (sinon ils cuisent à la vapeur). Retourne à mi-cuisson.",
    rows: [
      ["Pommes de terre en quartiers", "35–45 min", "Bien dorées"],
      ["Patate douce en cubes", "25–30 min", ""],
      ["Carottes en bâtonnets ou entières", "30–35 min", ""],
      ["Courge (butternut, potimarron) en cubes", "25–35 min", "Le potimarron se mange avec la peau"],
      ["Chou-fleur en fleurettes", "25–30 min", "Les bords doivent brunir"],
      ["Chou-fleur entier", "60–75 min", "Blanchi 5 min avant, à 200 °C"],
      ["Brocoli en fleurettes", "15–20 min", ""],
      ["Choux de Bruxelles coupés en deux", "20–25 min", "Face coupée contre la plaque"],
      ["Courgettes en morceaux", "20–25 min", ""],
      ["Aubergines en cubes", "25–30 min", ""],
      ["Aubergines coupées en deux", "40–45 min", "Chair quadrillée, face coupée vers le haut"],
      ["Poivrons en lanières", "25–35 min", ""],
      ["Oignons rouges en quartiers", "30–40 min", ""],
      ["Fenouil en quartiers", "30–35 min", ""],
      ["Tomates cerises", "15–20 min", "Jusqu'à ce qu'elles éclatent"],
      ["Betterave entière en papillote", "60–90 min", "Dans du papier aluminium"],
      ["Panais, topinambours", "30–40 min", ""]
    ]
  }
};
