const notions = [
  {
    "slug": "jour-nuit",
    "title": "Jour et nuit",
    "level": "6e",
    "theme": "Astronomie",
    "question": "Pourquoi la nuit tombe-t-elle alors que le Soleil brille toujours ?",
    "steps": 7
  },
  {
    "slug": "saisons",
    "title": "Les saisons",
    "level": "6e",
    "theme": "Astronomie",
    "question": "Pourquoi les journées sont-elles plus longues en été ?",
    "steps": 7
  },
  {
    "slug": "phases-lune",
    "title": "Phases de la Lune",
    "level": "6e",
    "theme": "Astronomie",
    "question": "Pourquoi la Lune change-t-elle de forme à nos yeux ?",
    "steps": 7
  },
  {
    "slug": "cycle-eau",
    "title": "Cycle de l’eau",
    "level": "6e",
    "theme": "Environnement",
    "question": "Comment l’eau de mer peut-elle devenir de la pluie ?",
    "steps": 7
  },
  {
    "slug": "chaine-alimentaire",
    "title": "Chaîne alimentaire",
    "level": "6e",
    "theme": "Écologie",
    "question": "Pourquoi reste-t-il moins d’énergie au sommet de la chaîne ?",
    "steps": 7
  },
  {
    "slug": "cellule",
    "title": "La cellule",
    "level": "5e",
    "theme": "Cellules",
    "question": "Qu’ont en commun une cellule animale et une cellule végétale ?",
    "steps": 7
  },
  {
    "slug": "ventilation-pulmonaire",
    "title": "Des poumons aux alvéoles",
    "level": "5e",
    "theme": "Respiration",
    "question": "Comment le dioxygène de l’air rejoint-il le sang ?",
    "steps": 7
  },
  {
    "slug": "digestion",
    "title": "Digestion et absorption",
    "level": "5e",
    "theme": "Nutrition",
    "question": "À quel endroit les nutriments passent-ils dans le sang ?",
    "steps": 7
  },
  {
    "slug": "double-circulation",
    "title": "La double circulation",
    "level": "5e",
    "theme": "Circulation",
    "question": "Pourquoi le sang traverse-t-il deux fois le cœur en un tour ?",
    "steps": 7
  },
  {
    "slug": "fecondation-divisions",
    "title": "De la fécondation à l’embryon",
    "level": "5e",
    "theme": "Reproduction",
    "question": "Comment une cellule unique donne-t-elle un embryon ?",
    "steps": 7
  },
  {
    "slug": "seismes-epicentre",
    "title": "Localiser un séisme",
    "level": "5e",
    "theme": "Géologie",
    "question": "Comment trois stations permettent-elles de localiser un séisme ?",
    "steps": 7
  },
  {
    "slug": "eruption-volcanique",
    "title": "Deux types d’éruptions",
    "level": "5e",
    "theme": "Volcanisme",
    "question": "Pourquoi certaines éruptions produisent-elles des panaches de cendres ?",
    "steps": 7
  },
  {
    "slug": "adn",
    "title": "L’ADN, un message",
    "level": "4e",
    "theme": "Génétique",
    "question": "Comment quatre lettres suffisent-elles à écrire un message ?",
    "steps": 7
  },
  {
    "slug": "mitose",
    "title": "La mitose, copie conforme",
    "level": "4e",
    "theme": "Génétique",
    "question": "Comment deux cellules filles reçoivent-elles les mêmes chromosomes ?",
    "steps": 7
  },
  {
    "slug": "depression-fronts",
    "title": "Dépression et fronts",
    "level": "4e",
    "theme": "Atmosphère",
    "question": "Pourquoi précipitations et fronts se déplacent-ils ensemble ?",
    "steps": 7
  },
  {
    "slug": "meteo-climat",
    "title": "Météo ou climat ?",
    "level": "4e",
    "theme": "Climat",
    "question": "Une journée chaude suffit-elle à décrire le climat ?",
    "steps": 8
  },
  {
    "slug": "temps-reaction",
    "title": "Temps de réaction",
    "level": "4e",
    "theme": "Système nerveux",
    "question": "Que se passe-t-il entre la perception et le geste ?",
    "steps": 7
  },
  {
    "slug": "dorsale-subduction",
    "title": "Dorsales et subduction",
    "level": "3e",
    "theme": "Tectonique",
    "question": "Pourquoi le plancher océanique est-il plus jeune près des dorsales ?",
    "steps": 7
  },
  {
    "slug": "selection-naturelle",
    "title": "La sélection naturelle",
    "level": "3e",
    "theme": "Évolution",
    "question": "Comment la couleur du milieu favorise-t-elle certains papillons ?",
    "steps": 6
  },
  {
    "slug": "fecondation-diversite",
    "title": "Fécondation et diversité",
    "level": "3e",
    "theme": "Génétique",
    "question": "Pourquoi deux enfants des mêmes parents peuvent-ils être différents ?",
    "steps": 7
  },
  {
    "slug": "immunite-vaccination",
    "title": "Immunité et vaccination",
    "level": "3e",
    "theme": "Immunité",
    "question": "Pourquoi la seconde réponse immunitaire est-elle plus rapide ?",
    "steps": 7
  },
  {
    "slug": "photosynthese",
    "title": "La photosynthèse",
    "level": "2nde",
    "theme": "Métabolisme",
    "question": "Comment une feuille fabrique-t-elle de la matière organique ?",
    "steps": 7
  },
  {
    "slug": "respiration-cellulaire",
    "title": "La respiration cellulaire",
    "level": "2nde",
    "theme": "Métabolisme",
    "question": "Comment une cellule utilise-t-elle l’énergie du glucose ?",
    "steps": 7
  },
  {
    "slug": "erosion-paysages",
    "title": "Érosion des paysages",
    "level": "2nde",
    "theme": "Géologie",
    "question": "Où finit la matière arrachée aux montagnes ?",
    "steps": 7
  },
  {
    "slug": "cycle-menstruel",
    "title": "Cycle menstruel et hormones",
    "level": "2nde",
    "theme": "Reproduction",
    "question": "Comment évoluent l’ovaire et la muqueuse utérine au cours du cycle ?",
    "steps": 7
  },
  {
    "slug": "derive-genetique",
    "title": "La dérive génétique",
    "level": "2nde",
    "theme": "Évolution",
    "question": "Comment le hasard peut-il faire disparaître un allèle ?",
    "steps": 6
  },
  {
    "slug": "replication-adn",
    "title": "Réplication de l’ADN",
    "level": "1re spé",
    "theme": "Génétique",
    "question": "Comment une copie d’ADN conserve-t-elle la séquence de départ ?",
    "steps": 6
  },
  {
    "slug": "immunite-adaptative",
    "title": "Immunité adaptative",
    "level": "1re spé",
    "theme": "Immunité",
    "question": "Pourquoi certains lymphocytes se multiplient-ils après un contact ?",
    "steps": 7
  },
  {
    "slug": "gps-plaques",
    "title": "Les plaques par GPS",
    "level": "1re spé",
    "theme": "Tectonique",
    "question": "Comment mesurer le mouvement des plaques depuis la surface ?",
    "steps": 6
  },
  {
    "slug": "ondes-sismiques-globe",
    "title": "L’intérieur du globe",
    "level": "1re spé",
    "theme": "Géophysique",
    "question": "Comment les séismes révèlent-ils un noyau externe liquide ?",
    "steps": 6
  },
  {
    "slug": "pyramide-energies",
    "title": "Pyramide des énergies",
    "level": "1re spé",
    "theme": "Écologie",
    "question": "Pourquoi la pyramide se rétrécit-elle à chaque étage ?",
    "steps": 6
  },
  {
    "slug": "cancer-clonal",
    "title": "Cancer et expansion clonale",
    "level": "1re spé",
    "theme": "Cellules",
    "question": "Comment une population de cellules apparentées peut-elle se diversifier ?",
    "steps": 7
  },
  {
    "slug": "transcription-traduction",
    "title": "Du gène à la protéine",
    "level": "1re spé",
    "theme": "Génétique",
    "question": "Comment une séquence de bases détermine-t-elle une protéine ?",
    "steps": 7
  },
  {
    "slug": "effet-de-serre-climat",
    "title": "Effet de serre et climat",
    "level": "1re ens. sci.",
    "theme": "Climat",
    "question": "Comment le CO₂ modifie-t-il les échanges d’énergie de la Terre ?",
    "steps": 6
  },
  {
    "slug": "phylogenie",
    "title": "Arbre de parenté",
    "level": "Tle spé",
    "theme": "Évolution",
    "question": "Comment lire la parenté sur un arbre évolutif ?",
    "steps": 6
  },
  {
    "slug": "datation-relative",
    "title": "Datation relative",
    "level": "Tle spé",
    "theme": "Géologie",
    "question": "Comment reconstituer une histoire sans connaître les dates ?",
    "steps": 6
  },
  {
    "slug": "carbone-14",
    "title": "Datation au carbone 14",
    "level": "Tle spé",
    "theme": "Datation",
    "question": "Comment la fraction de carbone 14 restante indique-t-elle un âge ?",
    "steps": 7
  },
  {
    "slug": "cycle-carbone",
    "title": "Cycle du carbone",
    "level": "Tle spé",
    "theme": "Climat",
    "question": "Où va le carbone libéré par les combustions ?",
    "steps": 6
  },
  {
    "slug": "meiose",
    "title": "Méiose et brassages",
    "level": "Tle spé",
    "theme": "Génétique",
    "question": "Pourquoi les gamètes ne portent-ils pas tous les mêmes chromosomes ?",
    "steps": 7
  },
  {
    "slug": "hardy-weinberg",
    "title": "Hardy-Weinberg",
    "level": "Tle spé",
    "theme": "Génétique",
    "question": "Comment prévoir la fréquence des génotypes à partir des allèles ?",
    "steps": 6
  },
  {
    "slug": "domestication-ble",
    "title": "Domestication du blé",
    "level": "Tle spé",
    "theme": "Évolution",
    "question": "Comment les récoltes successives transforment-elles le blé ?",
    "steps": 6
  },
  {
    "slug": "reflexe-myotatique",
    "title": "Le réflexe myotatique",
    "level": "Tle spé",
    "theme": "Système nerveux",
    "question": "Pourquoi la jambe réagit-elle sans commande volontaire ?",
    "steps": 6
  },
  {
    "slug": "contraction-musculaire",
    "title": "La contraction musculaire",
    "level": "Tle spé",
    "theme": "Muscles",
    "question": "Comment un muscle raccourcit-il sans raccourcir ses filaments ?",
    "steps": 6
  },
  {
    "slug": "regulation-glycemie",
    "title": "La régulation de la glycémie",
    "level": "Tle spé",
    "theme": "Physiologie",
    "question": "Comment le corps atténue-t-il les variations de glucose sanguin ?",
    "steps": 7
  }
];