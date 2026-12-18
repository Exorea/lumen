/* Lumen 3D — textes du bouton « i », en français (clé = nom de la page). */
window.VM_EXPLAIN_FR = {

pixels: `<h2>Pixels et images matricielles</h2>
<p>Un écran ne sait pas dessiner un cercle bien rond ni un bord penché : il n'allume qu'une grille de petits carrés, les <b>pixels</b>. Une image matricielle n'est rien d'autre que cette grille, enregistrée ligne par ligne.</p>
<p>Chaque pixel contient trois nombres, les intensités de rouge, de vert et de bleu, généralement de 0 à 255 (un octet chacun). Une image de 1920 × 1080 contient donc environ 2 millions de pixels et 6 millions d'octets.</p>
<p>Transformer des formes en pixels, c'est choisir une couleur pour chaque cellule, ici en regardant la couleur sous son centre. Avec trop peu de pixels, les bords deviennent des escaliers visibles : la résolution est un compromis entre le détail et la mémoire.</p>`,

rgb: `<h2>La couleur RVB additive</h2>
<p>Les écrans fabriquent la couleur avec de la lumière, pas avec de la peinture. Chaque pixel contient trois petits émetteurs, rouge, vert et bleu, et notre œil additionne ce qu'ils envoient. C'est le mélange <b>additif</b> : rouge + vert donne du jaune, vert + bleu du cyan, rouge + bleu du magenta, et les trois à fond donnent du blanc.</p>
<p>Une couleur est donc un triplet <code>(R, G, B)</code>. Le noir, c'est <code>(0, 0, 0)</code>, toutes les lumières éteintes. Affaiblir une seule composante décale le mélange : retire le rouge du blanc et tu obtiens du cyan.</p>
<p>C'est pourquoi le rendu calcule trois nombres par pixel : chaque formule d'éclairage de cette série est appliquée séparément au rouge, au vert et au bleu.</p>`,

"axes-3d": `<h2>Le repère à trois dimensions</h2>
<p>Pour placer quoi que ce soit dans une scène 3D, on choisit une origine et trois axes perpendiculaires, <b>x</b>, <b>y</b> et <b>z</b>. Un point, c'est alors trois nombres : de combien avancer le long de chaque axe.</p>
<p>Abaisser un point à la verticale jusqu'au sol, puis sur les axes, construit une boîte dont les côtés sont exactement ses coordonnées. Cette boîte ne devient bien visible que quand la caméra bouge, parce qu'une seule image écrase la profondeur.</p>
<p>Les systèmes graphiques fixent aussi l'orientation : dans un repère <b>direct</b> (règle de la main droite), tourner x vers y fait avancer une vis selon z (x × y = z). Mélanger les conventions direct et indirect est une source classique de scènes en miroir.</p>`,

mesh: `<h2>Maillage : sommets, arêtes, faces</h2>
<p>Les cartes graphiques ne dessinent pas de surfaces courbes : elles dessinent des <b>triangles</b>. Un objet 3D est stocké sous forme de maillage : une liste de points (les sommets) et une liste de faces, chaque face n'étant que trois numéros de sommets.</p>
<p>Une sphère est approchée par beaucoup de petits triangles plats. Subdiviser chaque triangle en quatre et projeter les nouveaux points sur la sphère rend l'approximation plus lisse, au prix de quatre fois plus de triangles à chaque fois.</p>
<p>Pour tout maillage fermé sans trou, la formule d'Euler <code>V − E + F = 2</code> est vraie, quel que soit le niveau de détail. C'est un moyen pratique de vérifier qu'un maillage est bien construit.</p>`,

normals: `<h2>Les normales aux faces</h2>
<p>Pour éclairer une surface, le moteur de rendu doit savoir dans quelle direction elle regarde. Cette direction, c'est la <b>normale</b> : un vecteur de longueur 1, perpendiculaire à la face.</p>
<p>Pour un triangle ABC, le produit vectoriel <code>AB × AC</code> est perpendiculaire aux deux côtés, donc à la face. Diviser par sa longueur donne la normale unitaire n.</p>
<p>L'ordre des sommets compte : en échanger deux renverse le produit vectoriel, et la normale pointe alors vers l'intérieur. C'est pourquoi les maillages utilisent un <b>sens de parcours</b> cohérent (habituellement antihoraire, vu de l'extérieur). Les normales servent ensuite à l'éclairage (n · L) et au culling des faces arrière.</p>`,

trs: `<h2>Translation, rotation, échelle</h2>
<p>Chaque objet est modélisé une seule fois, autour de sa propre origine, puis placé dans la scène par trois transformations de base : la <b>mise à l'échelle</b> (la taille), la <b>rotation</b> (l'orientation) et la <b>translation</b> (la position).</p>
<p>Chacune est une matrice 4 × 4, et elles se combinent en une seule matrice <code>M = T · R · S</code>. Appliquée à un point, celle-ci met d'abord à l'échelle, puis fait tourner, puis translate (on lit de droite à gauche).</p>
<p>Cet ordre est la convention habituelle parce qu'il rend chaque opération intuitive : on met à l'échelle et on tourne autour du centre propre de l'objet, avant de le déplacer. La carte graphique applique ensuite la même matrice à chaque sommet.</p>`,

"matrix-transform": `<h2>La matrice comme transformation</h2>
<p>Une matrice 2 × 2 est une recette pour déplacer tous les points du plan. Ses deux colonnes disent où vont les flèches unitaires <b>i</b> et <b>j</b> ; tout autre point suit, car <code>(x, y)</code> n'est que x pas de i plus y pas de j.</p>
<p>C'est pourquoi les grilles restent des grilles : les droites restent droites et les parallèles restent parallèles. Rotations, mises à l'échelle, cisaillements et symétries sont toutes des matrices.</p>
<p>Le <b>déterminant</b> <code>ad − bc</code> est l'aire du carré unité transformé : il dit de combien les aires grandissent. Quand il est négatif, la forme est retournée comme dans un miroir.</p>`,

"transform-order": `<h2>L'ordre des transformations compte</h2>
<p>Faire tourner puis translater ne donne pas le même résultat que translater puis tourner. Dans le second cas, l'objet est d'abord éloigné de l'origine, donc la rotation (autour de l'origine) lui fait décrire un grand arc.</p>
<p>En termes de matrices, <code>T · R ≠ R · T</code> : la multiplication matricielle n'est pas commutative. C'est la matrice la plus proche du point qui agit en premier.</p>
<p>Les moteurs fixent donc un ordre standard (échelle, puis rotation, puis translation) et donnent à chaque objet sa propre origine locale, pour que les rotations se fassent autour de l'objet et non autour du monde.</p>`,

"homogeneous-coords": `<h2>Coordonnées homogènes</h2>
<p>Une matrice 2 × 2 peut faire tourner ou mettre à l'échelle, mais jamais translater : l'origine reste toujours en place. L'astuce consiste à ajouter une coordonnée, <b>w</b>, et à écrire un point du plan <code>(x, y, 1)</code>.</p>
<p>Géométriquement, le plan est hissé à la hauteur w = 1 dans l'espace 3D. Un cisaillement 3 × 3 dans cet espace fait glisser tout le plan sur le côté : vu de l'intérieur du plan, c'est une translation. La même idée donne les matrices 4 × 4 pour la 3D.</p>
<p>Un point <code>(x, y, w)</code> avec un autre w représente <code>(x/w, y/w)</code>. Cette division par w est exactement ce que la projection perspective utilisera plus tard.</p>`,

"scene-graph": `<h2>Graphe de scène</h2>
<p>Les objets complexes sont faits de parties attachées les unes aux autres : une main sur un avant-bras, sur un bras, sur une épaule. Chaque partie ne stocke que sa transformation <b>locale</b>, relative à son parent.</p>
<p>La position dans le monde d'une partie est le produit de toutes les transformations depuis la racine jusqu'à elle : <code>M_world = M_parent · M_local</code>. Tourne l'épaule et tout le bras suit ; tourne le poignet et seule la main bouge.</p>
<p>Cet arbre, le <b>graphe de scène</b>, c'est ainsi que les jeux animent les personnages, que les systèmes solaires gardent les lunes autour des planètes, et que les éditeurs regroupent les objets.</p>`,

perspective: `<h2>Projection perspective</h2>
<p>Une caméra transforme une scène 3D en une image plate. Imagine un écran placé entre l'œil et l'objet : chaque point de l'objet envoie un rayon vers l'œil, et l'image est le point où ces rayons traversent l'écran.</p>
<p>Les triangles formés par l'œil, l'écran et l'objet sont semblables (théorème de Thalès), ce qui donne la règle <code>x′ = d·x / z</code>, <code>y′ = d·y / z</code>, où z est la profondeur et d la distance à l'écran.</p>
<p>C'est la division par z qui rend les objets lointains petits : deux fois plus loin, deux fois plus petit. Déplacer l'écran (changer d) zoome sur toute l'image.</p>`,

"perspective-divide": `<h2>Division perspective</h2>
<p>Des poteaux identiques placés aux profondeurs 2, 4 et 6 apparaissent sur le plan image avec des hauteurs proportionnelles à 1/2, 1/4 et 1/6 : la hauteur dans l'image est <code>y′ = d·y / z</code>.</p>
<p>Les cartes graphiques calculent cela avec les coordonnées homogènes : la matrice de projection recopie la profondeur dans la quatrième coordonnée, <code>w = z</code>, et le matériel divise ensuite x et y par w. Cette étape s'appelle la <b>division perspective</b>.</p>
<p>Parce que c'est une division, elle ne peut pas se faire avec une matrice seule. C'est la seule étape non linéaire de tout le pipeline 3D.</p>`,

"ortho-vs-perspective": `<h2>Orthographique vs perspective</h2>
<p>La projection perspective envoie tous les rayons vers un seul œil : les objets lointains rétrécissent et les parallèles se rejoignent en un point de fuite, comme sur une photo.</p>
<p>Repousse l'œil jusqu'à l'infini et les rayons deviennent parallèles. C'est la projection <b>orthographique</b> : les tailles ne dépendent plus de la distance, et les parallèles restent parallèles tant qu'elles ne visent pas la caméra. Une ligne dans la direction du regard se projette en un point.</p>
<p>Les jeux et les films utilisent la perspective parce qu'elle paraît naturelle. Le dessin technique, la CAO, les cartes et beaucoup de jeux de stratégie utilisent des vues orthographiques parce qu'on peut y mesurer directement les longueurs des objets vus de face.</p>`,

"frustum-clipping": `<h2>Frustum de vue et découpage</h2>
<p>Une caméra ne voit que ce qui se trouve dans une pyramide tronquée, le <b>frustum</b>, délimitée par un plan proche, un plan lointain et quatre plans latéraux.</p>
<p>Les objets entièrement à l'extérieur sont éliminés d'avance (<b>culling</b>), ce qui économise beaucoup de travail. Un triangle qui traverse un plan est découpé (<b>clipping</b>) : la partie dehors est jetée et de nouveaux sommets sont créés exactement sur le plan, pour que le polygone restant tienne à l'intérieur.</p>
<p>Chaque plan est un test simple : un point est gardé si <code>n · p + d ≥ 0</code>. Le découpage contre le plan proche évite aussi de diviser par une profondeur proche de zéro.</p>`,

"coordinate-spaces": `<h2>Espaces de coordonnées</h2>
<p>Un sommet traverse plusieurs systèmes de coordonnées avant d'atteindre l'écran. Dans l'<b>espace objet</b>, il est stocké par rapport à son propre modèle. La matrice de modèle le place dans l'<b>espace monde</b>, parmi les autres objets.</p>
<p>La matrice de vue exprime le monde vu de la caméra (l'<b>espace vue</b> : la caméra à l'origine, regardant vers −z). La matrice de projection et la division par w l'aplatissent ensuite, et le viewport projette le résultat sur les pixels de l'<b>écran</b>.</p>
<p>Toute la chaîne est <code>Viewport((P · V · M · p) ÷ w)</code>. Savoir dans quel espace vit un nombre, c'est la moitié du débogage d'un moteur de rendu.</p>`,

bresenham: `<h2>Tracer de lignes (Bresenham)</h2>
<p>Pour tracer une ligne sur une grille, il faut choisir exactement un pixel par colonne. L'algorithme de Bresenham y parvient avec des entiers uniquement : pas de division, pas d'arrondi, ce qui le rendait rapide sur les premiers matériels et en fait toujours un classique.</p>
<p>Il garde un terme d'erreur <code>D</code>. À chaque colonne, il se demande si la ligne idéale passe au-dessus ou au-dessous du milieu entre les deux pixels candidats : si <code>D &gt; 0</code>, il monte (y++) et retranche <code>2Δx</code> ; il ajoute toujours <code>2Δy</code>.</p>
<p>La même idée incrémentale (mettre à jour une valeur au lieu de tout recalculer) est au cœur de toute la rastérisation.</p>`,

"triangle-raster": `<h2>Rastérisation des triangles</h2>
<p>La rastérisation décide quels pixels un triangle recouvre. Pour chaque côté, une <b>fonction d'arête</b> (un produit vectoriel 2D) dit de quel côté du bord se trouve un point.</p>
<p>Le centre d'un pixel est dans le triangle quand il est du côté intérieur des trois bords : trois signes, tous positifs. Seuls les pixels situés dans la boîte englobante du triangle doivent être testés.</p>
<p>Les cartes graphiques effectuent ce test sur de nombreux pixels en parallèle. Les trois valeurs d'arête, une fois normalisées, sont aussi les poids barycentriques qui servent à interpoler couleurs, profondeurs et coordonnées de texture sur le triangle.</p>`,

barycentric: `<h2>Coordonnées barycentriques</h2>
<p>Tout point P à l'intérieur du triangle ABC s'écrit comme un mélange pondéré <code>P = αA + βB + γC</code> avec <code>α + β + γ = 1</code>. Les poids sont des aires : α est l'aire du petit triangle PBC divisée par l'aire de ABC.</p>
<p>Au sommet A, α = 1 et les autres valent 0 ; sur le bord BC, α = 0. En dehors du triangle, un poids devient négatif, ce qui fournit gratuitement un test d'appartenance.</p>
<p>Les moteurs de rendu utilisent ces poids partout : pour fondre en douceur les couleurs, les profondeurs, les normales et les coordonnées de texture des sommets sur chaque triangle.</p>`,

"painters-algorithm": `<h2>Algorithme du peintre</h2>
<p>La façon la plus simple de cacher ce qui est derrière : trier les triangles par profondeur et les dessiner du plus loin au plus proche, comme un peintre qui recouvre le fond avec le premier plan.</p>
<p>Cela marche pour beaucoup de scènes, mais pas toutes. Des triangles qui se chevauchent en cycle (A devant B, B devant C, C devant A) ne peuvent pas être ordonnés : quel que soit l'ordre, un croisement est faux. Le tri coûte aussi du temps à chaque image.</p>
<p>La solution consiste à décider de la visibilité pixel par pixel plutôt que triangle par triangle : c'est le z-buffer.</p>`,

"z-buffer": `<h2>Z-buffer</h2>
<p>À côté de l'image en couleurs, le moteur de rendu garde une seconde image, le <b>tampon de profondeur</b>, qui mémorise pour chaque pixel la profondeur de la surface la plus proche dessinée jusque-là. Au départ, tout est à l'infini.</p>
<p>Quand un nouveau fragment arrive sur un pixel, sa profondeur est comparée à celle qui est stockée. S'il est plus proche, la couleur et la profondeur sont écrasées ; sinon il est jeté. Les triangles peuvent être dessinés dans n'importe quel ordre.</p>
<p>Les surfaces qui se pénètrent sortent justes automatiquement, avec leur ligne d'intersection. Le coût, c'est de la mémoire et une comparaison par fragment, que les cartes graphiques effectuent en matériel.</p>`,

"backface-culling": `<h2>Culling des faces arrière</h2>
<p>Sur un objet fermé, les faces qui tournent le dos à la caméra sont toujours cachées par celles de devant. Les sauter économise à peu près la moitié du travail.</p>
<p>Le test est un produit scalaire : avec n la normale de la face et v le vecteur allant de la face à la caméra, la face est une face arrière quand <code>n · v ≤ 0</code>. En pratique, les cartes graphiques vérifient le sens de parcours du triangle projeté, ce qui revient au même.</p>
<p>Le culling suppose des normales cohérentes : un maillage dont les faces sont retournées montre des trous. Il faut le désactiver pour les surfaces ouvertes ou à double face, comme les feuilles ou le tissu.</p>`,

antialiasing: `<h2>Anticrénelage</h2>
<p>Échantillonner chaque pixel une seule fois, en son centre, fait qu'un pixel est entièrement dedans ou dehors : les bords deviennent des escaliers (<b>jaggies</b>) qui rampent quand la scène bouge. C'est le <b>crénelage</b> (aliasing).</p>
<p>L'anticrénelage prend plusieurs échantillons par pixel. La couleur du pixel devient la fraction d'échantillons à l'intérieur de la forme, sa <b>couverture</b> : avec 4 échantillons dont 3 dedans, on obtient 75 %.</p>
<p>Les pixels de bord reçoivent des teintes intermédiaires et le bord paraît lisse. Plus d'échantillons coûtent plus cher ; des techniques comme le MSAA testent la couverture en plusieurs points, mais ne calculent l'ombrage qu'une seule fois par pixel.</p>`,

lambert: `<h2>Loi du cosinus de Lambert</h2>
<p>Un faisceau de lumière transporte une quantité d'énergie fixe. Quand il frappe une surface en biais, il s'étale sur une empreinte plus longue, <code>w / cos θ</code> : chaque morceau de surface en reçoit moins, et la luminosité baisse comme <code>cos θ</code>.</p>
<p>Avec des vecteurs unitaires, <code>cos θ = n · L</code>, le produit scalaire de la normale et de la direction vers la lumière. Au-delà de 90°, la surface tourne le dos à la lumière et ne reçoit rien, d'où <code>max(0, n · L)</code>.</p>
<p>Ce terme diffus, multiplié par la couleur de la surface, est la base de presque tous les modèles d'éclairage : c'est lui qui donne du volume aux objets.</p>`,

phong: `<h2>Modèle de réflexion de Phong</h2>
<p>Le modèle de Phong ajoute trois termes. <b>Ambiant</b> : une constante, qui représente la lumière rebondie dans la pièce. <b>Diffus</b> : le <code>max(0, N · L)</code> de Lambert. <b>Spéculaire</b> : un reflet brillant, maximal quand le rayon réfléchi R pointe vers le spectateur V.</p>
<p>Le reflet vaut <code>max(0, R · V)ⁿ</code> : l'exposant n (la brillance) le rend petit et net (poli) ou large (mat).</p>
<p>Blinn-Phong remplace R · V par N · H, où H est à mi-chemin entre L et V : moins coûteux et plus proche de la réalité. Pas physiquement exact, mais il a façonné des décennies de graphismes en temps réel.</p>`,

"shading-models": `<h2>Ombrage plat, de Gouraud et de Phong</h2>
<p>La même formule d'éclairage peut être évaluée à différents endroits. L'ombrage <b>plat</b> la calcule une fois par face : les facettes restent visibles.</p>
<p>L'ombrage de <b>Gouraud</b> la calcule aux sommets et mélange les couleurs sur chaque triangle : lisse et peu coûteux, mais un reflet qui tombe entre deux sommets est étalé ou manqué, et il saute quand la lumière bouge.</p>
<p>L'ombrage de <b>Phong</b> mélange les normales à la place et calcule l'éclairage à chaque pixel : des reflets ronds et stables. Le matériel moderne fait l'éclairage par pixel par défaut.</p>`,

"shadow-mapping": `<h2>Shadow mapping</h2>
<p>Un point est dans l'ombre si quelque chose se trouve entre lui et la lumière. Le shadow mapping répond à cette question en deux passes.</p>
<p>D'abord, la scène est rendue depuis le point de vue de la lumière, en ne gardant que les profondeurs : la <b>shadow map</b> enregistre, dans chaque direction, la distance jusqu'à la surface la plus proche atteinte par la lumière.</p>
<p>Ensuite, depuis la caméra, chaque point visible est projeté dans la vue de la lumière et sa distance est comparée à celle qui est stockée. Plus loin que la carte : quelque chose bloque la lumière. Un petit <b>biais</b> (bias) empêche les surfaces de s'ombrager elles-mêmes (acné des ombres).</p>`,

"uv-mapping": `<h2>Dépliage UV</h2>
<p>Une texture est une image 2D, mais l'objet est en 3D. Le dépliage UV décide quelle partie de l'image va sur quelle partie de la surface, en donnant à chaque sommet deux nombres supplémentaires, <b>(u, v)</b>, sa position dans l'image (de 0 à 1).</p>
<p>Imagine déplier l'objet à plat, comme le patron d'un cube, le poser sur l'image, puis le replier : chaque face emporte son morceau d'image.</p>
<p>Entre les sommets, (u, v) est interpolé sur le triangle, donc la texture suit la surface quand l'objet bouge. Les artistes consacrent de vrais efforts à de bons dépliés, avec peu d'étirement.</p>`,

"perspective-correct": `<h2>Interpolation correcte en perspective</h2>
<p>Interpoler les coordonnées de texture linéairement à l'écran (projection <b>affine</b>) est faux en perspective : des pas égaux à l'écran ne sont pas des pas égaux au sol. Les carrés se déforment et la diagonale entre deux triangles montre un coude.</p>
<p>La correction : on interpole <code>u/w</code>, <code>v/w</code> et <code>1/w</code>, qui eux varient bien linéairement à l'écran, puis on divise pour retrouver u et v à chaque pixel.</p>
<p>Les premières consoles sautaient cette division et leurs textures ondoyaient. Aujourd'hui, le matériel la fait toujours.</p>`,

"texture-filtering": `<h2>Filtrage des textures</h2>
<p>Quand une texture est agrandie, chaque pixel de l'écran tombe quelque part entre les centres des texels. Le filtrage <b>au plus proche voisin</b> (nearest) prend le texel le plus proche : net, mais en blocs.</p>
<p>Le filtrage <b>bilinéaire</b> mélange les quatre texels voisins, pondérés par la position fractionnaire (fu, fv) : deux mélanges horizontaux, puis un vertical. On obtient des dégradés lisses au lieu de blocs.</p>
<p>Les jeux en pixel art choisissent le plus proche voisin exprès ; la plupart des scènes 3D utilisent le bilinéaire, ou le trilinéaire combiné aux mipmaps.</p>`,

mipmapping: `<h2>Mipmapping</h2>
<p>De loin, un pixel de l'écran recouvre de nombreux texels. Échantillonner un seul texel tire alors des couleurs presque aléatoires : le sol scintille de motifs de moiré.</p>
<p>Une <b>mipmap</b> est une pyramide de copies pré-rétrécies de la texture, chacune deux fois plus petite que la précédente, chaque texel étant la moyenne des 2 × 2 texels situés au-dessus de lui.</p>
<p>Pour chaque pixel, le moteur estime combien de texels il recouvre et choisit le niveau <code>log₂(footprint)</code>. Les surfaces lointaines lisent de petites images déjà moyennées : stable, lisse, et plus rapide grâce à un meilleur usage du cache. Cela ne coûte qu'un tiers de mémoire en plus.</p>`,

"normal-mapping": `<h2>Normal mapping</h2>
<p>L'éclairage dépend de la normale, pas de la géométrie elle-même. Une <b>normal map</b> est une texture dont les couleurs codent une direction de normale pour chaque texel (R, G, B = x, y, z) : elle est donc le plus souvent bleutée (normale pointant droit dehors).</p>
<p>Le moteur utilise ces normales à la place de la normale plate de la face pour calculer <code>max(0, n · L)</code>. Rainures, briques et rayures attrapent et perdent alors la lumière comme si elles étaient réelles.</p>
<p>La surface reste plate : vue de tranche, ou sur son contour, l'illusion disparaît. C'est un moyen peu coûteux d'ajouter du détail sans des millions de triangles.</p>`,

"ray-tracing": `<h2>Lancer de rayons</h2>
<p>Le lancer de rayons inverse le sens de la lumière : pour chaque pixel, un rayon part de l'œil, traverse le pixel et plonge dans la scène.</p>
<p>Le moteur trouve le premier objet que le rayon touche et y calcule sa couleur, à l'aide de la normale et des lumières. Un rayon qui ne touche rien reçoit la couleur du ciel.</p>
<p>C'est simple et physiquement naturel : ombres, réflexions et réfractions naissent de l'envoi de rayons supplémentaires depuis le point d'impact. Le coût, c'est une ou plusieurs recherches d'intersection rayon-scène par pixel, d'où l'importance des structures d'accélération et du matériel dédié.</p>`,

"ray-sphere": `<h2>Intersection rayon-sphère</h2>
<p>Un rayon s'écrit <code>P(t) = O + t·d</code>. Il touche une sphère de centre C et de rayon r quand <code>|P(t) − C|² = r²</code>. En développant, on obtient une équation du second degré en t : <code>a t² + b t + c = 0</code>.</p>
<p>Le discriminant <code>Δ = b² − 4ac</code> tranche tout : négatif, le rayon manque la sphère ; nul, il la frôle ; positif, il y entre en t₁ et en sort en t₂.</p>
<p>Le point d'impact visible est le plus petit t positif. La normale en ce point, <code>(P − C) / r</code>, alimente l'éclairage. C'est l'équation du second degré du lycée qui tourne des millions de fois par image.</p>`,

"shadow-rays": `<h2>Rayons d'ombre</h2>
<p>Une fois qu'un rayon touche une surface en P, le moteur se demande si P voit la lumière. Il envoie un second rayon, le <b>rayon d'ombre</b>, de P vers la lumière.</p>
<p>Si quelque chose est touché avant d'atteindre la lumière, P est à l'ombre ; sinon il est éclairé. Balayer P le long du sol dessine l'ombre derrière chaque objet.</p>
<p>Les vraies lumières ont une taille. Envoyer plusieurs rayons d'ombre vers différents points de la lumière et compter combien passent donne une ombre partielle, la <b>pénombre</b> douce autour des ombres nettes.</p>`,

"reflection-refraction": `<h2>Réflexion et réfraction</h2>
<p>Quand un rayon frappe un miroir, il rebondit : <code>R = D − 2(D·N)N</code>, l'angle d'entrée égale l'angle de sortie. Quand il entre dans du verre, une partie se plie selon la loi de Snell, <code>n₁ sin θ₁ = n₂ sin θ₂</code>.</p>
<p>Le moteur suit ces nouveaux rayons de façon récursive : chaque pixel construit ainsi un arbre de rayons (réfléchis et transmis). Une limite de profondeur arrête la récursion.</p>
<p>Dans le verre, au-delà de l'angle critique, aucun rayon ne peut sortir : c'est la réflexion totale, l'effet derrière les fibres optiques et les diamants scintillants.</p>`,

bvh: `<h2>Hiérarchie de volumes englobants (BVH)</h2>
<p>Tester chaque rayon contre chaque objet est beaucoup trop lent : une scène peut contenir des millions de triangles. Un <b>BVH</b> emballe des groupes d'objets dans des boîtes, ces boîtes dans de plus grosses boîtes, jusqu'à une boîte racine qui englobe tout.</p>
<p>Un rayon teste d'abord la boîte racine. S'il manque une boîte, tout ce qu'elle contient est sauté d'un coup ; s'il la touche, le rayon examine les deux boîtes filles, et ainsi de suite jusqu'à quelques objets.</p>
<p>Au lieu de n tests, un rayon en demande environ <code>log₂ n</code>. Cette structure, construite une fois par image ou par scène, est ce qui rend le lancer de rayons praticable.</p>`,

"path-tracing": `<h2>Path tracing</h2>
<p>La lumière rebondit de nombreuses fois : le sol près d'un mur rouge devient légèrement rosé. Le path tracing simule cela en suivant chaque rayon de la caméra à travers plusieurs rebonds aléatoires, jusqu'à ce qu'il atteigne une lumière ou abandonne.</p>
<p>Un seul chemin donne une estimation très bruitée : ou bien il trouve la lumière, ou non. En moyennant de nombreux chemins par pixel, on converge vers la vraie image (une méthode de Monte-Carlo). Le bruit diminue comme <code>1/√N</code> : quatre fois plus d'échantillons le divisent par deux.</p>
<p>C'est ainsi que fonctionnent les rendus de films. Le path tracing en temps réel se contente de peu d'échantillons, complétés par un débruitage astucieux.</p>`,

bezier: `<h2>Courbes de Bézier</h2>
<p>Une courbe de Bézier cubique est définie par quatre points de contrôle. La courbe part du premier et arrive au dernier ; les deux points du milieu l'attirent comme des aimants, sans être touchés.</p>
<p>La construction de <b>de Casteljau</b> la trace avec de simples interpolations linéaires : prends le point situé à la fraction t sur chaque segment de contrôle, recommence sur les nouveaux segments, et le dernier point est <code>B(t)</code>.</p>
<p>La courbe reste toujours à l'intérieur de l'enveloppe convexe de ses points de contrôle et part tangente au premier segment. Polices de caractères, dessins vectoriels et trajectoires d'animation sont faits de courbes de Bézier.</p>`,

subdivision: `<h2>Surfaces de subdivision</h2>
<p>Modéliser point par point une forme lisse est fastidieux. La subdivision part d'une cage de contrôle grossière et la raffine à plusieurs reprises par de simples règles de moyennage.</p>
<p>En 2D, le découpage de coins de Chaikin remplace chaque bord par des points placés aux 1/4 et 3/4 : un carré devient un octogone, puis une courbe fermée de plus en plus lisse. En 3D, <b>Catmull–Clark</b> coupe chaque quadrilatère en quatre et rapproche les points des moyennes pondérées de leurs voisins.</p>
<p>Après quelques niveaux, la surface est lisse, tandis que les artistes ne modifient toujours que les quelques points de la cage. Les films d'animation utilisent cette technique depuis la fin des années 1990.</p>`,

pbr: `<h2>Rendu physiquement basé (PBR)</h2>
<p>Le PBR décrit les matériaux par quelques paramètres physiques plutôt qu'arbitraires. La <b>rugosité</b> (roughness) dit à quel point les petites facettes de la surface sont dispersées : une faible rugosité donne un reflet net, façon miroir ; une forte rugosité, un reflet large et doux.</p>
<p>La <b>métallicité</b> (metalness) dit si le matériau est un métal : les métaux n'ont pas de couleur diffuse et teintent leurs reflets ; les non-métaux ont une couche diffuse colorée sous un reflet blanc et faible (environ 4 % de face).</p>
<p>L'effet <b>Fresnel</b> rend toute surface plus réfléchissante sous les angles rasants. Parce que les paramètres sont physiques, les matériaux ont bon aspect sous n'importe quel éclairage.</p>`,

"ray-marching": `<h2>Ray marching et champs de distance</h2>
<p>Une <b>fonction de distance signée</b> donne, pour tout point, la distance jusqu'à la surface la plus proche (négative à l'intérieur). Les formes sont alors des formules, pas des triangles.</p>
<p>Le ray marching s'en sert pour avancer en sécurité : à chaque étape, le rayon peut sauter vers l'avant de la valeur de distance, puisqu'aucune surface n'est plus proche que cela. Près d'une surface, les sauts raccourcissent ; quand la distance est presque nulle, le rayon a touché.</p>
<p>Les fonctions de distance se combinent facilement : <code>min</code> fusionne les formes, et un minimum lisse les mélange comme un liquide. C'est la technique derrière de nombreuses démos de shader art.</p>`,

};
