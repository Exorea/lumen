const notions = [
  {
    "slug": "pixels",
    "title": "Pixels et images matricielles",
    "question": "On zoome dans une image jusqu’à voir la grille ; chaque cellule affiche ses valeurs R, V, B.",
    "level": "Niveau 1",
    "theme": "Décrire une scène"
  },
  {
    "slug": "rgb",
    "title": "Couleur additive RVB",
    "question": "Des projecteurs rouge, vert et bleu se chevauchent ; des curseurs d’intensité, le mélange se lit au centre.",
    "level": "Niveau 1",
    "theme": "Décrire une scène"
  },
  {
    "slug": "axes-3d",
    "title": "Repère 3D",
    "question": "Un point se déplace ; ses trois projections sur les axes suivent, et le repère pivote avec la souris.",
    "level": "Niveau 1",
    "theme": "Décrire une scène"
  },
  {
    "slug": "mesh",
    "title": "Maillage : sommets, arêtes, faces",
    "question": "Une sphère lisse se dégonfle en icosaèdre ; le nombre de triangles peut être augmenté ou diminué.",
    "level": "Niveau 1",
    "theme": "Décrire une scène"
  },
  {
    "slug": "normals",
    "title": "Normales aux faces",
    "question": "Des flèches grandissent perpendiculairement à chaque triangle et s’inclinent quand la face tourne.",
    "level": "Niveau 1",
    "theme": "Décrire une scène"
  },
  {
    "slug": "trs",
    "title": "Translation, rotation, mise à l’échelle",
    "question": "Trois curseurs sur un objet ; un fantôme conserve la pose de départ.",
    "level": "Niveau 2",
    "theme": "Transformer"
  },
  {
    "slug": "matrix-transform",
    "title": "La matrice comme transformation",
    "question": "La grille du plan se déforme selon les deux colonnes de la matrice, tirées comme deux flèches.",
    "level": "Niveau 2",
    "theme": "Transformer"
  },
  {
    "slug": "transform-order",
    "title": "L’ordre des transformations compte",
    "question": "Deux objets côte à côte : « pivoter puis translater » contre « translater puis pivoter », ils s’écartent.",
    "level": "Niveau 2",
    "theme": "Transformer"
  },
  {
    "slug": "homogeneous-coords",
    "title": "Coordonnées homogènes",
    "question": "Le plan 2D repose à la hauteur w = 1 dans l’espace ; une translation devient un cisaillement 3D vu de côté.",
    "level": "Niveau 2",
    "theme": "Transformer"
  },
  {
    "slug": "scene-graph",
    "title": "Graphe de scène / hiérarchie de transformations (bras robot)",
    "question": "Épaule, coude, main : chaque partie tourne dans le repère de son parent, toute la chaîne suit.",
    "level": "Niveau 2",
    "theme": "Transformer"
  },
  {
    "slug": "perspective",
    "title": "Projection perspective",
    "question": "Des rayons partent des sommets vers l’œil et percent un écran ; l’image se dessine sur l’écran. Lien direct avec Thalès.",
    "level": "Niveau 3",
    "theme": "Voir à travers une caméra"
  },
  {
    "slug": "perspective-divide",
    "title": "Division perspective (÷ w)",
    "question": "Les points glissent le long de leur rayon jusqu’au plan w = 1 : les objets lointains rapetississent.",
    "level": "Niveau 3",
    "theme": "Voir à travers une caméra"
  },
  {
    "slug": "ortho-vs-perspective",
    "title": "Orthographique contre perspective",
    "question": "Un curseur éloigne l’œil jusqu’à l’infini : les rayons deviennent parallèles, les lignes de fuite se redressent.",
    "level": "Niveau 3",
    "theme": "Voir à travers une caméra"
  },
  {
    "slug": "frustum-clipping",
    "title": "Pyramide de vue et découpage",
    "question": "La pyramide tronquée balaie la scène ; tout ce qui est dehors passe en gris, les triangles à cheval sont découpés.",
    "level": "Niveau 3",
    "theme": "Voir à travers une caméra"
  },
  {
    "slug": "coordinate-spaces",
    "title": "Espaces de coordonnées (objet → monde → vue → écran)",
    "question": "La même théière voyage d’espace en espace ; le repère actif s’allume à chaque étape.",
    "level": "Niveau 3",
    "theme": "Voir à travers une caméra"
  },
  {
    "slug": "bresenham",
    "title": "Tracé de ligne (Bresenham)",
    "question": "Les pixels s’allument un par un ; l’erreur accumulée remplit une jauge et déclenche le pas en y.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "triangle-raster",
    "title": "Rasterisation de triangle",
    "question": "Une ligne de balayage descend ; chaque pixel teste s’il est à l’intérieur (fonctions de bord) et se remplit.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "barycentric",
    "title": "Coordonnées barycentriques",
    "question": "On fait glisser un point dans le triangle ; les trois sous-triangles changent d’aire et la couleur se mélange en proportion.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "painters-algorithm",
    "title": "Algorithme du peintre et ses limites",
    "question": "Les faces sont peintes de l’arrière vers l’avant ; trois triangles qui se chevauchent en cycle cassent l’ordre.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "z-buffer",
    "title": "Z-buffer (tampon de profondeur)",
    "question": "Deux vues côte à côte : image couleur et carte de profondeur ; un pixel n’est écrasé que si le nouveau fragment est plus proche.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "backface-culling",
    "title": "Élimination des faces arrière",
    "question": "L’objet tourne ; les faces dont la normale s’éloigne de la caméra s’estompent.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "antialiasing",
    "title": "Crénelage et anticrénelage",
    "question": "Un bord de triangle en escalier ; chaque pixel est suréchantillonné (4, 16 échantillons) et l’escalier s’adoucit.",
    "level": "Niveau 4",
    "theme": "Rasteriser"
  },
  {
    "slug": "lambert",
    "title": "Loi du cosinus de Lambert (diffusion)",
    "question": "Un faisceau lumineux s’étale sur une surface inclinée : même énergie sur plus de surface, la face s’assombrit en cos θ.",
    "level": "Niveau 5",
    "theme": "Éclairer"
  },
  {
    "slug": "phong",
    "title": "Modèle de Phong complet",
    "question": "La sphère se construit en trois couches superposées : ambiante, diffuse, spéculaire.",
    "level": "Niveau 5",
    "theme": "Éclairer"
  },
  {
    "slug": "shading-models",
    "title": "Ombrage plat, de Gouraud et de Phong",
    "question": "Une sphère low-poly : des facettes, puis les couleurs des sommets interpolées, puis les normales interpolées. La tache spéculaire « saute » avec Gouraud.",
    "level": "Niveau 5",
    "theme": "Éclairer"
  },
  {
    "slug": "shadow-mapping",
    "title": "Carte d’ombres (shadow mapping)",
    "question": "On se place au niveau de la lumière, on mémorise sa carte de profondeur, puis chaque pixel de la caméra la consulte.",
    "level": "Niveau 5",
    "theme": "Éclairer"
  },
  {
    "slug": "uv-mapping",
    "title": "Mapping UV (dépliage)",
    "question": "Un cube se déplie à plat sur un damier, puis se replie en emportant la texture.",
    "level": "Niveau 6",
    "theme": "Texturer"
  },
  {
    "slug": "perspective-correct",
    "title": "Interpolation corrigée en perspective",
    "question": "Un damier sur un sol qui s’éloigne : interpolation affine naïve (carrés déformés) contre division par w (carrés corrects).",
    "level": "Niveau 6",
    "theme": "Texturer"
  },
  {
    "slug": "texture-filtering",
    "title": "Filtrage de texture : plus proche voisin contre bilinéaire",
    "question": "Zoom extrême sur une texture : des blocs nets, puis le mélange des quatre texels voisins.",
    "level": "Niveau 6",
    "theme": "Texturer"
  },
  {
    "slug": "mipmapping",
    "title": "Mipmapping",
    "question": "La pyramide d’images se construit par moyennes 2×2 ; sur un sol qui s’éloigne, le niveau retenu varie avec la distance (niveaux en couleur).",
    "level": "Niveau 6",
    "theme": "Texturer"
  },
  {
    "slug": "normal-mapping",
    "title": "Mapping de normales",
    "question": "Un plan plat éclairé par une lumière tournante : la carte de normales fait apparaître des briques en relief, sans géométrie ajoutée.",
    "level": "Niveau 6",
    "theme": "Texturer"
  },
  {
    "slug": "ray-tracing",
    "title": "Lancer de rayons (principe)",
    "question": "Un rayon part de l’œil à travers chaque pixel ; l’image se remplit rangée par rangée à mesure des impacts.",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "ray-sphere",
    "title": "Intersection rayon-sphère",
    "question": "Le rayon glisse ; le discriminant de l’équation du second degré passe de négatif (raté) à nul (tangent) à positif (deux impacts).",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "shadow-rays",
    "title": "Rayons d’ombre",
    "question": "Depuis chaque point d’impact, un rayon part vers la lumière : s’il est bloqué, le point est dans l’ombre.",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "reflection-refraction",
    "title": "Réflexion et réfraction récursives",
    "question": "Le rayon rebondit sur un miroir et se courbe dans le verre (loi de Snell-Descartes) ; un curseur limite la profondeur de récursion.",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "bvh",
    "title": "Structure d’accélération (BVH)",
    "question": "Des boîtes imbriquées entourent les objets ; le rayon ne teste que les boîtes traversées, le compteur de tests diminue.",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "path-tracing",
    "title": "Path tracing et bruit de Monte-Carlo",
    "question": "Des rebonds aléatoires ; l’image démarre bruitée puis s’adoucit à mesure que les échantillons s’accumulent.",
    "level": "Niveau 7",
    "theme": "Lancer des rayons"
  },
  {
    "slug": "bezier",
    "title": "Courbes de Bézier (de Casteljau)",
    "question": "Les segments de contrôle se subdivisent en cascade ; le point final trace la courbe.",
    "level": "Niveau 8",
    "theme": "Aller plus loin"
  },
  {
    "slug": "subdivision",
    "title": "Surfaces de subdivision",
    "question": "Un cube s’arrondit étape par étape (Catmull-Clark) vers une forme lisse.",
    "level": "Niveau 8",
    "theme": "Aller plus loin"
  },
  {
    "slug": "pbr",
    "title": "Rendu physiquement réaliste (PBR) : rugosité et métal",
    "question": "Une grille de sphères : la rugosité varie selon les lignes, le métal selon les colonnes ; une lumière tournante.",
    "level": "Niveau 8",
    "theme": "Aller plus loin"
  },
  {
    "slug": "ray-marching",
    "title": "Ray marching et champs de distance signée",
    "question": "Le rayon avance par sauts égaux au rayon de la plus grande sphère vide autour de lui.",
    "level": "Niveau 8",
    "theme": "Aller plus loin"
  }
];