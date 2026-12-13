const notions = [
  {
    "slug": "eclairage",
    "title": "L’éclairage automatique",
    "level": "5e",
    "theme": "Information",
    "question": "Quand le lampadaire doit-il s’allumer ?",
    "steps": 6
  },
  {
    "slug": "autonomie",
    "title": "L’autonomie d’une batterie",
    "level": "5e",
    "theme": "Énergie",
    "question": "Combien de temps peut-on alimenter une lampe de vélo ?",
    "steps": 6
  },
  {
    "slug": "velo",
    "title": "Chaîne de vélo et dérailleur",
    "level": "5e",
    "theme": "Transmission",
    "question": "Pourquoi changer de vitesse avant une côte ?",
    "steps": 6
  },
  {
    "slug": "engrenages",
    "title": "Les engrenages",
    "level": "5e",
    "theme": "Transmission",
    "question": "Pourquoi le petit pignon tourne-t-il plus vite ?",
    "steps": 7
  },
  {
    "slug": "levier",
    "title": "Le levier",
    "level": "5e",
    "theme": "Efforts",
    "question": "Comment soulever une charge avec moins d’effort ?",
    "steps": 8
  },
  {
    "slug": "poulie-fixe",
    "title": "La poulie fixe",
    "level": "5e",
    "theme": "Efforts",
    "question": "Que change une poulie fixée au plafond ?",
    "steps": 6
  },
  {
    "slug": "plan-incline",
    "title": "Le plan incliné",
    "level": "5e",
    "theme": "Efforts",
    "question": "Pourquoi une rampe plus longue facilite-t-elle la montée ?",
    "steps": 7
  },
  {
    "slug": "fermeture-eclair",
    "title": "La fermeture éclair",
    "level": "5e",
    "theme": "Guidage",
    "question": "Comment un curseur assemble-t-il deux rangées de dents ?",
    "steps": 7
  },
  {
    "slug": "roulement",
    "title": "Du traîneau au roulement à billes",
    "level": "5e",
    "theme": "Guidage",
    "question": "Pourquoi placer des billes entre deux bagues ?",
    "steps": 6
  },
  {
    "slug": "cliquet",
    "title": "Cliquet et roue libre",
    "level": "5e",
    "theme": "Transmission",
    "question": "Pourquoi les pédales peuvent-elles rester immobiles en descente ?",
    "steps": 7
  },
  {
    "slug": "moulin",
    "title": "Moulin à eau et à vent",
    "level": "5e",
    "theme": "Énergie",
    "question": "Comment une rivière peut-elle moudre du grain ?",
    "steps": 7
  },
  {
    "slug": "ecluse",
    "title": "L’écluse",
    "level": "5e",
    "theme": "Automatismes",
    "question": "Comment un bateau change-t-il d’altitude sans ascenseur ?",
    "steps": 7
  },
  {
    "slug": "arche",
    "title": "L’arche et la voûte",
    "level": "5e",
    "theme": "Structures",
    "question": "Comment une arche tient-elle après le retrait du support ?",
    "steps": 7
  },
  {
    "slug": "treillis",
    "title": "Triangulation et treillis",
    "level": "5e",
    "theme": "Structures",
    "question": "Pourquoi voit-on autant de triangles dans les ponts ?",
    "steps": 6
  },
  {
    "slug": "jacquard",
    "title": "Le métier Jacquard",
    "level": "5e",
    "theme": "Programmation",
    "question": "Comment enregistrer un motif dans du carton ?",
    "steps": 7
  },
  {
    "slug": "thermostat",
    "title": "Le thermostat",
    "level": "4e",
    "theme": "Automatismes",
    "question": "Comment une pièce commande-t-elle son propre chauffage ?",
    "steps": 6
  },
  {
    "slug": "robot",
    "title": "Programmer un robot",
    "level": "4e",
    "theme": "Programmation",
    "question": "Comment atteindre une cible en répétant deux instructions ?",
    "steps": 6
  },
  {
    "slug": "bielle-manivelle",
    "title": "Bielle et manivelle",
    "level": "4e",
    "theme": "Transformation",
    "question": "Comment transformer une rotation en va-et-vient ?",
    "steps": 7
  },
  {
    "slug": "courroie",
    "title": "La courroie",
    "level": "4e",
    "theme": "Transmission",
    "question": "Pourquoi les deux poulies ne font-elles pas le même nombre de tours ?",
    "steps": 7
  },
  {
    "slug": "came",
    "title": "Came et poussoir",
    "level": "4e",
    "theme": "Transformation",
    "question": "Comment programmer un mouvement par la forme d’une pièce ?",
    "steps": 7
  },
  {
    "slug": "vis",
    "title": "La vis, plan incliné enroulé",
    "level": "4e",
    "theme": "Transformation",
    "question": "Pourquoi une vis avance-t-elle quand on la tourne ?",
    "steps": 7
  },
  {
    "slug": "coin",
    "title": "Le coin",
    "level": "4e",
    "theme": "Transformation",
    "question": "Comment une poussée verticale écarte-t-elle deux pièces ?",
    "steps": 7
  },
  {
    "slug": "palan",
    "title": "Le palan",
    "level": "4e",
    "theme": "Efforts",
    "question": "Comment une seule corde peut-elle porter une charge en plusieurs points ?",
    "steps": 7
  },
  {
    "slug": "treuil",
    "title": "Le treuil",
    "level": "4e",
    "theme": "Efforts",
    "question": "Pourquoi une grande manivelle facilite-t-elle le levage ?",
    "steps": 7
  },
  {
    "slug": "pompe",
    "title": "Pompe à piston et clapets",
    "level": "4e",
    "theme": "Fluides",
    "question": "Pourquoi l’eau ne repart-elle pas à chaque mouvement du piston ?",
    "steps": 7
  },
  {
    "slug": "vis-archimede",
    "title": "La vis d'Archimède",
    "level": "4e",
    "theme": "Fluides",
    "question": "Comment une hélice peut-elle remonter de l’eau ?",
    "steps": 6
  },
  {
    "slug": "siphon",
    "title": "Le siphon",
    "level": "4e",
    "theme": "Fluides",
    "question": "Pourquoi un liquide peut-il franchir le bord d’un récipient ?",
    "steps": 7
  },
  {
    "slug": "moteur-electrique",
    "title": "Moteur électrique et alternateur",
    "level": "4e",
    "theme": "Énergie",
    "question": "Comment le courant entraîne-t-il un axe en rotation ?",
    "steps": 6
  },
  {
    "slug": "pont-suspendu",
    "title": "Le pont suspendu",
    "level": "4e",
    "theme": "Structures",
    "question": "Comment le poids d’un véhicule rejoint-il le sol ?",
    "steps": 7
  },
  {
    "slug": "poutre",
    "title": "La poutre en flexion",
    "level": "4e",
    "theme": "Structures",
    "question": "Pourquoi une règle se plie-t-elle moins facilement sur la tranche ?",
    "steps": 7
  },
  {
    "slug": "reseau",
    "title": "Un réseau local",
    "level": "3e",
    "theme": "Réseaux",
    "question": "Comment le commutateur choisit-il le câble de sortie ?",
    "steps": 6
  },
  {
    "slug": "reemploi",
    "title": "Réutiliser ou remplacer ?",
    "level": "3e",
    "theme": "Écoconception",
    "question": "Après combien d’usages la gourde devient-elle avantageuse ?",
    "steps": 6
  },
  {
    "slug": "boite-vitesses",
    "title": "Boîte de vitesses et embrayage",
    "level": "3e",
    "theme": "Transmission",
    "question": "Pourquoi démarrer avec un rapport court ?",
    "steps": 7
  },
  {
    "slug": "differentiel",
    "title": "Le différentiel",
    "level": "3e",
    "theme": "Transmission",
    "question": "Pourquoi les roues d’une voiture tournent-elles à des vitesses différentes en virage ?",
    "steps": 6
  },
  {
    "slug": "presse-hydraulique",
    "title": "La presse hydraulique",
    "level": "3e",
    "theme": "Fluides",
    "question": "Comment un petit piston produit-il une grande force à distance ?",
    "steps": 7
  },
  {
    "slug": "eolienne",
    "title": "L’éolienne",
    "level": "3e",
    "theme": "Énergie",
    "question": "Pourquoi la vitesse du vent compte-t-elle autant ?",
    "steps": 8
  },
  {
    "slug": "turbine",
    "title": "La turbine",
    "level": "3e",
    "theme": "Énergie",
    "question": "Comment un jet d’eau entraîne-t-il une turbine ?",
    "steps": 6
  },
  {
    "slug": "machine-vapeur",
    "title": "La machine à vapeur",
    "level": "3e",
    "theme": "Énergie",
    "question": "Comment la vapeur a-t-elle permis de motoriser les ateliers ?",
    "steps": 7
  },
  {
    "slug": "moteur-4-temps",
    "title": "Le moteur à quatre temps",
    "level": "3e",
    "theme": "Énergie",
    "question": "Pourquoi le piston effectue-t-il quatre courses par cycle ?",
    "steps": 7
  },
  {
    "slug": "frigo",
    "title": "Réfrigérateur et pompe à chaleur",
    "level": "3e",
    "theme": "Énergie",
    "question": "Pourquoi un réfrigérateur chauffe-t-il la cuisine ?",
    "steps": 7
  },
  {
    "slug": "regulateur-watt",
    "title": "Le régulateur à boules de Watt",
    "level": "3e",
    "theme": "Automatismes",
    "question": "Comment stabiliser une vitesse sans électronique ?",
    "steps": 7
  },
  {
    "slug": "horloge",
    "title": "Horloge à échappement",
    "level": "3e",
    "theme": "Automatismes",
    "question": "Comment une horloge transforme-t-elle une chute en battements réguliers ?",
    "steps": 6
  },
  {
    "slug": "aile",
    "title": "L’aile d’avion et la portance",
    "level": "Atelier",
    "theme": "Vol et propulsion",
    "question": "Quelles forces font tenir un avion dans les airs ?",
    "steps": 7
  },
  {
    "slug": "fusee",
    "title": "La fusée à étages",
    "level": "Atelier",
    "theme": "Vol et propulsion",
    "question": "Que se passe-t-il quand la fusée éjecte ses gaz au décollage ?",
    "steps": 6
  },
  {
    "slug": "helicoptere",
    "title": "Hélice et rotor d’hélicoptère",
    "level": "Atelier",
    "theme": "Vol et propulsion",
    "question": "Comment une pale produit-elle la force qui fait voler l'hélicoptère ?",
    "steps": 7
  },
  {
    "slug": "serrure",
    "title": "La serrure à goupilles",
    "level": "Atelier",
    "theme": "Mécanismes",
    "question": "Pourquoi une mauvaise clé empêche-t-elle le barillet de tourner ?",
    "steps": 6
  },
  {
    "slug": "sous-marin",
    "title": "Les ballasts du sous-marin",
    "level": "Atelier",
    "theme": "Mécanismes",
    "question": "Comment les ballasts permettent-ils au sous-marin de plonger puis remonter ?",
    "steps": 6
  },
  {
    "slug": "turboreacteur",
    "title": "Le turboréacteur",
    "level": "Atelier",
    "theme": "Vol et propulsion",
    "question": "Comment le turboréacteur transforme-t-il l'air en poussée pour l'avion ?",
    "steps": 7
  },
  {
    "slug": "wankel",
    "title": "Le moteur rotatif Wankel",
    "level": "Atelier",
    "theme": "Mécanismes",
    "question": "Comment un triangle tournant remplace-t-il les pistons d'un moteur classique ?",
    "steps": 7
  }
];