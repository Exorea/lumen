const notions = [
  {
    "slug": "centre",
    "title": "Occuper le centre",
    "level": "Atelier",
    "theme": "Principes",
    "question": "Comment une pièce placée au centre contrôle-t-elle davantage de cases ?",
    "steps": 5
  },
  {
    "slug": "developpement",
    "title": "Développer avant d'attaquer",
    "level": "Atelier",
    "theme": "Principes",
    "question": "Que se passe-t-il si tu attaques avec seulement deux pièces ?",
    "steps": 6
  },
  {
    "slug": "roque",
    "title": "Roquer tôt",
    "level": "Atelier",
    "theme": "Principes",
    "question": "Où mets-tu ton roi pour le mettre à l’abri rapidement ?",
    "steps": 6
  },
  {
    "slug": "tempo",
    "title": "Le tempo",
    "level": "Atelier",
    "theme": "Principes",
    "question": "Quel risque prends-tu en jouant deux fois la même pièce dans l’ouverture ?",
    "steps": 5
  },
  {
    "slug": "italienne",
    "title": "La partie italienne",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Quelle case du camp noir le fou blanc vise-t-il depuis c4 ?",
    "steps": 5
  },
  {
    "slug": "espagnole",
    "title": "La partie espagnole",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Pourquoi le fou blanc se place-t-il en b5 face au cavalier noir ?",
    "steps": 7
  },
  {
    "slug": "ecossaise",
    "title": "La partie écossaise",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Comment la poussée du pion en d4 ouvre-t-elle le centre ?",
    "steps": 5
  },
  {
    "slug": "gambit-roi",
    "title": "Le gambit du roi",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Que cherchent les Blancs en offrant leur pion f ?",
    "steps": 5
  },
  {
    "slug": "gambit-evans",
    "title": "Le gambit Evans",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Pourquoi les Blancs offrent-ils leur pion b pour attirer le fou noir ?",
    "steps": 5
  },
  {
    "slug": "gambit-dame",
    "title": "Le gambit dame",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Comment le pion blanc en c4 remet-il en cause le contrôle de d5 ?",
    "steps": 6
  },
  {
    "slug": "sicilienne",
    "title": "La défense sicilienne",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Quelle asymétrie crées-tu en répondant c5 au lieu de e5 ?",
    "steps": 5
  },
  {
    "slug": "francaise",
    "title": "La défense française",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Pourquoi la défense française place-t-elle un pion sur e6 rapidement ?",
    "steps": 5
  },
  {
    "slug": "caro-kann",
    "title": "La défense Caro-Kann",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Pourquoi c6 puis d5 forment-ils un mur difficile à percer ?",
    "steps": 5
  },
  {
    "slug": "est-indienne",
    "title": "La défense est-indienne",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Quelle grande diagonale le fou noir contrôle-t-il depuis g7 ?",
    "steps": 5
  },
  {
    "slug": "londres",
    "title": "Le système de Londres",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Comment reconnaître le système de Londres à la position du fou blanc ?",
    "steps": 5
  },
  {
    "slug": "anglaise",
    "title": "La partie anglaise",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Pourquoi le pion c avance-t-il tôt dans cette ouverture ?",
    "steps": 5
  },
  {
    "slug": "arbre",
    "title": "L'arbre des ouvertures",
    "level": "Atelier",
    "theme": "Ouvertures",
    "question": "Comment comparer les différentes réponses possibles à un même coup ?",
    "steps": 5
  },
  {
    "slug": "berger",
    "title": "Le coup du berger",
    "level": "Atelier",
    "theme": "Pièges",
    "question": "Pourquoi le fou et la dame visent-ils ensemble la case f7 ?",
    "steps": 6
  },
  {
    "slug": "mat-du-sot",
    "title": "Le mat du sot",
    "level": "Atelier",
    "theme": "Pièges",
    "question": "Pourquoi avancer f3 puis g4 ouvre-t-il la diagonale du roi ?",
    "steps": 5
  },
  {
    "slug": "legal",
    "title": "Le mat de Légal",
    "level": "Atelier",
    "theme": "Pièges",
    "question": "Pourquoi les Blancs peuvent-ils laisser leur dame en prise ?",
    "steps": 7
  },
  {
    "slug": "fegatello",
    "title": "L'attaque Fegatello",
    "level": "Atelier",
    "theme": "Pièges",
    "question": "Pourquoi la case f7 est-elle la cible privilégiée des attaques rapides ?",
    "steps": 7
  },
  {
    "slug": "elephant",
    "title": "Le piège de l'éléphant",
    "level": "Atelier",
    "theme": "Pièges",
    "question": "Pourquoi le clouage du cavalier noir en f6 est-il trompeur ?",
    "steps": 6
  },
  {
    "slug": "fourchette",
    "title": "La fourchette",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Comment le cavalier attaque-t-il deux pièces en un seul coup ?",
    "steps": 5
  },
  {
    "slug": "clouage",
    "title": "Le clouage",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Quelle pièce se retrouverait menacée si la pièce clouée bougeait ?",
    "steps": 5
  },
  {
    "slug": "enfilade",
    "title": "L'enfilade",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Quelle pièce devient vulnérable quand la première s’écarte de la ligne ?",
    "steps": 5
  },
  {
    "slug": "decouverte",
    "title": "L'attaque à la découverte",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Que révèles-tu en déplaçant ta pièce qui masquait une attaque ?",
    "steps": 5
  },
  {
    "slug": "echec-double",
    "title": "L'échec double",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Pourquoi faut-il déplacer le roi quand deux pièces lui donnent échec ?",
    "steps": 5
  },
  {
    "slug": "non-protegee",
    "title": "La pièce non protégée",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Comment repérer une pièce que personne ne défend ?",
    "steps": 6
  },
  {
    "slug": "surcharge",
    "title": "La surcharge",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Pourquoi le défenseur ne peut-il pas sauver ses deux pièces ?",
    "steps": 6
  },
  {
    "slug": "deviation",
    "title": "La déviation",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Comment attirer une pièce loin de la case qu’elle défend ?",
    "steps": 6
  },
  {
    "slug": "elimination",
    "title": "L'élimination du défenseur",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Que devient la menace si tu captures la pièce qui la neutralise ?",
    "steps": 5
  },
  {
    "slug": "interception",
    "title": "L'interception",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Où intercaler une pièce pour interrompre une ligne de défense ?",
    "steps": 5
  },
  {
    "slug": "rayons-x",
    "title": "Les rayons X",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Quelle menace se cache derrière la première pièce sur cette ligne ?",
    "steps": 5
  },
  {
    "slug": "coup-intermediaire",
    "title": "Le coup intermédiaire",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Quel coup plus urgent peux-tu jouer avant de reprendre une pièce ?",
    "steps": 5
  },
  {
    "slug": "perpetuel",
    "title": "L'échec perpétuel",
    "level": "Atelier",
    "theme": "Tactiques",
    "question": "Comment une série d’échecs peut-elle sauver une position perdue ?",
    "steps": 6
  },
  {
    "slug": "couloir",
    "title": "Le mat du couloir",
    "level": "Atelier",
    "theme": "Mats types",
    "question": "Pourquoi la tour mate-t-elle quand le roi n’a plus de fuite ?",
    "steps": 5
  },
  {
    "slug": "etouffe",
    "title": "Le mat à l'étouffée",
    "level": "Atelier",
    "theme": "Mats types",
    "question": "Pourquoi le cavalier suffit-il parfois à mater un roi enfermé ?",
    "steps": 6
  },
  {
    "slug": "escalier",
    "title": "Le mat de l'escalier",
    "level": "Atelier",
    "theme": "Mats types",
    "question": "Comment deux tours repoussent-elles le roi adverse jusqu’au bord ?",
    "steps": 5
  },
  {
    "slug": "baiser",
    "title": "Le mat du baiser",
    "level": "Atelier",
    "theme": "Mats types",
    "question": "Pourquoi la dame s’approche-t-elle du roi adverse avant de mater ?",
    "steps": 5
  },
  {
    "slug": "quatre-mats",
    "title": "Quatre mats types",
    "level": "Atelier",
    "theme": "Mats types",
    "question": "Quel motif de mat te paraît le plus fréquent en partie ?",
    "steps": 5
  },
  {
    "slug": "mats-de-base",
    "title": "Les mats de base",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Avec quelles pièces mates-tu le roi adverse resté seul ?",
    "steps": 6
  },
  {
    "slug": "carre",
    "title": "La règle du carré",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Le roi adverse arrivera-t-il à temps pour arrêter ton pion ?",
    "steps": 5
  },
  {
    "slug": "opposition",
    "title": "L'opposition",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Pourquoi celui qui a le trait doit-il souvent céder du terrain ?",
    "steps": 5
  },
  {
    "slug": "percee",
    "title": "La percée",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Comment sacrifier un pion pour permettre à un autre de passer ?",
    "steps": 6
  },
  {
    "slug": "mauvais-fou",
    "title": "Le fou de la mauvaise couleur",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Pourquoi ton fou ne peut-il jamais atteindre la case de promotion ?",
    "steps": 5
  },
  {
    "slug": "lucena",
    "title": "La position de Lucena",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Comment faire un pont avec la tour pour protéger le roi des échecs ?",
    "steps": 6
  },
  {
    "slug": "philidor",
    "title": "La position de Philidor",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Pourquoi la troisième rangée est-elle décisive dans cette finale de tours ?",
    "steps": 5
  },
  {
    "slug": "zugzwang",
    "title": "Le zugzwang",
    "level": "Atelier",
    "theme": "Finales",
    "question": "Pourquoi l’obligation de jouer peut-elle te faire perdre la partie ?",
    "steps": 5
  }
];