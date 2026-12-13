const notions = [
  {
    "slug": "angles-triangle",
    "title": "Somme des angles du triangle",
    "level": "6e",
    "theme": "Géométrie",
    "question": "Que devient la somme des angles quand le triangle change de forme ?",
    "steps": 7
  },
  {
    "slug": "aire-parallelogramme",
    "title": "Aire du parallélogramme",
    "level": "6e",
    "theme": "Aires",
    "question": "Peut-on redresser un parallélogramme sans changer son aire ?",
    "steps": 7
  },
  {
    "slug": "perimetre-aire",
    "title": "Même périmètre, aires différentes",
    "level": "6e",
    "theme": "Aires",
    "question": "Quel rectangle renferme la plus grande aire avec 20 unités de contour ?",
    "steps": 7
  },
  {
    "slug": "fractions-egales",
    "title": "Fractions égales",
    "level": "6e",
    "theme": "Nombres",
    "question": "Comment doubler le nombre de parts sans changer la quantité coloriée ?",
    "steps": 8
  },
  {
    "slug": "symetrie-axiale",
    "title": "Symétrie axiale",
    "level": "6e",
    "theme": "Géométrie",
    "question": "Où placer l’image d’un point de l’autre côté d’un axe ?",
    "steps": 8
  },
  {
    "slug": "angles-polygone",
    "title": "Somme des angles d’un polygone",
    "level": "5e",
    "theme": "Géométrie",
    "question": "Combien de triangles peut-on découper depuis un seul sommet ?",
    "steps": 8
  },
  {
    "slug": "angles-paralleles",
    "title": "Angles et droites parallèles",
    "level": "5e",
    "theme": "Géométrie",
    "question": "Quels angles gardent la même mesure quand la sécante tourne ?",
    "steps": 8
  },
  {
    "slug": "symetrie-centrale",
    "title": "Symétrie centrale",
    "level": "5e",
    "theme": "Géométrie",
    "question": "Comment retrouver l’image d’un point après un demi-tour ?",
    "steps": 7
  },
  {
    "slug": "pythagore",
    "title": "Théorème de Pythagore",
    "level": "4e",
    "theme": "Géométrie",
    "question": "Que reste-t-il quand on déplace quatre triangles dans un carré ?",
    "steps": 8
  },
  {
    "slug": "reciproque-pythagore",
    "title": "Réciproque de Pythagore",
    "level": "4e",
    "theme": "Géométrie",
    "question": "Comment reconnaître un angle droit à partir de trois longueurs ?",
    "steps": 7
  },
  {
    "slug": "thales-cercle",
    "title": "Triangle inscrit dans un demi-cercle",
    "level": "4e",
    "theme": "Géométrie",
    "question": "Pourquoi un diamètre vu depuis le cercle forme-t-il un angle droit ?",
    "steps": 8
  },
  {
    "slug": "equation-balance",
    "title": "Résoudre une équation",
    "level": "4e",
    "theme": "Calcul littéral",
    "question": "Comment isoler l’inconnue sans déséquilibrer la balance ?",
    "steps": 7
  },
  {
    "slug": "puissances-10",
    "title": "Puissances de 10",
    "level": "4e",
    "theme": "Nombres",
    "question": "Comment placer un atome et une galaxie sur une même règle ?",
    "steps": 7
  },
  {
    "slug": "thales",
    "title": "Thalès",
    "level": "3e",
    "theme": "Géométrie",
    "question": "Que conservent deux triangles découpés par des parallèles ?",
    "steps": 7
  },
  {
    "slug": "trigonometrie",
    "title": "Trigonométrie",
    "level": "3e",
    "theme": "Géométrie",
    "question": "À angle fixé, pourquoi les rapports des côtés ne dépendent-ils pas de la taille du triangle ?",
    "steps": 7
  },
  {
    "slug": "agrandissement",
    "title": "Aires et volumes après agrandissement",
    "level": "3e",
    "theme": "Grandeurs",
    "question": "Si un cube double de côté, son volume double-t-il aussi ?",
    "steps": 6
  },
  {
    "slug": "arbre-probabilites",
    "title": "Arbre de probabilités",
    "level": "3e",
    "theme": "Probabilités",
    "question": "Comment calculer ses chances de tirer une rouge puis une bleue ?",
    "steps": 7
  },
  {
    "slug": "angle-inscrit",
    "title": "Angle inscrit et angle au centre",
    "level": "3e",
    "theme": "Géométrie",
    "question": "Que voit-on du même arc depuis le centre et depuis le cercle ?",
    "steps": 8
  },
  {
    "slug": "chasles",
    "title": "Relation de Chasles",
    "level": "2nde",
    "theme": "Vecteurs",
    "question": "Le détour par B change-t-il le déplacement de A à C ?",
    "steps": 7
  },
  {
    "slug": "carre-inverse",
    "title": "Fonctions carré et inverse",
    "level": "2nde",
    "theme": "Fonctions",
    "question": "Comment retrouver la moitié d’une courbe à partir de l’autre ?",
    "steps": 8
  },
  {
    "slug": "fluctuation",
    "title": "Échantillonnage et fluctuation",
    "level": "2nde",
    "theme": "Statistiques",
    "question": "Pourquoi deux échantillons de même taille donnent-ils des fréquences différentes ?",
    "steps": 8
  },
  {
    "slug": "forme-canonique",
    "title": "Forme canonique",
    "level": "1re spé",
    "theme": "Fonctions",
    "question": "Comment lire la position du sommet dans l’expression du trinôme ?",
    "steps": 7
  },
  {
    "slug": "signe-trinome",
    "title": "Signe du trinôme",
    "level": "1re spé",
    "theme": "Fonctions",
    "question": "Où la parabole passe-t-elle au-dessus ou au-dessous de l’axe ?",
    "steps": 9
  },
  {
    "slug": "somme-gauss",
    "title": "Somme des entiers (Gauss)",
    "level": "1re spé",
    "theme": "Suites",
    "question": "Comment additionner les entiers de 1 à n avec deux escaliers ?",
    "steps": 8
  },
  {
    "slug": "somme-geometrique",
    "title": "Somme géométrique",
    "level": "1re spé",
    "theme": "Suites",
    "question": "Comment additionner une suite de puissances sans les calculer une par une ?",
    "steps": 8
  },
  {
    "slug": "derivee-tangente",
    "title": "Nombre dérivé",
    "level": "1re spé",
    "theme": "Analyse",
    "question": "Que devient la pente de la sécante quand ses deux points se rapprochent ?",
    "steps": 7
  },
  {
    "slug": "produit-scalaire",
    "title": "Produit scalaire",
    "level": "1re spé",
    "theme": "Vecteurs",
    "question": "Comment l’angle entre deux vecteurs détermine-t-il le signe de leur produit scalaire ?",
    "steps": 8
  },
  {
    "slug": "proba-conditionnelles",
    "title": "Probabilités conditionnelles",
    "level": "1re spé",
    "theme": "Probabilités",
    "question": "Comment lire une probabilité conditionnelle dans un carré puis dans un arbre ?",
    "steps": 8
  },
  {
    "slug": "recurrence",
    "title": "Raisonnement par récurrence",
    "level": "Tle spé",
    "theme": "Raisonnement",
    "question": "Comment prouver une infinité de résultats en seulement deux étapes ?",
    "steps": 7
  },
  {
    "slug": "tvi",
    "title": "Théorème des valeurs intermédiaires",
    "level": "Tle spé",
    "theme": "Analyse",
    "question": "Pourquoi une courbe continue doit-elle passer par les hauteurs intermédiaires ?",
    "steps": 7
  },
  {
    "slug": "convexite-exp",
    "title": "Convexité de l’exponentielle",
    "level": "Tle spé",
    "theme": "Analyse",
    "question": "Où se trouve la courbe exponentielle par rapport à ses tangentes ?",
    "steps": 7
  },
  {
    "slug": "riemann",
    "title": "Aire sous la courbe",
    "level": "Tle spé",
    "theme": "Analyse",
    "question": "Comment approcher une aire avec de simples rectangles ?",
    "steps": 8
  },
  {
    "slug": "primitive-aire",
    "title": "Primitive et aire",
    "level": "Tle spé",
    "theme": "Analyse",
    "question": "Comment la hauteur d’une courbe devient-elle la pente d’une autre ?",
    "steps": 7
  },
  {
    "slug": "binomiale-galton",
    "title": "Loi binomiale",
    "level": "Tle spé",
    "theme": "Probabilités",
    "question": "Pourquoi certaines cases reçoivent-elles plus de billes que d’autres ?",
    "steps": 7
  },
  {
    "slug": "grands-nombres",
    "title": "Loi des grands nombres",
    "level": "Tle spé",
    "theme": "Probabilités",
    "question": "Que devient la fréquence des six quand on multiplie les lancers ?",
    "steps": 7
  },
  {
    "slug": "equa-diff",
    "title": "Équation y′ = ky",
    "level": "Tle spé",
    "theme": "Analyse",
    "question": "Comment une pente en chaque point détermine-t-elle une famille de courbes ?",
    "steps": 7
  }
];