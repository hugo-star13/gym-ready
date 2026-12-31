/* Exercices : n nom, v nom court de la variante, c type de charge, m muscles, alt variantes possibles, t technique.
   Ne jamais renommer un identifiant : l'historique y est rattaché.
   c = barre | haltere | lest (poids du corps) | machine | disques | aide (traction assistée) */
const EX = {
  bulgares: {
    'n': 'Fentes bulgares',
    'c': 'haltere',
    'm': 'Quadriceps, fessiers',
    'alt': ['fentes'],
    't': [
      'Dessus du pied arrière sur le banc, haltères bras tendus.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ]
  },
  couche: {
    'n': 'Développé couché barre',
    'v': 'Barre',
    'c': 'barre',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['couche_h', 'couche_mp', 'couche_md', 'pompe'],
    't': [
      'Yeux sous la barre, mains un peu plus larges que les épaules. Prends un pareur ou des sécurités si c’est lourd.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ]
  },
  couche_h: {
    'n': 'Développé couché haltères',
    'v': 'Haltères',
    'c': 'haltere',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['couche', 'couche_mp', 'couche_md'],
    't': [
      'Pose les haltères sur tes cuisses, puis allonge-toi en les amenant au-dessus des épaules.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ]
  },
  couche_md: {
    'n': 'Développé couché machine à disques',
    'v': 'Machine à disques',
    'c': 'disques',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['couche', 'couche_h', 'couche_mp'],
    't': [
      'Charge le même poids des deux côtés, puis ajuste l’assise pour pousser à mi-poitrine.',
      'Pousse jusqu’à tendre presque les bras, puis reviens en 2 secondes jusqu’à la poitrine, sans rebondir.',
      'Garde le dos contre le dossier et les poignets droits, dans l’axe des avant-bras.'
    ]
  },
  couche_mp: {
    'n': 'Développé couché machine à poids',
    'v': 'Machine à poids',
    'c': 'machine',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['couche', 'couche_h', 'couche_md'],
    't': [
      'Ajuste la hauteur d’assise pour que les poignées arrivent au milieu de la poitrine.',
      'Pousse jusqu’à tendre presque les bras, puis reviens en 2 secondes jusqu’à la poitrine, sans rebondir.',
      'Garde le dos contre le dossier et les poignets droits, dans l’axe des avant-bras.'
    ]
  },
  curl: {
    'n': 'Curl incliné haltères',
    'c': 'haltere',
    'm': 'Biceps',
    'alt': [],
    't': [
      'Dossier entre 45 et 60°, épaules contre le dossier, bras qui pendent.',
      'Pars bras presque tendus, monte sans avancer les coudes.',
      'Descends lentement : le biceps est très étiré en bas.'
    ]
  },
  deadlift: {
    'n': 'Deadlift',
    'c': 'barre',
    'm': 'Ischios, fessiers, dos',
    'alt': [],
    't': [
      'Barre au-dessus du milieu des pieds, mains juste à l’extérieur des jambes.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ]
  },
  fentes: {
    'n': 'Fentes',
    'c': 'haltere',
    'm': 'Quadriceps, fessiers',
    'alt': ['bulgares'],
    't': [
      'Haltères le long du corps, fais un grand pas en avant.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ]
  },
  frontales: {
    'n': 'Élévations frontales',
    'c': 'haltere',
    'm': 'Haut des pectoraux, avant d’épaule',
    'alt': [],
    't': [
      'Haltères devant les cuisses, monte les deux bras ensemble ou l’un après l’autre.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ]
  },
  goblet: {
    'n': 'Goblet squat',
    'v': 'Haltère contre la poitrine',
    'c': 'haltere',
    'm': 'Quadriceps, fessiers',
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'pendulum', 'squat_sm'],
    't': [
      'Tiens l’haltère debout contre toi, mains sous le plateau du haut.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ]
  },
  hack: {
    'n': 'Hack squat',
    'v': 'Hack squat, à disques',
    'c': 'disques',
    'm': 'Quadriceps, fessiers',
    'alt': ['squat', 'presse', 'presse_m', 'pendulum', 'squat_sm', 'goblet'],
    't': [
      'Pieds à largeur d’épaules au milieu de la plateforme, épaules sous les appuis.',
      'Descends lentement jusqu’à au moins l’angle droit aux genoux, puis pousse avec tout le pied.',
      'Garde le bassin contre le dossier et ne claque pas les genoux en haut.'
    ]
  },
  hip_thrust: {
    'n': 'Hip thrust barre',
    'c': 'barre',
    'm': 'Fessiers, ischios',
    'alt': [],
    't': [
      'Bord du banc sous les omoplates, mousse sur la barre, tibias verticaux en haut.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ]
  },
  incline: {
    'n': 'Développé incliné barre',
    'v': 'Barre',
    'c': 'barre',
    'm': 'Pectoraux, épaules, triceps',
    'alt': [
      'incline_h',
      'incline_sm',
      'incline_mp',
      'incline_md',
      'incline_po'
    ],
    't': [
      'Incline le dossier entre 30 et 45°. Mains un peu plus larges que les épaules.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  incline_h: {
    'n': 'Développé incliné haltères',
    'v': 'Haltères',
    'c': 'haltere',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['incline', 'incline_sm', 'incline_mp', 'incline_md', 'incline_po'],
    't': [
      'Règle le dossier, assieds-toi, puis monte les haltères un par un à l’aide des cuisses.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  incline_md: {
    'n': 'Développé incliné machine à disques',
    'v': 'Machine à disques',
    'c': 'disques',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['incline', 'incline_h', 'incline_sm', 'incline_mp', 'incline_po'],
    't': [
      'Équilibre les disques des deux côtés et pars poignées au niveau du haut de la poitrine.',
      'Pousse vers l’avant et le haut jusqu’à tendre presque les bras, puis reviens en 2 secondes vers le haut de la poitrine.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  incline_mp: {
    'n': 'Développé incliné machine à poids',
    'v': 'Machine à poids',
    'c': 'machine',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['incline', 'incline_h', 'incline_sm', 'incline_md', 'incline_po'],
    't': [
      'Ajuste l’assise jusqu’à avoir les poignées au niveau du haut de la poitrine.',
      'Pousse vers l’avant et le haut jusqu’à tendre presque les bras, puis reviens en 2 secondes vers le haut de la poitrine.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  incline_po: {
    'n': 'Développé incliné poulies',
    'v': 'Poulies vis-à-vis',
    'c': 'machine',
    'u': 'par poulie',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['incline', 'incline_h', 'incline_sm', 'incline_mp', 'incline_md'],
    't': [
      'Place le banc entre deux poulies basses, puis rapproche les mains en montant.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  incline_sm: {
    'n': 'Développé incliné Smith machine',
    'v': 'Smith machine',
    'c': 'disques',
    'm': 'Pectoraux, épaules, triceps',
    'alt': ['incline', 'incline_h', 'incline_mp', 'incline_md', 'incline_po'],
    't': [
      'Fais un essai à vide : la barre doit arriver sous les clavicules. Cale les arrêts avant de charger.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ]
  },
  laterales: {
    'n': 'Élévations latérales',
    'c': 'haltere',
    'm': 'Épaules (côté)',
    'alt': [],
    't': [
      'Haltères le long des cuisses, coudes à peine pliés, buste très légèrement penché.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ]
  },
  legcurl: {
    'n': 'Leg curl couché',
    'v': 'Machine, couché',
    'c': 'machine',
    'm': 'Ischios',
    'alt': ['legcurl_as'],
    't': [
      'Genoux juste après le bord du banc, rouleau au-dessus des talons.',
      'Ramène les talons vers les fesses, puis reviens en 2 à 3 secondes.',
      'Garde le bassin sur le banc : s’il se soulève, allège.'
    ]
  },
  legcurl_as: {
    'n': 'Leg curl assis',
    'v': 'Machine, assis',
    'c': 'machine',
    'm': 'Ischios',
    'alt': ['legcurl'],
    't': [
      'Règle le dossier pour placer les genoux juste au bord du siège, cuisses bloquées.',
      'Plie les genoux à fond, tiens une seconde, laisse remonter lentement.',
      'Garde les fesses au fond du siège.'
    ]
  },
  legext: {
    'n': 'Leg extension',
    'c': 'machine',
    'm': 'Quadriceps',
    'alt': [],
    't': [
      'Genoux alignés avec le pivot de la machine, boudin juste au-dessus des chevilles.',
      'Tends les jambes, tiens une seconde, redescends en 2 à 3 secondes.',
      'Garde les fesses sur le siège et ne lance pas la charge.'
    ]
  },
  mollets: {
    'n': 'Extensions mollets barre',
    'v': 'Barre, debout',
    'c': 'barre',
    'm': 'Mollets',
    'alt': ['mollets_de', 'mollets_as'],
    't': [
      'Barre sur les trapèzes, avant des pieds sur une cale stable, dans un rack.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ]
  },
  mollets_as: {
    'n': 'Mollets machine genoux fléchis',
    'v': 'Machine, genoux fléchis',
    'c': 'disques',
    'm': 'Mollets, surtout le soléaire',
    'alt': ['mollets', 'mollets_de'],
    't': [
      'Coussin sur le bas des cuisses, retire la sécurité une fois calé.',
      'Descends les talons, puis monte au maximum et tiens une seconde.',
      'Pousse avec le gros orteil aussi, sans rouler sur l’extérieur du pied.'
    ]
  },
  mollets_de: {
    'n': 'Mollets machine genoux tendus',
    'v': 'Machine, genoux tendus',
    'c': 'machine',
    'm': 'Mollets',
    'alt': ['mollets', 'mollets_as'],
    't': [
      'Épaules sous les coussins, avant des pieds sur le bord.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ]
  },
  neut_ass: {
    'n': 'Tractions assistées prise neutre',
    'v': 'Machine assistée',
    'c': 'aide',
    'm': 'Biceps, avant-bras',
    'alt': ['neutres', 'neut_lat'],
    't': [
      'Paumes face à face, genoux sur le coussin, aide réduite au fil des semaines.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ]
  },
  neut_lat: {
    'n': 'Lat pull-down prise neutre',
    'v': 'Lat pull-down',
    'c': 'machine',
    'm': 'Biceps, avant-bras',
    'alt': ['neutres', 'neut_ass'],
    't': [
      'Poignée neutre, garde les coudes devant toi et tire surtout en les pliant.',
      'Amène la poignée vers le haut de la poitrine en descendant les coudes, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ]
  },
  neutres: {
    'n': 'Tractions prise neutre, accent bras',
    'v': 'Tractions libres',
    'c': 'lest',
    'm': 'Biceps, avant-bras',
    'alt': ['neut_ass', 'neut_lat'],
    't': [
      'Poignées parallèles, laisse travailler la flexion des coudes.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ]
  },
  ohp: {
    'n': 'Overhead press barre debout',
    'v': 'Barre debout',
    'p': 'ohp_ba',
    'c': 'barre',
    'm': 'Épaules, triceps',
    'alt': [
      'ohp_ba',
      'ohp_h',
      'ohp_hd',
      'ohp_ar',
      'ohp_sm',
      'ohp_mp',
      'ohp_md'
    ],
    't': [
      'Pieds à largeur de hanches, barre sur le haut de la poitrine, avant-bras verticaux.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_ar: {
    'n': 'Arnold press',
    'v': 'Arnold press',
    'c': 'haltere',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    't': [
      'Commence paumes face à toi et tourne-les progressivement vers l’avant en poussant.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_ba: {
    'n': 'Overhead press barre assis',
    'v': 'Barre assis',
    'p': 'ohp',
    'c': 'barre',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    't': [
      'Dossier presque droit. Sors la barre à deux si elle est posée haut.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_h: {
    'n': 'Overhead press haltères assis',
    'v': 'Haltères assis',
    'p': 'ohp_hd',
    'c': 'haltere',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    't': [
      'Dossier presque droit, haltères montés un par un depuis les cuisses.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_hd: {
    'n': 'Overhead press haltères debout',
    'v': 'Haltères debout',
    'p': 'ohp_h',
    'c': 'haltere',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    't': [
      'Haltères à hauteur d’oreilles, pieds ancrés, genoux souples mais immobiles.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_md: {
    'n': 'Overhead press machine à disques',
    'v': 'Machine à disques',
    'c': 'disques',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp'],
    't': [
      'Même charge des deux côtés, dos bien calé avant de débloquer.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_mp: {
    'n': 'Overhead press machine à poids',
    'v': 'Machine à poids',
    'c': 'machine',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_md'],
    't': [
      'Ajuste l’assise : poignées au niveau des oreilles ou des épaules au départ.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  ohp_sm: {
    'n': 'Overhead press Smith machine',
    'v': 'Smith machine assis',
    'c': 'disques',
    'm': 'Épaules, triceps',
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_mp', 'ohp_md'],
    't': [
      'Assis, avance ou recule le banc jusqu’à ce que la barre frôle le nez, puis cale les arrêts.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ]
  },
  oiseau: {
    'n': 'Oiseau assis prise neutre',
    'c': 'haltere',
    'm': 'Arrière d’épaule',
    'alt': [],
    't': [
      'Assis au bord du banc, poitrine près des cuisses, paumes face à face.',
      'Ouvre les bras sur les côtés jusqu’à hauteur du dos, puis redescends lentement.',
      'Garde le buste immobile et la nuque longue : pas d’élan.'
    ]
  },
  pendulum: {
    'n': 'Pendulum squat',
    'v': 'Pendulum squat, à disques',
    'c': 'disques',
    'm': 'Quadriceps, fessiers',
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'squat_sm', 'goblet'],
    't': [
      'Dos plaqué, épaules sous les coussins, pieds au milieu de la plateforme.',
      'Descends en contrôlant toute la courbe, puis repousse la plateforme.',
      'Commence presque à vide : les genoux plient beaucoup.'
    ]
  },
  pompe: {
    'n': 'Pompes',
    'c': 'lest',
    'm': 'Pectoraux, triceps',
    'alt': ['pompe_genoux', 'pompe_incl', 'couche'],
    't': [
      'Mains sous les épaules ou un peu plus larges, pieds joints.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ]
  },
  pompe_decl: {
    'n': 'Pompes pieds surélevés',
    'c': 'lest',
    'm': 'Pectoraux, épaules, avant, triceps',
    'alt': ['pompe', 'pompe_genoux'],
    't': [
      'Pieds sur un banc, mains au sol. Plus les pieds sont hauts, plus c’est dur.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ]
  },
  pompe_diamant: {
    'n': 'Pompes diamant',
    'c': 'lest',
    'm': 'Triceps, pectoraux, épaules, avant',
    'alt': ['pompe'],
    't': [
      'Mains sous la poitrine, pouces et index qui se touchent.',
      'Descends coudes près du corps, puis repousse.',
      'Écarte un peu les mains si les poignets ou les coudes gênent.'
    ]
  },
  pompe_genoux: {
    'n': 'Pompes sur les genoux',
    'c': 'lest',
    'm': 'Pectoraux, triceps',
    'alt': ['pompe', 'pompe_incl', 'couche'],
    't': [
      'Genoux sur un tapis, corps droit des genoux aux épaules.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ]
  },
  pompe_incl: {
    'n': 'Pompes mains surélevées',
    'c': 'lest',
    'm': 'Pectoraux, triceps',
    'alt': ['pompe', 'pompe_genoux', 'couche'],
    't': [
      'Mains sur un banc ou une table stable. Plus c’est haut, plus c’est facile.',
      'Descends la poitrine près du banc, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ]
  },
  pompe_large: {
    'n': 'Pompes mains écartées',
    'c': 'lest',
    'm': 'Pectoraux, triceps',
    'alt': ['pompe', 'pompe_genoux', 'couche'],
    't': [
      'Mains à une largeur de main de plus de chaque côté.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ]
  },
  presse: {
    'n': 'Presse à disques',
    'v': 'Presse à 45°, à disques',
    'c': 'disques',
    'm': 'Quadriceps, fessiers',
    'alt': ['squat', 'presse_m', 'hack', 'pendulum', 'squat_sm', 'goblet'],
    't': [
      'Pieds à largeur d’épaules. Remets les crochets de sécurité avant de quitter la machine.',
      'Descends tant que le bas du dos reste sur le siège, puis pousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ]
  },
  presse_m: {
    'n': 'Presse assise, siège fixe',
    'v': 'Presse assise, siège fixe',
    'r': 'presse à jambes presse horizontale leg press chaîne ouverte plateforme mobile pieds qui bougent fixed seat open chain łańcuch otwarty suwnica',
    'c': 'machine',
    'm': 'Quadriceps, fessiers',
    'alt': [
      'presse_siege_mobile',
      'squat',
      'presse',
      'hack',
      'pendulum',
      'squat_sm',
      'goblet'
    ],
    't': [
      'Au départ, genoux à angle droit environ grâce au réglage du siège, pieds à plat au milieu de la plateforme.',
      'Pousse la plateforme loin de toi avec tout le pied, puis laisse-la revenir sans que les plaques se posent.',
      'Garde le bas du dos collé au dossier et les genoux légèrement pliés en fin de poussée.'
    ]
  },
  rdl: {
    'n': 'Romanian deadlift haltères',
    'c': 'haltere',
    'm': 'Ischios, fessiers',
    'alt': ['rdlbarre'],
    't': [
      'Haltères devant les cuisses, genoux à peine pliés.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ]
  },
  rdlbarre: {
    'n': 'Romanian deadlift barre',
    'c': 'barre',
    'm': 'Ischios, fessiers',
    'alt': ['rdl'],
    't': [
      'Prends la barre dans un rack à mi-cuisse, mains à largeur d’épaules.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ]
  },
  row: {
    'n': 'Barbell row penché',
    'c': 'barre',
    'm': 'Arrière d’épaule, trapèzes',
    'alt': ['uprightpenche', 'tirage_h_large'],
    't': [
      'Prise large, coudes ouverts sur les côtés, tire vers la poitrine.',
      'Tire les coudes vers le haut et sur les côtés, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ]
  },
  squat: {
    'n': 'High bar squat',
    'v': 'Barre libre',
    'c': 'barre',
    'm': 'Quadriceps, fessiers',
    'alt': ['presse', 'presse_m', 'hack', 'pendulum', 'squat_sm', 'goblet'],
    't': [
      'Barre sur le haut des trapèzes, pas sur le cou. Règle les sécurités un peu sous ta position basse.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ]
  },
  squat_sm: {
    'n': 'Squat Smith machine',
    'v': 'Smith machine',
    'c': 'disques',
    'm': 'Quadriceps, fessiers',
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'pendulum', 'goblet'],
    't': [
      'Pieds un peu devant la barre, posée sur le haut du dos. Repère le geste de déverrouillage avant de charger.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ]
  },
  tirage_h: {
    'n': 'Tirage horizontal prise serrée',
    'c': 'machine',
    'm': 'Dorsaux, trapèzes, épaules, arrière',
    'alt': [],
    't': [
      'Poignée en V, genoux légèrement pliés, pieds calés.',
      'Tire vers le ventre en sortant la poitrine, puis laisse les épaules avancer un peu au retour.',
      'Ne balance pas le buste d’avant en arrière.'
    ]
  },
  tirage_h_large: {
    'n': 'Tirage horizontal prise large',
    'c': 'machine',
    'm': 'Trapèzes, épaules, arrière, dorsaux',
    'alt': ['tirage_h', 'row', 'uprightpenche'],
    't': [
      'Barre large, assis, genoux légèrement pliés.',
      'Tire vers le milieu de la poitrine, coudes ouverts, puis allonge les bras.',
      'Garde le buste droit et les épaules basses.'
    ]
  },
  tract_ass: {
    'n': 'Tractions assistées prise large',
    'v': 'Machine assistée',
    'c': 'aide',
    'm': 'Dorsaux, biceps',
    'alt': ['tractions', 'tract_lat'],
    't': [
      'Genoux sur le coussin, mains larges. Plus tu mets de poids, plus la machine t’aide.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ]
  },
  tract_lat: {
    'n': 'Lat pull-down prise large',
    'v': 'Lat pull-down',
    'c': 'machine',
    'm': 'Dorsaux, biceps',
    'alt': ['tractions', 'tract_ass'],
    't': [
      'Cale les cuisses sous les boudins, mains plus larges que les épaules.',
      'Amène la barre vers le haut de la poitrine en descendant les coudes, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ]
  },
  tractions: {
    'n': 'Tractions lestées',
    'v': 'Tractions libres',
    'c': 'lest',
    'm': 'Dorsaux, biceps',
    'alt': ['tract_ass', 'tract_lat'],
    't': [
      'Paumes vers l’avant, mains un peu plus larges que les épaules.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ]
  },
  upright: {
    'n': 'Upright row',
    'c': 'haltere',
    'm': 'Épaules (côté), trapèzes',
    'alt': [],
    't': [
      'Laisse les haltères glisser devant le corps, mains écartées.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ]
  },
  uprightpenche: {
    'n': 'Upright row penché haltères',
    'c': 'haltere',
    'm': 'Trapèzes, arrière d’épaule',
    'alt': ['row', 'tirage_h_large'],
    't': [
      'Haltères sous les épaules, coudes qui montent sur les côtés à hauteur du dos.',
      'Tire les coudes vers le haut et sur les côtés, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ]
  }
};
if (typeof module !== 'undefined') module.exports = { EX };
