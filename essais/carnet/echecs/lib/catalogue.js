const notions = [
  {
    "slug": "echiquier",
    "title": "L'échiquier",
    "level": "Atelier",
    "theme": "Le terrain",
    "question": "De quelle couleur doit être la case en bas à droite ?",
    "steps": 6
  },
  {
    "slug": "colonnes-rangees",
    "title": "Colonnes, rangées, diagonales",
    "level": "Atelier",
    "theme": "Le terrain",
    "question": "Peux-tu trouver la case qui se cache derrière chaque lettre et chiffre ?",
    "steps": 6
  },
  {
    "slug": "nommer-case",
    "title": "Nommer une case",
    "level": "Atelier",
    "theme": "Le terrain",
    "question": "Comment retrouver la case e4 à partir de sa colonne et de sa rangée ?",
    "steps": 6
  },
  {
    "slug": "position-depart",
    "title": "La position de départ",
    "level": "Atelier",
    "theme": "Le terrain",
    "question": "Au départ, comment placer les deux dames sans se tromper ?",
    "steps": 7
  },
  {
    "slug": "valeur-pieces",
    "title": "La valeur des pièces",
    "level": "Atelier",
    "theme": "Le terrain",
    "question": "Quelle pièce vaut le plus de points sur l’échiquier ?",
    "steps": 7
  },
  {
    "slug": "tour",
    "title": "La tour",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Jusqu’où la tour peut-elle voyager en ligne droite ici ?",
    "steps": 7
  },
  {
    "slug": "fou",
    "title": "Le fou",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Le fou reste-t-il toujours sur la même couleur de case ?",
    "steps": 7
  },
  {
    "slug": "dame",
    "title": "La dame = tour + fou",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "La dame combine les pouvoirs de quelles deux autres pièces ?",
    "steps": 6
  },
  {
    "slug": "roi",
    "title": "Le roi",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Quelles cases voisines le roi peut-il atteindre sans se mettre en échec ?",
    "steps": 6
  },
  {
    "slug": "cavalier",
    "title": "Le cavalier",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Comment le cavalier fait-il pour sauter par-dessus les autres pièces ?",
    "steps": 7
  },
  {
    "slug": "cavalier-bord",
    "title": "Le cavalier au centre ou au bord",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Le cavalier a-t-il plus de cases au centre ou sur le bord ?",
    "steps": 6
  },
  {
    "slug": "pion",
    "title": "Le pion",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Dans quelle direction le pion avance-t-il toujours sur l’échiquier ?",
    "steps": 7
  },
  {
    "slug": "pion-pas-double",
    "title": "Le premier pas du pion",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Combien de cases le pion peut-il avancer lors de son tout premier coup ?",
    "steps": 6
  },
  {
    "slug": "prendre",
    "title": "Prendre une pièce",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Que se passe-t-il quand une pièce atterrit sur la case d’un adversaire ?",
    "steps": 6
  },
  {
    "slug": "controle-cases",
    "title": "Qui contrôle quelle case ?",
    "level": "Atelier",
    "theme": "Les pièces",
    "question": "Peux-tu compter toutes les cases menacées par ce cavalier ?",
    "steps": 6
  },
  {
    "slug": "petit-roque",
    "title": "Le petit roque",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "Comment le roi et la tour changent-ils de place d’un seul coup ?",
    "steps": 6
  },
  {
    "slug": "grand-roque",
    "title": "Le grand roque",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "De combien de cases le roi se déplace-t-il lors du grand roque ?",
    "steps": 6
  },
  {
    "slug": "roque-interdit",
    "title": "Quand le roque est interdit",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "Dans quelle situation le roque devient-il impossible à réaliser ?",
    "steps": 8
  },
  {
    "slug": "prise-en-passant",
    "title": "La prise en passant",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "Peux-tu capturer un pion qui vient de faire un double pas ?",
    "steps": 7
  },
  {
    "slug": "en-passant-delai",
    "title": "En passant : maintenant ou jamais",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "Combien de temps as-tu pour réaliser la prise en passant ?",
    "steps": 6
  },
  {
    "slug": "promotion",
    "title": "La promotion",
    "level": "Atelier",
    "theme": "Règles spéciales",
    "question": "En quelle pièce un pion peut-il se transformer en arrivant au bout ?",
    "steps": 6
  },
  {
    "slug": "echec",
    "title": "L'échec",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Que signifie exactement le mot échec quand le roi est menacé ?",
    "steps": 6
  },
  {
    "slug": "parer-echec",
    "title": "Trois façons de parer un échec",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Quelles sont les trois réactions possibles quand ton roi est en échec ?",
    "steps": 6
  },
  {
    "slug": "piece-clouee",
    "title": "La pièce clouée",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Pourquoi cette pièce ne peut-elle pas bouger sans découvrir le roi ?",
    "steps": 6
  },
  {
    "slug": "echec-et-mat",
    "title": "L'échec et mat",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Comment reconnaître la fin de partie quand aucune parade n’est possible ?",
    "steps": 6
  },
  {
    "slug": "mat-couloir",
    "title": "Le mat du couloir",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Comment une tour peut-elle mater sur la dernière rangée ?",
    "steps": 6
  },
  {
    "slug": "mat-berger",
    "title": "Le coup du berger",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Peux-tu reconnaître le mat rapide qui mélange dame et fou ?",
    "steps": 7
  },
  {
    "slug": "mat-dame",
    "title": "Mater avec roi et dame",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Comment le roi et la dame peuvent-ils enfermer le roi adverse ?",
    "steps": 6
  },
  {
    "slug": "mat-tour",
    "title": "Mater avec roi et tour",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Comment le roi et la tour coopèrent-ils pour gagner la partie ?",
    "steps": 6
  },
  {
    "slug": "pat",
    "title": "Le pat",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Que se passe-t-il quand aucun coup légal ne reste et que le roi n’est pas en échec ?",
    "steps": 6
  },
  {
    "slug": "autres-nulles",
    "title": "Les autres nulles",
    "level": "Atelier",
    "theme": "Échec, mat et nulle",
    "question": "Quelles situations mènent à une partie nulle sans pat ni mat ?",
    "steps": 6
  },
  {
    "slug": "notation",
    "title": "Lire un coup écrit",
    "level": "Atelier",
    "theme": "Premiers réflexes",
    "question": "Sais-tu lire un coup écrit comme e4 ou Cf3 sur l’échiquier ?",
    "steps": 7
  },
  {
    "slug": "principes-ouverture",
    "title": "Bien commencer la partie",
    "level": "Atelier",
    "theme": "Premiers réflexes",
    "question": "Quelles sont les bonnes habitudes pour bien démarrer une partie d’échecs ?",
    "steps": 6
  },
  {
    "slug": "menaces",
    "title": "Avant de jouer : que menace-t-il ?",
    "level": "Atelier",
    "theme": "Premiers réflexes",
    "question": "Que prépare discrètement ton adversaire avant même que tu ne joues ?",
    "steps": 6
  }
];