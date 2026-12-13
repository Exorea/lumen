const notions = [
  {
    "slug": "donnees",
    "title": "Trier un tableau",
    "level": "SNT",
    "theme": "Données structurées",
    "question": "Comment trier les distances sans mélanger les villes ?",
    "steps": 6
  },
  {
    "slug": "position",
    "title": "Se situer sur une carte",
    "level": "SNT",
    "theme": "Géolocalisation",
    "question": "Pourquoi une seule distance ne donne-t-elle pas une position ?",
    "steps": 6
  },
  {
    "slug": "serre",
    "title": "La serre connectée",
    "level": "SNT",
    "theme": "Objets connectés",
    "question": "Quand la serre envoie-t-elle une alerte ?",
    "steps": 6
  },
  {
    "slug": "pixels-rvb",
    "title": "Image : pixels et RVB",
    "level": "SNT",
    "theme": "Photographie",
    "question": "Comment fabriquer du jaune avec de la lumière ?",
    "steps": 7
  },
  {
    "slug": "paquets-tcp",
    "title": "Paquets et TCP/IP",
    "level": "SNT",
    "theme": "Internet",
    "question": "Comment retrouver un fichier malgré une perte ?",
    "steps": 7
  },
  {
    "slug": "routage",
    "title": "Le routage",
    "level": "SNT",
    "theme": "Internet",
    "question": "Que devient un message si une liaison tombe ?",
    "steps": 7
  },
  {
    "slug": "web",
    "title": "Le web",
    "level": "SNT",
    "theme": "Web",
    "question": "Que se passe-t-il quand tu suis un lien ?",
    "steps": 7
  },
  {
    "slug": "graphes",
    "title": "Les graphes",
    "level": "SNT",
    "theme": "Réseaux sociaux",
    "question": "Combien de relations séparent deux personnes ?",
    "steps": 7
  },
  {
    "slug": "compression",
    "title": "La compression",
    "level": "SNT",
    "theme": "Photographie",
    "question": "Pourquoi une image compressée perd-elle parfois ses détails ?",
    "steps": 7
  },
  {
    "slug": "binaire",
    "title": "Le bit et le binaire",
    "level": "1re",
    "theme": "Représentation",
    "question": "Comment huit ampoules représentent-elles un nombre ?",
    "steps": 8
  },
  {
    "slug": "octet",
    "title": "L'octet",
    "level": "1re",
    "theme": "Représentation",
    "question": "Quelle quantité d’information tient dans un octet ?",
    "steps": 6
  },
  {
    "slug": "unicode",
    "title": "Texte : d'ASCII à Unicode",
    "level": "1re",
    "theme": "Représentation",
    "question": "Pourquoi deux lettres occupent-elles des tailles différentes ?",
    "steps": 7
  },
  {
    "slug": "boole",
    "title": "L'algèbre de Boole",
    "level": "1re",
    "theme": "Logique",
    "question": "Comment vérifier deux expressions logiques ?",
    "steps": 5
  },
  {
    "slug": "portes-logiques",
    "title": "Les portes logiques",
    "level": "1re",
    "theme": "Architecture",
    "question": "Comment une porte logique prend-elle une décision ?",
    "steps": 6
  },
  {
    "slug": "additionneur",
    "title": "L'additionneur",
    "level": "1re",
    "theme": "Architecture",
    "question": "Comment le circuit transmet-il une retenue ?",
    "steps": 8
  },
  {
    "slug": "von-neumann",
    "title": "L'architecture von Neumann",
    "level": "1re",
    "theme": "Architecture",
    "question": "Où la machine conserve-t-elle ses instructions ?",
    "steps": 7
  },
  {
    "slug": "processeur",
    "title": "Le processeur",
    "level": "1re",
    "theme": "Architecture",
    "question": "Comment le processeur exécute-t-il une addition ?",
    "steps": 7
  },
  {
    "slug": "algorithme",
    "title": "Qu'est-ce qu'un algorithme ?",
    "level": "1re",
    "theme": "Algorithmique",
    "question": "Comment trouver une longueur commune par soustractions ?",
    "steps": 7
  },
  {
    "slug": "dichotomie",
    "title": "La recherche dichotomique",
    "level": "1re",
    "theme": "Algorithmique",
    "question": "Comment trouver une page sans tout feuilleter ?",
    "steps": 8
  },
  {
    "slug": "knn",
    "title": "Les k plus proches voisins",
    "level": "1re",
    "theme": "Algorithmique",
    "question": "Comment classer un point inconnu ?",
    "steps": 7
  },
  {
    "slug": "sql",
    "title": "Interroger une base en SQL",
    "level": "Tle",
    "theme": "Bases de données",
    "question": "Comment ne garder que les trajets assez longs ?",
    "steps": 6
  },
  {
    "slug": "recursivite",
    "title": "La récursivité",
    "level": "Tle",
    "theme": "Programmation",
    "question": "Pourquoi une fonction peut-elle s’appeler elle-même ?",
    "steps": 6
  },
  {
    "slug": "trier",
    "title": "Trier",
    "level": "Tle",
    "theme": "Diviser pour régner",
    "question": "Pourquoi fusionner de petits tableaux triés ?",
    "steps": 7
  },
  {
    "slug": "complexite",
    "title": "La complexité",
    "level": "Tle",
    "theme": "Algorithmique",
    "question": "Que change un doublement de la taille des données ?",
    "steps": 6
  },
  {
    "slug": "activation",
    "title": "Les fonctions d'activation",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Pourquoi ajouter une fonction non linéaire entre deux couches ?",
    "steps": 7
  },
  {
    "slug": "attention",
    "title": "L’attention",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Quels indices relient le pronom « il » au renard ?",
    "steps": 7
  },
  {
    "slug": "bascule",
    "title": "La mémoire : la bascule",
    "level": "Atelier",
    "theme": "Machines et langages",
    "question": "Comment deux portes logiques retiennent-elles un seul bit de mémoire ?",
    "steps": 8
  },
  {
    "slug": "chiffrement",
    "title": "Le chiffrement",
    "level": "Atelier",
    "theme": "Données",
    "question": "Pourquoi le chiffre de César protège-t-il mal un message ?",
    "steps": 7
  },
  {
    "slug": "cnn",
    "title": "Les réseaux convolutifs (CNN)",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Comment des filtres qui repèrent des contours aident-ils à reconnaître un chat ?",
    "steps": 7
  },
  {
    "slug": "compilation",
    "title": "La compilation",
    "level": "Atelier",
    "theme": "Machines et langages",
    "question": "À quel moment les instructions sont-elles traduites ?",
    "steps": 6
  },
  {
    "slug": "descente-gradient",
    "title": "La descente de gradient",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Pourquoi la descente de gradient hésite-t-elle entre pas trop grand et trop petit ?",
    "steps": 8
  },
  {
    "slug": "echantillonnage",
    "title": "Son : échantillonnage",
    "level": "Atelier",
    "theme": "Données",
    "question": "Que perd-on quand on mesure trop rarement un signal sonore ?",
    "steps": 7
  },
  {
    "slug": "embeddings",
    "title": "Les plongements (embeddings)",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Pourquoi le mot roi se retrouve-t-il près de reine ?",
    "steps": 7
  },
  {
    "slug": "hachage",
    "title": "Le hachage",
    "level": "Atelier",
    "theme": "Données",
    "question": "Pourquoi deux textes identiques donnent-ils toujours la même empreinte ?",
    "steps": 7
  },
  {
    "slug": "hallucinations",
    "title": "Les hallucinations",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Comment repérer une réponse plausible mais inventée ?",
    "steps": 6
  },
  {
    "slug": "hasard",
    "title": "Le hasard",
    "level": "Atelier",
    "theme": "Données",
    "question": "Les générateurs de nombres aléatoires sont-ils vraiment imprévisibles ?",
    "steps": 6
  },
  {
    "slug": "machine-turing",
    "title": "La machine de Turing",
    "level": "Atelier",
    "theme": "Machines et langages",
    "question": "Comment une simple tête de lecture peut-elle effectuer n'importe quel calcul ?",
    "steps": 8
  },
  {
    "slug": "perceptron",
    "title": "Le neurone et le perceptron",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Comment un neurone artificiel sépare-t-il deux groupes de points ?",
    "steps": 5
  },
  {
    "slug": "pre-entrainement",
    "title": "Pré-entraînement et ajustement",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Que change l’ajustement d’un modèle après son premier entraînement ?",
    "steps": 7
  },
  {
    "slug": "predire-token",
    "title": "Prédire le mot suivant",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Pourquoi le mot choisi change-t-il alors que le modèle reste identique ?",
    "steps": 8
  },
  {
    "slug": "programme",
    "title": "Des machines à calculer au programme",
    "level": "Atelier",
    "theme": "Machines et langages",
    "question": "Que se passe-t-il quand une machine calcule toute seule ?",
    "steps": 7
  },
  {
    "slug": "regression",
    "title": "La régression",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Comment tracer la meilleure droite parmi quatre points dispersés ?",
    "steps": 6
  },
  {
    "slug": "retropropagation",
    "title": "La rétropropagation",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Comment un réseau apprend-il de ses erreurs de prédiction ?",
    "steps": 6
  },
  {
    "slug": "sur-apprentissage",
    "title": "Le sur-apprentissage",
    "level": "Atelier",
    "theme": "Apprentissage automatique",
    "question": "Pourquoi un modèle qui colle aux exemples échoue ailleurs ?",
    "steps": 7
  },
  {
    "slug": "temperature",
    "title": "La température et l’échantillonnage",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Pourquoi le même modèle donne-t-il des réponses différentes selon un réglage ?",
    "steps": 6
  },
  {
    "slug": "tokens",
    "title": "Les tokens",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Que voit réellement le modèle quand tu lui envoies une phrase ?",
    "steps": 6
  },
  {
    "slug": "transformer",
    "title": "Le transformer",
    "level": "Atelier",
    "theme": "IA générative",
    "question": "Comment un modèle lit-il toute une phrase en parallèle ?",
    "steps": 8
  }
];