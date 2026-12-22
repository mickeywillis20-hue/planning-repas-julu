(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   *  Données de base
   * ------------------------------------------------------------------ */

  const STORAGE_KEY = "planning-repas-julu-v1";
  const DEFAULT_PERSONS = 5;
  const MAX_PERSONS = 15;
  const MAX_SAVED_WEEKS = 30;

  const DAYS = [
    { key: "lundi", label: "Lundi" },
    { key: "mardi", label: "Mardi" },
    { key: "mercredi", label: "Mercredi" },
    { key: "jeudi", label: "Jeudi" },
    { key: "vendredi", label: "Vendredi" },
    { key: "samedi", label: "Samedi" },
    { key: "dimanche", label: "Dimanche" }
  ];

  const MEALS = [
    { key: "midi", label: "Midi" },
    { key: "soir", label: "Soir" }
  ];

  // Rayons proposés pour les plats et les articles libres.
  const RAYONS = [
    "Fruits et légumes",
    "Viande et poisson",
    "Crèmerie",
    "Épicerie",
    "Surgelés",
    "Boulangerie",
    "Autres"
  ];

  // Ordre d'affichage dans la liste de courses ("Placard" est ajouté à la fin).
  const GROUP_ORDER = RAYONS.concat(["Placard"]);

  // Rayons proposés pour un article libre ajouté à la liste de courses.
  const EXTRA_RAYONS = [
    "Épicerie",
    "Boulangerie",
    "Fruits et légumes",
    "Viande et poisson",
    "Crèmerie",
    "Surgelés",
    "Autres"
  ];

  const TAGS = [
    { key: "rapide", label: "Rapide" },
    { key: "pas-cher", label: "Pas cher" },
    { key: "vegetarien", label: "Végétarien" },
    { key: "avance", label: "À préparer à l'avance" },
    { key: "surgele", label: "Surgelés" }
  ];

  const TAG_LABELS = {};
  TAGS.forEach(function (t) { TAG_LABELS[t.key] = t.label; });

  const UNITS = {
    g: { s: "g", p: "g" },
    ml: { s: "ml", p: "ml" },
    piece: { s: "pièce", p: "pièces" },
    gousse: { s: "gousse", p: "gousses" },
    tranche: { s: "tranche", p: "tranches" },
    boite: { s: "boîte", p: "boîtes" },
    boite400: { s: "boîte de 400 g", p: "boîtes de 400 g", opt: "boîte 400 g" },
    sachet: { s: "sachet", p: "sachets" },
    rouleau: { s: "rouleau", p: "rouleaux" },
    paquet: { s: "paquet", p: "paquets" },
    bouquet: { s: "bouquet", p: "bouquets" },
    pot: { s: "pot", p: "pots" },
    brique: { s: "brique", p: "briques" }
  };

  const INGREDIENT_RAYONS = {
    // Fruits et légumes
    "Oignons": "Fruits et légumes",
    "Ail": "Fruits et légumes",
    "Carottes": "Fruits et légumes",
    "Courgettes": "Fruits et légumes",
    "Pommes de terre": "Fruits et légumes",
    "Poireaux": "Fruits et légumes",
    "Tomates": "Fruits et légumes",
    "Champignons de Paris": "Fruits et légumes",
    "Salade verte": "Fruits et légumes",
    "Persil frais": "Fruits et légumes",
    "Poivrons": "Fruits et légumes",
    "Citron": "Fruits et légumes",
    "Potiron": "Fruits et légumes",
    "Aubergines": "Fruits et légumes",
    "Basilic frais": "Fruits et légumes",
    "Chou-fleur": "Fruits et légumes",
    "Pommes": "Fruits et légumes",
    // Viande et poisson
    "Viande hachée de bœuf": "Viande et poisson",
    "Poulet fermier": "Viande et poisson",
    "Lardons": "Viande et poisson",
    "Escalopes de dinde": "Viande et poisson",
    "Cuisses de poulet": "Viande et poisson",
    "Steak haché": "Viande et poisson",
    "Jambon": "Viande et poisson",
    "Merguez": "Viande et poisson",
    "Bœuf à braiser": "Viande et poisson",
    "Pavés de saumon": "Viande et poisson",
    "Filets de colin": "Viande et poisson",
    // Crèmerie
    "Lait": "Crèmerie",
    "Beurre": "Crèmerie",
    "Crème fraîche": "Crèmerie",
    "Fromage râpé": "Crèmerie",
    "Parmesan râpé": "Crèmerie",
    "Œufs": "Crèmerie",
    "Emmental en tranches": "Crèmerie",
    "Mozzarella": "Crèmerie",
    "Pâte brisée": "Crèmerie",
    "Pâte à pizza": "Crèmerie",
    "Pâte feuilletée": "Crèmerie",
    "Bûche de chèvre": "Crèmerie",
    // Épicerie
    "Pâtes": "Épicerie",
    "Tomates concassées": "Épicerie",
    "Huile d'olive": "Épicerie",
    "Herbes de Provence": "Épicerie",
    "Bouillon cube": "Épicerie",
    "Pâtes à lasagnes": "Épicerie",
    "Farine": "Épicerie",
    "Riz": "Épicerie",
    "Semoule à couscous": "Épicerie",
    "Thon en conserve": "Épicerie",
    "Vinaigre balsamique": "Épicerie",
    "Coulis de tomate": "Épicerie",
    "Olives noires dénoyautées": "Épicerie",
    "Pois chiches": "Épicerie",
    "Sucre": "Épicerie",
    "Curry": "Épicerie",
    // Surgelés
    "Poisson pané": "Surgelés",
    "Petits pois surgelés": "Surgelés",
    "Haricots verts surgelés": "Surgelés",
    "Épinards surgelés": "Surgelés",
    // Boulangerie
    "Pain de mie": "Boulangerie",
    "Pains burger": "Boulangerie",
    "Baguettes": "Boulangerie"
  };

  // Prix indicatifs (marques distributeur) pour l'unité utilisée dans les plats.
  const PRICES = {
    "Oignons": 0.30,
    "Ail": 0.12,
    "Carottes": 0.0018,
    "Courgettes": 0.0028,
    "Pommes de terre": 0.0015,
    "Poireaux": 0.70,
    "Tomates": 0.50,
    "Champignons de Paris": 0.006,
    "Salade verte": 1.00,
    "Persil frais": 1.00,
    "Poivrons": 0.90,
    "Citron": 0.50,
    "Potiron": 0.002,
    "Aubergines": 1.00,
    "Basilic frais": 1.30,
    "Chou-fleur": 2.00,
    "Pommes": 0.45,
    "Viande hachée de bœuf": 0.013,
    "Poulet fermier": 7.50,
    "Lardons": 0.011,
    "Escalopes de dinde": 0.011,
    "Cuisses de poulet": 1.50,
    "Steak haché": 1.30,
    "Jambon": 0.55,
    "Merguez": 0.70,
    "Bœuf à braiser": 0.016,
    "Pavés de saumon": 0.020,
    "Filets de colin": 0.014,
    "Lait": 0.001,
    "Beurre": 0.009,
    "Crème fraîche": 0.0035,
    "Fromage râpé": 0.009,
    "Parmesan râpé": 0.016,
    "Œufs": 0.30,
    "Emmental en tranches": 0.35,
    "Mozzarella": 0.90,
    "Pâte brisée": 1.30,
    "Pâte à pizza": 1.20,
    "Pâte feuilletée": 1.40,
    "Bûche de chèvre": 2.20,
    "Pâtes": 0.0017,
    "Tomates concassées": 1.00,
    "Huile d'olive": 0.008,
    "Herbes de Provence": 0.08,
    "Bouillon cube": 0.20,
    "Pâtes à lasagnes": 1.50,
    "Farine": 0.001,
    "Riz": 0.002,
    "Semoule à couscous": 0.0022,
    "Thon en conserve": 1.20,
    "Vinaigre balsamique": 0.006,
    "Coulis de tomate": 0.002,
    "Olives noires dénoyautées": 1.00,
    "Pois chiches": 0.90,
    "Sucre": 0.0012,
    "Curry": 0.015,
    "Poisson pané": 0.65,
    "Petits pois surgelés": 0.0028,
    "Haricots verts surgelés": 0.003,
    "Épinards surgelés": 0.003,
    "Pain de mie": 1.30,
    "Pains burger": 0.45,
    "Baguettes": 1.00
  };

  // Produits de base présents dans le placard au départ.
  const DEFAULT_PANTRY = ["Sel", "Poivre", "Huile d'olive", "Farine", "Herbes de Provence"];

  function ing(name, qty, unit) {
    const rayon = INGREDIENT_RAYONS[name];
    if (!rayon) throw new Error("Ingrédient sans rayon : " + name);
    if (!UNITS[unit]) throw new Error("Unité inconnue : " + unit);
    return { name: name, qty: qty, unit: unit, rayon: rayon };
  }

  // Quantités de base pour 5 personnes.
  const DEFAULT_DISHES = [
    { id: "d01", name: "Pâtes bolognaise", tags: ["pas-cher"], minutes: 30,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Viande hachée de bœuf", 500, "g"), ing("Tomates concassées", 2, "boite400"),
        ing("Oignons", 2, "piece"), ing("Carottes", 200, "g"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Éplucher et émincer les oignons, les carottes et l'ail.",
        "Faire revenir la viande hachée dans l'huile d'olive, puis ajouter les légumes.",
        "Ajouter les tomates concassées, saler, poivrer et laisser mijoter 20 minutes.",
        "Cuire les pâtes selon le paquet, les égoutter et les mélanger à la sauce."
      ] },
    { id: "d02", name: "Hachis parmentier", tags: ["pas-cher", "avance"], minutes: 45,
      ingredients: [
        ing("Pommes de terre", 1000, "g"), ing("Viande hachée de bœuf", 500, "g"), ing("Oignons", 2, "piece"),
        ing("Ail", 1, "gousse"), ing("Lait", 200, "ml"), ing("Beurre", 50, "g"), ing("Fromage râpé", 100, "g")
      ],
      steps: [
        "Éplucher et couper les pommes de terre, puis les faire cuire 20 minutes dans l'eau salée.",
        "Faire revenir les oignons et l'ail, ajouter la viande hachée et laisser cuire 10 minutes.",
        "Écraser les pommes de terre avec le lait et le beurre.",
        "Dans un plat, étaler la viande puis la purée, parsemer de fromage râpé.",
        "Passer 20 minutes au four à 200 °C."
      ] },
    { id: "d03", name: "Poulet rôti et pommes de terre", tags: ["avance"], minutes: 75,
      ingredients: [
        ing("Poulet fermier", 1, "piece"), ing("Pommes de terre", 1000, "g"), ing("Ail", 3, "gousse"),
        ing("Huile d'olive", 40, "ml"), ing("Herbes de Provence", 10, "g"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Déposer le poulet dans un plat, l'arroser d'huile d'olive, ajouter l'ail et les herbes.",
        "Entourer de pommes de terre coupées en morceaux et de noisettes de beurre.",
        "Enfourner 1 heure en arrosant toutes les 20 minutes."
      ] },
    { id: "d04", name: "Gratin de courgettes", tags: ["vegetarien", "rapide"], minutes: 40,
      ingredients: [
        ing("Courgettes", 1000, "g"), ing("Crème fraîche", 200, "ml"), ing("Œufs", 3, "piece"),
        ing("Fromage râpé", 100, "g"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Laver et râper les courgettes, puis les faire revenir 10 minutes à la poêle avec l'ail et l'huile d'olive.",
        "Battre les œufs avec la crème fraîche.",
        "Mélanger les courgettes, les œufs et le fromage râpé.",
        "Verser dans un plat et cuire 25 minutes au four à 200 °C."
      ] },
    { id: "d05", name: "Soupe de légumes", tags: ["pas-cher", "vegetarien"], minutes: 35,
      ingredients: [
        ing("Carottes", 500, "g"), ing("Pommes de terre", 400, "g"), ing("Poireaux", 2, "piece"),
        ing("Oignons", 1, "piece"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Éplucher et couper tous les légumes en morceaux.",
        "Les mettre dans une grande casserole avec 1,5 litre d'eau et les bouillons cubes.",
        "Faire cuire 25 minutes à petits bouillons.",
        "Ajouter le beurre et mixer la soupe."
      ] },
    { id: "d06", name: "Spaghetti carbonara", tags: ["rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Lardons", 200, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Œufs", 2, "piece"), ing("Parmesan râpé", 80, "g")
      ],
      steps: [
        "Faire cuire les pâtes selon le paquet.",
        "Faire revenir les lardons à la poêle sans matière grasse.",
        "Battre les œufs avec le parmesan et la crème fraîche.",
        "Égoutter les pâtes, ajouter les lardons et la préparation aux œufs hors du feu, puis mélanger vite."
      ] },
    { id: "d07", name: "Lasagnes bolognaise", tags: ["avance"], minutes: 70,
      ingredients: [
        ing("Pâtes à lasagnes", 1, "boite"), ing("Viande hachée de bœuf", 500, "g"), ing("Tomates concassées", 2, "boite400"),
        ing("Oignons", 2, "piece"), ing("Carottes", 200, "g"), ing("Lait", 500, "ml"), ing("Beurre", 50, "g"),
        ing("Farine", 50, "g"), ing("Fromage râpé", 150, "g")
      ],
      steps: [
        "Préparer la sauce bolognaise : faire revenir la viande avec les oignons et les carottes, ajouter les tomates et mijoter 20 minutes.",
        "Préparer la béchamel : faire fondre le beurre, ajouter la farine, puis le lait petit à petit en fouettant.",
        "Alterner dans un plat une couche de bolognaise, une couche de pâtes et un peu de béchamel.",
        "Terminer par la béchamel et le fromage râpé.",
        "Cuire 35 minutes au four à 200 °C."
      ] },
    { id: "d08", name: "Escalopes de dinde à la crème", tags: ["rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Escalopes de dinde", 600, "g"), ing("Crème fraîche", 200, "ml"), ing("Champignons de Paris", 250, "g"),
        ing("Oignons", 1, "piece"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Émincer les oignons et les champignons, puis les faire revenir avec l'huile d'olive.",
        "Ajouter les escalopes de dinde et les saisir 5 minutes de chaque côté.",
        "Ajouter la crème fraîche, saler, poivrer et laisser mijoter 10 minutes."
      ] },
    { id: "d09", name: "Poisson pané, riz et petits pois", tags: ["rapide", "surgele", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Poisson pané", 10, "piece"), ing("Riz", 300, "g"), ing("Petits pois surgelés", 500, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Faire cuire le riz et les petits pois dans l'eau bouillante salée.",
        "Cuire les filets de poisson pané au four ou à la poêle selon le paquet.",
        "Servir avec un quartier de citron."
      ] },
    { id: "d10", name: "Poulet basquaise", tags: ["pas-cher"], minutes: 50,
      ingredients: [
        ing("Cuisses de poulet", 6, "piece"), ing("Poivrons", 3, "piece"), ing("Tomates concassées", 2, "boite400"),
        ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 30, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Faire dorer les cuisses de poulet dans l'huile d'olive, puis les réserver.",
        "Faire revenir les oignons, les poivrons et l'ail 10 minutes.",
        "Ajouter les tomates concassées et le poulet, puis laisser mijoter 30 minutes.",
        "Cuire le riz pendant ce temps et servir."
      ] },
    { id: "d11", name: "Steak haché et purée maison", tags: ["rapide", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Steak haché", 5, "piece"), ing("Pommes de terre", 1000, "g"), ing("Lait", 200, "ml"), ing("Beurre", 50, "g")
      ],
      steps: [
        "Éplucher et cuire les pommes de terre 20 minutes dans l'eau salée.",
        "Écraser les pommes de terre avec le lait et le beurre.",
        "Cuire les steaks hachés 2 à 3 minutes de chaque côté à la poêle."
      ] },
    { id: "d12", name: "Croque-monsieur et salade", tags: ["rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Pain de mie", 1, "paquet"), ing("Jambon", 10, "tranche"), ing("Emmental en tranches", 10, "tranche"),
        ing("Salade verte", 1, "piece"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Beurrer les tranches de pain de mie.",
        "Garnir de jambon et d'emmental, puis refermer.",
        "Cuire 10 minutes au four à 200 °C ou à la poêle.",
        "Servir avec la salade assaisonnée."
      ] },
    { id: "d13", name: "Gratin de pâtes au jambon", tags: ["pas-cher"], minutes: 40,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Jambon", 8, "tranche"), ing("Crème fraîche", 300, "ml"),
        ing("Fromage râpé", 150, "g"), ing("Lait", 200, "ml")
      ],
      steps: [
        "Faire cuire les pâtes 5 minutes et les égoutter.",
        "Mélanger la crème fraîche, le lait, le jambon coupé en dés et le fromage râpé.",
        "Ajouter les pâtes et verser dans un plat.",
        "Cuire 25 minutes au four à 200 °C."
      ] },
    { id: "d14", name: "Omelette aux pommes de terre", tags: ["vegetarien", "pas-cher", "rapide"], minutes: 30,
      ingredients: [
        ing("Œufs", 8, "piece"), ing("Pommes de terre", 600, "g"), ing("Oignons", 2, "piece"),
        ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 30, "ml")
      ],
      steps: [
        "Faire cuire les pommes de terre coupées en dés 15 minutes à la poêle avec les oignons.",
        "Battre les œufs avec le persil, saler et poivrer.",
        "Verser les œufs sur les pommes de terre et cuire 5 minutes.",
        "Retourner l'omelette et cuire encore 3 minutes."
      ] },
    { id: "d15", name: "Couscous poulet merguez", tags: ["avance"], minutes: 50,
      ingredients: [
        ing("Semoule à couscous", 500, "g"), ing("Cuisses de poulet", 6, "piece"), ing("Merguez", 10, "piece"),
        ing("Courgettes", 500, "g"), ing("Carottes", 500, "g"), ing("Pois chiches", 1, "boite"),
        ing("Tomates concassées", 1, "boite400"), ing("Oignons", 2, "piece"), ing("Huile d'olive", 40, "ml")
      ],
      steps: [
        "Faire dorer le poulet et les merguez dans l'huile d'olive.",
        "Ajouter les oignons, les carottes et les courgettes coupées en morceaux.",
        "Ajouter les tomates concassées et les pois chiches, couvrir d'eau et mijoter 30 minutes.",
        "Préparer la semoule selon le paquet et servir avec les légumes et la viande."
      ] },
    { id: "d16", name: "Bœuf aux carottes", tags: ["pas-cher", "avance"], minutes: 120,
      ingredients: [
        ing("Bœuf à braiser", 1000, "g"), ing("Carottes", 800, "g"), ing("Oignons", 2, "piece"),
        ing("Tomates concassées", 1, "boite400"), ing("Huile d'olive", 30, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Faire dorer le bœuf en morceaux dans l'huile d'olive.",
        "Ajouter les oignons et les carottes en rondelles.",
        "Ajouter les tomates concassées, les herbes et un verre d'eau.",
        "Couvrir et laisser mijoter 1 heure 30 à feu doux."
      ] },
    { id: "d17", name: "Velouté de potiron", tags: ["vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Potiron", 1000, "g"), ing("Pommes de terre", 300, "g"), ing("Oignons", 2, "piece"),
        ing("Crème fraîche", 150, "ml"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Éplucher et couper le potiron, les pommes de terre et les oignons.",
        "Les faire revenir 5 minutes avec le beurre.",
        "Ajouter les bouillons cubes et 80 cl d'eau, puis cuire 20 minutes.",
        "Ajouter la crème fraîche et mixer."
      ] },
    { id: "d18", name: "Tarte au saumon et poireaux", tags: ["avance"], minutes: 45,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Pavés de saumon", 500, "g"), ing("Poireaux", 4, "piece"),
        ing("Crème fraîche", 200, "ml"), ing("Œufs", 3, "piece"), ing("Fromage râpé", 80, "g")
      ],
      steps: [
        "Émincer les poireaux et les faire fondre 10 minutes à la poêle avec un peu de matière grasse.",
        "Garnir le moule avec la pâte brisée.",
        "Répartir les poireaux et les pavés de saumon coupés en morceaux.",
        "Battre les œufs avec la crème et le fromage râpé, puis verser sur la tarte.",
        "Cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d19", name: "Gratin dauphinois et jambon", tags: ["avance"], minutes: 70,
      ingredients: [
        ing("Pommes de terre", 1200, "g"), ing("Crème fraîche", 400, "ml"), ing("Lait", 300, "ml"),
        ing("Ail", 2, "gousse"), ing("Jambon", 8, "tranche")
      ],
      steps: [
        "Éplucher les pommes de terre et les couper en fines rondelles.",
        "Frotter le plat avec une gousse d'ail coupée.",
        "Alterner les couches de pommes de terre, de crème, de lait et de jambon.",
        "Cuire 1 heure au four à 180 °C."
      ] },
    { id: "d20", name: "Pâtes au thon et tomates", tags: ["rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Thon en conserve", 3, "boite"), ing("Tomates concassées", 2, "boite400"),
        ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire revenir les oignons et l'ail dans l'huile d'olive.",
        "Ajouter les tomates concassées et le thon égoutté, puis mijoter 10 minutes.",
        "Cuire les pâtes et les mélanger à la sauce."
      ] },
    { id: "d21", name: "Salade de pâtes, tomates et mozzarella", tags: ["rapide", "vegetarien"], minutes: 20,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Tomates", 6, "piece"), ing("Mozzarella", 2, "piece"),
        ing("Basilic frais", 1, "bouquet"), ing("Huile d'olive", 40, "ml"), ing("Vinaigre balsamique", 20, "ml")
      ],
      steps: [
        "Cuire les pâtes et les refroidir sous l'eau froide.",
        "Couper les tomates et la mozzarella en morceaux.",
        "Mélanger les pâtes, les tomates, la mozzarella et le basilic.",
        "Assaisonner avec l'huile d'olive et le vinaigre balsamique."
      ] },
    { id: "d22", name: "Ratatouille et riz", tags: ["vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Aubergines", 2, "piece"), ing("Courgettes", 600, "g"), ing("Poivrons", 2, "piece"), ing("Tomates", 4, "piece"),
        ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 50, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Couper tous les légumes en dés.",
        "Faire revenir les oignons et l'ail dans l'huile d'olive.",
        "Ajouter les aubergines, les courgettes et les poivrons, puis cuire 10 minutes.",
        "Ajouter les tomates et laisser mijoter 20 minutes.",
        "Cuire le riz et servir."
      ] },
    { id: "d23", name: "Pizzas maison", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Coulis de tomate", 500, "ml"), ing("Mozzarella", 3, "piece"),
        ing("Jambon", 6, "tranche"), ing("Champignons de Paris", 250, "g"), ing("Olives noires dénoyautées", 1, "boite")
      ],
      steps: [
        "Étaler la pâte à pizza sur une plaque.",
        "Napper de coulis de tomate.",
        "Répartir la mozzarella, le jambon, les champignons et les olives.",
        "Cuire 15 minutes au four à 220 °C."
      ] },
    { id: "d24", name: "Gratin de chou-fleur", tags: ["vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Chou-fleur", 1, "piece"), ing("Pommes de terre", 400, "g"), ing("Crème fraîche", 300, "ml"),
        ing("Fromage râpé", 120, "g"), ing("Œufs", 2, "piece"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Couper le chou-fleur en fleurettes et éplucher les pommes de terre en dés.",
        "Faire cuire le chou-fleur et les pommes de terre 15 minutes dans l'eau salée, puis égoutter.",
        "Mélanger la crème fraîche, les œufs et le fromage râpé avec l'ail émincé.",
        "Verser la préparation dans un plat et cuire 25 minutes au four à 200 °C."
      ] },
    { id: "d25", name: "Colin rôti, riz et courgettes", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Filets de colin", 700, "g"), ing("Courgettes", 600, "g"), ing("Riz", 300, "g"),
        ing("Citron", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 30, "ml"), ing("Herbes de Provence", 8, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Couper les courgettes en rondelles et les déposer dans un plat avec l'ail et l'huile d'olive.",
        "Ajouter les filets de colin, le citron en rondelles et les herbes, puis cuire 20 minutes.",
        "Faire cuire le riz pendant ce temps et servir."
      ] },
    { id: "d26", name: "Gratin d'épinards aux œufs", tags: ["vegetarien", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Épinards surgelés", 800, "g"), ing("Crème fraîche", 200, "ml"), ing("Œufs", 6, "piece"),
        ing("Fromage râpé", 100, "g"), ing("Lait", 100, "ml"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Faire décongeler les épinards à la casserole avec l'ail, puis bien les égoutter.",
        "Battre les œufs avec la crème, le lait et le fromage râpé, puis ajouter les épinards.",
        "Verser dans un plat et cuire 25 minutes au four."
      ] },
    { id: "d27", name: "Hamburgers maison et salade", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Pains burger", 6, "piece"), ing("Steak haché", 6, "piece"), ing("Emmental en tranches", 6, "tranche"),
        ing("Salade verte", 1, "piece"), ing("Tomates", 3, "piece"), ing("Oignons", 1, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Couper les pains burger en deux et les toaster légèrement avec le beurre.",
        "Cuire les steaks hachés 2 à 3 minutes de chaque côté à la poêle.",
        "Garnir chaque pain de salade, de tomates, d'oignons, de steak et d'emmental.",
        "Refermer les burgers et servir avec le reste de salade."
      ] },
    { id: "d28", name: "Tarte aux pommes", tags: ["vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Pâte feuilletée", 1, "rouleau"), ing("Pommes", 5, "piece"), ing("Sucre", 60, "g"), ing("Beurre", 30, "g"), ing("Œufs", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Étaler la pâte feuilletée dans un moule et piquer le fond avec une fourchette.",
        "Éplucher les pommes, les couper en tranches fines et les disposer sur la pâte.",
        "Parsemer de sucre et de noisettes de beurre, puis badigeonner le bord avec l'œuf battu.",
        "Cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d29", name: "Poulet au curry et riz", tags: ["pas-cher"], minutes: 45,
      ingredients: [
        ing("Cuisses de poulet", 6, "piece"), ing("Oignons", 2, "piece"), ing("Ail", 1, "gousse"),
        ing("Curry", 15, "g"), ing("Tomates concassées", 1, "boite400"), ing("Crème fraîche", 200, "ml"),
        ing("Riz", 300, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire dorer les cuisses de poulet dans l'huile d'olive, puis les réserver.",
        "Faire revenir les oignons et l'ail, ajouter le curry et mélanger 1 minute.",
        "Ajouter les tomates concassées, la crème fraîche et le poulet, puis mijoter 25 minutes.",
        "Cuire le riz pendant ce temps et servir avec la sauce au curry."
      ] },
    { id: "d30", name: "Quiche lorraine et salade", tags: ["pas-cher"], minutes: 50,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Lardons", 250, "g"), ing("Œufs", 4, "piece"),
        ing("Crème fraîche", 250, "ml"), ing("Lait", 100, "ml"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Étaler la pâte brisée dans un moule et faire revenir les lardons 5 minutes à la poêle.",
        "Battre les œufs avec la crème et le lait, puis ajouter les lardons.",
        "Verser sur la pâte et cuire 35 minutes au four.",
        "Servir tiède avec la salade assaisonnée."
      ] },
    { id: "d31", name: "Pâtes aux courgettes et au thon", tags: ["rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Courgettes", 600, "g"), ing("Thon en conserve", 2, "boite"),
        ing("Crème fraîche", 150, "ml"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper les courgettes en dés et les faire revenir 10 minutes avec l'ail et l'huile d'olive.",
        "Cuire les pâtes selon le paquet.",
        "Ajouter le thon égoutté et la crème fraîche dans la poêle, puis mélanger 2 minutes.",
        "Égoutter les pâtes et les mélanger à la préparation."
      ] },
    { id: "d32", name: "Baguettes garnies et salade", tags: ["rapide"], minutes: 15,
      ingredients: [
        ing("Baguettes", 3, "piece"), ing("Jambon", 10, "tranche"), ing("Emmental en tranches", 10, "tranche"),
        ing("Tomates", 4, "piece"), ing("Salade verte", 1, "piece"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Couper les baguettes en deux dans la longueur et les beurrer.",
        "Garnir de jambon, d'emmental et de tomates coupées en rondelles.",
        "Refermer les baguettes et les couper en portions.",
        "Servir avec la salade assaisonnée."
      ] },
    { id: "d33", name: "Riz sauté aux petits pois et au jambon", tags: ["rapide", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Riz", 350, "g"), ing("Jambon", 6, "tranche"), ing("Œufs", 4, "piece"),
        ing("Petits pois surgelés", 300, "g"), ing("Oignons", 2, "piece"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire cuire le riz et les petits pois dans l'eau bouillante salée, puis égoutter.",
        "Faire revenir les oignons et le jambon coupé en dés dans l'huile d'olive.",
        "Ajouter les œufs battus et mélanger jusqu'à ce qu'ils soient cuits.",
        "Ajouter le riz et les petits pois, mélanger et servir bien chaud."
      ] },
    { id: "d34", name: "Tarte poireaux et chèvre", tags: ["vegetarien"], minutes: 45,
      ingredients: [
        ing("Pâte feuilletée", 1, "rouleau"), ing("Poireaux", 4, "piece"), ing("Bûche de chèvre", 1, "piece"),
        ing("Crème fraîche", 150, "ml"), ing("Œufs", 2, "piece"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Émincer les poireaux et les faire fondre 10 minutes à la poêle avec l'huile d'olive.",
        "Étaler la pâte feuilletée dans un moule et répartir les poireaux.",
        "Battre les œufs avec la crème, ajouter le chèvre en rondelles et verser sur la tarte.",
        "Cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d35", name: "Poêlée de haricots verts et pommes de terre", tags: ["vegetarien", "pas-cher", "rapide"], minutes: 30,
      ingredients: [
        ing("Haricots verts surgelés", 600, "g"), ing("Pommes de terre", 700, "g"), ing("Ail", 2, "gousse"),
        ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 30, "ml"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Éplucher les pommes de terre, les couper en dés et les faire cuire 15 minutes à la poêle avec le beurre.",
        "Ajouter les haricots verts surgelés et l'ail émincé, puis cuire encore 10 minutes.",
        "Saler, poivrer et parsemer de persil ciselé.",
        "Servir bien chaud."
      ] }
  ];

  /* ------------------------------------------------------------------ *
   *  État et sauvegarde
   * ------------------------------------------------------------------ */

  const refs = {};
  let state = null;
  let currentList = { groups: [], items: [], mealsPlanned: 0, budget: 0, hasBudget: false };
  let modalState = { onClose: null, previousFocus: null };
  let toastTimer = null;
  let storageWarned = false;
  let deferredInstallPrompt = null;

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function defaultWeek() {
    const week = {};
    DAYS.forEach(function (d) {
      week[d.key] = { midi: null, soir: null };
    });
    return week;
  }

  function defaultState() {
    return {
      version: 2,
      persons: DEFAULT_PERSONS,
      dishes: DEFAULT_DISHES.map(function (d) {
        return {
          id: d.id, name: d.name, tags: d.tags.slice(), minutes: d.minutes,
          steps: d.steps.slice(),
          ingredients: d.ingredients.map(function (i) { return { name: i.name, qty: i.qty, unit: i.unit, rayon: i.rayon }; })
        };
      }),
      week: defaultWeek(),
      checked: {},
      tab: "semaine",
      savedWeeks: [],
      pantry: DEFAULT_PANTRY.slice(),
      extras: [],
      theme: "auto",
      textSize: "normal"
    };
  }

  function makeId() {
    return "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function sanitizeSlot(slot) {
    if (!slot || typeof slot !== "object") return null;
    let result = null;
    if (slot.type === "dish" && typeof slot.dishId === "string") result = { type: "dish", dishId: slot.dishId };
    else if (slot.type === "free" && typeof slot.name === "string" && slot.name.trim()) result = { type: "free", name: slot.name.trim().slice(0, 80) };
    if (!result) return null;
    if (slot.leftovers === true) result.leftovers = true;
    if (Number.isInteger(slot.persons) && slot.persons >= 1 && slot.persons <= MAX_PERSONS) result.persons = slot.persons;
    return result;
  }

  function sanitizeWeek(rawWeek) {
    const week = defaultWeek();
    if (!rawWeek || typeof rawWeek !== "object") return week;
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        const day = rawWeek[d.key];
        week[d.key][m.key] = sanitizeSlot(day && typeof day === "object" ? day[m.key] : null);
      });
    });
    return week;
  }

  function countWeek(week) {
    let n = 0;
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        if (week && week[d.key] && week[d.key][m.key]) n++;
      });
    });
    return n;
  }

  function cloneWeek(week) {
    return JSON.parse(JSON.stringify(week));
  }

  function sanitizeState(data) {
    const clean = defaultState();
    if (Number.isInteger(data.persons)) clean.persons = clamp(data.persons, 1, MAX_PERSONS);

    if (Array.isArray(data.dishes)) {
      clean.dishes = [];
      const usedIds = new Set();
      data.dishes.forEach(function (raw, index) {
        if (!raw || typeof raw !== "object") return;
        const name = typeof raw.name === "string" ? raw.name.trim() : "";
        if (!name) return;
        let id = typeof raw.id === "string" && raw.id ? raw.id : makeId() + index;
        while (usedIds.has(id)) id = makeId() + index;
        usedIds.add(id);

        const ings = [];
        if (Array.isArray(raw.ingredients)) {
          raw.ingredients.forEach(function (i) {
            if (!i || typeof i !== "object") return;
            const iname = typeof i.name === "string" ? i.name.trim() : "";
            const qty = Number(i.qty);
            if (!iname || !Number.isFinite(qty) || qty <= 0) return;
            const unit = UNITS[i.unit] ? i.unit : "g";
            const rayon = RAYONS.indexOf(i.rayon) !== -1 ? i.rayon : (INGREDIENT_RAYONS[iname] || "Épicerie");
            ings.push({ name: iname, qty: qty, unit: unit, rayon: rayon });
          });
        }

        const tags = Array.isArray(raw.tags) ? TAGS.map(function (t) { return t.key; }).filter(function (k) { return raw.tags.indexOf(k) !== -1; }) : [];
        const minutesNum = Number(raw.minutes);
        const minutes = Number.isFinite(minutesNum) && minutesNum > 0 ? Math.round(minutesNum) : null;
        const steps = Array.isArray(raw.steps)
          ? raw.steps.filter(function (s) { return typeof s === "string" && s.trim(); }).map(function (s) { return s.trim().slice(0, 300); }).slice(0, 20)
          : [];

        clean.dishes.push({ id: id, name: name.slice(0, 80), tags: tags, minutes: minutes, steps: steps, ingredients: ings });
      });
    }

    clean.week = sanitizeWeek(data.week);

    clean.savedWeeks = [];
    if (Array.isArray(data.savedWeeks)) {
      const usedWeekIds = new Set();
      data.savedWeeks.forEach(function (raw) {
        if (!raw || typeof raw !== "object" || clean.savedWeeks.length >= MAX_SAVED_WEEKS) return;
        const week = sanitizeWeek(raw.week);
        if (countWeek(week) === 0) return;
        let id = typeof raw.id === "string" && raw.id ? raw.id : makeId();
        while (usedWeekIds.has(id)) id = makeId();
        usedWeekIds.add(id);
        const name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 70) : "Semaine enregistrée";
        const savedAt = typeof raw.savedAt === "string" && !isNaN(Date.parse(raw.savedAt)) ? raw.savedAt : new Date().toISOString();
        clean.savedWeeks.push({ id: id, name: name, savedAt: savedAt, week: week });
      });
    }

    if (Array.isArray(data.pantry)) {
      clean.pantry = [];
      const seen = new Set();
      data.pantry.forEach(function (n) {
        if (typeof n !== "string") return;
        const name = n.trim().slice(0, 40);
        if (!name) return;
        const norm = normalizeText(name);
        if (seen.has(norm)) return;
        seen.add(norm);
        clean.pantry.push(name);
      });
    }

    clean.extras = [];
    if (Array.isArray(data.extras)) {
      const usedExtraIds = new Set();
      data.extras.forEach(function (raw) {
        if (!raw || typeof raw !== "object" || typeof raw.name !== "string" || !raw.name.trim()) return;
        let id = typeof raw.id === "string" && raw.id ? raw.id : makeId();
        while (usedExtraIds.has(id)) id = makeId();
        usedExtraIds.add(id);
        const rayon = RAYONS.indexOf(raw.rayon) !== -1 ? raw.rayon : "Autres";
        clean.extras.push({ id: id, name: raw.name.trim().slice(0, 50), rayon: rayon });
      });
    }

    if (data.checked && typeof data.checked === "object") {
      Object.keys(data.checked).forEach(function (k) {
        if (data.checked[k] === true) clean.checked[k] = true;
      });
    }

    if (["auto", "light", "dark"].indexOf(data.theme) !== -1) clean.theme = data.theme;
    if (["normal", "large"].indexOf(data.textSize) !== -1) clean.textSize = data.textSize;
    if (["semaine", "courses", "plats", "plus"].indexOf(data.tab) !== -1) clean.tab = data.tab;
    return clean;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object" || (data.version !== 1 && data.version !== 2)) return defaultState();
      const clean = sanitizeState(data);
      if (data.version === 1) {
        // Mise à jour : ajouter les nouvelles recettes aux plats déjà enregistrés.
        const existingIds = new Set(clean.dishes.map(function (d) { return d.id; }));
        DEFAULT_DISHES.forEach(function (d) {
          if (existingIds.has(d.id)) return;
          clean.dishes.push({
            id: d.id, name: d.name, tags: d.tags.slice(), minutes: d.minutes,
            steps: d.steps.slice(),
            ingredients: d.ingredients.map(function (i) { return { name: i.name, qty: i.qty, unit: i.unit, rayon: i.rayon }; })
          });
        });
        clean.version = 2;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch (err) { /* ignoré */ }
      }
      return clean;
    } catch (err) {
      return defaultState();
    }
  }

  function save() {
    // Une case cochée ne reste en mémoire que si l'article est encore dans la liste.
    const keys = new Set(buildList().items.map(function (i) { return i.key; }));
    Object.keys(state.checked).forEach(function (k) {
      if (!keys.has(k)) delete state.checked[k];
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      if (!storageWarned) {
        storageWarned = true;
        showToast("Attention : la sauvegarde n'est pas possible sur ce navigateur.");
      }
    }
  }

  /* ------------------------------------------------------------------ *
   *  Calcul de la liste de courses
   * ------------------------------------------------------------------ */

  function normalizeText(text) {
    return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }

  function getDish(id) {
    return state.dishes.find(function (d) { return d.id === id; }) || null;
  }

  function slotInfo(slot) {
    if (!slot) return { name: "", free: false, exists: false };
    if (slot.type === "free") return { name: slot.name, free: true, exists: true };
    const dish = getDish(slot.dishId);
    return { name: dish ? dish.name : "Plat supprimé", free: false, exists: !!dish };
  }

  function countPlanned() {
    return countWeek(state.week);
  }

  function rayonLabel(rayon) {
    return rayon === "Placard" ? "Placard — à vérifier" : rayon;
  }

  // Regroupe les ingrédients des plats choisis par rayon et additionne les quantités.
  // Tient compte des restes (aucun ingrédient), des portions par repas, des articles
  // libres et des produits du placard.
  function buildList() {
    const map = new Map();
    let mealsPlanned = 0;
    const pantry = new Set(state.pantry.map(normalizeText));

    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        const slot = state.week[d.key] && state.week[d.key][m.key];
        if (!slot) return;
        mealsPlanned++;
        if (slot.leftovers === true) return; // restes de la veille : rien à acheter
        if (slot.type !== "dish") return; // plat libre : pas d'ingrédients
        const dish = getDish(slot.dishId);
        if (!dish) return;
        const factor = (slot.persons || state.persons) / 5;
        dish.ingredients.forEach(function (i) {
          const key = i.rayon + "|" + i.name + "|" + i.unit;
          let item = map.get(key);
          if (!item) {
            item = { key: key, name: i.name, rayon: i.rayon, unit: i.unit, qty: 0, isExtra: false };
            map.set(key, item);
          }
          item.qty += i.qty * factor;
        });
      });
    });

    state.extras.forEach(function (ex) {
      const key = ex.rayon + "|" + ex.name + "|extra:" + ex.id;
      map.set(key, {
        key: key, name: ex.name, rayon: ex.rayon, unit: "extra", qty: 1,
        isExtra: true, extraId: ex.id
      });
    });

    const items = Array.from(map.values());
    items.forEach(function (item) {
      if (pantry.has(normalizeText(item.name))) item.rayon = "Placard";
    });

    const groups = GROUP_ORDER.map(function (rayon) {
      const groupItems = items
        .filter(function (i) { return i.rayon === rayon; })
        .sort(function (a, b) { return a.name.localeCompare(b.name, "fr"); });
      return { rayon: rayon, items: groupItems };
    }).filter(function (g) { return g.items.length > 0; });

    const ordered = groups.reduce(function (all, g) { return all.concat(g.items); }, []);
    let budget = 0;
    let hasBudget = false;
    ordered.forEach(function (item) {
      if (item.isExtra) return;
      const price = PRICES[item.name];
      if (typeof price !== "number") return;
      hasBudget = true;
      if (item.unit === "g" || item.unit === "ml") budget += roundMeasure(item.qty) * price;
      else budget += roundCount(item.qty) * price;
    });

    return { groups: groups, items: ordered, mealsPlanned: mealsPlanned, budget: budget, hasBudget: hasBudget };
  }

  function formatNumber(n, decimals) {
    let s = n.toFixed(decimals);
    if (s.indexOf(".") !== -1) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s.replace(".", ",");
  }

  // Articles comptés à l'unité (oignons, œufs, boîtes...) : on arrondit au chiffre supérieur.
  function roundCount(qty) {
    return Math.max(1, Math.ceil(qty - 1e-9));
  }

  // Mesures en g ou ml : on arrondit à 5, 10 ou 50 selon la quantité.
  function roundMeasure(qty) {
    if (qty < 100) return Math.max(5, Math.round(qty / 5) * 5);
    if (qty < 1000) return Math.round(qty / 10) * 10;
    return Math.round(qty / 50) * 50;
  }

  function formatQty(qty, unit) {
    if (unit === "g" || unit === "ml") {
      const value = roundMeasure(qty);
      if (value >= 1000) {
        return formatNumber(value / 1000, 2) + (unit === "g" ? " kg" : " L");
      }
      return value + "\u00A0" + unit;
    }
    const v = roundCount(qty);
    const label = v > 1 ? UNITS[unit].p : UNITS[unit].s;
    return formatNumber(v, 0) + "\u00A0" + label;
  }

  function personLabel(n) {
    return n + " personne" + (n > 1 ? "s" : "");
  }

  function formatDate(date) {
    try {
      return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
    } catch (err) {
      return date.toLocaleDateString("fr-FR");
    }
  }

  function formatDuration(minutes) {
    if (minutes < 60) return minutes + " min";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h + " h" + (m ? " " + String(m).padStart(2, "0") : "");
  }

  /* ------------------------------------------------------------------ *
   *  Petites aides pour construire le HTML
   * ------------------------------------------------------------------ */

  function el(tag, attrs) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        const v = attrs[k];
        if (v === null || v === undefined) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "dataset") Object.assign(node.dataset, v);
        else if (k === "checked" || k === "disabled" || k === "hidden" || k === "selected" || k === "value") node[k] = v;
        else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v === false) return;
        else node.setAttribute(k, v === true ? "" : String(v));
      });
    }
    for (let i = 2; i < arguments.length; i++) {
      const child = arguments[i];
      if (child === null || child === undefined || child === false) continue;
      if (Array.isArray(child)) child.forEach(function (c) { if (c !== null && c !== undefined && c !== false) node.append(c); });
      else node.append(child);
    }
    return node;
  }

  function showToast(message) {
    const toast = refs.toast;
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  /* ------------------------------------------------------------------ *
   *  Onglets
   * ------------------------------------------------------------------ */

  function applyTab() {
    const tab = state.tab;
    refs.tabButtons.forEach(function (btn) {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });
    refs.panels.forEach(function (panel) {
      panel.hidden = panel.id !== "panel-" + tab;
    });
  }

  function setTab(tab, scroll) {
    const changed = state.tab !== tab;
    state.tab = tab;
    save();
    applyTab();
    if (scroll !== false && changed) window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   *  Apparence (thème et taille du texte)
   * ------------------------------------------------------------------ */

  function resolveTheme() {
    if (state.theme === "auto") {
      try {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      } catch (err) {
        return "light";
      }
    }
    return state.theme;
  }

  function applyAppearance() {
    const resolved = resolveTheme();
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-text", state.textSize);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#101613" : "#f2f4f1");

    if (refs.themeButtons) {
      refs.themeButtons.forEach(function (btn) {
        const active = btn.dataset.themeChoice === state.theme;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
    if (refs.textButtons) {
      refs.textButtons.forEach(function (btn) {
        const active = btn.dataset.textChoice === state.textSize;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
  }

  /* ------------------------------------------------------------------ *
   *  Rendu : nombre de personnes
   * ------------------------------------------------------------------ */

  function renderPersons() {
    refs.personsCount.textContent = String(state.persons);
    refs.personsMinus.disabled = state.persons <= 1;
    refs.personsPlus.disabled = state.persons >= MAX_PERSONS;
  }

  function changePersons(delta) {
    const next = clamp(state.persons + delta, 1, MAX_PERSONS);
    if (next === state.persons) return;
    state.persons = next;
    save();
    renderPersons();
    renderCourses();
  }

  /* ------------------------------------------------------------------ *
   *  Rendu : la semaine
   * ------------------------------------------------------------------ */

  function renderWeek() {
    refs.weekList.innerHTML = "";
    DAYS.forEach(function (day) {
      const slots = el("div", { class: "day-slots" });
      MEALS.forEach(function (meal) {
        const slot = state.week[day.key][meal.key];
        const info = slotInfo(slot);
        let label = day.label + " " + meal.label.toLowerCase() + " : " + (slot ? info.name : "aucun plat");
        if (slot && slot.leftovers) label += ", restes de la veille";
        if (slot && slot.type === "dish" && slot.persons) label += ", " + slot.persons + " portions";
        label += ". Toucher pour choisir.";

        const children = [
          el("span", { class: "meal", text: meal.label }),
          el("span", { class: "dish", text: slot ? info.name : "+ Choisir un plat" })
        ];
        if (slot) {
          const badges = el("span", { class: "slot-badges" });
          if (slot.leftovers) badges.append(el("span", { class: "mini-badge", text: "Restes" }));
          if (slot.type === "dish" && slot.persons) badges.append(el("span", { class: "mini-badge", text: slot.persons + " pers." }));
          if (badges.children.length) children.push(badges);
        }
        slots.append(el("button", {
          type: "button",
          class: "slot " + (slot ? "filled" : "slot-empty"),
          "aria-label": label,
          dataset: { day: day.key, meal: meal.key },
          onclick: function () { openPicker(day, meal); }
        }, children));
      });
      refs.weekList.append(
        el("section", { class: "day", "aria-label": day.label },
          el("h3", { class: "day-name", text: day.label }),
          slots
        )
      );
    });

    const planned = countPlanned();
    refs.weekSummary.textContent = planned === 0 ? "Aucun repas choisi" : planned + " repas sur 14";
    refs.clearWeek.disabled = planned === 0;
    refs.saveWeek.disabled = planned === 0;
  }

  /* ------------------------------------------------------------------ *
   *  Semaines enregistrées
   * ------------------------------------------------------------------ */

  function weekAutoName() {
    const base = "Semaine du " + formatDate(new Date());
    const names = new Set(state.savedWeeks.map(function (w) { return w.name; }));
    if (!names.has(base)) return base;
    let n = 2;
    while (names.has(base + " (" + n + ")")) n++;
    return base + " (" + n + ")";
  }

  function storeWeekSnapshot() {
    state.savedWeeks.unshift({
      id: makeId(),
      name: weekAutoName(),
      savedAt: new Date().toISOString(),
      week: cloneWeek(state.week)
    });
    if (state.savedWeeks.length > MAX_SAVED_WEEKS) state.savedWeeks.length = MAX_SAVED_WEEKS;
  }

  function saveWeek() {
    if (countPlanned() === 0) return;
    storeWeekSnapshot();
    save();
    showToast("Semaine enregistrée.");
  }

  function clearWeek() {
    if (countPlanned() === 0) return;
    if (!window.confirm("Vider toute la semaine ? Elle sera enregistrée dans « Reprendre une semaine ».")) return;
    storeWeekSnapshot();
    state.week = defaultWeek();
    state.checked = {};
    save();
    renderAll();
    showToast("Semaine vidée et enregistrée.");
  }

  function restoreSavedWeek(id) {
    const snap = state.savedWeeks.find(function (w) { return w.id === id; });
    if (!snap) return;
    if (countPlanned() > 0 && !window.confirm("Remplacer la semaine en cours par « " + snap.name + " » ? La semaine actuelle ne sera pas enregistrée.")) return;
    const week = defaultWeek();
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        let slot = sanitizeSlot(snap.week && snap.week[d.key] ? snap.week[d.key][m.key] : null);
        if (slot && slot.type === "dish" && !getDish(slot.dishId)) slot = null; // plat supprimé depuis
        week[d.key][m.key] = slot;
      });
    });
    state.week = week;
    state.checked = {};
    save();
    closeModal();
    renderAll();
    window.scrollTo(0, 0);
    showToast("Semaine reprise : " + snap.name);
  }

  function deleteSavedWeek(id) {
    const snap = state.savedWeeks.find(function (w) { return w.id === id; });
    if (!snap) return;
    if (!window.confirm("Supprimer « " + snap.name + " » ?")) return;
    state.savedWeeks = state.savedWeeks.filter(function (w) { return w.id !== id; });
    save();
    openSavedWeeks();
    showToast("Semaine supprimée.");
  }

  function openSavedWeeks() {
    const content = el("div", { class: "picker" });
    if (state.savedWeeks.length === 0) {
      content.append(
        el("p", { class: "muted", text: "Aucune semaine enregistrée pour l'instant." }),
        el("p", { class: "muted", text: "Utilise « Enregistrer la semaine » pour garder le planning en cours. « Vider la semaine » garde aussi la semaine avant de l'effacer." })
      );
    } else {
      const listEl = el("div", { class: "saved-list" });
      state.savedWeeks.forEach(function (w) {
        const meals = countWeek(w.week);
        listEl.append(
          el("div", { class: "saved-item" },
            el("div", { class: "saved-info" },
              el("strong", { text: w.name }),
              el("span", { class: "muted small", text: formatDate(new Date(w.savedAt)) + " · " + meals + " repas" })
            ),
            el("div", { class: "saved-actions" },
              el("button", { type: "button", class: "btn btn-small", onclick: function () { restoreSavedWeek(w.id); } }, "Reprendre"),
              el("button", { type: "button", class: "icon-btn", "aria-label": "Supprimer " + w.name, onclick: function () { deleteSavedWeek(w.id); } }, "✕")
            )
          )
        );
      });
      content.append(listEl);
    }
    openModal("Reprendre une semaine", content);
  }

  /* ------------------------------------------------------------------ *
   *  Proposition automatique de semaine
   * ------------------------------------------------------------------ */

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function proposeWeek() {
    if (state.dishes.length === 0) {
      showToast("Ajoute d'abord des plats dans l'onglet Plats.");
      return;
    }
    const hadMeals = countPlanned() > 0;
    if (hadMeals && !window.confirm("Proposer une nouvelle semaine ? Les repas déjà choisis seront remplacés (l'ancienne semaine est enregistrée).")) return;
    if (hadMeals) storeWeekSnapshot();

    const ids = state.dishes.map(function (d) { return d.id; });
    let bag = [];
    let last = null;
    function nextId() {
      if (bag.length === 0) {
        bag = shuffle(ids);
        // évite de retomber sur le plat précédent quand un autre choix est possible
        if (bag.length > 1 && bag[bag.length - 1] === last) bag.unshift(bag.pop());
      }
      last = bag.pop();
      return last;
    }

    const week = defaultWeek();
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        week[d.key][m.key] = { type: "dish", dishId: nextId() };
      });
    });

    state.week = week;
    state.checked = {};
    save();
    renderAll();
    window.scrollTo(0, 0);
    showToast(hadMeals ? "Nouvelle semaine proposée. L'ancienne est enregistrée." : "Nouvelle semaine proposée.");
  }

  /* ------------------------------------------------------------------ *
   *  Rendu : la liste de courses
   * ------------------------------------------------------------------ */

  function updateProgress() {
    const items = currentList.items;
    const total = items.length;
    const done = items.filter(function (i) { return state.checked[i.key]; }).length;
    if (total === 0) return;
    if (done === total) {
      refs.progressText.textContent = "Tous les articles sont achetés.";
    } else {
      refs.progressText.textContent = "Articles achetés : " + done + " sur " + total;
    }
    refs.progressBar.style.width = Math.round((done / total) * 100) + "%";
    refs.btnUncheck.hidden = done === 0;
  }

  function renderCourses() {
    const list = buildList();
    currentList = list;
    const items = list.items;

    refs.coursesSub.textContent = "Quantités calculées pour " + personLabel(state.persons) + ".";
    refs.printMeta.textContent = personLabel(state.persons) + " · " + items.length + " article" + (items.length > 1 ? "s" : "") + " · le " + formatDate(new Date());

    refs.tabCoursesCount.hidden = items.length === 0;
    refs.tabCoursesCount.textContent = String(items.length);

    const hasItems = items.length > 0;
    refs.btnCopy.disabled = !hasItems;
    refs.btnShare.disabled = !hasItems;
    refs.btnPrint.disabled = !hasItems;
    refs.coursesProgress.hidden = !hasItems;
    refs.coursesEmpty.hidden = hasItems;
    refs.coursesList.innerHTML = "";

    if (list.hasBudget && list.budget > 0) {
      refs.budgetLine.textContent = "Budget estimé : environ " + Math.max(1, Math.round(list.budget)) + " € (prix indicatifs)";
      refs.budgetLine.hidden = false;
    } else {
      refs.budgetLine.hidden = true;
    }

    if (!hasItems) {
      refs.coursesEmpty.innerHTML = "";
      if (list.mealsPlanned === 0) {
        refs.coursesEmpty.append(
          el("p", { text: "Aucun plat choisi pour l'instant. Compose ta semaine : la liste de courses se remplira toute seule." }),
          el("button", { type: "button", class: "btn btn-primary", onclick: function () { setTab("semaine"); } }, "Aller à la semaine")
        );
      } else {
        refs.coursesEmpty.append(
          el("p", { text: "Rien à acheter pour l'instant : les repas choisis sont des plats libres ou des restes. Tu peux aussi ajouter un article libre ci-dessous." }),
          el("button", { type: "button", class: "btn btn-primary", onclick: function () { setTab("semaine"); } }, "Aller à la semaine")
        );
      }
      return;
    }

    list.groups.forEach(function (group) {
      const itemsEl = el("div", { class: "items" });
      group.items.forEach(function (item) {
        const isChecked = !!state.checked[item.key];
        const input = el("input", { type: "checkbox", checked: isChecked });
        const row = el("div", { class: "item" + (isChecked ? " checked" : "") },
          el("label", { class: "item-main" },
            input,
            el("span", { class: "box", "aria-hidden": "true" }),
            el("span", { class: "item-name", text: item.name }),
            el("span", { class: "item-qty", text: item.isExtra ? "" : formatQty(item.qty, item.unit) })
          )
        );
        if (item.isExtra) {
          row.append(el("button", {
            type: "button", class: "item-remove", "aria-label": "Supprimer " + item.name,
            onclick: function () { removeExtra(item.extraId); }
          }, "✕"));
        }
        input.addEventListener("change", function () {
          if (input.checked) state.checked[item.key] = true;
          else delete state.checked[item.key];
          save();
          row.classList.toggle("checked", input.checked);
          updateProgress();
        });
        itemsEl.append(row);
      });
      refs.coursesList.append(
        el("section", { class: "rayon" + (group.rayon === "Placard" ? " rayon-pantry" : "") },
          el("h3", { class: "rayon-title", text: rayonLabel(group.rayon) }),
          itemsEl
        )
      );
    });

    updateProgress();
  }

  function addExtra(name, rayon) {
    const clean = name.trim().replace(/\s+/g, " ").slice(0, 50);
    if (!clean) return;
    state.extras.push({ id: makeId(), name: clean, rayon: RAYONS.indexOf(rayon) !== -1 ? rayon : "Autres" });
    save();
    renderCourses();
    showToast("Article ajouté.");
  }

  function removeExtra(extraId) {
    state.extras = state.extras.filter(function (e) { return e.id !== extraId; });
    save();
    renderCourses();
    showToast("Article supprimé.");
  }

  function uncheckAll() {
    state.checked = {};
    save();
    renderCourses();
    showToast("Liste décochée.");
  }

  // Texte de la liste : uniquement les articles restant à acheter.
  function buildCopyText() {
    const lines = ["Liste de courses — " + personLabel(state.persons), ""];
    let count = 0;
    currentList.groups.forEach(function (group) {
      const remaining = group.items.filter(function (item) { return !state.checked[item.key]; });
      if (remaining.length === 0) return;
      lines.push(rayonLabel(group.rayon));
      remaining.forEach(function (item) {
        count++;
        lines.push("- " + item.name + (item.isExtra ? "" : " : " + formatQty(item.qty, item.unit)));
      });
      lines.push("");
    });
    if (count === 0) return "";
    return lines.join("\n").replace(/\n+$/, "") + "\n";
  }

  function fallbackCopy(text) {
    const ta = el("textarea", { class: "copy-fallback", readonly: true });
    ta.value = text;
    document.body.append(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }

  function copyText(text, fallbackMessage) {
    const done = function () { showToast(fallbackMessage || "Liste copiée."); };
    const fail = function () {
      try { fallbackCopy(text); done(); }
      catch (err) { showToast("Copie impossible. Ouvre « Imprimer » pour garder la liste."); }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      fail();
    }
  }

  function copyList() {
    const text = buildCopyText();
    if (!text) {
      showToast("Tout est déjà acheté : rien à copier.");
      return;
    }
    const anyChecked = currentList.items.some(function (i) { return state.checked[i.key]; });
    copyText(text, anyChecked ? "Liste copiée (articles restants)." : "Liste copiée.");
  }

  function shareList() {
    const text = buildCopyText();
    if (!text) {
      showToast("Tout est déjà acheté : rien à partager.");
      return;
    }
    if (navigator.share) {
      navigator.share({ title: "Liste de courses", text: text }).catch(function (err) {
        if (err && err.name === "AbortError") return; // partage annulé par l'utilisateur
        copyText(text, "Partage indisponible : liste copiée.");
      });
    } else {
      copyText(text, "Partage indisponible : liste copiée.");
    }
  }

  /* ------------------------------------------------------------------ *
   *  Fenêtre modale
   * ------------------------------------------------------------------ */

  function openModal(title, content, opts) {
    const modal = refs.modal;
    const wasHidden = modal.hidden;
    modal.innerHTML = "";
    const sheet = el("div", {
      class: "sheet" + (opts && opts.animate === false ? " sheet-static" : ""),
      role: "dialog", "aria-modal": "true", "aria-labelledby": "modal-title"
    },
      el("div", { class: "sheet-head" },
        el("h2", { id: "modal-title", text: title }),
        el("button", { type: "button", class: "icon-btn", "aria-label": "Fermer", onclick: closeModal }, "✕")
      ),
      el("div", { class: "sheet-body" }, content)
    );
    if (wasHidden) modalState.previousFocus = document.activeElement;
    modal.append(el("div", { class: "backdrop", onclick: closeModal }), sheet);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = sheet.querySelector(".sheet-head .icon-btn");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    const modal = refs.modal;
    if (modal.hidden) return;
    modal.hidden = true;
    modal.innerHTML = "";
    document.body.classList.remove("modal-open");
    const prev = modalState.previousFocus;
    modalState.previousFocus = null;
    if (prev && document.contains(prev) && typeof prev.focus === "function") {
      prev.focus({ preventScroll: true });
    }
    if (typeof modalState.onClose === "function") {
      const cb = modalState.onClose;
      modalState.onClose = null;
      cb();
    }
  }

  /* ------------------------------------------------------------------ *
   *  Choix d'un plat pour un repas (+ réglages : restes, portions)
   * ------------------------------------------------------------------ */

  function chooseSlot(day, meal, payload) {
    const old = state.week[day.key][meal.key];
    let newSlot = payload;
    if (payload && old && old.type === "dish") {
      // On garde les réglages du repas (restes, portions) quand on change de plat.
      if (old.leftovers) newSlot.leftovers = true;
      if (old.persons) newSlot.persons = old.persons;
    }
    state.week[day.key][meal.key] = newSlot;
    save();
    closeModal();
    renderWeek();
    renderCourses();
    const info = slotInfo(newSlot);
    showToast(day.label + " " + meal.label.toLowerCase() + " : " + (newSlot ? info.name : "plat retiré"));
  }

  function openPicker(day, meal) {
    const slot = state.week[day.key][meal.key];
    let activeTag = "tous";

    // --- Réglages du repas en cours (restes, portions) ---
    let optionsCard = null;
    if (slot && slot.type === "dish") {
      const leftoversInput = el("input", { type: "checkbox", checked: !!slot.leftovers });
      const countEl = el("span", { class: "opt-count" });
      const minusBtn = el("button", { type: "button", class: "step-btn step-btn-sm", "aria-label": "Une portion de moins pour ce repas" }, "−");
      const plusBtn = el("button", { type: "button", class: "step-btn step-btn-sm", "aria-label": "Une portion de plus pour ce repas" }, "+");
      const resetBtn = el("button", { type: "button", class: "link-btn" }, "Revenir au réglage général");
      const noteEl = el("p", { class: "muted opt-note" });

      function syncOptions() {
        const value = slot.persons || state.persons;
        countEl.textContent = String(value);
        minusBtn.disabled = value <= 1;
        plusBtn.disabled = value >= MAX_PERSONS;
        resetBtn.hidden = !slot.persons;
        noteEl.textContent = slot.persons
          ? "Portions pour ce repas uniquement. Réglage général : " + personLabel(state.persons) + "."
          : "Comme le réglage général (" + personLabel(state.persons) + ").";
        leftoversInput.checked = !!slot.leftovers;
      }
      function changePortions(delta) {
        const cur = slot.persons || state.persons;
        const next = clamp(cur + delta, 1, MAX_PERSONS);
        if (next === cur) return;
        if (next === state.persons) delete slot.persons;
        else slot.persons = next;
        save();
        renderWeek();
        renderCourses();
        syncOptions();
      }
      leftoversInput.addEventListener("change", function () {
        if (leftoversInput.checked) slot.leftovers = true;
        else delete slot.leftovers;
        save();
        renderWeek();
        renderCourses();
      });
      minusBtn.addEventListener("click", function () { changePortions(-1); });
      plusBtn.addEventListener("click", function () { changePortions(1); });
      resetBtn.addEventListener("click", function () {
        delete slot.persons;
        save();
        renderWeek();
        renderCourses();
        syncOptions();
      });
      syncOptions();

      optionsCard = el("div", { class: "slot-options" },
        el("h3", { text: "Réglages de ce repas" }),
        el("label", { class: "check-line" },
          leftoversInput,
          el("span", { text: "Restes de la veille (aucun ingrédient en plus)" })
        ),
        el("div", { class: "opt-persons" },
          el("span", { class: "opt-label", text: "Portions" }),
          el("div", { class: "stepper-row" }, minusBtn, countEl, plusBtn)
        ),
        noteEl,
        resetBtn,
        el("p", { class: "muted opt-note", text: "Pour changer de plat, choisis-en un autre dans la liste ci-dessous." })
      );
    }

    // --- Recherche, filtres et liste des plats ---
    const searchInput = el("input", {
      class: "input", id: "picker-search", type: "search", placeholder: "Rechercher un plat…",
      "aria-label": "Rechercher un plat", autocomplete: "off"
    });
    const listEl = el("div", { class: "picker-list" });
    const emptyMsg = el("p", { class: "empty-small", hidden: true });

    const chips = el("div", { class: "chips", role: "group", "aria-label": "Filtrer par étiquette" });
    const chipDefs = [{ key: "tous", label: "Tous" }].concat(TAGS);
    const chipButtons = chipDefs.map(function (def) {
      const btn = el("button", { type: "button", class: "chip" + (def.key === "tous" ? " active" : ""), "aria-pressed": def.key === "tous" ? "true" : "false" }, def.label);
      btn.addEventListener("click", function () {
        activeTag = def.key;
        chipButtons.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderOptions();
      });
      chips.append(btn);
      return btn;
    });

    function renderOptions() {
      const q = normalizeText(searchInput.value);
      listEl.innerHTML = "";
      let count = 0;
      state.dishes.forEach(function (dish) {
        if (activeTag !== "tous" && dish.tags.indexOf(activeTag) === -1) return;
        if (q && normalizeText(dish.name).indexOf(q) === -1) return;
        count++;
        const isCurrent = !!(slot && slot.type === "dish" && slot.dishId === dish.id);
        const tagLabels = dish.tags.map(function (t) { return TAG_LABELS[t]; }).join(" · ");
        listEl.append(
          el("button", {
            type: "button",
            class: "picker-item" + (isCurrent ? " current" : ""),
            "aria-pressed": isCurrent ? "true" : "false",
            onclick: function () { chooseSlot(day, meal, { type: "dish", dishId: dish.id }); }
          },
            el("span", { class: "picker-text" },
              el("span", { class: "picker-name", text: dish.name }),
              tagLabels ? el("span", { class: "picker-tags", text: tagLabels }) : null
            ),
            el("span", { class: "picker-meta", text: dish.ingredients.length ? dish.ingredients.length + " ingr." : "" })
          )
        );
      });
      emptyMsg.hidden = count > 0;
      emptyMsg.textContent = state.dishes.length === 0
        ? "La liste des plats est vide. Crée un plat ou écris un plat libre ci-dessous."
        : (q || activeTag !== "tous")
          ? "Aucun plat ne correspond. Crée-le ou écris un plat libre ci-dessous."
          : "";
    }
    searchInput.addEventListener("input", renderOptions);

    // --- Créer un plat et l'ajouter directement à ce repas ---
    const createBtn = el("button", {
      type: "button", class: "btn btn-small", id: "picker-create-dish",
      onclick: function () {
        openDishEditor(null, {
          initialName: searchInput.value.trim(),
          onCreated: function (dish) { chooseSlot(day, meal, { type: "dish", dishId: dish.id }); }
        });
      }
    }, "+ Créer un plat et l'ajouter");

    // --- Plat libre ---
    const freeInput = el("input", {
      class: "input", id: "free-dish-name", type: "text", placeholder: "Ex. : Tartiflette",
      "aria-label": "Nom du plat libre", maxlength: 70, autocomplete: "off",
      value: slot && slot.type === "free" ? slot.name : ""
    });
    const freeBtn = el("button", { type: "submit", class: "btn btn-primary" }, "Valider");
    const freeForm = el("form", { class: "inline-form" }, freeInput, freeBtn);

    function syncFreeBtn() { freeBtn.disabled = freeInput.value.trim() === ""; }
    syncFreeBtn();
    freeInput.addEventListener("input", syncFreeBtn);
    freeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = freeInput.value.trim().replace(/\s+/g, " ").slice(0, 80);
      if (!name) return;
      chooseSlot(day, meal, { type: "free", name: name });
    });

    const content = el("div", { class: "picker" },
      optionsCard,
      searchInput,
      chips,
      listEl,
      emptyMsg,
      createBtn,
      el("div", { class: "picker-free" },
        el("h3", { text: "Un plat libre" }),
        el("p", { class: "muted", text: "Pas dans la liste ? Écris son nom. Il apparaîtra dans le planning, sans ingrédients." }),
        freeForm
      ),
      slot ? el("button", { type: "button", class: "btn btn-danger-ghost", onclick: function () { chooseSlot(day, meal, null); } }, "Retirer ce plat") : null
    );

    renderOptions();
    openModal(day.label + " " + meal.label.toLowerCase(), content);
  }

  /* ------------------------------------------------------------------ *
   *  Les plats : liste, recette, éditeur
   * ------------------------------------------------------------------ */

  function allIngredientNames() {
    const names = new Set(Object.keys(INGREDIENT_RAYONS));
    state.dishes.forEach(function (dish) {
      dish.ingredients.forEach(function (i) { names.add(i.name); });
    });
    return Array.from(names).sort(function (a, b) { return a.localeCompare(b, "fr"); });
  }

  function guessRayon(name) {
    const raw = name.trim();
    if (!raw) return null;
    if (INGREDIENT_RAYONS[raw]) return INGREDIENT_RAYONS[raw];
    const target = normalizeText(raw);
    for (let d = 0; d < state.dishes.length; d++) {
      const ings = state.dishes[d].ingredients;
      for (let i = 0; i < ings.length; i++) {
        if (normalizeText(ings[i].name) === target) return ings[i].rayon;
      }
    }
    return null;
  }

  function renderDishes() {
    refs.dishesList.innerHTML = "";
    if (state.dishes.length === 0) {
      refs.dishesList.append(el("div", { class: "empty" }, el("p", { text: "Aucun plat pour l'instant. Ajoute ton premier plat avec le bouton ci-dessus." })));
      return;
    }
    state.dishes.forEach(function (dish) {
      const names = dish.ingredients.map(function (i) { return i.name; }).join(", ");
      const metaParts = [];
      if (dish.minutes) metaParts.push(formatDuration(dish.minutes));
      metaParts.push(dish.ingredients.length + (dish.ingredients.length > 1 ? " ingrédients" : " ingrédient"));
      const pills = dish.tags.length
        ? el("div", { class: "pills" }, dish.tags.map(function (t) { return el("span", { class: "pill", text: TAG_LABELS[t] }); }))
        : null;
      refs.dishesList.append(
        el("article", { class: "dish-card" },
          el("h3", { text: dish.name }),
          pills,
          el("p", { class: "dish-meta", text: metaParts.join(" · ") }),
          el("p", { class: "dish-ing", text: names || "Aucun ingrédient" }),
          el("div", { class: "dish-actions" },
            el("button", { type: "button", class: "btn btn-small", "aria-label": "Voir la recette : " + dish.name, onclick: function () { openRecipe(dish.id); } }, "Recette"),
            el("button", { type: "button", class: "btn btn-small", "aria-label": "Modifier " + dish.name, onclick: function () { openDishEditor(dish.id); } }, "Modifier"),
            el("button", { type: "button", class: "btn btn-small btn-danger-ghost", "aria-label": "Supprimer " + dish.name, onclick: function () { deleteDish(dish.id); } }, "Supprimer")
          )
        )
      );
    });
  }

  function deleteDish(dishId) {
    const dish = getDish(dishId);
    if (!dish) return;
    if (!window.confirm("Supprimer « " + dish.name + " » de la liste des plats ?")) return;
    state.dishes = state.dishes.filter(function (d) { return d.id !== dishId; });
    // Les repas déjà prévus avec ce plat restent notés, en plat libre.
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        const slot = state.week[d.key][m.key];
        if (slot && slot.type === "dish" && slot.dishId === dishId) {
          const replacement = { type: "free", name: dish.name };
          if (slot.leftovers) replacement.leftovers = true;
          state.week[d.key][m.key] = replacement;
        }
      });
    });
    save();
    renderAll();
    showToast("Plat supprimé.");
  }

  /* ---------------------------- Recette ---------------------------- */

  function openRecipe(dishId) {
    const dish = getDish(dishId);
    if (!dish) return;
    const steps = dish.steps || [];

    function showOverview() {
      const metaParts = [];
      if (dish.minutes) metaParts.push("Temps de préparation : " + formatDuration(dish.minutes));
      dish.tags.forEach(function (t) { metaParts.push(TAG_LABELS[t]); });

      const ingsList = el("ul", { class: "recipe-ings" },
        dish.ingredients.map(function (i) {
          return el("li", {}, el("span", { text: i.name }), el("span", { class: "ing-qty", text: formatQty(i.qty, i.unit) }));
        })
      );

      let stepsNode;
      if (steps.length) {
        stepsNode = el("ol", { class: "recipe-steps" }, steps.map(function (s) { return el("li", { text: s }); }));
      } else {
        stepsNode = el("p", { class: "muted", text: "Pas encore d'étapes pour ce plat. Tu peux les ajouter avec « Modifier »." });
      }

      const cookBtn = el("button", {
        type: "button", class: "btn btn-primary", disabled: steps.length === 0,
        onclick: function () { showCook(0); }
      }, "Mode cuisine");

      const content = el("div", { class: "recipe" },
        metaParts.length ? el("p", { class: "recipe-meta", text: metaParts.join(" · ") }) : null,
        el("h3", { text: "Ingrédients pour 5 personnes" }),
        dish.ingredients.length ? ingsList : el("p", { class: "muted", text: "Aucun ingrédient enregistré." }),
        el("h3", { text: "Préparation" }),
        stepsNode,
        el("div", { class: "form-actions" },
          el("button", { type: "button", class: "btn", onclick: closeModal }, "Fermer"),
          cookBtn
        )
      );
      openModal(dish.name, content);
    }

    function showCook(index) {
      const content = el("div", { class: "cook" },
        el("p", { class: "cook-count", text: "Étape " + (index + 1) + " sur " + steps.length }),
        el("p", { class: "cook-text", text: steps[index] }),
        el("div", { class: "form-actions" },
          el("button", {
            type: "button", class: "btn", disabled: index === 0,
            onclick: function () { showCook(index - 1); }
          }, "Précédent"),
          index < steps.length - 1
            ? el("button", { type: "button", class: "btn btn-primary", onclick: function () { showCook(index + 1); } }, "Suivant")
            : el("button", { type: "button", class: "btn btn-primary", onclick: closeModal }, "Terminer")
        ),
        el("button", { type: "button", class: "link-btn", onclick: showOverview }, "Revenir à la recette complète")
      );
      openModal(dish.name, content, { animate: false });
    }

    showOverview();
  }

  /* -------------------------- Éditeur de plat -------------------------- */

  function openDishEditor(dishId, opts) {
    const existing = dishId ? getDish(dishId) : null;
    const options = opts || {};

    const nameInput = el("input", {
      class: "input", id: "dish-name", type: "text", placeholder: "Ex. : Gratin de pâtes",
      maxlength: 70, autocomplete: "off",
      value: existing ? existing.name : (options.initialName || "")
    });

    // Étiquettes
    const activeTags = new Set(existing ? existing.tags : []);
    const tagButtons = TAGS.map(function (t) {
      const btn = el("button", { type: "button", class: "chip" + (activeTags.has(t.key) ? " active" : ""), "aria-pressed": activeTags.has(t.key) ? "true" : "false" }, t.label);
      btn.addEventListener("click", function () {
        if (activeTags.has(t.key)) {
          activeTags.delete(t.key);
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        } else {
          activeTags.add(t.key);
          btn.classList.add("active");
          btn.setAttribute("aria-pressed", "true");
        }
      });
      return btn;
    });

    const minutesInput = el("input", {
      class: "input", id: "dish-minutes", type: "number", inputmode: "numeric", min: "0", max: "600", step: "5",
      placeholder: "Ex. : 30", value: existing && existing.minutes ? String(existing.minutes) : ""
    });
    const stepsInput = el("textarea", {
      class: "textarea", id: "dish-steps", rows: "4",
      placeholder: "Une étape par ligne. Ex. : Faire cuire les pâtes.",
      value: existing ? existing.steps.join("\n") : ""
    });

    const rows = el("div", { class: "ing-rows", id: "ing-rows" });
    const errorBox = el("p", { class: "form-error", role: "alert" });
    const datalist = el("datalist", { id: "ingredient-names" },
      allIngredientNames().map(function (n) { return el("option", { value: n }); })
    );

    function addRow(source) {
      const nameField = el("input", {
        class: "input ing-name", type: "text", list: "ingredient-names", placeholder: "Ingrédient",
        "aria-label": "Nom de l'ingrédient", autocomplete: "off", value: source ? source.name : ""
      });
      const qtyField = el("input", {
        class: "ing-qty", type: "number", inputmode: "decimal", min: "0.1", step: "any", placeholder: "Qté",
        "aria-label": "Quantité", value: source ? String(source.qty) : ""
      });
      const unitField = el("select", { class: "ing-unit", "aria-label": "Unité" },
        Object.keys(UNITS).map(function (u) {
          return el("option", { value: u, text: UNITS[u].opt || UNITS[u].s, selected: (source ? source.unit : "g") === u });
        })
      );
      const rayonField = el("select", { class: "ing-rayon", "aria-label": "Rayon" },
        RAYONS.map(function (r) {
          return el("option", { value: r, text: r, selected: (source ? source.rayon : RAYONS[0]) === r });
        })
      );
      const removeBtn = el("button", { type: "button", class: "icon-btn ing-remove", "aria-label": "Supprimer cet ingrédient" }, "✕");
      const row = el("div", { class: "ing-row" },
        nameField,
        removeBtn,
        el("div", { class: "ing-fields" }, qtyField, unitField, rayonField)
      );

      removeBtn.addEventListener("click", function () {
        row.remove();
        if (!rows.children.length) addRow(null);
      });
      nameField.addEventListener("change", function () {
        const guess = guessRayon(nameField.value);
        if (guess) rayonField.value = guess;
      });
      [nameField, qtyField].forEach(function (field) {
        field.addEventListener("input", function () { row.classList.remove("invalid"); });
      });

      rows.append(row);
      return row;
    }

    (existing ? existing.ingredients : []).forEach(function (i) { addRow(i); });
    if (!existing) addRow(null);

    const addBtn = el("button", {
      type: "button", class: "btn btn-small",
      onclick: function () {
        const row = addRow(null);
        row.querySelector(".ing-name").focus();
      }
    }, "+ Ajouter un ingrédient");

    const cancelBtn = el("button", { type: "button", class: "btn", onclick: closeModal }, "Annuler");
    const saveBtn = el("button", { type: "submit", class: "btn btn-primary" }, existing ? "Enregistrer" : "Ajouter le plat");

    const form = el("form", { class: "dish-form", novalidate: true },
      el("div", { class: "field" },
        el("label", { for: "dish-name", text: "Nom du plat" }),
        nameInput
      ),
      el("div", { class: "field" },
        el("span", { class: "field-label", text: "Étiquettes (facultatif)" }),
        el("div", { class: "chips chips-wrap", role: "group", "aria-label": "Étiquettes du plat" }, tagButtons)
      ),
      el("div", { class: "field-row" },
        el("div", { class: "field" },
          el("label", { for: "dish-minutes", text: "Temps (minutes)" }),
          minutesInput
        ),
        el("p", { class: "muted hint-inline", text: "Facultatif, pour la fiche recette." })
      ),
      el("div", { class: "ing-head" },
        el("h3", { text: "Ingrédients pour 5 personnes" }),
        el("span", { class: "muted", text: "Quantités de base" })
      ),
      el("p", { class: "muted hint", text: "La liste de courses adapte ces quantités au nombre de personnes choisi." }),
      rows,
      addBtn,
      el("div", { class: "field" },
        el("label", { for: "dish-steps", text: "Étapes de la préparation (une étape par ligne)" }),
        stepsInput
      ),
      datalist,
      errorBox,
      el("div", { class: "form-actions" }, cancelBtn, saveBtn)
    );

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errorBox.textContent = "";

      const name = nameInput.value.trim().replace(/\s+/g, " ");
      const ings = [];
      let problem = "";
      let firstBad = null;

      if (!name) {
        problem = "Donne un nom au plat.";
        firstBad = nameInput;
      }

      Array.from(rows.children).forEach(function (row, index) {
        row.classList.remove("invalid");
        const nameEl = row.querySelector(".ing-name");
        const qtyEl = row.querySelector(".ing-qty");
        const n = nameEl.value.trim().replace(/\s+/g, " ");
        const qRaw = qtyEl.value.trim().replace(",", ".");
        const qty = Number(qRaw);
        const validQty = qRaw !== "" && Number.isFinite(qty) && qty > 0;

        if (n === "" && qRaw === "") return; // ligne vide : ignorée

        if (n === "" || !validQty) {
          row.classList.add("invalid");
          if (!problem) {
            problem = "Complète le nom et la quantité de l'ingrédient ligne " + (index + 1) + ", ou supprime cette ligne.";
            firstBad = n === "" ? nameEl : qtyEl;
          }
          return;
        }
        const unit = row.querySelector(".ing-unit").value;
        const rayon = row.querySelector(".ing-rayon").value;
        ings.push({
          name: n.slice(0, 60),
          qty: Math.round(qty * 100) / 100,
          unit: UNITS[unit] ? unit : "g",
          rayon: RAYONS.indexOf(rayon) !== -1 ? rayon : "Épicerie"
        });
      });

      if (!problem && ings.length === 0) {
        problem = "Ajoute au moins un ingrédient.";
        firstBad = rows.querySelector(".ing-name");
      }

      if (problem) {
        errorBox.textContent = problem;
        if (firstBad) {
          if (firstBad === nameInput) firstBad.focus();
          else {
            firstBad.focus({ preventScroll: true });
            firstBad.scrollIntoView({ block: "center" });
          }
        }
        return;
      }

      const tags = TAGS.map(function (t) { return t.key; }).filter(function (k) { return activeTags.has(k); });
      const minutesNum = Number(minutesInput.value);
      const minutes = minutesInput.value.trim() !== "" && Number.isFinite(minutesNum) && minutesNum > 0 ? Math.min(600, Math.round(minutesNum)) : null;
      const steps = stepsInput.value.split("\n").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; }).slice(0, 20).map(function (s) { return s.slice(0, 300); });

      let saved;
      if (existing) {
        existing.name = name.slice(0, 70);
        existing.ingredients = ings;
        existing.tags = tags;
        existing.minutes = minutes;
        existing.steps = steps;
        saved = existing;
      } else {
        saved = { id: makeId(), name: name.slice(0, 70), tags: tags, minutes: minutes, steps: steps, ingredients: ings };
        state.dishes.push(saved);
      }
      save();
      closeModal();
      renderAll();
      if (typeof options.onCreated === "function") {
        options.onCreated(saved);
      } else {
        showToast(existing ? "Plat modifié." : "Plat ajouté.");
      }
    });

    openModal(existing ? "Modifier le plat" : "Nouveau plat", form);
  }

  /* ------------------------------------------------------------------ *
   *  Mon placard
   * ------------------------------------------------------------------ */

  function openPantry() {
    const listEl = el("div", { class: "pantry-list" });
    const newInput = el("input", {
      class: "input", id: "pantry-new", type: "text", placeholder: "Ajouter un produit (ex. : sel, papier alu)",
      "aria-label": "Produit à ajouter au placard", maxlength: 40, autocomplete: "off"
    });
    const addForm = el("form", { class: "inline-form", novalidate: true },
      newInput,
      el("button", { type: "submit", class: "btn btn-primary" }, "Ajouter")
    );

    function drawList() {
      const names = allIngredientNames();
      state.pantry.forEach(function (p) {
        if (names.indexOf(p) === -1) names.push(p);
      });
      names.sort(function (a, b) { return a.localeCompare(b, "fr"); });
      listEl.innerHTML = "";
      names.forEach(function (name) {
        const cb = el("input", { type: "checkbox", checked: state.pantry.indexOf(name) !== -1 });
        cb.addEventListener("change", function () {
          if (cb.checked) {
            if (state.pantry.indexOf(name) === -1) state.pantry.push(name);
          } else {
            state.pantry = state.pantry.filter(function (p) { return p !== name; });
          }
          save();
          renderCourses();
        });
        listEl.append(el("label", { class: "check-line pantry-item" }, cb, el("span", { text: name })));
      });
    }

    addForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = newInput.value.trim().replace(/\s+/g, " ").slice(0, 40);
      if (!name) return;
      const exists = state.pantry.some(function (p) { return normalizeText(p) === normalizeText(name); });
      if (!exists) state.pantry.push(name);
      save();
      renderCourses();
      newInput.value = "";
      drawList();
      newInput.focus();
    });

    drawList();
    const content = el("div", { class: "pantry" },
      el("p", { class: "muted", text: "Coche les produits que tu as toujours à la maison. Ils seront regroupés dans « Placard — à vérifier » au lieu des rayons." }),
      addForm,
      listEl
    );
    openModal("Mon placard", content);
  }

  /* ------------------------------------------------------------------ *
   *  Sauvegarde : export et import d'un fichier
   * ------------------------------------------------------------------ */

  function exportData() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = el("a", { href: url, download: "planning-repas-julu-" + new Date().toISOString().slice(0, 10) + ".json" });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast("Fichier exporté.");
    } catch (err) {
      showToast("Export impossible sur ce navigateur.");
    }
  }

  function handleImportText(text) {
    let data;
    try {
      data = JSON.parse(text);
      if (!data || typeof data !== "object" || data.version !== 1) throw new Error("format");
    } catch (err) {
      showToast("Fichier illisible : ce n'est pas une sauvegarde de l'application.");
      return;
    }
    if (!window.confirm("Importer ce planning ? Les données actuelles (plats, semaine, semaines enregistrées) seront remplacées.")) return;
    state = sanitizeState(data);
    save();
    renderAll();
    setTab("semaine", false);
    window.scrollTo(0, 0);
    showToast("Planning importé.");
  }

  function importFile(file) {
    if (!file) return;
    if (typeof file.text === "function") {
      file.text().then(handleImportText, function () { showToast("Lecture du fichier impossible."); });
    } else {
      const reader = new FileReader();
      reader.onload = function () { handleImportText(String(reader.result)); };
      reader.onerror = function () { showToast("Lecture du fichier impossible."); };
      reader.readAsText(file);
    }
  }

  /* ------------------------------------------------------------------ *
   *  Installation sur l'écran d'accueil et fonctionnement hors ligne
   * ------------------------------------------------------------------ */

  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
    } catch (err) {
      return false;
    }
  }

  function updateInstallUi() {
    if (!refs.btnInstall || !refs.installHint) return;
    if (isStandalone()) {
      refs.btnInstall.hidden = true;
      refs.installHint.textContent = "L'application est installée sur cet appareil. Elle s'ouvre depuis son icône et fonctionne sans réseau.";
      return;
    }
    if (deferredInstallPrompt) {
      refs.btnInstall.hidden = false;
      refs.installHint.textContent = "Ajoute l'application à l'écran d'accueil : elle s'ouvrira en plein écran comme une vraie application.";
      return;
    }
    refs.btnInstall.hidden = true;
    refs.installHint.textContent = "Pour l'installer, ouvre cette page dans Chrome sur Android (site en HTTPS), puis choisis « Installer l'application » dans le menu ⋮. Sans installation, la page reste utilisable dans le navigateur et fonctionne déjà hors ligne.";
  }

  function promptInstall() {
    if (!deferredInstallPrompt) return;
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      promptEvent.prompt();
      Promise.resolve(promptEvent.userChoice).then(function (choice) {
        updateInstallUi();
        if (choice && choice.outcome === "accepted") showToast("Installation lancée : suis les instructions de Chrome.");
        else showToast("Installation annulée.");
      }, function () { updateInstallUi(); });
    } catch (err) {
      updateInstallUi();
    }
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (!window.isSecureContext) return; // le hors ligne demande HTTPS (ou localhost)
    const register = function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        // Si l'enregistrement échoue, l'application marche quand même en ligne.
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register);
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUi();
  });
  window.addEventListener("appinstalled", function () {
    deferredInstallPrompt = null;
    updateInstallUi();
    showToast("Application installée.");
  });

  /* ------------------------------------------------------------------ *
   *  Démarrage
   * ------------------------------------------------------------------ */

  function cacheDom() {
    refs.personsCount = document.getElementById("persons-count");
    refs.personsMinus = document.getElementById("btn-persons-minus");
    refs.personsPlus = document.getElementById("btn-persons-plus");
    refs.tabs = document.querySelector(".tabs");
    refs.tabButtons = Array.from(document.querySelectorAll(".tab"));
    refs.panels = Array.from(document.querySelectorAll(".panel"));
    refs.weekList = document.getElementById("week-list");
    refs.weekSummary = document.getElementById("week-summary");
    refs.propose = document.getElementById("btn-propose");
    refs.saveWeek = document.getElementById("btn-save-week");
    refs.savedWeeks = document.getElementById("btn-saved-weeks");
    refs.clearWeek = document.getElementById("btn-clear-week");
    refs.coursesSub = document.getElementById("courses-sub");
    refs.printMeta = document.getElementById("print-meta");
    refs.tabCoursesCount = document.getElementById("tab-courses-count");
    refs.coursesProgress = document.getElementById("courses-progress");
    refs.progressText = document.getElementById("progress-text");
    refs.progressBar = document.getElementById("progress-bar");
    refs.budgetLine = document.getElementById("budget-line");
    refs.btnUncheck = document.getElementById("btn-uncheck");
    refs.coursesEmpty = document.getElementById("courses-empty");
    refs.coursesList = document.getElementById("courses-list");
    refs.extraForm = document.getElementById("extra-form");
    refs.extraName = document.getElementById("extra-name");
    refs.extraRayon = document.getElementById("extra-rayon");
    refs.btnCopy = document.getElementById("btn-copy");
    refs.btnShare = document.getElementById("btn-share");
    refs.btnPrint = document.getElementById("btn-print");
    refs.btnAddDish = document.getElementById("btn-add-dish");
    refs.dishesList = document.getElementById("dishes-list");
    refs.btnInstall = document.getElementById("btn-install");
    refs.installHint = document.getElementById("install-hint");
    refs.btnPantry = document.getElementById("btn-pantry");
    refs.btnExport = document.getElementById("btn-export");
    refs.btnImport = document.getElementById("btn-import");
    refs.importFile = document.getElementById("import-file");
    refs.themeButtons = Array.from(document.querySelectorAll("[data-theme-choice]"));
    refs.textButtons = Array.from(document.querySelectorAll("[data-text-choice]"));
    refs.modal = document.getElementById("modal");
    refs.toast = document.getElementById("toast");
  }

  function bindEvents() {
    refs.personsMinus.addEventListener("click", function () { changePersons(-1); });
    refs.personsPlus.addEventListener("click", function () { changePersons(1); });

    refs.tabs.addEventListener("click", function (e) {
      const btn = e.target.closest(".tab");
      if (btn) setTab(btn.dataset.tab);
    });
    refs.tabs.addEventListener("keydown", function (e) {
      const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
      if (keys.indexOf(e.key) === -1) return;
      const current = refs.tabButtons.indexOf(document.activeElement);
      if (current === -1) return;
      e.preventDefault();
      let next = current;
      if (e.key === "ArrowRight") next = (current + 1) % refs.tabButtons.length;
      if (e.key === "ArrowLeft") next = (current - 1 + refs.tabButtons.length) % refs.tabButtons.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = refs.tabButtons.length - 1;
      setTab(refs.tabButtons[next].dataset.tab);
      refs.tabButtons[next].focus();
    });

    refs.propose.addEventListener("click", proposeWeek);
    refs.saveWeek.addEventListener("click", saveWeek);
    refs.savedWeeks.addEventListener("click", openSavedWeeks);
    refs.clearWeek.addEventListener("click", clearWeek);

    refs.btnUncheck.addEventListener("click", uncheckAll);
    refs.btnCopy.addEventListener("click", copyList);
    refs.btnShare.addEventListener("click", shareList);
    refs.btnPrint.addEventListener("click", function () { window.print(); });

    refs.extraForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = refs.extraName.value.trim();
      if (!name) {
        refs.extraName.focus();
        return;
      }
      addExtra(name, refs.extraRayon.value);
      refs.extraName.value = "";
      refs.extraName.focus();
    });

    refs.btnAddDish.addEventListener("click", function () { openDishEditor(null); });

    refs.btnInstall.addEventListener("click", promptInstall);
    try {
      const displayMode = window.matchMedia("(display-mode: standalone)");
      if (displayMode.addEventListener) displayMode.addEventListener("change", updateInstallUi);
      else if (displayMode.addListener) displayMode.addListener(updateInstallUi);
    } catch (err) { /* pas de détection du mode installé */ }

    refs.btnPantry.addEventListener("click", openPantry);
    refs.btnExport.addEventListener("click", exportData);
    refs.btnImport.addEventListener("click", function () { refs.importFile.click(); });
    refs.importFile.addEventListener("change", function () {
      const file = refs.importFile.files && refs.importFile.files[0];
      refs.importFile.value = "";
      importFile(file);
    });

    refs.themeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.theme = btn.dataset.themeChoice;
        save();
        applyAppearance();
      });
    });
    refs.textButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.textSize = btn.dataset.textChoice;
        save();
        applyAppearance();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !refs.modal.hidden) closeModal();
    });

    try {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = function () { if (state.theme === "auto") applyAppearance(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    } catch (err) { /* pas de préférence de thème */ }
  }

  function renderAll() {
    applyAppearance();
    renderPersons();
    renderWeek();
    renderCourses();
    renderDishes();
    updateInstallUi();
    applyTab();
  }

  function init() {
    cacheDom();
    state = loadState();
    EXTRA_RAYONS.forEach(function (r) {
      refs.extraRayon.append(el("option", { value: r, text: r }));
    });
    bindEvents();
    renderAll();
    registerServiceWorker();
  }

  init();
})();
