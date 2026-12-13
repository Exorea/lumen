const notions = [
  {
    "slug": "neuf-doigts",
    "title": "La table de 9 sur les doigts",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment trouver 9 fois 7 rien qu’avec tes dix doigts ?",
    "steps": 7
  },
  {
    "slug": "tables-6-10",
    "title": "Tables de 6 à 10 sur les doigts",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment retrouver le produit de 7 par 8 avec tes doigts ?",
    "steps": 6
  },
  {
    "slug": "produits-consecutifs",
    "title": "Douze et cinquante-six",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Quand quatre chiffres consécutifs donnent-ils une multiplication exacte ?",
    "steps": 7
  },
  {
    "slug": "table-pliee",
    "title": "La table qui se plie",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Que se passe-t-il quand tu plies la table de multiplication en deux ?",
    "steps": 7
  },
  {
    "slug": "fois-11",
    "title": "Multiplier par 11",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment calculer 11 fois 43 de tête sans poser la multiplication ?",
    "steps": 7
  },
  {
    "slug": "fois-5-9-25",
    "title": "Cinq, neuf, vingt-cinq",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Quel résultat obtiens-tu en multipliant 36 par 25 sans calculatrice ?",
    "steps": 7
  },
  {
    "slug": "carres-en-5",
    "title": "Les carrés finissant par 5",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment calculer mentalement le carré d’un nombre terminé par 5 ?",
    "steps": 7
  },
  {
    "slug": "multiplication-japonaise",
    "title": "La multiplication japonaise",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment représenter 12 fois 13 avec des traits qui se croisent ?",
    "steps": 7
  },
  {
    "slug": "divisible-3-9",
    "title": "Divisible par 3 ou par 9",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Est-ce que 5 832 est divisible par 9 et pourquoi ?",
    "steps": 7
  },
  {
    "slug": "divisible-11",
    "title": "Divisible par 11",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Le nombre 2 728 passe-t-il le test de divisibilité par 11 ?",
    "steps": 7
  },
  {
    "slug": "preuve-9",
    "title": "La preuve par 9",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Que révèle la preuve par 9 quand tu calcules 123 fois 456 ?",
    "steps": 7
  },
  {
    "slug": "priorites",
    "title": "L'ordre des opérations",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Quel résultat trouves-tu pour 2 plus 3 fois 4 sans parenthèses ?",
    "steps": 7
  },
  {
    "slug": "plus-20-moins-20",
    "title": "Plus 20 % puis moins 20 %",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Pourquoi augmenter un prix de 20 % puis le réduire de 20 % change-t-il le prix initial ?",
    "steps": 7
  },
  {
    "slug": "escalier-unites",
    "title": "L'escalier des unités",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Où places-tu la virgule quand tu passes de litres en millilitres ?",
    "steps": 7
  },
  {
    "slug": "binaire-main",
    "title": "Compter jusqu'à 31 sur une main",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Jusqu’à quel nombre peux-tu compter en levant des doigts en binaire ?",
    "steps": 7
  },
  {
    "slug": "celsius-fahrenheit",
    "title": "Celsius en Fahrenheit de tête",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Comment convertir 30 degrés Celsius en Fahrenheit sans application ?",
    "steps": 7
  },
  {
    "slug": "moins-fois-moins",
    "title": "Moins fois moins",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Pourquoi moins 3 fois moins 4 fait-il plus 12 ?",
    "steps": 8
  },
  {
    "slug": "carre-somme",
    "title": "Le carré d'une somme",
    "level": "Atelier",
    "theme": "Calcul mental",
    "question": "Pourquoi le carré de 5 + 3 vaut-il plus que 25 + 9 ?",
    "steps": 6
  },
  {
    "slug": "soh-cah-toa",
    "title": "SOH CAH TOA",
    "level": "Atelier",
    "theme": "Géométrie et nombres",
    "question": "Quel rapport trigonométrique relie l’opposé à l’hypoténuse dans un triangle rectangle ?",
    "steps": 7
  },
  {
    "slug": "sinus-main",
    "title": "Les sinus sur la main",
    "level": "Atelier",
    "theme": "Géométrie et nombres",
    "question": "Quelle valeur du sinus lis-tu sur ton auriculaire replié ?",
    "steps": 8
  },
  {
    "slug": "pi-en-vers",
    "title": "Pi en vers",
    "level": "Atelier",
    "theme": "Géométrie et nombres",
    "question": "Peux-tu réciter les décimales de pi en suivant les mots du poème ?",
    "steps": 7
  },
  {
    "slug": "bissextiles",
    "title": "Les années bissextiles",
    "level": "Atelier",
    "theme": "Géométrie et nombres",
    "question": "Pourquoi 2024 est-elle une année bissextile et pas 2023 ?",
    "steps": 7
  },
  {
    "slug": "doomsday",
    "title": "Le jour de n'importe quelle date",
    "level": "Atelier",
    "theme": "Géométrie et nombres",
    "question": "Quel jour de la semaine était le 14 juillet 1789 ?",
    "steps": 6
  },
  {
    "slug": "ornicar",
    "title": "Mais où est donc Ornicar ?",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Quelles conjonctions la phrase « Mais où est donc Ornicar ? » aide-t-elle à retenir ?",
    "steps": 6
  },
  {
    "slug": "test-remplacement",
    "title": "Le test de remplacement",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Comment choisir entre « et » et « est » grâce au mot « était » ?",
    "steps": 8
  },
  {
    "slug": "er-ou-e",
    "title": "Er ou é",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Comment le verbe « prendre » aide-t-il à choisir entre « chanter » et « chanté » ?",
    "steps": 7
  },
  {
    "slug": "pluriels-irreguliers",
    "title": "Bijoux, choux, carnavals",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Comment écrit-on le pluriel de « cheval » et de « chou » ?",
    "steps": 7
  },
  {
    "slug": "accent-circonflexe",
    "title": "L'accent circonflexe",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Pourquoi trouve-t-on un accent dans « forêt » et un s dans « forestier » ?",
    "steps": 7
  },
  {
    "slug": "cedille",
    "title": "C et G durs ou doux",
    "level": "Atelier",
    "theme": "Orthographe",
    "question": "Comment garder le son « s » de la lettre c devant un a ?",
    "steps": 7
  },
  {
    "slug": "planetes",
    "title": "L'ordre des planètes",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "Peux-tu classer les huit planètes depuis le Soleil ?",
    "steps": 6
  },
  {
    "slug": "lune-menteuse",
    "title": "La Lune menteuse",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "En France métropolitaine, comment distinguer une lune croissante d’une lune décroissante ?",
    "steps": 6
  },
  {
    "slug": "etoile-polaire",
    "title": "Trouver l'étoile polaire",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "Comment trouver l’étoile polaire à partir de la Grande Ourse ?",
    "steps": 6
  },
  {
    "slug": "arc-en-ciel",
    "title": "Les couleurs de l'arc-en-ciel",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "Dans quel ordre apparaissent les sept couleurs de l’arc-en-ciel ?",
    "steps": 6
  },
  {
    "slug": "regle-main-droite",
    "title": "La règle de la main droite",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "Que représente ton pouce quand tu appliques la règle de la main droite ?",
    "steps": 7
  },
  {
    "slug": "sens-des-aiguilles",
    "title": "Le sens des aiguilles",
    "level": "Atelier",
    "theme": "Ciel et sciences",
    "question": "Quel lien existe entre un cadran solaire et les aiguilles d’une montre ?",
    "steps": 7
  },
  {
    "slug": "mois-poings",
    "title": "Les mois sur les poings",
    "level": "Atelier",
    "theme": "Temps et orientation",
    "question": "Combien de jours compte le mois que tu désignes sur tes poings ?",
    "steps": 6
  },
  {
    "slug": "midi-face-au-soleil",
    "title": "Midi, face au Soleil",
    "level": "Atelier",
    "theme": "Temps et orientation",
    "question": "En France métropolitaine, de quel côté se situe le Soleil à midi solaire ?",
    "steps": 7
  },
  {
    "slug": "babord-tribord",
    "title": "Bâbord et tribord",
    "level": "Atelier",
    "theme": "Temps et orientation",
    "question": "De quel côté est bâbord quand tu regardes vers l’avant du bateau ?",
    "steps": 5
  },
  {
    "slug": "clavier-do-fa",
    "title": "Do et fa sur le clavier",
    "level": "Atelier",
    "theme": "Musique et quotidien",
    "question": "Où se trouvent les notes do et fa sur un clavier de piano ?",
    "steps": 6
  },
  {
    "slug": "cle-de-sol",
    "title": "La clé de sol et les dièses",
    "level": "Atelier",
    "theme": "Musique et quotidien",
    "question": "Dans quel ordre les dièses apparaissent-ils sur la portée ?",
    "steps": 6
  },
  {
    "slug": "visser",
    "title": "Visser à droite",
    "level": "Atelier",
    "theme": "Musique et quotidien",
    "question": "Dans quel sens serre-t-on un écrou à pas standard ?",
    "steps": 6
  },
  {
    "slug": "noeud-de-chaise",
    "title": "Le nœud de chaise",
    "level": "Atelier",
    "theme": "Musique et quotidien",
    "question": "Comment l’histoire du lapin aide-t-elle à retenir le nœud de chaise ?",
    "steps": 6
  }
];