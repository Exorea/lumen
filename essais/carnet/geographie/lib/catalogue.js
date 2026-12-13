const notions = [
  {
    "slug": "coordonnees",
    "title": "Lire des coordonnées",
    "level": "6e",
    "theme": "Repères",
    "question": "Comment retrouver une ville avec deux angles ?",
    "steps": 6,
    "keywords": "Regarder l’équateur Lire la latitude Lire la longitude Croiser deux lignes Changer d’hémisphère Retrouver une ville Le trait horizontal de référence sépare les hémisphères Nord et Sud. Quito est tout près de cette ligne. Le Caire se trouve à environ 30 degrés au nord de l’équateur. Suis son parallèle. Le méridien de Greenwich sert d’origine. New York se situe à l’ouest de ce méridien. Pour Sydney, descends au sud de l’équateur puis cherche le méridien situé à l’est de Greenwich. Le Cap est aussi dans l’hémisphère Sud. Compare sa longitude avec celle de Sydney. Quelle ville se situe vers 34° S et 151° E ?"
  },
  {
    "slug": "densite",
    "title": "La densité de population",
    "level": "6e",
    "theme": "Peuplement",
    "question": "Un territoire très peuplé est-il forcément dense ?",
    "steps": 6,
    "keywords": "Délimiter le territoire Compter les habitants Rapporter à la surface Augmenter la population Lire une moyenne Atteindre une densité Le carré représente une commune fictive de quatre kilomètres carrés. Chaque symbole représente cent habitants. Compte les symboles dans la commune. Quatre cents habitants répartis sur quatre kilomètres carrés donnent cent habitants par kilomètre carré. La superficie reste fixe. Compare la densité obtenue avec celle de l’étape précédente. Les maisons se concentrent près de la route. La densité moyenne ne décrit pas chaque parcelle. Combien faut-il d’habitants pour atteindre 200 habitants par kilomètre carré ?"
  },
  {
    "slug": "littoral",
    "title": "Partager le littoral",
    "level": "6e",
    "theme": "Habiter",
    "question": "Comment accueillir des activités sans occuper toute la côte ?",
    "steps": 6,
    "keywords": "Repérer le trait de côte Installer un port Accueillir les visiteurs Observer la concurrence Mesurer la transformation Préserver une bande La mer borde huit secteurs de même longueur. Chaque secteur mesure ici un kilomètre. Le premier secteur aménagé accueille un quai. Repère la liaison avec la route. Les constructions longent le rivage. Quels espaces restent accessibles depuis la plage ? Les nouvelles constructions remplacent progressivement la végétation côtière. Tout le linéaire est aménagé. Que reste-t-il de la continuité des milieux naturels ? Aménage le maximum de secteurs en gardant au moins deux kilomètres de côte naturelle."
  },
  {
    "slug": "croissance",
    "title": "Le solde naturel",
    "level": "5e",
    "theme": "Population",
    "question": "Pourquoi une population augmente-t-elle ?",
    "steps": 6,
    "keywords": "Partir du recensement Comparer les deux flux Repérer l’équilibre Observer une hausse Distinguer total et variation Prévoir la population La commune compte 2 000 habitants en début d’année. On suppose qu’il n’y a ni arrivée ni départ. Trente naissances compensent seulement une partie des quarante décès. Les deux barres sont de même longueur. L’effectif reste stable malgré les événements de l’année. Soustrais les décès des naissances pour obtenir le solde naturel. Cent naissances ne signifient pas cent habitants de plus. Lis le bilan annuel. Trouve le nombre de naissances qui mène à 2 030 habitants en fin d’année."
  },
  {
    "slug": "eau",
    "title": "Partager l’eau",
    "level": "5e",
    "theme": "Ressources",
    "question": "Une réserve peut-elle répondre à tous les besoins ?",
    "steps": 6,
    "keywords": "Compter les apports Servir les habitants Comparer les usages Garder une réserve Repérer le manque Arbitrer les usages Un réservoir reçoit cent mètres cubes pour la période étudiée. Il est vide au départ. Les habitants utilisent trente mètres cubes. L’irrigation prélève ensuite sa part. L’agriculture consomme ici davantage que les usages domestiques. Observe le volume restant. Le niveau passe sous la ligne qui marque la réserve souhaitée pour le milieu naturel. Quand les demandes dépassent les apports, une partie de l’irrigation demandée ne peut être assurée. Trouve la demande maximale d’irrigation qui conserve au moins 20 m³ en réserve."
  },
  {
    "slug": "crue",
    "title": "Habiter une vallée inondable",
    "level": "5e",
    "theme": "Risques",
    "question": "Pourquoi une même crue touche-t-elle certaines maisons seulement ?",
    "steps": 6,
    "keywords": "Lire la coupe Voir la rivière monter Identifier les enjeux Comparer les hauteurs Distinguer les situations Repérer un seuil Les maisons occupent différentes terrasses de la vallée. Le zéro est un repère local. La surface de l’eau reste horizontale dans cette coupe. Observe les berges les plus basses. Les maisons situées au plus près du fond de vallée sont les premières atteintes ici. La cote du plancher détermine le moment où l’eau atteint chaque maison. Une maison située plus haut reste à l’écart de cette montée dans le modèle. Trouve la première cote à laquelle l’eau atteint au moins trois maisons."
  },
  {
    "slug": "urbanisation",
    "title": "L’urbanisation",
    "level": "4e",
    "theme": "Villes",
    "question": "Comment une population devient-elle majoritairement urbaine ?",
    "steps": 6,
    "keywords": "Représenter la population Changer de répartition Lire la moitié Distinguer part et nombre Éviter une confusion Franchir la moitié Chaque case représente le même nombre de personnes dans une région fictive. Les cases urbaines gagnent du terrain dans le diagramme. La population totale reste stable. Cinquante cases sur cent représentent des citadins. Les deux groupes sont égaux. Sept habitants sur dix vivent en ville. Combien restent en milieu rural ? Le diagramme représente des personnes. Il ne donne aucune indication sur la surface bâtie. Quel est le premier réglage proposé où les citadins sont strictement majoritaires ?"
  },
  {
    "slug": "migrations",
    "title": "Les flux migratoires",
    "level": "4e",
    "theme": "Mobilités",
    "question": "Un solde nul signifie-t-il que personne ne déménage ?",
    "steps": 6,
    "keywords": "Compter les sorties Observer les entrées Équilibrer les flux Distinguer gain et volume Changer de point de vue Obtenir un solde nul Soixante personnes quittent le territoire B pour s’installer en A pendant l’année. Une seconde flèche représente les personnes qui font le trajet inverse. Les deux sens comptent autant de personnes. Additionne les flux pour mesurer les déplacements. B reçoit davantage de personnes qu’il n’en perd. Compare le solde au nombre total de déplacements. Un gain pour B correspond ici à une perte pour A. Les deux territoires forment un ensemble fermé. Règle les arrivées pour que B conserve son effectif, puis lis le nombre de déménagements."
  },
  {
    "slug": "suez",
    "title": "De Singapour à Rotterdam",
    "level": "4e",
    "theme": "Mondialisation",
    "question": "Quels passages relient l’Asie et l’Europe par la mer ?",
    "steps": 6,
    "keywords": "Partir de Singapour Franchir Malacca Entrer en mer Rouge Traverser Suez Rejoindre Rotterdam Identifier le passage Le port se situe près du détroit de Malacca. Suis le trajet vers l’océan Indien. Ce passage se trouve entre la péninsule Malaise et Sumatra. Repère ensuite la direction de l’ouest. Le détroit de Bab el-Mandeb relie le golfe d’Aden à la mer Rouge. Le canal traverse l’isthme égyptien et rejoint la Méditerranée. Il évite le détour par le sud de l’Afrique. Après l’Atlantique et la Manche, le navire arrive dans un grand port de la mer du Nord. Quel passage marque la sortie de la Méditerranée vers l’Atlantique ?"
  },
  {
    "slug": "metropoles",
    "title": "Les métropoles françaises",
    "level": "3e",
    "theme": "Territoires français",
    "question": "Comment situer les grandes villes de France métropolitaine ?",
    "steps": 6,
    "keywords": "Repérer Paris Rejoindre Lille Longer la façade atlantique Observer le Sud-Ouest Atteindre la Méditerranée Suivre le Rhône La capitale est située dans le Bassin parisien. Compare sa position avec les limites du territoire. Au nord, Lille est proche de la frontière belge. Repère sa position par rapport à Paris. Nantes se trouve sur la Loire, en amont de son embouchure. Toulouse est située sur la Garonne, au nord des Pyrénées. Marseille est un grand port du sud de la France. Compare sa position à celle de Nantes. Retrouve la métropole au confluent du Rhône et de la Saône, au nord de Marseille."
  },
  {
    "slug": "services",
    "title": "Accéder aux services",
    "level": "3e",
    "theme": "Aménagement",
    "question": "Quels villages peuvent rejoindre le centre en une demi-heure ?",
    "steps": 6,
    "keywords": "Localiser le centre Suivre une route Additionner les durées Comparer les branches Élargir la zone accessible Desservir quatre villages Les habitants des cinq villages rejoignent le même centre de services. Les routes portent des durées. Le premier village est à dix minutes du centre. Le trajet vers la suite du réseau passe par lui. Pour rejoindre un village plus éloigné, additionne les temps de chaque tronçon parcouru. À trente minutes, certains villages restent exclus. Compare les branches du réseau. Tous les villages entrent dans le seuil. Le trajet le plus long reste inférieur à une heure. Trouve le plus petit temps maximal qui inclut quatre villages."
  },
  {
    "slug": "europe",
    "title": "Les frontières de l’Union",
    "level": "3e",
    "theme": "Union européenne",
    "question": "Pourquoi le nombre d’États membres change-t-il ?",
    "steps": 6,
    "keywords": "Partir de 1993 Regarder vers le nord Observer 2004 Avancer jusqu’en 2007 Comparer avec 2020 Repérer le maximum Au moment où naît l’Union européenne, douze États sont membres. Repère le Royaume-Uni. En 1995, la Suède, la Finlande et l’Autriche rejoignent l’Union. Dix pays adhèrent, notamment en Europe centrale et orientale. Repère aussi Malte et Chypre. La Bulgarie et la Roumanie rejoignent l’Union. Elle compte alors 27 États. Après le retrait du Royaume-Uni, le total revient à 27. La liste est différente de celle de 2007. À quelle date parmi les six proposées l’Union compte-t-elle 28 États membres ?"
  },
  {
    "slug": "foret",
    "title": "La fragmentation forestière",
    "level": "2de",
    "theme": "Environnement",
    "question": "Deux forêts de même surface offrent-elles les mêmes continuités ?",
    "steps": 6,
    "keywords": "Observer le massif Ouvrir une voie Isoler les habitats Distinguer les indicateurs Interroger le modèle Trouver un seuil Une forêt fictive de 100 hectares forme un seul ensemble. Imagine une espèce qui ne peut pas traverser les routes. Une route sépare deux parcelles de 50 hectares. On néglige ici la largeur de la chaussée. Avec deux coupures, trois fragments subsistent. Compare leur superficie avec celle du massif de départ. La surface boisée totale reste identique mais la surface accessible sans traverser de route diminue. Un passage à faune pourrait reconnecter certains fragments. Toutes les espèces ne réagissent pas de la même façon. Quel est le nombre minimal de coupures qui ramène chaque fragment à 25 hectares ou moins ?"
  },
  {
    "slug": "transition",
    "title": "La transition démographique",
    "level": "2de",
    "theme": "Démographie",
    "question": "Pourquoi la population peut-elle augmenter alors que la natalité diminue ?",
    "steps": 6,
    "keywords": "Deux taux élevés La mortalité recule Un décalage décisif Une croissance ralentie Deux taux proches Comparer les rythmes Les deux courbes indiquent les naissances et les décès annuels pour mille habitants. Leur différence mesure le taux d’accroissement naturel. L’amélioration de l’alimentation et des conditions sanitaires peut faire baisser la mortalité avant que la natalité ne suive. La natalité commence à diminuer mais la mortalité a baissé davantage. Lis la distance verticale entre les courbes. Les naissances restent plus nombreuses que les décès. Le solde naturel est positif mais son taux diminue. Un faible écart peut désormais correspondre à deux taux bas. Les migrations peuvent encore modifier l’effectif total. À quelle phase le taux d’accroissement naturel atteint-il son maximum dans cet exemple ?"
  },
  {
    "slug": "navettes",
    "title": "Les déplacements pendulaires",
    "level": "2de",
    "theme": "Mobilités",
    "question": "Comment un réseau de transport modifie-t-il les mobilités quotidiennes ?",
    "steps": 6,
    "keywords": "Définir une navette Introduire le train Comparer les flux Compter les véhicules Tester une hypothèse extrême Dimensionner la desserte Mille personnes se rendent chaque matin de la commune résidentielle au pôle d’emploi. Le soir, le trajet est inversé. Une personne sur cinq utilise le train. Les autres prennent chacune une voiture. À parts égales, la moitié des voyageurs utilise chaque mode. L’épaisseur représente des personnes transportées. Un train peut transporter ici 200 voyageurs. Pour 700 personnes, trois trains ne suffisent pas. Si tous les voyageurs prennent le train, la route ne porte plus de navettes dans ce modèle. Quelle part maximale peut prendre le train si trois trains de 200 places circulent chaque matin ?"
  },
  {
    "slug": "australe",
    "title": "Des mines aux façades maritimes",
    "level": "2de",
    "theme": "Afrique australe",
    "question": "Comment les espaces intérieurs d’Afrique australe accèdent-ils à la mer ?",
    "steps": 6,
    "keywords": "Repérer le cuivre Un pays sans littoral Un pôle métropolitain Une ouverture sur l’océan Indien Un autre débouché Retrouver un port Kitwe, dans la Copperbelt zambienne, illustre le rôle de l’extraction minière dans la croissance urbaine. Lusaka est la capitale de la Zambie. Pour exporter par mer, les marchandises doivent traverser au moins une frontière. Johannesburg a grandi avec les mines d’or. Elle concentre aujourd’hui des activités financières et de services. Durban est un port sud-africain lié à l’arrière-pays industriel du Gauteng. Compare sa position avec celle de Johannesburg. Sur l’Atlantique, Walvis Bay offre à la Namibie et à des pays voisins une ouverture sur les routes maritimes. Quel port sud-africain de cette carte ouvre le Gauteng sur l’océan Indien ?"
  },
  {
    "slug": "centralites",
    "title": "Des centres dans la métropole",
    "level": "1re",
    "theme": "Métropolisation",
    "question": "La périphérie peut-elle devenir un pôle d’emploi ?",
    "steps": 6,
    "keywords": "Un centre dominant Créer deux pôles Comparer les surfaces Additionner les périphéries Lire un espace polycentrique Comparer chaque pôle Dans cette métropole fictive, les emplois étudiés sont initialement concentrés dans un quartier central. Une partie des emplois rejoint deux quartiers desservis par une rocade. Leur répartition est égale. La surface de chaque disque est proportionnelle à l’effectif. Elle ne représente pas la surface bâtie. Les deux pôles réunis ont plus d’emplois que le centre, mais chacun pris séparément reste plus petit. Les deux pôles secondaires dépassent maintenant le centre initial. Cela ne renseigne pas sur leurs fonctions de commandement. Quel est le premier réglage où chacun des deux pôles secondaires dépasse le centre ?"
  },
  {
    "slug": "chaine",
    "title": "La chaîne de valeur d’un vélo",
    "level": "1re",
    "theme": "Production",
    "question": "Pourquoi un produit assemblé localement peut-il dépendre de plusieurs pays ?",
    "steps": 6,
    "keywords": "Concevoir Produire le cadre Fabriquer les composants Assembler Distribuer Distinguer les fonctions Un bureau d’études français dessine le vélo. La conception crée une partie de la valeur avant la fabrication. Une usine à Taïwan réalise le cadre. Les entreprises sélectionnent leurs fournisseurs selon leurs savoir-faire et leurs coûts. Des composants sont produits au Japon. Des flux matériels rejoignent ensuite le lieu d’assemblage. Au Portugal, le cadre et les composants sont réunis. Le pays d’assemblage ne résume pas toute la chaîne de valeur. Les magasins français assurent vente et services. Additionne les contributions pour retrouver la valeur totale du modèle. À quelle étape les composants de plusieurs origines sont-ils réunis pour former le vélo ?"
  },
  {
    "slug": "rural",
    "title": "Un village aux usages multiples",
    "level": "1re",
    "theme": "Espaces ruraux",
    "question": "Comment l’arrivée de nouvelles fonctions transforme-t-elle un espace agricole ?",
    "steps": 6,
    "keywords": "Observer les champs Accueillir des habitants Développer le tourisme Modifier les usages Comparer les surfaces Arbitrer le foncier Vingt parcelles agricoles de même surface occupent cent hectares. Les chemins sont hors du calcul. Les premières conversions accueillent des logements. L’espace rural acquiert une fonction résidentielle. Des hébergements touristiques apparaissent. La fréquentation et les besoins en eau peuvent devenir saisonniers. Logements et hébergements occupent des terres autrefois cultivées. Le changement peut susciter des conflits d’usage. La part agricole devient minoritaire. Observe la place des différentes fonctions dans le paysage. Combien de parcelles peut-on convertir au maximum si l’on veut conserver au moins 60 hectares agricoles ?"
  },
  {
    "slug": "chine",
    "title": "La Chine des littoraux et de l’intérieur",
    "level": "1re",
    "theme": "Chine",
    "question": "Comment les métropoles chinoises s’articulent-elles aux grands axes ?",
    "steps": 6,
    "keywords": "Une capitale politique Une façade maritime Une zone économique spéciale Un carrefour intérieur Remonter le fleuve Identifier le carrefour Pékin concentre des fonctions de commandement. La ville appartient à une grande région urbaine du nord-est du pays. Shanghai se situe près de l’embouchure du Yangzi. Ses fonctions portuaires et financières la relient aux réseaux mondiaux. Près de Hong Kong, Shenzhen a connu une industrialisation et une urbanisation rapides depuis les réformes d’ouverture. Wuhan est située sur le cours moyen du Yangzi. Les transports fluviaux et terrestres relient ce pôle intérieur au littoral. Chongqing illustre le développement de grands pôles industriels plus en amont. L’intérieur chinois est lui aussi différencié. Quelle métropole du cours moyen se situe entre Chongqing et Shanghai sur l’axe du Yangzi ?"
  },
  {
    "slug": "passages",
    "title": "Les passages maritimes mondiaux",
    "level": "Tle",
    "theme": "Mers et océans",
    "question": "Qu’est-ce qui distingue un canal d’un détroit ?",
    "steps": 6,
    "keywords": "Relier deux océans Entrer en Méditerranée Traverser un isthme Quitter le golfe Persique Rejoindre l’Asie orientale Croiser deux indices À Panama, un canal aménagé permet de passer entre Atlantique et Pacifique sans contourner l’Amérique du Sud. Gibraltar est un passage naturel entre les côtes africaine et européenne. Il relie l’Atlantique à la Méditerranée. À Suez, les sociétés ont creusé une voie navigable reliant la Méditerranée et la mer Rouge. Le détroit d’Ormuz relie le golfe Persique au golfe d’Oman. Une partie des exportations d’hydrocarbures y transite. Malacca se situe entre Sumatra et la péninsule Malaise. Il s’inscrit dans les échanges entre océan Indien et Pacifique. Quel passage artificiel débouche sur la mer Rouge ?"
  },
  {
    "slug": "reseaux",
    "title": "Les territoires en réseau",
    "level": "Tle",
    "theme": "Mondialisation",
    "question": "Un territoire peut-il être proche sur la carte mais mal connecté ?",
    "steps": 6,
    "keywords": "Un réseau en étoile Ouvrir une première liaison Étendre le réseau Créer un accès direct Comparer les connexions Réduire les correspondances Cinq villes périphériques passent par le même centre pour échanger entre elles. Suis le chemin de A vers D. La liaison A–B offre une alternative aux échanges via le centre. D reste à deux trajets de A. La nouvelle liaison B–C ne raccourcit pas encore le plus court chemin entre A et D. La liaison A–D évite une correspondance. La position des villes sur la carte est inchangée. E rejoint directement D. Certaines villes restent cependant plus connectées que d’autres. Combien d’ajouts sont nécessaires, dans cet ordre, pour aller de A à D en un seul trajet ?"
  },
  {
    "slug": "frontiere",
    "title": "Travailler de part et d’autre d’une frontière",
    "level": "Tle",
    "theme": "Union européenne",
    "question": "Comment une correspondance peut-elle freiner les mobilités transfrontalières ?",
    "steps": 6,
    "keywords": "Décomposer un trajet Ajouter l’attente Observer une rupture de charge Comparer avec une heure Coordonner les horaires Fixer une limite Le voyage depuis le domicile jusqu’au lieu de travail inclut deux trajets locaux et une liaison ferroviaire entre deux pays de l’Union. La correspondance allonge le trajet sans modifier la distance parcourue. Compare les temps de transport et d’attente. Un changement de réseau peut compliquer l’accès à l’emploi même si les deux pays coopèrent. Vérifie si l’habitant peut encore atteindre son emploi en soixante minutes au maximum. La synchronisation des services peut réduire la durée totale. Elle suppose une coordination entre opérateurs. Quel est le temps maximal d’attente pour rester dans la limite d’une heure ?"
  },
  {
    "slug": "facades",
    "title": "Les façades maritimes françaises",
    "level": "Tle",
    "theme": "France et mondialisation",
    "question": "Comment les ports relient-ils les régions françaises au reste du monde ?",
    "steps": 6,
    "keywords": "Sur la Manche Sur l’Atlantique Sur la Méditerranée Dans l’océan Indien Dans les Antilles Comparer les façades Le Havre est relié à la région parisienne par la vallée de la Seine. Un port organise des relations avec son arrière-pays. Saint-Nazaire, à l’entrée de l’estuaire de la Loire, associe activités portuaires et construction navale. Marseille-Fos s’articule à la vallée du Rhône. Cette façade ouvre la France sur les échanges méditerranéens. Sur l’île de La Réunion, les installations de Port Réunion relient le territoire aux réseaux maritimes de l’océan Indien. En Martinique, Fort-de-France assure une partie des approvisionnements de l’île et de ses échanges avec l’extérieur. Quel repère illustre la présence portuaire française dans l’océan Indien ?"
  }
];