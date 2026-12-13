const notions = [
  {
    "slug": "changements-etat",
    "title": "Changements d’état",
    "level": "6e",
    "theme": "Matière",
    "question": "Pourquoi la température peut-elle rester fixe alors qu’on chauffe l’eau ?",
    "steps": 8
  },
  {
    "slug": "conservation-masse",
    "title": "Conservation de la masse",
    "level": "6e",
    "theme": "Matière",
    "question": "Où passe la masse du sel quand il se dissout ?",
    "steps": 5
  },
  {
    "slug": "air-matiere",
    "title": "L’air est de la matière",
    "level": "6e",
    "theme": "Matière",
    "question": "Comment montrer que l’air prend de la place et possède une masse ?",
    "steps": 7
  },
  {
    "slug": "ombres-lumiere",
    "title": "Ombres et lumière",
    "level": "6e",
    "theme": "Optique",
    "question": "Pourquoi l’ombre grandit-elle quand la source se rapproche ?",
    "steps": 6
  },
  {
    "slug": "circuit-simple",
    "title": "Circuit simple et court-circuit",
    "level": "6e",
    "theme": "Électricité",
    "question": "Une lampe peut-elle s’éteindre alors que le circuit reste fermé ?",
    "steps": 6
  },
  {
    "slug": "modele-particulaire",
    "title": "Trois états, un modèle",
    "level": "5e",
    "theme": "Matière",
    "question": "Qu’est-ce qui change quand la matière passe d’un état à un autre ?",
    "steps": 6
  },
  {
    "slug": "transformation-chimique",
    "title": "Combustion du méthane",
    "level": "5e",
    "theme": "Chimie",
    "question": "Comment suivre les atomes pendant une combustion ?",
    "steps": 6
  },
  {
    "slug": "chaine-energetique",
    "title": "Chaîne énergétique",
    "level": "5e",
    "theme": "Énergie",
    "question": "Quelle part de l’énergie de la pile devient de la lumière ?",
    "steps": 6
  },
  {
    "slug": "vitesse-moyenne",
    "title": "Vitesse moyenne",
    "level": "5e",
    "theme": "Mouvement",
    "question": "Comment lire la vitesse d’un cycliste sur un graphique ?",
    "steps": 6
  },
  {
    "slug": "loi-ohm",
    "title": "Loi d’Ohm",
    "level": "4e",
    "theme": "Électricité",
    "question": "Comment la résistance modifie-t-elle l’intensité du courant ?",
    "steps": 6
  },
  {
    "slug": "lois-associations",
    "title": "Série ou dérivation ?",
    "level": "4e",
    "theme": "Électricité",
    "question": "Qu’est-ce qui se partage entre deux branches d’un circuit ?",
    "steps": 6
  },
  {
    "slug": "masse-volumique",
    "title": "Masse volumique",
    "level": "4e",
    "theme": "Matière",
    "question": "Comment distinguer deux métaux qui occupent le même volume ?",
    "steps": 6
  },
  {
    "slug": "archimede",
    "title": "Poussée d’Archimède",
    "level": "4e",
    "theme": "Forces",
    "question": "Pourquoi un cube plus lourd s’enfonce-t-il davantage sans forcément couler ?",
    "steps": 6
  },
  {
    "slug": "gravitation-universelle",
    "title": "Gravitation universelle",
    "level": "3e",
    "theme": "Mécanique",
    "question": "Que devient l’attraction si deux masses se rapprochent ?",
    "steps": 6
  },
  {
    "slug": "poids-et-masse",
    "title": "Poids et masse",
    "level": "3e",
    "theme": "Mécanique",
    "question": "Pourquoi un même objet pèse-t-il moins sur la Lune ?",
    "steps": 5
  },
  {
    "slug": "energie-cinetique",
    "title": "Énergie cinétique",
    "level": "3e",
    "theme": "Énergie",
    "question": "Pourquoi doubler la vitesse change-t-il autant le freinage ?",
    "steps": 6
  },
  {
    "slug": "tension-alternative",
    "title": "Tension alternative",
    "level": "3e",
    "theme": "Électricité",
    "question": "Comment lire une tension qui change régulièrement de signe ?",
    "steps": 6
  },
  {
    "slug": "propagation-du-son",
    "title": "Propagation du son",
    "level": "3e",
    "theme": "Ondes",
    "question": "Comment mesurer la vitesse du son à l’aide de deux microphones ?",
    "steps": 6
  },
  {
    "slug": "puissance-energie",
    "title": "Puissance et énergie",
    "level": "3e",
    "theme": "Électricité",
    "question": "Comment passer de la puissance d’un appareil à l’énergie consommée ?",
    "steps": 6
  },
  {
    "slug": "echelle-de-ph",
    "title": "L’échelle de pH",
    "level": "3e",
    "theme": "Chimie",
    "question": "Que révèle la couleur d’une bandelette de pH ?",
    "steps": 6
  },
  {
    "slug": "refraction-snell",
    "title": "Réfraction de la lumière",
    "level": "2nde",
    "theme": "Optique",
    "question": "Pourquoi un rayon lumineux change-t-il de direction en entrant dans l’eau ?",
    "steps": 5
  },
  {
    "slug": "dispersion-prisme",
    "title": "Dispersion par un prisme",
    "level": "2nde",
    "theme": "Optique",
    "question": "Comment un prisme sépare-t-il les couleurs de la lumière blanche ?",
    "steps": 5
  },
  {
    "slug": "lentille-convergente",
    "title": "Lentille convergente",
    "level": "2nde",
    "theme": "Optique",
    "question": "Où placer un objet pour que son image ait la même taille que lui ?",
    "steps": 6
  },
  {
    "slug": "principe-inertie",
    "title": "Principe d’inertie",
    "level": "2nde",
    "theme": "Mécanique",
    "question": "Faut-il continuer à pousser un palet pour qu’il avance ?",
    "steps": 6
  },
  {
    "slug": "reactif-limitant",
    "title": "Réactif limitant",
    "level": "2nde",
    "theme": "Chimie",
    "question": "Quel réactif sera épuisé en premier ?",
    "steps": 7
  },
  {
    "slug": "niveau-sonore",
    "title": "Niveau sonore en dB",
    "level": "2nde",
    "theme": "Acoustique",
    "question": "Pourquoi deux sources de 70 dB ne produisent-elles pas 140 dB ?",
    "steps": 6
  },
  {
    "slug": "vsepr-polarite",
    "title": "Forme des molécules (VSEPR)",
    "level": "1re spé",
    "theme": "Chimie",
    "question": "Pourquoi les dipôles de certaines molécules se compensent-ils ?",
    "steps": 7
  },
  {
    "slug": "dosage-beer-lambert",
    "title": "Dosage par étalonnage",
    "level": "1re spé",
    "theme": "Chimie",
    "question": "Comment déduire une concentration de la lumière absorbée ?",
    "steps": 6
  },
  {
    "slug": "synthese-couleurs",
    "title": "Synthèse des couleurs",
    "level": "1re spé",
    "theme": "Optique",
    "question": "Pourquoi trois lumières donnent-elles du blanc et trois filtres du noir ?",
    "steps": 6
  },
  {
    "slug": "onde-vitesse",
    "title": "Ondes périodiques",
    "level": "1re spé",
    "theme": "Ondes",
    "question": "Comment relier la distance entre deux crêtes au rythme des oscillations ?",
    "steps": 6
  },
  {
    "slug": "loi-mariotte",
    "title": "Loi de Mariotte",
    "level": "1re spé",
    "theme": "Gaz",
    "question": "Comment la pression réagit-elle quand on réduit le volume d’un gaz ?",
    "steps": 7
  },
  {
    "slug": "energie-mecanique",
    "title": "Conservation de l’énergie mécanique",
    "level": "1re spé",
    "theme": "Mécanique",
    "question": "Comment l’énergie d’un pendule change-t-elle de forme ?",
    "steps": 7
  },
  {
    "slug": "titrage-colorimetrique",
    "title": "Titrage colorimétrique",
    "level": "1re spé",
    "theme": "Chimie",
    "question": "Comment un changement de couleur révèle-t-il la concentration d’un acide ?",
    "steps": 6
  },
  {
    "slug": "effet-de-serre",
    "title": "Bilan radiatif et effet de serre",
    "level": "1re ens. sci.",
    "theme": "Climat",
    "question": "Comment le sol peut-il émettre plus d’énergie qu’il n’en reçoit du Soleil ?",
    "steps": 7
  },
  {
    "slug": "oscillateur-harmonique",
    "title": "Oscillateur harmonique",
    "level": "Tle bonus",
    "theme": "Mécanique",
    "question": "Un ressort oscille-t-il plus vite quand on l’étire davantage ?",
    "steps": 8
  },
  {
    "slug": "quantite-de-mouvement",
    "title": "Quantité de mouvement",
    "level": "Tle spé",
    "theme": "Mécanique",
    "question": "Comment deux billes échangent-elles leur mouvement lors d’un choc ?",
    "steps": 5
  },
  {
    "slug": "mouvement-projectile",
    "title": "Mouvement de projectile",
    "level": "Tle spé",
    "theme": "Mouvement",
    "question": "Pourquoi une balle lancée en l’air décrit-elle une parabole ?",
    "steps": 6
  },
  {
    "slug": "lois-de-kepler",
    "title": "Lois de Kepler",
    "level": "Tle spé",
    "theme": "Astronomie",
    "question": "Pourquoi les planètes ne parcourent-elles pas leur orbite à vitesse constante ?",
    "steps": 5
  },
  {
    "slug": "effet-doppler",
    "title": "Effet Doppler",
    "level": "Tle spé",
    "theme": "Ondes",
    "question": "Pourquoi une sirène change-t-elle de hauteur en passant devant nous ?",
    "steps": 7
  },
  {
    "slug": "diffraction-fente",
    "title": "Diffraction par une fente",
    "level": "Tle spé",
    "theme": "Optique",
    "question": "Pourquoi une fente plus étroite produit-elle une tache plus large ?",
    "steps": 6
  },
  {
    "slug": "interferences-young",
    "title": "Interférences de Young",
    "level": "Tle spé",
    "theme": "Optique",
    "question": "Pourquoi deux fentes lumineuses créent-elles des bandes sombres ?",
    "steps": 5
  },
  {
    "slug": "circuit-rc",
    "title": "Charge d’un condensateur",
    "level": "Tle spé",
    "theme": "Électricité",
    "question": "Qu’est-ce qui détermine la durée de charge d’un condensateur ?",
    "steps": 6
  },
  {
    "slug": "cinetique-chimique",
    "title": "Cinétique chimique",
    "level": "Tle spé",
    "theme": "Chimie",
    "question": "Comment lire la vitesse de disparition d’un réactif sur une courbe ?",
    "steps": 6
  },
  {
    "slug": "quotient-de-reaction",
    "title": "Quotient de réaction",
    "level": "Tle spé",
    "theme": "Chimie",
    "question": "Comment prévoir dans quel sens un mélange va évoluer ?",
    "steps": 7
  },
  {
    "slug": "titrage-ph-metrique",
    "title": "Titrage pH-métrique",
    "level": "Tle spé",
    "theme": "Chimie",
    "question": "Où lire le volume équivalent sur une courbe de titrage ?",
    "steps": 6
  },
  {
    "slug": "pile-electrochimique",
    "title": "Pile électrochimique",
    "level": "Tle spé",
    "theme": "Électrochimie",
    "question": "De quoi dépend la durée de fonctionnement d’une pile ?",
    "steps": 5
  },
  {
    "slug": "electrolyse",
    "title": "Électrolyse",
    "level": "Tle spé",
    "theme": "Électrochimie",
    "question": "Comment relier la masse déposée à la charge électrique transférée ?",
    "steps": 6
  },
  {
    "slug": "decroissance-radioactive",
    "title": "Décroissance radioactive",
    "level": "Tle spé",
    "theme": "Physique nucléaire",
    "question": "Pourquoi le nombre de noyaux restants décroît-il par moitiés successives ?",
    "steps": 6
  },
  {
    "slug": "niveau-sonore-log",
    "title": "Décibels et logarithmes",
    "level": "Tle spé",
    "theme": "Acoustique",
    "question": "Comment représenter des intensités sonores qui varient d’un facteur mille milliards ?",
    "steps": 7
  }
];