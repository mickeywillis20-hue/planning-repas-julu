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

  // Illustrations (même style) pour les plats fournis et pour les rayons.
  const DISH_IMAGE_IDS = {};
  for (let n = 1; n <= 342; n++) DISH_IMAGE_IDS["d" + String(n).padStart(2, "0")] = true;
  ["d343","d344","d345","d346","d347","d348","d349","d350","d351","d352","d353","d354","d355","d356","d357","d358","d359","d360","d361","d362","d363","d364","d365","d366","d367","d368","d369","d370","d371","d372","d373","d374","d375","d376","d377","d378","d379","d380","d381","d382","d383","d384","d385","d386","d387","d388","d389","d390","d391","d392","d393","d394","d395","d396","d397","d398","d399","d400","d401","d402","d403","d404","d405","d406","d407","d408","d409","d410","d411","d412","d413","d414","d415","d416","d417","d418","d419","d420","d421","d422","d423","d424","d425","d426","d427","d428","d429","d430","d431","d432","d433","d434","d435","d436","d437","d438","d439","d440","d441","d442","d443","d444","d445","d446","d447","d448","d449","d450","d451","d452","d453","d454","d455","d456","d457","d458","d459","d460","d461","d462","d463","d464","d465","d466","d467","d468","d469","d470","d471","d472","d473","d474","d475","d476","d477","d478","d479","d480","d481","d482","d483","d484","d485","d486","d487"].forEach(function (id) { DISH_IMAGE_IDS[id] = true; });
  ["d02","d03","d05","d07","d10","d15","d16","d17","d24","d45","d50","d53","d68","d69","d70","d77","d103","d166","d174","d201","d203","d205","d210"].forEach(function (id) { delete DISH_IMAGE_IDS[id]; });
  const PLACEHOLDER_IMAGE = "images/dishes/placeholder.webp";
  // Image de chaque ingrédient fourni (même ordre que /tmp/julu-img/ingredients.txt).
  const INGREDIENT_IMAGE_IDS = {
    "ail": "i01",
    "aubergines": "i02",
    "avocat": "i03",
    "baguettes": "i04",
    "basilic frais": "i05",
    "beaufort": "i06",
    "beurre": "i07",
    "bœuf a braiser": "i08",
    "bœuf a griller": "i09",
    "bouillon cube": "i10",
    "boulgour": "i11",
    "brocoli": "i12",
    "buche de chevre": "i13",
    "carottes": "i14",
    "champignons de paris": "i15",
    "chapelure": "i16",
    "cheddar rape": "i17",
    "chou-fleur": "i18",
    "citron": "i19",
    "concombre": "i20",
    "coriandre fraiche": "i21",
    "coulis de tomate": "i22",
    "courgettes": "i23",
    "creme fraiche": "i24",
    "crevettes decortiquees": "i25",
    "crozets": "i26",
    "cuisses de poulet": "i27",
    "curry": "i28",
    "emmental en tranches": "i29",
    "epices mexicaines": "i30",
    "epinards frais": "i31",
    "epinards surgeles": "i32",
    "escalopes de dinde": "i33",
    "farine": "i34",
    "feta": "i35",
    "filets de colin": "i36",
    "filets de poulet": "i37",
    "fromage a raclette": "i38",
    "fromage rape": "i39",
    "gingembre": "i40",
    "haricots rouges": "i41",
    "haricots verts surgeles": "i42",
    "herbes de provence": "i43",
    "huile d'olive": "i44",
    "jambon": "i45",
    "lait": "i46",
    "lait de coco": "i47",
    "lardons": "i48",
    "mais en conserve": "i49",
    "merguez": "i50",
    "miel": "i51",
    "moutarde": "i52",
    "mozzarella": "i53",
    "nouilles chinoises": "i54",
    "œufs": "i55",
    "oignons": "i56",
    "olives noires denoyautees": "i57",
    "pain de mie": "i58",
    "pains burger": "i59",
    "paprika": "i60",
    "parmesan rape": "i61",
    "patates douces": "i62",
    "pate a pizza": "i63",
    "pate brisee": "i64",
    "pate feuilletee": "i65",
    "pates": "i66",
    "pates a lasagnes": "i67",
    "pates fraiches": "i68",
    "paves de saumon": "i69",
    "persil frais": "i70",
    "pesto": "i71",
    "petits pois surgeles": "i72",
    "poireaux": "i73",
    "pois chiches": "i74",
    "poisson pane": "i75",
    "poivrons": "i76",
    "pommes": "i77",
    "pommes de terre": "i78",
    "potiron": "i79",
    "poulet fermier": "i80",
    "quinoa": "i81",
    "reblochon": "i82",
    "riz": "i83",
    "salade verte": "i84",
    "sauce soja": "i85",
    "saumon fume": "i86",
    "semoule a couscous": "i87",
    "steak hache": "i88",
    "sucre": "i89",
    "thon en conserve": "i90",
    "tomates": "i91",
    "tomates concassees": "i92",
    "tortillas": "i93",
    "viande hachee de bœuf": "i94",
    "vinaigre balsamique": "i95",
    "yaourt nature": "i96",
    "bananes": "i97",
    "oranges": "i98",
    "menthe fraiche": "i99",
    "levure chimique": "i100",
    "chocolat patissier": "i101",
    "confiture de fraises": "i102",
    "sucre vanille": "i103",
    "lentilles corail": "i104",
    "huile de tournesol": "i105",
    "filet de bœuf": "i106",
    "gigot d'agneau": "i107",
    "fraises": "i108",
    "poudre d'amandes": "i109",
    "noix de saint-jacques": "i110",
    "dinde": "i111",
    "marrons epluches": "i112",
    "fruits confits": "i113",
    "amandes effilees": "i114",
    "asperges": "i115",
    "levure boulangere": "i116",
    "roti de porc": "i117",
    "sucre glace": "i118",
    "pepites de chocolat": "i119",
    "poires": "i120",
    "perles de sucre": "i121",
    "saucisses de strasbourg": "i122",
    "navets": "i123",
    "epaule de veau": "i124",
    "cotes de porc": "i125",
    "epaule d'agneau": "i126",
    "lentilles vertes": "i127",
    "vin rouge": "i128",
    "vin blanc": "i129",
    "biere brune": "i130",
    "cassonade": "i131",
    "pain d'epices": "i132",
    "roquefort": "i133",
    "cornichons": "i134",
    "echalote": "i135",
    "comte": "i136",
    "endives": "i137",
    "choucroute": "i138",
    "pousses de soja": "i139",
    "moules": "i140",
    "calamars": "i141",
    "filets de truite": "i142",
    "morue": "i143",
    "lapin": "i144",
    "gnocchis": "i145",
    "ricotta": "i146",
    "mascarpone": "i147",
    "vermicelles de riz": "i148",
    "cumin": "i149",
    "cacahuetes": "i150",
    "cannelloni": "i151",
    "polenta": "i152",
    "boudoirs": "i153",
    "cafe": "i154",
    "flocons d'avoine": "i155",
    "pains naan": "i156"
  };
  const INGREDIENT_FALLBACK_IMAGE = "images/ingredients/i00.webp";

  // Zoom du tableau de la semaine : de 1 (tableau entier) à 2,75. Les boutons + et − suivent ces paliers.
  const POSTER_ZOOM_STEPS = [1, 1.5, 2, 2.75];
  const POSTER_ZOOM_MAX = POSTER_ZOOM_STEPS[POSTER_ZOOM_STEPS.length - 1];
  const RAYON_SLUGS = {
    "Fruits et légumes": "fruits-legumes",
    "Viande et poisson": "viande-poisson",
    "Crèmerie": "cremerie",
    "Épicerie": "epicerie",
    "Surgelés": "surgeles",
    "Boulangerie": "boulangerie",
    "Autres": "autres",
    "Placard": "placard"
  };

  const TAGS = [
    { key: "bowl", label: "Bowl" },
    { key: "soupe", label: "Soupe" },
    { key: "tartine", label: "Tartine" },
    { key: "dessert", label: "Dessert" },
    { key: "gouter", label: "Goûter" },
    { key: "petit-dejeuner", label: "Petit-déjeuner" },
    { key: "noel", label: "Noël" },
    { key: "paques", label: "Pâques" },
    { key: "anniversaire", label: "Anniversaire" },
    { key: "galette-des-rois", label: "Galette des rois" },
    { key: "halloween", label: "Halloween" },
    { key: "cookeo", label: "Cookeo" },
    { key: "zelda", label: "Zelda" },
    { key: "sauce", label: "Sauce" },
    { key: "fromage", label: "Fromage" },
    { key: "rapide", label: "Rapide" },
    { key: "boisson", label: "Boisson" },
    { key: "bocal", label: "Bocal" },
    { key: "pas-cher", label: "Pas cher" },
    { key: "vegetarien", label: "Végétarien" },
    { key: "proteines", label: "Protéines" },
    { key: "chinoise", label: "Chinoise" },
    { key: "avance", label: "À préparer à l'avance" },
    { key: "surgele", label: "Surgelés" },
    { key: "anime", label: "Anime et jeux vidéo" },
    { key: "animalcrossing", label: "Animal Crossing" },
    { key: "onepiece", label: "One Piece" },
    { key: "demonslayer", label: "Demon Slayer" },
    { key: "naruto", label: "Naruto" },
    { key: "ghibli", label: "Ghibli" },
    { key: "grinch", label: "Le Grinch" },
    { key: "shrek", label: "Shrek" },
    { key: "mha", label: "My Hero Academia" },
    { key: "jujutsu", label: "Jujutsu Kaisen" },
    { key: "dragonball", label: "Dragon Ball" },
    { key: "frieren", label: "Frieren" },
    { key: "mashle", label: "Mashle" },
    { key: "jojo", label: "JoJo" },
    { key: "drstone", label: "Dr. Stone" },
    { key: "mobpsycho", label: "Mob Psycho 100" },
    { key: "haikyuu", label: "Haikyuu!!" },
    { key: "witchhat", label: "L'Atelier des sorciers" },
    { key: "signofaffection", label: "A Sign of Affection" },
    { key: "sugarsugarrune", label: "Sugar Sugar Rune" },
    { key: "seizemay", label: "SeizeMay" }
  ].sort(function (a, b) { return a.label.localeCompare(b.label, "fr", { sensitivity: "base" }); });

  const TAG_LABELS = {};
  TAGS.forEach(function (t) { TAG_LABELS[t.key] = t.label; });

  const UNITS = {
    g: { s: "g", p: "g" },
    ml: { s: "ml", p: "ml" },
    piece: { s: "pièce", p: "pièces" },
    pincee: { s: "pincée", p: "pincées" },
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
    "Oignons verts": "Fruits et légumes",
    "Ail": "Fruits et légumes",
    "Carottes": "Fruits et légumes",
    "Courgettes": "Fruits et légumes",
    "Pommes de terre": "Fruits et légumes",
    "Poireaux": "Fruits et légumes",
    "Tomates": "Fruits et légumes",
    "Champignons de Paris": "Fruits et légumes",
    "Salade verte": "Fruits et légumes",
    "Persil frais": "Fruits et légumes",
    "Thym frais": "Fruits et légumes",
    "Poivrons": "Fruits et légumes",
    "Citron": "Fruits et légumes",
    "Citron vert": "Fruits et légumes",
    "Curcuma frais": "Fruits et légumes",
    "Betterave": "Fruits et légumes",
    "Potiron": "Fruits et légumes",
    "Ananas": "Fruits et légumes",
    "Aubergines": "Fruits et légumes",
    "Basilic frais": "Fruits et légumes",
    "Chou-fleur": "Fruits et légumes",
    "Pommes": "Fruits et légumes",
    "Gingembre": "Fruits et légumes",
    "Avocat": "Fruits et légumes",
    "Patates douces": "Fruits et légumes",
    "Épinards frais": "Fruits et légumes",
    "Brocoli": "Fruits et légumes",
    "Concombre": "Fruits et légumes",
    "Coriandre fraîche": "Fruits et légumes",
    "Bananes": "Fruits et légumes",
    "Oranges": "Fruits et légumes",
    "Menthe fraîche": "Fruits et légumes",
    "Fraises": "Fruits et légumes",
    "Asperges": "Fruits et légumes",
    "Poires": "Fruits et légumes",
    "Navets": "Fruits et légumes",
    "Échalote": "Fruits et légumes",
    "Endives": "Fruits et légumes",
    "Choucroute": "Fruits et légumes",
    "Pousses de soja": "Fruits et légumes",
    "Chou chinois": "Fruits et légumes",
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
    "Filets de poulet": "Viande et poisson",
    "Bœuf à griller": "Viande et poisson",
    "Bœuf à émincer": "Viande et poisson",
    "Filet de bœuf": "Viande et poisson",
    "Gigot d'agneau": "Viande et poisson",
    "Dinde": "Viande et poisson",
    "Rôti de porc": "Viande et poisson",
    "Saucisses de Strasbourg": "Viande et poisson",
    "Épaule de veau": "Viande et poisson",
    "Côtes de porc": "Viande et poisson",
    "Épaule d'agneau": "Viande et poisson",
    "Moules": "Viande et poisson",
    "Calamars": "Viande et poisson",
    "Filets de truite": "Viande et poisson",
    "Morue": "Viande et poisson",
    "Lapin": "Viande et poisson",
    "Poulet rôti": "Viande et poisson",
    "Viande hachée de porc": "Viande et poisson",
    // Crèmerie
    "Lait": "Crèmerie",
    "Beurre": "Crèmerie",
    "Crème fraîche": "Crèmerie",
    "Crème liquide 35 %": "Crèmerie",
    "Fromage râpé": "Crèmerie",
    "Parmesan râpé": "Crèmerie",
    "Œufs": "Crèmerie",
    "Emmental en tranches": "Crèmerie",
    "Mozzarella": "Crèmerie",
    "Pâte brisée": "Crèmerie",
    "Pâte à pizza": "Crèmerie",
    "Pâte feuilletée": "Crèmerie",
    "Bûche de chèvre": "Crèmerie",
    "Reblochon": "Crèmerie",
    "Fromage à raclette": "Crèmerie",
    "Beaufort": "Crèmerie",
    "Cheddar râpé": "Crèmerie",
    "Feta": "Crèmerie",
    "Roquefort": "Crèmerie",
    "Comté": "Crèmerie",
    "Yaourt nature": "Crèmerie",
    "Pâtes fraîches": "Crèmerie",
    "Saumon fumé": "Crèmerie",
    "Gnocchis": "Crèmerie",
    "Ricotta": "Crèmerie",
    "Mascarpone": "Crèmerie",
    "Fromage blanc": "Crèmerie",
    "Yaourt grec": "Crèmerie",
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
    "Vinaigre de riz": "Épicerie",
    "Coulis de tomate": "Épicerie",
    "Olives noires dénoyautées": "Épicerie",
    "Pois chiches": "Épicerie",
    "Sucre": "Épicerie",
    "Curry": "Épicerie",
    "Sauce soja": "Épicerie",
    "Sauce soja claire": "Épicerie",
    "Sauce soja noire": "Épicerie",
    "Sauce huître": "Épicerie",
    "Vin de Shaoxing": "Épicerie",
    "Huile de sésame": "Épicerie",
    "Fécule de pomme de terre": "Épicerie",
    "Bicarbonate alimentaire": "Épicerie",
    "Poivre noir concassé": "Épicerie",
    "Nouilles chinoises": "Épicerie",
    "Nouilles de riz plates": "Épicerie",
    "Crozets": "Épicerie",
    "Tortillas": "Épicerie",
    "Haricots rouges": "Épicerie",
    "Maïs en conserve": "Épicerie",
    "Épices mexicaines": "Épicerie",
    "Moutarde": "Épicerie",
    "Miel": "Épicerie",
    "Poivre noir": "Épicerie",
    "Cayenne": "Épicerie",
    "Ail en poudre": "Épicerie",
    "Chili en poudre": "Épicerie",
    "Ketchup": "Épicerie",
    "Mayonnaise": "Épicerie",
    "Piments chipotle en sauce adobo": "Épicerie",
    "Sauce piquante": "Épicerie",
    "Vinaigre de cidre": "Épicerie",
    "Pesto": "Épicerie",
    "Quinoa": "Épicerie",
    "Boulgour": "Épicerie",
    "Paprika": "Épicerie",
    "Chapelure": "Épicerie",
    "Lait de coco": "Épicerie",
    "Levure chimique": "Épicerie",
    "Chocolat pâtissier": "Épicerie",
    "Confiture de fraises": "Épicerie",
    "Sucre vanillé": "Épicerie",
    "Lentilles corail": "Épicerie",
    "Huile de tournesol": "Épicerie",
    "Poudre d'amandes": "Épicerie",
    "Marrons épluchés": "Épicerie",
    "Fruits confits": "Épicerie",
    "Amandes effilées": "Épicerie",
    "Levure boulangère": "Épicerie",
    "Sucre glace": "Épicerie",
    "Pépites de chocolat": "Épicerie",
    "Perles de sucre": "Épicerie",
    "Lentilles vertes": "Épicerie",
    "Vin rouge": "Épicerie",
    "Vin blanc": "Épicerie",
    "Bière brune": "Épicerie",
    "Rhum blanc": "Épicerie",
    "Champagne": "Épicerie",
    "Gousse de vanille": "Épicerie",
    "Poudre de protéine": "Épicerie",
    "Beurre de cacahuète": "Épicerie",
    "Tequila": "Épicerie",
    "Triple sec": "Épicerie",
    "Prosecco": "Épicerie",
    "Apérol": "Épicerie",
    "Eau gazeuse": "Épicerie",
    "Sucre de canne": "Épicerie",
    "Jus d'ananas": "Épicerie",
    "Jus d'orange": "Épicerie",
    "Sirop de grenadine": "Épicerie",
    "Cassonade": "Épicerie",
    "Pain d'épices": "Épicerie",
    "Cornichons": "Épicerie",
    "Vermicelles de riz": "Épicerie",
    "Sauce poisson": "Épicerie",
    "Champignons noirs déshydratés": "Épicerie",
    "Cumin": "Épicerie",
    "Cacahuètes": "Épicerie",
    "Cannelloni": "Épicerie",
    "Polenta": "Épicerie",
    "Boudoirs": "Épicerie",
    "Café": "Épicerie",
    "Flocons d'avoine": "Épicerie",
    "Graines de chia": "Épicerie",
    "Poudre de cacao non sucrée": "Épicerie",
    "Céréales": "Épicerie",
    // Surgelés
    "Poisson pané": "Surgelés",
    "Petits pois surgelés": "Surgelés",
    "Haricots verts surgelés": "Surgelés",
    "Épinards surgelés": "Surgelés",
    "Crevettes décortiquées": "Surgelés",
    "Noix de Saint-Jacques": "Surgelés",
    // Boulangerie
    "Pain de mie": "Boulangerie",
    "Pains burger": "Boulangerie",
    "Baguettes": "Boulangerie",
    "Pains naan": "Boulangerie",
    // Recettes d'anime et de jeux vidéo
    "Laurier": "Épicerie",
    "Ciboulette": "Fruits et légumes",
    "Vinaigre blanc": "Épicerie",
    "Chocolat blanc": "Épicerie",
    "Coulis de fraises": "Épicerie",
    "Colorant alimentaire": "Épicerie",
    "Myrtilles": "Fruits et légumes",
    "Raisins": "Fruits et légumes",
    "Courge kabocha": "Fruits et légumes",
    "Mirin sans alcool": "Épicerie",
    "Dashi instantané": "Épicerie",
    "Thon frais": "Viande et poisson",
    "Concentré de tomate": "Épicerie",
    "Gorgonzola": "Crèmerie",
    "Riz à sushi": "Épicerie",
    "Algue kombu": "Épicerie",
    "Champignons shiitake séchés": "Épicerie",
    "Umeboshi": "Épicerie",
    "Praliné": "Épicerie",
    "Haricots rouges azuki": "Épicerie",
    "Farine de riz gluant": "Épicerie",
    "Brie": "Crèmerie",
    "Graines de sésame": "Épicerie",
    "Fruits rouges": "Fruits et légumes",
    "Arôme de vanille": "Épicerie",
    "Glace à la vanille": "Surgelés",
    "Demi-pêches au sirop": "Épicerie",
    "Cerises": "Fruits et légumes",
    "Lait en poudre": "Épicerie",
    "Farine de riz": "Épicerie",
    "Lait concentré sucré": "Épicerie",
    "Riz gluant": "Épicerie",
    "Pâte de haricots rouges sucrée": "Épicerie",
    "Feuilles de sakura comestibles": "Épicerie",
    "Nouilles soba": "Épicerie",
    "Nouilles udon": "Épicerie",
    "Daikon": "Fruits et légumes",
    "Framboises": "Fruits et légumes",
    "Amandes": "Épicerie",
    "Noix": "Épicerie",
    "Fleur de sel": "Épicerie",
    "Cannelle": "Épicerie",
    "Gingembre en poudre": "Épicerie",
    "Confiture d'abricot": "Épicerie",
    "Pruneaux dénoyautés": "Épicerie",
    "Abricots secs": "Épicerie",
    "Raisins secs": "Épicerie",
    "Gochujang": "Épicerie",
    "Tofu": "Épicerie",
    "Beni shoga": "Épicerie",
    "Carpaccio de truffe": "Épicerie",
    "Chocolat au lait": "Épicerie",
    "Fécule de maïs": "Épicerie",
    "Roquette": "Fruits et légumes",
    "Chinchard": "Viande et poisson",
    "Chapelure panko": "Épicerie",
    "Chou vert": "Fruits et légumes",
    "Pêche": "Fruits et légumes",
    "Sirop d'érable": "Épicerie",
    "Mélange pour tempura": "Épicerie",
    "Origan": "Épicerie",
    "Flocons de bonite (katsuobushi)": "Épicerie",
    "Nori": "Épicerie",
    "Wasabi": "Épicerie",
    "Mentsuyu": "Épicerie",
    "Bouquet garni": "Fruits et légumes",
    "Matcha": "Épicerie",
    "Filets d'anchois": "Épicerie",
    "Pastèque": "Fruits et légumes",
    "Fruit du dragon": "Fruits et légumes",
    "Radis": "Fruits et légumes",
    "Yaourt aromatisé": "Crèmerie",
    "Coriandre en poudre": "Épicerie",
    "Tomates cerises": "Fruits et légumes",
    "Oignons rouges": "Fruits et légumes",
    "Sucre de palme": "Épicerie",
    "Pâte de tamarin": "Épicerie",
    "Crevettes séchées": "Épicerie",
    "Radis thaïlandais sucré": "Épicerie",
    "Piment en paillettes": "Épicerie",
    "Cardamome": "Épicerie",
    "Noix de muscade": "Épicerie",
    "Oranges confites": "Épicerie",
    "Bigarreaux confits": "Épicerie",
    "Coulis de fruits rouges": "Épicerie",
    "Piment séché": "Épicerie",
    "Câpres": "Épicerie",
    "Miso": "Épicerie",
    "Mélasse": "Épicerie",
    "Clou de girofle": "Épicerie",
    // Recettes SeizeMay
    "Bacon": "Viande et poisson",
    "Oignons frits": "Épicerie",
    "Frites surgelées": "Surgelés",
    "Tenders de poulet": "Surgelés",
    "Sauce barbecue": "Épicerie",
    "Sauce fromagère": "Épicerie",
    "Skyr": "Crèmerie",
    "Chocolat noir": "Épicerie",
    // Boissons maison
    "Eau": "Épicerie",
    "Badiane": "Épicerie",
    "Bâton de cannelle": "Épicerie",
    "Coriandre en grains": "Épicerie",
    "Bicarbonate de soude": "Épicerie",
    "Eau-de-vie": "Épicerie",
    "Grenades": "Fruits et légumes",
    "Noix vertes": "Fruits et légumes",
    "Feuilles de cerise": "Fruits et légumes",
    // Galettes des rois
    "Eau de fleur d'oranger": "Épicerie",
    "Caramel au beurre salé": "Épicerie",
    // Bocaux maison
    "Sucre gélifiant": "Épicerie",
    "Tomates vertes": "Fruits et légumes",
    "Graines de moutarde": "Épicerie",
    "Aneth frais": "Fruits et légumes",
    "Curcuma": "Épicerie",
    "Piment d'Espelette": "Épicerie",
    // Bocaux de grand-mère
    "Cornichons frais": "Fruits et légumes",
    "Estragon frais": "Fruits et légumes",
    "Figues": "Fruits et légumes",
    "Pêches": "Fruits et légumes",
    "Filets de sardine": "Viande et poisson"
  };

  // Prix indicatifs (marques distributeur) pour l'unité utilisée dans les plats.
  const PRICES = {
    "Oignons": 0.30,
    "Oignons verts": 0.40,
    "Ail": 0.12,
    "Carottes": 0.0018,
    "Courgettes": 0.0028,
    "Pommes de terre": 0.0015,
    "Poireaux": 0.70,
    "Tomates": 0.50,
    "Champignons de Paris": 0.006,
    "Salade verte": 1.00,
    "Persil frais": 1.00,
    "Thym frais": 1.00,
    "Poivrons": 0.90,
    "Citron": 0.50,
    "Citron vert": 0.40,
    "Curcuma frais": 0.60,
    "Betterave": 0.80,
    "Potiron": 0.002,
    "Ananas": 2.00,
    "Aubergines": 1.00,
    "Basilic frais": 1.30,
    "Chou-fleur": 2.00,
    "Pommes": 0.45,
    "Gingembre": 0.80,
    "Avocat": 1.20,
    "Patates douces": 0.0025,
    "Épinards frais": 0.006,
    "Brocoli": 1.50,
    "Concombre": 1.00,
    "Coriandre fraîche": 1.20,
    "Bananes": 0.30,
    "Oranges": 0.60,
    "Menthe fraîche": 1.20,
    "Fraises": 0.008,
    "Asperges": 0.012,
    "Poires": 0.60,
    "Navets": 0.50,
    "Échalote": 0.40,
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
    "Filets de poulet": 0.010,
    "Bœuf à griller": 0.018,
    "Bœuf à émincer": 0.018,
    "Filet de bœuf": 0.032,
    "Gigot d'agneau": 0.016,
    "Dinde": 0.009,
    "Rôti de porc": 0.011,
    "Saucisses de Strasbourg": 0.35,
    "Épaule de veau": 0.018,
    "Côtes de porc": 0.009,
    "Épaule d'agneau": 0.016,
    "Lait": 0.001,
    "Beurre": 0.009,
    "Crème fraîche": 0.0035,
    "Crème liquide 35 %": 0.004,
    "Fromage râpé": 0.009,
    "Parmesan râpé": 0.016,
    "Œufs": 0.30,
    "Emmental en tranches": 0.35,
    "Mozzarella": 0.90,
    "Pâte brisée": 1.30,
    "Pâte à pizza": 1.20,
    "Pâte feuilletée": 1.40,
    "Bûche de chèvre": 2.20,
    "Reblochon": 3.20,
    "Fromage à raclette": 0.012,
    "Beaufort": 0.022,
    "Cheddar râpé": 0.014,
    "Feta": 0.018,
    "Roquefort": 0.025,
    "Comté": 0.022,
    "Yaourt nature": 0.003,
    "Pâtes fraîches": 0.004,
    "Saumon fumé": 0.035,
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
    "Vinaigre de riz": 0.005,
    "Coulis de tomate": 0.002,
    "Olives noires dénoyautées": 1.00,
    "Pois chiches": 0.90,
    "Sucre": 0.0012,
    "Curry": 0.015,
    "Sauce soja": 0.006,
    "Sauce soja claire": 0.005,
    "Sauce soja noire": 0.006,
    "Sauce huître": 0.007,
    "Vin de Shaoxing": 0.01,
    "Huile de sésame": 0.015,
    "Fécule de pomme de terre": 0.004,
    "Bicarbonate alimentaire": 0.005,
    "Poivre noir concassé": 0.025,
    "Nouilles chinoises": 0.003,
    "Nouilles de riz plates": 0.004,
    "Crozets": 0.004,
    "Tortillas": 0.30,
    "Haricots rouges": 0.90,
    "Maïs en conserve": 0.85,
    "Épices mexicaines": 0.015,
    "Moutarde": 0.004,
    "Miel": 0.012,
    "Poivre noir": 0.03,
    "Cayenne": 0.03,
    "Ail en poudre": 0.03,
    "Chili en poudre": 0.03,
    "Ketchup": 0.004,
    "Mayonnaise": 0.006,
    "Piments chipotle en sauce adobo": 0.45,
    "Sauce piquante": 0.006,
    "Vinaigre de cidre": 0.004,
    "Pesto": 0.014,
    "Quinoa": 0.006,
    "Boulgour": 0.003,
    "Paprika": 0.015,
    "Chapelure": 0.004,
    "Lait de coco": 0.004,
    "Levure chimique": 0.25,
    "Chocolat pâtissier": 0.009,
    "Confiture de fraises": 0.004,
    "Sucre vanillé": 0.20,
    "Lentilles corail": 0.003,
    "Huile de tournesol": 0.003,
    "Poudre d'amandes": 0.012,
    "Marrons épluchés": 0.006,
    "Fruits confits": 0.018,
    "Amandes effilées": 0.014,
    "Levure boulangère": 0.25,
    "Sucre glace": 0.003,
    "Pépites de chocolat": 0.009,
    "Perles de sucre": 0.012,
    "Lentilles vertes": 0.003,
    "Vin rouge": 0.004,
    "Vin blanc": 0.004,
    "Bière brune": 0.003,
    "Rhum blanc": 0.022,
    "Champagne": 0.03,
    "Gousse de vanille": 2.50,
    "Poudre de protéine": 0.025,
    "Beurre de cacahuète": 0.012,
    "Tequila": 0.03,
    "Triple sec": 0.02,
    "Prosecco": 0.013,
    "Apérol": 0.02,
    "Eau gazeuse": 0.0007,
    "Sucre de canne": 0.004,
    "Jus d'ananas": 0.002,
    "Jus d'orange": 0.0025,
    "Sirop de grenadine": 0.006,
    "Cassonade": 0.002,
    "Pain d'épices": 0.20,
    "Cornichons": 0.25,
    "Poisson pané": 0.65,
    "Petits pois surgelés": 0.0028,
    "Haricots verts surgelés": 0.003,
    "Épinards surgelés": 0.003,
    "Crevettes décortiquées": 0.016,
    "Noix de Saint-Jacques": 0.022,
    "Pain de mie": 1.30,
    "Pains burger": 0.45,
    "Baguettes": 1.00,
    "Endives": 0.9,
    "Choucroute": 0.004,
    "Pousses de soja": 0.006,
    "Chou chinois": 2.50,
    "Moules": 0.0035,
    "Calamars": 0.012,
    "Filets de truite": 0.018,
    "Morue": 0.016,
    "Lapin": 0.013,
    "Poulet rôti": 8.50,
    "Viande hachée de porc": 0.011,
    "Gnocchis": 0.004,
    "Ricotta": 0.009,
    "Mascarpone": 0.012,
    "Fromage blanc": 0.0035,
    "Yaourt grec": 0.006,
    "Vermicelles de riz": 0.003,
    "Sauce poisson": 0.007,
    "Champignons noirs déshydratés": 0.03,
    "Cumin": 0.02,
    "Cacahuètes": 0.012,
    "Cannelloni": 0.004,
    "Polenta": 0.003,
    "Boudoirs": 0.006,
    "Café": 0.01,
    "Flocons d'avoine": 0.003,
    "Graines de chia": 0.015,
    "Poudre de cacao non sucrée": 0.01,
    "Céréales": 0.004,
    "Pains naan": 1,
    // Recettes d'anime et de jeux vidéo
    "Laurier": 0.1,
    "Ciboulette": 1,
    "Vinaigre blanc": 0.003,
    "Chocolat blanc": 0.012,
    "Coulis de fraises": 0.005,
    "Colorant alimentaire": 2,
    "Myrtilles": 0.015,
    "Raisins": 0.006,
    "Courge kabocha": 0.003,
    "Mirin sans alcool": 0.006,
    "Dashi instantané": 0.02,
    "Thon frais": 0.025,
    "Concentré de tomate": 0.008,
    "Gorgonzola": 0.02,
    "Riz à sushi": 0.004,
    "Algue kombu": 0.02,
    "Champignons shiitake séchés": 0.04,
    "Umeboshi": 0.45,
    "Praliné": 0.015,
    "Haricots rouges azuki": 0.006,
    "Farine de riz gluant": 0.012,
    "Brie": 0.012,
    "Graines de sésame": 0.01,
    "Fruits rouges": 0.012,
    "Arôme de vanille": 0.02,
    "Glace à la vanille": 4.5,
    "Demi-pêches au sirop": 0.3,
    "Cerises": 0.01,
    "Lait en poudre": 0.01,
    "Farine de riz": 0.006,
    "Lait concentré sucré": 0.008,
    "Riz gluant": 0.005,
    "Pâte de haricots rouges sucrée": 0.008,
    "Feuilles de sakura comestibles": 0.3,
    "Nouilles soba": 0.004,
    "Nouilles udon": 0.004,
    "Daikon": 0.003,
    "Framboises": 0.012,
    "Amandes": 0.012,
    "Noix": 0.014,
    "Fleur de sel": 0.01,
    "Cannelle": 0.03,
    "Gingembre en poudre": 0.03,
    "Confiture d'abricot": 0.006,
    "Pruneaux dénoyautés": 0.008,
    "Abricots secs": 0.01,
    "Raisins secs": 0.006,
    "Gochujang": 0.008,
    "Tofu": 0.006,
    "Beni shoga": 0.012,
    "Carpaccio de truffe": 0.15,
    "Chocolat au lait": 0.01,
    "Fécule de maïs": 0.004,
    "Roquette": 0.012,
    "Chinchard": 1.5,
    "Chapelure panko": 0.006,
    "Chou vert": 0.002,
    "Pêche": 0.005,
    "Sirop d'érable": 0.02,
    "Mélange pour tempura": 0.008,
    "Origan": 0.025,
    "Flocons de bonite (katsuobushi)": 0.03,
    "Nori": 0.025,
    "Wasabi": 0.03,
    "Mentsuyu": 0.008,
    "Bouquet garni": 1.5,
    "Matcha": 0.08,
    "Filets d'anchois": 0.15,
    "Pastèque": 0.002,
    "Fruit du dragon": 0.008,
    "Radis": 0.15,
    "Yaourt aromatisé": 0.0035,
    "Coriandre en poudre": 0.03,
    "Tomates cerises": 0.008,
    "Oignons rouges": 0.4,
    "Sucre de palme": 0.008,
    "Pâte de tamarin": 0.01,
    "Crevettes séchées": 0.03,
    "Radis thaïlandais sucré": 0.012,
    "Piment en paillettes": 0.04,
    "Cardamome": 0.06,
    "Noix de muscade": 0.04,
    "Oranges confites": 0.012,
    "Bigarreaux confits": 0.012,
    "Coulis de fruits rouges": 0.005,
    "Piment séché": 0.3,
    "Câpres": 0.01,
    "Miso": 0.006,
    "Mélasse": 0.01,
    "Clou de girofle": 0.05,
    // Recettes SeizeMay
    "Bacon": 0.30,
    "Oignons frits": 0.015,
    "Frites surgelées": 0.0025,
    "Tenders de poulet": 0.85,
    "Sauce barbecue": 0.004,
    "Sauce fromagère": 0.006,
    "Skyr": 0.005,
    "Chocolat noir": 0.012,
    // Boissons maison
    "Eau": 0.0002,
    "Badiane": 0.10,
    "Bâton de cannelle": 0.30,
    "Coriandre en grains": 0.04,
    "Bicarbonate de soude": 0.01,
    "Eau-de-vie": 0.025,
    "Grenades": 1.50,
    "Noix vertes": 0.15,
    "Feuilles de cerise": 0.005,
    // Galettes des rois
    "Eau de fleur d'oranger": 0.02,
    "Caramel au beurre salé": 0.01,
    // Bocaux maison
    "Sucre gélifiant": 0.0035,
    "Tomates vertes": 0.004,
    "Graines de moutarde": 0.02,
    "Aneth frais": 1.00,
    "Curcuma": 0.03,
    "Piment d'Espelette": 0.06,
    // Bocaux de grand-mère
    "Cornichons frais": 0.004,
    "Estragon frais": 1.00,
    "Figues": 0.006,
    "Pêches": 0.80,
    "Filets de sardine": 0.012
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
      ] },
    { id: "d36", name: "Poulet sauté chinois aux légumes", tags: ["rapide", "chinoise"], minutes: 30,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Poivrons", 2, "piece"), ing("Carottes", 300, "g"), ing("Oignons", 2, "piece"),
        ing("Ail", 2, "gousse"), ing("Gingembre", 1, "piece"), ing("Sauce soja", 60, "ml"), ing("Huile d'olive", 30, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Couper les filets de poulet en lamelles et les faire mariner 10 minutes dans la moitié de la sauce soja.",
        "Émincer les poivrons, les carottes, les oignons, l'ail et le gingembre.",
        "Faire sauter le poulet 5 minutes dans l'huile d'olive à feu vif, puis ajouter les légumes et cuire 8 minutes.",
        "Ajouter le reste de sauce soja, mélanger et servir avec le riz cuit."
      ] },
    { id: "d37", name: "Nouilles chinoises aux crevettes", tags: ["rapide", "chinoise"], minutes: 25,
      ingredients: [
        ing("Nouilles chinoises", 500, "g"), ing("Crevettes décortiquées", 300, "g"), ing("Poivrons", 2, "piece"), ing("Carottes", 200, "g"),
        ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Gingembre", 1, "piece"), ing("Sauce soja", 50, "ml"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire cuire les nouilles chinoises selon le paquet, puis les égoutter.",
        "Émincer les légumes, l'ail et le gingembre, et les faire sauter 5 minutes dans l'huile d'olive.",
        "Ajouter les crevettes et cuire 4 minutes jusqu'à ce qu'elles soient roses.",
        "Ajouter les nouilles et la sauce soja, mélanger 2 minutes et servir."
      ] },
    { id: "d38", name: "Bœuf sauté aux oignons et poivrons", tags: ["rapide", "chinoise"], minutes: 25,
      ingredients: [
        ing("Bœuf à griller", 500, "g"), ing("Oignons", 2, "piece"), ing("Poivrons", 3, "piece"), ing("Ail", 1, "gousse"),
        ing("Gingembre", 1, "piece"), ing("Sauce soja", 50, "ml"), ing("Huile d'olive", 20, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Couper le bœuf en fines lamelles et les légumes en lanières.",
        "Faire sauter le bœuf 2 minutes à feu vif dans l'huile d'olive, puis le réserver.",
        "Faire revenir les oignons, les poivrons, l'ail et le gingembre 6 minutes.",
        "Remettre le bœuf, ajouter la sauce soja, mélanger et servir avec le riz."
      ] },
    { id: "d39", name: "Soupe de nouilles chinoises au poulet", tags: ["soupe", "pas-cher", "chinoise"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 400, "g"), ing("Nouilles chinoises", 250, "g"), ing("Bouillon cube", 2, "piece"), ing("Carottes", 200, "g"),
        ing("Champignons de Paris", 200, "g"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Gingembre", 1, "piece"), ing("Sauce soja", 40, "ml")
      ],
      steps: [
        "Faire chauffer 1,5 litre d'eau avec les bouillons cubes.",
        "Ajouter les carottes en rondelles, les champignons émincés, l'oignon, l'ail et le gingembre, puis cuire 10 minutes.",
        "Ajouter le poulet coupé en morceaux et cuire 10 minutes.",
        "Ajouter les nouilles chinoises, la sauce soja et cuire 3 minutes avant de servir."
      ] },
    { id: "d40", name: "Tartiflette", tags: ["avance"], minutes: 60,
      ingredients: [
        ing("Reblochon", 1, "piece"), ing("Pommes de terre", 1200, "g"), ing("Lardons", 250, "g"),
        ing("Oignons", 2, "piece"), ing("Crème fraîche", 100, "ml"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Éplucher les pommes de terre et les faire cuire 15 minutes à l'eau, puis les couper en rondelles.",
        "Faire revenir les lardons et les oignons dans l'huile d'olive.",
        "Dans un plat, étaler les pommes de terre, ajouter les lardons et la crème fraîche.",
        "Couper le reblochon en deux dans l'épaisseur et le poser sur le dessus, croûte vers le haut.",
        "Cuire 25 minutes au four à 200 °C jusqu'à ce que le fromage soit fondu."
      ] },
    { id: "d41", name: "Raclette et charcuterie", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Fromage à raclette", 800, "g"), ing("Pommes de terre", 1200, "g"), ing("Jambon", 10, "tranche"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Éplucher les pommes de terre et les faire cuire 20 minutes à l'eau salée.",
        "Couper le fromage à raclette en tranches et le jambon en morceaux.",
        "Faire fondre le fromage à l'appareil à raclette et servir avec les pommes de terre chaudes.",
        "Accompagner de la salade assaisonnée."
      ] },
    { id: "d42", name: "Crozets au Beaufort", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Crozets", 500, "g"), ing("Beaufort", 150, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Lardons", 200, "g"), ing("Oignons", 2, "piece")
      ],
      steps: [
        "Faire cuire les crozets 15 minutes dans l'eau bouillante salée, puis les égoutter.",
        "Faire revenir les lardons et les oignons à la poêle.",
        "Râper le Beaufort et l'ajouter avec la crème fraîche dans la poêle.",
        "Ajouter les crozets, mélanger 2 minutes à feu doux et servir."
      ] },
    { id: "d43", name: "Salade de crozets au Beaufort", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Crozets", 300, "g"), ing("Beaufort", 150, "g"), ing("Jambon", 6, "tranche"), ing("Tomates", 4, "piece"),
        ing("Salade verte", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Vinaigre balsamique", 15, "ml")
      ],
      steps: [
        "Faire cuire les crozets 15 minutes, les égoutter et les refroidir sous l'eau froide.",
        "Couper le Beaufort, le jambon et les tomates en petits morceaux.",
        "Mélanger les crozets, la salade, le jambon, le fromage et les tomates.",
        "Assaisonner avec l'huile d'olive et le vinaigre balsamique."
      ] },
    { id: "d44", name: "Tacos mexicains au bœuf", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Tortillas", 10, "piece"), ing("Viande hachée de bœuf", 500, "g"), ing("Oignons", 1, "piece"), ing("Poivrons", 2, "piece"),
        ing("Haricots rouges", 1, "boite"), ing("Maïs en conserve", 1, "boite"), ing("Épices mexicaines", 15, "g"),
        ing("Cheddar râpé", 120, "g"), ing("Salade verte", 1, "piece"), ing("Tomates", 3, "piece")
      ],
      steps: [
        "Faire revenir les oignons et les poivrons émincés, puis ajouter la viande hachée et les épices.",
        "Ajouter les haricots rouges égouttés et le maïs, puis cuire 8 minutes.",
        "Réchauffer les tortillas à la poêle sèche.",
        "Garnir les tortillas de viande, de salade, de tomates et de cheddar râpé, puis refermer."
      ] },
    { id: "d46", name: "Fajitas de poulet", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Poivrons", 3, "piece"), ing("Oignons", 2, "piece"), ing("Tortillas", 10, "piece"),
        ing("Épices mexicaines", 15, "g"), ing("Huile d'olive", 25, "ml"), ing("Cheddar râpé", 100, "g"),
        ing("Crème fraîche", 150, "ml"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Couper le poulet, les poivrons et les oignons en lanières.",
        "Faire sauter le poulet avec les épices dans l'huile d'olive 8 minutes, puis ajouter les poivrons et les oignons et cuire 6 minutes.",
        "Réchauffer les tortillas à la poêle sèche.",
        "Garnir les tortillas de poulet, de salade, de cheddar et de crème fraîche, puis rouler."
      ] },
    { id: "d47", name: "Salade mexicaine au maïs, avocat et haricots rouges", tags: ["rapide", "vegetarien", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Salade verte", 1, "piece"), ing("Maïs en conserve", 1, "boite"), ing("Haricots rouges", 1, "boite"), ing("Avocat", 2, "piece"),
        ing("Tomates", 4, "piece"), ing("Oignons", 1, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Tortillas", 6, "piece")
      ],
      steps: [
        "Couper les tortillas en lanières et les griller 5 minutes au four à 200 °C.",
        "Égoutter le maïs et les haricots rouges, puis couper les tomates, l'avocat et l'oignon.",
        "Mélanger la salade, les légumes, les haricots et le maïs.",
        "Assaisonner avec le jus de citron et l'huile d'olive, et servir avec les lanières de tortillas grillées."
      ] },
    { id: "d48", name: "Poulet crémeux aux champignons et pommes de terre rissolées", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Champignons de Paris", 300, "g"), ing("Pommes de terre", 800, "g"),
        ing("Crème fraîche", 200, "ml"), ing("Moutarde", 20, "g"), ing("Ail", 2, "gousse"),
        ing("Oignons", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Laver les pommes de terre, les couper en quartiers et les faire rissoler 20 minutes à la poêle dans la moitié de l'huile d'olive avec l'ail et le persil.",
        "Couper les filets de poulet en lanières et les saisir 6 minutes dans le reste de l'huile d'olive.",
        "Ajouter les champignons émincés et l'oignon, puis cuire 5 minutes.",
        "Incorporer la crème fraîche et la moutarde, laisser épaissir 3 minutes à feu doux et servir avec les pommes de terre."
      ] },
    { id: "d49", name: "Saumon rôti, quinoa citronné et courgettes grillées", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Pavés de saumon", 600, "g"), ing("Quinoa", 300, "g"), ing("Courgettes", 3, "piece"),
        ing("Citron", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 30, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Préchauffer le four à 200 °C et cuire les pavés de saumon 15 minutes avec un filet d'huile d'olive, du sel et du poivre.",
        "Rincer le quinoa et le faire cuire 12 minutes dans deux fois son volume d'eau salée.",
        "Couper les courgettes en rondelles et les griller 5 minutes de chaque côté à la poêle avec l'ail.",
        "Mélanger le quinoa avec le jus de citron et le persil ciselé, puis servir avec le saumon et les courgettes."
      ] },
    { id: "d51", name: "Wraps de poulet au paprika et sauce yaourt-citron", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Filets de poulet", 500, "g"), ing("Tortillas", 10, "piece"), ing("Salade verte", 1, "piece"),
        ing("Tomates", 3, "piece"), ing("Concombre", 1, "piece"), ing("Yaourt nature", 200, "g"),
        ing("Citron", 1, "piece"), ing("Paprika", 10, "g"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 25, "ml")
      ],
      steps: [
        "Mélanger le yaourt avec le jus de citron, l'ail écrasé, du sel et du poivre pour faire la sauce.",
        "Couper les filets de poulet en lanières, les enrober de paprika et les faire dorer 8 minutes dans l'huile d'olive.",
        "Couper la salade, les tomates et le concombre en petits morceaux.",
        "Réchauffer les tortillas à la poêle sèche, puis les garnir de poulet, de légumes et de sauce, et les rouler."
      ] },
    { id: "d52", name: "Gratin de pâtes fraîches au pesto, tomates et mozzarella", tags: ["vegetarien", "rapide"], minutes: 35,
      ingredients: [
        ing("Pâtes fraîches", 600, "g"), ing("Pesto", 120, "g"), ing("Tomates", 5, "piece"),
        ing("Mozzarella", 2, "piece"), ing("Crème fraîche", 150, "ml"), ing("Parmesan râpé", 60, "g"),
        ing("Basilic frais", 1, "bouquet"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C et cuire les pâtes fraîches 3 minutes dans l'eau bouillante salée.",
        "Mélanger les pâtes égouttées avec le pesto, la crème fraîche et l'ail écrasé.",
        "Couper les tomates en rondelles et la mozzarella en dés.",
        "Verser les pâtes dans un plat huilé, ajouter les tomates, la mozzarella et le parmesan, puis gratiner 20 minutes.",
        "Parsemer de basilic frais avant de servir."
      ] },
    { id: "d54", name: "Buddha bowl de patates douces rôties, pois chiches et avocat", tags: ["bowl", "vegetarien"], minutes: 40,
      ingredients: [
        ing("Patates douces", 800, "g"), ing("Pois chiches", 1, "boite"), ing("Avocat", 2, "piece"),
        ing("Épinards frais", 150, "g"), ing("Concombre", 1, "piece"), ing("Yaourt nature", 150, "g"),
        ing("Citron", 1, "piece"), ing("Paprika", 10, "g"), ing("Feta", 100, "g"), ing("Huile d'olive", 30, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C, couper les patates douces en dés et les rôtir 25 minutes avec l'huile d'olive et le paprika.",
        "Égoutter les pois chiches et les faire dorer 6 minutes à la poêle avec un peu de paprika.",
        "Mélanger le yaourt avec le jus de citron, du sel et du poivre pour faire la sauce.",
        "Partager les épinards dans les bols, ajouter les patates douces, les pois chiches, le concombre, l'avocat et la feta.",
        "Napper de sauce au yaourt et servir."
      ] },
    { id: "d55", name: "Burgers au bœuf, oignons caramélisés et frites de patates douces", tags: [], minutes: 40,
      ingredients: [
        ing("Steak haché", 5, "piece"), ing("Pains burger", 5, "piece"), ing("Oignons", 2, "piece"),
        ing("Cheddar râpé", 100, "g"), ing("Salade verte", 1, "piece"), ing("Tomates", 2, "piece"),
        ing("Moutarde", 20, "g"), ing("Patates douces", 700, "g"), ing("Huile d'olive", 25, "ml"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C, couper les patates douces en frites et les cuire 25 minutes avec l'huile d'olive, du sel et du poivre.",
        "Émincer les oignons et les faire caraméliser 12 minutes à la poêle avec le beurre.",
        "Cuire les steaks hachés 3 minutes de chaque côté et poser le cheddar dessus pour qu'il fonde.",
        "Toaster les pains burger, puis les garnir de salade, de tomate, de steak, d'oignons et d'un peu de moutarde.",
        "Servir les burgers avec les frites de patates douces."
      ] },
    { id: "d56", name: "Poulet pané au parmesan, boulgour et salade de brocoli", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Parmesan râpé", 80, "g"), ing("Chapelure", 80, "g"),
        ing("Farine", 50, "g"), ing("Œufs", 2, "piece"), ing("Boulgour", 250, "g"),
        ing("Brocoli", 1, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 40, "ml")
      ],
      steps: [
        "Cuire le boulgour 12 minutes dans deux fois son volume d'eau salée, puis l'égoutter.",
        "Couper le brocoli en petits bouquets et le cuire 5 minutes à la vapeur.",
        "Mélanger la chapelure avec le parmesan. Passer les filets de poulet dans la farine, puis dans les œufs battus, puis dans la chapelure.",
        "Faire dorer le poulet 6 minutes de chaque côté dans l'huile d'olive à feu moyen.",
        "Mélanger le boulgour et le brocoli avec le jus de citron, puis servir avec le poulet."
      ] },
    { id: "d57", name: "Soupe thaïe de crevettes au lait de coco et nouilles", tags: ["soupe", "rapide"], minutes: 30,
      ingredients: [
        ing("Crevettes décortiquées", 300, "g"), ing("Lait de coco", 400, "ml"), ing("Nouilles chinoises", 250, "g"),
        ing("Champignons de Paris", 200, "g"), ing("Poivrons", 1, "piece"), ing("Carottes", 200, "g"),
        ing("Gingembre", 1, "piece"), ing("Ail", 1, "gousse"), ing("Bouillon cube", 1, "piece"), ing("Coriandre fraîche", 1, "bouquet")
      ],
      steps: [
        "Faire chauffer 1 litre d'eau avec le bouillon cube, le lait de coco, l'ail et le gingembre émincés.",
        "Ajouter les carottes en rondelles, le poivron en lanières et les champignons émincés, puis cuire 8 minutes.",
        "Ajouter les nouilles chinoises et les crevettes, puis cuire 4 minutes.",
        "Servir la soupe bien chaude avec de la coriandre ciselée."
      ] },
    { id: "d58", name: "Tartines de chèvre au miel et tomates rôties", tags: ["tartine", "vegetarien", "rapide"], minutes: 25,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Bûche de chèvre", 1, "piece"), ing("Miel", 30, "g"),
        ing("Tomates", 4, "piece"), ing("Salade verte", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les tomates en deux.",
        "Poser les tomates sur une plaque, les arroser d'huile d'olive et les rôtir 12 minutes.",
        "Couper les baguettes en deux dans la longueur et les toaster 3 minutes au four.",
        "Garnir les tartines de tomates rôties et de rondelles de chèvre, arroser de miel et parsemer d'herbes de Provence.",
        "Repasser 5 minutes au four et servir avec la salade."
      ] },
    { id: "d59", name: "Pâtes fraîches crémeuses aux épinards et au saumon fumé", tags: ["rapide"], minutes: 25,
      ingredients: [
        ing("Pâtes fraîches", 600, "g"), ing("Épinards frais", 200, "g"), ing("Saumon fumé", 200, "g"),
        ing("Crème fraîche", 200, "ml"), ing("Ail", 1, "gousse"), ing("Parmesan râpé", 60, "g"),
        ing("Citron", 1, "piece"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Cuire les pâtes fraîches 3 minutes dans l'eau bouillante salée, puis les égoutter en gardant un peu d'eau de cuisson.",
        "Faire revenir l'ail dans l'huile d'olive, ajouter les épinards et cuire 3 minutes jusqu'à ce qu'ils soient fondants.",
        "Ajouter la crème fraîche, le parmesan et le jus de citron, puis mélanger.",
        "Incorporer les pâtes et le saumon fumé coupé en lanières, poivrer et servir aussitôt."
      ] },
    { id: "d60", name: "Bowl de riz, poulet teriyaki et avocat", tags: ["bowl", "rapide"], minutes: 30,
      ingredients: [
        ing("Filets de poulet", 500, "g"), ing("Riz", 300, "g"), ing("Avocat", 2, "piece"), ing("Concombre", 1, "piece"),
        ing("Carottes", 200, "g"), ing("Sauce soja", 60, "ml"), ing("Miel", 20, "g"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Cuire le riz selon le paquet et le répartir dans les bols.",
        "Couper les filets de poulet en lanières et les faire dorer 8 minutes dans l'huile d'olive avec l'ail émincé.",
        "Mélanger la sauce soja et le miel, verser sur le poulet et laisser réduire 2 minutes.",
        "Couper l'avocat, le concombre et les carottes, puis les disposer dans les bols avec le poulet."
      ] },
    { id: "d61", name: "Bowl méditerranéen de semoule, pois chiches rôtis et feta", tags: ["bowl", "vegetarien", "rapide"], minutes: 25,
      ingredients: [
        ing("Semoule à couscous", 300, "g"), ing("Pois chiches", 2, "boite"), ing("Feta", 150, "g"), ing("Tomates", 4, "piece"),
        ing("Concombre", 1, "piece"), ing("Oignons", 1, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 40, "ml"),
        ing("Persil frais", 1, "bouquet"), ing("Paprika", 10, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C, égoutter les pois chiches et les rôtir 15 minutes avec le paprika et la moitié de l'huile d'olive.",
        "Préparer la semoule selon le paquet et la laisser gonfler.",
        "Couper les tomates, le concombre, l'oignon et la feta en dés.",
        "Mélanger le jus de citron et le reste d'huile d'olive, puis répartir la semoule, les légumes, les pois chiches et la feta dans les bols."
      ] },
    { id: "d62", name: "Bowl de nouilles sautées au bœuf et légumes croquants", tags: ["bowl", "rapide", "chinoise"], minutes: 25,
      ingredients: [
        ing("Nouilles chinoises", 400, "g"), ing("Bœuf à griller", 500, "g"), ing("Poivrons", 2, "piece"), ing("Carottes", 200, "g"),
        ing("Concombre", 1, "piece"), ing("Ail", 1, "gousse"), ing("Gingembre", 1, "piece"), ing("Sauce soja", 60, "ml"), ing("Huile d'olive", 25, "ml")
      ],
      steps: [
        "Faire cuire les nouilles chinoises selon le paquet, puis les égoutter.",
        "Couper le bœuf en fines lamelles et les faire sauter 3 minutes à feu vif dans l'huile d'olive, puis les réserver.",
        "Faire revenir les poivrons, les carottes, l'ail et le gingembre 5 minutes, puis ajouter la sauce soja.",
        "Répartir les nouilles dans les bols, ajouter le bœuf et les légumes, puis le concombre coupé en fins bâtonnets."
      ] },
    { id: "d63", name: "Bowl de riz au thon, maïs et avocat", tags: ["bowl", "rapide", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Riz", 300, "g"), ing("Thon en conserve", 3, "boite"), ing("Maïs en conserve", 1, "boite"), ing("Avocat", 2, "piece"),
        ing("Concombre", 1, "piece"), ing("Tomates", 3, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Sauce soja", 20, "ml")
      ],
      steps: [
        "Cuire le riz selon le paquet, l'égoutter et le laisser tiédir.",
        "Égoutter le thon et le maïs, puis couper l'avocat, le concombre et les tomates en morceaux.",
        "Mélanger le jus de citron, l'huile d'olive et la sauce soja pour faire la sauce.",
        "Répartir le riz dans les bols, ajouter le thon, le maïs et les légumes, puis napper de sauce."
      ] },
    { id: "d64", name: "Tartines gratinées au thon et à la mozzarella", tags: ["tartine", "rapide"], minutes: 20,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Thon en conserve", 3, "boite"), ing("Mozzarella", 2, "piece"), ing("Tomates", 4, "piece"),
        ing("Crème fraîche", 100, "ml"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les baguettes en deux dans la longueur.",
        "Mélanger le thon égoutté avec la crème fraîche, les herbes de Provence et un filet d'huile d'olive.",
        "Étaler la préparation sur les tartines, ajouter les tomates en rondelles et la mozzarella en dés.",
        "Enfourner 12 minutes jusqu'à ce que le fromage soit gratiné, puis servir avec la salade."
      ] },
    { id: "d65", name: "Tartines au four au jambon et au fromage", tags: ["tartine", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Jambon", 8, "tranche"), ing("Fromage râpé", 150, "g"), ing("Crème fraîche", 150, "ml"),
        ing("Moutarde", 20, "g"), ing("Tomates", 2, "piece"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les baguettes en deux dans la longueur.",
        "Mélanger la crème fraîche avec la moutarde et en napper les tartines.",
        "Ajouter le jambon coupé en morceaux, les tomates en rondelles et le fromage râpé.",
        "Cuire 12 minutes au four et servir chaud avec la salade."
      ] },
    { id: "d66", name: "Tartines gratinées aux champignons et au chèvre", tags: ["tartine", "vegetarien", "rapide"], minutes: 25,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Champignons de Paris", 400, "g"), ing("Bûche de chèvre", 1, "piece"), ing("Crème fraîche", 100, "ml"),
        ing("Ail", 1, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et émincer les champignons.",
        "Les faire revenir 8 minutes dans l'huile d'olive avec l'ail, saler et poivrer.",
        "Couper les baguettes en deux dans la longueur, puis les garnir de champignons, de crème fraîche et de rondelles de chèvre.",
        "Cuire 10 minutes au four et parsemer de persil ciselé avant de servir avec la salade."
      ] },
    { id: "d67", name: "Tartines au four au poulet et aux poivrons", tags: ["tartine", "rapide"], minutes: 25,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Filets de poulet", 500, "g"), ing("Poivrons", 3, "piece"), ing("Crème fraîche", 150, "ml"),
        ing("Fromage râpé", 120, "g"), ing("Oignons", 1, "piece"), ing("Paprika", 8, "g"), ing("Huile d'olive", 25, "ml"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les poivrons et les oignons en lanières.",
        "Couper le poulet en lanières et le faire dorer 8 minutes dans l'huile d'olive avec le paprika, les poivrons et l'oignon.",
        "Ajouter la crème fraîche et mélanger 2 minutes.",
        "Garnir les baguettes coupées en deux de cette préparation, couvrir de fromage râpé et gratiner 10 minutes."
      ] },
    { id: "d71", name: "Soupe de tomates et poivrons rôtis", tags: ["soupe", "vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Tomates", 8, "piece"), ing("Poivrons", 3, "piece"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"),
        ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Basilic frais", 1, "bouquet"), ing("Crème fraîche", 100, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C, couper les tomates et les poivrons en deux et les poser sur une plaque.",
        "Ajouter les oignons et l'ail, arroser d'huile d'olive et rôtir 25 minutes.",
        "Transférer les légumes dans une casserole, ajouter le bouillon cube et 50 cl d'eau, puis cuire 5 minutes.",
        "Ajouter la crème fraîche, mixer et servir avec le basilic ciselé."
      ] },
    { id: "d72", name: "Gâteau au yaourt", tags: ["rapide", "pas-cher", "gouter"], minutes: 45,
      ingredients: [
        ing("Yaourt nature", 2, "piece"), ing("Œufs", 3, "piece"), ing("Sucre", 200, "g"), ing("Farine", 300, "g"),
        ing("Huile de tournesol", 100, "ml"), ing("Levure chimique", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule à gâteau.",
        "Mélanger les yaourts, les œufs, le sucre, la farine, l'huile et la levure dans un grand saladier.",
        "Verser la pâte dans le moule et cuire 35 minutes au four.",
        "Vérifier la cuisson avec la pointe d'un couteau, puis laisser refroidir avant de démouler."
      ] },
    { id: "d73", name: "Gâteau au chocolat", tags: ["gouter"], minutes: 50,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Beurre", 150, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 150, "g"),
        ing("Farine", 100, "g"), ing("Levure chimique", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule.",
        "Faire fondre le chocolat avec le beurre à feu doux, puis mélanger.",
        "Battre les œufs avec le sucre, ajouter la farine et la levure, puis le chocolat fondu.",
        "Verser dans le moule et cuire 30 minutes au four à 180 °C."
      ] },
    { id: "d74", name: "Gâteau roulé à la confiture", tags: ["gouter"], minutes: 35,
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Sucre", 120, "g"), ing("Farine", 100, "g"), ing("Levure chimique", 1, "sachet"),
        ing("Confiture de fraises", 250, "g"), ing("Sucre vanillé", 2, "sachet"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et poser une feuille de papier cuisson beurrée sur une plaque.",
        "Battre les œufs avec le sucre, ajouter la farine et la levure, puis étaler la pâte sur la plaque.",
        "Cuire 12 minutes, puis rouler le gâteau encore chaud avec le papier cuisson et le laisser refroidir.",
        "Dérouler le gâteau, étaler la confiture et le sucre vanillé, puis le rouler à nouveau."
      ] },
    { id: "d75", name: "Marbré au chocolat", tags: ["gouter"], minutes: 60,
      ingredients: [
        ing("Chocolat pâtissier", 150, "g"), ing("Beurre", 180, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 180, "g"),
        ing("Farine", 250, "g"), ing("Levure chimique", 1, "sachet"), ing("Lait", 80, "ml"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 170 °C et beurrer un moule à cake.",
        "Battre le beurre mou avec le sucre et le sucre vanillé, puis ajouter les œufs un par un, la farine et la levure.",
        "Séparer la pâte en deux. Ajouter le lait et le chocolat fondu dans la moitié.",
        "Verser les deux pâtes dans le moule en alternant les couches, puis cuire 45 minutes au four."
      ] },
    { id: "d76", name: "Mousse au chocolat", tags: ["dessert", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Œufs", 6, "piece"), ing("Sucre", 50, "g")
      ],
      steps: [
        "Faire fondre le chocolat au bain-marie, puis le laisser tiédir.",
        "Séparer les blancs des jaunes. Ajouter les jaunes au chocolat et mélanger.",
        "Monter les blancs en neige avec le sucre, puis les incorporer délicatement au chocolat.",
        "Verser dans des ramequins et mettre au frais 2 heures avant de servir."
      ] },
    { id: "d78", name: "Salade de fruits frais", tags: ["dessert", "rapide", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Bananes", 3, "piece"), ing("Oranges", 3, "piece"), ing("Citron", 1, "piece"),
        ing("Sucre", 40, "g"), ing("Menthe fraîche", 1, "bouquet")
      ],
      steps: [
        "Éplucher les pommes, les bananes et les oranges, puis les couper en morceaux.",
        "Mettre les fruits dans un grand saladier et ajouter le jus de citron.",
        "Saupoudrer de sucre, mélanger et mettre au frais 30 minutes.",
        "Servir frais avec quelques feuilles de menthe."
      ] },
    { id: "d79", name: "Flan pâtissier", tags: ["dessert", "avance"], minutes: 60,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Lait", 1000, "ml"), ing("Œufs", 5, "piece"), ing("Sucre", 180, "g"),
        ing("Farine", 100, "g"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et garnir un moule avec la pâte brisée.",
        "Battre les œufs avec le sucre, la farine et le sucre vanillé, puis ajouter le lait petit à petit.",
        "Verser la préparation sur la pâte et cuire 45 minutes au four jusqu'à ce que le flan soit doré.",
        "Laisser refroidir complètement et mettre au frais avant de servir."
      ] },
    { id: "d80", name: "Bowl de quinoa, poulet grillé et légumes rôtis", tags: ["bowl"], minutes: 35,
      ingredients: [
        ing("Quinoa", 300, "g"), ing("Filets de poulet", 500, "g"), ing("Courgettes", 2, "piece"), ing("Poivrons", 2, "piece"),
        ing("Tomates", 4, "piece"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Citron", 1, "piece"),
        ing("Huile d'olive", 35, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les courgettes, les poivrons, les tomates et l'oignon en morceaux.",
        "Déposer les légumes sur une plaque avec l'ail et la moitié de l'huile d'olive, puis rôtir 25 minutes.",
        "Cuire le quinoa 12 minutes dans deux fois son volume d'eau salée, puis l'égoutter.",
        "Faire griller les filets de poulet 6 minutes de chaque côté dans le reste d'huile d'olive et les couper en lamelles.",
        "Répartir le quinoa dans les bols, ajouter les légumes rôtis et le poulet, puis arroser de jus de citron et parsemer de persil."
      ] },
    { id: "d81", name: "Bowl de riz aux crevettes sautées et légumes croquants", tags: ["bowl", "rapide", "chinoise"], minutes: 25,
      ingredients: [
        ing("Riz", 300, "g"), ing("Crevettes décortiquées", 300, "g"), ing("Poivrons", 2, "piece"), ing("Carottes", 200, "g"),
        ing("Concombre", 1, "piece"), ing("Ail", 1, "gousse"), ing("Gingembre", 1, "piece"), ing("Sauce soja", 40, "ml"),
        ing("Huile d'olive", 25, "ml"), ing("Coriandre fraîche", 1, "bouquet")
      ],
      steps: [
        "Cuire le riz selon le paquet et le répartir dans les bols.",
        "Émincer les poivrons, les carottes, l'ail et le gingembre, puis les faire sauter 5 minutes dans l'huile d'olive.",
        "Ajouter les crevettes et la sauce soja, puis cuire 4 minutes jusqu'à ce qu'elles soient roses.",
        "Ajouter le concombre coupé en fins bâtonnets, parsemer de coriandre ciselée et servir."
      ] },
    { id: "d82", name: "Bowl de boulgour, chou-fleur rôti et pois chiches à la sauce yaourt-citron", tags: ["bowl", "vegetarien"], minutes: 35,
      ingredients: [
        ing("Boulgour", 300, "g"), ing("Chou-fleur", 1, "piece"), ing("Pois chiches", 1, "boite"), ing("Yaourt nature", 200, "g"),
        ing("Citron", 1, "piece"), ing("Ail", 1, "gousse"), ing("Paprika", 10, "g"), ing("Huile d'olive", 30, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper le chou-fleur en petits bouquets.",
        "Mélanger le chou-fleur et les pois chiches égouttés avec le paprika et l'huile d'olive, puis rôtir 25 minutes.",
        "Cuire le boulgour 12 minutes dans deux fois son volume d'eau salée, puis l'égoutter.",
        "Mélanger le yaourt avec le jus de citron, l'ail écrasé, du sel et du poivre.",
        "Répartir le boulgour dans les bols, ajouter le chou-fleur et les pois chiches, napper de sauce et parsemer de persil."
      ] },
    { id: "d83", name: "Bowl de riz au saumon fumé, avocat et concombre", tags: ["bowl", "rapide"], minutes: 15,
      ingredients: [
        ing("Riz", 300, "g"), ing("Saumon fumé", 200, "g"), ing("Avocat", 2, "piece"), ing("Concombre", 1, "piece"),
        ing("Carottes", 200, "g"), ing("Citron", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Sauce soja", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Cuire le riz selon le paquet, l'égoutter et le laisser tiédir.",
        "Couper le saumon fumé en lanières, l'avocat en tranches, le concombre en dés et les carottes en fins bâtonnets.",
        "Mélanger le jus de citron, l'huile d'olive et la sauce soja pour faire la sauce.",
        "Répartir le riz dans les bols, disposer le saumon, l'avocat, le concombre et les carottes, puis napper de sauce et parsemer de persil."
      ] },
    { id: "d84", name: "Filet de bœuf en croûte", tags: ["noel"], minutes: 70,
      ingredients: [
        ing("Filet de bœuf", 800, "g"), ing("Pâte feuilletée", 2, "rouleau"), ing("Champignons de Paris", 400, "g"), ing("Jambon", 6, "tranche"),
        ing("Œufs", 2, "piece"), ing("Beurre", 30, "g"), ing("Ail", 1, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C et faire dorer le filet de bœuf 3 minutes de chaque côté dans l'huile d'olive, puis le laisser refroidir.",
        "Émincer les champignons, l'ail et le persil, puis les faire revenir 10 minutes dans le beurre jusqu'à ce que l'eau s'évapore.",
        "Étaler la pâte feuilletée, poser le jambon puis le filet de bœuf et la préparation aux champignons.",
        "Refermer la pâte, badigeonner avec l'œuf battu et cuire 35 minutes au four à 200 °C."
      ] },
    { id: "d85", name: "Bûche de Noël au chocolat", tags: ["noel", "dessert"], minutes: 45,
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Sucre", 150, "g"), ing("Farine", 100, "g"), ing("Chocolat pâtissier", 250, "g"),
        ing("Crème fraîche", 300, "ml"), ing("Beurre", 50, "g"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et poser une feuille de papier cuisson sur une plaque.",
        "Battre les œufs avec le sucre, ajouter la farine et le sucre vanillé, puis étaler la pâte sur la plaque.",
        "Cuire 12 minutes, rouler le biscuit encore chaud dans un torchon et le laisser refroidir.",
        "Faire fondre 150 g de chocolat avec le beurre, ajouter la moitié de la crème et laisser épaissir au frais 30 minutes.",
        "Dérouler le biscuit, étaler la crème au chocolat, rouler la bûche et la recouvrir du reste de chocolat fondu."
      ] },
    { id: "d86", name: "Gigot d'agneau aux herbes", tags: ["paques"], minutes: 90,
      ingredients: [
        ing("Gigot d'agneau", 1, "piece"), ing("Pommes de terre", 1000, "g"), ing("Ail", 4, "gousse"), ing("Huile d'olive", 40, "ml"),
        ing("Herbes de Provence", 15, "g"), ing("Beurre", 30, "g"), ing("Oignons", 2, "piece")
      ],
      steps: [
        "Préchauffer le four à 210 °C.",
        "Piquer le gigot avec l'ail, le badigeonner d'huile d'olive et parsemer d'herbes de Provence.",
        "Déposer le gigot dans un plat avec les oignons et les pommes de terre coupées en morceaux, puis ajouter le beurre.",
        "Enfourner 1 heure 15 en arrosant toutes les 20 minutes."
      ] },
    { id: "d87", name: "Tarte aux fraises", tags: ["paques", "dessert"], minutes: 50,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Fraises", 500, "g"), ing("Lait", 500, "ml"), ing("Œufs", 3, "piece"),
        ing("Sucre", 120, "g"), ing("Farine", 50, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C, garnir un moule avec la pâte brisée et piquer le fond.",
        "Battre les œufs avec le sucre et la farine, ajouter le lait et le sucre vanillé, puis verser sur la pâte.",
        "Cuire 30 minutes au four à 180 °C et laisser refroidir.",
        "Laver et équeuter les fraises, puis les disposer sur la tarte refroidie."
      ] },
    { id: "d88", name: "Spaghetti et boulettes de bœuf", tags: ["anniversaire", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Viande hachée de bœuf", 500, "g"), ing("Chapelure", 60, "g"), ing("Œufs", 1, "piece"),
        ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml"),
        ing("Persil frais", 1, "bouquet"), ing("Parmesan râpé", 60, "g")
      ],
      steps: [
        "Mélanger la viande hachée avec la chapelure, l'œuf, l'ail écrasé et le persil ciselé, puis former des boulettes.",
        "Faire dorer les boulettes dans l'huile d'olive, puis les réserver.",
        "Faire revenir les oignons, ajouter les tomates concassées et les boulettes, puis mijoter 20 minutes.",
        "Cuire les pâtes, les égoutter et les servir avec les boulettes et le parmesan râpé."
      ] },
    { id: "d89", name: "Gâteau d'anniversaire au chocolat", tags: ["anniversaire", "dessert", "gouter"], minutes: 60,
      ingredients: [
        ing("Chocolat pâtissier", 300, "g"), ing("Beurre", 180, "g"), ing("Œufs", 5, "piece"), ing("Sucre", 200, "g"),
        ing("Farine", 150, "g"), ing("Levure chimique", 1, "sachet"), ing("Crème fraîche", 200, "ml")
      ],
      steps: [
        "Préchauffer le four à 170 °C et beurrer un moule rond.",
        "Faire fondre 200 g de chocolat avec le beurre, puis mélanger avec les œufs, le sucre, la farine et la levure.",
        "Verser dans le moule et cuire 35 minutes au four à 170 °C, puis laisser refroidir.",
        "Faire fondre le reste de chocolat avec la crème fraîche pour faire le glaçage et napper le gâteau refroidi."
      ] },
    { id: "d90", name: "Galette des rois à la frangipane", tags: ["galette-des-rois", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Poudre d'amandes", 200, "g"), ing("Beurre", 120, "g"), ing("Sucre", 150, "g"),
        ing("Œufs", 3, "piece"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 200 °C et poser un rouleau de pâte feuilletée sur une plaque avec son papier cuisson.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre, le sucre vanillé et 2 œufs pour faire la frangipane.",
        "Étaler la frangipane sur la pâte en gardant le bord libre, poser la fève si tu en as une et recouvrir du second rouleau.",
        "Souder les bords, badigeonner avec l'œuf battu et dessiner des traits au couteau.",
        "Cuire 30 minutes au four à 200 °C et servir tiède."
      ] },
    { id: "d91", name: "Pizzas momies d'Halloween", tags: ["halloween", "rapide"], minutes: 25,
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Coulis de tomate", 300, "ml"), ing("Mozzarella", 3, "piece"), ing("Jambon", 6, "tranche"),
        ing("Olives noires dénoyautées", 1, "boite"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Préchauffer le four à 220 °C et étaler les pâtes sur des plaques huilées.",
        "Napper de coulis de tomate et répartir la mozzarella coupée en dés.",
        "Couper le jambon en bandes et les poser en zigzag sur les pizzas pour faire les bandelettes des momies.",
        "Ajouter deux olives pour les yeux de chaque momie et cuire 15 minutes au four."
      ] },
    { id: "d92", name: "Pommes d'amour", tags: ["halloween", "dessert", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Pommes", 6, "piece"), ing("Sucre", 400, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Laver et sécher les pommes, puis planter un bâtonnet dans chacune.",
        "Faire fondre le sucre avec 10 cl d'eau et le jus de citron dans une casserole jusqu'à obtenir un caramel rouge.",
        "Tremper chaque pomme dans le caramel, puis les poser sur une feuille de papier cuisson.",
        "Laisser durcir 30 minutes avant de servir."
      ] },
    { id: "d93", name: "Toasts au saumon fumé", tags: ["noel", "rapide"], minutes: 10,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Saumon fumé", 200, "g"), ing("Crème fraîche", 150, "ml"), ing("Citron", 1, "piece"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les baguettes en tranches fines et les toaster 3 minutes au four à 200 °C.",
        "Mélanger la crème fraîche avec le jus de citron et le persil ciselé.",
        "Étaler la crème sur les toasts et ajouter le saumon fumé coupé en lanières."
      ] },
    { id: "d94", name: "Coquilles Saint-Jacques à la crème", tags: ["noel", "avance"], minutes: 30,
      ingredients: [
        ing("Noix de Saint-Jacques", 500, "g"), ing("Champignons de Paris", 300, "g"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 2, "piece"),
        ing("Beurre", 30, "g"), ing("Chapelure", 40, "g"), ing("Persil frais", 1, "bouquet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et émincer les oignons et les champignons.",
        "Faire revenir les oignons et les champignons 8 minutes dans le beurre, puis ajouter les noix de Saint-Jacques et cuire 3 minutes.",
        "Ajouter la crème fraîche, le jus de citron et le persil, saler et poivrer.",
        "Répartir dans des ramequins, parsemer de chapelure et gratiner 10 minutes au four."
      ] },
    { id: "d95", name: "Dinde rôtie aux marrons", tags: ["noel", "avance"], minutes: 120,
      ingredients: [
        ing("Dinde", 1, "piece"), ing("Marrons épluchés", 400, "g"), ing("Pommes de terre", 800, "g"), ing("Oignons", 2, "piece"),
        ing("Ail", 2, "gousse"), ing("Beurre", 60, "g"), ing("Herbes de Provence", 10, "g"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et déposer la dinde dans un grand plat.",
        "Glisser le beurre, l'ail et les herbes sous la peau, puis saler et poivrer.",
        "Entourer la dinde des pommes de terre coupées en gros morceaux, des oignons et des marrons.",
        "Arroser d'un verre d'eau avec le bouillon cube et enfourner 1 heure 30 en arrosant toutes les 30 minutes."
      ] },
    { id: "d96", name: "Crozets aux champignons et au Beaufort", tags: ["noel", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Crozets", 500, "g"), ing("Champignons de Paris", 400, "g"), ing("Beaufort", 150, "g"), ing("Crème fraîche", 250, "ml"),
        ing("Oignons", 2, "piece"), ing("Ail", 1, "gousse"), ing("Beurre", 20, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire cuire les crozets 15 minutes dans l'eau bouillante salée, puis les égoutter.",
        "Faire revenir les oignons, l'ail et les champignons émincés 10 minutes dans le beurre.",
        "Ajouter la crème fraîche et le Beaufort râpé, puis mélanger jusqu'à ce que le fromage fonde.",
        "Ajouter les crozets, mélanger 2 minutes à feu doux et parsemer de persil."
      ] },
    { id: "d97", name: "Truffes au chocolat", tags: ["noel", "dessert", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Chocolat pâtissier", 250, "g"), ing("Crème fraîche", 120, "ml"), ing("Beurre", 30, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Faire fondre le chocolat avec la crème fraîche et le beurre à feu doux, puis ajouter le sucre vanillé.",
        "Couvrir et mettre au frais 2 heures jusqu'à ce que la préparation soit ferme.",
        "Former de petites boules avec les mains et les poser sur du papier cuisson.",
        "Garder au frais jusqu'au moment de servir."
      ] },
    { id: "d98", name: "Pain d'épices de Noël", tags: ["noel", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Farine", 250, "g"), ing("Miel", 250, "g"), ing("Beurre", 80, "g"), ing("Œufs", 2, "piece"), ing("Sucre", 80, "g"),
        ing("Lait", 100, "ml"), ing("Levure chimique", 1, "sachet"), ing("Gingembre", 1, "piece"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 170 °C et beurrer un moule à cake.",
        "Faire fondre le miel avec le beurre et le lait dans une casserole.",
        "Mélanger la farine, la levure, le sucre, le sucre vanillé et le gingembre râpé, puis ajouter les œufs et le mélange au miel.",
        "Verser dans le moule et cuire 40 minutes au four à 170 °C."
      ] },
    { id: "d99", name: "Cake de Noël aux fruits confits", tags: ["noel", "dessert", "gouter"], minutes: 60,
      ingredients: [
        ing("Farine", 250, "g"), ing("Beurre", 180, "g"), ing("Sucre", 150, "g"), ing("Œufs", 4, "piece"),
        ing("Fruits confits", 200, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 170 °C et beurrer un moule à cake.",
        "Battre le beurre mou avec le sucre et le sucre vanillé, puis ajouter les œufs un par un.",
        "Ajouter la farine et la levure, puis les fruits confits coupés en dés.",
        "Verser dans le moule et cuire 45 minutes au four à 170 °C."
      ] },
    { id: "d100", name: "Mendiants au chocolat", tags: ["noel", "dessert", "rapide"], minutes: 15,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Amandes effilées", 100, "g"), ing("Fruits confits", 80, "g")
      ],
      steps: [
        "Faire griller les amandes effilées 3 minutes à la poêle sèche.",
        "Faire fondre le chocolat au bain-marie et déposer de petits tas sur du papier cuisson.",
        "Ajouter les amandes grillées et les fruits confits coupés en dés sur chaque tas.",
        "Laisser durcir 30 minutes au frais avant de servir."
      ] },
    { id: "d101", name: "Œufs mimosa", tags: ["paques", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Œufs", 8, "piece"), ing("Moutarde", 20, "g"), ing("Crème fraîche", 100, "ml"), ing("Persil frais", 1, "bouquet"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Faire cuire les œufs 9 minutes dans l'eau bouillante, puis les rafraîchir et les écaler.",
        "Couper les œufs en deux, sortir les jaunes et les écraser à la fourchette.",
        "Mélanger les jaunes avec la moutarde, la crème fraîche et le persil ciselé, saler et poivrer.",
        "Remplir les blancs de cette préparation et servir sur un lit de salade."
      ] },
    { id: "d102", name: "Asperges rôties au parmesan", tags: ["paques", "vegetarien", "rapide"], minutes: 20,
      ingredients: [
        ing("Asperges", 500, "g"), ing("Parmesan râpé", 60, "g"), ing("Huile d'olive", 25, "ml"), ing("Citron", 1, "piece"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Préchauffer le four à 200 °C et laver les asperges.",
        "Les déposer sur une plaque avec l'huile d'olive, l'ail émincé, du sel et du poivre.",
        "Rôtir 12 minutes, puis parsemer de parmesan et remettre 4 minutes au four.",
        "Arroser de jus de citron avant de servir."
      ] },
    { id: "d104", name: "Quiche aux asperges et au jambon", tags: ["paques"], minutes: 50,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Asperges", 400, "g"), ing("Jambon", 6, "tranche"), ing("Œufs", 4, "piece"),
        ing("Crème fraîche", 250, "ml"), ing("Lait", 100, "ml"), ing("Fromage râpé", 80, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et étaler la pâte brisée dans un moule.",
        "Couper les asperges en morceaux et les faire cuire 5 minutes à la vapeur.",
        "Battre les œufs avec la crème fraîche et le lait, puis ajouter le jambon en dés et les asperges.",
        "Verser sur la pâte, parsemer de fromage râpé et cuire 35 minutes au four."
      ] },
    { id: "d105", name: "Brioche de Pâques", tags: ["paques", "gouter"], minutes: 60,
      ingredients: [
        ing("Farine", 500, "g"), ing("Œufs", 4, "piece"), ing("Lait", 150, "ml"), ing("Beurre", 120, "g"),
        ing("Sucre", 100, "g"), ing("Levure boulangère", 1, "sachet"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Délayer la levure dans le lait tiède et laisser reposer 10 minutes.",
        "Mélanger la farine, le sucre, le sucre vanillé et les œufs, puis ajouter le lait et le beurre mou.",
        "Pétrir 10 minutes et laisser lever 1 heure dans un endroit tiède.",
        "Façonner des boules, les poser dans un moule et laisser lever encore 30 minutes.",
        "Badigeonner d'un œuf battu et cuire 25 minutes au four à 180 °C."
      ] },
    { id: "d106", name: "Mousse au citron", tags: ["paques", "dessert", "rapide"], minutes: 20,
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Sucre", 150, "g"), ing("Citron", 3, "piece"), ing("Beurre", 80, "g"), ing("Crème fraîche", 150, "ml")
      ],
      steps: [
        "Râper le zeste d'un citron et presser les trois citrons.",
        "Faire fondre le beurre dans une casserole avec le jus de citron, le zeste et le sucre.",
        "Ajouter les œufs battus et cuire doucement en fouettant jusqu'à ce que la crème épaississe, puis laisser refroidir.",
        "Ajouter la crème fraîche, mélanger et mettre au frais 1 heure avant de servir."
      ] },
    { id: "d107", name: "Salade croquante aux œufs durs", tags: ["paques", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Salade verte", 1, "piece"), ing("Œufs", 6, "piece"), ing("Tomates", 4, "piece"), ing("Concombre", 1, "piece"),
        ing("Baguettes", 1, "piece"), ing("Moutarde", 20, "g"), ing("Huile d'olive", 30, "ml"), ing("Vinaigre balsamique", 15, "ml")
      ],
      steps: [
        "Faire cuire les œufs 9 minutes dans l'eau bouillante, puis les écaler et les couper en quartiers.",
        "Couper la baguette en dés et les faire griller 5 minutes au four à 200 °C.",
        "Laver la salade, les tomates et le concombre, puis les couper en morceaux.",
        "Mélanger la moutarde, l'huile d'olive et le vinaigre, puis assaisonner la salade et ajouter les œufs et les croûtons."
      ] },
    { id: "d108", name: "Rôti de porc aux herbes", tags: ["paques", "avance"], minutes: 75,
      ingredients: [
        ing("Rôti de porc", 800, "g"), ing("Pommes de terre", 1000, "g"), ing("Oignons", 2, "piece"), ing("Ail", 3, "gousse"),
        ing("Moutarde", 30, "g"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 30, "ml"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et badigeonner le rôti de moutarde, d'ail écrasé et d'herbes.",
        "Déposer le rôti dans un plat avec les oignons et les pommes de terre coupées en quartiers.",
        "Arroser d'huile d'olive, ajouter le beurre et un verre d'eau.",
        "Enfourner 1 heure en arrosant toutes les 20 minutes."
      ] },
    { id: "d109", name: "Mini-pizzas au jambon et au fromage", tags: ["anniversaire", "rapide"], minutes: 20,
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Coulis de tomate", 300, "ml"), ing("Mozzarella", 3, "piece"), ing("Jambon", 8, "tranche"),
        ing("Olives noires dénoyautées", 1, "boite"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Préchauffer le four à 220 °C et découper les pâtes à pizza en petits ronds.",
        "Poser les ronds sur des plaques huilées et les napper de coulis de tomate.",
        "Répartir la mozzarella en dés, le jambon en morceaux et les olives.",
        "Cuire 12 minutes au four à 220 °C et servir chaud."
      ] },
    { id: "d110", name: "Nuggets de poulet maison", tags: ["anniversaire", "rapide"], minutes: 25,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Chapelure", 120, "g"), ing("Farine", 60, "g"), ing("Œufs", 2, "piece"),
        ing("Paprika", 10, "g"), ing("Huile d'olive", 40, "ml")
      ],
      steps: [
        "Couper les filets de poulet en morceaux et les aplatir légèrement.",
        "Préparer trois assiettes avec la farine, les œufs battus et la chapelure mélangée au paprika.",
        "Passer chaque morceau dans la farine, puis dans l'œuf, puis dans la chapelure.",
        "Faire dorer les nuggets 8 minutes dans l'huile d'olive en les retournant, puis les égoutter sur du papier absorbant."
      ] },
    { id: "d111", name: "Club sandwich au poulet", tags: ["anniversaire", "rapide"], minutes: 25,
      ingredients: [
        ing("Pain de mie", 1, "paquet"), ing("Filets de poulet", 500, "g"), ing("Jambon", 4, "tranche"), ing("Emmental en tranches", 4, "tranche"),
        ing("Salade verte", 1, "piece"), ing("Tomates", 2, "piece"), ing("Crème fraîche", 100, "ml"), ing("Moutarde", 15, "g"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Cuire les filets de poulet 6 minutes de chaque côté dans l'huile d'olive, puis les couper en lamelles.",
        "Mélanger la crème fraîche avec la moutarde pour faire la sauce.",
        "Toaster les tranches de pain de mie et les tartiner de sauce.",
        "Monter les sandwichs avec la salade, les tomates, le jambon, l'emmental et le poulet, puis les couper en triangles."
      ] },
    { id: "d112", name: "Roulés au jambon et à l'emmental", tags: ["anniversaire", "rapide", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Jambon", 8, "tranche"), ing("Emmental en tranches", 8, "tranche"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Poser une tranche d'emmental sur chaque tranche de jambon.",
        "Rouler les tranches bien serrées et les maintenir avec un petit pic si besoin.",
        "Couper les roulés en deux et les servir sur un lit de salade."
      ] },
    { id: "d113", name: "Cupcakes à la vanille", tags: ["anniversaire", "dessert", "gouter"], minutes: 40,
      ingredients: [
        ing("Farine", 200, "g"), ing("Beurre", 120, "g"), ing("Sucre", 150, "g"), ing("Œufs", 2, "piece"),
        ing("Lait", 100, "ml"), ing("Levure chimique", 1, "sachet"), ing("Sucre glace", 150, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et poser des caissettes en papier dans un moule à muffins.",
        "Battre le beurre mou avec le sucre et le sucre vanillé, puis ajouter les œufs, la farine, la levure et le lait.",
        "Remplir les caissettes aux trois quarts et cuire 20 minutes au four à 180 °C.",
        "Mélanger le sucre glace avec un peu d'eau pour faire un glaçage et en napper les cupcakes refroidis."
      ] },
    { id: "d114", name: "Muffins aux pépites de chocolat", tags: ["anniversaire", "dessert", "gouter", "rapide"], minutes: 35,
      ingredients: [
        ing("Farine", 250, "g"), ing("Œufs", 2, "piece"), ing("Sucre", 120, "g"), ing("Beurre", 100, "g"),
        ing("Lait", 120, "ml"), ing("Levure chimique", 1, "sachet"), ing("Pépites de chocolat", 150, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et poser des caissettes dans un moule à muffins.",
        "Mélanger la farine, la levure et le sucre, puis ajouter les œufs, le beurre fondu et le lait.",
        "Ajouter les pépites de chocolat et mélanger délicatement.",
        "Remplir les caissettes et cuire 22 minutes au four à 180 °C."
      ] },
    { id: "d115", name: "Cookies aux pépites de chocolat", tags: ["anniversaire", "dessert", "gouter", "rapide"], minutes: 25,
      ingredients: [
        ing("Farine", 250, "g"), ing("Beurre", 120, "g"), ing("Sucre", 120, "g"), ing("Œufs", 1, "piece"),
        ing("Pépites de chocolat", 150, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et recouvrir une plaque de papier cuisson.",
        "Mélanger le beurre mou avec le sucre et le sucre vanillé, puis ajouter l'œuf, la farine et la levure.",
        "Ajouter les pépites de chocolat et former des petits tas sur la plaque.",
        "Cuire 12 minutes au four à 180 °C et laisser refroidir."
      ] },
    { id: "d116", name: "Moelleux au chocolat", tags: ["anniversaire", "dessert", "rapide"], minutes: 25,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Beurre", 120, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 120, "g"), ing("Farine", 60, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et beurrer des ramequins.",
        "Faire fondre le chocolat avec le beurre à feu doux.",
        "Battre les œufs avec le sucre, ajouter la farine puis le chocolat fondu.",
        "Verser dans les ramequins et cuire 10 minutes au four à 200 °C."
      ] },
    { id: "d117", name: "Galette des rois aux pommes", tags: ["galette-des-rois", "dessert", "gouter"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Pommes", 5, "piece"), ing("Poudre d'amandes", 150, "g"), ing("Beurre", 100, "g"),
        ing("Sucre", 120, "g"), ing("Œufs", 3, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et éplucher les pommes, puis les couper en fines tranches.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre et 2 œufs pour faire la frangipane.",
        "Étaler la frangipane sur le premier rouleau de pâte, ajouter les pommes et recouvrir du second rouleau.",
        "Souder les bords, badigeonner avec l'œuf battu et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d118", name: "Galette des rois au chocolat", tags: ["galette-des-rois", "dessert", "gouter"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Chocolat pâtissier", 150, "g"), ing("Poudre d'amandes", 150, "g"), ing("Beurre", 100, "g"),
        ing("Sucre", 100, "g"), ing("Œufs", 3, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et faire fondre le chocolat au bain-marie.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre et 2 œufs, puis ajouter le chocolat fondu.",
        "Étaler cette crème sur le premier rouleau de pâte et recouvrir du second.",
        "Souder les bords, badigeonner avec l'œuf battu et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d119", name: "Galette des rois poire et chocolat", tags: ["galette-des-rois", "dessert"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Poires", 4, "piece"), ing("Chocolat pâtissier", 120, "g"), ing("Poudre d'amandes", 120, "g"),
        ing("Beurre", 80, "g"), ing("Sucre", 80, "g"), ing("Œufs", 2, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et éplucher les poires, puis les couper en dés.",
        "Faire fondre le chocolat et le mélanger avec la poudre d'amandes, le beurre mou, le sucre et les œufs.",
        "Étaler la crème sur un rouleau de pâte, ajouter les poires et recouvrir du second rouleau.",
        "Souder les bords et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d120", name: "Galette bretonne à la frangipane", tags: ["galette-des-rois", "dessert", "gouter"], minutes: 45,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Poudre d'amandes", 150, "g"), ing("Beurre", 100, "g"), ing("Sucre", 120, "g"),
        ing("Œufs", 3, "piece"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et garnir un moule avec la pâte brisée.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre, le sucre vanillé et 2 œufs.",
        "Verser la préparation sur la pâte et lisser la surface.",
        "Badigeonner avec l'œuf battu et cuire 30 minutes au four à 180 °C."
      ] },
    { id: "d121", name: "Brioche des rois aux fruits confits", tags: ["galette-des-rois", "gouter"], minutes: 70,
      ingredients: [
        ing("Farine", 500, "g"), ing("Œufs", 4, "piece"), ing("Lait", 150, "ml"), ing("Beurre", 120, "g"),
        ing("Sucre", 80, "g"), ing("Levure boulangère", 1, "sachet"), ing("Fruits confits", 150, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Délayer la levure dans le lait tiède et laisser reposer 10 minutes.",
        "Mélanger la farine, le sucre, le sucre vanillé et les œufs, puis ajouter le lait et le beurre mou.",
        "Pétrir 10 minutes, ajouter les fruits confits et laisser lever 1 heure.",
        "Façonner une couronne, poser la fève et laisser lever encore 30 minutes.",
        "Badigeonner d'un œuf battu et cuire 25 minutes au four à 180 °C."
      ] },
    { id: "d122", name: "Couronne des rois aux perles de sucre", tags: ["galette-des-rois", "gouter"], minutes: 65,
      ingredients: [
        ing("Farine", 500, "g"), ing("Œufs", 4, "piece"), ing("Lait", 150, "ml"), ing("Beurre", 100, "g"),
        ing("Sucre", 100, "g"), ing("Levure boulangère", 1, "sachet"), ing("Perles de sucre", 50, "g")
      ],
      steps: [
        "Délayer la levure dans le lait tiède et laisser reposer 10 minutes.",
        "Mélanger la farine, le sucre et les œufs, puis ajouter le lait et le beurre mou.",
        "Pétrir 10 minutes et laisser lever 1 heure dans un endroit tiède.",
        "Façonner une couronne, laisser lever 30 minutes, puis badigeonner d'œuf et parsemer de perles de sucre.",
        "Cuire 25 minutes au four à 180 °C."
      ] },
    { id: "d123", name: "Galette des rois au citron", tags: ["galette-des-rois", "dessert"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Poudre d'amandes", 150, "g"), ing("Sucre", 120, "g"), ing("Beurre", 100, "g"),
        ing("Œufs", 3, "piece"), ing("Citron", 2, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et râper le zeste d'un citron.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre, 2 œufs, le zeste et le jus d'un citron.",
        "Étaler cette crème sur un rouleau de pâte et recouvrir du second.",
        "Souder les bords, badigeonner avec l'œuf battu et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d124", name: "Galette des rois au miel et aux amandes", tags: ["galette-des-rois", "dessert", "gouter"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Poudre d'amandes", 180, "g"), ing("Miel", 80, "g"), ing("Beurre", 100, "g"),
        ing("Sucre", 80, "g"), ing("Œufs", 2, "piece"), ing("Amandes effilées", 30, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre, le miel et les œufs.",
        "Étaler la crème sur un rouleau de pâte, recouvrir du second et souder les bords.",
        "Badigeonner d'un peu de lait, parsemer d'amandes effilées et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d125", name: "Tarte des rois à l'orange", tags: ["galette-des-rois", "dessert"], minutes: 50,
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Poudre d'amandes", 150, "g"), ing("Oranges", 3, "piece"), ing("Sucre", 140, "g"),
        ing("Beurre", 100, "g"), ing("Œufs", 3, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et prélever le zeste d'une orange.",
        "Mélanger la poudre d'amandes, le beurre mou, le sucre, 2 œufs, le zeste et le jus d'une demi-orange.",
        "Étaler la crème sur un rouleau de pâte, ajouter les oranges coupées en fines rondelles et recouvrir du second rouleau.",
        "Souder les bords, badigeonner avec l'œuf battu et cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d126", name: "Soupe de potiron et carottes au lait de coco", tags: ["halloween", "soupe", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Potiron", 800, "g"), ing("Carottes", 300, "g"), ing("Oignons", 2, "piece"), ing("Lait de coco", 400, "ml"),
        ing("Bouillon cube", 2, "piece"), ing("Huile d'olive", 15, "ml"), ing("Curry", 5, "g")
      ],
      steps: [
        "Éplucher et couper le potiron et les carottes, puis émincer les oignons.",
        "Faire revenir les oignons dans l'huile d'olive avec le curry, puis ajouter le potiron et les carottes.",
        "Ajouter les bouillons cubes et 80 cl d'eau, puis cuire 20 minutes.",
        "Ajouter le lait de coco, mixer la soupe et servir bien chaud."
      ] },
    { id: "d127", name: "Doigts de sorcière", tags: ["halloween", "rapide"], minutes: 25,
      ingredients: [
        ing("Pâte feuilletée", 1, "rouleau"), ing("Saucisses de Strasbourg", 12, "piece"), ing("Amandes effilées", 40, "g"),
        ing("Moutarde", 20, "g"), ing("Œufs", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et découper la pâte feuilletée en bandes.",
        "Badigeonner les bandes de moutarde et enrouler chaque saucisse dedans en laissant dépasser le bout.",
        "Poser une amande effilée au bout de chaque doigt pour faire l'ongle et badigeonner d'œuf battu.",
        "Cuire 15 minutes au four à 200 °C et servir chaud."
      ] },
    { id: "d128", name: "Toasts fantômes", tags: ["halloween", "rapide", "vegetarien"], minutes: 15,
      ingredients: [
        ing("Pain de mie", 1, "paquet"), ing("Fromage râpé", 150, "g"), ing("Crème fraîche", 100, "ml"), ing("Olives noires dénoyautées", 1, "boite")
      ],
      steps: [
        "Préchauffer le four à 200 °C et poser les tranches de pain de mie sur une plaque.",
        "Mélanger la crème fraîche avec le fromage râpé et étaler sur les tranches.",
        "Découper des olives en petits morceaux et les poser sur le fromage pour faire les yeux et la bouche des fantômes.",
        "Cuire 8 minutes au four à 200 °C."
      ] },
    { id: "d129", name: "Bouchées de potiron gratinées", tags: ["halloween", "vegetarien", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Potiron", 800, "g"), ing("Crème fraîche", 150, "ml"), ing("Fromage râpé", 100, "g"), ing("Œufs", 3, "piece"), ing("Ail", 2, "gousse")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper le potiron en cubes.",
        "Faire cuire le potiron 15 minutes à la vapeur avec l'ail, puis l'écraser à la fourchette.",
        "Mélanger la purée avec la crème fraîche, les œufs et le fromage râpé.",
        "Répartir dans des petits ramequins et gratiner 20 minutes au four."
      ] },
    { id: "d130", name: "Muffins d'Halloween au chocolat", tags: ["halloween", "dessert", "gouter", "rapide"], minutes: 35,
      ingredients: [
        ing("Chocolat pâtissier", 150, "g"), ing("Beurre", 100, "g"), ing("Œufs", 3, "piece"), ing("Sucre", 120, "g"),
        ing("Farine", 200, "g"), ing("Levure chimique", 1, "sachet"), ing("Pépites de chocolat", 100, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et poser des caissettes dans un moule à muffins.",
        "Faire fondre le chocolat avec le beurre, puis mélanger avec les œufs et le sucre.",
        "Ajouter la farine et la levure, puis les pépites de chocolat.",
        "Remplir les caissettes et cuire 20 minutes au four à 180 °C."
      ] },
    { id: "d131", name: "Gâteau d'Halloween au potiron", tags: ["halloween", "dessert", "gouter"], minutes: 60,
      ingredients: [
        ing("Potiron", 500, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 180, "g"), ing("Farine", 250, "g"),
        ing("Beurre", 120, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule à gâteau.",
        "Faire cuire le potiron 15 minutes à la vapeur, puis l'écraser en purée et le laisser refroidir.",
        "Battre les œufs avec le sucre et le sucre vanillé, puis ajouter la purée, la farine, la levure et le beurre fondu.",
        "Verser dans le moule et cuire 40 minutes au four à 180 °C."
      ] },
    { id: "d132", name: "Brownies monstres au chocolat", tags: ["halloween", "dessert", "gouter"], minutes: 40,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Beurre", 150, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 180, "g"),
        ing("Farine", 100, "g"), ing("Pépites de chocolat", 80, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule carré.",
        "Faire fondre le chocolat avec le beurre, puis mélanger avec le sucre et les œufs.",
        "Ajouter la farine et les pépites de chocolat, puis verser dans le moule.",
        "Cuire 25 minutes au four à 180 °C et couper en carrés après refroidissement."
      ] },
    { id: "d133", name: "Compote de potiron et pommes", tags: ["halloween", "dessert", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Potiron", 500, "g"), ing("Pommes", 4, "piece"), ing("Sucre", 80, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Éplucher le potiron et les pommes, puis les couper en morceaux.",
        "Les mettre dans une casserole avec le sucre, le jus de citron et un verre d'eau.",
        "Faire cuire 20 minutes à feu doux, puis mixer la compote.",
        "Servir tiède ou bien frais."
      ] },
    { id: "d134", name: "Bœuf bourguignon au Cookeo", tags: ["cookeo", "avance"], minutes: 75,
      ingredients: [
        ing("Bœuf à braiser", 800, "g"), ing("Carottes", 400, "g"), ing("Oignons", 2, "piece"), ing("Champignons de Paris", 250, "g"),
        ing("Lardons", 150, "g"), ing("Vin rouge", 300, "ml"), ing("Farine", 30, "g"), ing("Bouillon cube", 1, "piece"),
        ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir les lardons, puis la viande et les oignons émincés.",
        "Ajouter la farine, mélanger, puis verser le vin rouge, le bouillon, l'ail, les herbes, les carottes et les champignons.",
        "Cuisson sous pression 45 minutes.",
        "Mélanger et servir avec des pommes de terre ou des pâtes."
      ] },
    { id: "d135", name: "Blanquette de veau au Cookeo", tags: ["cookeo", "avance"], minutes: 80,
      ingredients: [
        ing("Épaule de veau", 800, "g"), ing("Carottes", 300, "g"), ing("Oignons", 2, "piece"), ing("Champignons de Paris", 250, "g"),
        ing("Bouillon cube", 2, "piece"), ing("Crème fraîche", 200, "ml"), ing("Œufs", 1, "piece"), ing("Citron", 1, "piece"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir la viande et les oignons dans le beurre.",
        "Ajouter les carottes, les champignons, les bouillons et 300 ml d'eau.",
        "Cuisson sous pression 35 minutes.",
        "Mélanger la crème fraîche avec le jaune d'œuf et le jus de citron, puis incorporer hors du feu."
      ] },
    { id: "d136", name: "Poulet basquaise au Cookeo", tags: ["cookeo"], minutes: 45, tip: "Sans Cookeo : faire dorer le poulet à la poêle, ajouter les légumes et les tomates, puis mijoter 30 minutes à couvert à feu doux.",
      ingredients: [
        ing("Cuisses de poulet", 6, "piece"), ing("Poivrons", 3, "piece"), ing("Tomates concassées", 2, "boite400"),
        ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Paprika", 5, "g")
      ],
      steps: [
        "Mode Dorer : faire dorer les cuisses de poulet dans l'huile d'olive.",
        "Ajouter les poivrons et les oignons émincés, l'ail, le paprika et les tomates concassées.",
        "Cuisson sous pression 20 minutes.",
        "Vérifier que le poulet est bien cuit et servir avec du riz."
      ] },
    { id: "d137", name: "Curry de poulet au lait de coco au Cookeo", tags: ["cookeo"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Lait de coco", 400, "ml"), ing("Curry", 15, "g"), ing("Poivrons", 2, "piece"),
        ing("Oignons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Riz", 300, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le poulet en morceaux et émincer les oignons et les poivrons.",
        "Mode Dorer : faire revenir le poulet, les oignons et le curry dans l'huile d'olive.",
        "Ajouter les poivrons, les tomates et le lait de coco, puis cuire sous pression 15 minutes.",
        "Servir avec le riz cuit à part."
      ] },
    { id: "d138", name: "Chili con carne au Cookeo", tags: ["cookeo", "pas-cher"], minutes: 40, tip: "Sans Cookeo : faire revenir la viande et les oignons à la poêle, puis mijoter 30 minutes à feu doux avec les tomates et les haricots.",
      ingredients: [
        ing("Viande hachée de bœuf", 500, "g"), ing("Haricots rouges", 2, "boite"), ing("Maïs en conserve", 1, "boite"),
        ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Épices mexicaines", 15, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir les oignons et l'ail dans l'huile d'olive, puis ajouter la viande hachée.",
        "Ajouter les épices, les tomates, les haricots rouges et le maïs.",
        "Cuisson sous pression 15 minutes.",
        "Servir avec du riz ou des tortillas."
      ] },
    { id: "d139", name: "Lentilles aux saucisses de Strasbourg au Cookeo", tags: ["cookeo", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Lentilles vertes", 400, "g"), ing("Saucisses de Strasbourg", 8, "piece"), ing("Carottes", 2, "piece"),
        ing("Oignons", 1, "piece"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 20, "g"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir l'oignon émincé dans le beurre.",
        "Ajouter les lentilles, les carottes en rondelles, les bouillons, les herbes et 1 litre d'eau.",
        "Cuisson sous pression 20 minutes.",
        "Ajouter les saucisses coupées en rondelles et laisser chauffer 5 minutes."
      ] },
    { id: "d140", name: "Rôti de porc aux pommes de terre au Cookeo", tags: ["cookeo", "avance"], minutes: 55,
      ingredients: [
        ing("Rôti de porc", 800, "g"), ing("Pommes de terre", 900, "g"), ing("Oignons", 2, "piece"),
        ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Badigeonner le rôti de moutarde et d'herbes.",
        "Mode Dorer : faire dorer le rôti et les oignons dans l'huile d'olive.",
        "Ajouter les pommes de terre coupées en gros morceaux, le bouillon et 200 ml d'eau.",
        "Cuisson sous pression 25 minutes, puis trancher le rôti et arroser de jus."
      ] },
    { id: "d141", name: "Côtes de porc au miel et à la moutarde au Cookeo", tags: ["cookeo"], minutes: 35,
      ingredients: [
        ing("Côtes de porc", 6, "piece"), ing("Miel", 30, "g"), ing("Moutarde", 30, "g"),
        ing("Crème fraîche", 150, "ml"), ing("Oignons", 1, "piece"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Mode Dorer : faire dorer les côtes de porc et l'oignon émincé dans l'huile d'olive.",
        "Mélanger le miel, la moutarde, la crème fraîche et 100 ml d'eau, puis verser dans la cuve.",
        "Cuisson sous pression 15 minutes.",
        "Servir bien chaud avec le jus nappé sur la viande."
      ] },
    { id: "d142", name: "Poulet aux champignons au Cookeo", tags: ["cookeo", "rapide"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Champignons de Paris", 300, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Oignons", 2, "piece"), ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le poulet en morceaux et émincer les oignons et les champignons.",
        "Mode Dorer : faire dorer le poulet et les oignons dans l'huile d'olive.",
        "Ajouter les champignons, la crème, la moutarde, le bouillon et 100 ml d'eau, puis cuire sous pression 12 minutes.",
        "Servir avec du riz ou des pâtes."
      ] },
    { id: "d143", name: "Saumon vapeur aux courgettes au Cookeo", tags: ["cookeo", "rapide"], minutes: 25,
      ingredients: [
        ing("Pavés de saumon", 600, "g"), ing("Courgettes", 3, "piece"), ing("Citron", 1, "piece"),
        ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les courgettes en rondelles et les déposer dans le panier vapeur.",
        "Poser les pavés de saumon dessus, ajouter le jus de citron, le persil et l'huile d'olive.",
        "Cuisson vapeur 10 minutes.",
        "Servir avec du riz ou du quinoa."
      ] },
    { id: "d144", name: "Colin vapeur aux petits légumes au Cookeo", tags: ["cookeo", "rapide"], minutes: 30,
      ingredients: [
        ing("Filets de colin", 700, "g"), ing("Carottes", 300, "g"), ing("Brocoli", 1, "piece"),
        ing("Pommes de terre", 500, "g"), ing("Citron", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les carottes, les pommes de terre et le brocoli en morceaux.",
        "Mettre les légumes dans le panier vapeur et poser les filets de colin dessus.",
        "Ajouter le jus de citron, le persil et l'huile d'olive, puis cuire à la vapeur 15 minutes.",
        "Servir avec un filet de citron."
      ] },
    { id: "d145", name: "Crevettes au curry et au lait de coco au Cookeo", tags: ["cookeo", "rapide"], minutes: 25,
      ingredients: [
        ing("Crevettes décortiquées", 400, "g"), ing("Lait de coco", 400, "ml"), ing("Curry", 10, "g"),
        ing("Poivrons", 2, "piece"), ing("Ail", 1, "gousse"), ing("Riz", 300, "g"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir l'ail et les poivrons émincés dans l'huile d'olive avec le curry.",
        "Ajouter le lait de coco et les crevettes.",
        "Cuisson sous pression 6 minutes.",
        "Servir avec le riz cuit à part."
      ] },
    { id: "d146", name: "Noix de Saint-Jacques aux poireaux au Cookeo", tags: ["cookeo"], minutes: 30,
      ingredients: [
        ing("Noix de Saint-Jacques", 400, "g"), ing("Poireaux", 4, "piece"), ing("Crème fraîche", 150, "ml"),
        ing("Beurre", 30, "g"), ing("Ail", 1, "gousse"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Émincer les poireaux et l'ail.",
        "Mode Dorer : faire fondre les poireaux dans le beurre 5 minutes, puis ajouter la crème fraîche.",
        "Poser les noix de Saint-Jacques sur les poireaux et cuire sous pression 4 minutes.",
        "Ajouter le jus de citron et servir aussitôt."
      ] },
    { id: "d147", name: "Soupe à l'oignon gratinée au Cookeo", tags: ["cookeo", "soupe"], minutes: 45, tip: "Sans Cookeo : faire fondre les oignons 20 minutes dans le beurre, ajouter le bouillon et le pain, puis gratiner 5 minutes au four.",
      ingredients: [
        ing("Oignons", 5, "piece"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 40, "g"),
        ing("Baguettes", 2, "piece"), ing("Fromage râpé", 150, "g"), ing("Farine", 20, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir les oignons émincés dans le beurre 10 minutes, puis ajouter la farine.",
        "Ajouter 1 litre d'eau et les bouillons, puis cuire sous pression 15 minutes.",
        "Répartir la soupe dans des bols, poser des tranches de baguette et le fromage râpé.",
        "Passer 5 minutes sous le gril du four bien chaud."
      ] },
    { id: "d148", name: "Velouté de courgettes au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Courgettes", 900, "g"), ing("Pommes de terre", 300, "g"), ing("Oignons", 1, "piece"),
        ing("Crème fraîche", 100, "ml"), ing("Bouillon cube", 1, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Couper les courgettes, les pommes de terre et l'oignon en morceaux.",
        "Mettre les légumes dans la cuve avec le bouillon, le beurre et 500 ml d'eau.",
        "Cuisson sous pression 10 minutes.",
        "Ajouter la crème fraîche et mixer finement."
      ] },
    { id: "d149", name: "Velouté de potiron au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher"], minutes: 30, tip: "Sans Cookeo : cuire le potiron et les pommes de terre 20 minutes à l'eau bouillante avec le bouillon, puis mixer avec la crème.",
      ingredients: [
        ing("Potiron", 900, "g"), ing("Pommes de terre", 300, "g"), ing("Oignons", 1, "piece"),
        ing("Crème fraîche", 100, "ml"), ing("Bouillon cube", 1, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Couper le potiron, les pommes de terre et l'oignon en morceaux.",
        "Mettre les légumes dans la cuve avec le bouillon, le beurre et 500 ml d'eau.",
        "Cuisson sous pression 10 minutes.",
        "Ajouter la crème fraîche et mixer finement."
      ] },
    { id: "d150", name: "Soupe d'hiver aux légumes au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher"], minutes: 35, tip: "Sans Cookeo : cuire les légumes 25 minutes à l'eau bouillante avec le bouillon, puis mixer avec le beurre.",
      ingredients: [
        ing("Poireaux", 2, "piece"), ing("Carottes", 300, "g"), ing("Pommes de terre", 400, "g"),
        ing("Navets", 2, "piece"), ing("Oignons", 1, "piece"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Éplucher et couper tous les légumes en morceaux.",
        "Les mettre dans la cuve avec les bouillons, le beurre et 1 litre d'eau.",
        "Cuisson sous pression 15 minutes.",
        "Mixer la moitié de la soupe et mélanger avant de servir."
      ] },
    { id: "d151", name: "Gratin de pommes de terre et lardons au Cookeo", tags: ["cookeo"], minutes: 55,
      ingredients: [
        ing("Pommes de terre", 1000, "g"), ing("Lardons", 200, "g"), ing("Crème fraîche", 250, "ml"),
        ing("Fromage râpé", 150, "g"), ing("Lait", 150, "ml"), ing("Ail", 2, "gousse"), ing("Oignons", 1, "piece")
      ],
      steps: [
        "Couper les pommes de terre en fines rondelles et émincer l'oignon.",
        "Mode Dorer : faire revenir les lardons et l'oignon, puis ajouter les pommes de terre, le lait, la crème et l'ail.",
        "Cuisson sous pression 15 minutes.",
        "Verser dans un plat, parsemer de fromage râpé et gratiner 10 minutes au four à 200 °C."
      ] },
    { id: "d152", name: "Curry de légumes aux pois chiches au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher"], minutes: 35, tip: "Sans Cookeo : faire revenir les oignons et le curry, ajouter les légumes et le lait de coco, puis mijoter 20 minutes à couvert.",
      ingredients: [
        ing("Pois chiches", 1, "boite"), ing("Patates douces", 500, "g"), ing("Poivrons", 2, "piece"),
        ing("Lait de coco", 400, "ml"), ing("Curry", 15, "g"), ing("Épinards frais", 200, "g"), ing("Oignons", 1, "piece"), ing("Riz", 300, "g")
      ],
      steps: [
        "Couper les patates douces et les poivrons en morceaux et émincer l'oignon.",
        "Mode Dorer : faire revenir l'oignon avec le curry, puis ajouter les légumes, les pois chiches et le lait de coco.",
        "Cuisson sous pression 10 minutes.",
        "Ajouter les épinards, mélanger et servir avec le riz."
      ] },
    { id: "d153", name: "Risotto aux champignons au Cookeo", tags: ["cookeo", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Riz", 350, "g"), ing("Champignons de Paris", 300, "g"), ing("Bouillon cube", 2, "piece"),
        ing("Oignons", 1, "piece"), ing("Parmesan râpé", 80, "g"), ing("Beurre", 40, "g"), ing("Vin blanc", 100, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir l'oignon et les champignons émincés dans le beurre.",
        "Ajouter le riz, le vin blanc, les bouillons et 700 ml d'eau.",
        "Cuisson sous pression 10 minutes.",
        "Incorporer le parmesan hors du feu et mélanger."
      ] },
    { id: "d154", name: "Pâtes crémeuses au poulet et aux champignons au Cookeo", tags: ["cookeo", "rapide", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Filets de poulet", 500, "g"), ing("Champignons de Paris", 250, "g"),
        ing("Crème fraîche", 200, "ml"), ing("Bouillon cube", 2, "piece"), ing("Oignons", 1, "piece"), ing("Fromage râpé", 80, "g")
      ],
      steps: [
        "Couper le poulet en morceaux et émincer l'oignon et les champignons.",
        "Mode Dorer : faire revenir le poulet, l'oignon et les champignons 5 minutes.",
        "Ajouter les pâtes, les bouillons et 800 ml d'eau, puis cuire sous pression 8 minutes.",
        "Ajouter la crème fraîche et le fromage râpé, mélanger et servir."
      ] },
    { id: "d155", name: "Colin à la provençale au Cookeo", tags: ["cookeo", "rapide"], minutes: 30,
      ingredients: [
        ing("Filets de colin", 700, "g"), ing("Tomates concassées", 1, "boite400"), ing("Poivrons", 2, "piece"),
        ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Olives noires dénoyautées", 1, "boite"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir les poivrons, les oignons et l'ail dans l'huile d'olive.",
        "Ajouter les tomates, les olives et les herbes.",
        "Poser les filets de colin dessus et cuire sous pression 6 minutes.",
        "Servir avec du riz."
      ] },
    { id: "d156", name: "Boulettes de bœuf à la tomate au Cookeo", tags: ["cookeo", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Viande hachée de bœuf", 600, "g"), ing("Œufs", 1, "piece"), ing("Chapelure", 50, "g"),
        ing("Oignons", 2, "piece"), ing("Tomates concassées", 2, "boite400"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mélanger la viande hachée avec l'œuf, la chapelure, l'ail et les herbes, puis former des boulettes.",
        "Mode Dorer : faire dorer les oignons et les boulettes dans l'huile d'olive.",
        "Ajouter les tomates concassées et cuire sous pression 12 minutes.",
        "Servir avec des pâtes ou du riz."
      ] },
    { id: "d157", name: "Riz au lait crémeux au Cookeo", tags: ["cookeo", "dessert", "gouter", "vegetarien", "pas-cher"], minutes: 40, tip: "Sans Cookeo : cuire le riz et le lait 30 minutes à feu doux en remuant, puis ajouter le sucre en fin de cuisson.",
      ingredients: [
        ing("Riz", 150, "g"), ing("Lait", 1000, "ml"), ing("Sucre", 100, "g"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Mettre le lait, le riz, le sucre et le sucre vanillé dans la cuve.",
        "Cuisson sous pression 20 minutes.",
        "Laisser reposer 5 minutes, mélanger et servir tiède ou froid."
      ] },
    { id: "d158", name: "Gâteau vapeur au chocolat au Cookeo", tags: ["cookeo", "dessert", "gouter"], minutes: 45,
      ingredients: [
        ing("Chocolat pâtissier", 150, "g"), ing("Beurre", 100, "g"), ing("Œufs", 3, "piece"),
        ing("Sucre", 100, "g"), ing("Farine", 150, "g"), ing("Levure chimique", 1, "sachet")
      ],
      steps: [
        "Faire fondre le chocolat avec le beurre, puis mélanger avec les œufs et le sucre.",
        "Ajouter la farine et la levure, puis verser dans un moule beurré posé dans le panier vapeur.",
        "Cuisson vapeur 25 minutes.",
        "Démouler tiède et laisser refroidir avant de servir."
      ] },
    { id: "d159", name: "Compote pommes-poires à la vanille au Cookeo", tags: ["cookeo", "dessert", "gouter", "vegetarien", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Pommes", 4, "piece"), ing("Poires", 3, "piece"), ing("Sucre", 60, "g"), ing("Sucre vanillé", 1, "sachet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Éplucher et couper les pommes et les poires en morceaux.",
        "Mettre les fruits dans la cuve avec le sucre, le sucre vanillé et le jus de citron.",
        "Cuisson sous pression 8 minutes.",
        "Mixer et servir tiède ou bien frais."
      ] },
    { id: "d160", name: "Couscous de poulet et merguez au Cookeo", tags: ["cookeo"], minutes: 50, tip: "Sans Cookeo : faire dorer le poulet et les merguez à la poêle, puis mijoter 30 minutes avec les légumes. Préparer la semoule à part.",
      ingredients: [
        ing("Semoule à couscous", 500, "g"), ing("Cuisses de poulet", 4, "piece"), ing("Merguez", 6, "piece"),
        ing("Courgettes", 2, "piece"), ing("Carottes", 3, "piece"), ing("Pois chiches", 1, "boite"),
        ing("Tomates concassées", 1, "boite400"), ing("Oignons", 2, "piece"), ing("Huile d'olive", 30, "ml"), ing("Paprika", 10, "g")
      ],
      steps: [
        "Mode Dorer : faire dorer le poulet, les oignons et les merguez dans l'huile d'olive avec le paprika.",
        "Ajouter les carottes, les courgettes, les pois chiches, les tomates et 400 ml d'eau.",
        "Cuisson sous pression 20 minutes.",
        "Préparer la semoule et servir avec le bouillon et les légumes."
      ] },
    { id: "d161", name: "Navarin d'agneau au Cookeo", tags: ["cookeo", "avance"], minutes: 70, tip: "Sans Cookeo : faire dorer l'agneau à la poêle, puis mijoter 1 heure à couvert avec les légumes.",
      ingredients: [
        ing("Épaule d'agneau", 900, "g"), ing("Carottes", 400, "g"), ing("Navets", 3, "piece"), ing("Pommes de terre", 600, "g"),
        ing("Petits pois surgelés", 300, "g"), ing("Oignons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper l'agneau en morceaux et émincer les oignons.",
        "Mode Dorer : faire dorer la viande et les oignons dans l'huile d'olive.",
        "Ajouter les carottes, les navets, les pommes de terre, les tomates, les herbes et 300 ml d'eau.",
        "Cuisson sous pression 30 minutes, puis ajouter les petits pois et laisser chauffer 5 minutes."
      ] },
    { id: "d162", name: "Soupe de lentilles corail au lait de coco au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher", "rapide"], minutes: 30, tip: "Sans Cookeo : cuire les lentilles 20 minutes avec les carottes et le bouillon, puis ajouter le lait de coco et mixer.",
      ingredients: [
        ing("Lentilles corail", 300, "g"), ing("Lait de coco", 400, "ml"), ing("Carottes", 200, "g"),
        ing("Oignons", 1, "piece"), ing("Curry", 10, "g"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Éplucher et couper les carottes et l'oignon.",
        "Mettre tous les ingrédients dans la cuve avec 600 ml d'eau.",
        "Cuisson sous pression 10 minutes.",
        "Mixer finement et servir bien chaud."
      ] },
    { id: "d163", name: "Poulet à la moutarde au Cookeo", tags: ["cookeo", "rapide"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Moutarde", 30, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Oignons", 2, "piece"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 15, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper le poulet en morceaux et émincer les oignons.",
        "Mode Dorer : faire dorer le poulet et les oignons dans l'huile d'olive.",
        "Mélanger la moutarde, la crème, le bouillon et 100 ml d'eau, puis verser dans la cuve.",
        "Cuisson sous pression 10 minutes et parsemer de persil avant de servir."
      ] },
    { id: "d164", name: "Boulettes à la viande", tags: ["zelda", "rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Viande hachée de bœuf", 500, "g"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"),
        ing("Œufs", 1, "piece"), ing("Chapelure", 40, "g"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mélanger la viande hachée avec l'oignon et l'ail hachés, l'œuf, la chapelure et le persil.",
        "Former des boulettes avec les mains humides.",
        "Les faire dorer à la poêle dans l'huile d'olive 10 minutes en les retournant.",
        "Servir chaud avec du riz et un peu de sauce tomate."
      ] },
    { id: "d165", name: "Crêpe au miel", tags: ["zelda", "dessert", "gouter", "rapide"], minutes: 20,
      ingredients: [
        ing("Farine", 200, "g"), ing("Œufs", 3, "piece"), ing("Lait", 400, "ml"),
        ing("Beurre", 30, "g"), ing("Miel", 60, "g"), ing("Sucre", 30, "g")
      ],
      steps: [
        "Mélanger la farine, les œufs, le lait, le sucre et le beurre fondu pour obtenir une pâte lisse.",
        "Laisser reposer la pâte 10 minutes.",
        "Cuire les crêpes à la poêle chaude beurrée, 1 minute par face.",
        "Napper chaque crêpe de miel tiède et plier en triangle."
      ] },
    { id: "d167", name: "Curry de volaille", tags: ["zelda"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Riz", 300, "g"), ing("Curry", 15, "g"), ing("Oignons", 2, "piece"),
        ing("Carottes", 2, "piece"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Crème fraîche", 150, "ml")
      ],
      steps: [
        "Couper le poulet en morceaux et les carottes en rondelles.",
        "Faire revenir les oignons, le curry et le poulet dans l'huile d'olive 5 minutes.",
        "Ajouter les carottes, le bouillon et 200 ml d'eau, puis mijoter 15 minutes.",
        "Ajouter la crème fraîche et servir avec le riz cuit à part."
      ] },
    { id: "d168", name: "Soupe de champignons à la crème", tags: ["zelda", "soupe", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Oignons", 1, "piece"), ing("Bouillon cube", 1, "piece"),
        ing("Crème fraîche", 200, "ml"), ing("Lait", 300, "ml"), ing("Beurre", 30, "g"), ing("Farine", 20, "g")
      ],
      steps: [
        "Émincer les champignons et l'oignon.",
        "Les faire revenir dans le beurre 5 minutes, puis ajouter la farine et mélanger.",
        "Ajouter le lait, le bouillon et 300 ml d'eau, puis laisser cuire 15 minutes.",
        "Ajouter la crème fraîche et mixer la soupe finement."
      ] },
    { id: "d169", name: "Bonbon au miel", tags: ["zelda", "dessert", "gouter", "rapide", "vegetarien"], minutes: 15,
      ingredients: [
        ing("Miel", 200, "g"), ing("Sucre", 80, "g"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Faire fondre le beurre dans une casserole à feu doux.",
        "Ajouter le miel et le sucre, puis laisser cuire 5 minutes sans remuer.",
        "Verser la préparation sur du papier cuisson et laisser durcir 20 minutes.",
        "Casser en morceaux et conserver dans une boîte fermée."
      ] },
    { id: "d170", name: "Ragoût de viande", tags: ["zelda", "avance"], minutes: 60,
      ingredients: [
        ing("Bœuf à braiser", 700, "g"), ing("Carottes", 3, "piece"), ing("Pommes de terre", 5, "piece"),
        ing("Oignons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Bouillon cube", 1, "piece"),
        ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 25, "ml")
      ],
      steps: [
        "Couper la viande et les légumes en gros morceaux.",
        "Faire dorer la viande et les oignons dans l'huile d'olive 5 minutes.",
        "Ajouter les carottes, les pommes de terre, les tomates, le bouillon, les herbes et 300 ml d'eau.",
        "Couvrir et laisser mijoter 45 minutes à feu doux, puis servir bien chaud."
      ] },
    { id: "d171", name: "Gâteau au miel", tags: ["zelda", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Farine", 250, "g"), ing("Miel", 150, "g"), ing("Œufs", 3, "piece"),
        ing("Beurre", 120, "g"), ing("Sucre", 80, "g"), ing("Levure chimique", 1, "sachet"), ing("Lait", 100, "ml")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule à gâteau.",
        "Fouetter les œufs avec le sucre et le miel, puis ajouter le beurre fondu et le lait.",
        "Ajouter la farine et la levure, puis mélanger sans trop travailler la pâte.",
        "Cuire 35 minutes au four à 180 °C et laisser refroidir avant de démouler."
      ] },
    { id: "d172", name: "Riz au curry", tags: ["zelda", "vegetarien", "pas-cher", "rapide"], minutes: 25,
      ingredients: [
        ing("Riz", 300, "g"), ing("Oignons", 1, "piece"), ing("Carottes", 2, "piece"),
        ing("Petits pois surgelés", 200, "g"), ing("Curry", 10, "g"), ing("Bouillon cube", 2, "piece"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire revenir l'oignon émincé et le curry dans l'huile d'olive 2 minutes.",
        "Ajouter le riz, les carottes en petits dés, les petits pois, les bouillons et 600 ml d'eau.",
        "Couvrir et laisser cuire 15 minutes à feu doux.",
        "Mélanger à la fourchette et servir chaud."
      ] },
    { id: "d173", name: "Poisson grillé aux herbes", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Filets de colin", 600, "g"), ing("Citron", 1, "piece"), ing("Ail", 2, "gousse"),
        ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 30, "ml"), ing("Beurre", 30, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Mélanger l'huile d'olive, l'ail haché, les herbes, le persil et le jus d'un demi-citron.",
        "Badigeonner les filets de colin avec cette marinade.",
        "Faire griller les filets 8 minutes à la poêle, en les retournant à mi-cuisson.",
        "Ajouter une noisette de beurre et servir avec le reste de citron."
      ] },
    { id: "d175", name: "Omelette aux légumes", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Œufs", 6, "piece"), ing("Courgettes", 1, "piece"), ing("Poivrons", 1, "piece"), ing("Oignons", 1, "piece"),
        ing("Huile d'olive", 20, "ml"), ing("Fromage râpé", 60, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Battre les œufs avec le fromage râpé, le persil, du sel et du poivre.",
        "Couper les courgettes, le poivron et l'oignon en petits dés, puis les faire revenir 5 minutes dans l'huile d'olive.",
        "Verser les œufs battus sur les légumes et cuire 5 minutes à feu doux.",
        "Plier l'omelette en deux et servir chaud."
      ] },
    { id: "d176", name: "Brochette de champignons", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Ail", 2, "gousse"), ing("Persil frais", 1, "bouquet"),
        ing("Huile d'olive", 30, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Laver les champignons et les enfiler sur des piques à brochette.",
        "Mélanger l'huile d'olive, l'ail haché, le persil et le jus de citron.",
        "Badigeonner les brochettes de marinade et les faire griller 10 minutes à la poêle en les retournant.",
        "Servir chaud avec un peu de citron."
      ] },
    { id: "d177", name: "Soupe de poisson", tags: ["zelda", "soupe"], minutes: 30,
      ingredients: [
        ing("Filets de colin", 500, "g"), ing("Tomates concassées", 1, "boite400"), ing("Oignons", 2, "piece"),
        ing("Ail", 2, "gousse"), ing("Bouillon cube", 1, "piece"), ing("Riz", 100, "g"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire revenir les oignons et l'ail dans l'huile d'olive 3 minutes.",
        "Ajouter les tomates concassées, le bouillon et 1 litre d'eau, puis porter à ébullition.",
        "Ajouter le riz et les filets de colin coupés en morceaux, puis cuire 15 minutes à feu doux.",
        "Parsemer de persil et servir bien chaud."
      ] },
    { id: "d178", name: "Poisson braisé au beurre citronné", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Filets de colin", 600, "g"), ing("Citron", 1, "piece"), ing("Beurre", 40, "g"),
        ing("Ail", 1, "gousse"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire fondre le beurre dans une poêle avec l'ail haché.",
        "Faire dorer les filets de colin 4 minutes de chaque côté.",
        "Arroser du jus de citron et parsemer de persil.",
        "Servir aussitôt avec du riz ou des pommes de terre."
      ] },
    { id: "d179", name: "Viande braisée au miel", tags: ["zelda", "avance"], minutes: 90,
      ingredients: [
        ing("Bœuf à braiser", 800, "g"), ing("Miel", 50, "g"), ing("Oignons", 2, "piece"), ing("Carottes", 3, "piece"),
        ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Couper la viande en cubes et les carottes en rondelles.",
        "Faire dorer la viande et les oignons dans l'huile d'olive 5 minutes.",
        "Ajouter le miel, la moutarde, les carottes, le bouillon, les herbes et 300 ml d'eau.",
        "Couvrir et laisser mijoter 1 heure 15 à feu doux, puis servir chaud."
      ] },
    { id: "d180", name: "Riz pilaf aux petits légumes", tags: ["zelda", "vegetarien", "pas-cher", "rapide"], minutes: 25,
      ingredients: [
        ing("Riz", 300, "g"), ing("Carottes", 2, "piece"), ing("Petits pois surgelés", 200, "g"),
        ing("Oignons", 1, "piece"), ing("Bouillon cube", 2, "piece"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Faire revenir l'oignon émincé et les carottes en petits dés dans le beurre 3 minutes.",
        "Ajouter le riz et mélanger 1 minute.",
        "Ajouter les petits pois, les bouillons et 600 ml d'eau.",
        "Couvrir et cuire 15 minutes à feu doux, puis servir."
      ] },
    { id: "d181", name: "Crêpe au sucre", tags: ["zelda", "dessert", "gouter", "rapide"], minutes: 20,
      ingredients: [
        ing("Farine", 200, "g"), ing("Œufs", 3, "piece"), ing("Lait", 400, "ml"), ing("Beurre", 30, "g"), ing("Sucre", 60, "g")
      ],
      steps: [
        "Mélanger la farine, les œufs, le lait, le sucre et le beurre fondu pour obtenir une pâte lisse.",
        "Laisser reposer la pâte 10 minutes.",
        "Cuire les crêpes à la poêle chaude beurrée, 1 minute par face.",
        "Saupoudrer de sucre et plier en triangle."
      ] },
    { id: "d182", name: "Gâteau pommes-miel", tags: ["zelda", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Farine", 250, "g"), ing("Miel", 120, "g"), ing("Œufs", 3, "piece"),
        ing("Beurre", 120, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule à gâteau.",
        "Battre les œufs avec le miel et le sucre vanillé, puis ajouter le beurre fondu, la farine et la levure.",
        "Éplucher les pommes, les couper en dés et les ajouter à la pâte.",
        "Verser dans le moule et cuire 35 minutes au four à 180 °C."
      ] },
    { id: "d183", name: "Légumes sautés au beurre", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Carottes", 3, "piece"), ing("Courgettes", 2, "piece"), ing("Poivrons", 1, "piece"),
        ing("Oignons", 1, "piece"), ing("Beurre", 30, "g"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Éplucher les carottes et couper tous les légumes en fines lamelles.",
        "Faire fondre le beurre dans une grande poêle et ajouter les carottes et l'oignon.",
        "Après 5 minutes, ajouter les courgettes et le poivron, puis cuire 8 minutes en remuant.",
        "Ajouter les herbes de Provence, saler, poivrer et servir."
      ] },
    { id: "d184", name: "Poisson pané croustillant", tags: ["zelda", "rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Filets de colin", 600, "g"), ing("Œufs", 2, "piece"), ing("Farine", 100, "g"),
        ing("Chapelure", 150, "g"), ing("Huile d'olive", 30, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C et huiler une plaque.",
        "Passer les filets de colin dans la farine, puis dans les œufs battus, puis dans la chapelure.",
        "Poser les filets sur la plaque et arroser d'un filet d'huile d'olive.",
        "Cuire 15 minutes au four à 200 °C et servir avec des quartiers de citron."
      ] },
    { id: "d185", name: "Sauce béchamel", tags: ["sauce", "rapide", "pas-cher", "vegetarien"], minutes: 15,
      ingredients: [
        ing("Beurre", 40, "g"), ing("Farine", 40, "g"), ing("Lait", 500, "ml")
      ],
      steps: [
        "Faire fondre le beurre dans une casserole à feu doux.",
        "Ajouter la farine et mélanger 1 minute sans laisser colorer.",
        "Verser le lait petit à petit en fouettant, puis cuire 5 minutes jusqu'à épaississement.",
        "Saler, poivrer et servir avec des légumes, des pâtes ou un gratin."
      ] },
    { id: "d186", name: "Sauce au poivre", tags: ["sauce", "rapide"], minutes: 10,
      ingredients: [
        ing("Échalote", 2, "piece"), ing("Beurre", 20, "g"), ing("Crème fraîche", 200, "ml"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Émincer finement les échalotes et les faire revenir dans le beurre 2 minutes.",
        "Ajouter le bouillon et 100 ml d'eau, puis laisser réduire 3 minutes.",
        "Verser la crème fraîche et poivrer généreusement au moulin.",
        "Laisser épaissir 3 minutes à feu doux et servir avec une viande grillée."
      ] },
    { id: "d187", name: "Sauce Roquefort", tags: ["sauce", "rapide", "vegetarien"], minutes: 10,
      ingredients: [
        ing("Roquefort", 150, "g"), ing("Crème fraîche", 200, "ml"), ing("Beurre", 20, "g"), ing("Lait", 100, "ml")
      ],
      steps: [
        "Faire fondre le beurre dans une casserole à feu doux.",
        "Ajouter la crème fraîche et le lait, puis mélanger.",
        "Émietter le Roquefort et l'ajouter, puis chauffer 5 minutes sans faire bouillir.",
        "Poivrer et servir avec des pommes de terre, des pâtes ou du pain grillé."
      ] },
    { id: "d188", name: "Sauce tartare", tags: ["sauce", "rapide", "vegetarien"], minutes: 10,
      ingredients: [
        ing("Œufs", 1, "piece"), ing("Moutarde", 20, "g"), ing("Huile de tournesol", 200, "ml"),
        ing("Cornichons", 6, "piece"), ing("Échalote", 1, "piece"), ing("Persil frais", 1, "bouquet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Mélanger le jaune d'œuf avec la moutarde dans un bol.",
        "Verser l'huile en filet tout en fouettant jusqu'à obtenir une mayonnaise ferme.",
        "Ajouter les cornichons et l'échalote coupés en petits dés, le persil haché et le jus de citron.",
        "Saler, poivrer et servir avec du poisson ou des frites."
      ] },
    { id: "d189", name: "Sauce à la moutarde", tags: ["sauce", "rapide", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Échalote", 1, "piece"), ing("Beurre", 20, "g"), ing("Moutarde", 30, "g"), ing("Crème fraîche", 200, "ml"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Faire revenir l'échalote émincée dans le beurre 2 minutes.",
        "Ajouter le bouillon et 100 ml d'eau, puis laisser réduire 2 minutes.",
        "Ajouter la moutarde et la crème fraîche, puis cuire 3 minutes à feu doux.",
        "Saler, poivrer et servir avec une viande ou du poisson."
      ] },
    { id: "d190", name: "Sauce tomate maison", tags: ["sauce", "pas-cher", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"),
        ing("Huile d'olive", 30, "ml"), ing("Sucre", 10, "g"), ing("Herbes de Provence", 10, "g"), ing("Basilic frais", 1, "bouquet")
      ],
      steps: [
        "Émincer les oignons et l'ail, puis les faire revenir dans l'huile d'olive 5 minutes.",
        "Ajouter les tomates concassées, le sucre et les herbes de Provence.",
        "Laisser mijoter 20 minutes à feu doux.",
        "Ajouter le basilic ciselé, saler, poivrer et mixer si tu veux une sauce lisse."
      ] },
    { id: "d191", name: "Sauce bourguignonne", tags: ["sauce", "avance"], minutes: 45,
      ingredients: [
        ing("Vin rouge", 300, "ml"), ing("Oignons", 2, "piece"), ing("Champignons de Paris", 200, "g"),
        ing("Lardons", 100, "g"), ing("Farine", 20, "g"), ing("Beurre", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Faire revenir les lardons, les oignons émincés et les champignons dans le beurre 5 minutes.",
        "Ajouter la farine, mélanger, puis verser le vin rouge, le bouillon et 100 ml d'eau.",
        "Ajouter les herbes et laisser mijoter 30 minutes à feu doux.",
        "Saler, poivrer et servir avec une viande ou des pommes de terre."
      ] },
    { id: "d192", name: "Vinaigrette à la moutarde", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 5,
      ingredients: [
        ing("Huile d'olive", 100, "ml"), ing("Vinaigre balsamique", 40, "ml"), ing("Moutarde", 15, "g"), ing("Miel", 10, "g"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Mélanger la moutarde, le miel et le vinaigre balsamique dans un bol.",
        "Ajouter l'ail haché, puis verser l'huile d'olive en filet en fouettant.",
        "Saler, poivrer et servir sur une salade."
      ] },
    { id: "d193", name: "Mayonnaise maison", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Œufs", 1, "piece"), ing("Moutarde", 20, "g"), ing("Huile de tournesol", 250, "ml"), ing("Vinaigre balsamique", 10, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Mettre le jaune d'œuf et la moutarde dans un bol et fouetter.",
        "Verser l'huile en mince filet tout en fouettant sans s'arrêter.",
        "Quand la mayonnaise est ferme, ajouter le vinaigre et le jus de citron.",
        "Saler, poivrer et réserver au frais."
      ] },
    { id: "d194", name: "Sauce hollandaise", tags: ["sauce", "vegetarien"], minutes: 15,
      ingredients: [
        ing("Beurre", 200, "g"), ing("Œufs", 3, "piece"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Faire fondre le beurre doucement et écumer la mousse blanche.",
        "Mettre les jaunes d'œufs dans un bol avec 1 cuillère à soupe d'eau et le jus d'un demi-citron.",
        "Placer le bol au-dessus d'une casserole d'eau frémissante et fouetter jusqu'à ce que le mélange épaississe.",
        "Ajouter le beurre fondu en filet en fouettant, saler, poivrer et servir avec du poisson ou des légumes."
      ] },
    { id: "d195", name: "Carbonade flamande au Cookeo", tags: ["cookeo"], minutes: 75, tip: "Sans Cookeo : faire dorer la viande et les oignons, puis mijoter 2 heures à couvert à feu doux avec la bière et les épices.",
      ingredients: [
        ing("Bœuf à braiser", 1000, "g"), ing("Oignons", 4, "piece"), ing("Bière brune", 500, "ml"), ing("Cassonade", 30, "g"),
        ing("Pain d'épices", 4, "tranche"), ing("Moutarde", 20, "g"), ing("Vinaigre balsamique", 20, "ml"),
        ing("Farine", 30, "g"), ing("Beurre", 30, "g"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Éplucher et émincer les oignons. Couper le bœuf en gros cubes.",
        "Mode Dorer : faire revenir les oignons dans le beurre 5 minutes, puis ajouter la viande et la farine et mélanger 2 minutes.",
        "Ajouter la bière, la cassonade, le bouillon, le vinaigre et 100 ml d'eau.",
        "Tartiner les tranches de pain d'épices de moutarde et les poser sur la viande, côté moutarde vers le bas.",
        "Cuisson sous pression 40 minutes, puis mélanger et servir avec des frites ou des pommes de terre vapeur."
      ] },
    { id: "d196", name: "Vinaigrette à l'échalote", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 5,
      ingredients: [
        ing("Huile d'olive", 100, "ml"), ing("Vinaigre balsamique", 40, "ml"), ing("Échalote", 2, "piece"), ing("Moutarde", 10, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Émincer finement les échalotes.",
        "Mélanger la moutarde et le vinaigre balsamique dans un bol, puis fouetter.",
        "Ajouter les échalotes et le persil haché.",
        "Saler, poivrer et verser sur une salade juste avant de servir."
      ] },
    { id: "d197", name: "Vinaigrette au citron", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 5,
      ingredients: [
        ing("Huile d'olive", 100, "ml"), ing("Citron", 1, "piece"), ing("Moutarde", 10, "g"), ing("Miel", 10, "g"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Presser le citron et mélanger le jus avec la moutarde et le miel.",
        "Verser l'huile d'olive en filet en fouettant.",
        "Ajouter les herbes de Provence, saler et poivrer.",
        "Servir sur une salade ou des légumes grillés."
      ] },
    { id: "d198", name: "Vinaigrette au yaourt", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 5,
      ingredients: [
        ing("Yaourt nature", 150, "g"), ing("Citron", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Moutarde", 10, "g"), ing("Ail", 1, "gousse"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Mélanger le yaourt, la moutarde et le jus de citron.",
        "Ajouter l'huile d'olive, l'ail haché et le persil ciselé.",
        "Saler, poivrer et bien mélanger.",
        "Verser sur une salade ou des crudités."
      ] },
    { id: "d199", name: "Vinaigrette à l'ail et aux herbes", tags: ["sauce", "rapide", "vegetarien", "pas-cher"], minutes: 5,
      ingredients: [
        ing("Huile d'olive", 120, "ml"), ing("Vinaigre balsamique", 40, "ml"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g"), ing("Moutarde", 10, "g")
      ],
      steps: [
        "Mélanger la moutarde, le vinaigre balsamique et les herbes de Provence.",
        "Ajouter l'ail haché et verser l'huile d'olive en filet en fouettant.",
        "Saler, poivrer et servir sur une salade."
      ] },
    { id: "d200", name: "Vinaigrette au pesto", tags: ["sauce", "rapide", "vegetarien"], minutes: 5,
      ingredients: [
        ing("Huile d'olive", 80, "ml"), ing("Vinaigre balsamique", 30, "ml"), ing("Pesto", 40, "g"), ing("Citron", 1, "piece"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Mélanger le pesto, le vinaigre balsamique et le jus de citron.",
        "Ajouter l'ail haché et verser l'huile d'olive en filet en fouettant.",
        "Saler, poivrer et servir sur des pâtes, une salade ou des tomates."
      ] },
    { id: "d202", name: "Fondue savoyarde", tags: ["fromage", "vegetarien"], minutes: 25,
      ingredients: [
        ing("Comté", 400, "g"), ing("Beaufort", 400, "g"), ing("Vin blanc", 300, "ml"), ing("Ail", 2, "gousse"), ing("Baguettes", 2, "piece")
      ],
      steps: [
        "Frotter l'intérieur d'une casserole avec une gousse d'ail, puis la laisser chauffer.",
        "Râper le Comté et le Beaufort.",
        "Verser le vin blanc et laisser frémir, puis ajouter les fromages petit à petit en remuant.",
        "Couper les baguettes en cubes et servir la fondue bien chaude."
      ] },
    { id: "d204", name: "Gratin de pâtes au fromage", tags: ["fromage", "rapide", "pas-cher", "vegetarien"], minutes: 35,
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Fromage râpé", 200, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Lait", 300, "ml"), ing("Beurre", 30, "g"), ing("Farine", 30, "g"), ing("Moutarde", 10, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et cuire les pâtes selon le paquet.",
        "Faire fondre le beurre, ajouter la farine, le lait et la crème pour faire une béchamel.",
        "Ajouter la moutarde et la moitié du fromage râpé.",
        "Mélanger avec les pâtes, verser dans un plat, couvrir du reste de fromage et cuire 15 minutes au four."
      ] },
    { id: "d206", name: "Gougères au comté", tags: ["fromage", "gouter"], minutes: 40,
      ingredients: [
        ing("Farine", 150, "g"), ing("Beurre", 80, "g"), ing("Œufs", 4, "piece"), ing("Comté", 150, "g"), ing("Lait", 150, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C et râper le Comté.",
        "Faire chauffer le lait et le beurre dans une casserole, ajouter la farine et remuer 2 minutes.",
        "Hors du feu, incorporer les œufs un à un, puis le Comté râpé.",
        "Former de petits tas sur une plaque et cuire 20 minutes au four à 200 °C."
      ] },
    { id: "d207", name: "Soufflé au fromage", tags: ["fromage", "vegetarien"], minutes: 45,
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Fromage râpé", 150, "g"), ing("Beurre", 40, "g"), ing("Farine", 40, "g"), ing("Lait", 400, "ml"), ing("Moutarde", 10, "g")
      ],
      steps: [
        "Préchauffer le four à 190 °C et beurrer un moule à soufflé.",
        "Faire une béchamel avec le beurre, la farine et le lait, puis ajouter la moutarde et le fromage râpé.",
        "Séparer les blancs des jaunes, incorporer les jaunes à la béchamel.",
        "Monter les blancs en neige ferme, les incorporer délicatement et cuire 30 minutes au four sans ouvrir la porte."
      ] },
    { id: "d208", name: "Gratin de courgettes au chèvre", tags: ["fromage", "vegetarien"], minutes: 45,
      ingredients: [
        ing("Courgettes", 1000, "g"), ing("Bûche de chèvre", 200, "g"), ing("Crème fraîche", 150, "ml"),
        ing("Œufs", 3, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Préchauffer le four à 200 °C et couper les courgettes en rondelles.",
        "Les faire revenir 10 minutes à la poêle avec l'ail et l'huile d'olive.",
        "Battre les œufs avec la crème fraîche, saler et poivrer.",
        "Dans un plat, étaler les courgettes, verser le mélange et poser des rondelles de chèvre, puis cuire 25 minutes au four."
      ] },
    { id: "d209", name: "Salade César", tags: ["fromage", "rapide"], minutes: 25,
      ingredients: [
        ing("Salade verte", 1, "piece"), ing("Filets de poulet", 400, "g"), ing("Parmesan râpé", 80, "g"), ing("Pain de mie", 1, "paquet"),
        ing("Œufs", 2, "piece"), ing("Moutarde", 15, "g"), ing("Huile d'olive", 80, "ml"), ing("Citron", 1, "piece"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Couper le pain de mie en cubes et les faire griller au four 8 minutes à 180 °C.",
        "Faire cuire les filets de poulet à la poêle 10 minutes, puis les couper en lamelles.",
        "Préparer la sauce : mélanger le jaune d'œuf, la moutarde, l'ail, le jus de citron et l'huile d'olive en fouettant.",
        "Mélanger la salade, le poulet, les croûtons et la sauce, puis parsemer de parmesan."
      ] },
    { id: "d211", name: "Brochette de viande", tags: ["zelda", "rapide", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Oignons", 1, "piece"), ing("Poivrons", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Couper le bœuf, l'oignon et le poivron en morceaux de même taille.",
        "Les enfiler en alternance sur des piques à brochette.",
        "Badigeonner d'huile d'olive et parsemer d'herbes de Provence.",
        "Faire griller 10 minutes à la poêle ou au barbecue en retournant."
      ] },
    { id: "d212", name: "Brochette de viande épicée", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Poivrons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Épices mexicaines", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mélanger l'huile d'olive, l'ail haché et les épices mexicaines.",
        "Couper le bœuf et le poivron en morceaux, puis les mélanger à la marinade.",
        "Les enfiler sur des piques à brochette.",
        "Faire griller 10 minutes en retournant, puis servir bien chaud."
      ] },
    { id: "d213", name: "Brochette de viande et de champignons", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Bœuf à griller", 500, "g"), ing("Champignons de Paris", 250, "g"), ing("Poivrons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Couper le bœuf et le poivron en morceaux et laver les champignons.",
        "Les enfiler en alternance sur des piques à brochette.",
        "Badigeonner d'huile d'olive avec l'ail haché et les herbes.",
        "Faire griller 10 minutes en retournant."
      ] },
    { id: "d214", name: "Viande grillée au sel", tags: ["zelda", "rapide", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 10, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Frotter la viande avec l'ail coupé en deux.",
        "Parsemer de gros sel et d'herbes de Provence.",
        "Saisir la viande 4 minutes de chaque côté dans une poêle chaude.",
        "Laisser reposer 5 minutes avant de trancher."
      ] },
    { id: "d215", name: "Viande marinée", tags: ["zelda", "avance"], minutes: 30,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Sauce soja", 50, "ml"), ing("Miel", 20, "g"), ing("Ail", 2, "gousse"), ing("Gingembre", 1, "piece"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mélanger la sauce soja, le miel, l'ail et le gingembre hachés avec l'huile d'olive.",
        "Couper le bœuf en lamelles et les laisser mariner au moins 15 minutes.",
        "Égoutter la viande et la faire griller 8 minutes à la poêle.",
        "Servir avec du riz ou des légumes sautés."
      ] },
    { id: "d216", name: "Grillade terre-mer", tags: ["zelda"], minutes: 25,
      ingredients: [
        ing("Bœuf à griller", 300, "g"), ing("Crevettes décortiquées", 250, "g"), ing("Ail", 2, "gousse"), ing("Beurre", 30, "g"), ing("Persil frais", 1, "bouquet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Faire griller le bœuf coupé en morceaux 6 minutes dans le beurre avec l'ail haché.",
        "Ajouter les crevettes et cuire 4 minutes en remuant.",
        "Ajouter le persil ciselé et le jus de citron.",
        "Saler, poivrer et servir aussitôt."
      ] },
    { id: "d217", name: "Citrouille farcie à la viande", tags: ["zelda", "avance"], minutes: 70,
      ingredients: [
        ing("Potiron", 1000, "g"), ing("Viande hachée de bœuf", 400, "g"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Riz", 150, "g"), ing("Tomates concassées", 1, "boite400"), ing("Fromage râpé", 80, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C. Couper le potiron en deux et retirer les graines.",
        "Faire revenir la viande hachée avec l'oignon et l'ail, puis ajouter le riz et les tomates.",
        "Garnir le potiron de cette préparation et parsemer de fromage râpé.",
        "Cuire 45 minutes au four à 200 °C."
      ] },
    { id: "d218", name: "Steak de venaison", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Beurre", 20, "g"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 5, "g"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Sortir la viande du frais 15 minutes avant. Si tu as de la venaison, remplace le bœuf.",
        "Chauffer l'huile et le beurre dans une poêle avec l'ail et les herbes.",
        "Saisir les steaks 3 à 4 minutes de chaque côté selon la cuisson voulue.",
        "Saler, poivrer et laisser reposer 5 minutes avant de servir."
      ] },
    { id: "d219", name: "Steak au poivre", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Bœuf à griller", 600, "g"), ing("Échalote", 2, "piece"), ing("Beurre", 20, "g"), ing("Crème fraîche", 150, "ml"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Saisir les steaks 3 minutes de chaque côté dans le beurre, puis les réserver.",
        "Faire revenir les échalotes émincées dans la même poêle.",
        "Ajouter le bouillon et 100 ml d'eau, puis la crème fraîche et beaucoup de poivre.",
        "Remettre les steaks 1 minute dans la sauce et servir."
      ] },
    { id: "d220", name: "Viande vapeur", tags: ["zelda", "rapide"], minutes: 25,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Carottes", 2, "piece"), ing("Brocoli", 1, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Couper les filets de poulet en morceaux et les carottes en rondelles.",
        "Déposer le poulet, les carottes et le brocoli dans un cuit-vapeur.",
        "Cuire 15 minutes à la vapeur.",
        "Arroser d'huile d'olive et de jus de citron, parsemer d'herbes et servir."
      ] },
    { id: "d221", name: "Boulettes aux champignons", tags: ["zelda", "rapide"], minutes: 25,
      ingredients: [
        ing("Viande hachée de bœuf", 500, "g"), ing("Champignons de Paris", 200, "g"), ing("Oignons", 1, "piece"), ing("Œufs", 1, "piece"), ing("Chapelure", 40, "g"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Émincer les champignons et l'oignon, puis les faire revenir 5 minutes à la poêle.",
        "Mélanger la viande hachée avec les champignons, l'œuf, la chapelure et le persil.",
        "Former des boulettes et les faire dorer 10 minutes dans l'huile d'olive.",
        "Servir chaud."
      ] },
    { id: "d222", name: "Boulettes aux herbes", tags: ["zelda", "rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Viande hachée de bœuf", 500, "g"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Œufs", 1, "piece"), ing("Chapelure", 40, "g"), ing("Herbes de Provence", 10, "g"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mélanger la viande hachée avec l'oignon et l'ail hachés, l'œuf, la chapelure, les herbes et le persil.",
        "Former des boulettes régulières.",
        "Les faire dorer 10 minutes dans l'huile d'olive en les retournant.",
        "Servir avec du riz ou une salade."
      ] },
    { id: "d223", name: "Tourte à la viande", tags: ["zelda", "avance"], minutes: 60,
      ingredients: [
        ing("Pâte brisée", 2, "rouleau"), ing("Bœuf à braiser", 600, "g"), ing("Oignons", 2, "piece"), ing("Carottes", 2, "piece"), ing("Champignons de Paris", 200, "g"), ing("Bouillon cube", 1, "piece"), ing("Farine", 20, "g"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Couper le bœuf en petits dés et les légumes en morceaux.",
        "Faire revenir la viande dans le beurre, ajouter la farine, puis les légumes, le bouillon et 200 ml d'eau.",
        "Laisser mijoter 25 minutes à feu doux jusqu'à ce que la sauce épaississe.",
        "Préchauffer le four à 200 °C, garnir un moule d'une pâte, ajouter la garniture, couvrir de la seconde pâte.",
        "Cuire 25 minutes au four à 200 °C."
      ] },
    { id: "d224", name: "Curry de venaison", tags: ["zelda", "avance"], minutes: 60,
      ingredients: [
        ing("Bœuf à braiser", 700, "g"), ing("Oignons", 2, "piece"), ing("Carottes", 2, "piece"), ing("Curry", 15, "g"), ing("Lait de coco", 200, "ml"), ing("Tomates concassées", 1, "boite400"), ing("Riz", 300, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper la viande en cubes (remplace-la par de la venaison si tu en as).",
        "Faire revenir les oignons et le curry dans l'huile d'olive, puis ajouter la viande.",
        "Ajouter les carottes, les tomates, le lait de coco et 150 ml d'eau, puis mijoter 40 minutes.",
        "Servir avec le riz cuit à part."
      ] },
    { id: "d225", name: "Brochette de poisson", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Pavés de saumon", 500, "g"), ing("Citron", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper le saumon en cubes et les enfiler sur des piques.",
        "Mélanger l'huile d'olive, l'ail haché, le persil et le jus d'un demi-citron.",
        "Badigeonner les brochettes et les faire griller 8 minutes en retournant.",
        "Servir avec le reste de citron."
      ] },
    { id: "d226", name: "Brochette de la mer", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Crevettes décortiquées", 300, "g"), ing("Noix de Saint-Jacques", 200, "g"), ing("Poivrons", 1, "piece"), ing("Citron", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le poivron en carrés et alterner avec les crevettes et les noix de Saint-Jacques sur des piques.",
        "Badigeonner d'huile d'olive avec l'ail haché.",
        "Faire griller 6 minutes en retournant.",
        "Arroser de jus de citron et servir chaud."
      ] },
    { id: "d227", name: "Poisson vapeur", tags: ["zelda", "rapide", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Filets de colin", 600, "g"), ing("Courgettes", 2, "piece"), ing("Carottes", 2, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 15, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les courgettes et les carottes en rondelles.",
        "Déposer les légumes et les filets de colin dans un cuit-vapeur.",
        "Cuire 12 minutes à la vapeur.",
        "Arroser de jus de citron, d'huile d'olive et de persil."
      ] },
    { id: "d228", name: "Poisson meunière", tags: ["zelda", "rapide"], minutes: 20,
      ingredients: [
        ing("Filets de colin", 600, "g"), ing("Farine", 80, "g"), ing("Beurre", 40, "g"), ing("Citron", 1, "piece"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Saler les filets et les passer dans la farine.",
        "Les faire dorer 4 minutes de chaque côté dans le beurre.",
        "Ajouter le jus de citron dans la poêle et parsemer de persil.",
        "Servir aussitôt."
      ] },
    { id: "d229", name: "Tarte au poisson", tags: ["zelda", "avance"], minutes: 55,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Filets de colin", 500, "g"), ing("Poireaux", 2, "piece"), ing("Crème fraîche", 200, "ml"), ing("Œufs", 3, "piece"), ing("Fromage râpé", 80, "g"), ing("Moutarde", 15, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et foncer un moule avec la pâte brisée.",
        "Émincer les poireaux et les faire revenir 8 minutes à la poêle.",
        "Couper les filets de colin en morceaux et les répartir sur le fond de tarte avec les poireaux.",
        "Battre les œufs avec la crème et la moutarde, verser, parsemer de fromage et cuire 30 minutes."
      ] },
    { id: "d230", name: "Risotto au saumon", tags: ["zelda"], minutes: 35,
      ingredients: [
        ing("Riz", 350, "g"), ing("Pavés de saumon", 400, "g"), ing("Bouillon cube", 2, "piece"), ing("Oignons", 1, "piece"), ing("Parmesan râpé", 60, "g"), ing("Beurre", 30, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Faire revenir l'oignon émincé dans le beurre, puis ajouter le riz et mélanger 1 minute.",
        "Ajouter le bouillon et 800 ml d'eau petit à petit en remuant jusqu'à ce que le riz soit cuit.",
        "Ajouter les pavés de saumon coupés en cubes et cuire 5 minutes.",
        "Incorporer le parmesan et le jus de citron, puis servir."
      ] },
    { id: "d231", name: "Paella de la mer", tags: ["zelda", "avance"], minutes: 45,
      ingredients: [
        ing("Riz", 350, "g"), ing("Crevettes décortiquées", 250, "g"), ing("Noix de Saint-Jacques", 200, "g"), ing("Poivrons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Petits pois surgelés", 150, "g"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 30, "ml"), ing("Paprika", 5, "g")
      ],
      steps: [
        "Faire revenir l'oignon, l'ail et les poivrons dans l'huile d'olive avec le paprika.",
        "Ajouter les tomates, le riz, les petits pois et 700 ml d'eau, puis cuire 15 minutes à feu doux.",
        "Ajouter les crevettes et les noix de Saint-Jacques et cuire 6 minutes.",
        "Laisser reposer 5 minutes hors du feu avant de servir."
      ] },
    { id: "d232", name: "Soupe de coquillages", tags: ["zelda", "soupe"], minutes: 30,
      ingredients: [
        ing("Noix de Saint-Jacques", 300, "g"), ing("Crevettes décortiquées", 200, "g"), ing("Tomates concassées", 1, "boite400"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Crème fraîche", 150, "ml"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire revenir l'oignon et l'ail dans l'huile d'olive 3 minutes.",
        "Ajouter les tomates et 800 ml d'eau, puis laisser frémir 10 minutes.",
        "Ajouter les crevettes et les noix de Saint-Jacques, puis cuire 5 minutes.",
        "Ajouter la crème fraîche, le persil, saler, poivrer et servir."
      ] },
    { id: "d233", name: "Champis salés", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Beurre", 30, "g"), ing("Ail", 1, "gousse"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Laver rapidement les champignons et les couper en lamelles.",
        "Les faire sauter dans le beurre 8 minutes à feu vif.",
        "Ajouter l'ail haché et le persil, saler et poivrer.",
        "Servir chaud."
      ] },
    { id: "d234", name: "Champis marinés", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Huile d'olive", 50, "ml"), ing("Vinaigre balsamique", 30, "ml"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Nettoyer les champignons et les couper en deux si besoin.",
        "Mélanger l'huile d'olive, le vinaigre, l'ail haché et les herbes.",
        "Verser sur les champignons et laisser mariner 10 minutes.",
        "Servir en salade ou à l'apéritif."
      ] },
    { id: "d235", name: "Champis vapeur", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Beurre", 20, "g"), ing("Citron", 1, "piece"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Nettoyer les champignons et les déposer dans un cuit-vapeur.",
        "Cuire 8 minutes à la vapeur.",
        "Ajouter une noisette de beurre, du jus de citron et du persil.",
        "Saler, poivrer et servir."
      ] },
    { id: "d236", name: "Champis grillés au sel", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Champignons de Paris", 600, "g"), ing("Huile d'olive", 20, "ml"), ing("Ail", 2, "gousse"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Nettoyer les champignons et retirer les pieds.",
        "Les faire griller 4 minutes de chaque côté dans une poêle chaude avec l'huile.",
        "Ajouter l'ail haché et le persil en fin de cuisson.",
        "Saler avec du gros sel et servir."
      ] },
    { id: "d237", name: "Sauté parfumé de champignons", tags: ["zelda", "rapide", "vegetarien"], minutes: 20,
      ingredients: [
        ing("Champignons de Paris", 500, "g"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Beurre", 30, "g"), ing("Herbes de Provence", 10, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Émincer l'oignon, l'ail et les champignons.",
        "Faire fondre le beurre et faire revenir l'oignon 3 minutes.",
        "Ajouter les champignons, l'ail et les herbes, puis cuire 8 minutes.",
        "Parsemer de persil et servir."
      ] },
    { id: "d238", name: "Assiette fruits et champignons", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Pommes", 2, "piece"), ing("Champignons de Paris", 300, "g"), ing("Beurre", 20, "g"), ing("Miel", 20, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Couper les pommes en quartiers et les champignons en lamelles.",
        "Faire revenir les champignons dans le beurre 5 minutes.",
        "Ajouter les pommes, le miel et le jus de citron, puis cuire 5 minutes.",
        "Servir tiède."
      ] },
    { id: "d239", name: "Poêlée végétale", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Carottes", 2, "piece"), ing("Courgettes", 2, "piece"), ing("Poivrons", 1, "piece"), ing("Brocoli", 1, "piece"), ing("Oignons", 1, "piece"), ing("Huile d'olive", 25, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Couper tous les légumes en petits morceaux.",
        "Faire chauffer l'huile d'olive et faire revenir les carottes et l'oignon 4 minutes.",
        "Ajouter le brocoli, les courgettes et le poivron, puis cuire 8 minutes.",
        "Ajouter les herbes, saler, poivrer et servir."
      ] },
    { id: "d240", name: "Légumes grillés au sel", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Aubergines", 1, "piece"), ing("Courgettes", 2, "piece"), ing("Poivrons", 2, "piece"), ing("Tomates", 3, "piece"), ing("Huile d'olive", 30, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Couper les légumes en tranches épaisses.",
        "Les badigeonner d'huile d'olive et les poser sur une plaque.",
        "Griller 8 minutes de chaque côté au four en position gril.",
        "Saler au gros sel, parsemer d'herbes et servir."
      ] },
    { id: "d241", name: "Légumes vapeur", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Carottes", 3, "piece"), ing("Pommes de terre", 500, "g"), ing("Brocoli", 1, "piece"), ing("Haricots verts surgelés", 200, "g"), ing("Beurre", 20, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les carottes et les pommes de terre en morceaux.",
        "Mettre tous les légumes dans un cuit-vapeur.",
        "Cuire 15 minutes à la vapeur.",
        "Ajouter le beurre et le persil, saler et servir."
      ] },
    { id: "d242", name: "Sauté aux herbes", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Courgettes", 2, "piece"), ing("Poivrons", 1, "piece"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper les courgettes, le poivron et l'oignon en dés.",
        "Les faire sauter 8 minutes dans l'huile d'olive.",
        "Ajouter l'ail haché, les herbes et le persil.",
        "Saler, poivrer et servir chaud."
      ] },
    { id: "d243", name: "Chutney de fruits", tags: ["zelda", "avance", "vegetarien", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Poires", 3, "piece"), ing("Oignons", 1, "piece"), ing("Sucre", 100, "g"), ing("Vinaigre balsamique", 80, "ml"), ing("Gingembre", 1, "piece")
      ],
      steps: [
        "Éplucher les fruits et l'oignon, puis les couper en petits dés.",
        "Mettre tous les ingrédients dans une casserole avec le gingembre râpé.",
        "Laisser mijoter 30 minutes à feu doux en remuant.",
        "Verser dans un pot et laisser refroidir."
      ] },
    { id: "d244", name: "Bouillon de légumes", tags: ["zelda", "soupe", "vegetarien", "pas-cher", "rapide"], minutes: 25,
      ingredients: [
        ing("Carottes", 3, "piece"), ing("Poireaux", 2, "piece"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Bouillon cube", 2, "piece"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Éplucher et couper tous les légumes en morceaux.",
        "Les faire revenir 5 minutes dans l'huile d'olive.",
        "Ajouter 1,5 litre d'eau, les bouillons, l'ail et les herbes.",
        "Laisser cuire 15 minutes, filtrer si tu veux un bouillon clair."
      ] },
    { id: "d245", name: "Velouté de légumes", tags: ["zelda", "soupe", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Carottes", 300, "g"), ing("Poireaux", 2, "piece"), ing("Pommes de terre", 400, "g"), ing("Courgettes", 2, "piece"), ing("Oignons", 1, "piece"), ing("Bouillon cube", 1, "piece"), ing("Crème fraîche", 100, "ml"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Éplucher et couper tous les légumes en morceaux.",
        "Les faire revenir 5 minutes dans le beurre.",
        "Ajouter le bouillon et 700 ml d'eau, puis cuire 20 minutes.",
        "Ajouter la crème fraîche et mixer finement."
      ] },
    { id: "d246", name: "Ragoût de carotte", tags: ["zelda", "avance", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Carottes", 800, "g"), ing("Pommes de terre", 400, "g"), ing("Oignons", 1, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Bouillon cube", 1, "piece"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Éplucher les carottes et les pommes de terre, puis les couper en morceaux.",
        "Faire revenir l'oignon dans l'huile d'olive 3 minutes.",
        "Ajouter les légumes, les tomates, le bouillon, les herbes et 200 ml d'eau.",
        "Laisser mijoter 25 minutes à couvert, puis servir."
      ] },
    { id: "d247", name: "Ragoût de citrouille", tags: ["zelda", "vegetarien", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Potiron", 900, "g"), ing("Oignons", 2, "piece"), ing("Pommes de terre", 300, "g"), ing("Tomates concassées", 1, "boite400"), ing("Bouillon cube", 1, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Couper le potiron et les pommes de terre en morceaux.",
        "Faire revenir les oignons et l'ail dans l'huile d'olive.",
        "Ajouter les légumes, les tomates, le bouillon, les herbes et 200 ml d'eau.",
        "Couvrir et laisser mijoter 25 minutes à feu doux."
      ] },
    { id: "d248", name: "Curry végétarien", tags: ["zelda", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Pois chiches", 1, "boite"), ing("Potiron", 500, "g"), ing("Épinards frais", 200, "g"), ing("Lait de coco", 400, "ml"), ing("Curry", 15, "g"), ing("Oignons", 1, "piece"), ing("Riz", 300, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Faire revenir l'oignon avec le curry dans l'huile d'olive.",
        "Ajouter le potiron en cubes, les pois chiches et le lait de coco.",
        "Laisser mijoter 20 minutes à couvert.",
        "Ajouter les épinards 2 minutes, puis servir avec le riz."
      ] },
    { id: "d249", name: "Bananes frites", tags: ["zelda", "dessert", "gouter", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Bananes", 4, "piece"), ing("Beurre", 30, "g"), ing("Miel", 20, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Éplucher les bananes et les couper en rondelles épaisses.",
        "Les faire dorer 2 minutes de chaque côté dans le beurre.",
        "Ajouter le miel et quelques gouttes de citron.",
        "Servir tiède."
      ] },
    { id: "d250", name: "Flan", tags: ["zelda", "dessert", "gouter"], minutes: 50,
      ingredients: [
        ing("Lait", 1000, "ml"), ing("Œufs", 5, "piece"), ing("Sucre", 120, "g"), ing("Farine", 80, "g"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule.",
        "Délayer la farine avec un peu de lait, puis ajouter le reste du lait, les œufs, le sucre et le sucre vanillé.",
        "Verser dans le moule et cuire 35 minutes au four à 180 °C.",
        "Laisser refroidir complètement avant de démouler."
      ] },
    { id: "d251", name: "Gâteau à la carotte", tags: ["zelda", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Carottes", 300, "g"), ing("Farine", 250, "g"), ing("Sucre", 150, "g"), ing("Œufs", 3, "piece"), ing("Huile de tournesol", 120, "ml"), ing("Levure chimique", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule.",
        "Râper finement les carottes.",
        "Battre les œufs avec le sucre, ajouter l'huile, la farine, la levure et les carottes.",
        "Verser dans le moule et cuire 35 minutes au four à 180 °C."
      ] },
    { id: "d252", name: "Gâteau à la citrouille", tags: ["zelda", "dessert", "gouter"], minutes: 60,
      ingredients: [
        ing("Potiron", 400, "g"), ing("Farine", 250, "g"), ing("Sucre", 150, "g"), ing("Œufs", 3, "piece"), ing("Beurre", 100, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule.",
        "Faire cuire le potiron 15 minutes à la vapeur, puis l'écraser en purée.",
        "Battre les œufs avec le sucre et le sucre vanillé, ajouter la purée, le beurre fondu, la farine et la levure.",
        "Verser dans le moule et cuire 40 minutes au four à 180 °C."
      ] },
    { id: "d253", name: "Gâteau aux fruits", tags: ["zelda", "dessert", "gouter"], minutes: 55,
      ingredients: [
        ing("Farine", 250, "g"), ing("Œufs", 3, "piece"), ing("Sucre", 120, "g"), ing("Beurre", 120, "g"), ing("Levure chimique", 1, "sachet"), ing("Fruits confits", 100, "g"), ing("Pommes", 2, "piece")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un moule.",
        "Battre les œufs avec le sucre, ajouter le beurre fondu, la farine et la levure.",
        "Ajouter les fruits confits et les pommes coupées en dés.",
        "Verser dans le moule et cuire 35 minutes au four à 180 °C."
      ] },
    { id: "d254", name: "Tarte aux fruits", tags: ["zelda", "dessert", "gouter"], minutes: 45,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Pommes", 2, "piece"), ing("Poires", 2, "piece"), ing("Fraises", 200, "g"), ing("Sucre", 60, "g"), ing("Confiture de fraises", 60, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C et foncer un moule avec la pâte brisée.",
        "Éplucher les pommes et les poires, les couper en fines tranches et les ranger sur la pâte.",
        "Saupoudrer de sucre et cuire 25 minutes au four à 200 °C.",
        "À la sortie du four, ajouter les fraises coupées et napper de confiture tiède."
      ] },
    { id: "d255", name: "Tarte aux œufs", tags: ["zelda", "dessert", "gouter"], minutes: 45,
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Œufs", 4, "piece"), ing("Lait", 400, "ml"), ing("Crème fraîche", 150, "ml"), ing("Sucre", 100, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 200 °C et foncer un moule avec la pâte brisée.",
        "Battre les œufs avec le sucre et le sucre vanillé, puis ajouter le lait et la crème.",
        "Verser sur la pâte et cuire 30 minutes au four à 200 °C.",
        "Servir tiède ou froid."
      ] },
    { id: "d256", name: "Pain au froment", tags: ["zelda", "gouter", "avance"], minutes: 120,
      ingredients: [
        ing("Farine", 500, "g"), ing("Levure boulangère", 1, "sachet"), ing("Lait", 300, "ml"), ing("Beurre", 40, "g"), ing("Sucre", 20, "g")
      ],
      steps: [
        "Mélanger la farine, la levure, le sucre et le lait tiède, puis pétrir 10 minutes.",
        "Ajouter le beurre fondu et pétrir encore 5 minutes.",
        "Laisser lever la pâte 1 heure dans un endroit chaud.",
        "Façonner un pain, laisser lever 20 minutes, puis cuire 35 minutes au four à 200 °C."
      ] },
    { id: "d257", name: "Œuf dur", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Œufs", 6, "piece")
      ],
      steps: [
        "Mettre les œufs dans une casserole d'eau froide.",
        "Porter à ébullition et cuire 9 minutes.",
        "Refroidir aussitôt dans de l'eau froide et écaler."
      ] },
    { id: "d258", name: "Fruits au miel", tags: ["zelda", "dessert", "gouter", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Poires", 2, "piece"), ing("Bananes", 2, "piece"), ing("Miel", 40, "g"), ing("Citron", 1, "piece"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Couper les pommes et les poires en morceaux, les bananes en rondelles.",
        "Faire fondre le beurre dans une poêle et ajouter les fruits 5 minutes.",
        "Ajouter le miel et le jus de citron, puis mélanger.",
        "Servir tiède."
      ] },
    { id: "d259", name: "Tomates vapeur", tags: ["zelda", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Tomates", 6, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 10, "g"), ing("Ail", 2, "gousse")
      ],
      steps: [
        "Couper les tomates en deux.",
        "Les déposer dans un cuit-vapeur et cuire 8 minutes.",
        "Arroser d'huile d'olive et parsemer d'ail haché et d'herbes.",
        "Saler, poivrer et servir."
      ] },
    { id: "d260", name: "Fruits vapeur", tags: ["zelda", "dessert", "gouter", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Poires", 2, "piece"), ing("Sucre vanillé", 1, "sachet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Éplucher les pommes et les poires, puis les couper en morceaux.",
        "Les mettre dans un cuit-vapeur avec le sucre vanillé et quelques gouttes de citron.",
        "Cuire 10 minutes à la vapeur.",
        "Servir tiède."
      ] },
    { id: "d261", name: "Hachis parmentier au Cookeo", tags: ["cookeo", "avance"], minutes: 60, tip: "Sans Cookeo : cuire les pommes de terre 20 minutes à l'eau, faire dorer la viande à la poêle, puis gratiner 20 minutes au four à 200 °C.",
      ingredients: [
        ing("Viande hachée de bœuf", 500, "g"), ing("Pommes de terre", 1000, "g"), ing("Oignons", 2, "piece"), ing("Tomates concassées", 1, "boite400"),
        ing("Fromage râpé", 100, "g"), ing("Lait", 150, "ml"), ing("Beurre", 40, "g"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir les oignons et l'ail dans l'huile d'olive, puis ajouter la viande hachée.",
        "Ajouter les tomates concassées, saler, poivrer et cuire sous pression 10 minutes.",
        "Cuire les pommes de terre coupées en morceaux 15 minutes à la vapeur, puis les écraser avec le lait et le beurre.",
        "Mettre la purée sur la viande, parsemer de fromage râpé et faire gratiner 5 minutes en mode Four."
      ] },
    { id: "d262", name: "Lasagnes bolognaise au Cookeo", tags: ["cookeo", "avance"], minutes: 65, tip: "Sans Cookeo : préparer la bolognaise à la poêle et la béchamel dans une casserole, puis cuire 35 minutes au four à 200 °C.",
      ingredients: [
        ing("Pâtes à lasagnes", 1, "boite"), ing("Viande hachée de bœuf", 600, "g"), ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"),
        ing("Carottes", 2, "piece"), ing("Ail", 2, "gousse"), ing("Fromage râpé", 150, "g"), ing("Crème fraîche", 150, "ml"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir les oignons, l'ail et les carottes râpées dans l'huile d'olive, puis ajouter la viande.",
        "Ajouter les tomates concassées et cuire la sauce 10 minutes sous pression.",
        "Dans la cuve, alterner les plaques de lasagnes, la sauce, la crème fraîche et le fromage râpé.",
        "Cuire 20 minutes sous pression, puis laisser reposer 5 minutes avant de servir."
      ] },
    { id: "d263", name: "Gratin de courgettes et de pommes de terre au Cookeo", tags: ["cookeo"], minutes: 45,
      ingredients: [
        ing("Courgettes", 4, "piece"), ing("Pommes de terre", 600, "g"), ing("Crème fraîche", 200, "ml"), ing("Fromage râpé", 100, "g"),
        ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper les courgettes et les pommes de terre en rondelles fines.",
        "Mode Dorer : faire revenir l'oignon et l'ail émincés dans l'huile d'olive.",
        "Ajouter les légumes, la crème fraîche et 100 ml d'eau, puis cuire sous pression 15 minutes.",
        "Parsemer de fromage râpé et faire gratiner 5 minutes en mode Four."
      ] },
    { id: "d264", name: "Poulet rôti aux herbes et aux pommes de terre au Cookeo", tags: ["cookeo", "avance"], minutes: 50, tip: "Sans Cookeo : enfourner le poulet et les pommes de terre 1 heure à 200 °C en arrosant toutes les 20 minutes.",
      ingredients: [
        ing("Poulet fermier", 1, "piece"), ing("Pommes de terre", 900, "g"), ing("Oignons", 2, "piece"), ing("Ail", 3, "gousse"),
        ing("Huile d'olive", 30, "ml"), ing("Herbes de Provence", 15, "g"), ing("Bouillon cube", 1, "piece"), ing("Beurre", 30, "g")
      ],
      steps: [
        "Frotter le poulet avec le beurre, l'ail haché et les herbes de Provence.",
        "Mode Dorer : faire dorer le poulet dans l'huile d'olive, puis l'ajouter avec les pommes de terre et les oignons.",
        "Ajouter le bouillon et 200 ml d'eau, puis cuire sous pression 30 minutes.",
        "Laisser reposer 5 minutes, puis découper le poulet et arroser de jus."
      ] },
    { id: "d265", name: "Tajine de poulet aux olives au Cookeo", tags: ["cookeo"], minutes: 45,
      ingredients: [
        ing("Cuisses de poulet", 6, "piece"), ing("Olives noires dénoyautées", 150, "g"), ing("Citron", 1, "piece"), ing("Oignons", 2, "piece"),
        ing("Ail", 2, "gousse"), ing("Gingembre", 10, "g"), ing("Curry", 10, "g"), ing("Tomates concassées", 1, "boite400"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire dorer les cuisses de poulet avec les oignons et l'ail dans l'huile d'olive.",
        "Ajouter le gingembre, le curry, les tomates concassées et 100 ml d'eau.",
        "Cuire sous pression 25 minutes, puis ajouter les olives et le citron coupé en rondelles.",
        "Laisser chauffer 5 minutes et servir avec de la semoule."
      ] },
    { id: "d266", name: "Colin aux poireaux et à la crème au Cookeo", tags: ["cookeo", "rapide"], minutes: 30,
      ingredients: [
        ing("Filets de colin", 700, "g"), ing("Poireaux", 3, "piece"), ing("Crème fraîche", 200, "ml"), ing("Moutarde", 20, "g"),
        ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Émincer les poireaux et les faire revenir dans l'huile d'olive en mode Dorer.",
        "Ajouter le bouillon, la crème fraîche, la moutarde et 100 ml d'eau.",
        "Poser les filets de colin sur les poireaux et cuire sous pression 10 minutes.",
        "Parsemer de persil et servir avec du riz."
      ] },
    { id: "d267", name: "Saumon aux épinards et à la crème au Cookeo", tags: ["cookeo", "rapide"], minutes: 30,
      ingredients: [
        ing("Pavés de saumon", 600, "g"), ing("Épinards surgelés", 600, "g"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 1, "piece"),
        ing("Ail", 1, "gousse"), ing("Huile d'olive", 15, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Mode Dorer : faire revenir l'oignon et l'ail dans l'huile d'olive.",
        "Ajouter les épinards surgelés et la crème fraîche, puis mélanger.",
        "Poser les pavés de saumon dessus, ajouter le jus de citron et cuire sous pression 8 minutes.",
        "Saler, poivrer et servir avec du riz."
      ] },
    { id: "d268", name: "Dahl de lentilles corail au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Lentilles corail", 300, "g"), ing("Lait de coco", 200, "ml"), ing("Tomates concassées", 1, "boite400"), ing("Oignons", 1, "piece"),
        ing("Ail", 2, "gousse"), ing("Curry", 15, "g"), ing("Gingembre", 10, "g"), ing("Coriandre fraîche", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir l'oignon, l'ail et le gingembre dans l'huile d'olive avec le curry.",
        "Ajouter les lentilles, les tomates, le lait de coco et 400 ml d'eau.",
        "Cuire sous pression 12 minutes, puis mélanger pour obtenir une texture crémeuse.",
        "Parsemer de coriandre et servir avec du riz."
      ] },
    { id: "d269", name: "Semoule aux légumes et aux pois chiches au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Semoule à couscous", 400, "g"), ing("Pois chiches", 1, "boite"), ing("Carottes", 3, "piece"), ing("Courgettes", 2, "piece"),
        ing("Poivrons", 1, "piece"), ing("Oignons", 1, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Curry", 10, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper les carottes, les courgettes et le poivron en morceaux.",
        "Mode Dorer : faire revenir l'oignon dans l'huile d'olive avec le curry.",
        "Ajouter les légumes, les pois chiches, les tomates et 300 ml d'eau, puis cuire sous pression 15 minutes.",
        "Verser la semoule dans un saladier, ajouter un verre d'eau et laisser gonfler 5 minutes avant de servir."
      ] },
    { id: "d270", name: "Riz au poulet et aux petits pois au Cookeo", tags: ["cookeo", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Riz", 350, "g"), ing("Filets de poulet", 500, "g"), ing("Petits pois surgelés", 200, "g"), ing("Oignons", 2, "piece"),
        ing("Poivrons", 1, "piece"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Paprika", 5, "g")
      ],
      steps: [
        "Couper le poulet et le poivron en morceaux.",
        "Mode Dorer : faire revenir le poulet, les oignons et le paprika dans l'huile d'olive.",
        "Ajouter le riz, les petits pois, le bouillon et 600 ml d'eau.",
        "Cuire sous pression 10 minutes, puis laisser reposer 5 minutes."
      ] },
    { id: "d271", name: "Poulet à la crème et aux poireaux au Cookeo", tags: ["cookeo"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Poireaux", 3, "piece"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 1, "piece"),
        ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Émincer les poireaux et les oignons, puis couper le poulet en morceaux.",
        "Mode Dorer : faire dorer le poulet dans l'huile d'olive, puis ajouter les poireaux et le beurre.",
        "Ajouter la crème, la moutarde, le bouillon et 100 ml d'eau, puis cuire sous pression 12 minutes.",
        "Servir avec du riz ou des pommes de terre."
      ] },
    { id: "d272", name: "Bœuf aux carottes au Cookeo", tags: ["cookeo", "avance"], minutes: 75, tip: "Sans Cookeo : faire dorer la viande à la poêle, puis mijoter 1 heure 30 à couvert à feu doux.",
      ingredients: [
        ing("Bœuf à braiser", 800, "g"), ing("Carottes", 600, "g"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"),
        ing("Tomates concassées", 1, "boite400"), ing("Bouillon cube", 1, "piece"), ing("Farine", 30, "g"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Mode Dorer : faire dorer la viande en morceaux, les oignons et l'ail dans l'huile d'olive.",
        "Ajouter la farine, mélanger, puis verser les tomates, le bouillon, les carottes en rondelles, les herbes et 300 ml d'eau.",
        "Cuire sous pression 45 minutes.",
        "Mélanger et servir avec des pommes de terre ou de la purée."
      ] },
    { id: "d273", name: "Mijoté de dinde aux champignons au Cookeo", tags: ["cookeo"], minutes: 45,
      ingredients: [
        ing("Escalopes de dinde", 700, "g"), ing("Champignons de Paris", 400, "g"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 2, "piece"),
        ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Couper la dinde et les champignons en morceaux.",
        "Mode Dorer : faire dorer la dinde et les oignons dans l'huile d'olive.",
        "Ajouter les champignons, la crème, la moutarde, le bouillon et 100 ml d'eau, puis cuire sous pression 15 minutes.",
        "Parsemer de persil et servir avec du riz."
      ] },
    { id: "d274", name: "Sauté de porc aux poivrons au Cookeo", tags: ["cookeo"], minutes: 45,
      ingredients: [
        ing("Côtes de porc", 700, "g"), ing("Poivrons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Oignons", 2, "piece"),
        ing("Ail", 2, "gousse"), ing("Paprika", 10, "g"), ing("Crème fraîche", 150, "ml"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le porc en morceaux et les poivrons en lanières.",
        "Mode Dorer : faire dorer le porc avec les oignons, l'ail et le paprika dans l'huile d'olive.",
        "Ajouter les poivrons, les tomates et 100 ml d'eau, puis cuire sous pression 20 minutes.",
        "Ajouter la crème fraîche, mélanger et servir avec du riz."
      ] },
    { id: "d275", name: "Chou-fleur gratiné au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher"], minutes: 35, tip: "Sans Cookeo : cuire le chou-fleur et les pommes de terre 15 minutes à l'eau, puis gratiner 25 minutes au four à 200 °C.",
      ingredients: [
        ing("Chou-fleur", 1, "piece"), ing("Pommes de terre", 400, "g"), ing("Crème fraîche", 200, "ml"), ing("Fromage râpé", 100, "g"),
        ing("Bouillon cube", 1, "piece"), ing("Beurre", 20, "g"), ing("Ail", 1, "gousse")
      ],
      steps: [
        "Détailler le chou-fleur en bouquets et couper les pommes de terre en morceaux.",
        "Mettre les légumes dans le panier vapeur avec le bouillon et cuire 12 minutes à la vapeur.",
        "Verser les légumes dans la cuve, ajouter la crème, l'ail et le beurre, puis mélanger.",
        "Parsemer de fromage râpé et faire gratiner 5 minutes en mode Four."
      ] },
    { id: "d276", name: "Purée de pommes de terre au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher", "rapide"], minutes: 30,
      ingredients: [
        ing("Pommes de terre", 1200, "g"), ing("Lait", 200, "ml"), ing("Beurre", 60, "g"), ing("Ail", 2, "gousse"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Éplucher les pommes de terre et les couper en gros morceaux.",
        "Mettre les pommes de terre, l'ail et le bouillon dans le panier vapeur avec 200 ml d'eau.",
        "Cuire sous pression 15 minutes, puis verser dans la cuve.",
        "Ajouter le lait et le beurre chauds, écraser et mélanger jusqu'à obtenir une purée lisse."
      ] },
    { id: "d277", name: "Purée de patates douces au Cookeo", tags: ["cookeo", "vegetarien", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Patates douces", 1000, "g"), ing("Pommes de terre", 300, "g"), ing("Lait", 150, "ml"), ing("Beurre", 40, "g"), ing("Bouillon cube", 1, "piece")
      ],
      steps: [
        "Éplucher les patates douces et les pommes de terre, puis les couper en morceaux.",
        "Les mettre dans le panier vapeur avec le bouillon et cuire sous pression 15 minutes.",
        "Verser dans la cuve, ajouter le lait et le beurre chauds.",
        "Écraser et mélanger jusqu'à obtenir une purée lisse."
      ] },
    { id: "d278", name: "Compote pommes-bananes au Cookeo", tags: ["cookeo", "dessert", "gouter", "vegetarien", "pas-cher", "rapide"], minutes: 25,
      ingredients: [
        ing("Pommes", 5, "piece"), ing("Bananes", 3, "piece"), ing("Sucre", 60, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Éplucher les pommes et les bananes, puis les couper en morceaux.",
        "Les mettre dans la cuve avec le sucre, le jus de citron et 100 ml d'eau.",
        "Cuire sous pression 8 minutes, puis mixer la compote.",
        "Servir tiède ou bien frais."
      ] },
    { id: "d279", name: "Gâteau vapeur aux pommes au Cookeo", tags: ["cookeo", "dessert", "gouter"], minutes: 45,
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Œufs", 3, "piece"), ing("Farine", 180, "g"), ing("Sucre", 120, "g"),
        ing("Beurre", 100, "g"), ing("Levure chimique", 1, "sachet"), ing("Sucre vanillé", 1, "sachet"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Mélanger les œufs, le sucre, le sucre vanillé, la farine et la levure, puis ajouter le beurre fondu.",
        "Ajouter les pommes coupées en petits dés et le jus de citron.",
        "Verser dans un moule à gâteau beurré et le poser dans le panier vapeur.",
        "Cuire sous pression 30 minutes, puis démouler tiède."
      ] },
    { id: "d280", name: "Riz au lait au chocolat au Cookeo", tags: ["cookeo", "dessert", "gouter", "vegetarien", "pas-cher"], minutes: 40,
      ingredients: [
        ing("Riz", 200, "g"), ing("Lait", 1000, "ml"), ing("Sucre", 100, "g"), ing("Chocolat pâtissier", 150, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Verser le lait, le riz, le sucre et le sucre vanillé dans la cuve, puis mélanger.",
        "Cuire sous pression 12 minutes, puis mélanger soigneusement.",
        "Ajouter le chocolat pâtissier en morceaux et mélanger jusqu'à ce qu'il fonde.",
        "Verser dans des ramequins et laisser refroidir avant de servir."
      ] },
    { id: "d281", name: "Soupe de carottes au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Carottes", 800, "g"), ing("Pommes de terre", 300, "g"), ing("Oignons", 1, "piece"), ing("Bouillon cube", 1, "piece"),
        ing("Crème fraîche", 100, "ml"), ing("Huile d'olive", 15, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Éplucher les carottes et les pommes de terre, puis les couper en rondelles. Émincer l'oignon.",
        "Mode Dorer : faire revenir l'oignon dans l'huile d'olive.",
        "Ajouter les légumes, le bouillon, les herbes et 800 ml d'eau, puis cuire sous pression 15 minutes.",
        "Ajouter la crème fraîche et mixer la soupe."
      ] },
    { id: "d282", name: "Soupe de poireaux et pommes de terre au Cookeo", tags: ["cookeo", "soupe", "vegetarien", "pas-cher"], minutes: 35, tip: "Sans Cookeo : cuire les légumes 25 minutes à l'eau bouillante avec le bouillon, puis mixer avec la crème.",
      ingredients: [
        ing("Poireaux", 4, "piece"), ing("Pommes de terre", 600, "g"), ing("Oignons", 1, "piece"), ing("Bouillon cube", 2, "piece"),
        ing("Beurre", 20, "g"), ing("Crème fraîche", 100, "ml")
      ],
      steps: [
        "Laver et émincer les poireaux, éplucher les pommes de terre et les couper en morceaux.",
        "Mode Dorer : faire revenir les poireaux et l'oignon dans le beurre.",
        "Ajouter les pommes de terre, les bouillons et 800 ml d'eau, puis cuire sous pression 15 minutes.",
        "Ajouter la crème fraîche et mixer la soupe."
      ] },
    { id: "d283", name: "Pâtes au saumon et aux épinards au Cookeo", tags: ["cookeo", "rapide"], minutes: 30,
      ingredients: [
        ing("Pâtes", 400, "g"), ing("Pavés de saumon", 500, "g"), ing("Épinards surgelés", 400, "g"), ing("Crème fraîche", 200, "ml"),
        ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Citron", 1, "piece"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Mode Dorer : faire revenir l'oignon et l'ail dans l'huile d'olive.",
        "Ajouter les épinards, la crème fraîche, les pâtes et 600 ml d'eau.",
        "Cuire sous pression 8 minutes, puis ajouter le saumon coupé en morceaux et le jus de citron.",
        "Laisser chauffer 3 minutes à couvert, puis servir."
      ] },
    { id: "d284", name: "Risotto au poulet et aux petits pois au Cookeo", tags: ["cookeo"], minutes: 40,
      ingredients: [
        ing("Riz", 350, "g"), ing("Filets de poulet", 500, "g"), ing("Petits pois surgelés", 150, "g"), ing("Oignons", 2, "piece"),
        ing("Bouillon cube", 2, "piece"), ing("Parmesan râpé", 80, "g"), ing("Beurre", 30, "g"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le poulet en morceaux. Mode Dorer : le faire dorer avec les oignons dans l'huile d'olive.",
        "Ajouter le riz, les bouillons et 700 ml d'eau, puis cuire sous pression 8 minutes.",
        "Ajouter les petits pois et le parmesan, puis mélanger.",
        "Laisser reposer 5 minutes, ajouter le beurre et servir."
      ] },
    { id: "d285", name: "Poulet au paprika et aux poivrons au Cookeo", tags: ["cookeo"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Poivrons", 3, "piece"), ing("Oignons", 2, "piece"), ing("Paprika", 15, "g"),
        ing("Crème fraîche", 150, "ml"), ing("Tomates concassées", 1, "boite400"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper le poulet en morceaux et les poivrons en lanières.",
        "Mode Dorer : faire dorer le poulet avec les oignons et le paprika dans l'huile d'olive.",
        "Ajouter les poivrons, les tomates et la crème, puis cuire sous pression 12 minutes.",
        "Servir avec du riz ou des pâtes."
      ] },
    { id: "d286", name: "Crevettes à l'ail et au persil au Cookeo", tags: ["cookeo", "rapide"], minutes: 25,
      ingredients: [
        ing("Crevettes décortiquées", 600, "g"), ing("Ail", 4, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Citron", 1, "piece"),
        ing("Huile d'olive", 30, "ml"), ing("Crème fraîche", 100, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir l'ail émincé dans l'huile d'olive pendant 1 minute.",
        "Ajouter les crevettes, la crème fraîche, le jus de citron et le persil haché.",
        "Cuire sous pression 3 minutes, puis mélanger.",
        "Servir avec le riz cuit à part."
      ] },
    { id: "d287", name: "Potée au Cookeo", tags: ["cookeo", "avance"], minutes: 70,
      ingredients: [
        ing("Lardons", 200, "g"), ing("Saucisses de Strasbourg", 6, "piece"), ing("Carottes", 500, "g"), ing("Poireaux", 3, "piece"),
        ing("Pommes de terre", 800, "g"), ing("Oignons", 2, "piece"), ing("Bouillon cube", 2, "piece"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 15, "ml")
      ],
      steps: [
        "Couper les carottes, les poireaux et les pommes de terre en morceaux.",
        "Mode Dorer : faire revenir les lardons et les oignons dans l'huile d'olive.",
        "Ajouter les légumes, les bouillons, les herbes et 800 ml d'eau, puis cuire sous pression 25 minutes.",
        "Ajouter les saucisses coupées en rondelles et laisser chauffer 5 minutes."
      ] },
    { id: "d288", name: "Filet de bœuf aux champignons au Cookeo", tags: ["cookeo"], minutes: 35,
      ingredients: [
        ing("Filet de bœuf", 700, "g"), ing("Champignons de Paris", 400, "g"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 2, "piece"),
        ing("Moutarde", 20, "g"), ing("Bouillon cube", 1, "piece"), ing("Beurre", 30, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Mode Dorer : faire dorer le filet de bœuf entier dans le beurre, puis le réserver.",
        "Faire revenir les oignons et les champignons émincés, ajouter la crème, la moutarde, le bouillon et 100 ml d'eau.",
        "Remettre la viande et cuire sous pression 12 minutes.",
        "Trancher la viande, napper de sauce et parsemer de persil."
      ] },
    { id: "d289", name: "Escalopes de dinde à la moutarde au Cookeo", tags: ["cookeo", "rapide"], minutes: 30, tip: "Sans Cookeo : saisir les escalopes à la poêle, ajouter la crème et la moutarde, puis mijoter 10 minutes à feu doux.",
      ingredients: [
        ing("Escalopes de dinde", 600, "g"), ing("Moutarde", 40, "g"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 1, "piece"),
        ing("Bouillon cube", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 5, "g")
      ],
      steps: [
        "Mode Dorer : faire dorer les escalopes de dinde et l'oignon émincé dans l'huile d'olive.",
        "Mélanger la moutarde, la crème fraîche, le bouillon et 100 ml d'eau, puis verser dans la cuve.",
        "Cuire sous pression 8 minutes.",
        "Parsemer d'herbes et servir avec du riz."
      ] },
    { id: "d290", name: "Crème au chocolat au Cookeo", tags: ["cookeo", "dessert", "gouter", "vegetarien", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Lait", 800, "ml"), ing("Œufs", 3, "piece"), ing("Sucre", 80, "g"), ing("Farine", 20, "g")
      ],
      steps: [
        "Faire fondre le chocolat avec le lait dans la cuve en mode Dorer.",
        "Fouetter les œufs avec le sucre et la farine, puis incorporer le mélange au chocolat chaud.",
        "Répartir dans des ramequins et les poser dans le panier vapeur.",
        "Cuire sous pression 8 minutes, puis laisser refroidir au moins 1 heure."
      ] },
    { id: "d291", name: "Moules marinière et frites", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Moules", 1500, "g"), ing("Pommes de terre", 1000, "g"), ing("Échalote", 2, "piece"), ing("Vin blanc", 150, "ml"), ing("Beurre", 40, "g"), ing("Persil frais", 1, "bouquet"), ing("Crème fraîche", 100, "ml"), ing("Ail", 1, "gousse"), ing("Huile de tournesol", 400, "ml")
      ],
      steps: [
        "Laver les moules et gratter les coquilles. Éplucher les pommes de terre et les couper en frites.",
        "Faire cuire les frites 15 à 20 minutes à la poêle dans l'huile de tournesol bien chaude, puis les égoutter et saler.",
        "Faire suer l'échalote et l'ail dans le beurre, ajouter le vin blanc et les moules.",
        "Couvrir et cuire 5 à 8 minutes jusqu'à ce que les moules soient ouvertes. Jeter celles qui restent fermées.",
        "Ajouter la crème fraîche et le persil, mélanger et servir avec les frites."
      ] },
    { id: "d292", name: "Calamars à la provençale", tags: ["rapide"], minutes: 40,
      ingredients: [
        ing("Calamars", 800, "g"), ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 30, "ml"), ing("Vin blanc", 100, "ml"), ing("Riz", 300, "g")
      ],
      steps: [
        "Nettoyer les calamars et les couper en anneaux. Émincer les oignons et l'ail.",
        "Faire revenir les oignons et l'ail dans l'huile d'olive, ajouter les calamars et le vin blanc, puis cuire 5 minutes.",
        "Ajouter les tomates concassées, saler, poivrer et laisser mijoter 20 minutes à couvert.",
        "Cuire le riz pendant ce temps. Servir les calamars avec le riz et parsemer de persil."
      ] },
    { id: "d293", name: "Truite aux amandes", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Filets de truite", 600, "g"), ing("Amandes effilées", 60, "g"), ing("Beurre", 40, "g"), ing("Citron", 1, "piece"), ing("Persil frais", 1, "bouquet"), ing("Haricots verts surgelés", 600, "g")
      ],
      steps: [
        "Faire cuire les haricots verts 10 minutes dans l'eau bouillante salée, puis les égoutter.",
        "Faire fondre le beurre dans une poêle et cuire les filets de truite 4 minutes de chaque côté. Saler et poivrer.",
        "Faire griller les amandes effilées 2 minutes à sec dans une poêle.",
        "Arroser la truite de jus de citron, parsemer d'amandes et de persil, puis servir avec les haricots verts."
      ] },
    { id: "d294", name: "Papillote de saumon aux légumes", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Pavés de saumon", 600, "g"), ing("Courgettes", 2, "piece"), ing("Carottes", 2, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 20, "ml"), ing("Herbes de Provence", 8, "g"), ing("Riz", 300, "g"), ing("Oignons", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C. Couper les courgettes, les carottes et l'oignon en fines lamelles.",
        "Déposer chaque pavé de saumon sur une feuille de papier cuisson avec des légumes, une rondelle de citron, un filet d'huile d'olive et des herbes.",
        "Fermer les papillotes et les poser sur une plaque. Cuire 20 minutes au four.",
        "Cuire le riz pendant ce temps et servir avec les papillotes."
      ] },
    { id: "d295", name: "Brandade de morue", tags: ["avance"], minutes: 45,
      ingredients: [
        ing("Morue", 800, "g"), ing("Pommes de terre", 800, "g"), ing("Lait", 200, "ml"), ing("Crème fraîche", 150, "ml"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 40, "ml"), ing("Chapelure", 40, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Si la morue est salée, la faire dessaler 12 heures dans l'eau froide en changeant l'eau plusieurs fois.",
        "Cuire la morue 10 minutes dans le lait frémissant, puis l'égoutter et l'émietter.",
        "Faire cuire les pommes de terre 20 minutes à l'eau salée. Les écraser avec l'ail, l'huile d'olive et la crème fraîche.",
        "Ajouter la morue et le persil, mélanger. Verser dans un plat, parsemer de chapelure.",
        "Gratiner 15 minutes au four à 200 °C."
      ] },
    { id: "d296", name: "Parmentier de poisson", tags: ["pas-cher", "avance"], minutes: 45,
      ingredients: [
        ing("Filets de colin", 700, "g"), ing("Pommes de terre", 1000, "g"), ing("Lait", 200, "ml"), ing("Beurre", 40, "g"), ing("Oignons", 2, "piece"), ing("Fromage râpé", 100, "g"), ing("Persil frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Éplucher et cuire les pommes de terre 20 minutes à l'eau salée, puis les écraser avec le lait et le beurre.",
        "Faire revenir les oignons dans l'huile d'olive, ajouter les filets de colin en morceaux et cuire 8 minutes.",
        "Émietter le poisson à la fourchette, ajouter le persil, saler et poivrer.",
        "Dans un plat, étaler le poisson puis la purée. Parsemer de fromage râpé.",
        "Cuire 20 minutes au four à 200 °C."
      ] },
    { id: "d297", name: "Pot-au-feu au Cookeo", tags: ["cookeo", "avance"], minutes: 90, tip: "Sans Cookeo : cuire la viande et les légumes 2 heures à petits bouillons dans une grande marmite.",
      ingredients: [
        ing("Bœuf à braiser", 1000, "g"), ing("Carottes", 500, "g"), ing("Poireaux", 3, "piece"), ing("Navets", 3, "piece"), ing("Pommes de terre", 600, "g"), ing("Oignons", 2, "piece"), ing("Bouillon cube", 2, "piece"), ing("Ail", 2, "gousse"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Mode Dorer : faire dorer la viande avec les oignons émincés.",
        "Ajouter les carottes, les poireaux, les navets, l'ail, les bouillons et 1,5 litre d'eau.",
        "Cuisson sous pression 40 minutes.",
        "Ajouter les pommes de terre coupées en morceaux et cuire encore 15 minutes sous pression.",
        "Servir la viande et les légumes avec un peu de bouillon."
      ] },
    { id: "d298", name: "Coq au vin au Cookeo", tags: ["cookeo", "avance"], minutes: 80, tip: "Sans Cookeo : faire dorer le poulet, puis mijoter 1 heure à couvert avec le vin et les légumes.",
      ingredients: [
        ing("Cuisses de poulet", 6, "piece"), ing("Lardons", 200, "g"), ing("Vin rouge", 400, "ml"), ing("Champignons de Paris", 300, "g"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Farine", 30, "g"), ing("Bouillon cube", 1, "piece"), ing("Herbes de Provence", 10, "g"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Mode Dorer : faire revenir les lardons, puis le poulet et les oignons dans le beurre.",
        "Ajouter la farine, mélanger, puis verser le vin rouge, le bouillon, l'ail, les herbes et les champignons.",
        "Cuisson sous pression 35 minutes.",
        "Servir avec des pommes de terre ou des pâtes."
      ] },
    { id: "d299", name: "Choucroute garnie au Cookeo", tags: ["cookeo", "avance"], minutes: 75, tip: "Sans Cookeo : faire mijoter la choucroute 1 heure à couvert avec le vin blanc, puis ajouter les viandes 20 minutes.",
      ingredients: [
        ing("Choucroute", 1000, "g"), ing("Lardons", 200, "g"), ing("Saucisses de Strasbourg", 8, "piece"), ing("Côtes de porc", 4, "piece"), ing("Pommes de terre", 800, "g"), ing("Oignons", 2, "piece"), ing("Vin blanc", 200, "ml"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Mode Dorer : faire dorer les côtes de porc et les oignons dans l'huile d'olive.",
        "Ajouter la choucroute, le vin blanc, l'ail et les pommes de terre coupées en morceaux.",
        "Déposer les lardons et les saucisses sur le dessus.",
        "Cuisson sous pression 25 minutes, puis mélanger et servir."
      ] },
    { id: "d300", name: "Lapin à la moutarde", tags: ["avance"], minutes: 70,
      ingredients: [
        ing("Lapin", 1200, "g"), ing("Moutarde", 40, "g"), ing("Crème fraîche", 250, "ml"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Vin blanc", 150, "ml"), ing("Herbes de Provence", 10, "g"), ing("Huile d'olive", 25, "ml"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Badigeonner les morceaux de lapin de moutarde.",
        "Faire dorer le lapin dans l'huile d'olive et le beurre, puis ajouter les oignons, l'ail, le vin blanc et les herbes.",
        "Couvrir et laisser mijoter 40 minutes à feu doux.",
        "Ajouter la crème fraîche et cuire encore 5 minutes. Servir avec du riz ou une purée."
      ] },
    { id: "d301", name: "Endives au jambon gratinées", tags: ["avance"], minutes: 50,
      ingredients: [
        ing("Endives", 8, "piece"), ing("Jambon", 8, "tranche"), ing("Fromage râpé", 120, "g"), ing("Crème fraîche", 200, "ml"), ing("Lait", 200, "ml"), ing("Farine", 30, "g"), ing("Beurre", 30, "g"), ing("Moutarde", 15, "g")
      ],
      steps: [
        "Laver les endives et les cuire 15 minutes à l'eau bouillante salée, puis bien les égoutter.",
        "Préparer la béchamel : faire fondre le beurre, ajouter la farine, puis le lait petit à petit en fouettant.",
        "Ajouter la crème fraîche et la moutarde à la béchamel, saler et poivrer.",
        "Rouler chaque endive dans une tranche de jambon et les ranger dans un plat.",
        "Napper de béchamel, parsemer de fromage râpé et gratiner 20 minutes au four à 200 °C."
      ] },
    { id: "d302", name: "Paella au Cookeo", tags: ["cookeo"], minutes: 55, tip: "Sans Cookeo : faire revenir le poulet et les légumes dans une grande poêle, ajouter le riz et le bouillon, puis cuire 20 minutes à couvert.",
      ingredients: [
        ing("Riz", 400, "g"), ing("Cuisses de poulet", 4, "piece"), ing("Merguez", 6, "piece"), ing("Crevettes décortiquées", 200, "g"), ing("Moules", 500, "g"), ing("Poivrons", 2, "piece"), ing("Tomates concassées", 1, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Petits pois surgelés", 150, "g"), ing("Citron", 1, "piece"), ing("Paprika", 8, "g"), ing("Huile d'olive", 30, "ml"), ing("Bouillon cube", 2, "piece")
      ],
      steps: [
        "Mode Dorer : faire dorer le poulet et les merguez, puis ajouter les oignons, les poivrons, l'ail et le paprika.",
        "Ajouter le riz, les tomates concassées, les bouillons et 700 ml d'eau.",
        "Ajouter les moules, les crevettes et les petits pois.",
        "Cuisson sous pression 8 minutes, puis mélanger et servir avec des quartiers de citron."
      ] },
    { id: "d303", name: "Pad thaï au poulet", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Nouilles chinoises", 400, "g"), ing("Filets de poulet", 500, "g"), ing("Œufs", 3, "piece"), ing("Carottes", 2, "piece"), ing("Pousses de soja", 150, "g"), ing("Ail", 2, "gousse"), ing("Sauce soja", 50, "ml"), ing("Citron", 1, "piece"), ing("Cacahuètes", 80, "g"), ing("Huile de tournesol", 25, "ml"), ing("Sucre", 20, "g")
      ],
      steps: [
        "Cuire les nouilles chinoises selon le paquet, puis les égoutter.",
        "Couper le poulet en lamelles et le faire sauter 6 minutes dans l'huile de tournesol, puis le réserver.",
        "Brouiller les œufs dans la poêle, ajouter les carottes râpées, l'ail et les pousses de soja.",
        "Remettre le poulet et les nouilles, ajouter la sauce soja, le jus de citron et le sucre.",
        "Mélanger et servir avec les cacahuètes concassées."
      ] },
    { id: "d304", name: "Bo bun au bœuf", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Vermicelles de riz", 400, "g"), ing("Bœuf à griller", 500, "g"), ing("Carottes", 2, "piece"), ing("Concombre", 1, "piece"), ing("Salade verte", 1, "piece"), ing("Menthe fraîche", 1, "bouquet"), ing("Coriandre fraîche", 1, "bouquet"), ing("Sauce soja", 50, "ml"), ing("Citron", 1, "piece"), ing("Ail", 2, "gousse"), ing("Cacahuètes", 80, "g"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Cuire les vermicelles de riz selon le paquet, puis les refroidir sous l'eau froide.",
        "Couper le bœuf en lamelles et le faire mariner 10 minutes avec la sauce soja, l'ail et le jus de citron.",
        "Saisir le bœuf 2 à 3 minutes à feu vif dans l'huile de tournesol.",
        "Couper les carottes, le concombre et la salade en fines lamelles.",
        "Répartir les vermicelles dans les bols, ajouter les crudités, les herbes et le bœuf. Parsemer de cacahuètes."
      ] },
    { id: "d305", name: "Falafels et sauce yaourt-citron", tags: ["vegetarien", "rapide", "pas-cher"], minutes: 35,
      ingredients: [
        ing("Pois chiches", 2, "boite"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Coriandre fraîche", 1, "bouquet"), ing("Farine", 50, "g"), ing("Cumin", 10, "g"), ing("Huile de tournesol", 300, "ml"), ing("Yaourt nature", 300, "g"), ing("Citron", 1, "piece"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Égoutter les pois chiches. Mixer avec l'oignon, l'ail, le persil, la coriandre, la farine et le cumin.",
        "Former des petites boules avec la préparation.",
        "Faire chauffer l'huile de tournesol et cuire les falafels 3 à 4 minutes jusqu'à ce qu'ils soient dorés, puis les égoutter.",
        "Préparer la sauce : mélanger le yaourt, le jus de citron, un peu d'huile d'olive, saler et poivrer.",
        "Servir les falafels chauds avec la sauce."
      ] },
    { id: "d306", name: "Poulet tikka masala et pain naan", tags: ["rapide"], minutes: 45,
      ingredients: [
        ing("Filets de poulet", 600, "g"), ing("Yaourt nature", 200, "g"), ing("Curry", 15, "g"), ing("Paprika", 8, "g"), ing("Tomates concassées", 2, "boite400"), ing("Crème fraîche", 200, "ml"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Gingembre", 1, "piece"), ing("Riz", 300, "g"), ing("Pains naan", 5, "piece"), ing("Huile d'olive", 20, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Couper le poulet en morceaux et le faire mariner 15 minutes avec le yaourt, le curry, le paprika et le jus de citron.",
        "Faire dorer le poulet dans l'huile d'olive, puis le réserver.",
        "Faire revenir les oignons, l'ail et le gingembre, ajouter les tomates concassées et la crème fraîche.",
        "Remettre le poulet et mijoter 10 minutes à feu doux.",
        "Chauffer les pains naan et servir avec le riz."
      ] },
    { id: "d307", name: "Gnocchis à la sorrentina", tags: ["rapide", "vegetarien"], minutes: 25,
      ingredients: [
        ing("Gnocchis", 1000, "g"), ing("Tomates concassées", 2, "boite400"), ing("Mozzarella", 2, "piece"), ing("Ail", 2, "gousse"), ing("Basilic frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml"), ing("Parmesan râpé", 60, "g"), ing("Oignons", 1, "piece")
      ],
      steps: [
        "Préchauffer le four à 200 °C. Faire revenir l'oignon et l'ail dans l'huile d'olive.",
        "Ajouter les tomates concassées et laisser mijoter 10 minutes.",
        "Cuire les gnocchis selon le paquet, puis les égoutter.",
        "Mélanger les gnocchis et la sauce dans un plat. Ajouter la mozzarella en morceaux et le parmesan.",
        "Gratiner 10 minutes au four, puis parsemer de basilic."
      ] },
    { id: "d308", name: "Cannelloni ricotta et épinards", tags: ["avance", "vegetarien"], minutes: 55,
      ingredients: [
        ing("Cannelloni", 500, "g"), ing("Ricotta", 500, "g"), ing("Épinards surgelés", 800, "g"), ing("Tomates concassées", 2, "boite400"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Fromage râpé", 120, "g"), ing("Huile d'olive", 20, "ml"), ing("Parmesan râpé", 60, "g")
      ],
      steps: [
        "Faire décongeler les épinards, bien les égoutter, puis les mélanger avec la ricotta et l'ail écrasé. Saler et poivrer.",
        "Faire revenir les oignons dans l'huile d'olive, ajouter les tomates concassées et mijoter 15 minutes.",
        "Garnir les cannelloni avec la préparation aux épinards et les ranger dans un plat.",
        "Napper de sauce tomate, parsemer de fromage râpé et de parmesan.",
        "Cuire 30 minutes au four à 200 °C."
      ] },
    { id: "d309", name: "Polenta crémeuse au parmesan", tags: ["rapide", "vegetarien", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Polenta", 300, "g"), ing("Lait", 800, "ml"), ing("Bouillon cube", 2, "piece"), ing("Parmesan râpé", 80, "g"), ing("Beurre", 40, "g")
      ],
      steps: [
        "Porter le lait avec 500 ml d'eau et les bouillons cubes à ébullition.",
        "Verser la polenta en pluie et remuer 5 à 8 minutes à feu doux.",
        "Hors du feu, ajouter le beurre et le parmesan, puis mélanger.",
        "Servir bien chaud avec une viande ou des légumes."
      ] },
    { id: "d310", name: "Croquettes de pommes de terre", tags: ["vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Pommes de terre", 1000, "g"), ing("Œufs", 2, "piece"), ing("Farine", 80, "g"), ing("Chapelure", 120, "g"), ing("Fromage râpé", 80, "g"), ing("Persil frais", 1, "bouquet"), ing("Huile de tournesol", 300, "ml")
      ],
      steps: [
        "Éplucher et cuire les pommes de terre 20 minutes à l'eau salée, puis les écraser.",
        "Ajouter les œufs, la farine, le fromage râpé et le persil ciselé. Saler et poivrer.",
        "Former des boudins avec la purée, puis les rouler dans la chapelure.",
        "Faire frire les croquettes 3 à 4 minutes dans l'huile chaude, puis les égoutter sur du papier absorbant."
      ] },
    { id: "d311", name: "Guacamole et tortillas", tags: ["rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Avocat", 3, "piece"), ing("Citron", 1, "piece"), ing("Oignons", 1, "piece"), ing("Tomates", 2, "piece"), ing("Coriandre fraîche", 1, "bouquet"), ing("Ail", 1, "gousse"), ing("Tortillas", 8, "piece"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Écraser les avocats avec le jus de citron et l'ail.",
        "Ajouter l'oignon, les tomates et la coriandre coupés en petits morceaux. Saler, poivrer et ajouter un filet d'huile d'olive.",
        "Couper les tortillas en triangles et les griller 5 minutes au four à 200 °C.",
        "Servir le guacamole avec les tortillas grillées."
      ] },
    { id: "d312", name: "Houmous", tags: ["rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Pois chiches", 2, "boite"), ing("Citron", 1, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 60, "ml"), ing("Cumin", 5, "g")
      ],
      steps: [
        "Égoutter et rincer les pois chiches.",
        "Mixer les pois chiches avec l'ail, le jus de citron, le cumin, l'huile d'olive et 3 cuillères à soupe d'eau.",
        "Saler, poivrer et ajouter un peu d'eau si le mélange est trop épais.",
        "Servir frais avec du pain ou des crudités."
      ] },
    { id: "d313", name: "Taboulé mentholé", tags: ["rapide", "vegetarien", "pas-cher"], minutes: 20,
      ingredients: [
        ing("Semoule à couscous", 400, "g"), ing("Tomates", 5, "piece"), ing("Concombre", 1, "piece"), ing("Menthe fraîche", 1, "bouquet"), ing("Persil frais", 1, "bouquet"), ing("Citron", 2, "piece"), ing("Huile d'olive", 50, "ml"), ing("Oignons", 1, "piece")
      ],
      steps: [
        "Couvrir la semoule avec le même volume d'eau froide et laisser gonfler 15 minutes, puis l'égrainer à la fourchette.",
        "Couper les tomates, le concombre et l'oignon en petits dés.",
        "Hacher la menthe et le persil.",
        "Mélanger la semoule, les légumes et les herbes avec le jus de citron et l'huile d'olive. Saler, poivrer et réserver au frais."
      ] },
    { id: "d314", name: "Crumble aux pommes", tags: ["dessert", "gouter", "vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Pommes", 6, "piece"), ing("Farine", 150, "g"), ing("Beurre", 100, "g"), ing("Cassonade", 100, "g"), ing("Poudre d'amandes", 50, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 180 °C.",
        "Éplucher les pommes, les couper en morceaux et les mettre dans un plat avec le sucre vanillé.",
        "Mélanger la farine, la cassonade, la poudre d'amandes et le beurre du bout des doigts.",
        "Émietter cette pâte sur les pommes et cuire 30 minutes au four à 180 °C."
      ] },
    { id: "d315", name: "Tarte Tatin", tags: ["dessert", "gouter", "avance", "vegetarien"], minutes: 55,
      ingredients: [
        ing("Pommes", 8, "piece"), ing("Pâte feuilletée", 1, "rouleau"), ing("Sucre", 150, "g"), ing("Beurre", 80, "g")
      ],
      steps: [
        "Préchauffer le four à 200 °C. Éplucher les pommes et les couper en quartiers.",
        "Préparer un caramel avec le sucre et 2 cuillères à soupe d'eau dans un moule à tarte, puis ajouter le beurre.",
        "Disposer les pommes bien serrées sur le caramel.",
        "Cuire 15 minutes au four, puis recouvrir de pâte feuilletée en rentrant les bords.",
        "Cuire encore 25 minutes au four à 200 °C, puis retourner la tarte encore chaude."
      ] },
    { id: "d316", name: "Clafoutis aux poires", tags: ["dessert", "gouter", "vegetarien", "pas-cher"], minutes: 45,
      ingredients: [
        ing("Poires", 5, "piece"), ing("Œufs", 4, "piece"), ing("Lait", 250, "ml"), ing("Farine", 100, "g"), ing("Sucre", 100, "g"), ing("Sucre vanillé", 1, "sachet"), ing("Beurre", 20, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et beurrer un plat.",
        "Éplucher les poires et les couper en tranches, puis les disposer dans le plat.",
        "Battre les œufs avec le sucre et le sucre vanillé, ajouter la farine puis le lait.",
        "Verser la préparation sur les poires et cuire 35 minutes au four à 180 °C."
      ] },
    { id: "d317", name: "Crème brûlée", tags: ["dessert", "avance", "vegetarien"], minutes: 50,
      ingredients: [
        ing("Crème fraîche", 500, "ml"), ing("Œufs", 5, "piece"), ing("Sucre", 100, "g"), ing("Cassonade", 60, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Préchauffer le four à 150 °C. Chauffer la crème fraîche avec le sucre vanillé.",
        "Fouetter les œufs avec le sucre, puis ajouter la crème chaude petit à petit.",
        "Verser dans des ramequins et cuire 35 minutes au four à 150 °C. Laisser refroidir puis réserver 2 heures au frais.",
        "Saupoudrer de cassonade et caraméliser au chalumeau ou sous le gril du four."
      ] },
    { id: "d318", name: "Tiramisu", tags: ["dessert", "avance", "vegetarien"], minutes: 25,
      ingredients: [
        ing("Mascarpone", 500, "g"), ing("Œufs", 4, "piece"), ing("Sucre", 100, "g"), ing("Boudoirs", 300, "g"), ing("Café", 300, "ml"), ing("Chocolat pâtissier", 50, "g")
      ],
      steps: [
        "Séparer les blancs des jaunes. Fouetter les jaunes avec le sucre, puis ajouter le mascarpone.",
        "Monter les blancs en neige et les incorporer délicatement.",
        "Préparer le café et y tremper rapidement les boudoirs.",
        "Alterner dans un plat une couche de boudoirs et une couche de crème, puis réserver 4 heures au frais.",
        "Râper le chocolat sur le dessus avant de servir."
      ] },
    { id: "d319", name: "Pain perdu", tags: ["dessert", "gouter", "petit-dejeuner", "rapide", "vegetarien", "pas-cher"], minutes: 25,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Œufs", 4, "piece"), ing("Lait", 400, "ml"), ing("Sucre", 60, "g"), ing("Sucre vanillé", 1, "sachet"), ing("Beurre", 40, "g"), ing("Cassonade", 40, "g")
      ],
      steps: [
        "Battre les œufs avec le lait, le sucre et le sucre vanillé.",
        "Couper le pain en tranches et les tremper dans le mélange.",
        "Faire cuire les tranches 2 minutes de chaque côté dans le beurre chaud.",
        "Saupoudrer de cassonade et servir tiède."
      ] },
    { id: "d320", name: "Crème caramel au Cookeo", tags: ["cookeo", "dessert", "avance", "vegetarien", "pas-cher"], minutes: 40, tip: "Sans Cookeo : cuire le moule 30 minutes au bain-marie au four à 170 °C.",
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Lait", 800, "ml"), ing("Sucre", 150, "g"), ing("Sucre vanillé", 2, "sachet")
      ],
      steps: [
        "Mode Dorer : préparer un caramel avec la moitié du sucre et un peu d'eau, puis en napper le moule.",
        "Fouetter les œufs avec le reste du sucre, le lait et le sucre vanillé, puis verser dans le moule.",
        "Verser 500 ml d'eau dans la cuve, poser le moule dans le panier vapeur et cuire sous pression 15 minutes.",
        "Laisser refroidir puis mettre au frais au moins 2 heures avant de démouler."
      ] },
    { id: "d321", name: "Pancakes moelleux", tags: ["petit-dejeuner", "rapide", "vegetarien", "pas-cher", "gouter"], minutes: 25,
      ingredients: [
        ing("Farine", 250, "g"), ing("Œufs", 2, "piece"), ing("Lait", 300, "ml"), ing("Levure chimique", 1, "sachet"), ing("Sucre", 40, "g"), ing("Beurre", 40, "g"), ing("Huile de tournesol", 20, "ml"), ing("Miel", 40, "g")
      ],
      steps: [
        "Mélanger la farine, la levure et le sucre dans un saladier.",
        "Ajouter les œufs, le lait et le beurre fondu, puis mélanger jusqu'à obtenir une pâte lisse.",
        "Cuire de petites louches de pâte 2 minutes de chaque côté dans une poêle huilée.",
        "Servir les pancakes chauds avec le miel."
      ] },
    { id: "d322", name: "Porridge à l'avoine et banane", tags: ["petit-dejeuner", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Flocons d'avoine", 250, "g"), ing("Lait", 800, "ml"), ing("Bananes", 3, "piece"), ing("Miel", 40, "g")
      ],
      steps: [
        "Chauffer le lait et les flocons d'avoine 5 minutes à feu doux en remuant.",
        "Écraser les bananes à la fourchette et les ajouter dans la casserole.",
        "Ajouter le miel, mélanger et servir bien chaud."
      ] },
    { id: "d323", name: "Bircher aux pommes et amandes", tags: ["petit-dejeuner", "vegetarien", "avance"], minutes: 15,
      ingredients: [
        ing("Flocons d'avoine", 200, "g"), ing("Yaourt nature", 400, "g"), ing("Lait", 200, "ml"), ing("Pommes", 3, "piece"), ing("Amandes effilées", 40, "g"), ing("Miel", 40, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Mélanger les flocons d'avoine, le yaourt, le lait et le miel dans un saladier.",
        "Râper les pommes et les ajouter avec le jus de citron.",
        "Réserver au frais au moins 4 heures.",
        "Parsemer d'amandes effilées grillées avant de servir."
      ] },
    { id: "d324", name: "Tartines à l'avocat et à l'œuf", tags: ["petit-dejeuner", "rapide", "vegetarien", "pas-cher"], minutes: 15,
      ingredients: [
        ing("Baguettes", 2, "piece"), ing("Avocat", 2, "piece"), ing("Œufs", 5, "piece"), ing("Citron", 1, "piece"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Cuire les œufs 9 minutes dans l'eau bouillante, puis les écaler et les couper en deux.",
        "Écraser les avocats avec le jus de citron, saler et poivrer.",
        "Couper la baguette en tranches et les toaster.",
        "Étaler l'avocat sur les tartines, ajouter un demi-œuf et un filet d'huile d'olive."
      ] },
    { id: "d325", name: "Crêpes", tags: ["petit-dejeuner", "gouter", "dessert", "rapide", "vegetarien", "pas-cher"], minutes: 30,
      ingredients: [
        ing("Farine", 250, "g"), ing("Œufs", 3, "piece"), ing("Lait", 500, "ml"), ing("Sucre", 40, "g"), ing("Sucre vanillé", 1, "sachet"), ing("Beurre", 30, "g"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Mélanger la farine, les œufs, le sucre et le sucre vanillé.",
        "Ajouter le lait petit à petit en fouettant, puis le beurre fondu.",
        "Cuire les crêpes 1 minute de chaque côté dans une poêle légèrement huilée."
      ] },
    { id: "d326", name: "Smoothie bowl aux fruits rouges", tags: ["petit-dejeuner", "rapide", "vegetarien", "pas-cher"], minutes: 10,
      ingredients: [
        ing("Bananes", 1, "piece"), ing("Fraises", 150, "g"), ing("Yaourt nature", 150, "g"), ing("Flocons d'avoine", 40, "g"), ing("Miel", 20, "g"), ing("Amandes effilées", 20, "g")
      ],
      steps: [
        "Mixer la banane, les fraises et le yaourt nature jusqu'à consistance lisse.",
        "Verser dans un bol et ajouter les flocons d'avoine, le miel et les amandes effilées."
      ] },
    { id: "d327", name: "Gaufres liégeoises", tags: ["petit-dejeuner", "gouter", "dessert"], minutes: 40,
      ingredients: [
        ing("Farine", 250, "g"), ing("Levure boulangère", 1, "sachet"), ing("Lait", 100, "ml"), ing("Œufs", 2, "piece"), ing("Beurre", 100, "g"), ing("Sucre", 30, "g"), ing("Sucre vanillé", 1, "sachet")
      ],
      steps: [
        "Délayer la levure dans le lait tiède. Ajouter la farine, les œufs, le beurre fondu et les sucres.",
        "Laisser reposer la pâte 30 minutes, puis cuire dans le gaufrier jusqu'à coloration."
      ] },
    { id: "d328", name: "Œufs brouillés au saumon", tags: ["petit-dejeuner", "rapide"], minutes: 15,
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Saumon fumé", 100, "g"), ing("Beurre", 20, "g"), ing("Crème fraîche", 50, "ml"), ing("Pain de mie", 4, "tranche"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire fondre le beurre, ajouter les œufs battus et cuire à feu doux en remuant.",
        "Ajouter la crème fraîche et le saumon fumé coupé en lanières, puis le persil.",
        "Servir sur le pain de mie grillé."
      ] },
    { id: "d329", name: "Granola maison", tags: ["petit-dejeuner", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Flocons d'avoine", 300, "g"), ing("Miel", 80, "g"), ing("Huile de tournesol", 40, "ml"), ing("Amandes effilées", 50, "g"), ing("Pépites de chocolat", 50, "g")
      ],
      steps: [
        "Mélanger les flocons d'avoine, le miel et l'huile de tournesol.",
        "Étaler sur une plaque et cuire 20 minutes à 160 °C en remuant à mi-cuisson.",
        "Ajouter les amandes et les pépites de chocolat une fois refroidi."
      ] },
    { id: "d330", name: "Omelette aux champignons", tags: ["petit-dejeuner", "rapide", "vegetarien"], minutes: 20,
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Champignons de Paris", 200, "g"), ing("Beurre", 20, "g"), ing("Fromage râpé", 50, "g"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire revenir les champignons émincés dans le beurre.",
        "Verser les œufs battus, cuire à feu doux, ajouter le fromage râpé.",
        "Plier l'omelette et parsemer de persil."
      ] },
    { id: "d331", name: "Crêpes au citron", tags: ["petit-dejeuner", "gouter", "dessert", "rapide", "vegetarien"], minutes: 30,
      ingredients: [
        ing("Farine", 250, "g"), ing("Œufs", 3, "piece"), ing("Lait", 500, "ml"), ing("Sucre", 40, "g"), ing("Citron", 1, "piece"), ing("Beurre", 30, "g"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Mélanger la farine, les œufs et le sucre, puis ajouter le lait et le beurre fondu.",
        "Cuire les crêpes dans une poêle huilée.",
        "Servir avec le jus et le zeste du citron."
      ] },
    { id: "d332", name: "Curry de pois chiches", tags: ["vegetarien", "rapide"], minutes: 35,
      ingredients: [
        ing("Pois chiches", 400, "g"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Tomates concassées", 400, "g"), ing("Lait de coco", 200, "ml"), ing("Curry", 10, "g"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Faire revenir l'oignon et l'ail dans l'huile, ajouter le curry.",
        "Ajouter les pois chiches égouttés et les tomates concassées, cuire 15 minutes.",
        "Ajouter le lait de coco et cuire encore 10 minutes."
      ] },
    { id: "d333", name: "Tacos au poulet", tags: ["rapide"], minutes: 35,
      ingredients: [
        ing("Filets de poulet", 400, "g"), ing("Tortillas", 8, "piece"), ing("Poivrons", 2, "piece"), ing("Oignons", 1, "piece"), ing("Fromage râpé", 100, "g"), ing("Crème fraîche", 100, "ml"), ing("Salade verte", 1, "piece")
      ],
      steps: [
        "Couper le poulet en lanières et le faire sauter avec l'oignon et les poivrons.",
        "Réchauffer les tortillas, garnir de poulet, de fromage râpé, de crème et de salade."
      ] },
    { id: "d334", name: "Ratatouille", tags: ["vegetarien", "avance"], minutes: 50,
      ingredients: [
        ing("Aubergines", 1, "piece"), ing("Courgettes", 2, "piece"), ing("Poivrons", 2, "piece"), ing("Tomates", 4, "piece"), ing("Oignons", 1, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 40, "ml"), ing("Herbes de Provence", 10, "g")
      ],
      steps: [
        "Couper tous les légumes en dés.",
        "Faire revenir l'oignon et l'ail, ajouter les légumes et les herbes de Provence.",
        "Cuire à feu doux 40 minutes en remuant de temps en temps."
      ] },
    { id: "d335", name: "Gratin de courgettes", tags: ["vegetarien"], minutes: 45,
      ingredients: [
        ing("Courgettes", 800, "g"), ing("Crème fraîche", 200, "ml"), ing("Fromage râpé", 100, "g"), ing("Œufs", 2, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Couper les courgettes en rondelles et les faire revenir dans l'huile.",
        "Mélanger la crème, les œufs, l'ail et le fromage râpé.",
        "Disposer les courgettes dans un plat, verser la préparation et cuire 30 minutes à 180 °C."
      ] },
    { id: "d336", name: "Burger maison", tags: ["rapide"], minutes: 30,
      ingredients: [
        ing("Steak haché", 4, "piece"), ing("Pains burger", 4, "piece"), ing("Emmental en tranches", 4, "tranche"), ing("Salade verte", 1, "piece"), ing("Tomates", 2, "piece"), ing("Oignons", 1, "piece"), ing("Moutarde", 20, "g")
      ],
      steps: [
        "Cuire les steaks hachés à la poêle selon la cuisson désirée.",
        "Toaster les pains burger, tartiner de moutarde.",
        "Assembler avec le steak, le fromage, la salade, la tomate et l'oignon."
      ] },
    { id: "d337", name: "Salade niçoise", tags: ["pas-cher"], minutes: 30,
      ingredients: [
        ing("Thon en conserve", 2, "boite"), ing("Œufs", 4, "piece"), ing("Tomates", 3, "piece"), ing("Concombre", 1, "piece"), ing("Olives noires dénoyautées", 100, "g"), ing("Pommes de terre", 300, "g"), ing("Huile d'olive", 40, "ml"), ing("Vinaigre balsamique", 20, "ml")
      ],
      steps: [
        "Cuire les pommes de terre et les œufs, puis les laisser refroidir.",
        "Couper les tomates, le concombre et les pommes de terre.",
                "Assembler avec le thon et les olives, assaisonner d'huile et de vinaigre."
      ] },
    { id: "d338", name: "Shot anti-inflammatoire", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Se garde 2 à 3 jours au frigo, dans un bocal fermé.",
      ingredients: [
        ing("Gingembre", 5, "piece"), ing("Citron", 5, "piece"), ing("Curcuma frais", 2, "piece"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Laver et couper le gingembre, les citrons et le curcuma en morceaux.",
        "Passer au presse-agrumes ou mixer puis filtrer au chinois.",
        "Ajouter le poivre noir, mélanger et servir en petits verres (1 à 2 cuillères par personne)."
      ] },
    { id: "d339", name: "Shot vert", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "À boire dans les 24 h : le jus vert s'oxyde vite.",
      ingredients: [
        ing("Gingembre", 4, "piece"), ing("Épinards frais", 150, "g"), ing("Citron vert", 8, "piece"), ing("Coriandre fraîche", 1, "bouquet")
      ],
      steps: [
        "Laver les épinards et la coriandre. Éplucher le gingembre et couper les citrons verts.",
        "Passer au presse-agrumes ou mixer puis filtrer au chinois.",
        "Mélanger et servir tout de suite, bien frais."
      ] },
    { id: "d340", name: "Shot betterave", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "La betterave peut être cuite à l'avance.",
      ingredients: [
        ing("Gingembre", 3, "piece"), ing("Betterave", 3, "piece"), ing("Citron", 5, "piece")
      ],
      steps: [
        "Laver et frotter les betteraves. Éplucher le gingembre et les citrons si besoin.",
        "Couper en morceaux et passer au presse-agrumes ou mixer puis filtrer.",
        "Mélanger et servir en petits verres."
      ] },
    { id: "d341", name: "Shot énergisant", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Le miel adoucit le piquant : en ajouter selon le goût.",
      ingredients: [
        ing("Citron", 5, "piece"), ing("Gingembre", 5, "piece"), ing("Cayenne", 1, "pincee"), ing("Miel", 150, "g")
      ],
      steps: [
        "Presser les citrons et le gingembre, ou mixer puis filtrer.",
        "Verser dans un bol, ajouter la cayenne et le miel.",
        "Mélanger et servir en petits verres."
      ] },
    { id: "d342", name: "Shot immunité", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Un shot ne remplace pas un repas ni un traitement. À boire bien frais.",
      ingredients: [
        ing("Gingembre", 3, "piece"), ing("Citron", 3, "piece"), ing("Oranges", 3, "piece")
      ],
      steps: [
        "Éplucher le gingembre, les citrons et les oranges.",
        "Passer au presse-agrumes, ou mixer puis filtrer en ajoutant un peu d'eau si besoin.",
        "Mélanger et servir aussitôt."
      ] },
    { id: "d343", name: "Mojito", tags: ["boisson", "rapide"], minutes: 10,
      tip: "Avec alcool. À préparer juste avant de servir, avec des glaçons.",
      ingredients: [
        ing("Rhum blanc", 250, "ml"), ing("Citron vert", 5, "piece"), ing("Menthe fraîche", 2, "bouquet"), ing("Sucre de canne", 60, "g"), ing("Eau gazeuse", 750, "ml")
      ],
      steps: [
        "Couper les citrons verts en quartiers et les répartir dans 5 grands verres.",
        "Ajouter le sucre de canne et les feuilles de menthe, puis écraser légèrement avec une cuillère.",
        "Verser le rhum blanc, mélanger et ajouter des glaçons.",
        "Compléter avec l'eau gazeuse, remuer doucement et servir."
      ] },
    { id: "d344", name: "Piña colada", tags: ["boisson", "rapide"], minutes: 10,
      tip: "Avec alcool. Bien mixer avec beaucoup de glaçons pour une texture mousseuse.",
      ingredients: [
        ing("Rhum blanc", 250, "ml"), ing("Lait de coco", 400, "ml"), ing("Jus d'ananas", 750, "ml")
      ],
      steps: [
        "Mettre le rhum, le lait de coco et le jus d'ananas dans le blender.",
        "Ajouter une grande poignée de glaçons et mixer jusqu'à obtenir un mélange mousseux.",
        "Verser dans 5 grands verres et servir tout de suite."
      ] },
    { id: "d345", name: "Margarita", tags: ["boisson", "rapide"], minutes: 10,
      tip: "Avec alcool. Pour un bord salé, tremper le bord du verre dans une assiette de sel.",
      ingredients: [
        ing("Tequila", 250, "ml"), ing("Triple sec", 150, "ml"), ing("Citron vert", 8, "piece")
      ],
      steps: [
        "Presser les citrons verts et réserver le jus.",
        "Mélanger la tequila, le triple sec et le jus de citron vert dans un pichet.",
        "Ajouter des glaçons, remuer et verser dans 5 verres."
      ] },
    { id: "d346", name: "Sangria", tags: ["boisson", "avance"], minutes: 15,
      tip: "Avec alcool. Se prépare à l'avance et se garde une nuit au frigo. Sans alcool : remplacer le vin par du jus de raisin.",
      ingredients: [
        ing("Vin rouge", 750, "ml"), ing("Oranges", 3, "piece"), ing("Citron", 2, "piece"), ing("Sucre", 50, "g"), ing("Eau gazeuse", 500, "ml")
      ],
      steps: [
        "Laver les agrumes, les couper en rondelles et les mettre dans un grand pichet.",
        "Ajouter le sucre et le vin rouge, mélanger et laisser au frigo au moins 1 heure.",
        "Juste avant de servir, ajouter l'eau gazeuse bien fraîche et des glaçons.",
        "Servir dans 5 verres avec des morceaux de fruits."
      ] },
    { id: "d347", name: "Spritz apéritif", tags: ["boisson", "rapide"], minutes: 5,
      tip: "Avec alcool. Respecter 3 parts de prosecco pour 2 parts d'Apérol et 1 part d'eau gazeuse.",
      ingredients: [
        ing("Apérol", 300, "ml"), ing("Prosecco", 450, "ml"), ing("Eau gazeuse", 150, "ml"), ing("Oranges", 2, "piece")
      ],
      steps: [
        "Remplir 5 grands verres à vin de glaçons.",
        "Verser l'Apérol, puis le prosecco et l'eau gazeuse.",
        "Mélanger doucement et ajouter une tranche d'orange dans chaque verre."
      ] },
    { id: "d348", name: "Mojito sans alcool", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Sans alcool, pour toute la famille. À préparer juste avant de servir.",
      ingredients: [
        ing("Citron vert", 5, "piece"), ing("Menthe fraîche", 2, "bouquet"), ing("Sucre de canne", 60, "g"), ing("Eau gazeuse", 1000, "ml")
      ],
      steps: [
        "Couper les citrons verts en quartiers et les répartir dans 5 grands verres.",
        "Ajouter le sucre de canne et les feuilles de menthe, puis écraser légèrement avec une cuillère.",
        "Ajouter des glaçons et compléter avec l'eau gazeuse.",
        "Remuer doucement et servir."
      ] },
    { id: "d349", name: "Piña colada sans alcool", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Sans alcool, pour toute la famille. La banane rend le mélange plus onctueux.",
      ingredients: [
        ing("Lait de coco", 400, "ml"), ing("Jus d'ananas", 800, "ml"), ing("Bananes", 2, "piece")
      ],
      steps: [
        "Éplucher les bananes et les couper en morceaux.",
        "Mettre le lait de coco, le jus d'ananas et les bananes dans le blender.",
        "Ajouter des glaçons et mixer jusqu'à obtenir un mélange mousseux.",
        "Verser dans 5 grands verres et servir tout de suite."
      ] },
    { id: "d350", name: "Punch aux fruits sans alcool", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Sans alcool, pour toute la famille. Très frais, parfait pour un anniversaire.",
      ingredients: [
        ing("Jus d'orange", 500, "ml"), ing("Jus d'ananas", 500, "ml"), ing("Sirop de grenadine", 100, "ml"), ing("Oranges", 2, "piece")
      ],
      steps: [
        "Couper les oranges en petites tranches.",
        "Mélanger le jus d'orange, le jus d'ananas et le sirop de grenadine dans un grand pichet.",
        "Ajouter les tranches d'orange et des glaçons, puis laisser au frigo 10 minutes.",
        "Servir bien frais dans 5 verres."
      ] },
    { id: "d351", name: "Citronnade à la menthe", tags: ["boisson", "vegetarien", "rapide"], minutes: 10,
      tip: "Sans alcool. Ajuster le sucre selon le goût des citrons.",
      ingredients: [
        ing("Citron", 6, "piece"), ing("Menthe fraîche", 1, "bouquet"), ing("Sucre", 120, "g"), ing("Eau gazeuse", 1000, "ml")
      ],
      steps: [
        "Presser les citrons et mélanger le jus avec le sucre dans un pichet.",
        "Ajouter les feuilles de menthe et l'eau gazeuse, puis remuer jusqu'à ce que le sucre soit dissous.",
        "Ajouter des glaçons et servir dans 5 verres."
      ] },
    { id: "d352", name: "Sunrise sans alcool", tags: ["boisson", "vegetarien", "rapide"], minutes: 5,
      tip: "Sans alcool, pour toute la famille. Verser la grenadine en dernier pour l'effet dégradé.",
      ingredients: [
        ing("Jus d'orange", 800, "ml"), ing("Sirop de grenadine", 100, "ml"), ing("Citron vert", 2, "piece")
      ],
      steps: [
        "Verser le jus d'orange et quelques glaçons dans 5 grands verres.",
        "Ajouter le jus d'un demi-citron vert et mélanger.",
        "Verser doucement le sirop de grenadine sur le bord du verre sans mélanger.",
        "Servir tout de suite, avec une rondelle de citron vert."
      ] },
    { id: "d353", name: "Soupe de champagne", tags: ["boisson", "rapide"], minutes: 10,
      tip: "Avec alcool. Tout doit être bien froid : garde le champagne et l'eau gazeuse au frigo jusqu'au dernier moment.",
      ingredients: [
        ing("Champagne", 750, "ml"), ing("Triple sec", 100, "ml"), ing("Citron", 2, "piece"), ing("Sucre de canne", 40, "g"), ing("Eau gazeuse", 250, "ml")
      ],
      steps: [
        "Presser les citrons et mélanger le jus avec le sucre de canne et le triple sec dans un pichet.",
        "Ajouter le champagne et l'eau gazeuse bien froids, puis mélanger doucement.",
        "Verser dans 5 flûtes et servir aussitôt."
      ] },
    { id: "d354", name: "Soupe de champagne aux fraises", tags: ["boisson", "rapide"], minutes: 15,
      tip: "Avec alcool. À préparer juste avant de servir pour garder les bulles. Sans alcool : remplacer le champagne par de l'eau gazeuse et du sirop de fraise.",
      ingredients: [
        ing("Champagne", 750, "ml"), ing("Fraises", 250, "g"), ing("Citron", 1, "piece"), ing("Sucre de canne", 40, "g"), ing("Eau gazeuse", 200, "ml")
      ],
      steps: [
        "Laver et équeuter les fraises, puis les mixer avec le sucre de canne et le jus du citron.",
        "Passer la purée au chinois pour retirer les grains si tu préfères une texture lisse.",
        "Verser la purée dans 5 flûtes, ajouter le champagne et l'eau gazeuse bien froids.",
        "Mélanger doucement et servir tout de suite."
      ] },
    { id: "d355", name: "Rhum arrangé citron vert", tags: ["boisson", "avance"], minutes: 15,
      tip: "Avec alcool. Se garde plusieurs mois au frigo dans un bocal fermé. Plus la macération dure, plus le goût est fort.",
      ingredients: [
        ing("Rhum blanc", 750, "ml"), ing("Citron vert", 6, "piece"), ing("Sucre de canne", 60, "g")
      ],
      steps: [
        "Laver les citrons verts, les couper en quartiers et les mettre dans un bocal en verre.",
        "Ajouter le sucre de canne et le rhum blanc, puis fermer le bocal.",
        "Laisser macérer au moins 2 semaines au frais et à l'abri de la lumière, en secouant le bocal de temps en temps.",
        "Filtrer avant de servir, en petites quantités dans 5 verres à rhum arrangé."
      ] },
    { id: "d356", name: "Rhum arrangé ananas-vanille", tags: ["boisson", "avance"], minutes: 20,
      tip: "Avec alcool. Se garde plusieurs mois au frigo dans un bocal fermé. Pour un rhum arrangé prêt tout de suite, laisser macérer 1 semaine minimum.",
      ingredients: [
        ing("Rhum blanc", 750, "ml"), ing("Ananas", 1, "piece"), ing("Gousse de vanille", 2, "piece"), ing("Sucre de canne", 60, "g")
      ],
      steps: [
        "Éplucher l'ananas et le couper en morceaux, puis fendre les gousses de vanille en deux.",
        "Mettre l'ananas, la vanille et le sucre de canne dans un grand bocal en verre.",
        "Verser le rhum blanc, fermer le bocal et laisser macérer 2 à 3 semaines au frais et à l'abri de la lumière.",
        "Filtrer avant de servir, en petites quantités dans 5 verres à rhum arrangé."
      ] },
    { id: "d357", name: "Barres protéinées avoine-cacahuète", tags: ["gouter", "vegetarien", "avance", "proteines"], minutes: 20,
      tip: "Sans cuisson, pour environ 10 barres. Marche avec une poudre de protéine type Herbalife ou whey. Se gardent 5 jours au frigo ou 3 mois au congélateur.",
      ingredients: [
        ing("Flocons d'avoine", 150, "g"), ing("Poudre de protéine", 90, "g"), ing("Beurre de cacahuète", 120, "g"), ing("Miel", 80, "g"), ing("Lait", 80, "ml"), ing("Pépites de chocolat", 50, "g")
      ],
      steps: [
        "Mélanger les flocons d'avoine et la poudre de protéine dans un saladier.",
        "Ajouter le beurre de cacahuète, le miel et le lait, puis malaxer jusqu'à obtenir une pâte homogène.",
        "Incorporer les pépites de chocolat, puis tasser la pâte dans un moule rectangulaire tapissé de papier cuisson.",
        "Mettre au frigo au moins 2 heures, puis découper en 10 barres."
      ] },
    { id: "d358", name: "Barres protéinées chocolat-amande", tags: ["gouter", "vegetarien", "avance", "proteines"], minutes: 25,
      tip: "Sans cuisson, pour environ 10 barres. Marche avec une poudre de protéine type Herbalife ou whey. Se gardent 5 jours au frigo ou 3 mois au congélateur.",
      ingredients: [
        ing("Poudre de protéine", 80, "g"), ing("Poudre d'amandes", 80, "g"), ing("Flocons d'avoine", 100, "g"), ing("Miel", 60, "g"), ing("Lait", 100, "ml"), ing("Chocolat pâtissier", 100, "g")
      ],
      steps: [
        "Mélanger la poudre de protéine, la poudre d'amandes et les flocons d'avoine.",
        "Ajouter le miel et le lait, puis malaxer pour former une pâte compacte.",
        "Tasser la pâte dans un moule rectangulaire tapissé de papier cuisson et mettre au frigo 1 heure.",
        "Faire fondre le chocolat pâtissier, napper les barres découpées, puis remettre au frigo 1 heure pour que le chocolat durcisse."
      ] },
    { id: "d359", name: "Barres protéinées banane-avoine", tags: ["gouter", "petit-dejeuner", "vegetarien", "proteines"], minutes: 35,
      tip: "Au four, pour environ 10 barres. Marche avec une poudre de protéine type Herbalife ou whey. Se gardent 5 jours au frigo ou 3 mois au congélateur.",
      ingredients: [
        ing("Bananes", 3, "piece"), ing("Flocons d'avoine", 200, "g"), ing("Poudre de protéine", 80, "g"), ing("Œufs", 2, "piece"), ing("Miel", 40, "g"), ing("Pépites de chocolat", 50, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et écraser les bananes à la fourchette.",
        "Mélanger la purée de bananes avec les œufs, le miel, les flocons d'avoine et la poudre de protéine.",
        "Ajouter les pépites de chocolat, étaler la pâte dans un moule rectangulaire tapissé de papier cuisson.",
        "Cuire 20 minutes, laisser refroidir, puis découper en 10 barres."
      ] },
    { id: "d360", name: "Barres protéinées façon brownie", tags: ["gouter", "vegetarien", "proteines"], minutes: 35,
      tip: "Au four, pour environ 10 barres. Marche avec une poudre de protéine type Herbalife ou whey. Se gardent 5 jours au frigo ou 3 mois au congélateur.",
      ingredients: [
        ing("Poudre de protéine", 80, "g"), ing("Poudre d'amandes", 60, "g"), ing("Œufs", 3, "piece"), ing("Bananes", 2, "piece"), ing("Sucre de canne", 40, "g"), ing("Chocolat pâtissier", 100, "g")
      ],
      steps: [
        "Préchauffer le four à 170 °C et écraser les bananes à la fourchette.",
        "Mélanger les bananes avec les œufs et le sucre de canne, puis ajouter la poudre de protéine et la poudre d'amandes.",
        "Incorporer le chocolat pâtissier coupé en morceaux, puis verser dans un moule rectangulaire tapissé de papier cuisson.",
        "Cuire 20 à 25 minutes, laisser refroidir, puis découper en 10 barres."
      ] },
    { id: "d361", name: "Porridge protéiné à la banane", tags: ["petit-dejeuner", "vegetarien", "rapide", "proteines"], minutes: 10,
      tip: "Marche avec une poudre de protéine type Herbalife ou whey. Ajouter la poudre hors du feu pour éviter les grumeaux.",
      ingredients: [
        ing("Flocons d'avoine", 300, "g"), ing("Lait", 800, "ml"), ing("Poudre de protéine", 100, "g"), ing("Bananes", 3, "piece"), ing("Miel", 40, "g"), ing("Amandes effilées", 40, "g")
      ],
      steps: [
        "Faire cuire les flocons d'avoine avec le lait 5 minutes à feu doux en remuant.",
        "Laisser tiédir hors du feu, puis ajouter la poudre de protéine et le miel et mélanger jusqu'à obtenir une texture lisse.",
        "Éplucher les bananes, les couper en rondelles et les ajouter dans les bols.",
        "Parsemer d'amandes effilées, puis ajouter un filet de miel si besoin."
      ] },
    { id: "d362", name: "Pancakes protéinés au fromage blanc", tags: ["petit-dejeuner", "vegetarien", "proteines"], minutes: 25,
      tip: "Sans poudre de protéine : remplacer par 60 g de flocons d'avoine mixés. Cuire les pancakes à feu moyen pour qu'ils restent moelleux.",
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Fromage blanc", 300, "g"), ing("Flocons d'avoine", 200, "g"), ing("Poudre de protéine", 60, "g"), ing("Levure chimique", 1, "sachet"), ing("Bananes", 2, "piece"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Mixer les flocons d'avoine en poudre fine.",
        "Fouetter les œufs avec le fromage blanc, puis ajouter la poudre d'avoine, la poudre de protéine, la levure et la banane écrasée.",
        "Chauffer une poêle légèrement huilée et verser une petite louche de pâte.",
        "Cuire 2 minutes de chaque côté, puis répéter jusqu'à la fin de la pâte et servir avec des rondelles de banane."
      ] },
    { id: "d363", name: "Bowl de yaourt grec aux fraises et amandes", tags: ["petit-dejeuner", "vegetarien", "rapide", "proteines"], minutes: 10,
      tip: "Prendre un yaourt grec nature, le plus épais possible. Remplacer les fraises par des fruits rouges surgelés si besoin.",
      ingredients: [
        ing("Yaourt grec", 600, "g"), ing("Fraises", 300, "g"), ing("Flocons d'avoine", 100, "g"), ing("Amandes effilées", 50, "g"), ing("Miel", 40, "g")
      ],
      steps: [
        "Répartir le yaourt grec dans 5 bols.",
        "Laver et équeuter les fraises, puis les couper en morceaux.",
        "Ajouter les flocons d'avoine, les fraises et les amandes effilées.",
        "Verser un filet de miel et servir tout de suite."
      ] },
    { id: "d364", name: "Overnight oats protéinés aux fraises", tags: ["petit-dejeuner", "vegetarien", "avance", "proteines"], minutes: 10,
      tip: "À préparer la veille, sans cuisson. Se garde 2 jours au frigo. Marche avec une poudre de protéine type Herbalife ou whey.",
      ingredients: [
        ing("Flocons d'avoine", 250, "g"), ing("Yaourt grec", 400, "g"), ing("Lait", 250, "ml"), ing("Poudre de protéine", 60, "g"), ing("Fraises", 250, "g"), ing("Graines de chia", 30, "g"), ing("Miel", 30, "g")
      ],
      steps: [
        "Mélanger les flocons d'avoine, le yaourt grec, le lait, la poudre de protéine, les graines de chia et le miel dans un saladier.",
        "Couvrir et mettre au frigo toute la nuit.",
        "Le lendemain, répartir dans 5 bols.",
        "Laver les fraises, les couper en morceaux et les ajouter sur le dessus."
      ] },
    { id: "d365", name: "Poulet grillé, quinoa et brocoli", tags: ["rapide", "proteines"], minutes: 30,
      tip: "Le quinoa se cuit 12 à 15 minutes dans deux fois son volume d'eau. Servir avec des quartiers de citron.",
      ingredients: [
        ing("Filets de poulet", 800, "g"), ing("Quinoa", 300, "g"), ing("Brocoli", 1, "piece"), ing("Huile d'olive", 30, "ml"), ing("Ail", 2, "gousse"), ing("Citron", 2, "piece")
      ],
      steps: [
        "Rincer le quinoa et le cuire 12 minutes dans 600 ml d'eau salée, puis égoutter.",
        "Couper le brocoli en fleurettes et le cuire à la vapeur 6 à 8 minutes.",
        "Couper les filets de poulet en gros morceaux, puis les faire dorer 10 minutes dans l'huile d'olive avec l'ail haché.",
        "Dresser dans les assiettes avec le quinoa et le brocoli, puis arroser de jus de citron."
      ] },
    { id: "d366", name: "Bowl de thon, œuf et pois chiches", tags: ["bowl", "rapide", "proteines"], minutes: 20,
      tip: "Égoutter le thon et les pois chiches. Pour aller plus vite, cuire les œufs durs à l'avance.",
      ingredients: [
        ing("Thon en conserve", 3, "boite"), ing("Œufs", 5, "piece"), ing("Pois chiches", 1, "boite"), ing("Quinoa", 250, "g"), ing("Concombre", 1, "piece"), ing("Tomates", 4, "piece"), ing("Avocat", 2, "piece"), ing("Huile d'olive", 30, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Cuire les œufs 9 minutes dans l'eau bouillante, puis les écaler et les couper en deux.",
        "Cuire le quinoa 12 minutes dans 500 ml d'eau salée et égoutter.",
        "Égoutter le thon et les pois chiches, puis couper le concombre, les tomates et les avocats en morceaux.",
        "Répartir le quinoa dans 5 bols, ajouter le reste des ingrédients et assaisonner avec l'huile d'olive et le jus de citron."
      ] },
    { id: "d367", name: "Saumon et lentilles corail au lait de coco", tags: ["rapide", "proteines"], minutes: 30,
      tip: "Les lentilles corail cuisent vite et fondent presque : surveiller la cuisson pour garder un peu de mordant.",
      ingredients: [
        ing("Pavés de saumon", 750, "g"), ing("Lentilles corail", 300, "g"), ing("Lait de coco", 400, "ml"), ing("Épinards frais", 200, "g"), ing("Oignons", 2, "piece"), ing("Ail", 2, "gousse"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Émincer les oignons et l'ail, puis les faire revenir 3 minutes dans l'huile d'olive.",
        "Ajouter les lentilles corail, le lait de coco et 500 ml d'eau, puis cuire 15 minutes à feu doux.",
        "Ajouter les épinards et mélanger jusqu'à ce qu'ils soient fondus.",
        "Poêler les pavés de saumon 3 minutes de chaque côté, puis servir avec les lentilles."
      ] },
    { id: "d368", name: "Œufs brouillés aux épinards et pois chiches", tags: ["vegetarien", "rapide", "pas-cher", "proteines"], minutes: 20,
      tip: "Retirer la poêle du feu avant la fin pour des œufs bien crémeux. Sans feta, remplacer par du fromage râpé.",
      ingredients: [
        ing("Œufs", 8, "piece"), ing("Épinards frais", 300, "g"), ing("Pois chiches", 1, "boite"), ing("Oignons", 1, "piece"), ing("Ail", 1, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Feta", 100, "g")
      ],
      steps: [
        "Émincer l'oignon et l'ail, puis les faire revenir 3 minutes dans l'huile d'olive.",
        "Ajouter les épinards et les pois chiches égouttés, puis cuire 5 minutes.",
        "Battre les œufs avec la feta émiettée et les verser dans la poêle.",
        "Mélanger doucement jusqu'à ce que les œufs soient juste pris, puis servir."
      ] },
    { id: "d369", name: "Mousse protéinée chocolat-fromage blanc", tags: ["dessert", "vegetarien", "rapide", "proteines"], minutes: 15,
      tip: "Sans cuisson. La texture est plus ferme avec un fromage blanc à 3 %. Se garde 2 jours au frigo.",
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Fromage blanc", 500, "g"), ing("Poudre de protéine", 50, "g"), ing("Miel", 40, "g")
      ],
      steps: [
        "Faire fondre le chocolat pâtissier doucement dans une casserole, puis le laisser tiédir.",
        "Fouetter le fromage blanc avec la poudre de protéine et le miel.",
        "Ajouter le chocolat fondu et mélanger jusqu'à obtenir une mousse lisse.",
        "Répartir dans 5 ramequins et réserver au frigo au moins 1 heure."
      ] },
    { id: "d370", name: "Tarte au fromage blanc et aux fraises", tags: ["dessert", "vegetarien", "proteines"], minutes: 50,
      tip: "Sortir la tarte du four quand le centre tremble encore un peu : elle finit de prendre en refroidissant. À faire aussi avec des pêches ou des abricots.",
      ingredients: [
        ing("Pâte brisée", 1, "rouleau"), ing("Fromage blanc", 600, "g"), ing("Œufs", 3, "piece"), ing("Sucre de canne", 80, "g"), ing("Poudre d'amandes", 40, "g"), ing("Fraises", 300, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et foncer un moule à tarte avec la pâte brisée.",
        "Fouetter le fromage blanc avec les œufs et le sucre de canne, puis ajouter la poudre d'amandes.",
        "Verser la préparation sur la pâte et cuire 35 minutes.",
        "Laisser refroidir et ajouter les fraises coupées en morceaux juste avant de servir."
      ] },
    { id: "d371", name: "Glace protéinée banane-cacao", tags: ["dessert", "vegetarien", "rapide", "avance", "proteines"], minutes: 10,
      tip: "À préparer à l'avance : les bananes doivent congeler au moins 4 heures. Marche avec une poudre de protéine type Herbalife ou whey.",
      ingredients: [
        ing("Bananes", 5, "piece"), ing("Yaourt grec", 300, "g"), ing("Poudre de protéine", 60, "g"), ing("Poudre de cacao non sucrée", 30, "g"), ing("Lait", 100, "ml"), ing("Miel", 30, "g")
      ],
      steps: [
        "Éplucher les bananes, les couper en rondelles et les mettre au congélateur dans une boîte au moins 4 heures.",
        "Mixer les bananes congelées avec le yaourt grec, la poudre de protéine, la poudre de cacao, le lait et le miel.",
        "Mixer jusqu'à obtenir une texture crémeuse, puis servir tout de suite."
      ] },
    { id: "d372", name: "Crumble pommes-avoine protéiné", tags: ["dessert", "vegetarien", "proteines"], minutes: 40,
      tip: "Sans poudre de protéine : remplacer par de la poudre d'amandes. Servir tiède, avec un peu de fromage blanc si tu veux.",
      ingredients: [
        ing("Pommes", 5, "piece"), ing("Flocons d'avoine", 150, "g"), ing("Poudre d'amandes", 100, "g"), ing("Poudre de protéine", 60, "g"), ing("Beurre", 80, "g"), ing("Miel", 60, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C, éplucher les pommes et les couper en morceaux.",
        "Répartir les pommes dans un plat et arroser de la moitié du miel.",
        "Mélanger les flocons d'avoine, la poudre d'amandes, la poudre de protéine, le beurre fondu et le reste du miel, puis émietter sur les pommes.",
        "Cuire 30 minutes, jusqu'à ce que le dessus soit doré."
      ] },
    { id: "d373", name: "Bœuf aux oignons bottes", tags: ["chinoise", "rapide"], minutes: 25,
      tip: "Recette d'origine pour 2 personnes, quantités multipliées pour 5. Oignons bottes = oignons verts. Sans vin de Shaoxing : remplacer par du vin blanc sec ou du bouillon. Servir avec du riz jaune ou du riz blanc.",
      ingredients: [
        ing("Bœuf à émincer", 625, "g"), ing("Sauce soja claire", 150, "ml"), ing("Sauce huître", 40, "ml"), ing("Sauce soja noire", 15, "ml"), ing("Vin de Shaoxing", 40, "ml"), ing("Fécule de pomme de terre", 25, "g"), ing("Huile de sésame", 15, "ml"), ing("Oignons verts", 5, "piece"), ing("Ail", 3, "gousse"), ing("Huile de tournesol", 105, "ml"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Émincer le bœuf en fines lamelles. Le mélanger avec 75 ml de sauce soja claire, le vin de Shaoxing et la fécule, puis ajouter 75 ml d'huile neutre. Réserver.",
        "Émincer les bulbes des oignons verts, couper le vert en tronçons de 3 cm et hacher l'ail.",
        "Préparer la sauce : mélanger les 75 ml restants de sauce soja claire, la sauce soja noire, la sauce huître, 75 ml d'eau et du poivre.",
        "À feu vif avec 30 ml d'huile, saisir la viande 1 à 2 minutes, puis la retirer.",
        "À feu moyen, faire revenir les bulbes et l'ail 20 secondes. Remettre la viande, ajouter la sauce et le vert des oignons, mélanger 30 secondes.",
        "Couper le feu, ajouter l'huile de sésame et servir avec du riz."
      ] },
    { id: "d374", name: "Bœuf tendre au poivre noir", tags: ["chinoise"], minutes: 45,
      tip: "Recette d'origine pour 2 personnes, quantités multipliées pour 5. Le bicarbonate attendrit la viande : bien rincer et sécher après les 20 minutes. La Maïzena convient à la place de la fécule. Pas de sel en plus, les sauces suffisent. Servir avec du riz chaud.",
      ingredients: [
        ing("Bœuf à émincer", 1000, "g"), ing("Poivrons", 2, "piece"), ing("Oignons", 3, "piece"), ing("Ail", 8, "gousse"), ing("Bicarbonate alimentaire", 5, "g"), ing("Sauce soja claire", 50, "ml"), ing("Sauce huître", 50, "ml"), ing("Sauce soja noire", 15, "ml"), ing("Fécule de pomme de terre", 25, "g"), ing("Poivre noir concassé", 10, "g"), ing("Sucre", 5, "g"), ing("Huile de tournesol", 60, "ml")
      ],
      steps: [
        "Couper le bœuf en tranches fines de 3 à 4 mm, perpendiculairement aux fibres.",
        "Mélanger le bicarbonate avec 100 ml d'eau, ajouter le bœuf et laisser 20 minutes au frais. Rincer, égoutter et bien sécher.",
        "Mélanger le bœuf avec 15 ml de sauce soja claire, 10 ml de sauce huître, 30 ml d'eau et 15 g de fécule, puis ajouter 30 ml d'huile. Laisser 10 à 15 minutes au frais.",
        "Couper les poivrons et l'oignon en morceaux, hacher l'ail. Préparer la sauce : 35 ml de sauce soja claire, la sauce soja noire, 40 ml de sauce huître, le poivre noir concassé, le sucre, 10 g de fécule et 150 ml d'eau.",
        "Saisir le bœuf 1 à 2 minutes à feu vif dans 30 ml d'huile, puis le réserver.",
        "Faire revenir l'ail, l'oignon et les poivrons 1 à 2 minutes. Verser la sauce mélangée, puis remettre le bœuf dès qu'elle épaissit et enrobe bien le tout.",
        "Servir aussitôt avec du riz chaud."
      ] },
    { id: "d375", name: "Chow fun au poulet", tags: ["chinoise"], minutes: 30,
      tip: "Recette d'origine pour 2 personnes, quantités multipliées pour 5. Nouilles de riz plates fraîches, précuites ou sèches : ne pas les surcuire, elles finissent au wok. Sans vinaigre de riz : remplacer par du vinaigre de cidre. L'huile neutre peut être de l'huile de tournesol.",
      ingredients: [
        ing("Filets de poulet", 625, "g"), ing("Nouilles de riz plates", 750, "g"), ing("Poivrons", 3, "piece"), ing("Oignons verts", 10, "piece"), ing("Pousses de soja", 375, "g"), ing("Ail", 5, "gousse"), ing("Gingembre", 1, "piece"), ing("Huile de tournesol", 75, "ml"), ing("Sauce soja claire", 50, "ml"), ing("Bicarbonate alimentaire", 3, "g"), ing("Huile de sésame", 15, "ml"), ing("Sauce huître", 40, "ml"), ing("Sauce soja noire", 15, "ml"), ing("Sucre", 12, "g"), ing("Vinaigre de riz", 40, "ml")
      ],
      steps: [
        "Émincer le poulet en fines lamelles. Le mélanger avec 12 ml de sauce soja claire, le bicarbonate et l'huile de sésame, puis laisser mariner 10 minutes.",
        "Mélanger à part la sauce : sauce huître, le reste de sauce soja claire, sauce soja noire, sucre, vinaigre de riz et 75 ml d'eau.",
        "Préparer les nouilles sans les surcuire : fraîches blanchies 1 à 2 minutes, ou sèches selon le paquet, puis les égoutter et les rincer à l'eau froide.",
        "À feu moyen, faire revenir l'ail puis le gingembre quelques secondes, ajouter le poulet et cuire 1 à 2 minutes.",
        "Ajouter les nouilles et la sauce, mélanger 1 minute, puis ajouter les poivrons 1 minute, et enfin les pousses de soja et les oignons verts 1 minute à feu moyen-vif.",
        "Servir aussitôt."
      ] },
    { id: "d376", name: "Tuiles salées", tags: ["gouter", "vegetarien"], minutes: 15,
      tip: "Recette de ChefRomain. 100 g de blancs d'œufs = environ 3 blancs. Sans moule silicone : étaler très finement à la cuillère sur une plaque avec du papier cuisson.",
      ingredients: [
        ing("Œufs", 3, "piece"), ing("Farine", 80, "g"), ing("Beurre", 50, "g")
      ],
      steps: [
        "Préchauffer le four à 170 °C. Mélanger les blancs d'œufs avec la farine, le beurre fondu et une pincée de sel jusqu'à obtenir une pâte lisse.",
        "Étaler la pâte très finement dans un moule silicone à empreintes, ou à la poche puis lisser à la spatule sur du papier cuisson.",
        "Enfourner environ 7 minutes, jusqu'à ce que les tuiles soient dorées et croustillantes.",
        "Laisser refroidir avant de démouler."
      ] },
    { id: "d377", name: "Chips de basilic au micro-ondes", tags: ["gouter", "vegetarien", "rapide"], minutes: 5,
      tip: "Recette de ChefRomain. Percer le film alimentaire de petits trous. Surveiller la cuisson, le basilic peut brunir vite selon la puissance du micro-ondes.",
      ingredients: [
        ing("Basilic frais", 1, "bouquet"), ing("Huile d'olive", 20, "ml")
      ],
      steps: [
        "Recouvrir une assiette de film alimentaire et badigeonner d'un peu d'huile.",
        "Disposer les feuilles de basilic sans les superposer, ajouter un peu d'huile et recouvrir d'un second film percé de petits trous.",
        "Cuire 2 minutes 30 au micro-ondes à 800 W, en vérifiant en cours de cuisson.",
        "Sortir les feuilles quand elles sont sèches et croustillantes."
      ] },
    { id: "d378", name: "Caramel croquant pour desserts", tags: ["dessert", "gouter", "vegetarien"], minutes: 15,
      tip: "Recette de ChefRomain, divisée par 3 pour la maison. Version du chef : 400 g de sucre, 4 c. à soupe d'eau et de miel, 3 c. à café de bicarbonate. À garder en boîte hermétique, jamais au frigo.",
      ingredients: [
        ing("Sucre", 135, "g"), ing("Miel", 20, "g"), ing("Bicarbonate alimentaire", 5, "g")
      ],
      steps: [
        "Faire un caramel avec le sucre, 20 ml d'eau et le miel.",
        "Hors du feu, ajouter le bicarbonate et mélanger vite : le caramel gonfle énormément.",
        "Verser aussitôt dans un plat chemisé et laisser refroidir.",
        "Casser en morceaux et conserver en boîte hermétique à température ambiante, pas au frigo."
      ] },
    { id: "d379", name: "Mayonnaise au soja", tags: ["sauce", "rapide", "vegetarien"], minutes: 5,
      tip: "Recette de ChefRomain, divisée par 2 pour la maison. Version du chef : 500 ml d'huile, 2 œufs, 50 g de moutarde, 30 ml de sauce soja. À garder au frais et à manger rapidement.",
      ingredients: [
        ing("Huile de tournesol", 250, "ml"), ing("Œufs", 1, "piece"), ing("Moutarde", 25, "g"), ing("Sauce soja", 15, "ml")
      ],
      steps: [
        "Mettre l'huile, l'œuf, la moutarde et la sauce soja dans un récipient haut et étroit.",
        "Plonger le mixer au fond quelques secondes pour lancer l'émulsion.",
        "Remonter le mixer doucement jusqu'à obtenir une mayonnaise crémeuse."
      ] },
    { id: "d380", name: "Roses des sables", tags: ["dessert", "gouter", "vegetarien"], minutes: 20,
      tip: "Recette de ChefRomain. Choisir les céréales : pétales de maïs, riz soufflé ou flocons d'avoine. Compter 1 à 2 heures au frigo avant de manger.",
      ingredients: [
        ing("Chocolat pâtissier", 200, "g"), ing("Beurre", 200, "g"), ing("Sucre glace", 100, "g"), ing("Céréales", 200, "g")
      ],
      steps: [
        "Faire fondre le chocolat et le beurre au bain-marie.",
        "Ajouter le sucre glace, mélanger, puis incorporer délicatement les céréales.",
        "Former des petits tas sur du papier cuisson.",
        "Mettre au frigo 1 à 2 heures."
      ] },
    { id: "d381", name: "Tiramisu ChefRomain", tags: ["dessert", "avance", "vegetarien"], minutes: 25,
      tip: "Recette de ChefRomain. Utiliser 3 jaunes d'œufs. Quantités de café, de biscuits et de cacao à ajuster selon le plat. Compter 6 heures au frigo minimum, encore meilleur le lendemain.",
      ingredients: [
        ing("Mascarpone", 250, "g"), ing("Œufs", 3, "piece"), ing("Sucre", 60, "g"), ing("Crème liquide 35 %", 125, "ml"), ing("Café", 300, "ml"), ing("Boudoirs", 250, "g"), ing("Poudre de cacao non sucrée", 20, "g")
      ],
      steps: [
        "Blanchir les jaunes d'œufs avec le sucre.",
        "Lisser le mascarpone et l'incorporer aux jaunes sans trop fouetter, pour garder une crème lisse.",
        "Monter la crème en chantilly et l'incorporer délicatement.",
        "Tremper rapidement les biscuits dans le café et monter deux couches de biscuits et de crème.",
        "Saupoudrer de cacao et réserver 6 heures minimum au frigo."
      ] },
    { id: "d382", name: "Soupe de riz au poulet rôti", tags: ["chinoise"], minutes: 50,
      tip: "Recette du Riz jaune, pour 4 bols, quantités multipliées pour 5. Riz parfumé cuit : 625 g, soit environ 250 g de riz cru. La carcasse et la peau du poulet rôti parfument le bouillon. Piment en poudre si tu veux.",
      ingredients: [
        ing("Riz", 625, "g"), ing("Poulet rôti", 1, "piece"), ing("Ail", 2, "gousse"), ing("Échalote", 1, "piece"), ing("Huile de tournesol", 75, "ml"), ing("Sauce poisson", 55, "ml"), ing("Sauce soja", 20, "ml"), ing("Huile de sésame", 25, "ml"), ing("Coriandre fraîche", 1, "bouquet"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Faire cuire le riz parfumé et le laisser refroidir. Mettre la carcasse et la peau du poulet rôti dans une casserole avec le riz cuit et environ 1,5 L d'eau.",
        "Couvrir et laisser mijoter doucement jusqu'à obtenir une soupe épaisse type congee, en remuant de temps en temps.",
        "Pendant ce temps, effilocher la chair du poulet et ciseler la coriandre.",
        "Émincer l'ail et l'échalote, puis les faire frire dans l'huile jusqu'à ce qu'ils soient dorés et croustillants.",
        "Retirer les os de la soupe, remettre le poulet effiloché et assaisonner avec la sauce poisson, la sauce soja et le poivre.",
        "Servir avec l'ail et l'échalote frits, la coriandre, un filet d'huile de sésame par bol et du piment si tu veux."
      ] },
    { id: "d383", name: "Riz cantonais", tags: ["chinoise", "rapide"], minutes: 25,
      tip: "Recette du Riz jaune, pour 4 portions, quantités multipliées pour 5. Riz parfumé cuit : 625 g, soit environ 250 g de riz cru. Le riz doit être bien froid pour ne pas coller. Ajouter sel et poivre à ta convenance.",
      ingredients: [
        ing("Riz", 625, "g"), ing("Jambon", 6, "tranche"), ing("Œufs", 4, "piece"), ing("Carottes", 2, "piece"), ing("Petits pois surgelés", 60, "g"), ing("Huile de tournesol", 50, "ml"), ing("Sauce soja claire", 20, "ml"), ing("Huile de sésame", 10, "ml")
      ],
      steps: [
        "Couper la carotte en petits dés et les blanchir 3 minutes à l'eau bouillante, puis égoutter. Couper le jambon en dés.",
        "Battre les œufs. Dans un wok à feu moyen avec l'huile, les brouiller légèrement.",
        "Ajouter le riz cuit en l'égrenant et mélanger.",
        "Incorporer les petits pois, la carotte et le jambon, saler, poivrer et faire sauter le tout.",
        "Terminer avec un trait de sauce soja claire et d'huile de sésame, puis servir bien chaud."
      ] },
    { id: "d384", name: "Chou chinois farci", tags: ["chinoise"], minutes: 45,
      tip: "Recette du Riz jaune, pour 10 farcis, quantités passées pour 5 (environ 12 farcis). 1 chou chinois fournit une douzaine de belles feuilles. Sans panier vapeur : dans une passoire posée sur une casserole d'eau bouillante, couverte.",
      ingredients: [
        ing("Chou chinois", 1, "piece"), ing("Viande hachée de porc", 310, "g"), ing("Champignons noirs déshydratés", 5, "g"), ing("Carottes", 1, "piece"), ing("Gingembre", 1, "piece"), ing("Oignons verts", 2, "piece"), ing("Sauce soja", 75, "ml"), ing("Sauce huître", 20, "ml"), ing("Huile de sésame", 30, "ml"), ing("Sucre", 6, "g"), ing("Fécule de pomme de terre", 6, "g"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Détacher les feuilles de chou, les blanchir 1 à 2 minutes à l'eau bouillante, puis les refroidir et les éponger.",
        "Réhydrater les champignons noirs et les émincer. Émincer la carotte en brunoise, le gingembre et un oignon vert.",
        "Mélanger la viande hachée avec les champignons, la carotte, le gingembre, l'oignon vert et la farce : 55 ml de sauce soja, la sauce huître, 20 ml d'huile de sésame et le poivre.",
        "Déposer une cuillerée de farce sur chaque feuille, replier les côtés et rouler serré.",
        "Cuire à la vapeur environ 12 à 15 minutes, jusqu'à cuisson complète.",
        "Préparer la sauce : mélanger le reste de sauce soja (20 ml), le sucre, la fécule délayée dans 60 ml d'eau et le reste d'huile de sésame (10 ml), puis faire épaissir à feu doux.",
        "Napper les farcis de sauce et servir avec le second oignon vert émincé."
      ] },
    { id: "d385", name: "Soupe aux tomates et œuf battu", tags: ["chinoise", "rapide", "pas-cher"], minutes: 20,
      tip: "Recette du Riz jaune, pour 4 petits bols, quantités multipliées pour 5. Ciboule chinoise = oignon vert. Prévoir 95 cl d'eau (75 cl pour 4 bols) et du sel à ta convenance.",
      ingredients: [
        ing("Tomates", 3, "piece"), ing("Œufs", 2, "piece"), ing("Fécule de pomme de terre", 25, "g"), ing("Sauce soja claire", 55, "ml"), ing("Huile de sésame", 20, "ml"), ing("Oignons verts", 3, "piece"), ing("Huile de tournesol", 15, "ml"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Couper les tomates en dés. Faire chauffer un peu d'huile dans une casserole et les faire revenir quelques minutes.",
        "Ajouter l'eau, le sel, le poivre et la sauce soja, puis porter à ébullition.",
        "Délayer la fécule dans un peu d'eau et la verser en remuant pour lier légèrement la soupe.",
        "Verser l'œuf battu en filet dans la soupe frémissante pour former des rubans.",
        "Ajouter la ciboule émincée et l'huile de sésame, puis servir aussitôt."
      ] },
    { id: "d386", name: "Nouilles sautées au bœuf", tags: ["chinoise", "rapide"], minutes: 25,
      tip: "Recette du Riz jaune, pour 2 personnes, quantités multipliées pour 5. Bœuf : pièce à fondue ou rumsteck. 190 ml de sauce soja claire, c'est environ 12 cuillères à soupe et demie : il y en a pour la sauce et pour la finition.",
      ingredients: [
        ing("Nouilles chinoises", 450, "g"), ing("Bœuf à émincer", 625, "g"), ing("Ail", 3, "gousse"), ing("Oignons", 2, "piece"), ing("Oignons verts", 3, "piece"), ing("Sauce soja claire", 190, "ml"), ing("Sauce soja noire", 40, "ml"), ing("Huile de sésame", 40, "ml"), ing("Fécule de pomme de terre", 6, "g"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Cuire les nouilles chinoises selon le paquet, les égoutter et les rincer à l'eau froide.",
        "Émincer le bœuf, hacher l'ail et couper l'oignon et la cébette en fines lamelles.",
        "Mélanger dans un bol la sauce soja claire (en gardant un trait pour la fin), la sauce soja noire, l'huile de sésame (en gardant un filet pour la fin), la fécule, 190 ml d'eau et le poivre.",
        "À feu vif, faire sauter l'ail, l'oignon et le bœuf quelques minutes.",
        "Ajouter les nouilles et la sauce, mélanger jusqu'à ce que tout soit bien enrobé et brillant.",
        "Terminer avec la cébette émincée, le trait de sauce soja claire et le filet d'huile de sésame."
      ] },
    { id: "d387", name: "Sauce crémeuse ail-parmesan", tags: ["sauce", "rapide", "vegetarien"], minutes: 15,
      tip: "Recette Ask Chef Dennis, pour 4 personnes, quantités multipliées pour 5. À servir chaude avec du poulet grillé, rôti ou des pâtes. Saler à la fin, à ta convenance.",
      ingredients: [
        ing("Beurre", 20, "g"), ing("Ail", 5, "gousse"), ing("Crème liquide 35 %", 450, "ml"), ing("Parmesan râpé", 45, "g"), ing("Ail en poudre", 5, "g"), ing("Poivre noir", 1, "pincee"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Faire fondre le beurre dans une casserole à feu moyen. Ajouter l'ail haché et faire revenir 1 à 2 minutes jusqu'à ce que ça sente bon, sans le faire brunir.",
        "Verser la crème, amener à petite ébullition puis baisser le feu.",
        "Ajouter le parmesan, l'ail en poudre et le poivre. Mélanger jusqu'à ce que le fromage soit fondu, puis laisser frémir 2 à 3 minutes pour épaissir.",
        "Hors du feu, ajouter le persil ciselé, saler à ta convenance et servir chaud."
      ] },
    { id: "d388", name: "Sauce miel-ail", tags: ["sauce", "rapide", "pas-cher", "vegetarien"], minutes: 10,
      tip: "Recette du site The Kitchn, pour 4 personnes, quantités multipliées pour 5. La fécule n'est pas obligatoire : elle sert à épaissir la sauce. Se marie bien avec le poulet grillé, les ailes de poulet ou le riz.",
      ingredients: [
        ing("Miel", 105, "g"), ing("Sauce soja", 40, "ml"), ing("Vinaigre de cidre", 15, "ml"), ing("Ail", 5, "gousse"), ing("Huile de tournesol", 15, "ml"), ing("Fécule de pomme de terre", 10, "g")
      ],
      steps: [
        "Mélanger le miel, la sauce soja et le vinaigre de cidre dans un bol.",
        "Faire chauffer l'huile dans une petite casserole à feu moyen, ajouter l'ail haché et faire revenir 30 secondes.",
        "Verser le mélange miel-soja et laisser frémir 1 à 2 minutes en remuant.",
        "Mélanger la fécule avec 2 cuillères à soupe d'eau, l'ajouter pour épaissir et cuire encore 1 minute. Servir chaud avec le poulet."
      ] },
    { id: "d389", name: "Sauce barbecue pour poulet", tags: ["sauce", "rapide", "pas-cher", "vegetarien"], minutes: 15,
      tip: "Recette du site The Spruce Eats, pour 4 à 5 personnes, quantités passées pour 5. Se garde plusieurs jours au frigo. Badigeonner le poulet en fin de cuisson et laisser caraméliser.",
      ingredients: [
        ing("Ketchup", 300, "ml"), ing("Vinaigre de cidre", 75, "ml"), ing("Cassonade", 70, "g"), ing("Paprika", 20, "g"), ing("Huile d'olive", 20, "ml"), ing("Chili en poudre", 10, "g"), ing("Ail en poudre", 8, "g"), ing("Cayenne", 1, "pincee")
      ],
      steps: [
        "Mettre tous les ingrédients dans une casserole à feu moyen-doux.",
        "Laisser mijoter 5 à 8 minutes en remuant de temps en temps, jusqu'à ce que la sauce soit lisse et un peu épaisse.",
        "Saler et poivrer si besoin, puis laisser tiédir.",
        "Badigeonner le poulet grillé ou rôti en fin de cuisson, ou servir la sauce à part."
      ] },
    { id: "d390", name: "Sauce buffalo épicée", tags: ["sauce", "rapide", "pas-cher", "vegetarien"], minutes: 10,
      tip: "Recette du site BellyBelly, pour 4 personnes, quantités multipliées pour 5. Sauce piquante type Frank's RedHot. Plus piquante si tu ajoutes une pincée de cayenne. Va très bien avec le poulet grillé, les ailes ou les tenders.",
      ingredients: [
        ing("Sauce piquante", 160, "ml"), ing("Beurre", 70, "g"), ing("Vinaigre de cidre", 20, "ml"), ing("Ail en poudre", 2, "g")
      ],
      steps: [
        "Faire fondre le beurre à feu doux dans une casserole.",
        "Ajouter la sauce piquante, le vinaigre de cidre, l'ail en poudre, du sel et du poivre.",
        "Laisser frémir 5 minutes en remuant de temps en temps, jusqu'à ce que la sauce soit lisse.",
        "Retirer du feu et servir avec du poulet grillé, rôti ou frit."
      ] },
    { id: "d391", name: "Sauce citron-herbes", tags: ["sauce", "rapide", "vegetarien"], minutes: 10,
      tip: "Recette du site Culinary Hill, pour 4 personnes, quantités multipliées pour 5. 1 citron suffit pour le jus (environ 2 cuillères à café dans la recette). Le beurre noisette donne son goût à la sauce : le surveiller à la fin. À servir tout de suite, avec du poulet, du poisson ou des légumes.",
      ingredients: [
        ing("Beurre", 70, "g"), ing("Ail", 3, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Thym frais", 1, "bouquet"), ing("Citron", 1, "piece"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Faire fondre le beurre dans une petite casserole à feu moyen, jusqu'à ce qu'il soit doré et sente la noisette, environ 4 à 5 minutes, en remuant souvent.",
        "Retirer la casserole du feu, ajouter l'ail haché et mélanger 30 secondes.",
        "Ajouter le persil ciselé, le thym effeuillé et le jus de citron.",
        "Saler, poivrer et servir aussitôt avec du poulet, du poisson ou des légumes."
      ] },
    { id: "d392", name: "Sauce chipotle crémeuse", tags: ["sauce", "rapide", "vegetarien"], minutes: 10,
      tip: "Recette du site Love and Lemons, pour 4 personnes, quantités multipliées pour 5. Piments chipotle entiers en boîte, avec leur sauce adobo. Se garde 3 à 4 jours au frigo. Bonne avec le poulet, les tacos, les burgers ou les légumes grillés.",
      ingredients: [
        ing("Yaourt grec", 150, "g"), ing("Mayonnaise", 75, "g"), ing("Piments chipotle en sauce adobo", 2, "piece"), ing("Ail", 2, "gousse"), ing("Citron vert", 1, "piece"), ing("Huile d'olive", 5, "ml"), ing("Miel", 10, "g"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Mettre le yaourt grec, la mayonnaise, les piments chipotle, l'ail, le jus de citron vert, l'huile d'olive, le miel, du sel et du poivre dans un blender.",
        "Mixer jusqu'à obtenir une sauce lisse.",
        "Goûter et ajuster avec du sel, du poivre ou du jus de citron vert.",
        "Servir frais avec du poulet, des tacos ou des légumes."
      ] },
    { id: "d393", name: "Potage de champignons", tags: ["anime", "animalcrossing", "soupe", "vegetarien"], minutes: 35,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (champignons au choix : pleurotes, shimeji, Paris). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DBEY7T2AaGa/",
      ingredients: [
        ing("Beurre", 20, "g"), ing("Oignons", 0.5, "piece"), ing("Champignons de Paris", 150, "g"), ing("Farine", 5, "g"), ing("Laurier", 1, "piece"), ing("Bouillon cube", 0.5, "piece"), ing("Lait", 200, "ml"), ing("Crème fraîche", 15, "ml"), ing("Poivre noir", 1, "pincee"), ing("Ciboulette", 1, "bouquet")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d394", name: "Bûche aux fraises", tags: ["anime", "animalcrossing", "dessert", "noel"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (fruits à ajuster). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DSxkWqFDP6y/",
      ingredients: [
        ing("Œufs", 4, "piece"), ing("Sucre", 80, "g"), ing("Vinaigre blanc", 5, "ml"), ing("Huile de tournesol", 32, "ml"), ing("Farine", 75, "g"), ing("Gousse de vanille", 1, "piece"), ing("Chocolat blanc", 100, "g"), ing("Coulis de fraises", 50, "ml"), ing("Crème liquide 35 %", 375, "ml"), ing("Sucre glace", 30, "g"), ing("Colorant alimentaire", 1, "pot"), ing("Fraises", 250, "g"), ing("Myrtilles", 100, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d395", name: "Tarte aux fruits (Whole Cake Island)", tags: ["anime", "zelda", "dessert", "gouter"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (fruits à ajuster). Source : https://www.instagram.com/reel/DNa_1B2sbJv/",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Œufs", 2, "piece"), ing("Lait", 250, "ml"), ing("Gousse de vanille", 1, "piece"), ing("Farine", 25, "g"), ing("Sucre", 30, "g"), ing("Beurre", 10, "g"), ing("Crème liquide 35 %", 100, "ml"), ing("Sucre glace", 8, "g"), ing("Fraises", 150, "g"), ing("Oranges", 1, "piece"), ing("Ananas", 1, "piece"), ing("Raisins", 150, "g"), ing("Myrtilles", 100, "g"), ing("Menthe fraîche", 1, "bouquet")
      ],
      steps: [
        "Cuire les fonds de pâte feuilletée épaisse (ou deux pâtes collées) sur l'arrière d'un moule à briochettes pour obtenir la forme de la tarte du jeu, avec papier cuisson et une plaque perforée au-dessus pour empêcher la pâte de gonfler.",
        "À la sortie du four, aplatir légèrement les bords encore malléables avec un torchon propre avant démoulage.",
        "Laisser tout refroidir avant l'assemblage : garnir de crème pâtissière, crème fouettée et fruits. Les fruits peuvent être nappés d'un sirop ou de confiture d'abricot."
      ] },
    { id: "d396", name: "Soupe à la citrouille (kabocha)", tags: ["anime", "animalcrossing", "soupe", "vegetarien"], minutes: 80,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Courge rôtie 1 h à 190 °C (temps selon la variété). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DCPZpfLA6a5/",
      ingredients: [
        ing("Oignons", 0.5, "piece"), ing("Beurre", 20, "g"), ing("Courge kabocha", 250, "g"), ing("Carottes", 1, "piece"), ing("Brocoli", 1, "piece"), ing("Bouillon cube", 0.5, "piece"), ing("Lait", 100, "ml"), ing("Crème liquide 35 %", 100, "ml"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d397", name: "Kabu ankake (navet farci au poulet)", tags: ["anime", "animalcrossing", "pas-cher"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées, pour 1 gros navet. Source : https://www.instagram.com/reel/DDSUAR9AOkM/",
      ingredients: [
        ing("Navets", 1, "piece"), ing("Filets de poulet", 150, "g"), ing("Sauce soja", 30, "ml"), ing("Mirin sans alcool", 30, "ml"), ing("Sucre", 5, "g"), ing("Dashi instantané", 2, "g"), ing("Gingembre", 1, "piece"), ing("Fécule de pomme de terre", 10, "g"), ing("Oignons verts", 1, "piece")
      ],
      steps: [
        "Évider le navet, hacher le poulet, le saler légèrement et en farcir le navet.",
        "Mettre le navet farci dans une casserole avec l'eau, la sauce soja, le mirin, le sucre, le dashi et le gingembre, puis faire mijoter 30 minutes à feu doux. Le temps dépend de la taille du navet.",
        "Délayer la fécule avec 2 cuillères à soupe d'eau et l'ajouter pour lier la sauce. Si elle est trop liquide, la laisser réduire ; trop épaisse, la diluer avec un peu d'eau.",
        "Parsemer d'oignon vert émincé et servir."
      ] },
    { id: "d398", name: "Pain soleil", tags: ["anime", "animalcrossing", "avance"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (poêle en fonte 18-20 cm, four 180 °C, 12 à 18 min). Étapes détaillées dans la vidéo. Source : https://www.instagram.com/reel/DXPOV3ZOZod/",
      ingredients: [
        ing("Farine", 400, "g"), ing("Levure boulangère", 4, "g"), ing("Sucre", 30, "g"), ing("Lait", 235, "ml"), ing("Œufs", 2, "piece"), ing("Beurre", 45, "g")
      ],
      steps: [
        "Disposer les petits pains en soleil dans une poêle en fonte de 18 à 20 cm de diamètre, dorés au jaune d'œuf délayé dans un peu de lait, et cuire 12 à 18 minutes dans un four préchauffé à 180 °C.",
        "Étapes détaillées (pétrissage et pousse) : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d399", name: "Penne gorgonzola au thon, « au seigneur des mers »", tags: ["anime", "onepiece", "rapide", "proteines"], minutes: 25,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Garder une louche d'eau de cuisson des pâtes pour diluer la sauce. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/C8kKWq4NQG0/",
      ingredients: [
        ing("Pâtes", 250, "g"), ing("Thon frais", 250, "g"), ing("Sauce soja", 45, "ml"), ing("Miel", 15, "g"), ing("Huile d'olive", 45, "ml"), ing("Ail", 2, "gousse"), ing("Concentré de tomate", 15, "g"), ing("Crème liquide 35 %", 200, "ml"), ing("Gorgonzola", 80, "g"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d400", name: "Boulettes de riz violettes du domaine des papillons", tags: ["anime", "demonslayer", "vegetarien", "pas-cher"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Boulettes à rouler dans du furikake si tu veux. Source : https://www.instagram.com/reel/DYU6IhzuzBA/",
      ingredients: [
        ing("Riz à sushi", 150, "g"), ing("Patates douces", 150, "g"), ing("Algue kombu", 5, "g"), ing("Champignons shiitake séchés", 5, "g"), ing("Gingembre", 1, "piece"), ing("Huile de sésame", 15, "ml"), ing("Umeboshi", 3, "piece")
      ],
      steps: [
        "Cuire le riz avec 250 ml d'eau et les cubes de patate douce, idéalement au cuiseur à riz (suivre les quantités d'eau marquées sur la cuve). À la cocotte, prévoir un peu plus d'eau et environ 15 minutes pour que la patate douce soit bien cuite.",
        "La patate douce peut aussi être cuite à part puis ajoutée au riz cuit (riz cuit alors avec un ratio riz:eau de 1:1 à 1,2).",
        "Former les boulettes ; elles peuvent être roulées dans du furikake pour plus de goût."
      ] },
    { id: "d401", name: "Bûche de Noël (Whole Cake Island)", tags: ["anime", "animalcrossing", "dessert", "noel", "avance"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (moule 25 x 30 cm). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DhQbp3NBlhA/",
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Sucre", 100, "g"), ing("Vinaigre blanc", 5, "ml"), ing("Huile de tournesol", 35, "ml"), ing("Farine", 95, "g"), ing("Gousse de vanille", 2, "piece"), ing("Crème liquide 35 %", 510, "ml"), ing("Mascarpone", 150, "g"), ing("Sucre glace", 40, "g"), ing("Chocolat blanc", 150, "g"), ing("Fraises", 250, "g"), ing("Miel", 20, "g"), ing("Praliné", 50, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d402", name: "Shiruko d'Otama", tags: ["anime", "onepiece", "dessert", "vegetarien"], minutes: 75,
      tip: "Recette Whole Cake Island, pour 4 personnes, quantités passées pour 5. Raccourci : diluer de la pâte de haricots rouges toute prête avec un peu d'eau sur le feu. Source : https://www.instagram.com/reel/DBrR_6NgVNQ/",
      ingredients: [
        ing("Haricots rouges azuki", 250, "g"), ing("Sucre", 200, "g"), ing("Farine de riz gluant", 125, "g")
      ],
      steps: [
        "Cuire les haricots : à la cocotte-minute environ 20 minutes, ou à la casserole 1 heure à 1 heure 30. Optionnel : les faire bouillir 5 minutes, les égoutter et les remettre dans 1 litre d'eau propre pour retirer les impuretés. Ajouter de l'eau en cours de cuisson si le liquide baisse trop.",
        "Préparer les shiratama dango avec la farine de riz gluant et 90 à 95 ml d'eau ajoutée au fur et à mesure (détails dans la vidéo).",
        "Sucrer et saler le shiruko.",
        "Servir avec les shiratama dango, ou avec des kirimochi grillés et salés."
      ] },
    { id: "d403", name: "Casse-croûte de Nanami", tags: ["anime", "jujutsu", "rapide", "proteines"], minutes: 20,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (pain maison : pour 2 petites baguettes ; recette complète en commentaire et vidéo). Source : https://www.instagram.com/reel/DA3nxDMgqEA/",
      ingredients: [
        ing("Baguettes", 1, "piece"), ing("Beurre", 20, "g"), ing("Jambon", 4, "tranche"), ing("Salade verte", 1, "piece"), ing("Brie", 80, "g"), ing("Farine", 200, "g"), ing("Sucre", 15, "g"), ing("Levure boulangère", 3, "g"), ing("Huile de tournesol", 15, "ml"), ing("Œufs", 1, "piece"), ing("Graines de sésame", 10, "g")
      ],
      steps: [
        "Beurrer le pain, puis le garnir de jambon, de salade et de tranches de brie.",
        "Pain maison : activer la levure sèche active 10 minutes dans l'eau tiède si besoin ; sans dorure, vaporiser d'eau et ajouter des graines de sésame ; pour un pain croustillant, placer un plat d'eau bouillante à l'étage inférieur du four pendant la cuisson.",
        "Recette complète du pain en commentaire de la publication et en vidéo Whole Cake Island."
      ] },
    { id: "d404", name: "Riz aux patates douces de Rengoku", tags: ["anime", "demonslayer", "vegetarien", "pas-cher"], minutes: 60,
      tip: "Recette Whole Cake Island, pour 2 personnes, quantités passées pour 5. Patate douce rose à chair blanche. Source : https://www.instagram.com/reel/DBMRtShgAvs/",
      ingredients: [
        ing("Riz à sushi", 500, "g"), ing("Mirin sans alcool", 40, "ml"), ing("Patates douces", 500, "g"), ing("Graines de sésame", 10, "g")
      ],
      steps: [
        "Laver le riz 3 à 4 fois jusqu'à ce que l'eau soit claire, puis l'égoutter. Laver la patate douce, la couper en cubes de 1 à 1,5 cm et les laisser tremper au moins 10 minutes dans l'eau.",
        "Mettre le riz égoutté en cocotte avec l'eau (1 à 1,2 fois le volume de riz), le mirin et le sel, mélanger, poser les patates douces dessus et laisser reposer 30 minutes.",
        "Chauffer à feu moyen-fort jusqu'à ébullition, couvrir et cuire à feu très doux 13 minutes sans découvrir. Éteindre et laisser reposer 10 minutes avant d'aérer le riz.",
        "Servir avec des graines de sésame noires grillées et une pincée de sel supplémentaire. Cuisson au cuiseur à riz possible en suivant ses instructions pour l'eau."
      ] },
    { id: "d405", name: "Parfait japonais aux fruits", tags: ["anime", "sugarsugarrune", "dessert", "vegetarien"], minutes: 20,
      tip: "Recette Whole Cake Island, pour 2 personnes, quantités passées pour 5. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/C_I9bLuAr2B/",
      ingredients: [
        ing("Fruits rouges", 150, "g"), ing("Fraises", 250, "g"), ing("Sucre", 38, "g"), ing("Citron", 2, "piece"), ing("Crème liquide 35 %", 500, "ml"), ing("Arôme de vanille", 5, "ml"), ing("Glace à la vanille", 1, "pot"), ing("Demi-pêches au sirop", 10, "piece"), ing("Cerises", 50, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d406", name: "Bunny mooncakes du boss des lapins", tags: ["anime", "dragonball", "dessert", "gouter"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées, pour 9 lapins. Farce aromatisable au cacao ou au matcha (1 c. à soupe). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DABXWS5sjHN/",
      ingredients: [
        ing("Lait en poudre", 45, "g"), ing("Fécule de pomme de terre", 45, "g"), ing("Lait", 250, "ml"), ing("Œufs", 2, "piece"), ing("Sucre", 65, "g"), ing("Beurre", 40, "g"), ing("Farine de riz gluant", 53, "g"), ing("Farine de riz", 33, "g"), ing("Lait concentré sucré", 13, "g"), ing("Huile de tournesol", 20, "ml")
      ],
      steps: [
        "Cuisson à la vapeur : déposer le panier vapeur sur l'eau bouillante, baisser sur feu doux-moyen et compter 25 minutes.",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d407", name: "Sakura mochi de Kanroji Mitsuri", tags: ["anime", "demonslayer", "dessert", "vegetarien"], minutes: 40,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Cuire le riz mochigome au cuiseur à riz de préférence. Source : https://www.instagram.com/reel/C-DLz9oiDRD/",
      ingredients: [
        ing("Riz gluant", 150, "g"), ing("Sucre", 15, "g"), ing("Colorant alimentaire", 1, "pot"), ing("Pâte de haricots rouges sucrée", 120, "g"), ing("Feuilles de sakura comestibles", 6, "piece")
      ],
      steps: [
        "Cuire le riz de préférence au cuiseur à riz pour un résultat optimal (à la casserole, même à feu très doux, le bas a caramélisé et accroché dans leur essai).",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d408", name: "Soba de Rengoku Kyojuro", tags: ["anime", "demonslayer", "rapide"], minutes: 25,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Dashi maison remplaçable par des sachets de dashi ou du mentsuyu à diluer. Oignon vert et daikon au goût. Étapes non détaillées, voir la vidéo. Source : https://www.instagram.com/reel/C_dhd8hgWIO/",
      ingredients: [
        ing("Algue kombu", 7, "g"), ing("Flocons de bonite (katsuobushi)", 10, "g"), ing("Sauce soja claire", 30, "ml"), ing("Mirin sans alcool", 30, "ml"), ing("Sucre", 2, "g"), ing("Nouilles soba", 100, "g"), ing("Oignons verts", 1, "piece"), ing("Daikon", 600, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d409", name: "Saumon mijoté au daikon, plat préféré de Tomioka", tags: ["anime", "demonslayer", "proteines"], minutes: 35,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Le daikon est précuit dans l'eau de rinçage du riz. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/C-qEh5mgjsQ/",
      ingredients: [
        ing("Algue kombu", 3, "g"), ing("Sauce soja claire", 55, "ml"), ing("Mirin sans alcool", 45, "ml"), ing("Sucre", 30, "g"), ing("Gingembre", 1, "piece"), ing("Daikon", 600, "g"), ing("Pavés de saumon", 300, "g"), ing("Oignons verts", 1, "piece")
      ],
      steps: [
        "Précuire le daikon dans l'eau de rinçage du riz.",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d410", name: "Glace Jumbo Berry Special de Stark", tags: ["anime", "frieren", "dessert", "gouter", "avance"], minutes: 20,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/C6jfS0MsrbW/",
      ingredients: [
        ing("Fraises", 175, "g"), ing("Framboises", 50, "g"), ing("Sucre", 70, "g"), ing("Crème liquide 35 %", 200, "ml"), ing("Lait", 50, "ml"), ing("Miel", 20, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d411", name: "Sugar plums du Grinch", tags: ["anime", "grinch", "dessert", "gouter", "noel"], minutes: 25,
      tip: "Recette Whole Cake Island, quantités annoncées (pour 16 sugar plums). Variantes : autres noix et fruits secs, confiture remplaçable par du miel, mixer les noix à part pour garder des morceaux. Source : https://www.instagram.com/reel/DEIMI-vgu7k/",
      ingredients: [
        ing("Amandes", 80, "g"), ing("Noix", 30, "g"), ing("Fleur de sel", 1, "pincee"), ing("Cannelle", 2, "g"), ing("Noix de muscade", 0.5, "g"), ing("Clou de girofle", 0.5, "g"), ing("Cardamome", 0.5, "g"), ing("Gingembre en poudre", 0.5, "g"), ing("Confiture d'abricot", 40, "g"), ing("Pruneaux dénoyautés", 80, "g"), ing("Abricots secs", 50, "g"), ing("Raisins secs", 30, "g"), ing("Oranges", 1, "piece"), ing("Sucre", 70, "g"), ing("Colorant alimentaire", 1, "pot")
      ],
      steps: [
        "Mixer les amandes, les noix, les pruneaux, les abricots secs et les raisins secs avec les épices, la confiture d'abricot et le zeste d'orange.",
        "Former 16 petites boules.",
        "Colorer le sucre en violet avec le colorant, puis rouler les boules dedans."
      ] },
    { id: "d412", name: "Gochujang udon", tags: ["anime", "rapide", "vegetarien"], minutes: 25,
      tip: "Recette Whole Cake Island, pour 3 portions, quantités passées pour 5. Protéine végétale, tofu ou poulet au choix. Optionnel : œuf au plat. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/p/DJFHq2osPZp/",
      ingredients: [
        ing("Oignons", 2, "piece"), ing("Oignons verts", 2, "piece"), ing("Huile de tournesol", 50, "ml"), ing("Ail", 4, "gousse"), ing("Gochujang", 17, "g"), ing("Sucre", 8, "g"), ing("Tofu", 400, "g"), ing("Nouilles udon", 1000, "g"), ing("Sauce soja", 50, "ml"), ing("Huile de sésame", 50, "ml"), ing("Graines de sésame", 10, "g"), ing("Œufs", 2, "piece")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d413", name: "Bento au bœuf de Rengoku", tags: ["anime", "demonslayer", "proteines"], minutes: 30,
      tip: "Recette Whole Cake Island, pour 1 personne, quantités passées pour 5. Optionnel : un bout de gras de bœuf. Riz rond cuit non précisé (prévoir environ 400 g). Étapes non détaillées, version complète sur YouTube, voir la vidéo. Source : instagram.com/reel/CYwvK0bBOM4/",
      ingredients: [
        ing("Huile de tournesol", 75, "ml"), ing("Tofu", 150, "g"), ing("Oignons verts", 5, "piece"), ing("Oignons", 3, "piece"), ing("Sucre", 25, "g"), ing("Sauce soja claire", 150, "ml"), ing("Algue kombu", 5, "g"), ing("Bœuf à émincer", 750, "g"), ing("Gingembre", 2, "piece"), ing("Œufs", 5, "piece"), ing("Beni shoga", 25, "g"), ing("Riz", 400, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d414", name: "Poêlée de champignons à l'ail", tags: ["anime", "animalcrossing", "rapide", "vegetarien"], minutes: 15,
      tip: "Recette Whole Cake Island, quantités à l'œil (huile d'olive en bonne quantité). Champignons mélangés : Paris, pleurotes, shimeji bruns. Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DB4JVAZgJN4/",
      ingredients: [
        ing("Huile d'olive", 60, "ml"), ing("Champignons de Paris", 150, "g"), ing("Ail", 2, "gousse"), ing("Persil frais", 1, "bouquet"), ing("Carpaccio de truffe", 10, "g"), ing("Poivre noir", 1, "pincee"), ing("Baguettes", 1, "piece")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d415", name: "Bûche de Noël au chocolat (Whole Cake Island)", tags: ["anime", "animalcrossing", "noel", "dessert", "avance"], minutes: 75,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (moule 25 x 30 cm). Biscuit 20 à 25 min à 160 °C. Montage non détaillé dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DDxEZxJC64H/",
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Sucre", 80, "g"), ing("Vinaigre blanc", 5, "ml"), ing("Huile de tournesol", 40, "ml"), ing("Farine", 70, "g"), ing("Poudre de cacao non sucrée", 18, "g"), ing("Chocolat au lait", 130, "g"), ing("Crème liquide 35 %", 415, "ml"), ing("Mascarpone", 200, "g"), ing("Chocolat pâtissier", 150, "g")
      ],
      steps: [
        "Cuire le biscuit 20 à 25 minutes à 160 °C, selon la taille du moule.",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d416", name: "Chocolat chaud de la Saint-Valentin de Robusto", tags: ["anime", "animalcrossing", "boisson", "gouter", "rapide", "vegetarien"], minutes: 15,
      tip: "Recette Whole Cake Island, pour 2 personnes, quantités passées pour 5. Version très onctueuse (15 g de fécule pour 2 pers en version moins épaisse). Étapes non détaillées, voir la vidéo. Source : https://www.instagram.com/reel/DGBX3EKM5GL/",
      ingredients: [
        ing("Lait", 1375, "ml"), ing("Crème liquide 35 %", 250, "ml"), ing("Gousse de vanille", 3, "piece"), ing("Fécule de maïs", 50, "g"), ing("Poudre de cacao non sucrée", 38, "g"), ing("Chocolat pâtissier", 150, "g"), ing("Chocolat au lait", 100, "g"), ing("Fleur de sel", 5, "pincee"), ing("Sucre", 38, "g"), ing("Cannelle", 2, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d417", name: "Tomate farcie de salade", tags: ["anime", "animalcrossing", "rapide"], minutes: 15,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (garniture adaptable). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DCFDqVZg2Q4/",
      ingredients: [
        ing("Tomates", 1, "piece"), ing("Avocat", 1, "piece"), ing("Thon en conserve", 1, "boite"), ing("Maïs en conserve", 1, "boite"), ing("Œufs", 1, "piece"), ing("Mayonnaise", 20, "g"), ing("Ketchup", 5, "ml"), ing("Poivre noir", 1, "pincee"), ing("Roquette", 30, "g"), ing("Huile d'olive", 10, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d418", name: "Chinchard frit (aji fry)", tags: ["anime", "animalcrossing", "rapide"], minutes: 25,
      tip: "Recette Whole Cake Island, quantités non précisées dans la légende, estimées pour 5 (seul l'œuf est chiffré). Découpe du poisson en portefeuille : chercher « butterfly horse mackerel ». Étapes non détaillées, voir la vidéo. Source : https://www.instagram.com/reel/DAtTO_hAZ0I/",
      ingredients: [
        ing("Chinchard", 5, "piece"), ing("Farine", 60, "g"), ing("Œufs", 1, "piece"), ing("Chapelure panko", 100, "g"), ing("Chou vert", 200, "g"), ing("Tomates", 2, "piece"), ing("Mayonnaise", 80, "g")
      ],
      steps: [
        "Ouvrir le chinchard en portefeuille (recherche « butterfly horse mackerel »).",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d419", name: "Crêpes aux baies", tags: ["anime", "zelda", "dessert", "gouter", "petit-dejeuner"], minutes: 30,
      tip: "Recette Whole Cake Island, quantités annoncées (environ 10 crêpes), crème doublée pour garnir. Garniture : petites fraises ou framboises, quantités à ajuster. Étapes non détaillées, voir la vidéo. Source : https://www.instagram.com/reel/DLFttDANWjd/",
      ingredients: [
        ing("Œufs", 2, "piece"), ing("Lait", 250, "ml"), ing("Farine", 200, "g"), ing("Huile de tournesol", 30, "ml"), ing("Sucre", 35, "g"), ing("Beurre", 20, "g"), ing("Crème liquide 35 %", 400, "ml"), ing("Sucre glace", 30, "g"), ing("Gousse de vanille", 2, "piece"), ing("Coulis de fraises", 100, "ml"), ing("Fraises", 250, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d420", name: "Pizza aux fruits", tags: ["anime", "animalcrossing", "dessert", "gouter"], minutes: 75,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Pâte briochée, fruits frais ou en conserve, à manger le jour même. Quantités de fruits à ajuster. Étapes non détaillées, voir la vidéo. Source : https://www.instagram.com/reel/DQHhFHZjHyl/",
      ingredients: [
        ing("Farine", 170, "g"), ing("Levure boulangère", 2, "g"), ing("Sucre", 80, "g"), ing("Œufs", 3, "piece"), ing("Lait en poudre", 3, "g"), ing("Lait", 520, "ml"), ing("Beurre", 60, "g"), ing("Gousse de vanille", 1, "piece"), ing("Pommes", 1, "piece"), ing("Poires", 1, "piece"), ing("Cerises", 100, "g"), ing("Oranges", 1, "piece"), ing("Pêche", 100, "g"), ing("Menthe fraîche", 1, "bouquet"), ing("Citron", 1, "piece"), ing("Confiture d'abricot", 40, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d421", name: "Plat de fruits de mer à l'ail (seafood ajillo)", tags: ["anime", "animalcrossing", "rapide", "proteines"], minutes: 15,
      tip: "Recette Whole Cake Island. Quantités annoncées par les créateurs (huile à l'œil : 50 à 60 ml). 3 crevettes, 4 tranches d'encornet, 3 noix de Saint-Jacques. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DX6_z9hOIOH/",
      ingredients: [
        ing("Crevettes décortiquées", 90, "g"), ing("Calamars", 100, "g"), ing("Noix de Saint-Jacques", 60, "g"), ing("Huile d'olive", 60, "ml"), ing("Ail", 4, "gousse"), ing("Poivre noir", 1, "pincee"), ing("Cayenne", 1, "pincee"), ing("Baguettes", 1, "piece")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d422", name: "Gaufres de Cindy Lou Who", tags: ["anime", "grinch", "dessert", "gouter", "vegetarien"], minutes: 30,
      tip: "Recette Whole Cake Island, quantités annoncées (pour 14 grandes gaufres). Préparation de la pâte non détaillée dans la légende, voir la vidéo. Source : instagram.com/reel/DDchiemAj1U/",
      ingredients: [
        ing("Œufs", 3, "piece"), ing("Sucre", 50, "g"), ing("Arôme de vanille", 5, "ml"), ing("Beurre", 100, "g"), ing("Farine", 500, "g"), ing("Lait", 500, "ml"), ing("Sirop d'érable", 100, "ml")
      ],
      steps: [
        "Cuire au gaufrier sans trop remplir les empreintes : tester d'abord avec une première gaufre pour voir comment la pâte s'étale.",
        "Pour des gaufres plus moelleuses, réduire le temps de cuisson.",
        "Servir chaudes ou tièdes avec du sirop d'érable ou une garniture au choix.",
        "Préparation de la pâte non détaillée dans la légende : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d423", name: "Taiyaki de Gran Torino", tags: ["anime", "mha", "dessert", "gouter", "rapide", "vegetarien"], minutes: 25,
      tip: "Recette Whole Cake Island. Quantités annoncées par les créateurs (avec 1 g de sel dans la légende). Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DATplNSgzpC/",
      ingredients: [
        ing("Farine", 90, "g"), ing("Fécule de maïs", 10, "g"), ing("Bicarbonate alimentaire", 2, "g"), ing("Levure chimique", 4, "g"), ing("Œufs", 1, "piece"), ing("Lait", 130, "ml"), ing("Huile de tournesol", 15, "ml"), ing("Sucre", 20, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d424", name: "Beignets frits kakiage", tags: ["anime", "demonslayer", "proteines"], minutes: 30,
      tip: "Recette Whole Cake Island, pour accompagner les soba de Rengoku. Quantités annoncées (10 crevettes). Étapes non détaillées, voir la vidéo. Légumes variables, prudence en coupant la patate douce. Source : instagram.com/reel/C_ipjudMdPQ/",
      ingredients: [
        ing("Fécule de pomme de terre", 20, "g"), ing("Mélange pour tempura", 120, "g"), ing("Crevettes décortiquées", 200, "g"), ing("Patates douces", 60, "g"), ing("Carottes", 60, "g"), ing("Haricots verts surgelés", 80, "g"), ing("Oignons", 0.5, "piece"), ing("Courge kabocha", 60, "g"), ing("Huile de tournesol", 500, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d425", name: "Spaghetti et boulettes de viande", tags: ["anime", "grinch", "proteines"], minutes: 50,
      tip: "Recette Whole Cake Island. Quantités annoncées par les créateurs (1/3 c. à café de poivre, 1/2 c. à café de sucre et 6 g de sel dans la légende). Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DEAAnq2gUNr/",
      ingredients: [
        ing("Viande hachée de bœuf", 400, "g"), ing("Œufs", 1, "piece"), ing("Origan", 1, "g"), ing("Poivre noir", 1, "pincee"), ing("Parmesan râpé", 20, "g"), ing("Chapelure", 60, "g"), ing("Oignons", 1, "piece"), ing("Ail", 3, "gousse"), ing("Huile d'olive", 20, "ml"), ing("Coulis de tomate", 400, "ml"), ing("Basilic frais", 1, "bouquet"), ing("Sucre", 2, "g"), ing("Pâtes", 500, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d426", name: "Mitarashi dango de Tobi", tags: ["anime", "naruto", "dessert", "gouter", "rapide", "vegetarien"], minutes: 30,
      tip: "Recette Whole Cake Island, quantités annoncées (pour 4 brochettes ; sauce au dosage simple, le double testé était excessif). Alternative : 130 g de dangoko prête à l'emploi. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/C_S_To6s8co/",
      ingredients: [
        ing("Farine de riz gluant", 80, "g"), ing("Farine de riz", 50, "g"), ing("Sucre", 30, "g"), ing("Mirin sans alcool", 15, "ml"), ing("Sauce soja", 15, "ml"), ing("Fécule de pomme de terre", 10, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d427", name: "Bento d'Umi", tags: ["anime", "ghibli", "proteines"], minutes: 40,
      tip: "Recette Whole Cake Island, quantités annoncées pour 1 bento. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C_Dk9BzMiyR/",
      ingredients: [
        ing("Épinards surgelés", 200, "g"), ing("Graines de sésame", 25, "g"), ing("Sauce soja", 18, "ml"), ing("Sucre", 10, "g"), ing("Œufs", 2, "piece"), ing("Sauce soja claire", 5, "ml"), ing("Huile de tournesol", 5, "ml"), ing("Flocons de bonite (katsuobushi)", 5, "g"), ing("Saucisses de Strasbourg", 1, "piece"), ing("Umeboshi", 1, "piece"), ing("Riz", 100, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d428", name: "Mochi à la pomme de terre de Zenitsu", tags: ["anime", "demonslayer", "rapide", "gouter", "vegetarien"], minutes: 25,
      tip: "Recette Whole Cake Island. Mochi sucré-salé, meilleur chaud. Cuisson possible en deux fois (beurre et sauce divisés en deux), +10 g de fécule si les pommes de terre cuisent à l'eau. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DRm5Tj7jF_H/",
      ingredients: [
        ing("Pommes de terre", 350, "g"), ing("Fécule de pomme de terre", 30, "g"), ing("Lait", 15, "ml"), ing("Beurre", 20, "g"), ing("Sauce soja claire", 30, "ml"), ing("Sucre", 15, "g"), ing("Mirin sans alcool", 15, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d429", name: "Petits pains à la viande de Hinata", tags: ["anime", "haikyuu", "proteines"], minutes: 75,
      tip: "Recette Whole Cake Island, quantités annoncées (pour 8 pains à la vapeur). Levure sèche active : l'activer 10 minutes dans l'eau tiède. Étapes détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C7ZseCksfQy/",
      ingredients: [
        ing("Farine", 360, "g"), ing("Levure boulangère", 4, "g"), ing("Sucre", 25, "g"), ing("Levure chimique", 4, "g"), ing("Huile de tournesol", 30, "ml"), ing("Viande hachée de porc", 250, "g"), ing("Oignons verts", 3, "piece"), ing("Poivre noir", 1, "pincee"), ing("Huile de sésame", 15, "ml"), ing("Sauce soja", 30, "ml"), ing("Fécule de maïs", 20, "g"), ing("Gingembre", 1, "piece"), ing("Champignons shiitake séchés", 12, "g")
      ],
      steps: [
        "Mélanger la farine, la levure instantanée, le sucre, la levure chimique et le sel, puis ajouter l'eau tiède et l'huile pour former une pâte. Avec de la levure sèche active, l'activer d'abord 10 minutes dans l'eau tiède, pas chaude.",
        "Laisser la pâte gonfler au minimum 45 minutes dans un endroit tiède, jusqu'à doubler de volume (astuce : saladier dans le four éteint, à côté d'une casserole d'eau bouillante).",
        "Préparer la farce avec la viande hachée, les oignons verts, le sucre, le poivre, l'huile de sésame, la sauce soja, la fécule, le gingembre râpé, les shiitake réhydratés et un peu de leur eau de trempage.",
        "Former les buns, les déposer sur des carrés de papier cuisson dans le panier vapeur posé sur une casserole d'eau chaude, feu éteint, et laisser gonfler 20 minutes.",
        "Allumer le feu et compter 20 minutes de cuisson dès l'ébullition.",
        "Laisser tiédir 5 minutes à couvert avant de servir."
      ] },
    { id: "d430", name: "Zaru soba de Shoto", tags: ["anime", "mha", "rapide", "pas-cher"], minutes: 20,
      tip: "Recette Whole Cake Island, pour 2 personnes, quantités passées pour 5. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C-TDvDxAAUP/",
      ingredients: [
        ing("Nouilles soba", 500, "g"), ing("Nori", 10, "g"), ing("Oignons verts", 3, "piece"), ing("Wasabi", 10, "g"), ing("Mentsuyu", 175, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d431", name: "Choux à la crème de Mash", tags: ["anime", "mashle", "dessert", "gouter", "vegetarien"], minutes: 45,
      tip: "Recette Whole Cake Island. Quantités annoncées par les créateurs (100 à 125 g d'œufs, soit 2 à 2,5 œufs). Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/CgmvtOKDIeO/",
      ingredients: [
        ing("Beurre", 50, "g"), ing("Sucre", 10, "g"), ing("Farine", 75, "g"), ing("Œufs", 2.5, "piece"), ing("Crème liquide 35 %", 300, "ml"), ing("Mascarpone", 100, "g"), ing("Sucre glace", 30, "g"), ing("Arôme de vanille", 5, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d432", name: "Stew de Kieffrey", tags: ["anime", "witchhat", "proteines"], minutes: 45,
      tip: "Recette Whole Cake Island, pour 2-3 personnes, quantités passées pour 5. Variante vegan : plus d'huile et de champignons, bouillon de légumes, crème végétale. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DYpWF9YO2HB/",
      ingredients: [
        ing("Filets de poulet", 300, "g"), ing("Carottes", 250, "g"), ing("Oignons", 2, "piece"), ing("Champignons de Paris", 300, "g"), ing("Beurre", 20, "g"), ing("Huile d'olive", 20, "ml"), ing("Farine", 50, "g"), ing("Bouquet garni", 2, "piece"), ing("Poivre noir", 1, "pincee"), ing("Bouillon cube", 2, "piece"), ing("Crème liquide 35 %", 250, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d433", name: "Gratin de pain", tags: ["anime", "animalcrossing", "proteines"], minutes: 90,
      tip: "Recette Whole Cake Island. Quantités annoncées par les créateurs (pour 1 gratin ; pain maison ou 1 boule de pain du commerce). Étapes du pain dans la légende ; sauce et montage : voir la vidéo. Source : instagram.com/reel/DBWh2DqgmnQ/",
      ingredients: [
        ing("Oignons", 0.5, "piece"), ing("Huile d'olive", 20, "ml"), ing("Pavés de saumon", 100, "g"), ing("Champignons de Paris", 100, "g"), ing("Épinards frais", 100, "g"), ing("Beurre", 20, "g"), ing("Farine", 275, "g"), ing("Lait", 400, "ml"), ing("Poivre noir", 1, "pincee"), ing("Mozzarella", 1, "piece"), ing("Levure boulangère", 4, "g"), ing("Sucre", 30, "g"), ing("Lait en poudre", 20, "g"), ing("Huile de tournesol", 30, "ml"), ing("Œufs", 1, "piece")
      ],
      steps: [
        "Pain : mélanger la farine (250 g), le sucre, le sel et la levure sans que sucre et sel se touchent, ajouter l'eau tiède (pas chaude) et former une pâte.",
        "Pétrir 5 minutes, ajouter l'huile et pétrir encore 2 minutes.",
        "Couvrir et laisser doubler de volume au tiède (45 min à 1 h 30).",
        "Dégazer, former une boule, la poser sur une plaque, couvrir et laisser à nouveau doubler (30 min à 1 h).",
        "Dorer au jaune d'œuf battu, entailler une croix sur le dessus et entourer la pâte d'un cercle en aluminium ou en acier pour éviter qu'elle s'étale.",
        "Cuire une vingtaine de minutes à 170 °C.",
        "Sauce blanche et montage du gratin : étapes non détaillées dans la légende, voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d434", name: "Cookies Halloween", tags: ["anime", "animalcrossing", "dessert", "gouter", "halloween", "avance"], minutes: 60,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Pâte à reposer 2 h au frigo (pas au congélateur). Glaçage : lait ajouté peu à peu. Chocolat noir du décor : quantité à l'œil. Source : instagram.com/reel/DBjZTpLMD5k/",
      ingredients: [
        ing("Farine", 270, "g"), ing("Levure chimique", 2, "g"), ing("Beurre", 125, "g"), ing("Sucre", 100, "g"), ing("Œufs", 1, "piece"), ing("Arôme de vanille", 5, "ml"), ing("Poudre de cacao non sucrée", 25, "g"), ing("Sucre glace", 65, "g"), ing("Lait", 15, "ml"), ing("Colorant alimentaire", 1, "pot"), ing("Chocolat pâtissier", 50, "g")
      ],
      steps: [
        "Laisser reposer la pâte 2 h au frigo (pas au congélateur).",
        "Glaçage : ajouter le lait progressivement au sucre glace jusqu'à une consistance liquide mais pas trop, facile à pocher sans trop couler ; ajuster avec plus de lait ou de sucre si besoin.",
        "Étapes détaillées (pâte, cuisson, décor) : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d435", name: "Potage de carottes", tags: ["anime", "animalcrossing", "soupe", "vegetarien", "pas-cher"], minutes: 35,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (4 carottes = 320 g). Étapes non détaillées dans la légende, voir la vidéo. Source : https://www.instagram.com/reel/DI1dLoRgrEz/",
      ingredients: [
        ing("Carottes", 320, "g"), ing("Oignons", 1, "piece"), ing("Beurre", 20, "g"), ing("Huile d'olive", 30, "ml"), ing("Farine", 5, "g"), ing("Crème liquide 35 %", 40, "ml"), ing("Poivre noir", 1, "pincee"), ing("Ciboulette", 1, "bouquet")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d436", name: "Pomme au four au beurre", tags: ["anime", "zelda", "dessert", "gouter", "vegetarien"], minutes: 70,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Cuire 45 min à 1 h à 180 °C (35 min dans la vidéo pour garder la couleur rouge). Reste des étapes non détaillé, voir la vidéo. Source : instagram.com/reel/DC9kifFgyD1/",
      ingredients: [
        ing("Pommes", 3, "piece"), ing("Cassonade", 15, "g"), ing("Fleur de sel", 1, "pincee"), ing("Noix", 15, "g"), ing("Beurre", 15, "g"), ing("Crème liquide 35 %", 100, "ml"), ing("Sucre glace", 10, "g")
      ],
      steps: [
        "Préchauffer le four à 180 °C et cuire les pommes 45 minutes à 1 heure.",
        "Un peu d'eau au fond du plat accélère la cuisson, mais les pommes seront plissées.",
        "Étapes détaillées (garniture, beurre, chantilly) : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d437", name: "Bûche à la chantilly", tags: ["anime", "animalcrossing", "dessert", "noel", "avance"], minutes: 50,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Décor (fraises au miel, plaque chocolat blanc-praliné) : quantités à l'œil. Étapes non détaillées (recette détaillée dans les commentaires), voir la vidéo. Source : instagram.com/reel/DhU1RJeBm4V/",
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Sucre", 100, "g"), ing("Vinaigre blanc", 5, "ml"), ing("Huile de tournesol", 35, "ml"), ing("Farine", 95, "g"), ing("Gousse de vanille", 1, "piece"), ing("Crème liquide 35 %", 510, "ml"), ing("Mascarpone", 150, "g"), ing("Sucre glace", 50, "g"), ing("Chocolat blanc", 200, "g"), ing("Praliné", 50, "g"), ing("Fraises", 250, "g"), ing("Miel", 20, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d438", name: "Bûche de Noël au matcha", tags: ["anime", "animalcrossing", "dessert", "noel", "avance"], minutes: 50,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Biscuit : 20 à 25 min à 160 °C. Reste des étapes non détaillé dans la légende, voir la vidéo. Source : instagram.com/reel/DD5Hzq7A7dW/",
      ingredients: [
        ing("Œufs", 5, "piece"), ing("Sucre", 80, "g"), ing("Vinaigre blanc", 5, "ml"), ing("Huile de tournesol", 35, "ml"), ing("Farine", 80, "g"), ing("Matcha", 18, "g"), ing("Crème liquide 35 %", 300, "ml"), ing("Mascarpone", 200, "g"), ing("Arôme de vanille", 5, "ml"), ing("Pâte de haricots rouges sucrée", 150, "g"), ing("Chocolat blanc", 180, "g")
      ],
      steps: [
        "Cuire le biscuit 20 à 25 minutes à 160 °C.",
        "Étapes détaillées (crème azuki, ganache, montage) : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d439", name: "Anchois à l'ail (ajillo)", tags: ["anime", "animalcrossing", "rapide", "pas-cher"], minutes: 15,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Herbe au choix : thym, estragon, romarin ou origan. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/DZP6pasuwNn/",
      ingredients: [
        ing("Huile d'olive", 60, "ml"), ing("Thym frais", 1, "bouquet"), ing("Ail", 4, "gousse"), ing("Cayenne", 1, "pincee"), ing("Filets d'anchois", 6, "piece")
      ],
      steps: [
        "Ajouter éventuellement un filet de vinaigre ou de citron en fin de cuisson.",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d440", name: "Velouté de cœur", tags: ["anime", "zelda", "soupe", "rapide", "vegetarien"], minutes: 15,
      tip: "Recette Whole Cake Island, quantités à l'œil (non mesurées), à ajuster pour le visuel du jeu. Yaourt aromatisé plutôt que lait. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/DePUDsjOmuz/",
      ingredients: [
        ing("Pastèque", 400, "g"), ing("Fruit du dragon", 200, "g"), ing("Radis", 3, "piece"), ing("Crème liquide 35 %", 200, "ml"), ing("Yaourt aromatisé", 200, "g"), ing("Citron", 1, "piece"), ing("Miel", 20, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d441", name: "Thon « empoisonné » de Nami", tags: ["anime", "onepiece", "rapide", "proteines"], minutes: 20,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Sortir le thon 30 min avant, cuire en gardant le cœur rosé. Sauce soja optionnelle. Reste des étapes non détaillé, voir la vidéo. Source : instagram.com/reel/DadRY8luN-0/",
      ingredients: [
        ing("Thon frais", 500, "g"), ing("Ail", 1, "gousse"), ing("Gingembre", 1, "piece"), ing("Huile d'olive", 45, "ml"), ing("Poivre noir", 1, "pincee"), ing("Coriandre fraîche", 1, "bouquet"), ing("Coriandre en poudre", 2, "g"), ing("Sauce soja", 15, "ml")
      ],
      steps: [
        "Sortir le thon du frigo 30 minutes avant cuisson ; s'il est surgelé, le laisser entièrement décongeler.",
        "Cuire les steaks épais 3 minutes par face en gardant le centre légèrement rosé, puis 20 secondes par face pour griller le mélange ail-gingembre.",
        "Réduire le temps de cuisson pour des tranches plus fines.",
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d442", name: "Poke bowl", tags: ["anime", "animalcrossing", "bowl", "rapide", "proteines"], minutes: 25,
      tip: "Recette Whole Cake Island, pour 1 personne, quantités passées pour 5. Saumon congelé 24 à 48 h avant. Variantes : vinaigre de riz, gingembre, miel. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C76x0YrNhnz/",
      ingredients: [
        ing("Riz", 400, "g"), ing("Pavés de saumon", 500, "g"), ing("Avocat", 3, "piece"), ing("Tomates cerises", 250, "g"), ing("Oignons rouges", 2, "piece"), ing("Concombre", 1, "piece"), ing("Sauce soja claire", 150, "ml"), ing("Huile de sésame", 25, "ml"), ing("Poivre noir", 1, "pincee")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d443", name: "Chiffon cake de Muta", tags: ["anime", "ghibli", "dessert", "gouter", "vegetarien"], minutes: 75,
      tip: "Recette Whole Cake Island, quantités annoncées pour un moule à chiffon cake de 25/26 cm. 7 gros œufs (ou 8 s'ils font moins de 50 g). Ne pas graisser le moule, refroidir à l'envers. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DJwreFCCXzX/",
      ingredients: [
        ing("Œufs", 7, "piece"), ing("Sucre", 280, "g"), ing("Farine", 265, "g"), ing("Levure chimique", 1, "sachet"), ing("Arôme de vanille", 5, "ml"), ing("Huile de tournesol", 125, "ml"), ing("Vinaigre blanc", 5, "ml")
      ],
      steps: [
        "Cuire 50 à 55 minutes à 170 °C pour un moule de 25 cm ; vérifier la cuisson avec un pic en bois, qui doit ressortir sec.",
        "Ne pas graisser le moule : la pâte doit coller aux parois pour garder le moelleux et le côté aéré.",
        "Laisser refroidir le gâteau à l'envers ; sans moule à pieds, poser les extrémités du moule sur des verres de même hauteur.",
        "Pour un moule plus petit, réduire le nombre d'œufs et adapter le reste, avec un temps de cuisson inférieur.",
        "Étapes détaillées de la pâte : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d444", name: "Pad thaï d'Itsuomi", tags: ["anime", "signofaffection", "proteines"], minutes: 35,
      tip: "Recette Whole Cake Island, pour 1 portion, quantités passées pour 5. Substituts : vergeoise, radis jaune sucré, oignons verts. Étapes de cuisson non détaillées, voir la vidéo. Source : instagram.com/reel/DAgO2nkgF30/",
      ingredients: [
        ing("Sucre de palme", 125, "g"), ing("Pâte de tamarin", 300, "g"), ing("Sauce poisson", 150, "ml"), ing("Huile de tournesol", 225, "ml"), ing("Tofu", 250, "g"), ing("Crevettes décortiquées", 300, "g"), ing("Échalote", 2, "piece"), ing("Ail", 10, "gousse"), ing("Crevettes séchées", 50, "g"), ing("Radis thaïlandais sucré", 50, "g"), ing("Nouilles de riz plates", 500, "g"), ing("Œufs", 5, "piece"), ing("Pousses de soja", 500, "g"), ing("Oignons verts", 10, "piece"), ing("Cacahuètes", 100, "g"), ing("Citron vert", 2, "piece"), ing("Piment en paillettes", 1, "pincee")
      ],
      steps: [
        "Préparer la sauce en mélangeant le sucre de palme, la pâte de tamarin, un peu d'eau et la sauce poisson.",
        "Verser d'abord les 2/3 de la sauce sur les nouilles et goûter, puis ajouter le reste si le sucre ou le tamarin manquent.",
        "Ajouter au besoin 1 c. à soupe d'eau ou d'huile en cours de cuisson.",
        "Étapes de cuisson non détaillées dans la légende : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d445", name: "Stollen de François", tags: ["anime", "drstone", "noel", "dessert", "gouter", "vegetarien"], minutes: 120,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Version au lait de vache ; massepain optionnel. Badigeonner de beurre fondu, sucre et sucre glace après cuisson. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/DFqN32NgJUX/",
      ingredients: [
        ing("Farine", 300, "g"), ing("Sucre", 100, "g"), ing("Levure boulangère", 1, "sachet"), ing("Cannelle", 1.5, "g"), ing("Cardamome", 0.5, "g"), ing("Noix de muscade", 0.5, "g"), ing("Œufs", 1, "piece"), ing("Gousse de vanille", 1, "piece"), ing("Lait", 70, "ml"), ing("Beurre", 130, "g"), ing("Raisins secs", 50, "g"), ing("Oranges confites", 35, "g"), ing("Bigarreaux confits", 35, "g"), ing("Amandes", 50, "g"), ing("Poudre d'amandes", 50, "g"), ing("Oranges", 1, "piece"), ing("Sucre glace", 100, "g")
      ],
      steps: [
        "Mélanger la levure au lait tiède (pas chaud au doigt). Si c'est de la levure sèche active, l'activer d'abord 10 minutes dans le lait tiède.",
        "Pétrissage, pousse et cuisson : étapes non détaillées dans la légende, voir la vidéo Whole Cake Island (lien dans l'astuce).",
        "À la sortie du four, badigeonner généreusement les stollen de beurre fondu, puis ajouter le sucre semoule et le sucre glace sur toute la surface, même le dessous.",
        "Laisser refroidir avant de déguster. Optionnel : ajouter un boudin de massepain."
      ] },
    { id: "d446", name: "Cupcakes Ekubo", tags: ["anime", "mobpsycho", "dessert", "gouter", "vegetarien"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (décors au chocolat à l'œil). Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/DBw2HfbAniO/",
      ingredients: [
        ing("Chocolat blanc", 250, "g"), ing("Crème liquide 35 %", 200, "ml"), ing("Chocolat pâtissier", 50, "g"), ing("Colorant alimentaire", 1, "pot"), ing("Farine", 100, "g"), ing("Arôme de vanille", 2.5, "ml"), ing("Sucre", 60, "g"), ing("Œufs", 1, "piece"), ing("Huile de tournesol", 50, "ml"), ing("Yaourt nature", 70, "g"), ing("Levure chimique", 1, "sachet"), ing("Coulis de fruits rouges", 50, "ml")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d447", name: "Ebi furai et sauce tartare de Margaret Macaron", tags: ["anime", "mashle", "proteines"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées pour 8 grosses crevettes (farine, panko et huile à l'œil). Double panure pour des crevettes bien droites. Étapes non détaillées, voir la vidéo. Source : instagram.com/reel/C84x3DBMY2e/",
      ingredients: [
        ing("Crevettes décortiquées", 200, "g"), ing("Farine", 50, "g"), ing("Chapelure panko", 80, "g"), ing("Œufs", 3, "piece"), ing("Poivre noir", 1, "pincee"), ing("Huile de tournesol", 500, "ml"), ing("Mayonnaise", 80, "g"), ing("Oignons", 1, "piece"), ing("Cornichons", 3, "piece"), ing("Citron", 1, "piece"), ing("Ketchup", 5, "ml"), ing("Persil frais", 1, "bouquet"), ing("Sucre", 1, "pincee")
      ],
      steps: [
        "Décortiquer les crevettes en gardant l'extrémité de la queue, bien racler les queues pour retirer l'excédent d'eau et faire des entailles légères sur le ventre sans les couper ni les déformer.",
        "Paner les crevettes avec la farine, l'œuf battu et le panko, en double panure pour qu'elles restent bien droites, puis les faire frire dans l'huile de friture.",
        "Préparer la sauce tartare : hacher les œufs durs et mélanger avec la mayonnaise, l'oignon ciselé, les cornichons hachés, le citron, le ketchup, le persil, le sel, le poivre et le sucre.",
        "Pour adoucir l'oignon, le laisser tremper 30 minutes dans l'eau après l'avoir ciselé, puis bien l'égoutter.",
        "Étapes de cuisson détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d448", name: "Spaghetti alla puttanesca de Tonio Trussardi", tags: ["anime", "jojo", "rapide", "pas-cher"], minutes: 25,
      tip: "Recette Whole Cake Island, pour 2 personnes, quantités passées pour 5. Câpres en option : Tonio n'en met pas. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C9xj-S6AMye/",
      ingredients: [
        ing("Pâtes", 500, "g"), ing("Huile d'olive", 75, "ml"), ing("Filets d'anchois", 5, "piece"), ing("Piment séché", 3, "piece"), ing("Ail", 5, "gousse"), ing("Câpres", 25, "g"), ing("Tomates cerises", 500, "g"), ing("Coulis de tomate", 500, "ml"), ing("Olives noires dénoyautées", 1, "boite"), ing("Persil frais", 1, "bouquet"), ing("Poivre noir", 1, "pincee"), ing("Sucre", 1, "pincee"), ing("Parmesan râpé", 100, "g")
      ],
      steps: [
        "Peler les tomates cerises : les plonger 2 à 3 minutes dans de l'eau bouillante éteinte, puis dans l'eau glacée ; la peau se retire facilement.",
        "Étapes de cuisson non détaillées dans la légende : voir la vidéo Whole Cake Island (lien dans l'astuce).",
        "Servir avec du parmesan et, si tu veux, des câpres (Tonio n'en met pas)."
      ] },
    { id: "d449", name: "Pudding à la banane de Joseph Joestar", tags: ["anime", "jojo", "dessert", "gouter", "vegetarien"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs (morceaux de chocolat à l'œil). Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C6_v2YrszNw/",
      ingredients: [
        ing("Bananes", 1, "piece"), ing("Pain de mie", 1, "paquet"), ing("Lait", 250, "ml"), ing("Œufs", 2, "piece"), ing("Sucre", 15, "g"), ing("Arôme de vanille", 5, "ml"), ing("Pépites de chocolat", 50, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d450", name: "Daikon mijoté au miso", tags: ["anime", "demonslayer", "vegetarien", "pas-cher"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Daikon : 12 cm, soit 3 tranches de 4 cm. Dashi de kombu à préparer à l'avance. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/reel/C9aBDkZsv8S/",
      ingredients: [
        ing("Daikon", 500, "g"), ing("Algue kombu", 6, "g"), ing("Sauce soja", 30, "ml"), ing("Miso", 30, "g"), ing("Mirin sans alcool", 15, "ml"), ing("Sucre", 15, "g")
      ],
      steps: [
        "Préparer le dashi de kombu : laisser reposer le kombu dans l'eau au frigo une nuit ou quelques heures avant de chauffer.",
        "Chauffer à feu minimum en surveillant et retirer le kombu avant l'ébullition : bouilli, il lâche son amertume et rate le dashi.",
        "Mélanger 4 c. à soupe du bouillon de cuisson du daikon avec le miso, le mirin et le sucre pour faire la sauce miso.",
        "Précuire le daikon dans l'eau de rinçage de riz ; étapes non détaillées dans la légende, voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d451", name: "Petits bonhommes en pain d'épice", tags: ["anime", "shrek", "dessert", "gouter", "noel", "vegetarien"], minutes: 45,
      tip: "Recette Whole Cake Island, quantités annoncées par les créateurs. Même recette que Ptit Biscuit dans Shrek, à tremper dans un chocolat chaud. Étapes non détaillées dans la légende, voir la vidéo. Source : instagram.com/p/CX_x6GerQ0q/",
      ingredients: [
        ing("Beurre", 135, "g"), ing("Cassonade", 135, "g"), ing("Œufs", 1, "piece"), ing("Mélasse", 20, "g"), ing("Farine", 300, "g"), ing("Levure chimique", 1, "sachet"), ing("Cannelle", 3, "g"), ing("Gingembre en poudre", 3, "g"), ing("Clou de girofle", 0.5, "g"), ing("Noix de muscade", 0.5, "g")
      ],
      steps: [
        "Étapes détaillées : voir la vidéo Whole Cake Island (lien dans l'astuce)."
      ] },
    { id: "d452", name: "Tacos cheeseburger", tags: ["seizemay", "rapide", "fromage"], minutes: 20,
      tip: "Recette de SeizeMay, 1 083 773 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes (1 taco par personne), à ajuster. 2 steaks et 2 tortillas par taco.",
      ingredients: [
        ing("Tortillas", 10, "piece"), ing("Steak haché", 10, "piece"), ing("Cheddar râpé", 250, "g"), ing("Emmental en tranches", 10, "tranche"), ing("Bacon", 10, "tranche"), ing("Oignons frits", 150, "g")
      ],
      steps: [
        "Cuire les steaks hachés à la poêle, saler et poivrer.",
        "Faire griller les tranches de bacon à la poêle, puis ajouter les oignons frits.",
        "Garnir 2 tortillas de 2 steaks, de cheddar, d'emmental et du mélange bacon-oignons.",
        "Plier les tortillas et les griller 2 à 3 minutes de chaque côté à la poêle, jusqu'à ce qu'elles soient dorées et le fromage fondu."
      ] },
    { id: "d453", name: "Pain pizza façon burger", tags: ["seizemay", "fromage"], minutes: 45,
      tip: "Recette de SeizeMay, 746 938 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Steaks au cheddar, bacon et oignons enfermés dans la pâte à pizza, dorée à la poêle puis au four.",
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Steak haché", 8, "piece"), ing("Cheddar râpé", 250, "g"), ing("Bacon", 10, "tranche"), ing("Oignons frits", 150, "g")
      ],
      steps: [
        "Cuire les steaks hachés à la poêle, saler et poivrer.",
        "Faire griller le bacon à la poêle, puis le mélanger aux oignons frits.",
        "Étaler la pâte à pizza, garnir de steaks, de cheddar et du mélange bacon-oignons, puis refermer la pâte en formant un burger ou un chausson.",
        "Dorer 3 à 4 minutes de chaque côté à la poêle, puis finir 10 à 15 minutes au four à 200 °C, jusqu'à ce que la pâte soit cuite et dorée."
      ] },
    { id: "d454", name: "Wrap bœuf et cheddar", tags: ["seizemay", "rapide", "fromage"], minutes: 20,
      tip: "Recette de SeizeMay, 347 798 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Bœuf, double fromage et bacon-oignons à la sauce barbecue, pliés en burrito croustillant.",
      ingredients: [
        ing("Tortillas", 5, "piece"), ing("Viande hachée de bœuf", 600, "g"), ing("Cheddar râpé", 200, "g"), ing("Fromage râpé", 100, "g"), ing("Bacon", 8, "tranche"), ing("Oignons frits", 100, "g"), ing("Sauce barbecue", 100, "ml")
      ],
      steps: [
        "Faire revenir la viande hachée à la poêle, saler et poivrer.",
        "Faire griller le bacon, puis le mélanger aux oignons frits et à la sauce barbecue.",
        "Garnir les tortillas de bœuf, de cheddar, de fromage râpé et du mélange bacon-oignons.",
        "Rouler les tortillas en burrito et les griller 2 à 3 minutes de chaque côté à la poêle, jusqu'à ce que le wrap soit croustillant."
      ] },
    { id: "d455", name: "Taco burger", tags: ["seizemay", "rapide", "fromage"], minutes: 15,
      tip: "Recette de SeizeMay, 265 234 likes : la version courte du tacos cheeseburger. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster.",
      ingredients: [
        ing("Tortillas", 10, "piece"), ing("Steak haché", 5, "piece"), ing("Cheddar râpé", 150, "g"), ing("Bacon", 5, "tranche"), ing("Oignons frits", 75, "g")
      ],
      steps: [
        "Cuire les steaks hachés à la poêle, saler et poivrer.",
        "Faire griller le bacon, puis le mélanger aux oignons frits.",
        "Garnir 2 tortillas d'un steak, de cheddar et du mélange bacon-oignons, puis plier.",
        "Griller les tacos 2 minutes de chaque côté à la poêle, jusqu'à ce qu'ils soient dorés et le fromage fondu."
      ] },
    { id: "d456", name: "French tacos au poulet", tags: ["seizemay", "fromage"], minutes: 30,
      tip: "Recette de SeizeMay, 253 997 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Poulet, frites, double fromage et sauce dans une grande tortilla grillée.",
      ingredients: [
        ing("Tortillas", 6, "piece"), ing("Filets de poulet", 600, "g"), ing("Frites surgelées", 500, "g"), ing("Cheddar râpé", 250, "g"), ing("Emmental en tranches", 6, "tranche"), ing("Sauce fromagère", 150, "ml")
      ],
      steps: [
        "Couper les filets de poulet en lanières et les cuire à la poêle, saler et poivrer.",
        "Cuire les frites au four ou à la friteuse selon le paquet.",
        "Réchauffer les tortillas, puis les garnir de poulet, de frites, de cheddar, d'emmental et de sauce fromagère.",
        "Rouler les tortillas et les griller 3 à 4 minutes de chaque côté à la poêle, jusqu'à ce qu'elles soient dorées."
      ] },
    { id: "d457", name: "MugCookie", tags: ["seizemay", "dessert", "gouter", "rapide", "vegetarien"], minutes: 5,
      tip: "Recette de SeizeMay, 247 433 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 mugs (1 par personne), à ajuster. Beurre, cassonade, œuf, farine et chocolat noir, 1 minute 30 au micro-ondes.",
      ingredients: [
        ing("Beurre", 200, "g"), ing("Cassonade", 200, "g"), ing("Œufs", 5, "piece"), ing("Farine", 300, "g"), ing("Chocolat noir", 250, "g")
      ],
      steps: [
        "Faire fondre le beurre 30 secondes au micro-ondes.",
        "Dans une grande mug, mélanger le beurre fondu, la cassonade et l'œuf.",
        "Ajouter la farine et le chocolat noir coupé en morceaux, puis mélanger.",
        "Cuire 1 minute 30 au micro-ondes à puissance maximale, puis laisser tiédir 1 minute avant de manger."
      ] },
    { id: "d458", name: "Cheddar beef pan", tags: ["seizemay", "fromage"], minutes: 35,
      tip: "Recette de SeizeMay, 224 568 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Petits pains de pâte à pizza farcis bœuf-oignon-cheddar, dorés à la poêle.",
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Viande hachée de bœuf", 600, "g"), ing("Oignons", 1, "piece"), ing("Cheddar râpé", 250, "g")
      ],
      steps: [
        "Émincer l'oignon et le faire revenir à la poêle, puis ajouter la viande hachée et cuire jusqu'à ce qu'elle soit dorée.",
        "Étaler la pâte à pizza et la couper en petits carrés ou en disques.",
        "Garnir chaque morceau de viande-oignon et de cheddar, puis refermer en petits pains.",
        "Dorer les petits pains 2 à 3 minutes de chaque côté à la poêle avec un peu d'huile, puis couvrir 5 minutes à feu doux pour que le fromage fonde."
      ] },
    { id: "d459", name: "Pain pizza poulet cheddar", tags: ["seizemay", "fromage"], minutes: 45,
      tip: "Recette de SeizeMay, 219 167 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Poulet curry-paprika crémeux et cheddar en chausson de pâte à pizza.",
      ingredients: [
        ing("Pâte à pizza", 2, "rouleau"), ing("Filets de poulet", 600, "g"), ing("Curry", 15, "g"), ing("Paprika", 10, "g"), ing("Crème fraîche", 150, "ml"), ing("Cheddar râpé", 250, "g")
      ],
      steps: [
        "Couper les filets de poulet en morceaux et les faire revenir à la poêle avec le curry et le paprika.",
        "Ajouter la crème fraîche, saler, poivrer et laisser épaissir 2 à 3 minutes.",
        "Étaler la pâte à pizza, garnir de poulet crémeux et de cheddar, puis refermer en chausson.",
        "Cuire 15 à 20 minutes au four à 200 °C, jusqu'à ce que la pâte soit dorée."
      ] },
    { id: "d460", name: "Bowlcake cookie", tags: ["seizemay", "dessert", "petit-dejeuner", "rapide", "vegetarien"], minutes: 5,
      tip: "Recette de SeizeMay, 199 837 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 bols (1 par personne), à ajuster. Skyr, œuf, beurre de cacahuète et chocolat, 2 minutes au micro-ondes.",
      ingredients: [
        ing("Skyr", 500, "g"), ing("Œufs", 5, "piece"), ing("Beurre de cacahuète", 100, "g"), ing("Chocolat noir", 100, "g")
      ],
      steps: [
        "Mélanger le skyr et l'œuf dans un bol.",
        "Ajouter le beurre de cacahuète et le chocolat noir coupé en morceaux, puis mélanger.",
        "Cuire 2 minutes au micro-ondes à puissance maximale.",
        "Laisser tiédir 1 minute avant de manger."
      ] },
    { id: "d461", name: "Tacos tenders", tags: ["seizemay", "rapide", "fromage"], minutes: 20,
      tip: "Recette de SeizeMay, 185 534 likes. SeizeMay ne donne pas de quantités dans ses vidéos : quantités indicatives pour 5 personnes, à ajuster. Tenders, frites, cheddar et sauce entre 2 tortillas, 3 à 4 minutes de chaque côté à la poêle.",
      ingredients: [
        ing("Tortillas", 10, "piece"), ing("Tenders de poulet", 12, "piece"), ing("Frites surgelées", 500, "g"), ing("Cheddar râpé", 200, "g"), ing("Sauce fromagère", 100, "ml")
      ],
      steps: [
        "Cuire les tenders de poulet au four ou à la friteuse selon le paquet.",
        "Cuire les frites selon le paquet.",
        "Réchauffer les tortillas, puis les garnir de tenders, de frites, de cheddar et de sauce fromagère.",
        "Plier les tortillas et les griller 3 à 4 minutes de chaque côté à la poêle, jusqu'à ce qu'elles soient dorées et croustillantes."
      ] },
    { id: "d462", name: "Cola maison", tags: ["boisson", "avance", "vegetarien", "pas-cher"], minutes: 45,
      tip: "Sirop façon Happy Cook, à allonger d'eau gazeuse ou de limonade : environ 10 verres. Le sirop se garde 1 mois au frais. Moins sucré qu'un soda du commerce, avec plus de saveur. Source : facebook.com/reel/1200526289008107/",
      ingredients: [
        ing("Cassonade", 30, "g"), ing("Eau", 150, "ml"), ing("Oranges", 2, "piece"), ing("Citron", 1, "piece"), ing("Citron vert", 1, "piece"), ing("Badiane", 1, "piece"), ing("Coriandre en grains", 1, "g"), ing("Poivre noir", 1, "g"), ing("Bâton de cannelle", 1, "piece"), ing("Noix de muscade", 1, "g"), ing("Eau gazeuse", 1000, "ml")
      ],
      steps: [
        "Faire un caramel à sec avec la cassonade dans une casserole.",
        "Quand il a pris une belle couleur, verser l'eau et laisser réduire 5 minutes.",
        "Ajouter les zestes d'orange, de citron et de citron vert, le bâton de cannelle, la badiane, la coriandre et le poivre. Laisser réduire une quinzaine de minutes.",
        "Ajouter les quartiers d'agrumes et la noix de muscade râpée, puis laisser encore réduire 15 minutes.",
        "Filtrer au chinois en pressant bien à la cuillère pour récupérer tout le sirop.",
        "Laisser refroidir, mettre en bouteille et garder au frais. Servir sur glaçons, allongé d'eau gazeuse ou de limonade."
      ] },
    { id: "d463", name: "Sirop de grenadine maison", tags: ["boisson", "avance", "vegetarien", "pas-cher"], minutes: 40,
      tip: "Environ 60 cl de sirop (≈ 12 verres), à diluer avec 4 à 5 fois son volume d'eau ou d'eau gazeuse. Sans colorant, se garde plusieurs semaines au frais. Source : cuisineculinaire.com/sirop-de-grenadine-maison-sirop-de-grenade",
      ingredients: [
        ing("Grenades", 3, "piece"), ing("Sucre", 250, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Égrener les grenades, mixer les grains au blender, puis filtrer à la passoire fine pour récupérer environ 500 ml de jus.",
        "Verser le jus dans une casserole à fond épais avec le sucre et le jus du citron.",
        "Porter à ébullition, puis baisser le feu et laisser cuire environ 30 minutes en remuant de temps en temps, jusqu'à consistance de sirop.",
        "Écumer, laisser refroidir, puis verser dans une bouteille propre et garder au frais."
      ] },
    { id: "d464", name: "Sirop de menthe maison", tags: ["boisson", "avance", "vegetarien", "pas-cher"], minutes: 25,
      tip: "Environ 60 cl de sirop (≈ 12 verres), à diluer avec 4 à 5 fois son volume d'eau ou d'eau gazeuse. Laisser refroidir 1 h puis reposer 12 h au frais avant de filtrer. Se garde plusieurs semaines au frais. Source : cuisineaz.com/recettes/sirop-de-menthe-maison-123010.aspx",
      ingredients: [
        ing("Menthe fraîche", 2, "bouquet"), ing("Eau", 400, "ml"), ing("Sucre", 400, "g")
      ],
      steps: [
        "Porter le sucre et l'eau à ébullition dans une casserole et laisser frémir 5 minutes.",
        "Laver la menthe, effeuiller et ciseler grossièrement les feuilles, puis les ajouter au sirop et mélanger.",
        "Laisser refroidir 1 heure à température ambiante, puis mettre au réfrigérateur 12 heures.",
        "Filtrer au tamis en pressant bien les feuilles avec une cuillère en bois, puis mettre en bouteille et garder au frais."
      ] },
    { id: "d465", name: "Sirop de framboise maison", tags: ["boisson", "avance", "vegetarien"], minutes: 25,
      tip: "Environ 50 cl de sirop (≈ 10 verres), à diluer avec 4 à 5 fois son volume d'eau ou d'eau gazeuse. Le jus de citron aide à la conservation. Se garde plusieurs semaines au frais. Source : promessedefleurs.com/conseil-plantes-jardin/tutoriel/comment-faire-sirop-framboise-maison",
      ingredients: [
        ing("Framboises", 500, "g"), ing("Sucre", 250, "g"), ing("Eau", 250, "ml"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Stériliser une bouteille en la plongeant quelques minutes dans l'eau bouillante.",
        "Chauffer les framboises avec l'eau à feu doux environ 10 minutes, puis les écraser à la cuillère en bois.",
        "Filtrer à la passoire très fine ou au torchon propre en pressant bien pour extraire tout le jus.",
        "Remettre le jus dans la casserole avec le sucre et le jus du citron, puis chauffer à feu doux jusqu'à ce que le sucre soit dissous et que le sirop épaississe un peu.",
        "Laisser refroidir, verser dans la bouteille et garder au frais."
      ] },
    { id: "d466", name: "Sirop de fraise maison", tags: ["boisson", "avance", "vegetarien"], minutes: 25,
      tip: "Environ 60 cl de sirop (≈ 12 verres), à diluer avec 4 à 5 fois son volume d'eau plate ou gazeuse. La macération des fraises se fait la veille. Se garde plusieurs semaines au frais. Source : cuisine.journaldesfemmes.fr/recette/3103921-sirop-de-fraise-maison-la-recette-traditionnelle",
      ingredients: [
        ing("Fraises", 500, "g"), ing("Sucre", 400, "g"), ing("Citron", 1, "piece"), ing("Eau", 100, "ml")
      ],
      steps: [
        "La veille : laver et équeuter les fraises, les couper en morceaux et les mettre dans un saladier avec l'eau et le jus du citron. Réserver au frais toute la nuit.",
        "Le lendemain : verser le contenu du saladier dans une casserole, porter à ébullition et laisser mijoter 5 minutes.",
        "Mixer au blender, puis passer au tamis pour retirer les pépins.",
        "Ajouter le sucre, laisser fondre, puis porter à ébullition et laisser cuire à feu doux 10 minutes, jusqu'à consistance de sirop.",
        "Écumer, verser dans une bouteille propre, laisser refroidir et garder au frais."
      ] },
    { id: "d467", name: "Limonade rose framboise-menthe", tags: ["boisson", "vegetarien", "rapide", "pas-cher"], minutes: 20,
      tip: "Pour environ 1,5 litre (≈ 6 grands verres). Le bicarbonate et la pincée de sel adoucissent l'acidité du citron. Remplacer l'eau gazeuse par de l'eau plate si tu préfères. Source : chocolat-et-scoubidou.com/cuisiner/limonade-rose",
      ingredients: [
        ing("Citron", 7, "piece"), ing("Eau", 250, "ml"), ing("Sucre", 125, "g"), ing("Bicarbonate de soude", 1, "pincee"), ing("Framboises", 125, "g"), ing("Menthe fraîche", 1, "bouquet"), ing("Eau gazeuse", 1000, "ml")
      ],
      steps: [
        "Laver les citrons. Prélever les zestes de 6 citrons avec un économe, sans la peau blanche.",
        "Dans une casserole, chauffer 250 ml d'eau avec les zestes, le sucre, le bicarbonate et une pincée de sel jusqu'à dissolution. Laisser infuser 10 minutes hors du feu, puis filtrer et laisser refroidir.",
        "Presser les 6 citrons et verser le jus dans un grand pichet. Ajouter le sirop refroidi, les framboises et les feuilles de menthe.",
        "Ajouter l'eau gazeuse très froide, des glaçons et des tranches du dernier citron, puis mélanger et servir."
      ] },
    { id: "d468", name: "Vin de noix maison", tags: ["boisson", "avance"], minutes: 30,
      tip: "Avec alcool. À préparer fin juin, quand les noix vertes sont encore tendres. Pour 1 litre (≈ 20 petits verres). Laisser macérer au moins 3 mois au frais et à l'abri de la lumière, en secouant le bocal tous les 3 à 4 jours, puis filtrer et mettre en bouteille. Se bonifie en vieillissant. Source : celiadreams.be/article-du-blog/recettes/recette-traditionnelle-vin-noix-aperitif-artisanal-maison",
      ingredients: [
        ing("Noix vertes", 4, "piece"), ing("Sucre", 250, "g"), ing("Vin rouge", 750, "ml"), ing("Eau-de-vie", 125, "ml"), ing("Cannelle", 1, "g"), ing("Clou de girofle", 0.5, "g"), ing("Gousse de vanille", 1, "piece")
      ],
      steps: [
        "Laver les noix vertes et les concasser au marteau (ou les couper en 4), puis les mettre dans un bocal en verre d'un litre.",
        "Ajouter le sucre, la cannelle, le clou de girofle et la gousse de vanille.",
        "Verser le vin rouge et l'eau-de-vie, puis fermer hermétiquement le bocal.",
        "Laisser macérer au moins 3 mois au frais et à l'abri de la lumière, en secouant le bocal tous les 3 à 4 jours.",
        "Filtrer au chinois ou à l'étamine, mettre en bouteille et servir frais à l'apéritif."
      ] },
    { id: "d469", name: "Vin de cerise", tags: ["boisson", "avance"], minutes: 30,
      tip: "Avec alcool. Cueillir les feuilles de cerise juste avant que les cerises ne deviennent rouges. Pour environ 2,5 litres (≈ 30 petits verres). Laisser macérer au moins 60 jours en remuant tous les 3 à 4 jours, puis filtrer et mettre en bouteille. Source : cuisine.journaldesfemmes.fr/recette/146531-vin-de-cerise",
      ingredients: [
        ing("Feuilles de cerise", 125, "piece"), ing("Vin rouge", 1000, "ml"), ing("Vin blanc", 1000, "ml"), ing("Sucre", 400, "g"), ing("Eau-de-vie", 200, "ml"), ing("Gousse de vanille", 1, "piece"), ing("Bâton de cannelle", 1, "piece")
      ],
      steps: [
        "Cueillir les feuilles de cerise juste avant que les cerises ne deviennent rouges, les laver et les essuyer.",
        "Mettre tous les ingrédients dans un grand bocal ou une topine, puis fermer.",
        "Remuer tous les 3 à 4 jours et laisser macérer au moins 60 jours, à l'abri de la lumière.",
        "Filtrer et mettre en bouteille. Servir frais."
      ] },
    { id: "d470", name: "Galette des rois à la frangipane", tags: ["galette-des-rois", "dessert", "gouter", "vegetarien"], minutes: 60,
      tip: "Recette de Mum etc., quantités pour 8 parts ramenées à 5. La frangipane, c'est la crème d'amande mélangée à la crème pâtissière : plus moelleuse. Pour parfumer, ajouter 1 c. à soupe de rhum ambré ou quelques gouttes d'extrait d'amande amère dans la crème. Se garde 2 jours, 10 minutes au four à 150 °C pour retrouver le croustillant. Source : mumetc.com/galette-rois-recettes-frangipane-brioche",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Beurre", 60, "g"), ing("Sucre", 75, "g"), ing("Poudre d'amandes", 60, "g"), ing("Lait", 100, "ml"), ing("Fécule de maïs", 6, "g"), ing("Œufs", 3, "piece")
      ],
      steps: [
        "La crème pâtissière : faire chauffer le lait. Dans un bol, fouetter un jaune d'œuf avec 15 g de sucre et la fécule. Verser le lait chaud dessus en mélangeant, remettre le tout dans la casserole et fouetter 1 à 2 minutes sur feu doux, jusqu'à ce que la crème épaississe. Laisser refroidir filmée au contact.",
        "La crème d'amande : fouetter le beurre mou avec le reste de sucre, ajouter la poudre d'amandes, puis un œuf.",
        "Mélanger la crème d'amande avec la crème pâtissière refroidie.",
        "Dérouler une pâte sur une plaque couverte de papier cuisson. Étaler la frangipane en laissant 3 cm libres sur le bord. Cacher la fève près du bord, pas au centre. Mouiller le bord au pinceau, poser la seconde pâte et souder en appuyant avec les doigts.",
        "Badigeonner de dorure (le dernier jaune d'œuf mélangé à 1 c. à soupe de lait), dessiner des motifs au dos d'un couteau sans percer la pâte, et faire un petit trou au centre pour la vapeur.",
        "Laisser reposer 30 minutes au réfrigérateur, puis redorer juste avant d'enfourner.",
        "Préchauffer le four à 200 °C. Enfourner, baisser à 180 °C et cuire 30 à 35 minutes, jusqu'à ce que la galette soit bien dorée."
      ] },
    { id: "d471", name: "Galette des rois briochée aux cerises confites", tags: ["galette-des-rois", "gouter", "avance", "vegetarien"], minutes: 65,
      tip: "Recette d'Amour de cuisine, quantités pour 12 parts ramenées à 5. Pâte préparée la veille et reposée toute la nuit, puis longue levée : c'est ce qui la rend aérée. Moule à cheminée (savarin) de 22 cm, beurré et fariné. Avec de la levure fraîche, compter le double. Se garde 2 jours. Source : amourdecuisine.fr/article-galette-des-rois-briochee.html",
      ingredients: [
        ing("Farine", 250, "g"), ing("Levure boulangère", 1, "sachet"), ing("Levure chimique", 1, "pincee"), ing("Sucre", 50, "g"), ing("Œufs", 3, "piece"), ing("Eau", 20, "ml"), ing("Eau de fleur d'oranger", 15, "ml"), ing("Beurre", 40, "g"), ing("Perles de sucre", 30, "g"), ing("Bigarreaux confits", 80, "g"), ing("Lait", 10, "ml")
      ],
      steps: [
        "La veille : mélanger la farine, la levure boulangère, la levure chimique, le sucre et une pincée de sel.",
        "Ajouter l'eau tiède et l'eau de fleur d'oranger, puis les œufs un par un, en ramassant la pâte après chaque œuf.",
        "Pétrir en ajoutant le beurre par petits morceaux, en attendant que chaque morceau soit absorbé avant d'ajouter le suivant.",
        "Couvrir d'un linge propre et laisser reposer toute la nuit dans une pièce entre 23 et 25 °C.",
        "Le lendemain : dégazer la pâte, la plier, puis former une couronne avec un trou au milieu et la déposer dans un moule à cheminée de 22 cm beurré et fariné.",
        "Laisser lever encore environ 6 heures en hiver, jusqu'à ce que la pâte ait bien gonflé.",
        "Préchauffer le four à 180 °C. Badigeonner la couronne du mélange jaune d'œuf, lait et une pincée de vanille, puis parsemer de perles de sucre et de morceaux de cerises confites.",
        "Cuire 20 à 25 minutes en surveillant la fin de cuisson. Glisser la fève dans la brioche si tu en as une."
      ] },
    { id: "d472", name: "Galette des rois chocolat-poires", tags: ["galette-des-rois", "dessert", "gouter", "vegetarien"], minutes: 55,
      tip: "Recette de Mum etc., quantités pour 8 parts ramenées à 5. Pas de crème pâtissière : la plus simple, à faire avec les enfants. Bien égoutter les poires pour ne pas détremper la pâte. Source : mumetc.com/galette-rois-recettes-frangipane-brioche",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Beurre", 50, "g"), ing("Sucre", 50, "g"), ing("Poudre d'amandes", 50, "g"), ing("Chocolat noir", 50, "g"), ing("Poires", 2, "piece"), ing("Œufs", 2, "piece"), ing("Lait", 15, "ml")
      ],
      steps: [
        "Faire fondre le chocolat au bain-marie ou au micro-ondes, par tranches de 30 secondes. Laisser tiédir.",
        "Fouetter le beurre mou avec le sucre, ajouter la poudre d'amandes, les œufs un par un, puis le chocolat fondu.",
        "Éplucher les poires et les couper en fines lamelles. Si elles sont au sirop, bien les sécher sur du papier absorbant.",
        "Étaler la crème sur la première pâte en laissant 3 cm libres sur le bord, puis disposer les lamelles de poire en rosace et cacher la fève près du bord. Mouiller le bord, poser la seconde pâte et bien souder.",
        "Badigeonner de dorure (un jaune d'œuf mélangé à 1 c. à soupe de lait), dessiner des motifs et faire un petit trou au centre.",
        "Laisser 30 minutes au frais, puis cuire 30 à 35 minutes au four : 200 °C au début, puis 180 °C."
      ] },
    { id: "d473", name: "Galette des rois pomme-caramel au beurre salé", tags: ["galette-des-rois", "dessert", "gouter", "vegetarien"], minutes: 60,
      tip: "Recette de Mum etc., quantités pour 8 parts ramenées à 5. Une pincée de fleur de sel sur le caramel et c'est parfait. Source : mumetc.com/galette-rois-recettes-frangipane-brioche",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Pommes", 2, "piece"), ing("Beurre", 55, "g"), ing("Sucre", 60, "g"), ing("Caramel au beurre salé", 40, "g"), ing("Poudre d'amandes", 40, "g"), ing("Œufs", 2, "piece"), ing("Lait", 15, "ml")
      ],
      steps: [
        "Éplucher les pommes et les couper en petits dés. Les faire dorer 8 minutes à la poêle avec 15 g de beurre et 20 g de sucre, jusqu'à ce qu'elles soient tendres et caramélisées. Laisser refroidir complètement, puis égoutter : le jus ramollirait la pâte.",
        "Crème d'amande : fouetter le reste de beurre mou avec le reste de sucre, ajouter la poudre d'amandes, puis un œuf.",
        "Étaler la crème d'amande sur la première pâte en laissant 3 cm libres sur le bord. Répartir les pommes, puis le caramel en filet. Cacher la fève près du bord, mouiller le bord, poser la seconde pâte et bien souder.",
        "Badigeonner de dorure (le dernier jaune d'œuf mélangé à 1 c. à soupe de lait), dessiner des motifs, faire un petit trou au centre, puis laisser 30 minutes au frais.",
        "Cuire 30 à 35 minutes au four : 200 °C au début, puis 180 °C, jusqu'à ce que la galette soit bien dorée."
      ] },
    { id: "d474", name: "Galette des rois aux pommes compotées", tags: ["galette-des-rois", "dessert", "gouter", "vegetarien"], minutes: 55,
      tip: "Recette du Télégramme, quantités pour 6 personnes ramenées à 5. Utiliser une garniture bien froide et ne pas dorer la tranche pour que la galette ne s'ouvre pas. 2 œufs entiers et 2 jaunes : le surplus de blancs peut servir en omelette. Source : letelegramme.fr/culture-loisirs/recettes/galette-des-rois-4-idees-de-recettes-frangipane-chocolat-pomme-fruits-confits-mousse-7186595.php",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Pommes", 3, "piece"), ing("Beurre", 20, "g"), ing("Cassonade", 80, "g"), ing("Cannelle", 1, "g"), ing("Eau", 200, "ml"), ing("Œufs", 4, "piece"), ing("Sucre glace", 30, "g")
      ],
      steps: [
        "La compotée : éplucher et couper les pommes en petits dés, puis les faire revenir dans une casserole avec le beurre. Ajouter 40 g de cassonade, la cannelle et l'eau. Couvrir et laisser compoter 20 minutes en remuant de temps en temps, puis bien égoutter.",
        "Fouetter 2 œufs entiers avec le reste de cassonade jusqu'à ce que le mélange blanchisse. Incorporer la compotée et laisser refroidir complètement.",
        "Préchauffer le four à 190 °C. Dérouler une pâte sur une plaque, étaler la garniture en laissant 1,5 cm de bordure libre et glisser la fève. Humidifier les bords avec un jaune d'œuf, poser la seconde pâte et souder tout le tour avec les doigts.",
        "Dessiner des motifs de feuilles avec la pointe d'un couteau et badigeonner le dessus avec le reste de jaune d'œuf, sans faire couler sur la tranche.",
        "Enfourner 30 minutes à 190 °C, saupoudrer de sucre glace et remettre 5 minutes au four pour faire briller."
      ] },
    { id: "d475", name: "Galette des rois framboises", tags: ["galette-des-rois", "dessert", "gouter", "vegetarien"], minutes: 35,
      tip: "Recette d'Ôdélices, quantités pour 8 personnes ramenées à 5. Les framboises surgelées s'ajoutent sans décongélation. Attention : c'est une crème d'amande simple, sans crème pâtissière. Se réchauffe 10 minutes au four à 150 °C. Source : odelices.ouest-france.fr/recette/galette-des-rois-a-la-frangipane-et-aux-framboises-r929/",
      ingredients: [
        ing("Pâte feuilletée", 2, "rouleau"), ing("Beurre", 45, "g"), ing("Sucre", 60, "g"), ing("Poudre d'amandes", 80, "g"), ing("Farine", 10, "g"), ing("Framboises", 80, "g"), ing("Œufs", 2, "piece")
      ],
      steps: [
        "Mélanger le beurre mou et le sucre jusqu'à consistance de pommade. Incorporer un œuf battu, la poudre d'amandes et la farine.",
        "Étaler une pâte feuilletée sur une plaque. Répartir la crème d'amande en laissant un bord, ajouter la fève, puis les framboises surgelées sans les décongeler.",
        "Couvrir avec la seconde pâte, replier les deux bords pour bien les souder, puis dessiner des quadrillages au couteau.",
        "Badigeonner le dessus avec le jaune d'œuf battu avec 1 c. à soupe d'eau, puis enfourner 20 à 25 minutes à 180 °C. Servir tiède ou froid."
      ] },
    { id: "d476", name: "Confiture de fraises maison", tags: ["bocal", "avance", "vegetarien", "pas-cher"], minutes: 45,
      tip: "Pour 6 pots de 324 g environ. Recette Le Parfait, quantités pour 6 confituriers. Astuce de grand-mère : vérifier la prise en versant quelques gouttes sur une assiette froide, la confiture doit couler doucement. Mettre les pots à l'envers 1 minute après fermeture pour bien les fermer. Se garde 12 mois dans un endroit frais et sec. Source : leparfait.com/fr/blogs/recette/confiture-de-fraises",
      ingredients: [
        ing("Fraises", 1200, "g"), ing("Sucre gélifiant", 1000, "g"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Choisir des fraises bien mûres, les laver, retirer celles qui sont abîmées, les équeuter et les couper en morceaux.",
        "Presser le citron pour en extraire le jus.",
        "Mettre les fraises, le sucre gélifiant et le jus de citron dans une bassine à confiture, mélanger et laisser macérer quelques heures.",
        "Porter à ébullition et cuire 7 minutes à feu vif en remuant souvent (15 à 20 minutes avec du sucre ordinaire).",
        "Vérifier la cuisson en versant quelques gouttes sur une assiette froide : la confiture doit couler doucement.",
        "Écumer, verser sans attendre dans des pots propres et fermer. Mettre les pots à l'envers 1 minute, puis les remettre à l'endroit et laisser refroidir."
      ] },
    { id: "d477", name: "Tomates confites à l'huile d'olive", tags: ["bocal", "avance", "vegetarien"], minutes: 150,
      tip: "Pour 1 bocal. Recette de Cuisine Saine. Astuce de grand-mère : bien sécher les bocaux et recouvrir les tomates d'huile d'olive jusqu'au bord, sans laisser d'air, pour qu'elles se gardent plus longtemps. À conserver au réfrigérateur. Source : cuisine-saine.fr/recettes-bocaux/recettes-bocaux-conserve-de-tomate-confite",
      ingredients: [
        ing("Tomates", 1000, "g"), ing("Ail", 4, "gousse"), ing("Thym frais", 1, "bouquet"), ing("Laurier", 2, "piece"), ing("Huile d'olive", 300, "ml"), ing("Persil frais", 1, "bouquet")
      ],
      steps: [
        "Préchauffer le four à 120 °C. Laver et essuyer les tomates, les couper en 4 et retirer les graines si elles sont très juteuses.",
        "Disposer les quartiers côté peau sur une plaque recouverte de papier cuisson, sans les superposer. Saler légèrement.",
        "Éplucher et émincer l'ail, le répartir sur les tomates avec le thym et le laurier, puis arroser d'un filet d'huile d'olive.",
        "Enfourner 2 heures : les tomates doivent être fondantes et légèrement caramélisées, sans noircir.",
        "Laisser refroidir. Ranger les tomates dans un bocal propre et ébouillanté, recouvrir entièrement d'huile d'olive, fermer et placer au réfrigérateur.",
        "Ajouter le persil ciselé au moment de servir."
      ] },
    { id: "d478", name: "Poires au sirop", tags: ["bocal", "dessert", "avance", "vegetarien"], minutes: 70,
      tip: "Pour 2 bocaux de 750 ml. Recette de Cuisine Saine. Astuce de grand-mère : plonger les poires épluchées dans de l'eau citronnée pour qu'elles ne noircissent pas. Stériliser les bocaux 45 minutes dans une cocotte d'eau bouillante, calés avec un torchon. Se garde 12 mois dans un endroit frais et sec. Source : cuisine-saine.fr/recettes-bocaux/recettes-bocaux-conserve-de-poire-au-sirop",
      ingredients: [
        ing("Poires", 1000, "g"), ing("Sucre", 300, "g"), ing("Eau", 1000, "ml"), ing("Gousse de vanille", 2, "piece"), ing("Citron", 1, "piece")
      ],
      steps: [
        "Laver les bocaux, les ébouillanter et les laisser sécher à l'air libre. Mettre des joints neufs.",
        "Préparer le sirop : verser le sucre et l'eau dans une casserole et porter à ébullition.",
        "Éplucher les poires, les couper en 4 et retirer les pépins. Les citronner pour qu'elles ne noircissent pas.",
        "Ranger les quartiers dans les bocaux. Ajouter une demi-gousse de vanille par bocal.",
        "Verser le sirop chaud sur les poires jusqu'à 2 cm du bord, puis fermer aussitôt.",
        "Déposer les bocaux dans une grande cocotte, recouvrir d'eau et caler avec un torchon. Porter à ébullition 45 minutes, laisser refroidir dans la cocotte avant de sortir les bocaux."
      ] },
    { id: "d479", name: "Pickles de légumes maison", tags: ["bocal", "avance", "vegetarien"], minutes: 40,
      tip: "Pour 3 bocaux de 750 ml environ. Recette du Fournil d'Ermont. Astuce de grand-mère : bien essuyer les légumes et les bocaux, et laisser 2 cm d'air en haut du bocal. Attendre 2 à 3 jours avant de goûter. Après ouverture, se garde plusieurs semaines au frais. Source : lefournildermont.fr/recettes/comment-faire-des-pickles-de-legumes-maison",
      ingredients: [
        ing("Carottes", 300, "g"), ing("Concombre", 300, "g"), ing("Radis", 300, "g"), ing("Chou-fleur", 300, "g"), ing("Vinaigre de cidre", 500, "ml"), ing("Eau", 500, "ml"), ing("Sucre", 40, "g"), ing("Ail", 3, "gousse"), ing("Graines de moutarde", 6, "g"), ing("Poivre noir", 6, "g"), ing("Laurier", 3, "piece"), ing("Aneth frais", 1, "bouquet")
      ],
      steps: [
        "Laver les légumes et les couper en bâtonnets ou en petits bouquets. Laver les bocaux et les ébouillanter.",
        "Répartir l'ail, les graines de moutarde, le poivre, le laurier et l'aneth dans les bocaux, puis serrer les légumes dedans en laissant 2 cm en haut.",
        "Porter à ébullition le vinaigre de cidre, l'eau, le sucre et une pincée de sel.",
        "Verser le liquide bouillant sur les légumes jusqu'à 1 cm du bord, fermer les bocaux et laisser refroidir complètement.",
        "Mettre au frais et attendre 2 à 3 jours avant de déguster."
      ] },
    { id: "d480", name: "Sauce tomate en bocaux", tags: ["bocal", "sauce", "avance", "vegetarien", "pas-cher"], minutes: 130,
      tip: "Pour 5 bocaux de 500 ml (environ 2,5 litres). Recette de Cuisine Saine. Astuce de grand-mère : ajouter 1 c. à soupe de jus de citron par bocal, l'acidité protège la sauce. Stériliser les bocaux 35 minutes dans une grande cocotte d'eau bouillante. Source : cuisine-saine.fr/recettes-bocaux/conserves-sauce-tomate-maison",
      ingredients: [
        ing("Tomates", 5000, "g"), ing("Ail", 3, "gousse"), ing("Oignons", 1, "piece"), ing("Laurier", 2, "piece"), ing("Origan", 2, "g"), ing("Sucre", 10, "g"), ing("Citron", 2, "piece")
      ],
      steps: [
        "Laver les tomates, retirer les pédoncules et les couper en morceaux. Éplucher et hacher finement l'oignon et l'ail.",
        "Mettre les tomates dans une grande marmite et chauffer à feu moyen jusqu'à ce qu'elles rendent leur jus, en remuant.",
        "Ajouter l'ail, l'oignon, le laurier, l'origan, le sel et le sucre. Laisser mijoter 45 à 60 minutes à découvert en remuant régulièrement : la sauce doit réduire de moitié et napper la cuillère.",
        "Ajouter le sucre si les tomates sont très acides, puis mixer ou passer au moulin à légumes.",
        "Verser 1 c. à soupe de jus de citron dans chaque bocal propre, puis remplir de sauce brûlante jusqu'à 2 cm du bord. Essuyer les bords et fermer.",
        "Déposer les bocaux dans une grande cocotte d'eau, caler avec un torchon et stériliser 35 minutes à partir de l'ébullition. Laisser refroidir dans la cocotte."
      ] },
    { id: "d481", name: "Chutney de tomates vertes", tags: ["bocal", "avance", "vegetarien"], minutes: 90,
      tip: "Pour 4 à 5 bocaux de 350 ml. Recette de la Ferme de Lezavarn. Astuce de grand-mère : saler les tomates coupées 30 minutes dans une passoire pour qu'elles rendent leur eau, le chutney sera moins liquide. Le vinaigre de cidre est indispensable : c'est lui qui permet de garder les bocaux. Se garde jusqu'à 12 mois, fermé, à l'abri de la lumière. Source : fermedelezavarn.com/recettes/chutney-tomates-vertes-fin-saison-bocaux",
      ingredients: [
        ing("Tomates vertes", 1500, "g"), ing("Oignons", 2, "piece"), ing("Pommes", 2, "piece"), ing("Raisins secs", 150, "g"), ing("Cassonade", 280, "g"), ing("Vinaigre de cidre", 300, "ml"), ing("Gingembre", 5, "g"), ing("Graines de moutarde", 3, "g"), ing("Curcuma", 2, "g"), ing("Piment d'Espelette", 1, "pincee")
      ],
      steps: [
        "Laver les tomates vertes, retirer les pédoncules et les couper en dés. Les mettre dans une passoire, les saler et laisser dégorger 30 minutes.",
        "Éplucher et émincer les oignons. Éplucher les pommes et les couper en petits dés.",
        "Mettre tous les ingrédients dans une grande casserole : tomates, oignons, pommes, raisins secs, cassonade, vinaigre de cidre, gingembre râpé, graines de moutarde, curcuma, sel et une pincée de piment d'Espelette.",
        "Porter à ébullition, puis laisser cuire 45 à 60 minutes à feu doux en remuant de temps en temps, jusqu'à ce que le chutney épaississe.",
        "Verser bouillant dans des bocaux propres et fermer. Se garde jusqu'à 12 mois, fermé, à l'abri de la lumière."
      ] },
    { id: "d482", name: "Cornichons au vinaigre de grand-mère", tags: ["bocal", "avance", "vegetarien", "pas-cher"], minutes: 60,
      tip: "Pour 2 bocaux de 1 litre. Recette de Cave Larégnère, à la manière des cornichons de grand-mère. Astuce de grand-mère : frotter les cornichons avec un coin de torchon pour enlever le duvet, puis les laisser dégorger 24 heures dans le gros sel. Attendre 1 mois avant de goûter. Se garde plusieurs mois au frais. Source : cavelaregnere.com/blogs/recettes-de-cuisine/cornichons-maison-recette",
      ingredients: [
        ing("Cornichons frais", 1000, "g"), ing("Vinaigre blanc", 1000, "ml"), ing("Oignons", 3, "piece"), ing("Ail", 2, "gousse"), ing("Estragon frais", 1, "bouquet"), ing("Poivre noir", 4, "g"), ing("Graines de moutarde", 4, "g"), ing("Clou de girofle", 4, "g"), ing("Laurier", 2, "piece")
      ],
      steps: [
        "Laver et frotter les cornichons dans un torchon pour retirer le duvet, puis couper le bout de la tige.",
        "Les mélanger avec le gros sel dans un saladier et laisser dégorger 24 heures au frais.",
        "Égoutter, rincer à l'eau froide et essuyer les cornichons.",
        "Laver les bocaux. Répartir dans chaque bocal l'ail, les oignons, l'estragon, le poivre, les graines de moutarde, le clou de girofle et le laurier, puis serrer les cornichons debout.",
        "Verser le vinaigre blanc bouillant jusqu'à 2 cm du bord, fermer les bocaux et laisser refroidir.",
        "Attendre au moins 1 mois au frais avant de goûter."
      ] },
    { id: "d483", name: "Confiture de figues de ma grand-mère", tags: ["bocal", "dessert", "avance", "vegetarien"], minutes: 60,
      tip: "Pour 4 petits pots environ. Recette de ma grand-mère (CuisineAZ), quantités pour 6 personnes ramenées à 5. Astuce de grand-mère : la figue manque d'acidité, le jus de citron est indispensable pour que la confiture prenne. Laisser macérer 2 heures, idéalement une nuit. Vérifier la prise sur une assiette froide. Source : cuisineaz.com/recettes/confiture-de-figues-la-recette-de-ma-grand-mere-120385.aspx",
      ingredients: [
        ing("Figues", 1250, "g"), ing("Sucre", 830, "g"), ing("Citron", 1, "piece"), ing("Gousse de vanille", 1, "piece")
      ],
      steps: [
        "Laver soigneusement les figues, ôter la queue puis les couper en quatre ou en huit selon leur taille.",
        "Mettre les figues dans une grande bassine à confiture avec le sucre, le jus de citron et la gousse de vanille fendue et grattée. Mélanger, couvrir et laisser reposer au frais 2 heures, idéalement une nuit.",
        "Porter à ébullition sur feu doux en mélangeant doucement, écumer si nécessaire, puis laisser cuire à petits bouillons environ 40 minutes en remuant souvent.",
        "Vérifier la consistance en déposant une goutte de confiture sur une assiette froide : elle doit figer rapidement.",
        "Écumer et verser dans des pots propres. Fermer, retourner 1 minute, puis remettre à l'endroit et laisser refroidir."
      ] },
    { id: "d484", name: "Compotée de poivrons rouges au poivre", tags: ["bocal", "avance", "vegetarien", "pas-cher"], minutes: 60,
      tip: "Pour 1 pot. Recette Elle à Table. Astuce de grand-mère : verser très chaud dans le pot et le retourner au moins 20 minutes, la chaleur fait le vide et le pot se garde au frais. Parfait avec du fromage ou une viande froide. Source : elle.fr/Elle-a-Table/Les-dossiers-de-la-redaction/News-de-la-redaction/Bocaux-conserve-3717520",
      ingredients: [
        ing("Poivrons", 350, "g"), ing("Sucre", 145, "g"), ing("Citron vert", 1, "piece"), ing("Eau", 60, "ml"), ing("Poivre noir", 2, "g")
      ],
      steps: [
        "Laver, épépiner et émincer finement les poivrons rouges.",
        "Porter à ébullition le sucre, le jus du citron vert et l'eau dans une casserole.",
        "Ajouter les poivrons et le poivre. Faire cuire 45 minutes à feu très doux, jusqu'à ce que les poivrons soient très tendres et confits.",
        "Verser la préparation très chaude dans un pot propre, fermer et retourner le pot au moins 20 minutes.",
        "Laisser refroidir et garder au frais."
      ] },
    { id: "d485", name: "Rillettes de sardines maison", tags: ["bocal", "avance", "proteines"], minutes: 60,
      tip: "Pour 3 petits pots environ. Recette Elle à Table. Astuce de grand-mère : bien fermer les pots et les stériliser 45 minutes dans une grande cocotte d'eau bouillante. Se garde plusieurs semaines au frais une fois ouvert. Source : elle.fr/Elle-a-Table/Les-dossiers-de-la-redaction/News-de-la-redaction/Bocaux-conserve-3717520",
      ingredients: [
        ing("Filets de sardine", 600, "g"), ing("Beurre", 100, "g"), ing("Citron vert", 2, "piece"), ing("Coriandre fraîche", 1, "bouquet"), ing("Piment d'Espelette", 1, "pincee")
      ],
      steps: [
        "Faire cuire les filets de sardine à la vapeur.",
        "Mixer la chair avec le beurre mou, le zeste et le jus des citrons verts, une pincée de piment et la coriandre ciselée.",
        "Répartir dans des petits pots propres, fermer et stériliser 45 minutes dans une grande cocotte d'eau bouillante.",
        "Laisser refroidir et garder au frais."
      ] },
    { id: "d486", name: "Betteraves marinées au vinaigre", tags: ["bocal", "avance", "vegetarien", "pas-cher"], minutes: 90,
      tip: "Pour 1 bocal de 1 litre. Recette de Cuisine Saine. Astuce de grand-mère : cuire les betteraves entières avec 2 cm de fanes et la racine, la peau se retire ensuite du bout des doigts et la betterave garde sa couleur. Ne pas réduire le vinaigre : c'est lui qui protège le bocal. Attendre au moins 2 jours avant de goûter. Source : cuisine-saine.fr/recettes-bocaux/comment-faire-des-conserves-de-betteraves-ou-des-bocaux-de-betteraves",
      ingredients: [
        ing("Betterave", 3, "piece"), ing("Vinaigre de cidre", 250, "ml"), ing("Eau", 90, "ml"), ing("Sucre de canne", 100, "g"), ing("Cumin", 2, "g"), ing("Poivre noir", 1, "g"), ing("Laurier", 1, "piece")
      ],
      steps: [
        "Laver et brosser les betteraves sans couper les fanes ni la racine. Les faire cuire 25 à 35 minutes à l'eau bouillante salée, jusqu'à ce qu'une pointe de couteau les traverse sans résistance.",
        "Les plonger dans l'eau froide, puis les éplucher : la peau se retire du bout des doigts. Garder les petites entières, couper les grosses en rondelles régulières.",
        "Préparer la saumure : porter à ébullition le vinaigre de cidre, l'eau, le sucre et le sel. Ajouter le cumin, le poivre et le laurier, puis laisser frémir 5 minutes.",
        "Remplir le bocal chaud avec les betteraves, sans tasser.",
        "Verser la saumure bouillante jusqu'à 2 cm du bord, fermer et laisser refroidir. Attendre au moins 2 jours avant de goûter."
      ] },
    { id: "d487", name: "Pêches au sirop de framboises", tags: ["bocal", "dessert", "avance", "vegetarien"], minutes: 45,
      tip: "Pour 2 bocaux environ. Recette Elle à Table. Astuce de grand-mère : ébouillanter les pêches 30 secondes puis les plonger dans l'eau froide, la peau s'enlève toute seule. Stériliser les pots 20 minutes dans l'eau bouillante. Source : elle.fr/Elle-a-Table/Les-dossiers-de-la-redaction/News-de-la-redaction/Bocaux-conserve-3717520",
      ingredients: [
        ing("Pêches", 6, "piece"), ing("Framboises", 300, "g"), ing("Eau", 500, "ml"), ing("Sucre", 250, "g")
      ],
      steps: [
        "Faire cuire les framboises 15 minutes dans l'eau à couvert, puis filtrer le jus.",
        "Ébouillanter les pêches 30 secondes, les plonger dans l'eau froide, les peler, les couper en quatre et retirer les noyaux.",
        "Disposer les quartiers de pêches dans des bocaux propres.",
        "Ajouter le sucre au jus de framboises et porter à ébullition, puis verser le sirop bouillant sur les pêches jusqu'à 2 cm du bord.",
        "Fermer les bocaux et les stériliser 20 minutes dans une cocotte d'eau bouillante. Laisser refroidir avant de ranger."
      ] }
  ];

  // Menus de fêtes : les recettes de chaque fête, avec leur place dans le menu.
  const FESTES = [
    { key: "noel", label: "Noël", desc: "Le menu du réveillon.", menu: [
      { role: "Entrée", dishId: "d93" },
      { role: "Plat", dishId: "d84" },
      { role: "Dessert", dishId: "d85" }
    ] },
    { key: "paques", label: "Pâques", desc: "Le déjeuner de Pâques.", menu: [
      { role: "Entrée", dishId: "d101" },
      { role: "Plat", dishId: "d86" },
      { role: "Dessert", dishId: "d87" }
    ] },
    { key: "anniversaire", label: "Anniversaire", desc: "Le menu des anniversaires.", menu: [
      { role: "Entrée", dishId: "d112" },
      { role: "Plat", dishId: "d88" },
      { role: "Dessert", dishId: "d89" }
    ] },
    { key: "galette-des-rois", label: "Galette des rois", desc: "La galette à partager.", menu: [
      { role: "Dessert", dishId: "d90" }
    ] },
    { key: "halloween", label: "Halloween", desc: "Le menu monstrueux.", menu: [
      { role: "Entrée", dishId: "d127" },
      { role: "Plat", dishId: "d91" },
      { role: "Dessert", dishId: "d92" }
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
  let pendingHistoryToast = 0;

  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function defaultWeek() {
    const week = {};
    DAYS.forEach(function (d) {
      week[d.key] = { midi: null, soir: null };
    });
    return week;
  }

  const STATE_VERSION = 37;

  function cloneDish(d) {
    return {
      id: d.id, name: d.name, tags: d.tags.slice(), minutes: d.minutes,
      tip: typeof d.tip === "string" ? d.tip : "",
      favorite: d.favorite === true,
      steps: d.steps.slice(),
      ingredients: d.ingredients.map(function (i) { return { name: i.name, qty: i.qty, unit: i.unit, rayon: i.rayon }; }),
      customImage: typeof d.customImage === "string" ? d.customImage : ""
    };
  }

  function defaultState() {
    return {
      version: STATE_VERSION,
      persons: DEFAULT_PERSONS,
      dishes: DEFAULT_DISHES.map(cloneDish),
      week: defaultWeek(),
      checked: {},
      have: {},
      kids: [],
      tab: "semaine",
      savedWeeks: [],
      plans: [{ id: "plan-main", name: "Ma semaine", week: defaultWeek() }],
      activePlanId: "plan-main",
      history: [],
      prices: {},
      rayonOrder: RAYONS.slice(),
      reminders: false,
      pantry: DEFAULT_PANTRY.slice(),
      extras: [],
      lastSeenWeek: isoWeekKey(new Date()),
      theme: "auto",
      textSize: "normal",
      weekView: "cards",
      posterZoom: 1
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
    else if (slot.type === "menu" && Array.isArray(slot.items)) {
      const items = slot.items.filter(function (it) { return it && typeof it.dishId === "string"; }).slice(0, 5).map(function (it) {
        return { role: String(it.role || "Recette").slice(0, 24), dishId: it.dishId };
      });
      if (items.length) {
        result = { type: "menu", items: items };
        const known = FESTES.find(function (f) { return f.key === slot.fete; });
        if (known) result.fete = known.key;
      }
    }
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

        const rawImage = typeof raw.customImage === "string" ? raw.customImage : "";
        const customImage = rawImage.indexOf("data:image/") === 0 && rawImage.length <= 600000 ? rawImage : "";
        clean.dishes.push({ id: id, name: name.slice(0, 80), tags: tags, minutes: minutes, tip: (typeof raw.tip === "string" ? raw.tip.trim().slice(0, 300) : ""), favorite: raw.favorite === true, steps: steps, ingredients: ings, imageId: (typeof raw.imageId === "string" && DISH_IMAGE_IDS[raw.imageId]) ? raw.imageId : "", customImage: customImage });
      });
    }

    clean.week = sanitizeWeek(data.week);

    const rawWeek = sanitizeWeek(data.week);
    clean.plans = [];
    if (Array.isArray(data.plans)) {
      const usedPlanIds = new Set();
      data.plans.forEach(function (raw, index) {
        if (!raw || typeof raw !== "object" || clean.plans.length >= 12) return;
        let id = typeof raw.id === "string" && raw.id ? raw.id : makeId() + "p" + index;
        while (usedPlanIds.has(id)) id = makeId() + "p" + index;
        usedPlanIds.add(id);
        const name = typeof raw.name === "string" && raw.name.trim() ? raw.name.trim().slice(0, 40) : "Semaine " + (clean.plans.length + 1);
        clean.plans.push({ id: id, name: name, week: sanitizeWeek(raw.week) });
      });
    }
    let activePlan = null;
    if (clean.plans.length > 0) {
      const rawActive = typeof data.activePlanId === "string" ? data.activePlanId : "";
      activePlan = clean.plans.find(function (p) { return p.id === rawActive; }) || clean.plans[0];
    } else {
      // Anciennes sauvegardes sans plusieurs semaines : la semaine en cours devient « Ma semaine ».
      activePlan = { id: "plan-main", name: "Ma semaine", week: rawWeek };
      clean.plans = [activePlan];
    }
    clean.activePlanId = activePlan.id;
    clean.week = cloneWeek(activePlan.week);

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

    clean.have = {};
    if (data.have && typeof data.have === "object") {
      Object.keys(data.have).forEach(function (k) {
        if (data.have[k] === true) clean.have[k] = true;
      });
    }

    clean.kids = [];
    if (Array.isArray(data.kids)) {
      const usedKidIds = new Set();
      data.kids.forEach(function (raw, index) {
        if (!raw || typeof raw !== "object" || clean.kids.length >= 12) return;
        const kname = typeof raw.name === "string" ? raw.name.trim().slice(0, 30) : "";
        if (!kname) return;
        let kidId = typeof raw.id === "string" && raw.id ? raw.id : makeId() + "k" + index;
        while (usedKidIds.has(kidId)) kidId = makeId() + "k" + index;
        usedKidIds.add(kidId);
        const dishIds = [];
        if (Array.isArray(raw.dishIds)) {
          raw.dishIds.forEach(function (x) {
            if (typeof x === "string" && dishIds.indexOf(x) === -1 && clean.dishes.some(function (d) { return d.id === x; })) dishIds.push(x);
          });
        }
        clean.kids.push({ id: kidId, name: kname, dishIds: dishIds });
      });
    }

    clean.history = [];
    if (Array.isArray(data.history)) {
      data.history.forEach(function (raw) {
        if (!raw || typeof raw !== "object" || clean.history.length >= 200) return;
        const dishId = typeof raw.dishId === "string" ? raw.dishId : "";
        const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 80) : "";
        const date = typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "";
        if (!dishId || !date) return;
        clean.history.push({ dishId: dishId, name: name, date: date });
      });
    }

    clean.prices = {};
    if (data.prices && typeof data.prices === "object") {
      Object.keys(data.prices).forEach(function (k) {
        if (typeof data.prices[k] !== "number" && typeof data.prices[k] !== "string") return;
        const v = Number(data.prices[k]);
        if (Number.isFinite(v) && v > 0 && v < 1000) clean.prices[String(k).slice(0, 60)] = v;
      });
    }

    clean.rayonOrder = RAYONS.slice();
    if (Array.isArray(data.rayonOrder)) {
      const ordered = [];
      data.rayonOrder.forEach(function (r) {
        if (RAYONS.indexOf(r) !== -1 && ordered.indexOf(r) === -1) ordered.push(r);
      });
      RAYONS.forEach(function (r) { if (ordered.indexOf(r) === -1) ordered.push(r); });
      clean.rayonOrder = ordered;
    }

    clean.reminders = data.reminders === true;

    if (typeof data.lastSeenWeek === "string" && /^\d{4}-S\d{2}$/.test(data.lastSeenWeek)) clean.lastSeenWeek = data.lastSeenWeek;

    if (["auto", "light", "dark"].indexOf(data.theme) !== -1) clean.theme = data.theme;
    if (["normal", "large"].indexOf(data.textSize) !== -1) clean.textSize = data.textSize;
    if (data.weekView === "table" || data.weekView === "cards") clean.weekView = data.weekView;
    if (typeof data.posterZoom === "number" && isFinite(data.posterZoom)) {
      clean.posterZoom = Math.round(Math.max(POSTER_ZOOM_STEPS[0], Math.min(POSTER_ZOOM_MAX, data.posterZoom)) * 100) / 100;
    }
    if (["semaine", "courses", "plats", "fetes", "plus"].indexOf(data.tab) !== -1) clean.tab = data.tab;
    return clean;
  }

  function addMissingDefaultDishes(stateObj) {
    const existingIds = new Set(stateObj.dishes.map(function (d) { return d.id; }));
    DEFAULT_DISHES.forEach(function (d) {
      if (!existingIds.has(d.id)) stateObj.dishes.push(cloneDish(d));
    });
  }

  // Ajoute aux plats fournis les nouvelles étiquettes (catégories) parues depuis la sauvegarde.
  function syncDefaultDishTags(stateObj) {
    const byId = new Map(DEFAULT_DISHES.map(function (d) { return [d.id, d]; }));
    stateObj.dishes.forEach(function (d) {
      const def = byId.get(d.id);
      if (!def) return;
      def.tags.forEach(function (t) { if (d.tags.indexOf(t) === -1) d.tags.push(t); });
    });
  }

  // Doublons fusionnés en v19 : l'ancien identifiant pointe vers le plat Cookeo conservé.
  const DISH_MERGES = { d02: "d261", d03: "d264", d05: "d150", d07: "d262", d10: "d136", d15: "d160", d16: "d272", d17: "d149", d24: "d275", d45: "d138", d50: "d152", d53: "d289", d68: "d147", d69: "d162", d70: "d282", d77: "d157", d103: "d161", d166: "d28", d174: "d195", d201: "d12", d203: "d40", d205: "d30", d210: "d275" };

  // Retire les anciens doublons et remplace leurs références par le plat conservé.
  function mergeDuplicateDefaultDishes(stateObj) {
    const removed = new Set(Object.keys(DISH_MERGES));
    const keptFav = {};
    stateObj.dishes.forEach(function (d) {
      if (removed.has(d.id) && d.favorite === true && DISH_MERGES[d.id]) keptFav[DISH_MERGES[d.id]] = true;
    });
    stateObj.dishes = stateObj.dishes.filter(function (d) { return !removed.has(d.id); });
    stateObj.dishes.forEach(function (d) { if (keptFav[d.id]) d.favorite = true; });
    function mapSlot(slot) {
      if (!slot) return;
      if (slot.type === "dish" && DISH_MERGES[slot.dishId]) slot.dishId = DISH_MERGES[slot.dishId];
      else if (slot.type === "menu" && Array.isArray(slot.items)) {
        slot.items.forEach(function (it) { if (DISH_MERGES[it.dishId]) it.dishId = DISH_MERGES[it.dishId]; });
      }
    }
    DAYS.forEach(function (d) { MEALS.forEach(function (m) { mapSlot(stateObj.week[d.key][m.key]); }); });
    (stateObj.plans || []).forEach(function (p) {
      DAYS.forEach(function (d) { MEALS.forEach(function (m) { mapSlot(p.week[d.key][m.key]); }); });
    });
    (stateObj.kids || []).forEach(function (k) {
      const next = [];
      k.dishIds.forEach(function (x) {
        const mapped = DISH_MERGES[x] || x;
        if (next.indexOf(mapped) === -1) next.push(mapped);
      });
      k.dishIds = next;
    });
    (stateObj.history || []).forEach(function (h) { if (DISH_MERGES[h.dishId]) h.dishId = DISH_MERGES[h.dishId]; });
  }

  // Ajoute les conseils des plats fournis (ex. : version sans Cookeo) aux sauvegardes existantes.
  function syncDefaultDishTips(stateObj) {
    const byId = new Map(DEFAULT_DISHES.map(function (d) { return [d.id, d]; }));
    stateObj.dishes.forEach(function (d) {
      const def = byId.get(d.id);
      if (def && typeof def.tip === "string" && def.tip && !d.tip) d.tip = def.tip;
    });
  }

  // Convertit une sauvegarde de n'importe quelle ancienne version vers la version actuelle.
  function migrateState(data) {
    if (!data || typeof data !== "object" || !Number.isInteger(data.version)) return null;
    if (data.version < 1 || data.version > STATE_VERSION) return null;
    const clean = sanitizeState(data);
    if (data.version < STATE_VERSION) {
      mergeDuplicateDefaultDishes(clean);
      addMissingDefaultDishes(clean);
      syncDefaultDishTags(clean);
      syncDefaultDishTips(clean);
      clean.version = STATE_VERSION;
    }
    return clean;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const data = JSON.parse(raw);
      const clean = migrateState(data);
      if (!clean) return defaultState();
      const added = checkWeekRollover(clean);
      if (added > 0) pendingHistoryToast = added;
      if (data.version !== STATE_VERSION || added > 0) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); } catch (err) { /* ignoré */ }
      }
      return clean;
    } catch (err) {
      return defaultState();
    }
  }

  function save() {
    // La semaine affichée reste toujours celle de la semaine active.
    if (state.plans && state.activePlanId) {
      const activePlan = state.plans.find(function (p) { return p.id === state.activePlanId; });
      if (activePlan) activePlan.week = cloneWeek(state.week);
    }
    // Si la semaine a changé depuis la dernière ouverture, les plats de la semaine passée vont dans l'historique.
    checkWeekRollover(state);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      if (!storageWarned) {
        storageWarned = true;
        showToast("Attention : la sauvegarde n'est pas possible sur ce navigateur.");
      }
      return false;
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

  function getPrice(name) {
    if (state && state.prices && typeof state.prices[name] === "number" && state.prices[name] > 0) return state.prices[name];
    return PRICES[name];
  }

  // Reduit une photo (cote maxi) et la convertit en JPEG base64 pour la stocker sur l'appareil.
  function fileToCompressedDataUrl(file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error("lecture impossible")); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error("image illisible")); };
        img.onload = function () {
          const w0 = img.naturalWidth || img.width;
          const h0 = img.naturalHeight || img.height;
          if (!w0 || !h0) { reject(new Error("image vide")); return; }
          const scale = Math.min(1, maxSize / Math.max(w0, h0));
          const w = Math.max(1, Math.round(w0 * scale));
          const h = Math.max(1, Math.round(h0 * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          try { resolve(canvas.toDataURL("image/jpeg", quality)); }
          catch (e) { reject(new Error("conversion impossible")); }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Image d'un plat : illustration fournie pour les plats de base, image choisie, sinon visuel générique.
  function dishImage(dish) {
    if (dish && typeof dish.customImage === "string" && dish.customImage) return dish.customImage;
    const id = dish && dish.id;
    const chosen = dish && DISH_IMAGE_IDS[dish.imageId] ? dish.imageId : null;
    const pick = chosen || (id && DISH_IMAGE_IDS[id] ? id : null);
    return "images/dishes/" + (pick || "placeholder") + ".webp";
  }

  // Image d'un ingrédient : illustration fournie si le nom est connu, sinon panier générique.
  function ingredientImage(name) {
    const id = INGREDIENT_IMAGE_IDS[normalizeText(name || "").replace(/\s+/g, " ")];
    return "images/ingredients/" + (id || "i00") + ".webp";
  }

  function slotInfo(slot) {
    if (!slot) return { name: "", free: false, exists: false };
    if (slot.type === "free") return { name: slot.name, free: true, exists: true };
    if (slot.type === "menu") {
      const valid = slot.items.map(function (it) { return getDish(it.dishId); }).filter(Boolean);
      if (!valid.length) return { name: "Menu supprimé", free: false, exists: false };
      return { name: valid.map(function (d) { return d.name; }).join(" · "), free: false, exists: false };
    }
    const dish = getDish(slot.dishId);
    return { name: dish ? dish.name : "Plat supprimé", free: false, exists: !!dish };
  }

  // Image d'un repas « menu » : le plat principal, sinon le premier plat du menu.
  function menuImage(slot) {
    if (!slot || slot.type !== "menu" || !slot.items || !slot.items.length) return PLACEHOLDER_IMAGE;
    const main = slot.items.find(function (it) { return it.role === "Plat"; }) || slot.items[0];
    const dish = main && getDish(main.dishId);
    return dish ? dishImage(dish) : PLACEHOLDER_IMAGE;
  }

  function slotImage(slot) {
    if (!slot) return PLACEHOLDER_IMAGE;
    if (slot.type === "dish") return dishImage(getDish(slot.dishId));
    if (slot.type === "menu") return menuImage(slot);
    return PLACEHOLDER_IMAGE;
  }

  function menuTitle(slot) {
    if (!slot || slot.type !== "menu") return "Menu";
    const fete = slot.fete && FESTES.find(function (f) { return f.key === slot.fete; });
    return fete ? "Menu " + fete.label : "Menu de fête";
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
        if (slot.type !== "dish" && slot.type !== "menu") return; // plat libre : pas d'ingrédients
        const dishes = slot.type === "menu"
          ? slot.items.map(function (it) { return getDish(it.dishId); }).filter(Boolean)
          : [getDish(slot.dishId)].filter(Boolean);
        const factor = (slot.persons || state.persons) / 5;
        dishes.forEach(function (dish) {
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

    const order = state.rayonOrder.concat(["Placard"]);
    const groups = order.map(function (rayon) {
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
      if (state.have[item.key]) return;
      const price = getPrice(item.name);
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
    if (typeof layoutPoster === "function") layoutPoster();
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
    renderWeekRecap();
    renderReminders();
  }

  /* ------------------------------------------------------------------ *
   *  Rendu : la semaine
   * ------------------------------------------------------------------ */

  // Index du jour actuel : 0 = lundi, 6 = dimanche.
  function todayDayIndex() {
    return (new Date().getDay() + 6) % 7;
  }

  // Fait défiler la page jusqu'à un élément en laissant la place aux onglets collés en haut.
  function scrollToWithTabsTop(node, behavior) {
    if (!node) return;
    const tabs = document.querySelector(".tabs");
    const offset = (tabs ? tabs.getBoundingClientRect().height : 0) + 8;
    const top = node.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: behavior || "smooth" });
  }

  // Met en avant le jour d'aujourd'hui : défile jusqu'à lui et le fait clignoter.
  function goToToday() {
    const idx = todayDayIndex();
    if (state.weekView === "table") {
      const p = posterRefs;
      if (!p) return;
      const poster = p.view.closest(".menu-poster");
      scrollToWithTabsTop(poster, "smooth");
      const col = p.canvas.querySelector('.mp-day[data-day="' + (idx + 1) + '"]');
      if (col && p.scaledW > p.view.clientWidth && p.canvas.offsetWidth) {
        const scale = p.scaledW / p.canvas.offsetWidth;
        const center = (col.offsetLeft + col.offsetWidth / 2) * scale;
        p.view.scrollTo({ left: Math.max(0, center - p.view.clientWidth / 2), behavior: "smooth" });
      }
      flashToday(col);
    } else {
      const dayEl = refs.weekList.querySelector(".day-today");
      if (dayEl) {
        scrollToWithTabsTop(dayEl, "smooth");
        flashToday(dayEl);
      }
    }
  }

  function flashToday(node) {
    if (!node) return;
    node.classList.remove("today-flash");
    void node.offsetWidth;
    node.classList.add("today-flash");
    setTimeout(function () { node.classList.remove("today-flash"); }, 1800);
  }

  // Version « poster vertical » du menu, pour l'impression (une ligne par jour).
  function buildMenuPrintPoster() {
    const monday = new Date();
    monday.setDate(monday.getDate() - todayDayIndex());
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    function shortDate(d) {
      try { return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long" }).format(d); }
      catch (err) { return ""; }
    }
    const poster = el("div", { class: "menu-print" });
    poster.append(
      el("div", { class: "menu-print-head" },
        el("p", { class: "menu-print-title", text: "Menu de la semaine" }),
        el("p", { class: "menu-print-sub", text: "Du " + shortDate(monday) + " au " + shortDate(sunday) + " · " + personLabel(state.persons) })
      )
    );
    DAYS.forEach(function (day, dayIndex) {
      const mealsEl = el("div", { class: "menu-print-meals" });
      MEALS.forEach(function (meal) {
        const slot = state.week[day.key][meal.key];
        const info = slotInfo(slot);
        const image = slotImage(slot);
        const tags = [];
        if (slot && slot.leftovers) tags.push("Restes");
        if (slot && slot.type === "menu") tags.push("Menu");
        if (slot && slot.type === "dish" && slot.persons) tags.push(slot.persons + " pers.");
        mealsEl.append(el("div", { class: "menu-print-meal" },
          el("img", { class: "menu-print-img", src: image, alt: "", width: "64", height: "64" }),
          el("div", { class: "menu-print-text" },
            el("span", { class: "menu-print-meal-label", text: meal.label }),
            el("span", { class: "menu-print-name", text: slot ? info.name : "Aucun plat" }),
            tags.length ? el("span", { class: "menu-print-tags", text: tags.join(" · ") }) : null
          )
        ));
      });
      poster.append(el("div", { class: "menu-print-day", "data-day": String(dayIndex + 1) },
        el("div", { class: "menu-print-dayname", text: day.label }),
        mealsEl
      ));
    });
    poster.append(el("p", { class: "menu-print-foot", text: "Planning repas de Julien et Mylène" }));
    return poster;
  }

  function printMenuPoster() {
    const old = document.getElementById("menu-print");
    if (old) old.remove();
    const poster = buildMenuPrintPoster();
    poster.id = "menu-print";
    document.body.append(poster);
    document.body.classList.add("print-menu");
    const cleanup = function () {
      document.body.classList.remove("print-menu");
      const node = document.getElementById("menu-print");
      if (node) node.remove();
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.print();
  }

  // Planning en tableau : « Menu de la semaine » illustré, une colonne par jour.
  // Le tableau est mis à l'échelle pour tenir dans la largeur de l'écran ; le pincement à deux doigts
  // et les boutons + et − permettent de zoomer. Le zoom est enregistré dans les données.
  let posterZoom = 1;
  let posterRefs = null;
  let posterObserver = null;
  // Quand le tableau s'ouvre, on le centre sur la colonne d'aujourd'hui (si le zoom dépasse la largeur de l'écran).
  let posterCenterTodayPending = false;

  function clearPoster() {
    if (posterObserver) {
      posterObserver.disconnect();
      posterObserver = null;
    }
    posterRefs = null;
  }

  // Enregistre le zoom avec les autres réglages (il est retrouvé à la prochaine ouverture).
  function rememberPosterZoom() {
    const value = Math.round(posterZoom * 100) / 100;
    if (state.posterZoom === value) return;
    state.posterZoom = value;
    save();
  }

  function layoutPoster() {
    const p = posterRefs;
    if (!p || !p.canvas.isConnected) return;
    const containerW = p.view.clientWidth;
    if (!containerW) return;
    const baseW = p.canvas.offsetWidth;
    const baseH = p.canvas.offsetHeight;
    if (!baseW) return;
    const scale = (containerW / baseW) * posterZoom;
    const scaledW = baseW * scale;
    p.canvas.style.transform = "scale(" + scale + ")";
    p.sizer.style.width = Math.round(scaledW) + "px";
    p.sizer.style.height = Math.round(baseH * scale) + "px";
    p.scaledW = scaledW;
    p.zoomOut.disabled = posterZoom <= POSTER_ZOOM_STEPS[0] + 0.005;
    p.zoomIn.disabled = posterZoom >= POSTER_ZOOM_MAX - 0.005;
    p.zoomValue.textContent = Math.round(posterZoom * 100) + " %";
    p.hint.textContent = scaledW > containerW + 1
      ? "Glisse pour voir le reste. Pince pour zoomer"
      : "Tableau entier. Pince ou utilise + et −";
    if (posterCenterTodayPending) {
      posterCenterTodayPending = false;
      const col = p.canvas.querySelector('.mp-day[data-day="' + (todayDayIndex() + 1) + '"]');
      if (col && scaledW > containerW + 1) {
        const center = (col.offsetLeft + col.offsetWidth / 2) * (scaledW / baseW);
        p.view.scrollLeft = Math.max(0, Math.min(scaledW - containerW, center - containerW / 2));
      } else {
        p.view.scrollLeft = 0;
      }
    }
  }

  // Change le zoom en gardant le même endroit du tableau sous le point de repère (ou au centre).
  function applyPosterZoom(value, focalClientX) {
    const clamped = Math.round(Math.max(POSTER_ZOOM_STEPS[0], Math.min(POSTER_ZOOM_MAX, value)) * 100) / 100;
    const p = posterRefs;
    if (!p || !p.view.isConnected) {
      posterZoom = clamped;
      return;
    }
    const view = p.view;
    const rect = view.getBoundingClientRect();
    let localX = view.clientWidth / 2;
    if (typeof focalClientX === "number") {
      localX = Math.max(0, Math.min(view.clientWidth, focalClientX - rect.left));
    }
    const oldW = p.scaledW || 0;
    const ratio = oldW > 0 ? (view.scrollLeft + localX) / oldW : localX / Math.max(1, view.clientWidth);
    posterZoom = clamped;
    layoutPoster();
    if (p.scaledW > view.clientWidth) {
      view.scrollLeft = Math.max(0, ratio * p.scaledW - localX);
    } else {
      view.scrollLeft = 0;
    }
  }

  // Boutons + et − : passe au palier suivant ou précédent.
  function stepPosterZoom(dir) {
    let next = posterZoom;
    if (dir > 0) {
      for (let i = 0; i < POSTER_ZOOM_STEPS.length; i++) {
        if (POSTER_ZOOM_STEPS[i] > posterZoom + 0.005) { next = POSTER_ZOOM_STEPS[i]; break; }
      }
    } else {
      for (let i = POSTER_ZOOM_STEPS.length - 1; i >= 0; i--) {
        if (POSTER_ZOOM_STEPS[i] < posterZoom - 0.005) { next = POSTER_ZOOM_STEPS[i]; break; }
      }
    }
    if (Math.abs(next - posterZoom) < 0.005) return;
    applyPosterZoom(next, null);
    rememberPosterZoom();
  }

  function touchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Pincement à deux doigts sur le tableau : zoom continu autour du milieu des doigts.
  function bindPosterPinch(view) {
    let pinching = false;
    let startDist = 1;
    let startZoom = 1;
    if ("ongesturestart" in window) {
      // Safari : événements « gesture » dédiés.
      view.addEventListener("gesturestart", function (e) {
        e.preventDefault();
        startZoom = posterZoom;
      }, { passive: false });
      view.addEventListener("gesturechange", function (e) {
        if (e.cancelable) e.preventDefault();
        if (typeof e.scale === "number" && e.scale > 0) applyPosterZoom(startZoom * e.scale, null);
      }, { passive: false });
      view.addEventListener("gestureend", rememberPosterZoom);
      return;
    }
    view.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 2) {
        pinching = true;
        startDist = touchDistance(e.touches) || 1;
        startZoom = posterZoom;
      }
    }, { passive: true });
    view.addEventListener("touchmove", function (e) {
      if (!pinching || !e.touches || e.touches.length !== 2) return;
      if (e.cancelable) e.preventDefault();
      const dist = touchDistance(e.touches);
      if (!dist) return;
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      applyPosterZoom(startZoom * (dist / startDist), midX);
    }, { passive: false });
    function finish(e) {
      if (!pinching || (e.touches && e.touches.length >= 2)) return;
      pinching = false;
      rememberPosterZoom();
    }
    view.addEventListener("touchend", finish);
    view.addEventListener("touchcancel", finish);
  }

  function buildWeekTable() {
    const wrap = el("div", { class: "menu-poster" });
    const hint = el("p", { class: "mp-hint", text: "Tableau entier. Pince ou utilise + et −" });
    const zoomOut = el("button", {
      type: "button",
      class: "mp-zoom-btn",
      "aria-label": "Dézoomer le tableau",
      onclick: function () { stepPosterZoom(-1); }
    }, "−");
    const zoomIn = el("button", {
      type: "button",
      class: "mp-zoom-btn",
      "aria-label": "Zoomer le tableau",
      onclick: function () { stepPosterZoom(1); }
    }, "+");
    const zoomValue = el("span", { class: "mp-zoom-val", "aria-live": "polite" });
    const zoomBar = el("div", { class: "mp-zoom", role: "group", "aria-label": "Zoom du tableau" },
      zoomOut, zoomValue, zoomIn);
    const printBtn = el("button", {
      type: "button", class: "btn btn-small mp-print-btn",
      onclick: function () { printMenuPoster(); }
    }, "Imprimer le menu");
    const tools = el("div", { class: "mp-tools" }, zoomBar, printBtn);
    const strip = el("div", { class: "mp-strip" });
    DAYS.forEach(function (day, dayIndex) {
      const isToday = dayIndex === todayDayIndex();
      const col = el("section", { class: "mp-day" + (isToday ? " mp-today" : ""), "data-day": String(dayIndex + 1), "aria-label": day.label + (isToday ? " (aujourd'hui)" : "") });
      col.append(el("h3", { class: "mp-day-name", text: day.label.slice(0, 3) }));
      if (isToday) col.append(el("span", { class: "mp-today-tag", text: "Aujourd'hui" }));
      MEALS.forEach(function (meal) {
        const slot = state.week[day.key][meal.key];
        const info = slotInfo(slot);
        const canView = !!(slot && slot.type === "dish" && info.exists);
        const image = slotImage(slot);
        let label = day.label + " " + meal.label.toLowerCase() + " : " + (slot ? info.name : "aucun plat");
        if (slot && slot.leftovers) label += ", restes de la veille";
        if (slot && slot.type === "menu") label += ", menu de fête";
        if (slot && slot.type === "dish" && slot.persons) label += ", " + slot.persons + " portions";
        label += canView ? ". Toucher pour voir la recette." : (slot && slot.type === "menu" ? ". Toucher pour voir le menu." : ". Toucher pour choisir.");

        const block = el("div", { class: "mp-meal" });
        block.append(el("span", { class: "mp-meal-label", text: meal.label }));
        if (!slot) {
          block.append(el("button", {
            type: "button",
            class: "mp-empty",
            "aria-label": label,
            onclick: function () { openPicker(day, meal); }
          },
            el("img", { class: "mp-img", src: PLACEHOLDER_IMAGE, alt: "", width: "150", height: "150", loading: "lazy" }),
            el("span", { class: "mp-empty-text", text: "+ Choisir" })
          ));
        } else {
          const badges = el("span", { class: "slot-badges" });
          if (slot.leftovers) badges.append(el("span", { class: "mini-badge", text: "Restes" }));
          if (slot.type === "menu") badges.append(el("span", { class: "mini-badge", text: "Menu" }));
          if (slot.type === "dish" && slot.persons) badges.append(el("span", { class: "mini-badge", text: slot.persons + " pers." }));
          const mainChildren = [
            el("img", { class: "mp-img", src: image, alt: "", width: "150", height: "150", loading: "lazy" }),
            el("span", { class: "mp-name", text: info.name })
          ];
          if (badges.children.length) mainChildren.push(badges);
          block.append(
            el("button", {
              type: "button",
              class: "mp-main",
              "aria-label": label,
              onclick: function () {
                if (canView) openRecipe(slot.dishId);
                else if (slot && slot.type === "menu") openMenuSlot(slot);
                else openPicker(day, meal);
              }
            }, mainChildren),
            el("button", {
              type: "button",
              class: "mp-change",
              "aria-label": "Changer le repas : " + day.label + " " + meal.label.toLowerCase(),
              onclick: function () { openPicker(day, meal); }
            }, "Changer")
          );
        }
        col.append(block);
      });
      strip.append(col);
    });
    const canvas = el("div", { class: "mp-canvas" }, strip);
    const sizer = el("div", { class: "mp-sizer" }, canvas);
    const view = el("div", { class: "mp-view" }, sizer);
    bindPosterPinch(view);
    wrap.append(
      el("p", { class: "mp-title", text: "Menu de la semaine" }),
      hint,
      tools,
      view
    );

    clearPoster();
    posterRefs = { view: view, sizer: sizer, canvas: canvas, hint: hint, zoomOut: zoomOut, zoomIn: zoomIn, zoomValue: zoomValue, scaledW: 0 };
    if (window.ResizeObserver) {
      posterObserver = new ResizeObserver(function () { layoutPoster(); });
      posterObserver.observe(view);
    }
    return wrap;
  }

  function renderWeek() {
    refs.weekList.innerHTML = "";
    if (state.weekView === "table") {
      refs.weekList.append(buildWeekTable());
      requestAnimationFrame(layoutPoster);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutPoster);
    } else {
      clearPoster();
      DAYS.forEach(function (day, dayIndex) {
      const isToday = dayIndex === todayDayIndex();
      const slots = el("div", { class: "day-slots" });
      MEALS.forEach(function (meal) {
        const slot = state.week[day.key][meal.key];
        const info = slotInfo(slot);
        const canView = !!(slot && slot.type === "dish" && info.exists);
        let label = day.label + " " + meal.label.toLowerCase() + " : " + (slot ? info.name : "aucun plat");
        if (slot && slot.leftovers) label += ", restes de la veille";
        if (slot && slot.type === "menu") label += ", menu de fête";
        if (slot && slot.type === "dish" && slot.persons) label += ", " + slot.persons + " portions";
        label += canView ? ". Toucher pour voir la recette." : (slot && slot.type === "menu" ? ". Toucher pour voir le menu." : ". Toucher pour choisir.");

        if (!slot) {
          slots.append(el("button", {
            type: "button",
            class: "slot slot-empty",
            "aria-label": label,
            dataset: { day: day.key, meal: meal.key },
            onclick: function () { openPicker(day, meal); }
          },
            el("span", { class: "meal", text: meal.label }),
            el("img", { class: "slot-img", src: PLACEHOLDER_IMAGE, alt: "", width: "150", height: "150", loading: "lazy" }),
            el("span", { class: "dish", text: "+ Choisir un plat" })
          ));
          return;
        }

        const image = slotImage(slot);
        const children = [
          el("span", { class: "meal", text: meal.label }),
          el("img", { class: "slot-img", src: image, alt: "", width: "150", height: "150", loading: "lazy" }),
          el("span", { class: "dish", text: slot.type === "menu" ? menuTitle(slot) : info.name })
        ];
        const badges = el("span", { class: "slot-badges" });
        if (slot.leftovers) badges.append(el("span", { class: "mini-badge", text: "Restes" }));
        if (slot.type === "menu") badges.append(el("span", { class: "mini-badge", text: "Menu" }));
        if (slot.type === "dish" && slot.persons) badges.append(el("span", { class: "mini-badge", text: slot.persons + " pers." }));
        if (badges.children.length) children.push(badges);

        // Repas prévu : toucher le repas ouvre la recette ; « Changer » ouvre le choix du plat.
        slots.append(el("div", { class: "slot filled slot-filled" },
          el("button", {
            type: "button",
            class: "slot-main",
            "aria-label": label,
            dataset: { day: day.key, meal: meal.key },
            onclick: function () {
              if (canView) openRecipe(slot.dishId);
              else if (slot && slot.type === "menu") openMenuSlot(slot);
              else openPicker(day, meal);
            }
          }, children),
          el("button", {
            type: "button",
            class: "slot-change",
            "aria-label": "Changer le repas : " + day.label + " " + meal.label.toLowerCase(),
            onclick: function () { openPicker(day, meal); }
          }, "Changer")
        ));
      });
      refs.weekList.append(
        el("section", { class: "day" + (isToday ? " day-today" : ""), "data-day": String(dayIndex + 1), "aria-label": day.label + (isToday ? " (aujourd'hui)" : "") },
          el("h3", { class: "day-name" },
            day.label,
            isToday ? el("span", { class: "today-badge", text: "Aujourd'hui" }) : null
          ),
          slots
        )
      );
      });
    }

    const planned = countPlanned();
    refs.weekSummary.textContent = planned === 0 ? "Aucun repas choisi" : planned + " repas sur 14";
    refs.btnWeekView.textContent = state.weekView === "table" ? "Voir en cartes" : "Voir en tableau";
    refs.clearWeek.disabled = planned === 0;
    refs.saveWeek.disabled = planned === 0;
    renderWeekPlans();
    renderWeekRecap();
    renderReminders();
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

  /* ------------------------------------------------------------------ *
   *  Rendu : la liste de courses
   * ------------------------------------------------------------------ */

  function updateProgress() {
    const items = currentList.items;
    if (items.length === 0) return;
    // Les articles « déjà à la maison » ne comptent ni dans le total ni dans les achats.
    const toBuy = items.filter(function (i) { return !state.have[i.key]; });
    const total = toBuy.length;
    const done = toBuy.filter(function (i) { return state.checked[i.key]; }).length;
    if (total === 0) {
      refs.progressText.textContent = "Tous les articles sont déjà à la maison.";
      refs.progressBar.style.width = "100%";
    } else if (done === total) {
      refs.progressText.textContent = "Tous les articles sont achetés.";
      refs.progressBar.style.width = "100%";
    } else {
      refs.progressText.textContent = "Articles achetés : " + done + " sur " + total;
      refs.progressBar.style.width = Math.round((done / total) * 100) + "%";
    }
    refs.btnUncheck.hidden = false;
    renderReminders();
  }

  function renderCourses() {
    const list = buildList();
    currentList = list;
    const items = list.items;
    const toBuy = items.filter(function (i) { return !state.have[i.key]; });
    const haveItems = items.filter(function (i) { return state.have[i.key]; });

    refs.coursesSub.textContent = "Quantités calculées pour " + personLabel(state.persons) + ". Les articles cochés restent cochés la semaine suivante. « J'ai déjà » range un article à part, pour ne pas le racheter.";
    refs.printMeta.textContent = personLabel(state.persons) + " · " + toBuy.length + " article" + (toBuy.length > 1 ? "s" : "") + " · le " + formatDate(new Date());

    refs.tabCoursesCount.hidden = toBuy.length === 0;
    refs.tabCoursesCount.textContent = String(toBuy.length);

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
      const remainingItems = group.items.filter(function (item) { return !state.have[item.key]; });
      if (remainingItems.length === 0) return;
      const itemsEl = el("div", { class: "items" });
      remainingItems.forEach(function (item) {
        const isChecked = !!state.checked[item.key];
        const input = el("input", { type: "checkbox", checked: isChecked });
        const row = el("div", { class: "item" + (isChecked ? " checked" : "") },
          el("label", { class: "item-main" },
            input,
            el("span", { class: "box", "aria-hidden": "true" }),
            el("img", { class: "item-thumb", src: ingredientImage(item.name), alt: "", width: "32", height: "32", loading: "lazy" }),
            el("span", { class: "item-name", text: item.name }),
            el("span", { class: "item-qty", text: item.isExtra ? "" : formatQty(item.qty, item.unit) })
          )
        );
        row.append(el("button", {
          type: "button", class: "item-have-btn", "aria-label": "J'ai déjà " + item.name + " à la maison",
          onclick: function () { markHave(item.key, true); }
        }, "J'ai déjà"));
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
      const slug = RAYON_SLUGS[group.rayon] || "autres";
      refs.coursesList.append(
        el("section", { class: "rayon" + (group.rayon === "Placard" ? " rayon-pantry" : ""), "data-rayon": slug },
          el("div", { class: "rayon-head" },
            el("h3", { class: "rayon-title", text: rayonLabel(group.rayon) }),
            el("img", { class: "rayon-img", src: "images/rayons/" + slug + ".webp", alt: "", width: "56", height: "56", loading: "lazy" })
          ),
          itemsEl
        )
      );
    });

    if (haveItems.length > 0) {
      const haveList = el("div", { class: "items" });
      haveItems.forEach(function (item) {
        haveList.append(el("div", { class: "have-item" },
          el("img", { class: "item-thumb", src: ingredientImage(item.name), alt: "", width: "32", height: "32", loading: "lazy" }),
          el("span", { class: "have-name", text: item.name }),
          el("span", { class: "have-qty", text: item.isExtra ? "" : formatQty(item.qty, item.unit) }),
          el("button", { type: "button", class: "have-put", "aria-label": "Remettre " + item.name + " dans la liste", onclick: function () { markHave(item.key, false); } }, "Remettre")
        ));
      });
      refs.coursesList.append(
        el("section", { class: "have-section no-print", "aria-label": "Déjà à la maison" },
          el("div", { class: "have-head" },
            el("h3", { class: "have-title", text: "Déjà à la maison — ne pas racheter" }),
            el("span", { class: "have-count", text: haveItems.length + (haveItems.length > 1 ? " articles" : " article") }),
            el("button", { type: "button", class: "link-btn have-all", onclick: function () { state.have = {}; save(); renderCourses(); showToast("Articles remis dans la liste."); } }, "Tout remettre")
          ),
          haveList
        )
      );
    }

    updateProgress();
  }

  // Marquage « j'ai déjà » : l'article passe dans la section « Déjà à la maison ».
  function markHave(key, on) {
    if (on) {
      state.have[key] = true;
      delete state.checked[key];
    } else {
      delete state.have[key];
    }
    save();
    renderCourses();
    showToast(on ? "Article noté « déjà à la maison »." : "Article remis dans la liste.");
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
      const remaining = group.items.filter(function (item) { return !state.checked[item.key] && !state.have[item.key]; });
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
      class: "input", id: "picker-search", type: "search", placeholder: "Rechercher un plat ou un ingrédient…",
      "aria-label": "Rechercher un plat ou un ingrédient", autocomplete: "off"
    });
    const listEl = el("div", { class: "picker-list" });
    const emptyMsg = el("p", { class: "empty-small", hidden: true });

    const chips = el("div", { class: "chips", role: "group", "aria-label": "Filtrer par étiquette" });
    const chipDefs = [{ key: "tous", label: "Tous" }, { key: "favoris", label: "★ Favoris" }].concat(TAGS);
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
        if (activeTag === "favoris") {
          if (!dish.favorite) return;
        } else if (activeTag !== "tous" && dish.tags.indexOf(activeTag) === -1) return;
        if (q) {
          const searchable = normalizeText(dish.name + " " + dish.ingredients.map(function (i) { return i.name; }).join(" "));
          if (searchable.indexOf(q) === -1) return;
        }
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
            el("img", { class: "picker-thumb", src: dishImage(dish), alt: "", width: "44", height: "44", loading: "lazy" }),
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
      if (refs.dishesCount) refs.dishesCount.textContent = "0 plat";
      return;
    }
    const q = normalizeText(dishesFilter.q);
    const sorted = state.dishes.slice().sort(function (a, b) {
      return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0);
    });
    let shown = 0;
    const likedIds = kidDishIds();
    sorted.forEach(function (dish) {
      if (dishesFilter.tag === "enfants") {
        if (!likedIds.has(dish.id)) return;
      } else if (dishesFilter.tag === "favoris") {
        if (!dish.favorite) return;
      } else if (dishesFilter.tag !== "tous" && dish.tags.indexOf(dishesFilter.tag) === -1) return;
      const searchable = normalizeText(dish.name + " " + dish.ingredients.map(function (i) { return i.name; }).join(" "));
      if (q && searchable.indexOf(q) === -1) return;
      shown++;

      const names = dish.ingredients.map(function (i) { return i.name; }).join(", ");
      const metaParts = [];
      if (dish.minutes) metaParts.push(formatDuration(dish.minutes));
      metaParts.push(dish.ingredients.length + (dish.ingredients.length > 1 ? " ingrédients" : " ingrédient"));
      const last = lastCookedFor(dish.id);
      if (last) metaParts.push("Dernière fois : " + formatAgo(last));
      const pills = dish.tags.length
        ? el("div", { class: "pills" }, dish.tags.map(function (t) { return el("span", { class: "pill", text: TAG_LABELS[t] }); }))
        : null;
      refs.dishesList.append(
        el("article", { class: "dish-card" + (dish.favorite ? " is-favorite" : "") },
          el("div", { class: "dish-head" },
            el("h3", { text: dish.name }),
            el("button", {
              type: "button",
              class: "star-btn" + (dish.favorite ? " active" : ""),
              "aria-label": (dish.favorite ? "Retirer des favoris : " : "Ajouter aux favoris : ") + dish.name,
              "aria-pressed": dish.favorite ? "true" : "false",
              onclick: function () { toggleFavorite(dish.id); }
            }, dish.favorite ? "★" : "☆")
          ),
          pills,
          el("p", { class: "dish-meta", text: metaParts.join(" · ") }),
          el("div", { class: "dish-visual" },
            el("img", { class: "dish-thumb", src: dishImage(dish), alt: "", width: "84", height: "84", loading: "lazy" }),
            el("p", { class: "dish-ing", text: names || "Aucun ingrédient" })
          ),
          el("div", { class: "dish-actions" },
            el("button", { type: "button", class: "btn btn-small", "aria-label": "Voir la recette : " + dish.name, onclick: function () { openRecipe(dish.id); } }, "Recette"),
            el("button", { type: "button", class: "btn btn-small", "aria-label": "Modifier " + dish.name, onclick: function () { openDishEditor(dish.id); } }, "Modifier"),
            el("button", { type: "button", class: "btn btn-small btn-danger-ghost", "aria-label": "Supprimer " + dish.name, onclick: function () { deleteDish(dish.id); } }, "Supprimer")
          )
        )
      );
    });
    if (shown === 0) {
      refs.dishesList.append(el("div", { class: "empty" },
        el("p", { text: "Aucun plat ne correspond à cette recherche." }),
        el("button", { type: "button", class: "btn btn-small", onclick: function () { dishesFilter = { q: "", tag: "tous" }; if (refs.dishesSearch) refs.dishesSearch.value = ""; buildDishesFilter(); renderDishes(); } }, "Effacer les filtres")
      ));
    }
    if (refs.dishesCount) refs.dishesCount.textContent = shown + " plat" + (shown > 1 ? "s" : "") + " sur " + state.dishes.length;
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

    function timerButtonFor(text) {
      const dur = parseStepDuration(text);
      if (!dur) return null;
      return el("button", {
        type: "button", class: "timer-btn", "aria-label": "Lancer un minuteur de " + dur.label,
        onclick: function () { startTimer(dur.seconds, dur.label); }
      }, "⏱ " + dur.label);
    }

    function showOverview() {
      const metaParts = [];
      if (dish.minutes) metaParts.push("Temps de préparation : " + formatDuration(dish.minutes));
      dish.tags.forEach(function (t) { metaParts.push(TAG_LABELS[t]); });
      const last = lastCookedFor(dish.id);
      if (last) metaParts.push("Dernière fois : " + formatAgo(last));

      const ingsList = el("ul", { class: "recipe-ings" },
        dish.ingredients.map(function (i) {
          return el("li", {}, el("span", { text: i.name }), el("span", { class: "ing-qty", text: formatQty(i.qty, i.unit) }));
        })
      );

      let stepsNode;
      if (steps.length) {
        stepsNode = el("ol", { class: "recipe-steps" }, steps.map(function (s) {
          return el("li", {}, el("span", { text: s }), timerButtonFor(s));
        }));
      } else {
        stepsNode = el("p", { class: "muted", text: "Pas encore d'étapes pour ce plat. Tu peux les ajouter avec « Modifier »." });
      }

      const cookedToday = state.history.some(function (h) { return h.dishId === dish.id && h.date === todayIso(); });
      const cookedBtn = el("button", {
        type: "button", class: "btn btn-small",
        disabled: cookedToday,
        onclick: function () { markCooked(dish.id); showOverview(); }
      }, cookedToday ? "Cuisiné aujourd'hui ✓" : "Marquer comme cuisiné");

      const cookBtn = el("button", {
        type: "button", class: "btn btn-primary", disabled: steps.length === 0,
        onclick: function () { showCook(0); }
      }, "Mode cuisine");

      const content = el("div", { class: "recipe" },
        el("img", { class: "recipe-img", src: dishImage(dish), alt: "", width: "320", height: "320" }),
        metaParts.length ? el("p", { class: "recipe-meta", text: metaParts.join(" · ") }) : null,
        dish.tip ? el("p", { class: "recipe-tip", text: "💡 " + dish.tip }) : null,
        el("h3", { text: "Ingrédients pour 5 personnes" }),
        dish.ingredients.length ? ingsList : el("p", { class: "muted", text: "Aucun ingrédient enregistré." }),
        el("h3", { text: "Préparation" }),
        steps.length ? el("p", { class: "muted small", text: "Touche ⏱ à côté d'une étape pour lancer un minuteur." }) : null,
        stepsNode,
        el("div", { class: "form-actions" },
          el("button", { type: "button", class: "btn btn-small", onclick: closeModal }, "Fermer"),
          cookedBtn,
          cookBtn
        )
      );
      openModal(dish.name, content);
    }

    function showCook(index) {
      const timerBtn = timerButtonFor(steps[index]);
      const content = el("div", { class: "cook" },
        el("p", { class: "cook-count", text: "Étape " + (index + 1) + " sur " + steps.length }),
        el("p", { class: "cook-text", text: steps[index] }),
        timerBtn ? el("div", { class: "cook-timer" }, timerBtn) : null,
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

    // Image du plat : illustration par défaut, ou choix parmi les illustrations fournies.
    let chosenImageId = existing && DISH_IMAGE_IDS[existing.imageId] ? existing.imageId : "";
    const imagePreview = el("img", { class: "dish-pick-preview", src: dishImage(existing || { id: "", imageId: "" }), alt: "", width: "64", height: "64" });
    const imageGrid = el("div", { class: "image-grid", role: "group", "aria-label": "Choisir une image pour le plat" });
    const imageButtons = [];
    function syncImagePreview() {
      imagePreview.src = dishImage({ id: existing ? existing.id : "", imageId: chosenImageId });
    }
    function addImageChoice(id, label, src) {
      const btn = el("button", {
        type: "button",
        class: "image-choice" + (chosenImageId === id ? " active" : ""),
        "aria-label": label,
        "aria-pressed": chosenImageId === id ? "true" : "false"
      }, el("img", { src: src, alt: "", width: "48", height: "48", loading: "lazy" }));
      btn.addEventListener("click", function () {
        chosenImageId = id;
        imageButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        syncImagePreview();
      });
      imageButtons.push(btn);
      imageGrid.append(btn);
    }
    addImageChoice("", "Image par défaut", dishImage({ id: existing ? existing.id : "", imageId: "" }));
    Object.keys(DISH_IMAGE_IDS).forEach(function (id) {
      const d = getDish(id);
      addImageChoice(id, "Image : " + (d ? d.name : id), "images/dishes/" + id + ".webp");
    });

    // Photo du plat (optionnel) : import ou prise de vue, reduite et stockee sur l'appareil.
    let customImageData = existing && typeof existing.customImage === "string" ? existing.customImage : "";
    let lastPhotoFile = null;
    const placeholderPhoto = "images/dishes/placeholder.webp";
    const photoPreview = el("img", { class: "dish-pick-preview", src: customImageData || placeholderPhoto, alt: "", width: "64", height: "64" });
    const photoInput = el("input", { type: "file", accept: "image/*", class: "input", "aria-label": "Choisir une photo du plat" });
    photoInput.addEventListener("change", function () {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      lastPhotoFile = file;
      saveBtn.disabled = true;
      photoInput.disabled = true;
      showToast("Préparation de la photo...");
      fileToCompressedDataUrl(file, 720, 0.72).then(function (url) {
        customImageData = url;
        photoPreview.src = url;
      }).catch(function () {
        lastPhotoFile = null;
        customImageData = "";
        photoPreview.src = placeholderPhoto;
        showToast("Photo impossible à lire. Essayez une autre image.");
      }).then(function () {
        saveBtn.disabled = false;
        photoInput.disabled = false;
      });
    });
    const clearPhotoBtn = el("button", { type: "button", class: "btn" }, "Effacer la photo");
    clearPhotoBtn.addEventListener("click", function () {
      customImageData = "";
      lastPhotoFile = null;
      try { photoInput.value = ""; } catch (e) { /* ignore */ }
      photoPreview.src = placeholderPhoto;
    });
    const analyzeBtn = el("button", { type: "button", class: "btn" }, "Analyser la photo (IA)");
    analyzeBtn.addEventListener("click", async function () {
      const file = lastPhotoFile || (photoInput.files && photoInput.files[0]);
      if (!file) { showToast("Choisissez d'abord une photo."); return; }
      let key = "";
      try { key = localStorage.getItem("julu-openai-key") || ""; } catch (e) { key = ""; }
      if (!key) {
        key = window.prompt("Clé API OpenAI (stockée sur cet appareil) :");
        if (!key) return;
        key = key.trim();
        if (!key) return;
        try { localStorage.setItem("julu-openai-key", key); } catch (e) { /* ignore */ }
      }
      analyzeBtn.disabled = true;
      analyzeBtn.textContent = "Analyse...";
      try {
        const dataUrl = await fileToCompressedDataUrl(file, 900, 0.78);
        const resp = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: [
              { type: "text", text: "Analyse cette photo de plat et renvoie uniquement un JSON avec: name (string), minutes (number), tags (array parmi: rapide, vegetarien, dessert, soupe, cookeo, zelda, petit-dejeuner, boisson), ingredients (array d'objets {name, qty, unit} avec unit parmi g,ml,piece), steps (array de strings). Pas de markdown." },
              { type: "image_url", image_url: { url: dataUrl } }
            ]}],
            max_tokens: 900
          })
        });
        if (resp.status === 401 || resp.status === 403) {
          try { localStorage.removeItem("julu-openai-key"); } catch (e) { /* ignore */ }
          throw new Error("clé API refusée. Touche à nouveau le bouton pour saisir une clé valide.");
        }
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        const json = await resp.json();
        const text = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
        if (!text) throw new Error("réponse vide");
        let parsed;
        try { parsed = JSON.parse(String(text).replace(/```json/g, "").replace(/```/g, "").trim()); } catch (e) { throw new Error("JSON invalide"); }
        if (parsed.name) nameInput.value = String(parsed.name).slice(0, 70);
        if (parsed.minutes && Number.isFinite(Number(parsed.minutes))) minutesInput.value = String(Math.min(600, Math.round(Number(parsed.minutes))));
        if (Array.isArray(parsed.tags)) {
          activeTags.clear();
          parsed.tags.forEach(function (k) { if (TAGS.some(function (t) { return t.key === String(k); })) activeTags.add(String(k)); });
          tagButtons.forEach(function (btn, index) {
            const on = activeTags.has(TAGS[index].key);
            btn.classList.toggle("active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
          });
        }
        if (Array.isArray(parsed.steps)) stepsInput.value = parsed.steps.map(function (s) { return String(s); }).join("\n");
        if (Array.isArray(parsed.ingredients)) {
          while (rows.firstChild) rows.removeChild(rows.firstChild);
          parsed.ingredients.forEach(function (i) {
            if (!i || !i.name) return;
            const qty = Number(i.qty);
            addRow({ name: String(i.name).slice(0, 60), qty: Number.isFinite(qty) && qty > 0 ? qty : 1, unit: UNITS[i.unit] ? i.unit : "g" });
          });
          if (!rows.children.length) addRow(null);
        }
        showToast("Analyse terminée. Vérifiez puis enregistrez.");
      } catch (err) {
        showToast("Analyse impossible : " + (err && err.message ? err.message : "erreur"));
      } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyser la photo (IA)";
      }
    });
    const photoField = el("div", { class: "field" },
      el("span", { class: "field-label", text: "Photo du plat (optionnel)" }),
      el("div", { class: "image-pick" }, photoPreview, el("p", { class: "muted small", text: "Importer ou prendre une photo ; elle reste sur cet appareil. Analyse IA optionnelle (clé OpenAI)." })),
      photoInput,
      clearPhotoBtn,
      analyzeBtn
    );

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
        el("span", { class: "field-label", text: "Image du plat (facultatif)" }),
        el("div", { class: "image-pick" },
          imagePreview,
          el("p", { class: "muted small", text: "Image par défaut, ou touche une illustration ci-dessous pour la choisir." })
        ),
        imageGrid
      ),
      photoField,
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

      const backup = existing ? {
        name: existing.name, ingredients: existing.ingredients, tags: existing.tags,
        minutes: existing.minutes, steps: existing.steps, imageId: existing.imageId, customImage: existing.customImage
      } : null;
      let saved;
      if (existing) {
        existing.name = name.slice(0, 70);
        existing.ingredients = ings;
        existing.tags = tags;
        existing.minutes = minutes;
        existing.steps = steps;
        existing.imageId = chosenImageId;
        existing.customImage = customImageData;
        saved = existing;
      } else {
        saved = { id: makeId(), name: name.slice(0, 70), tags: tags, minutes: minutes, favorite: false, steps: steps, ingredients: ings, imageId: chosenImageId, customImage: customImageData };
        state.dishes.push(saved);
      }
      if (!save()) {
        if (existing && backup) Object.assign(existing, backup);
        else {
          const idx = state.dishes.indexOf(saved);
          if (idx !== -1) state.dishes.splice(idx, 1);
        }
        errorBox.textContent = "La sauvegarde a échoué : la mémoire du navigateur est pleine. Efface une photo ou un plat, puis réessaie.";
        return;
      }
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
   *  Les plats que les enfants aiment
   * ------------------------------------------------------------------ */

  function kidDishIds() {
    const ids = new Set();
    state.kids.forEach(function (k) {
      k.dishIds.forEach(function (id) { if (getDish(id)) ids.add(id); });
    });
    return ids;
  }

  function updateKidsUi() {
    if (!refs.kidsHint) return;
    const names = state.kids.map(function (k) { return k.name; });
    if (names.length === 0) {
      refs.kidsHint.textContent = "Note les plats préférés de chaque enfant. Ils sont proposés plus souvent quand tu génères une semaine.";
      return;
    }
    const liked = kidDishIds().size;
    refs.kidsHint.textContent = names.join(", ") + " : " + liked + " plat" + (liked > 1 ? "s" : "") + " aimé" + (liked > 1 ? "s" : "") + " enregistré" + (liked > 1 ? "s" : "") + ". Ces plats sont proposés plus souvent dans la semaine.";
  }

  function openKidsManager() {
    const wrap = el("div", { class: "kids" });
    openModal("Les plats que les enfants aiment", wrap);

    function addKidDish(kidId, dishId) {
      const kid = state.kids.find(function (k) { return k.id === kidId; });
      if (!kid || kid.dishIds.indexOf(dishId) !== -1) return;
      kid.dishIds.push(dishId);
      save(); renderDishes(); updateKidsUi(); redraw();
      showToast("Plat ajouté pour " + kid.name + ".");
    }

    function removeKidDish(kidId, dishId) {
      const kid = state.kids.find(function (k) { return k.id === kidId; });
      if (!kid) return;
      kid.dishIds = kid.dishIds.filter(function (id) { return id !== dishId; });
      save(); renderDishes(); updateKidsUi(); redraw();
    }

    function removeKid(kidId) {
      const kid = state.kids.find(function (k) { return k.id === kidId; });
      if (!kid) return;
      if (!window.confirm("Supprimer " + kid.name + " et ses plats aimés ?")) return;
      state.kids = state.kids.filter(function (k) { return k.id !== kidId; });
      save(); renderDishes(); updateKidsUi(); redraw();
    }

    function redraw() {
      wrap.innerHTML = "";
      wrap.append(el("p", { class: "muted", text: "Ajoute un prénom, puis les plats que cet enfant aime. Ces plats sont proposés plus souvent quand tu génères la semaine." }));
      if (state.kids.length === 0) {
        wrap.append(el("p", { class: "empty-small", text: "Aucun enfant pour l'instant. Ajoute un prénom ci-dessous." }));
      }
      state.kids.forEach(function (kid) {
        const dishIds = kid.dishIds.filter(function (id) { return !!getDish(id); });
        const likedBox = el("div", { class: "kid-dishes" });
        if (dishIds.length === 0) likedBox.append(el("span", { class: "muted small", text: "Aucun plat choisi pour l'instant." }));
        dishIds.forEach(function (id) {
          const dish = getDish(id);
          likedBox.append(el("span", { class: "kid-dish-chip" }, dish.name,
            el("button", { type: "button", class: "kid-chip-x", "aria-label": "Retirer " + dish.name + " pour " + kid.name, onclick: function () { removeKidDish(kid.id, id); } }, "✕")
          ));
        });

        const search = el("input", { class: "input", type: "search", placeholder: "Chercher un plat à ajouter…", "aria-label": "Chercher un plat pour " + kid.name, autocomplete: "off" });
        const addList = el("div", { class: "kid-add-list" });
        function drawSuggestions() {
          const q = normalizeText(search.value);
          addList.innerHTML = "";
          const options = state.dishes.filter(function (d) {
            if (kid.dishIds.indexOf(d.id) !== -1) return false;
            if (!q) return true;
            return normalizeText(d.name).indexOf(q) !== -1;
          }).slice(0, 12);
          if (options.length === 0) {
            addList.append(el("p", { class: "empty-small", text: state.dishes.length <= kid.dishIds.length ? "Tous les plats sont déjà dans sa liste." : "Aucun plat trouvé." }));
            return;
          }
          options.forEach(function (d) {
            addList.append(el("button", { type: "button", class: "kid-add-item", onclick: function () { addKidDish(kid.id, d.id); } },
              el("img", { class: "item-thumb", src: dishImage(d), alt: "", width: "32", height: "32", loading: "lazy" }),
              el("span", { class: "kid-add-name", text: d.name }),
              el("span", { class: "kid-add-plus", text: "+ Ajouter" })
            ));
          });
        }
        search.addEventListener("input", drawSuggestions);
        drawSuggestions();

        wrap.append(el("div", { class: "kid-card" },
          el("div", { class: "kid-head" },
            el("strong", { class: "kid-name", text: kid.name }),
            el("button", { type: "button", class: "btn btn-small", "aria-label": "Supprimer " + kid.name, onclick: function () { removeKid(kid.id); } }, "Supprimer")
          ),
          el("div", { class: "kid-sub", text: "Plats aimés" }),
          likedBox,
          el("div", { class: "kid-sub", text: "Ajouter un plat" }),
          search,
          addList
        ));
      });

      const nameInput = el("input", { class: "input", id: "kid-new-name", type: "text", placeholder: "Prénom de l'enfant", "aria-label": "Prénom de l'enfant", maxlength: "30", autocomplete: "off" });
      const form = el("form", { class: "inline-form kid-form", novalidate: true },
        nameInput,
        el("button", { type: "submit", class: "btn btn-blue" }, "Ajouter")
      );
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = nameInput.value.trim().replace(/\s+/g, " ").slice(0, 30);
        if (!name) return;
        if (state.kids.length >= 12) { showToast("Douze enfants au maximum."); return; }
        if (state.kids.some(function (k) { return normalizeText(k.name) === normalizeText(name); })) { showToast("Ce prénom est déjà dans la liste."); return; }
        state.kids.push({ id: makeId(), name: name, dishIds: [] });
        save();
        renderDishes();
        updateKidsUi();
        redraw();
        const again = wrap.querySelector("#kid-new-name");
        if (again) again.focus();
      });
      wrap.append(el("div", { class: "kid-add-block" }, el("h3", { class: "kid-sub-title", text: "Ajouter un enfant" }), form));
    }

    redraw();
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
    } catch (err) {
      showToast("Fichier illisible : ce n'est pas une sauvegarde de l'application.");
      return;
    }
    const clean = migrateState(data);
    if (!clean) {
      showToast("Fichier illisible : ce n'est pas une sauvegarde de l'application.");
      return;
    }
    if (!window.confirm("Importer ce planning ? Les données actuelles (plats, semaine, semaines enregistrées) seront remplacées.")) return;
    state = clean;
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
   *  Favoris, historique et récap de la semaine
   * ------------------------------------------------------------------ */

  function isoWeekKey(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    return d.getUTCFullYear() + "-S" + String(weekNo).padStart(2, "0");
  }

  function isoDate(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function previousWeekMonday() {
    const now = new Date();
    const idx = (now.getDay() + 6) % 7; // 0 = lundi
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() - idx - 7);
  }

  // Ajoute à l'historique les plats de la semaine qui vient de passer, avec la date réelle de chaque repas.
  function archiveWeekToHistory(stateObj, week) {
    if (!week) return 0;
    const monday = previousWeekMonday();
    let added = 0;
    DAYS.forEach(function (d, dayIndex) {
      const daySlots = week[d.key];
      if (!daySlots) return;
      const date = isoDate(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + dayIndex));
      MEALS.forEach(function (m) {
        const slot = daySlots[m.key];
        if (!slot || slot.type !== "dish" || slot.leftovers === true) return;
        const dish = stateObj.dishes.find(function (x) { return x.id === slot.dishId; });
        if (!dish) return;
        const exists = stateObj.history.some(function (h) { return h.dishId === dish.id && h.date === date; });
        if (exists) return;
        stateObj.history.push({ dishId: dish.id, name: dish.name, date: date });
        added++;
      });
    });
    if (stateObj.history.length > 200) stateObj.history = stateObj.history.slice(-200);
    return added;
  }

  // Renvoie le nombre de plats ajoutés à l'historique si la semaine a changé depuis la dernière fois.
  function checkWeekRollover(stateObj) {
    const key = isoWeekKey(new Date());
    if (!stateObj.lastSeenWeek) { stateObj.lastSeenWeek = key; return 0; }
    if (stateObj.lastSeenWeek === key) return 0;
    const added = archiveWeekToHistory(stateObj, stateObj.week);
    stateObj.lastSeenWeek = key;
    return added;
  }

  function todayIso() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function daysSince(iso) {
    const parts = iso.split("-");
    const then = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.round((now.getTime() - then.getTime()) / 86400000);
  }

  function formatAgo(iso) {
    const n = daysSince(iso);
    if (n <= 0) return "aujourd'hui";
    if (n === 1) return "hier";
    if (n < 30) return "il y a " + n + " jours";
    if (n < 365) return "il y a " + Math.round(n / 30) + " mois";
    return "il y a plus d'un an";
  }

  function lastCookedFor(dishId) {
    let last = null;
    state.history.forEach(function (h) {
      if (h.dishId === dishId && (!last || h.date > last)) last = h.date;
    });
    return last;
  }

  function toggleFavorite(dishId) {
    const dish = getDish(dishId);
    if (!dish) return;
    dish.favorite = !dish.favorite;
    save();
    renderDishes();
    showToast(dish.favorite ? "Ajouté aux favoris." : "Retiré des favoris.");
  }

  function markCooked(dishId) {
    const dish = getDish(dishId);
    if (!dish) return;
    const today = todayIso();
    if (state.history.some(function (h) { return h.dishId === dishId && h.date === today; })) return;
    state.history.push({ dishId: dish.id, name: dish.name, date: today });
    if (state.history.length > 200) state.history = state.history.slice(-200);
    save();
    renderDishes();
    showToast("Marqué comme cuisiné aujourd'hui.");
  }

  // Classe un plat : végétarien, poisson ou viande (pour l'équilibre des menus).
  function dishProtein(dish) {
    if (!dish) return "other";
    if (dish.tags.indexOf("vegetarien") !== -1) return "veg";
    const names = normalizeText(dish.ingredients.map(function (i) { return i.name; }).join(" "));
    if (/poisson|colin|saumon|thon|crevette|cabillaud|merlu|sardine|maquereau/.test(names)) return "fish";
    if (/viande|bœuf|boeuf|poulet|dinde|steak|lardon|jambon|merguez|saucisse|veau|agneau|porc|canard/.test(names)) return "meat";
    return "other";
  }

  function computeWeekStats(week) {
    let meals = 0, veg = 0, fish = 0, meat = 0, other = 0, quick = 0, cost = 0, hasCost = false;
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        const slot = week && week[d.key] ? week[d.key][m.key] : null;
        if (!slot) return;
        meals++;
        if (slot.type !== "dish") return;
        const dish = getDish(slot.dishId);
        if (!dish) return;
        if (dish.tags.indexOf("rapide") !== -1) quick++;
        const p = dishProtein(dish);
        if (p === "veg") veg++;
        else if (p === "fish") fish++;
        else if (p === "meat") meat++;
        else other++;
        if (slot.leftovers === true) return;
        const factor = (slot.persons || state.persons) / 5;
        let dishCost = 0, dishHas = false;
        dish.ingredients.forEach(function (i) {
          const price = getPrice(i.name);
          if (typeof price !== "number") return;
          dishHas = true;
          dishCost += i.qty * factor * price;
        });
        if (dishHas) { cost += dishCost; hasCost = true; }
      });
    });
    return { meals: meals, veg: veg, fish: fish, meat: meat, other: other, quick: quick, cost: cost, hasCost: hasCost };
  }

  function dishEstimateCost(dish) {
    const factor = state.persons / 5;
    let cost = 0, has = false;
    dish.ingredients.forEach(function (i) {
      const price = getPrice(i.name);
      if (typeof price !== "number") return;
      has = true;
      cost += i.qty * factor * price;
    });
    return has ? cost : 0;
  }

  function renderWeekRecap() {
    const box = refs.weekRecap;
    if (!box) return;
    const stats = computeWeekStats(state.week);
    box.innerHTML = "";
    if (stats.meals === 0) { box.hidden = true; return; }
    box.hidden = false;
    const items = [
      { label: "Repas", value: String(stats.meals) },
      { label: "Végétariens", value: String(stats.veg) },
      { label: "Poisson", value: String(stats.fish) },
      { label: "Rapides", value: String(stats.quick) }
    ];
    // Même calcul que la liste de courses, pour afficher le même montant partout.
    const list = buildList();
    if (list.hasBudget && list.budget > 0) {
      items.push({ label: "Budget estimé", value: "~" + Math.max(1, Math.round(list.budget)) + " €" });
    }
    box.append(
      el("h3", { class: "recap-title", text: "Récap de la semaine" }),
      el("div", { class: "recap-grid" }, items.map(function (it) {
        return el("div", { class: "recap-item" },
          el("span", { class: "recap-value", text: it.value }),
          el("span", { class: "recap-label", text: it.label })
        );
      }))
    );
  }

  /* ------------------------------------------------------------------ *
   *  Plusieurs semaines planifiées
   * ------------------------------------------------------------------ */

  function getPlan(id) {
    return state.plans.find(function (p) { return p.id === id; }) || null;
  }

  function syncActivePlan() {
    const active = getPlan(state.activePlanId);
    if (active) active.week = cloneWeek(state.week);
  }

  function switchPlan(planId) {
    if (planId === state.activePlanId) return;
    const target = getPlan(planId);
    if (!target) return;
    syncActivePlan();
    state.activePlanId = planId;
    state.week = cloneWeek(target.week);
    save();
    renderAll();
    window.scrollTo(0, 0);
    showToast("Semaine affichée : " + target.name);
  }

  function planAutoName() {
    const names = new Set(state.plans.map(function (p) { return p.name; }));
    let n = state.plans.length + 1;
    while (names.has("Semaine " + n)) n++;
    return "Semaine " + n;
  }

  function addPlan(name) {
    syncActivePlan();
    const clean = String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
    const plan = { id: makeId(), name: clean || planAutoName(), week: defaultWeek() };
    state.plans.push(plan);
    state.activePlanId = plan.id;
    state.week = defaultWeek();
    save();
    renderAll();
    window.scrollTo(0, 0);
    showToast("Nouvelle semaine créée : " + plan.name);
  }

  function deletePlan(planId) {
    if (state.plans.length <= 1) return;
    const plan = getPlan(planId);
    if (!plan) return;
    if (!window.confirm("Supprimer la semaine « " + plan.name + " » et ses repas ?")) return;
    state.plans = state.plans.filter(function (p) { return p.id !== planId; });
    if (state.activePlanId === planId) {
      state.activePlanId = state.plans[0].id;
      state.week = cloneWeek(state.plans[0].week);
    }
    save();
    renderAll();
    showToast("Semaine supprimée.");
  }

  function renamePlan(planId, name) {
    const plan = getPlan(planId);
    const clean = String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (!plan || !clean) return;
    plan.name = clean;
    save();
    renderWeekPlans();
    showToast("Semaine renommée.");
  }

  function openNewPlan() {
    const input = el("input", { class: "input", id: "plan-name", type: "text", maxlength: "40", placeholder: "Ex. : Vacances, Semaine 2", value: planAutoName(), autocomplete: "off" });
    const form = el("form", { class: "inline-form" },
      input,
      el("button", { type: "submit", class: "btn btn-primary" }, "Créer")
    );
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = input.value.trim().slice(0, 40) || planAutoName();
      closeModal();
      addPlan(name);
    });
    openModal("Nouvelle semaine", el("div", { class: "plan-form" },
      el("p", { class: "muted", text: "Crée une semaine vierge pour préparer un autre planning (vacances, semaine prochaine…). Tu pourras passer de l'une à l'autre à tout moment." }),
      form
    ));
    setTimeout(function () { try { input.focus(); input.select(); } catch (err) { /* rien */ } }, 60);
  }

  function openManagePlans() {
    const listEl = el("div", { class: "saved-list" });
    state.plans.forEach(function (p) {
      const nameInput = el("input", { class: "input plan-name-input", type: "text", maxlength: "40", value: p.name, "aria-label": "Nom de la semaine" });
      nameInput.addEventListener("change", function () {
        renamePlan(p.id, nameInput.value);
        const current = getPlan(p.id);
        nameInput.value = current ? current.name : nameInput.value;
      });
      const active = p.id === state.activePlanId;
      listEl.append(el("div", { class: "saved-item" },
        el("div", { class: "saved-info" },
          nameInput,
          el("span", { class: "muted small", text: countWeek(active ? state.week : p.week) + " repas" + (active ? " · affichée" : "") })
        ),
        el("div", { class: "saved-actions" },
          active ? null : el("button", { type: "button", class: "btn btn-small", onclick: function () { closeModal(); switchPlan(p.id); } }, "Afficher"),
          el("button", { type: "button", class: "icon-btn", disabled: state.plans.length <= 1, "aria-label": "Supprimer " + p.name, onclick: function () { deletePlan(p.id); openManagePlans(); } }, "✕")
        )
      ));
    });
    openModal("Gérer les semaines", el("div", { class: "picker" },
      el("p", { class: "muted", text: "Renomme tes semaines ou supprime celles dont tu n'as plus besoin. Une semaine supprimée n'est pas conservée." }),
      listEl,
      el("button", { type: "button", class: "btn btn-block", onclick: function () { closeModal(); openNewPlan(); } }, "+ Nouvelle semaine")
    ));
  }

  function renderWeekPlans() {
    const box = refs.weekPlans;
    if (!box) return;
    box.innerHTML = "";
    state.plans.forEach(function (p) {
      const active = p.id === state.activePlanId;
      box.append(el("button", {
        type: "button",
        class: "plan-chip" + (active ? " active" : ""),
        "aria-pressed": active ? "true" : "false",
        onclick: function () { switchPlan(p.id); }
      }, p.name));
    });
    if (state.plans.length < 12) {
      box.append(el("button", { type: "button", class: "plan-chip plan-add", "aria-label": "Ajouter une semaine", onclick: openNewPlan }, "+ Semaine"));
    }
    box.append(el("button", { type: "button", class: "link-btn plan-manage", onclick: openManagePlans }, "Gérer"));
  }

  /* ------------------------------------------------------------------ *
   *  Proposition de semaine : équilibrée, économique ou libre
   * ------------------------------------------------------------------ */

  function runProposeWeek(goal, avoidRecent, boostKids) {
    if (state.dishes.length === 0) {
      showToast("Ajoute d'abord des plats dans l'onglet Plats.");
      return;
    }
    const hadMeals = countPlanned() > 0;
    if (hadMeals && !window.confirm("Proposer une nouvelle semaine ? Les repas déjà choisis seront remplacés (l'ancienne semaine est enregistrée).")) return;
    if (hadMeals) storeWeekSnapshot();

    let pool = state.dishes.filter(function (d) { return d.tags.indexOf("dessert") === -1 && d.tags.indexOf("gouter") === -1 && d.tags.indexOf("boisson") === -1 && d.tags.indexOf("bocal") === -1; });
    if (pool.length === 0) {
      showToast("Aucun plat principal à proposer : les boissons, bocaux, desserts et goûters sont mis de côté.");
      return;
    }
    if (avoidRecent) {
      const limit = new Date();
      limit.setDate(limit.getDate() - 14);
      const limitIso = limit.getFullYear() + "-" + String(limit.getMonth() + 1).padStart(2, "0") + "-" + String(limit.getDate()).padStart(2, "0");
      const recent = new Set(state.history.filter(function (h) { return h.date >= limitIso; }).map(function (h) { return h.dishId; }));
      const fresh = pool.filter(function (d) { return !recent.has(d.id); });
      if (fresh.length >= 14) pool = fresh;
    }

    let selected = [];
    if (goal === "economique") {
      const byCost = pool.map(function (d) { return { dish: d, cost: dishEstimateCost(d) }; })
        .sort(function (a, b) { return a.cost - b.cost; })
        .map(function (x) { return x.dish; });
      selected = byCost.slice(0, 14);
      while (selected.length < 14 && byCost.length > 0) {
        selected.push(byCost[Math.floor(Math.random() * Math.min(byCost.length, 7))]);
      }
      selected = shuffle(selected);
    } else if (goal === "equilibree") {
      const lists = { veg: [], fish: [], meat: [], other: [] };
      pool.forEach(function (d) { lists[dishProtein(d)].push(d); });
      const targets = shuffle(["fish", "fish", "veg", "veg", "veg", "veg", "meat", "meat", "meat", "meat", "meat", "meat", "other", "other"]);
      const used = new Set();
      targets.forEach(function (cat) {
        let candidates = lists[cat].filter(function (d) { return !used.has(d.id); });
        if (candidates.length === 0) candidates = pool.filter(function (d) { return !used.has(d.id); });
        if (candidates.length === 0) candidates = pool;
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        used.add(pick.id);
        selected.push(pick);
      });
    } else {
      let ids = shuffle(pool.map(function (x) { return x.id; }));
      let lastId = null;
      for (let i = 0; i < 14; i++) {
        if (ids.length === 0) {
          ids = shuffle(pool.map(function (x) { return x.id; }));
          if (ids.length > 1 && ids[ids.length - 1] === lastId) ids.unshift(ids.pop());
        }
        lastId = ids.pop();
        const dish = getDish(lastId);
        if (dish) selected.push(dish);
      }
    }

    // Les plats que les enfants aiment sont glissés plus souvent dans la semaine.
    if (boostKids) {
      const likedIds = kidDishIds();
      const liked = pool.filter(function (d) { return likedIds.has(d.id); });
      const wanted = Math.min(liked.length, Math.min(5, Math.max(1, Math.round(selected.length / 3))));
      shuffle(liked).slice(0, wanted).forEach(function (kd) {
        if (selected.some(function (d) { return d.id === kd.id; })) return;
        const freeIdx = [];
        selected.forEach(function (d, i) { if (!likedIds.has(d.id)) freeIdx.push(i); });
        if (freeIdx.length === 0) return;
        selected[freeIdx[Math.floor(Math.random() * freeIdx.length)]] = kd;
      });
    }

    const week = defaultWeek();
    let idx = 0;
    DAYS.forEach(function (d) {
      MEALS.forEach(function (m) {
        const dish = selected[idx++];
        week[d.key][m.key] = dish ? { type: "dish", dishId: dish.id } : null;
      });
    });

    state.week = week;
    save();
    renderAll();
    window.scrollTo(0, 0);
    showToast(hadMeals ? "Nouvelle semaine proposée. L'ancienne est enregistrée." : "Nouvelle semaine proposée.");
  }

  function openProposeWeek() {
    if (state.dishes.length === 0) {
      showToast("Ajoute d'abord des plats dans l'onglet Plats.");
      return;
    }
    let goal = "equilibree";
    const defs = [
      { key: "equilibree", title: "Équilibrée", desc: "2 poissons, 4 à 5 végétariens, le reste en viande, sans répéter un plat." },
      { key: "economique", title: "Économique", desc: "Les plats les moins chers en priorité, pour un budget plus léger." },
      { key: "libre", title: "Sans contrainte", desc: "Un tirage au hasard parmi tous tes plats." }
    ];
    const optionButtons = defs.map(function (def) {
      const btn = el("button", {
        type: "button", class: "choice-card" + (def.key === goal ? " active" : ""), "aria-pressed": def.key === goal ? "true" : "false",
        onclick: function () {
          goal = def.key;
          optionButtons.forEach(function (b, i) {
            const on = defs[i].key === goal;
            b.classList.toggle("active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
          });
        }
      }, el("strong", { text: def.title }), el("span", { class: "muted small", text: def.desc }));
      return btn;
    });
    const avoid = el("input", { type: "checkbox", checked: true });
    const boost = el("input", { type: "checkbox", checked: true });
    const hasKids = kidDishIds().size > 0;
    const kidsLine = el("label", { class: "check-line kids-boost" }, boost, el("span", { text: "Mettre en avant les plats que les enfants aiment" }));
    const content = el("div", { class: "propose-form" },
      el("p", { class: "muted", text: "Choisis le style de semaine. Tu pourras toujours échanger un plat en touchant un repas." }),
      el("div", { class: "choice-list", role: "group", "aria-label": "Style de semaine" }, optionButtons),
      el("label", { class: "check-line" }, avoid, el("span", { text: "Éviter les plats cuisinés ces 14 derniers jours" })),
      kidsLine,
      hasKids ? null : el("p", { class: "muted small kids-note", text: "Ajoute des plats aimés dans « Les plats que les enfants aiment » (onglet Plus) pour les retrouver plus souvent." }),
      el("div", { class: "form-actions" },
        el("button", { type: "button", class: "btn", onclick: closeModal }, "Annuler"),
        el("button", { type: "button", class: "btn btn-primary", onclick: function () { closeModal(); runProposeWeek(goal, avoid.checked, boost.checked); } }, "Proposer la semaine")
      )
    );
    openModal("Proposer une semaine", content);
  }

  /* ------------------------------------------------------------------ *
   *  Minuteurs du mode cuisine
   * ------------------------------------------------------------------ */

  let timers = [];
  let timerSeq = 0;
  let timerInterval = null;

  function parseStepDuration(text) {
    const m = String(text || "").match(/(\d+)\s*(?:à\s*(\d+)\s*)?(heures?|h|minutes?|min)\b(?:\s*(\d{1,2})(?!\d)\s*(?:minutes?|min)?)?/i);
    if (!m) return null;
    const first = Number(m[1]);
    const second = m[2] ? Number(m[2]) : null;
    const unit = m[3].toLowerCase();
    const extra = m[4] ? Number(m[4]) : 0;
    let minutes;
    if (unit.charAt(0) === "h") minutes = (second !== null ? second : first) * 60 + extra;
    else minutes = second !== null ? second : first;
    if (!minutes || minutes <= 0 || minutes > 600) return null;
    return { seconds: minutes * 60, label: minutes >= 60 ? formatDuration(minutes) : minutes + " min" };
  }

  function timerRemaining(t) {
    return Math.max(0, t.paused ? t.remainingMs : t.endsAt - Date.now());
  }

  function timerClockText(t) {
    const total = Math.ceil(timerRemaining(t) / 1000);
    return String(Math.floor(total / 60)).padStart(2, "0") + ":" + String(total % 60).padStart(2, "0");
  }

  function getTimerBar() {
    let bar = document.getElementById("timer-bar");
    if (!bar) {
      bar = el("div", { id: "timer-bar", class: "timer-bar", role: "status", "aria-live": "polite" });
      document.body.append(bar);
    }
    return bar;
  }

  function renderTimers() {
    const bar = getTimerBar();
    bar.innerHTML = "";
    if (timers.length === 0) { bar.hidden = true; return; }
    bar.hidden = false;
    timers.forEach(function (t) {
      bar.append(el("div", { class: "timer-row" },
        el("span", { class: "timer-label", text: "Minuteur " + t.label }),
        el("span", { class: "timer-clock", dataset: { tid: String(t.id) }, text: timerClockText(t) }),
        el("button", { type: "button", class: "timer-ctrl", "aria-label": t.paused ? "Reprendre le minuteur" : "Mettre en pause", onclick: function () { toggleTimer(t.id); } }, t.paused ? "▶" : "❚❚"),
        el("button", { type: "button", class: "timer-ctrl", "aria-label": "Arrêter le minuteur", onclick: function () { stopTimer(t.id); } }, "✕")
      ));
    });
  }

  function tickTimers() {
    const bar = document.getElementById("timer-bar");
    if (!bar) return;
    timers.forEach(function (t) {
      const clock = bar.querySelector('[data-tid="' + t.id + '"]');
      if (clock) clock.textContent = timerClockText(t);
    });
  }

  function ensureTimerLoop() {
    if (timerInterval) return;
    timerInterval = setInterval(function () {
      timers.slice().forEach(function (t) {
        if (!t.paused && Date.now() >= t.endsAt) finishTimer(t);
      });
      if (timers.length === 0) { clearInterval(timerInterval); timerInterval = null; }
      tickTimers();
    }, 500);
  }

  function beep() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.25;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
      setTimeout(function () { try { ctx.close(); } catch (err) { /* rien */ } }, 1200);
    } catch (err) { /* pas de son possible */ }
  }

  function finishTimer(t) {
    timers = timers.filter(function (x) { return x.id !== t.id; });
    beep();
    setTimeout(beep, 500);
    if (navigator.vibrate) { try { navigator.vibrate([300, 150, 300]); } catch (err) { /* rien */ } }
    showToast("Minuteur terminé : " + t.label);
    renderTimers();
  }

  function startTimer(seconds, label) {
    timers.push({ id: ++timerSeq, label: label, endsAt: Date.now() + seconds * 1000, paused: false, remainingMs: seconds * 1000 });
    renderTimers();
    ensureTimerLoop();
    showToast("Minuteur lancé : " + label);
  }

  function toggleTimer(id) {
    const t = timers.find(function (x) { return x.id === id; });
    if (!t) return;
    if (t.paused) {
      t.endsAt = Date.now() + t.remainingMs;
      t.paused = false;
    } else {
      t.remainingMs = Math.max(0, t.endsAt - Date.now());
      t.paused = true;
    }
    renderTimers();
  }

  function stopTimer(id) {
    timers = timers.filter(function (x) { return x.id !== id; });
    renderTimers();
  }

  /* ------------------------------------------------------------------ *
   *  Prix des ingrédients et ordre des rayons
   * ------------------------------------------------------------------ */

  function priceUnitInfo(unit) {
    if (unit === "g") return { factor: 0.001, suffix: "€/kg" };
    if (unit === "ml") return { factor: 0.001, suffix: "€/L" };
    return { factor: 1, suffix: "€/" + UNITS[unit].s };
  }

  function ingredientUnitFor(name) {
    const order = ["piece", "tranche", "boite400", "boite", "gousse", "rouleau", "paquet", "bouquet", "pot", "brique", "sachet", "g", "ml"];
    const found = new Set();
    state.dishes.forEach(function (d) {
      d.ingredients.forEach(function (i) { if (i.name === name) found.add(i.unit); });
    });
    for (let i = 0; i < order.length; i++) {
      if (found.has(order[i])) return order[i];
    }
    return found.size ? Array.from(found)[0] : "piece";
  }

  function openPricesEditor() {
    const names = allIngredientNames();
    const status = el("p", { class: "muted small price-status", "aria-live": "polite" });
    const rows = el("div", { class: "price-list" });
    names.forEach(function (name) {
      const unit = ingredientUnitFor(name);
      const info = priceUnitInfo(unit);
      const base = PRICES[name];
      const current = getPrice(name);
      const shown = typeof current === "number" ? Math.round((current / info.factor) * 1000) / 1000 : "";
      const input = el("input", {
        class: "price-input", type: "number", inputmode: "decimal", min: "0", step: "any",
        value: shown === "" ? "" : String(shown),
        "aria-label": "Prix de " + name + " par " + info.suffix
      });
      input.addEventListener("change", function () {
        const v = Number(String(input.value).replace(",", "."));
        if (String(input.value).trim() === "" || !Number.isFinite(v) || v <= 0) {
          delete state.prices[name];
        } else {
          state.prices[name] = Math.round(v * info.factor * 1000000) / 1000000;
        }
        save();
        renderCourses();
        renderWeekRecap();
        status.textContent = "Prix enregistrés.";
      });
      rows.append(el("div", { class: "price-row" },
        el("label", { class: "price-name" }, el("span", { text: name }), base === undefined ? el("span", { class: "muted small", text: " (prix indicatif absent)" }) : null),
        el("span", { class: "price-field" }, input, el("span", { class: "muted small", text: info.suffix }))
      ));
    });

    function resetPrices() {
      if (Object.keys(state.prices).length === 0) return;
      state.prices = {};
      save();
      renderCourses();
      renderWeekRecap();
      closeModal();
      openPricesEditor();
      showToast("Prix remis à ceux d'origine.");
    }

    openModal("Prix des ingrédients", el("div", { class: "prices" },
      el("p", { class: "muted", text: "Ajuste les prix selon ton magasin. Ils servent au budget estimé de la liste de courses et du récap de la semaine. Laisse vide pour revenir au prix d'origine." }),
      rows,
      status,
      el("div", { class: "form-actions" },
        el("button", { type: "button", class: "btn", onclick: resetPrices }, "Prix d'origine"),
        el("button", { type: "button", class: "btn btn-primary", onclick: closeModal }, "Terminé")
      )
    ));
  }

  function openRayonOrderEditor() {
    const listEl = el("div", { class: "saved-list" });
    function draw() {
      listEl.innerHTML = "";
      state.rayonOrder.forEach(function (rayon, index) {
        listEl.append(el("div", { class: "saved-item" },
          el("div", { class: "saved-info" }, el("strong", { text: rayon })),
          el("div", { class: "saved-actions" },
            el("button", { type: "button", class: "icon-btn", "aria-label": "Monter " + rayon, disabled: index === 0, onclick: function () { move(index, -1); } }, "↑"),
            el("button", { type: "button", class: "icon-btn", "aria-label": "Descendre " + rayon, disabled: index === state.rayonOrder.length - 1, onclick: function () { move(index, 1); } }, "↓")
          )
        ));
      });
    }
    function move(index, delta) {
      const target = index + delta;
      if (target < 0 || target >= state.rayonOrder.length) return;
      const tmp = state.rayonOrder[index];
      state.rayonOrder[index] = state.rayonOrder[target];
      state.rayonOrder[target] = tmp;
      save();
      renderCourses();
      draw();
    }
    draw();
    openModal("Ordre des rayons", el("div", { class: "picker" },
      el("p", { class: "muted", text: "Range les rayons dans l'ordre de ton magasin. Le placard reste toujours à la fin de la liste." }),
      listEl
    ));
  }

  /* ------------------------------------------------------------------ *
   *  Lien de sauvegarde et de partage entre téléphones
   * ------------------------------------------------------------------ */

  function bytesToBase64Url(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function encodeBackup(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === "function") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const responsePromise = new Response(cs.readable).arrayBuffer();
        const writer = cs.writable.getWriter();
        await writer.write(bytes);
        await writer.close();
        const buf = await responsePromise;
        return "c." + bytesToBase64Url(new Uint8Array(buf));
      } catch (err) { /* compression impossible : lien non compressé */ }
    }
    return "p." + bytesToBase64Url(bytes);
  }

  async function decodeBackup(str) {
    const dot = str.indexOf(".");
    if (dot === -1) throw new Error("format");
    const kind = str.slice(0, dot);
    const bytes = base64UrlToBytes(str.slice(dot + 1));
    let rawBytes = bytes;
    if (kind === "c") {
      if (typeof DecompressionStream !== "function") throw new Error("format");
      const ds = new DecompressionStream("deflate-raw");
      const responsePromise = new Response(ds.readable).arrayBuffer();
      const writer = ds.writable.getWriter();
      await writer.write(bytes);
      await writer.close();
      rawBytes = new Uint8Array(await responsePromise);
    } else if (kind !== "p") {
      throw new Error("format");
    }
    return JSON.parse(new TextDecoder().decode(rawBytes));
  }

  function openBackupModal(url) {
    const textarea = el("textarea", { class: "textarea backup-link", rows: "4", readonly: true, "aria-label": "Lien de sauvegarde" });
    textarea.value = url;
    const shareBtn = el("button", {
      type: "button", class: "btn",
      onclick: function () {
        if (navigator.share) {
          navigator.share({ title: "Planning repas de Julu", text: "Ma sauvegarde Planning repas de Julu", url: url }).catch(function (err) {
            if (err && err.name === "AbortError") return;
            copyText(url, "Lien copié.");
          });
        } else {
          copyText(url, "Lien copié.");
        }
      }
    }, "Partager");
    const content = el("div", { class: "backup-modal" },
      el("p", { class: "muted", text: "Copie ce lien et ouvre-le sur un autre téléphone (ou garde-le de côté). Il contient tes plats, tes semaines, ta liste et tes réglages. Toute personne qui a le lien voit tes données : ne le diffuse pas." }),
      textarea,
      el("p", { class: "muted small", text: "Le lien est long : c'est normal, tout le planning est écrit dedans." }),
      el("div", { class: "form-actions" },
        el("button", { type: "button", class: "btn", onclick: closeModal }, "Fermer"),
        shareBtn,
        el("button", { type: "button", class: "btn btn-primary", onclick: function () { copyText(url, "Lien copié."); } }, "Copier le lien")
      )
    );
    openModal("Lien de sauvegarde", content);
    setTimeout(function () { try { textarea.focus(); textarea.select(); } catch (err) { /* rien */ } }, 60);
  }

  async function createBackupLink() {
    try {
      syncActivePlan();
      const payload = await encodeBackup(state);
      const url = location.origin + location.pathname + "#sauvegarde=" + payload;
      openBackupModal(url);
    } catch (err) {
      showToast("Création du lien impossible sur ce navigateur. Utilise l'export en fichier.");
    }
  }

  async function checkBackupLink() {
    const hash = location.hash || "";
    if (hash.indexOf("#sauvegarde=") !== 0) return;
    const payload = hash.slice("#sauvegarde=".length);
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) { /* rien */ }
    try {
      const data = await decodeBackup(payload);
      const clean = migrateState(data);
      if (!clean) throw new Error("format");
      if (!window.confirm("Ouvrir cette sauvegarde ? Les données actuelles (plats, semaines, liste) seront remplacées.")) return;
      state = clean;
      save();
      renderAll();
      setTab("semaine", false);
      window.scrollTo(0, 0);
      showToast("Sauvegarde ouverte.");
    } catch (err) {
      showToast("Lien de sauvegarde illisible ou incomplet.");
    }
  }

  /* ------------------------------------------------------------------ *
   *  Rappels : surgelés la veille, courses le vendredi et le samedi
   * ------------------------------------------------------------------ */

  function computeReminders() {
    const list = [];
    const todayIdx = (new Date().getDay() + 6) % 7; // 0 = lundi
    const tomorrow = DAYS[(todayIdx + 1) % 7];
    const tomorrowSlots = state.week[tomorrow.key] || {};
    MEALS.forEach(function (m) {
      const slot = tomorrowSlots[m.key];
      if (!slot || slot.type !== "dish" || slot.leftovers === true) return;
      const dish = getDish(slot.dishId);
      if (!dish) return;
      const frozen = dish.tags.indexOf("surgele") !== -1 || dish.ingredients.some(function (i) { return i.rayon === "Surgelés"; });
      if (frozen) list.push("Ce soir : sortir du congélateur pour " + tomorrow.label.toLowerCase() + " " + m.label.toLowerCase() + " (" + dish.name + ").");
    });
    const todayKey = DAYS[todayIdx].key;
    if (todayKey === "vendredi" || todayKey === "samedi") {
      const listData = buildList();
      const remaining = listData.items.filter(function (i) { return !state.checked[i.key] && !state.have[i.key]; }).length;
      if (remaining > 0 && listData.mealsPlanned > 0) {
        list.push("Courses : il reste " + remaining + " article" + (remaining > 1 ? "s" : "") + " à acheter.");
      }
    }
    return list;
  }

  function renderReminders() {
    const box = refs.reminders;
    if (!box) return;
    const list = computeReminders();
    box.innerHTML = "";
    if (list.length === 0) { box.hidden = true; return; }
    box.hidden = false;
    box.append(el("h3", { class: "reminders-title", text: "Rappel" + (list.length > 1 ? "s" : "") }));
    list.forEach(function (msg) { box.append(el("p", { class: "reminder-line", text: msg })); });
  }

  function showLocalNotification(title, opts) {
    if (!("Notification" in window)) return;
    const fallback = function () { try { new Notification(title, opts); } catch (err) { /* rien */ } };
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.showNotification) reg.showNotification(title, opts).catch(fallback);
        else fallback();
      }, fallback);
    } else {
      fallback();
    }
  }

  function notifyReminders() {
    if (!state.reminders) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const list = computeReminders();
    if (list.length === 0) return;
    const stampKey = "planning-repas-julu-reminded";
    const today = todayIso();
    let stamp = { date: today, sent: [] };
    try {
      const raw = JSON.parse(localStorage.getItem(stampKey) || "null");
      if (raw && raw.date === today && Array.isArray(raw.sent)) stamp = raw;
    } catch (err) { stamp = { date: today, sent: [] }; }
    let changed = false;
    list.forEach(function (msg, index) {
      if (stamp.sent.indexOf(msg) !== -1) return;
      stamp.sent.push(msg);
      changed = true;
      showLocalNotification("Planning repas de Julu", { body: msg, icon: "./icons/icon-192.png", tag: "julu-rappel-" + index });
    });
    if (changed) {
      try { localStorage.setItem(stampKey, JSON.stringify(stamp)); } catch (err) { /* rien */ }
    }
  }

  function updateRemindersUi() {
    if (!refs.remindersHint || !refs.btnReminders) return;
    const supported = "Notification" in window;
    if (!supported) {
      refs.remindersHint.textContent = "Ce navigateur ne gère pas les notifications. Les rappels s'affichent quand même dans l'onglet Semaine.";
      refs.btnReminders.hidden = true;
      return;
    }
    if (Notification.permission === "denied") {
      refs.remindersHint.textContent = "Les notifications sont bloquées pour ce site. Autorise-les dans les réglages du navigateur, ou consulte les rappels dans l'onglet Semaine.";
      refs.btnReminders.hidden = true;
      return;
    }
    refs.btnReminders.hidden = false;
    const on = state.reminders && Notification.permission === "granted";
    refs.btnReminders.textContent = on ? "Désactiver les notifications" : "Activer les notifications";
    refs.remindersHint.textContent = on
      ? "Notifications activées. Un rappel arrive quand l'application est ouverte : surgelés à sortir la veille, courses le vendredi et le samedi. Les rappels sont aussi affichés dans l'onglet Semaine."
      : "Reçois un rappel quand l'application est ouverte : sortir les surgelés la veille, penser aux courses le vendredi et le samedi. Les rappels sont aussi affichés dans l'onglet Semaine.";
  }

  function toggleReminders() {
    if (!("Notification" in window)) {
      showToast("Notifications non disponibles sur ce navigateur.");
      return;
    }
    if (state.reminders && Notification.permission === "granted") {
      state.reminders = false;
      save();
      updateRemindersUi();
      showToast("Notifications désactivées.");
      return;
    }
    Notification.requestPermission().then(function (perm) {
      if (perm === "granted") {
        state.reminders = true;
        save();
        updateRemindersUi();
        notifyReminders();
        showToast("Notifications activées.");
      } else {
        state.reminders = false;
        save();
        updateRemindersUi();
        showToast("Notifications refusées. Les rappels restent visibles dans l'onglet Semaine.");
      }
    }, function () { showToast("Impossible d'activer les notifications."); });
  }

  /* ------------------------------------------------------------------ *
   *  Onglet Plats : recherche par ingrédient et filtre favoris
   * ------------------------------------------------------------------ */

  let dishesFilter = { q: "", tag: "tous" };

  function buildDishesFilter() {
    if (!refs.dishesFilter) return;
    refs.dishesFilter.innerHTML = "";
    const defs = [{ key: "tous", label: "Tous les plats" }, { key: "favoris", label: "★ Favoris" }, { key: "enfants", label: "Les plats que les enfants aiment" }].concat(TAGS);
    defs.forEach(function (def) {
      refs.dishesFilter.append(el("option", { value: def.key, text: def.label }));
    });
    refs.dishesFilter.value = dishesFilter.tag;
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
    refs.btnWeekView = document.getElementById("btn-week-view");
    refs.btnToday = document.getElementById("btn-today");
    refs.weekPlans = document.getElementById("week-plans");
    refs.weekRecap = document.getElementById("week-recap");
    refs.reminders = document.getElementById("reminders");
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
    refs.dishesSearch = document.getElementById("dishes-search");
    refs.dishesFilter = document.getElementById("dishes-filter");
    refs.dishesCount = document.getElementById("dishes-count");
    refs.fetesList = document.getElementById("fetes-list");
    refs.btnBackupLink = document.getElementById("btn-backup-link");
    refs.btnPrices = document.getElementById("btn-prices");
    refs.btnRayonOrder = document.getElementById("btn-rayon-order");
    refs.btnReminders = document.getElementById("btn-reminders");
    refs.remindersHint = document.getElementById("reminders-hint");
    refs.btnInstall = document.getElementById("btn-install");
    refs.installHint = document.getElementById("install-hint");
    refs.btnPantry = document.getElementById("btn-pantry");
    refs.btnKids = document.getElementById("btn-kids");
    refs.kidsHint = document.getElementById("kids-hint");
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

    refs.btnWeekView.addEventListener("click", function () {
      state.weekView = state.weekView === "table" ? "cards" : "table";
      posterCenterTodayPending = state.weekView === "table";
      save();
      renderWeek();
    });
    if (refs.btnToday) refs.btnToday.addEventListener("click", goToToday);
    window.addEventListener("resize", layoutPoster);
    refs.propose.addEventListener("click", openProposeWeek);
    refs.saveWeek.addEventListener("click", saveWeek);
    refs.savedWeeks.addEventListener("click", openSavedWeeks);
    refs.clearWeek.addEventListener("click", clearWeek);

    refs.btnUncheck.addEventListener("click", uncheckAll);
    if (refs.btnKids) refs.btnKids.addEventListener("click", openKidsManager);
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
    if (refs.dishesSearch) {
      refs.dishesSearch.addEventListener("input", function () {
        dishesFilter.q = refs.dishesSearch.value;
        renderDishes();
      });
    }
    if (refs.dishesFilter) {
      refs.dishesFilter.addEventListener("change", function () {
        dishesFilter.tag = refs.dishesFilter.value;
        renderDishes();
      });
    }
    if (refs.btnBackupLink) refs.btnBackupLink.addEventListener("click", createBackupLink);
    if (refs.btnPrices) refs.btnPrices.addEventListener("click", openPricesEditor);
    if (refs.btnRayonOrder) refs.btnRayonOrder.addEventListener("click", openRayonOrderEditor);
    if (refs.btnReminders) refs.btnReminders.addEventListener("click", toggleReminders);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) return;
      renderReminders();
      notifyReminders();
    });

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

  // Repas « menu » dans la semaine : la fiche liste les plats du menu, chacun ouvre sa recette.
  function openMenuSlot(slot) {
    if (!slot || slot.type !== "menu") return;
    const rows = slot.items.map(function (it) {
      const dish = getDish(it.dishId);
      if (!dish) return null;
      return el("button", {
        type: "button", class: "fete-dish",
        "aria-label": "Voir la recette : " + dish.name,
        onclick: function () { openRecipe(dish.id); }
      },
        el("img", { class: "fete-dish-img", src: dishImage(dish), alt: "", width: "52", height: "52", loading: "lazy" }),
        el("span", { class: "fete-dish-text" },
          el("span", { class: "fete-role", text: it.role }),
          el("span", { class: "fete-dish-name", text: dish.name })
        ),
        el("span", { class: "fete-go", text: "Recette" })
      );
    }).filter(Boolean);
    openModal(menuTitle(slot), el("div", { class: "fete-menu" }, rows));
  }

  // Planifier un menu de fête : choisir le jour et le repas, puis poser le menu dans la semaine.
  function openPlanFete(fete) {
    if (!fete) return;
    const dayKeys = DAYS.map(function (d) { return d.key; });
    let dayKey = dayKeys[todayDayIndex()] || dayKeys[0];
    let mealKey = "soir";
    const dayRow = el("div", { class: "chips", role: "group", "aria-label": "Jour du menu" });
    const mealRow = el("div", { class: "chips", role: "group", "aria-label": "Repas du menu" });
    const summary = el("p", { class: "muted small fete-plan-note" });

    function sync() {
      Array.from(dayRow.children).forEach(function (b) {
        const on = b.dataset.day === dayKey;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      Array.from(mealRow.children).forEach(function (b) {
        const on = b.dataset.meal === mealKey;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      const day = DAYS.find(function (d) { return d.key === dayKey; });
      const meal = MEALS.find(function (m) { return m.key === mealKey; });
      const old = state.week[dayKey] && state.week[dayKey][mealKey];
      summary.textContent = "Le menu " + fete.label + " est posé le " + day.label.toLowerCase() + " " + meal.label.toLowerCase() + (old ? ". Il remplace : " + slotInfo(old).name + "." : ".");
    }

    DAYS.forEach(function (d) {
      const btn = el("button", { type: "button", class: "chip", dataset: { day: d.key } }, d.label.slice(0, 3));
      btn.addEventListener("click", function () { dayKey = d.key; sync(); });
      dayRow.append(btn);
    });
    MEALS.forEach(function (m) {
      const btn = el("button", { type: "button", class: "chip", dataset: { meal: m.key } }, m.label);
      btn.addEventListener("click", function () { mealKey = m.key; sync(); });
      mealRow.append(btn);
    });

    const items = fete.menu.map(function (e) { return { role: e.role, dishId: e.dishId }; });
    const preview = el("ul", { class: "fete-plan-list" }, fete.menu.map(function (e) {
      const dish = getDish(e.dishId);
      if (!dish) return null;
      return el("li", null,
        el("span", { class: "fete-role", text: e.role }),
        el("span", { class: "fete-dish-name", text: dish.name })
      );
    }).filter(Boolean));

    const okBtn = el("button", {
      type: "button", class: "btn fete-plan-ok",
      onclick: function () {
        const day = DAYS.find(function (d) { return d.key === dayKey; });
        const meal = MEALS.find(function (m) { return m.key === mealKey; });
        state.week[dayKey][mealKey] = { type: "menu", fete: fete.key, items: items };
        save();
        closeModal();
        renderWeek();
        renderCourses();
        setTab("semaine");
        showToast("Menu " + fete.label + " planifié : " + day.label.toLowerCase() + " " + meal.label.toLowerCase() + ".");
      }
    }, "Planifier ce menu");

    sync();
    openModal("Planifier : menu " + fete.label, el("div", { class: "plan-form fete-plan-form" },
      el("p", { class: "muted small", text: "Choisis le jour et le repas. Tous les plats du menu sont ajoutés ensemble à la liste de courses." }),
      preview,
      el("h3", { class: "opt-label", text: "Jour" }),
      dayRow,
      el("h3", { class: "opt-label", text: "Repas" }),
      mealRow,
      summary,
      okBtn
    ));
  }

  // Onglet Fêtes : un menu par fête, avec toutes ses recettes rangées par rôle puis par ordre alphabétique.
  function renderFestes() {
    if (!refs.fetesList) return;
    refs.fetesList.innerHTML = "";
    FESTES.forEach(function (fete) {
      const tagged = state.dishes.filter(function (d) { return d.tags.indexOf(fete.key) !== -1; });
      if (tagged.length === 0) return;
      const ordered = [];
      fete.menu.forEach(function (entry) {
        const dish = getDish(entry.dishId);
        if (dish) ordered.push({ dish: dish, role: entry.role });
      });
      tagged.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "fr"); }).forEach(function (dish) {
        if (ordered.some(function (o) { return o.dish.id === dish.id; })) return;
        const known = fete.menu.find(function (m) { return m.dishId === dish.id; });
        ordered.push({ dish: dish, role: known ? known.role : "Recette" });
      });
      const hero = ordered[0].dish;
      refs.fetesList.append(
        el("article", { class: "fete-card", dataset: { fete: fete.key } },
          el("div", { class: "fete-head" },
            el("img", { class: "fete-hero", src: dishImage(hero), alt: "", width: "64", height: "64", loading: "lazy" }),
            el("div", null,
              el("h3", { text: fete.label }),
              el("p", { class: "muted small", text: fete.desc })
            )
          ),
          el("div", { class: "fete-menu" }, ordered.map(function (item) {
            return el("button", {
              type: "button", class: "fete-dish",
              "aria-label": "Voir la recette : " + item.dish.name,
              onclick: function () { openRecipe(item.dish.id); }
            },
              el("img", { class: "fete-dish-img", src: dishImage(item.dish), alt: "", width: "52", height: "52", loading: "lazy" }),
              el("span", { class: "fete-dish-text" },
                el("span", { class: "fete-role", text: item.role }),
                el("span", { class: "fete-dish-name", text: item.dish.name })
              ),
              el("span", { class: "fete-go", text: "Recette" })
            );
          })),
          el("button", {
            type: "button", class: "btn fete-plan",
            "aria-label": "Planifier le menu de " + fete.label + " sur la semaine",
            onclick: function () { openPlanFete(fete); }
          }, "Planifier ce menu"),
          el("p", { class: "muted small fete-count", text: ordered.length + (ordered.length > 1 ? " recettes" : " recette") + " pour cette fête." })
        )
      );
    });
    if (refs.fetesList.children.length === 0) {
      refs.fetesList.append(el("div", { class: "empty" }, el("p", { text: "Aucune recette de fête pour l'instant." })));
    }
  }

  function renderAll() {
    applyAppearance();
    renderPersons();
    renderWeek();
    renderCourses();
    renderDishes();
    renderFestes();
    updateInstallUi();
    updateRemindersUi();
    updateKidsUi();
    applyTab();
  }

  function init() {
    cacheDom();
    state = loadState();
    posterZoom = state.posterZoom || 1;
    posterCenterTodayPending = state.weekView === "table";
    EXTRA_RAYONS.forEach(function (r) {
      refs.extraRayon.append(el("option", { value: r, text: r }));
    });
    buildDishesFilter();
    bindEvents();
    window.addEventListener("hashchange", checkBackupLink);
    renderAll();
    registerServiceWorker();
    notifyReminders();
    checkBackupLink();
    if (pendingHistoryToast > 0) {
      const n = pendingHistoryToast;
      pendingHistoryToast = 0;
      showToast(n + " plat" + (n > 1 ? "s" : "") + " de la semaine passée ajouté" + (n > 1 ? "s" : "") + " à l'historique.");
    }
  }

  init();
})();
