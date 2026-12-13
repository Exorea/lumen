const notions = [
  {
    "slug": "neolithique",
    "title": "Les chemins du Néolithique",
    "level": "6e",
    "theme": "Préhistoire",
    "question": "Comment l’agriculture atteint-elle l’ouest de l’Europe ?",
    "steps": 6,
    "keywords": "Vers 10 000 à 5 000 av. J.-C. Proche-Orient Cultiver Premiers foyers Au Proche-Orient, des communautés commencent à cultiver des plantes et à élever des animaux. Cette transformation prend des millénaires. Anatolie Se déplacer Une diffusion progressive Des groupes d’agriculteurs se déplacent avec des semences et du bétail. Des échanges avec les populations locales transmettent aussi des pratiques. Grèce Se diversifier Des chemins multiples À partir du sud-est de l’Europe, observe deux directions de diffusion. L’une longe la mer, l’autre remonte vers l’Europe centrale. Midi Voie maritime Par la Méditerranée Les premières traces agricoles du sud de la France remontent à environ 5 900 à 5 600 avant notre ère. Repère la proximité de la côte. Alsace Voie danubienne Par les vallées Un autre courant traverse l’Europe centrale en suivant notamment le Danube et atteint l’Alsace vers 5 500 avant notre ère."
  },
  {
    "slug": "cites",
    "title": "Le monde des cités grecques",
    "level": "6e",
    "theme": "Antiquité",
    "question": "Pourquoi trouve-t-on des cités grecques si loin de la Grèce ?",
    "steps": 6,
    "keywords": "VIIIᵉ au VIᵉ siècle av. J.-C. Athènes Attique Une cité autonome Une cité réunit un centre urbain et un territoire rural. Elle possède ses institutions. Les cités grecques ne forment pas un État unique. Corinthe Isthme Un carrefour Corinthe occupe un isthme entre deux mers. Des habitants de la cité partent fonder une ville en Sicile. Syracuse Sicile Une nouvelle cité Au VIIIᵉ siècle avant notre ère, des Grecs venus de Corinthe fondent Syracuse. La nouvelle cité dispose de ses propres institutions. Phocée Asie Mineure Sur la côte égéenne Repère Phocée sur la rive orientale de la mer Égée. Ses marins naviguent jusque dans l’ouest de la Méditerranée. Massalia Gaule Une fondation à l’ouest Vers 600 avant notre ère, des Phocéens fondent Massalia, aujourd’hui Marseille, au contact de populations déjà présentes."
  },
  {
    "slug": "rome",
    "title": "Rome, de la cité à l’Empire",
    "level": "6e",
    "theme": "Antiquité",
    "question": "Pourquoi les historiens distinguent-ils plusieurs périodes dans l’histoire de Rome ?",
    "steps": 6,
    "keywords": "De 753 av. J.-C. à 212 753 av. J.-C. Fondation Le récit des origines La tradition romaine attribue la fondation de Rome à Romulus. Les archéologues étudient une installation progressive sur plusieurs collines. 509 av. J.-C. République La fin des rois Selon la tradition, les Romains chassent le dernier roi. Sous la République, des magistrats, le Sénat et des assemblées se partagent les pouvoirs. 44 av. J.-C. Crise politique La mort de César Jules César est assassiné. La compétition pour le pouvoir se poursuit dans de nouvelles guerres civiles. 27 av. J.-C. Auguste Le début du principat Le Sénat accorde à Octave le titre d’Auguste. Il concentre durablement le pouvoir tout en conservant des institutions républicaines. 212 Citoyenneté L’édit de Caracalla L’empereur étend la citoyenneté romaine à presque tous les habitants libres de l’Empire. Les esclaves en restent exclus."
  },
  {
    "slug": "charlemagne",
    "title": "L’Empire carolingien",
    "level": "5e",
    "theme": "Moyen Âge",
    "question": "Que devient l’empire de Charlemagne après sa mort ?",
    "steps": 6,
    "keywords": "768 – 843 768 Deux frères Un héritage partagé À la mort de Pépin le Bref, ses deux fils, Charles et Carloman, se partagent le royaume des Francs. 771 Charles seul Un seul roi À la mort de Carloman, Charles gouverne seul le royaume des Francs. Il est connu sous le nom de Charlemagne. 800 Couronnement Un empereur à Rome Le 25 décembre, le pape Léon III couronne Charlemagne empereur à Rome. Son titre change. 814 Louis le Pieux Un fils succède au père À la mort de Charlemagne, son fils Louis le Pieux lui succède. Après le règne de Louis, ses fils se disputent l’héritage. 843 Verdun Trois royaumes Le traité de Verdun partage l’Empire entre Charles le Chauve, Lothaire et Louis le Germanique. Lothaire conserve le titre impérial."
  },
  {
    "slug": "mediterranee",
    "title": "La Méditerranée médiévale",
    "level": "5e",
    "theme": "Moyen Âge",
    "question": "Comment des ports relient-ils des sociétés différentes ?",
    "steps": 6,
    "keywords": "XIIᵉ siècle Venise Adriatique Une ville de marchands Venise se situe au fond de la mer Adriatique. Ses marchands fréquentent les ports byzantins et musulmans. Constantinople Bosphore La capitale byzantine Le passage entre Méditerranée et mer Noire donne à Constantinople une position majeure dans les échanges. Alexandrie Égypte Les produits de l’Orient Le port d’Alexandrie relie la Méditerranée aux réseaux commerciaux qui passent par l’Égypte et la mer Rouge. Palerme Sicile Une cour plurilingue À Palerme, le géographe al-Idrisi travaille à la cour du roi normand Roger II. Sa géographie rassemble des savoirs de plusieurs horizons. Gênes Ligurie Des villes en concurrence Les navires génois fréquentent aussi la Méditerranée orientale. Le commerce suscite à la fois coopération et rivalités."
  },
  {
    "slug": "imprimerie",
    "title": "Dans l’atelier de Gutenberg",
    "level": "5e",
    "theme": "Renaissance",
    "question": "Comment reproduire une page en plusieurs exemplaires ?",
    "steps": 6,
    "keywords": "Europe · milieu du XVᵉ siècle Caractères Métal Des lettres réutilisables Dans les ateliers européens, de petits blocs métalliques portent chacun un signe en relief. Ils peuvent être réemployés. Composition Texte Assembler les lignes Le compositeur dispose les caractères pour former le texte. Les caractères sont inversés afin que l’impression se lise dans le bon sens. Encrage Encre Préparer l’empreinte La surface en relief reçoit de l’encre. Les espaces entre les signes doivent rester blancs sur la feuille. Pression Presse Transférer le texte La presse applique la feuille contre la forme encrée. Une même composition permet de tirer plusieurs exemplaires. Finition Décor Un travail encore manuel Des initiales et décors peuvent être ajoutés à la main. Deux exemplaires d’un même livre imprimé peuvent ainsi différer."
  },
  {
    "slug": "revolution",
    "title": "1789, les pouvoirs changent",
    "level": "4e",
    "theme": "Révolution française",
    "question": "Comment les députés en viennent-ils à parler au nom de la nation ?",
    "steps": 6,
    "keywords": "Mai – août 1789 5 mai États généraux Les trois ordres réunis Louis XVI réunit à Versailles les représentants du clergé, de la noblesse et du tiers état pour répondre à la crise du royaume. 17 juin Assemblée Représenter la nation Les députés du tiers état, rejoints par des membres du clergé, se déclarent Assemblée nationale. Ils contestent le vote par ordre. 20 juin Jeu de paume Promettre une constitution Réunis dans la salle du Jeu de paume, les députés jurent de poursuivre leur travail jusqu’à ce que la France ait une constitution. 4 août Privilèges La fin des privilèges Dans un contexte de révoltes paysannes, l’Assemblée engage la suppression des privilèges. Certains droits restent d’abord rachetables. 26 août Déclaration Énoncer des droits La Déclaration des droits de l’homme et du citoyen affirme la liberté, l’égalité en droits et la souveraineté nationale."
  },
  {
    "slug": "abolitions",
    "title": "Les abolitions de l’esclavage",
    "level": "4e",
    "theme": "Esclavage et libertés",
    "question": "Pourquoi parle-t-on de plusieurs abolitions dans les colonies françaises ?",
    "steps": 6,
    "keywords": "1791 – 1848 1791 Insurrection Se révolter à Saint-Domingue Dans le nord de la colonie française de Saint-Domingue, des personnes réduites en esclavage se soulèvent. Leurs actions transforment la situation politique. 1794 Abolition Une première abolition générale Après les proclamations locales de 1793 à Saint-Domingue, la Convention abolit l’esclavage dans les colonies françaises le 4 février 1794. 1802 Rétablissement Un retour en arrière Sous le Consulat, l’esclavage est maintenu là où la première abolition n’a pas été appliquée et rétabli notamment en Guadeloupe. 1804 Indépendance La naissance d’Haïti À Saint-Domingue, la tentative française de reprise en main échoue. L’indépendance d’Haïti est proclamée le 1er janvier. 1848 Décret La seconde abolition Le 27 avril, la Deuxième République décrète l’abolition dans les colonies françaises. Les mobilisations locales contribuent à sa mise en œuvre."
  },
  {
    "slug": "industrie",
    "title": "De l’atelier à la ville industrielle",
    "level": "4e",
    "theme": "Industrialisation",
    "question": "Comment une usine textile transforme-t-elle son environnement ?",
    "steps": 6,
    "keywords": "Europe · XIXᵉ siècle Atelier Artisanat Travailler à petite échelle Dans cette vallée imaginaire, des familles filent ou tissent à domicile. Ces activités continuent parfois après l’arrivée des usines. Manufacture Concentration Réunir les ouvriers Un bâtiment plus grand accueille plusieurs travailleurs. Regrouper les tâches permet de coordonner la production dans un même lieu. Usine Vapeur Changer de source d’énergie La machine à vapeur peut entraîner plusieurs machines textiles. La consommation de charbon et les fumées transforment le paysage. Voie ferrée Transport Relier l’usine au marché Le chemin de fer apporte du charbon et des matières premières. Les produits finis peuvent rejoindre des marchés plus éloignés. Quartier Urbanisation Habiter près des usines Des logements apparaissent à proximité des lieux de travail. Les conditions de logement et les nuisances deviennent des enjeux collectifs."
  },
  {
    "slug": "liberation",
    "title": "La Libération en France",
    "level": "3e",
    "theme": "Seconde Guerre mondiale",
    "question": "Pourquoi la Libération ne se résume-t-elle pas à une seule date ?",
    "steps": 6,
    "keywords": "1943 – 1944 Oct. 1943 Corse La Corse libérée En octobre 1943, la Corse devient le premier département métropolitain libéré. Repère sa position en Méditerranée. 6 juin 1944 Normandie Le débarquement de Normandie Les Alliés débarquent sur les côtes normandes. La libération du territoire se poursuit pendant de longs mois. 15 août 1944 Provence Un second débarquement Le débarquement de Provence ouvre une nouvelle phase de la Libération dans le sud de la France. 25 août 1944 Paris Paris libéré Après l’insurrection parisienne, la Résistance et les forces alliées participent à la libération de la capitale. 23 nov. 1944 Strasbourg À l’est de la France Strasbourg est libérée en novembre. Des territoires restent occupés, en particulier sur la côte atlantique, jusqu’en 1945."
  },
  {
    "slug": "independances",
    "title": "Les chemins de l’indépendance",
    "level": "3e",
    "theme": "Décolonisation",
    "question": "Les colonies accèdent-elles toutes à l’indépendance de la même façon ?",
    "steps": 6,
    "keywords": "1947 – 1962 1947 Inde Une indépendance et une partition La fin de la domination britannique s’accompagne de la partition entre l’Inde et le Pakistan. Des violences et des déplacements massifs marquent cette période. 1949 Indonésie Proclamer puis faire reconnaître L’indépendance proclamée en 1945 est contestée par les Pays-Bas. En 1949, ils transfèrent la souveraineté après plusieurs années de conflit. 1956 Maroc La fin du protectorat Les négociations aboutissent à la fin du protectorat français au Maroc. L’Espagne renonce également à son protectorat dans le nord. 1957 Ghana La Gold Coast devient le Ghana Sur la côte du golfe de Guinée, la colonie britannique de la Gold Coast devient indépendante sous le nom de Ghana. 1962 Algérie Sortir d’une guerre La guerre d’Algérie commence en 1954. Les accords d’Évian de mars 1962 précèdent l’indépendance de juillet."
  },
  {
    "slug": "vote",
    "title": "Les Françaises et le droit de vote",
    "level": "3e",
    "theme": "Citoyenneté",
    "question": "Quelle différence entre obtenir un droit et l’exercer ?",
    "steps": 6,
    "keywords": "1944 – 2000 21 avr. 1944 Ordonnance Un droit reconnu Une ordonnance reconnaît aux Françaises le droit de voter et de se présenter aux élections dans les mêmes conditions que les hommes. 29 avr. 1945 Municipales Déposer un bulletin Au premier tour des élections municipales, les Françaises participent pour la première fois à un scrutin en France métropolitaine. 21 oct. 1945 Constituante Entrer dans l’Assemblée Lors des élections à l’Assemblée constituante, trente-trois femmes sont élues députées. 1946 Constitution Inscrire l’égalité Le préambule de la Constitution de 1946 affirme l’égalité des droits des femmes et des hommes dans tous les domaines. 2000 Parité Favoriser l’accès aux mandats Après la révision constitutionnelle de 1999, une loi favorise l’égal accès des femmes et des hommes aux mandats électoraux."
  },
  {
    "slug": "athenes",
    "title": "La démocratie athénienne",
    "level": "2de",
    "theme": "Méditerranée antique",
    "question": "Qui peut prendre part aux décisions de la cité ?",
    "steps": 6,
    "keywords": "Athènes · Vᵉ siècle av. J.-C. Habitants Statuts Des statuts inégaux Vivre à Athènes ne suffit pas pour délibérer. Les femmes, les métèques et les personnes esclavisées sont notamment exclus du vote. Boulè Préparer Élaborer un projet Le Conseil des Cinq-Cents prépare les travaux de l’assemblée. Ses membres sont tirés au sort parmi les citoyens remplissant les conditions requises. Ecclésia Décider Débattre et voter Les citoyens réunis peuvent prendre la parole et voter directement. Tous ne participent pas à chaque séance. Magistrats Exécuter Exercer une charge Les magistrats mettent en œuvre les décisions de la cité. Beaucoup sont tirés au sort, tandis que les stratèges sont élus. Héliée Juger Rendre la justice Des citoyens tirés au sort siègent comme jurés. L’exercice de la justice est aussi une forme de participation politique."
  },
  {
    "slug": "atlantique",
    "title": "Des océans mis en relation",
    "level": "2de",
    "theme": "Ouverture atlantique",
    "question": "Comment les voyages européens changent-ils les relations entre continents ?",
    "steps": 6,
    "keywords": "1488 – 1522 1488 Cap Contourner le sud de l’Afrique Le Portugais Bartolomeu Dias dépasse la pointe méridionale de l’Afrique. Cette navigation ouvre aux Européens une route maritime vers l’océan Indien. 1492 Antilles Atteindre les Caraïbes Christophe Colomb, au service des souverains de Castille et d’Aragon, atteint des îles peuplées. La conquête bouleverse les sociétés autochtones. 1498 Calicut Rejoindre l’Inde par mer Vasco de Gama atteint Calicut sur la côte indienne. Les Portugais s’insèrent dans des réseaux commerciaux bien antérieurs à leur arrivée. 1500 Brésil Revendiquer un territoire L’expédition de Cabral atteint le littoral du Brésil. La colonisation portugaise se développe ensuite sur des terres habitées par de nombreux peuples. 1522 Sanlúcar Achever un tour du monde Elcano et les survivants de l’expédition lancée par Magellan reviennent en Espagne. Leur parcours a relié Atlantique, Pacifique et océan Indien."
  },
  {
    "slug": "versailles",
    "title": "Versailles et le pouvoir royal",
    "level": "2de",
    "theme": "État moderne",
    "question": "Comment Louis XIV fait-il d’un château un centre de gouvernement ?",
    "steps": 6,
    "keywords": "1661 – 1715 1661 Règne personnel Gouverner sans principal ministre Après la mort de Mazarin, Louis XIV décide de gouverner sans principal ministre. Il continue à s’appuyer sur des conseils et des ministres. 1668 Chantier Agrandir le château Les travaux de l’enveloppe de Le Vau transforment le château hérité de Louis XIII. Les jardins et les fêtes contribuent au prestige monarchique. 1682 Installation Fixer la cour à Versailles La cour et le gouvernement s’installent à Versailles. La proximité quotidienne du souverain devient une ressource pour les courtisans. 1685 Religion Imposer l’unité religieuse La révocation de l’édit de Nantes limite brutalement la liberté religieuse des protestants. Cet acte révèle une autre dimension du pouvoir royal. 1715 Succession La fin du règne Louis XIV meurt à Versailles. Son arrière-petit-fils Louis XV lui succède alors qu’il est encore enfant. Une régence est organisée."
  },
  {
    "slug": "sciences",
    "title": "Observer et expliquer le ciel",
    "level": "2de",
    "theme": "Sociétés et savoirs",
    "question": "Pourquoi les observations changent-elles la manière de représenter le monde ?",
    "steps": 6,
    "keywords": "1543 – 1687 1543 Copernic Déplacer la Terre Copernic publie un modèle où la Terre tourne autour du Soleil. L’héliocentrisme remet en cause la place centrale attribuée à la Terre. 1609 Kepler Repenser les orbites À partir des observations de Tycho Brahe, Kepler décrit notamment une orbite elliptique de Mars dont le Soleil occupe un foyer. 1610 Galilée Observer les lunes de Jupiter La lunette permet à Galilée de distinguer quatre satellites de Jupiter. Tous les astres ne tournent donc pas directement autour de la Terre. 1633 Procès Défendre une idée contestée Condamné par l’Inquisition, Galilée doit abjurer. Les institutions religieuses interviennent dans les conditions de diffusion des savoirs. 1687 Newton Relier la Terre et le ciel Les Principia de Newton proposent un cadre mathématique commun pour rendre compte des mouvements terrestres et célestes."
  },
  {
    "slug": "napoleon",
    "title": "Du Consulat à l’Empire",
    "level": "1re",
    "theme": "Révolutions et empires",
    "question": "Que conserve et que transforme le régime de Napoléon Bonaparte ?",
    "steps": 6,
    "keywords": "1799 – 1815 1799 Consulat Concentrer l’exécutif Le coup d’État des 18 et 19 brumaire met fin au Directoire. Bonaparte devient Premier consul et domine les institutions. 1800 Préfets Administrer le territoire La création des préfets renforce le contrôle du pouvoir central sur les départements issus de la Révolution. Mars 1804 Code civil Unifier les règles civiles Le Code civil protège la propriété et consacre l’égalité civile masculine. Il place les femmes mariées sous l’autorité du mari. Mai 1804 Empire Rendre le pouvoir héréditaire Le sénatus-consulte du 18 mai confie le gouvernement à un empereur. Le sacre de Napoléon se tient en décembre. 1815 Cent-Jours La fin du pouvoir impérial Après une première abdication en 1814, Napoléon revient brièvement au pouvoir avant sa seconde abdication en juin 1815."
  },
  {
    "slug": "suffrage",
    "title": "Voter de 1848 à 1870",
    "level": "1re",
    "theme": "Vie politique",
    "question": "Le suffrage universel masculin garantit-il à lui seul la démocratie ?",
    "steps": 6,
    "keywords": "1848 – 1870 Mars 1848 Suffrage Élargir le corps électoral La Deuxième République adopte le suffrage universel masculin. Les femmes restent exclues du vote national. Déc. 1848 Président Élire le chef de l’État Louis-Napoléon Bonaparte remporte l’élection présidentielle au suffrage universel masculin direct. 1850 Restriction Réduire le corps électoral La loi du 31 mai impose notamment une condition de résidence de trois ans qui exclut de nombreux électeurs modestes et mobiles. 1851 Coup d’État Dissoudre l’Assemblée Louis-Napoléon Bonaparte renverse l’ordre constitutionnel. Il rétablit le suffrage universel masculin et demande une approbation par plébiscite. 1852 Second Empire Encadrer le scrutin L’Empire est proclamé en décembre. Les candidatures officielles et le contrôle de la presse limitent la compétition électorale, surtout au début du régime."
  },
  {
    "slug": "dreyfus",
    "title": "L’affaire Dreyfus",
    "level": "1re",
    "theme": "Troisième République",
    "question": "Pourquoi une erreur judiciaire devient-elle une crise politique ?",
    "steps": 6,
    "keywords": "1894 – 1906 1894 Condamnation Accuser à tort Alfred Dreyfus, officier juif, est condamné à tort pour trahison. L’antisémitisme pèse sur l’affaire. 1896 Picquart Faire émerger le doute Georges Picquart découvre des éléments mettant en cause un autre officier, Esterhazy. La hiérarchie refuse de revoir le jugement. 1898 Zola Interpeller l’opinion Émile Zola publie J’accuse…! dans L’Aurore. La presse donne à la controverse une dimension nationale. 1899 Grâce Libérer sans innocenter Dreyfus est de nouveau condamné à Rennes, puis gracié par le président de la République. La grâce ne supprime pas sa condamnation. 1906 Réhabilitation Annuler le jugement La Cour de cassation annule la condamnation sans renvoi. Dreyfus est réhabilité puis réintégré dans l’armée."
  },
  {
    "slug": "paix",
    "title": "Sortir de la Grande Guerre",
    "level": "1re",
    "theme": "Première Guerre mondiale",
    "question": "Pourquoi la paix se construit-elle sur plusieurs années ?",
    "steps": 6,
    "keywords": "1918 – 1923 1918 Armistice Suspendre les combats L’armistice du 11 novembre met fin aux combats entre les Alliés et l’Allemagne sur le front occidental. Les conditions de paix restent à négocier. Juin 1919 Versailles Traiter avec l’Allemagne Le traité de Versailles impose à l’Allemagne des pertes territoriales et des réparations. Il inclut le pacte de la Société des Nations. Sept. 1919 Saint-Germain Redéfinir l’Autriche Le traité de Saint-Germain-en-Laye concerne l’Autriche et entérine la disparition de l’ancien ensemble austro-hongrois. 1920 Trianon Redéfinir la Hongrie Le traité de Trianon fixe les nouvelles frontières de la Hongrie. Des populations de langue hongroise vivent désormais hors de cet État. 1923 Lausanne Renégocier la paix Le traité de Lausanne remplace les dispositions de Sèvres de 1920 pour la Turquie. L’ordre territorial reste contesté après 1918."
  },
  {
    "slug": "crise",
    "title": "De Wall Street à la Grande Dépression",
    "level": "Tle",
    "theme": "Crise des années 1930",
    "question": "Comment une crise financière peut-elle toucher l’emploi ?",
    "steps": 6,
    "keywords": "États-Unis · 1929 – 1933 Bourse Krach La chute des cours À l’automne 1929, les cours s’effondrent à New York. Une partie des ménages et des investisseurs subit des pertes importantes. Banques Fragilité Une crise de confiance Des établissements bancaires sont fragilisés. Des retraits massifs de dépôts aggravent les difficultés de certaines banques. Crédit Contraction Financer devient difficile Lorsque les banques limitent les prêts, des entreprises reportent leurs investissements et des ménages réduisent certains achats. Entreprises Production Réduire l’activité Face à des commandes moins nombreuses, des entreprises diminuent leur production. Certaines ferment. Ménages Chômage Une boucle de contraction Les pertes d’emploi réduisent les revenus et la consommation. La faiblesse de la demande entretient les difficultés des entreprises."
  },
  {
    "slug": "berlin",
    "title": "Berlin, ville divisée",
    "level": "Tle",
    "theme": "Guerre froide",
    "question": "Comment une ville devient-elle un symbole de la guerre froide ?",
    "steps": 6,
    "keywords": "1945 – 1990 1945 Occupation Quatre secteurs Après la défaite du régime nazi, Berlin est administrée par quatre puissances alliées. La ville se situe dans la zone soviétique d’occupation de l’Allemagne. 1948 – 1949 Blocus Une crise entre Alliés Le blocus soviétique de Berlin-Ouest et le pont aérien organisé par les Occidentaux illustrent la dégradation des relations entre les anciens alliés. 1961 Mur Séparer les habitants En août, les autorités de la RDA ferment la frontière entre les deux parties de la ville. La séparation bouleverse les familles et les déplacements quotidiens. 1989 Ouverture Retrouver la liberté de circuler Le 9 novembre, dans un contexte de contestation du régime est-allemand, les passages s’ouvrent. La population franchit le Mur. 1990 Unification Réunifier l’Allemagne Le 3 octobre, l’Allemagne est réunifiée. La transformation politique se poursuit après l’ouverture de la frontière."
  },
  {
    "slug": "alternance",
    "title": "Alternance et cohabitation",
    "level": "Tle",
    "theme": "Cinquième République",
    "question": "Que se passe-t-il quand le président et la majorité parlementaire sont opposés ?",
    "steps": 6,
    "keywords": "1981 – 1997 1981 Alternance La gauche accède au pouvoir François Mitterrand devient président de la République. Les élections législatives donnent une majorité à la gauche. 1986 Chirac Une première cohabitation La droite remporte les législatives. François Mitterrand nomme Jacques Chirac Premier ministre. Le président et le gouvernement appartiennent à des camps opposés. 1988 Rocard La fin de la première cohabitation François Mitterrand est réélu. Michel Rocard devient Premier ministre. Après les législatives, les socialistes disposent d’une majorité relative. 1993 Balladur Une deuxième cohabitation La droite remporte les législatives. Édouard Balladur dirige le gouvernement sous la présidence de François Mitterrand. 1997 Jospin Les rôles s’inversent Après la dissolution, la gauche gagne les élections. Lionel Jospin devient Premier ministre sous la présidence de Jacques Chirac."
  },
  {
    "slug": "euro",
    "title": "La naissance de l’euro",
    "level": "Tle",
    "theme": "Construction européenne",
    "question": "Comment une monnaie peut-elle exister avant ses pièces et billets ?",
    "steps": 6,
    "keywords": "1992 – 2002 1992 Maastricht Un projet d’union monétaire Les États signent le traité de Maastricht. Il organise le passage progressif à une monnaie unique sous certaines conditions. 1995 Madrid Donner un nom à la monnaie Le Conseil européen réuni à Madrid retient le nom euro pour la future monnaie. 1998 BCE Créer une banque centrale La Banque centrale européenne est créée à Francfort. Elle prépare la politique monétaire commune. 1999 Écritures Un passage comptable Onze États adoptent l’euro. Les taux de conversion sont fixés et l’euro sert notamment aux virements et à la comptabilité. 2002 Espèces Payer en pièces et billets Les espèces en euros sont introduites dans douze pays. La Grèce a rejoint la zone euro en 2001."
  }
];