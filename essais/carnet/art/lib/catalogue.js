const notions = [
  {
    "slug": "accent",
    "title": "Dominante et accent",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Comment attirer le regard avec très peu de rouge ?",
    "steps": 6,
    "artistes": "Johannes Vermeer, Girl with the Red Hat, v. 1669. National Gallery of Art, Washington, open access August Macke, People by the Blue Lake, 1913. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "cercle-chromatique",
    "title": "Le cercle chromatique",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Le rouge a-t-il toujours la même couleur opposée ?",
    "steps": 6,
    "artistes": ""
  },
  {
    "slug": "chaud-avance",
    "title": "Le chaud avance, le froid recule",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Une couleur chaude paraît-elle toujours plus proche ?",
    "steps": 5,
    "artistes": "Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0 Paul Gauguin, Self-Portrait, 1889. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "contraste-simultane",
    "title": "Le contraste simultané",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Deux gris identiques peuvent-ils sembler différents ?",
    "steps": 7,
    "artistes": "Robert Delaunay, Political Drama, 1914. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "harmonies",
    "title": "Les harmonies de couleurs",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Comment construire une palette de trois couleurs ?",
    "steps": 6,
    "artistes": "Claude Monet, The Houses of Parliament, Sunset, 1903. National Gallery of Art, Washington, open access Robert Delaunay, Political Drama, 1914. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "isoluminance",
    "title": "L’isoluminance",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Une forme colorée peut-elle disparaître en gris ?",
    "steps": 7,
    "artistes": "Claude Monet, Waterloo Bridge, London, at Dusk, 1904. National Gallery of Art, Washington, open access Claude Monet, Waterloo Bridge, London, at Dusk, 1904. National Gallery of Art, Washington, open access · Version en gris Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0 Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0 · Version en gris"
  },
  {
    "slug": "melanger-couleurs",
    "title": "Mélanger : lumière, pigments, points",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Que mélange-t-on quand on peint par touches ?",
    "steps": 9,
    "artistes": "Georges Seurat, Circus Sideshow, 1887-88. The Metropolitan Museum of Art, CC0 · Détail"
  },
  {
    "slug": "teinte-valeur-saturation",
    "title": "Teinte, valeur, saturation",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Comment changer une couleur sans changer sa famille ?",
    "steps": 7,
    "artistes": ""
  },
  {
    "slug": "temperature",
    "title": "Température : chaud et froid",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Comment une ombre peut-elle paraître bleue ?",
    "steps": 6,
    "artistes": "Claude Monet, Rouen Cathedral, West Façade, Sunlight, 1894. National Gallery of Art, Washington, open access Georges de La Tour, The Penitent Magdalen, v. 1640. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "ton-local",
    "title": "Ton local et couleur arbitraire",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "L’herbe doit-elle être verte pour rester reconnaissable ?",
    "steps": 6,
    "artistes": "John Constable, Wivenhoe Park, Essex, 1816. National Gallery of Art, Washington, open access Paul Gauguin, Landscape at Le Pouldu, 1890. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "valeur-avant-couleur",
    "title": "La valeur avant la couleur",
    "level": "Couleur",
    "theme": "Cycle 4",
    "question": "Qu’est-ce qui reste d’un tableau quand on retire la couleur ?",
    "steps": 6,
    "artistes": "Mary Cassatt, The Boating Party, 1893/1894. National Gallery of Art, Washington, open access Mary Cassatt, The Boating Party, 1893/1894. National Gallery of Art, Washington, open access · Version en gris Mary Cassatt, The Boating Party, 1893/1894. National Gallery of Art, Washington, open access · Luminance constante Robert Delaunay, Political Drama, 1914. National Gallery of Art, Washington, open access Robert Delaunay, Political Drama, 1914. National Gallery of Art, Washington, open access · Version en gris"
  },
  {
    "slug": "clair-obscur",
    "title": "Le clair-obscur",
    "level": "Lumière",
    "theme": "Cycle 4",
    "question": "Comment faire émerger une forme de la nuit ?",
    "steps": 7,
    "artistes": "Caravage (1571-1610), The Denial of Saint Peter, 1610 · The Metropolitan Museum of Art, 437986 Georges de La Tour, The Penitent Magdalen, v. 1640. The Metropolitan Museum of Art, CC0 James McNeill Whistler (1834-1903), Symphony in White, No. 1, 1861-1863, 1872 · National Gallery of Art, Washington, 12198"
  },
  {
    "slug": "contour-modele",
    "title": "Contour et modelé",
    "level": "Lumière",
    "theme": "Cycle 4",
    "question": "Comment dessiner du relief sans tracer le bord ?",
    "steps": 8,
    "artistes": "Léonard de Vinci, Ginevra de’ Benci, v. 1474/1478. National Gallery of Art, Washington, open access Léonard de Vinci, Ginevra de’ Benci, v. 1474/1478 (détail). National Gallery of Art, Washington, open access · Détail Claude Mellan, The Sudarium of Saint Veronica, 1649. National Gallery of Art, Washington, open access Claude Mellan, The Sudarium of Saint Veronica, 1649 (détail). National Gallery of Art, Washington, open access · Détail"
  },
  {
    "slug": "direction-lumiere",
    "title": "La direction de la lumière",
    "level": "Lumière",
    "theme": "Cycle 4",
    "question": "Une lumière peut-elle changer l’expression d’un visage ?",
    "steps": 7,
    "artistes": "Rembrandt, Self-Portrait, 1659. National Gallery of Art, Washington, open access Claude Monet, Woman with a Parasol, 1875. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "lumiere-couleur",
    "title": "La lumière change la couleur",
    "level": "Lumière",
    "theme": "Cycle 4",
    "question": "Comment montrer l’heure sans dessiner de montre ?",
    "steps": 7,
    "artistes": "Claude Monet, Rouen Cathedral, West Façade, 1894. National Gallery of Art, Washington, open access Claude Monet, Rouen Cathedral, West Façade, Sunlight, 1894. National Gallery of Art, Washington, open access Hans Holbein le Jeune, Edward VI as a Child, v. 1538. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "ombres",
    "title": "Ombre propre, ombre portée, reflet",
    "level": "Lumière",
    "theme": "Cycle 4",
    "question": "Comment faire flotter une sphère avec son ombre ?",
    "steps": 7,
    "artistes": "Jean Siméon Chardin, Fruit, Jug, and a Glass, v. 1726/1728. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "coupe-hors-champ",
    "title": "Coupe franche et hors-champ",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Que peut raconter ce qui reste hors de l’image ?",
    "steps": 5,
    "artistes": "Edouard Manet, The Dead Toreador, v. 1864. National Gallery of Art, Washington, open access Edouard Manet, Masked Ball at the Opera, 1873. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "echelle-des-plans",
    "title": "L’échelle des plans",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Que perd-on et que découvre-t-on en se rapprochant ?",
    "steps": 5,
    "artistes": "Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "equilibre",
    "title": "Équilibre et poids visuel",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Une petite forme peut-elle équilibrer une grande ?",
    "steps": 6,
    "artistes": "Sandro Botticelli, The Adoration of the Magi, v. 1478/1482. National Gallery of Art, Washington, open access Edgar Degas, A Woman Seated beside a Vase of Flowers, 1865. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "espace-negatif",
    "title": "L’espace négatif",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Comment dessiner un oiseau sans dessiner l’oiseau ?",
    "steps": 6,
    "artistes": "Edgar Degas, The Dance Lesson, v. 1879. National Gallery of Art, Washington, open access Henri Rousseau, The Equatorial Jungle, 1909. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "figure-et-fond",
    "title": "Figure et fond",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Peut-on faire basculer une image entre deux lectures ?",
    "steps": 6,
    "artistes": "Félix Vallotton (1865-1925), Le Poker, 1896 · National Gallery of Art, Washington, 42212"
  },
  {
    "slug": "format",
    "title": "Format et proportions",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Comment le format oriente-t-il le regard ?",
    "steps": 6,
    "artistes": "Edgar Degas, The Dance Lesson, v. 1879. National Gallery of Art, Washington, open access Utagawa Hiroshige, Sudden Shower over Shin-Ōhashi Bridge, 1857. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "regle-des-tiers",
    "title": "La règle des tiers",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Faut-il décentrer le sujet pour réussir une image ?",
    "steps": 8,
    "artistes": "John Frederick Kensett, Beacon Rock, Newport Harbor, 1857. National Gallery of Art, Washington, open access John Constable, Wivenhoe Park, Essex, 1816. National Gallery of Art, Washington, open access Hans Holbein le Jeune, Edward VI as a Child, v. 1538. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "symetrie",
    "title": "La symétrie",
    "level": "Cadrage",
    "theme": "Cycle 4",
    "question": "Pourquoi le moindre écart attire-t-il le regard ?",
    "steps": 6,
    "artistes": "Sandro Botticelli, The Adoration of the Magi, v. 1478/1482. National Gallery of Art, Washington, open access Edgar Degas, A Woman Seated beside a Vase of Flowers, 1865. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "atmosphere",
    "title": "La perspective atmosphérique",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Comment peindre la distance avec de la brume ?",
    "steps": 6,
    "artistes": "Joachim Patinir, The Penitence of Saint Jerome, v. 1515 (panneau central). The Metropolitan Museum of Art, CC0 Paul Cézanne, Mont Sainte-Victoire, v. 1902-06. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "axonometrie",
    "title": "Axonométrie et perspective inversée",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Peut-on dessiner la profondeur en gardant les parallèles ?",
    "steps": 6,
    "artistes": "« Heartvine » (Aoi), Dit du Genji, XVIe s. (détail). The Metropolitan Museum of Art, CC0 Byzantin, Enthroned Madonna and Child, v. 1250/1275. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "deux-points",
    "title": "La perspective à deux points",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Pourquoi un immeuble peut-il avoir deux points de fuite ?",
    "steps": 7,
    "artistes": "Gustave Caillebotte. Paris Street; Rainy Day, 1877. The Art Institute of Chicago « Heartvine » (Aoi), Dit du Genji, XVIe s. (détail). The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "indices-profondeur",
    "title": "Les indices de profondeur",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Comment donner de la profondeur à trois disques ?",
    "steps": 7,
    "artistes": "Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0 Luke Sullivan d’après Hogarth, Satire on False Perspective, 1754. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "point-de-fuite",
    "title": "Le point de fuite",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Où se rejoignent les lignes d’une rue ?",
    "steps": 9,
    "artistes": "Fra Carnevale (v. 1420/25-1484), The Annunciation, v. 1445/1450 · National Gallery of Art, Washington, 359 Byzantin, Enthroned Madonna and Child, v. 1250/1275. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "point-de-vue",
    "title": "Point de vue haut ou bas",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "À quelle hauteur se trouve le spectateur ?",
    "steps": 7,
    "artistes": "Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0 Claude Monet, Woman with a Parasol, 1875. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "raccourci",
    "title": "Le raccourci",
    "level": "Profondeur",
    "theme": "Cycle 4",
    "question": "Pourquoi un bras paraît-il raccourcir quand il pointe vers toi ?",
    "steps": 6,
    "artistes": "Edouard Manet, The Dead Toreador, v. 1864. National Gallery of Art, Washington, open access Égypte, Relief of Nebhepetre Mentuhotep II, v. 2010-2000 av. J.-C. (détail). The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "cadre-dans-cadre",
    "title": "Le cadre dans le cadre",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Comment ouvrir une image dans une autre ?",
    "steps": 6,
    "artistes": "Pieter de Hooch, The Bedroom, 1658/1660. National Gallery of Art, Washington, open access Cornelius Gijsbrechts, The Reverse of a Framed Painting, v. 1670. SMK, Copenhague, domaine public"
  },
  {
    "slug": "gestalt",
    "title": "Les lois de groupement",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Pourquoi relions-nous des points séparés ?",
    "steps": 6,
    "artistes": ""
  },
  {
    "slug": "lignes-directrices",
    "title": "Lignes directrices",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Peut-on guider le regard vers un détail ?",
    "steps": 5,
    "artistes": "Mary Cassatt, The Boating Party, 1893/1894. National Gallery of Art, Washington, open access Gustave Caillebotte, Skiffs, 1877. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "nombre-dor",
    "title": "Le nombre d’or : mythe ou outil ?",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Une spirale suffit-elle à expliquer un tableau ?",
    "steps": 6,
    "artistes": "Georges Seurat, Circus Sideshow, 1887-88. The Metropolitan Museum of Art, CC0 John Constable, Wivenhoe Park, Essex, 1816. National Gallery of Art, Washington, open access John Frederick Kensett, Beacon Rock, Newport Harbor, 1857. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "point-focal",
    "title": "Le point focal",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Comment faire ressortir un seul élément ?",
    "steps": 6,
    "artistes": "Rembrandt, Self-Portrait, 1659. National Gallery of Art, Washington, open access Pieter Bruegel l’Ancien, The Harvesters, 1565. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "rythme",
    "title": "Rythme et répétition",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Comment créer une pause dans une répétition ?",
    "steps": 6,
    "artistes": "Ogata Kōrin, Irises at Yatsuhashi, après 1709. The Metropolitan Museum of Art, CC0 Edouard Vuillard, Woman in a Striped Dress, 1895. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "sens-de-lecture",
    "title": "Sens de lecture et miroir",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Que change une image retournée ?",
    "steps": 5,
    "artistes": "Katsushika Hokusai, La Grande Vague, v. 1830-32. The Metropolitan Museum of Art, CC0"
  },
  {
    "slug": "triangle",
    "title": "Composition en triangle",
    "level": "Regard",
    "theme": "Cycle 4",
    "question": "Comment organiser trois personnages dans un cadre ?",
    "steps": 6,
    "artistes": "Raphaël, The Alba Madonna, v. 1510. National Gallery of Art, Washington, open access Edouard Manet, The Old Musician, 1862. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "canon",
    "title": "Le canon du corps",
    "level": "Invention",
    "theme": "Cycle 4",
    "question": "Que raconte une silhouette aux proportions inventées ?",
    "steps": 6,
    "artistes": "Edouard Manet, The Old Musician, 1862. National Gallery of Art, Washington, open access El Greco, Saint Martin and the Beggar, 1597/1599. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "montrer-le-mouvement",
    "title": "Montrer le mouvement",
    "level": "Invention",
    "theme": "Cycle 4",
    "question": "Un dessin immobile peut-il évoquer la vitesse ?",
    "steps": 7,
    "artistes": "James Pollard (1792-1867), Doncaster Race for the Great St. Leger Stakes, publié en 1839 · National Gallery of Art, Washington, 49127 · Détail Eadweard Muybridge (1830-1904), The Horse in Motion, 1878 · National Gallery of Art, Washington, 206147"
  },
  {
    "slug": "plusieurs-points-de-vue",
    "title": "Plusieurs points de vue à la fois",
    "level": "Invention",
    "theme": "Cycle 4",
    "question": "Comment montrer plusieurs faces à la fois ?",
    "steps": 6,
    "artistes": "Jean Siméon Chardin, Fruit, Jug, and a Glass, v. 1726/1728. National Gallery of Art, Washington, open access Égypte, Relief of Nebhepetre Mentuhotep II, v. 2010-2000 av. J.-C. (détail). The Metropolitan Museum of Art, CC0 Juan Gris, Fantômas, 1915. National Gallery of Art, Washington, open access"
  },
  {
    "slug": "trompe-loeil",
    "title": "Trompe-l’œil et miroir",
    "level": "Invention",
    "theme": "Cycle 4",
    "question": "Comment faire croire qu’une feuille sort du tableau ?",
    "steps": 6,
    "artistes": "Cornelius Gijsbrechts, The Reverse of a Framed Painting, v. 1670. SMK, Copenhague, domaine public Petrus Christus, A Goldsmith in his Shop, 1449. The Metropolitan Museum of Art, CC0"
  }
];