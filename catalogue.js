/* Catalogue complet, ajouté aux exercices de data.js. Fichier produit par un script : ne pas le modifier à la main.
   n nom, c charge, p et s muscles principaux et secondaires, o matériel, t technique, g mouvement, alt variantes proches, v de 1 (courant) à 4 (rare),
   d se compte en secondes, ms mesure (voir CIBLES), u de chaque côté, ct côtés réglables, sc sens de la charge, h retiré (gardé pour l’historique), al allure visée possible (course), z étirement (muscles non comptés), r autres mots qui le trouvent, a animé, b durée du tour d'une animation en boucle, i nombre d'images si ce n'est pas 14, en nom anglais.
   Un exercice qui n'a que g, alt, v et en est décrit dans data.js. */
const MATERIEL = [
  'AbMat',
  'Anneaux',
  'Banc plat',
  'Banc décliné',
  'Banc incliné',
  'Banc à lombaires',
  'Barre',
  'Barre épaisse (axle)',
  'Barre EZ',
  'Barre de traction',
  'Barre hexagonale',
  'Barre de sécurité',
  'Barre suisse',
  'Barre à tibial',
  'Barres parallèles',
  'Bâton',
  'Blocs de tirage',
  'Caisse',
  'Ceinture de lest',
  'Chaînes',
  'Chaise',
  'Chaise romaine',
  'Charge strongman',
  'Châssis strongman',
  'Corde à grimper',
  'Cordes ondulatoires',
  'Corde à sauter',
  'Poids du corps',
  'Disque',
  'Disques glissants',
  'Échelle de rythme',
  'Élastique',
  'Fût',
  'GHD',
  'Gilet lesté',
  'Pince à main',
  'Haies',
  'Haltère',
  'Haltères',
  'Harnais de cou',
  'Kettlebell',
  'Deux kettlebells',
  'Landmine',
  'Bûche (log)',
  'Machine assistée',
  'Machine à disques',
  'Machine à poids',
  'Masse',
  'Médecine-ball',
  'Mur',
  'Pierre d’Atlas',
  'Plateau instable',
  'Pneu',
  'Poignées de pompes',
  'Poteau ou espalier',
  'Poulie',
  'Pupitre',
  'Rack',
  'Roue abdominale',
  'Rouleau de poignets',
  'Rouleau de massage',
  'Sac de frappe',
  'Sandbag',
  'Sangles de suspension',
  'Serviette',
  'Slam ball',
  'Smith machine',
  'Support nordic',
  'Support sissy squat',
  'Ballon de gym',
  'Table',
  'Poignées de fermier',
  'Joug (yoke)',
  'Traîneau',
  'Tapis de course',
  'Sac à dos lesté',
  'Vélo',
  'Vélo à air',
  'Vélo à bras',
  'Rameur',
  'SkiErg',
  'Elliptique',
  'Escalier mécanique',
  'Stepper',
  'Échelle inclinée',
  'Piscine'
];
const CATALOGUE = {
  'abd_mach': {
    'g': 0,
    'alt': [
      'abd_marche',
      'abd_coquillage',
      'abd_couche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_debout_mach'
    ],
    'n': 'Abducteurs machine',
    'c': 'machine',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [46],
    't': [
      'Dos calé, coussins à l’extérieur des genoux.',
      'Écarte les genoux lentement, tiens une seconde, reviens en freinant.',
      'Garde le bassin immobile.'
    ],
    'v': 1,
    'en': 'Hip abduction machine',
    'sc': 1,
    'a': 1
  },
  'add_mach': {
    'g': 1,
    'alt': ['add_poulie', 'add_elas', 'add_couche', 'add_ballon'],
    'n': 'Adducteurs machine',
    'c': 'machine',
    'p': ['adducteurs'],
    's': [],
    'o': [46],
    't': [
      'Règle l’ouverture de départ sans douleur, dos calé.',
      'Rapproche les genoux lentement, tiens une seconde, reviens en freinant.',
      'Avance peu à peu en amplitude pour ménager l’aine.'
    ],
    'v': 1,
    'en': 'Hip adduction machine',
    'sc': 1,
    'a': 1
  },
  'power_snatch': {
    'g': 4,
    'alt': [
      'snatch_kb',
      'snatch_halt',
      'hang_power_snatch',
      'snatch',
      'snatch_kb2',
      'snatch_halt_squat'
    ],
    'n': 'Arraché debout',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Prise large, barre au sol, réception genoux légèrement pliés.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 1,
    'en': 'Power snatch',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'snatch': {
    'g': 4,
    'alt': [
      'hang_snatch',
      'power_snatch',
      'snatch_kb2',
      'snatch_kb',
      'snatch_halt',
      'snatch_halt_squat'
    ],
    'n': 'Arraché en squat',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Prise large, dos plat, réception en squat complet.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 1,
    'en': 'Squat snatch',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'snatch_halt': {
    'g': 4,
    'alt': [
      'power_snatch',
      'snatch_kb',
      'hang_power_snatch',
      'clean_kb',
      'clean_halt',
      'clean_med'
    ],
    'n': 'Arraché haltère à un bras',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [37],
    't': [
      'Haltère entre les pieds, trajet droit et près du corps, bras verrouillé en haut.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Dumbbell snatch',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1,
    'i': 28
  },
  'front_ez': {
    'g': 9,
    'alt': [
      'front_halt',
      'front_couche_poulie',
      'tate',
      'front_incl',
      'front_couche_elas',
      'front_barre_droite'
    ],
    'n': 'Barre au front EZ',
    'c': 'total',
    'p': ['triceps'],
    's': [],
    'o': [8, 2],
    't': [
      'Prise serrée sur les parties inclinées, bras légèrement penchés vers l’arrière.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 1,
    'en': 'EZ-bar skull crusher',
    'sc': 7,
    'a': 1
  },
  'burpee': {
    'g': 14,
    'alt': ['burpee_halt', 'burpee_barre', 'burpee_long', 'burpee_traction'],
    'n': 'Burpee',
    'c': 'lest',
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27],
    't': [
      'Poitrine au sol en bas, petit saut bras en l’air en haut.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 1,
    'en': 'Burpee',
    'a': 1,
    'b': 2.6,
    'i': 28
  },
  'pecdeck': {
    'g': 15,
    'alt': [
      'croise_haut',
      'croise_milieu',
      'ecarte_halt',
      'pecdeck_md',
      'croise_elas'
    ],
    'n': 'Butterfly',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [46],
    't': [
      'Ajuste l’assise pour avoir les mains et les coudes à hauteur de poitrine.',
      'Referme les bras devant la poitrine, serre une seconde, puis freine le retour.',
      'Ne laisse pas les bras partir loin derrière les épaules.'
    ],
    'v': 1,
    'en': 'Pec deck machine fly',
    'r': 'butterfly à un bras',
    'ct': 'libre',
    'sc': 1,
    'a': 1
  },
  'reverse_pec': {
    'g': 132,
    'alt': [
      'oiseau',
      'oiseau_debout',
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau_poulie',
      'oiseau_trx'
    ],
    'n': 'Butterfly inversé',
    'c': 'machine',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [46],
    't': [
      'Assieds-toi face au dossier, poignées à hauteur d’épaules.',
      'Ouvre les bras vers l’arrière jusqu’à l’alignement des épaules, puis reviens en freinant.',
      'Garde la poitrine contre le coussin.'
    ],
    'v': 1,
    'en': 'Reverse pec deck',
    'ct': 'libre',
    'sc': 1,
    'a': 1
  },
  'corde_simple': {
    'g': 144,
    'alt': [
      'corde_alt',
      'jumping_jack',
      'course',
      'tapis',
      'tapis_incl',
      'echelle'
    ],
    'n': 'Corde à sauter',
    'c': 'lest',
    'p': ['mollets'],
    's': ['avant_bras', 'delt_ant'],
    'o': [26],
    't': [
      'Un tour de corde par saut, à 2 ou 3 cm du sol.',
      'Saute bas, sur l’avant du pied, en tournant avec les poignets.',
      'Coudes près du corps, corde à la bonne taille : poignées aux aisselles.'
    ],
    'ms': 'reps_duree',
    'v': 1,
    'en': 'Single-under',
    'a': 1,
    'b': 0.6
  },
  'crunch': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch_ballon',
      'crunch_poulie_debout',
      'crunch_jambes',
      'crunch_decl'
    ],
    'n': 'Crunch',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [27],
    't': [
      'Genoux pliés, mains aux tempes ou sur la poitrine.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 1,
    'en': 'Crunch',
    'a': 1
  },
  'bicyclette': {
    'g': 11,
    'alt': [
      'crunch_croise',
      'pallof',
      'pallof_elas',
      'crunch_mach',
      'crunch_poulie',
      'genoux_obl'
    ],
    'n': 'Crunch bicyclette',
    'c': 'lest',
    'p': ['obliques', 'abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Jambe libre tendue au ras du sol, plus haute si le dos se creuse.',
      'Rapproche épaule et genou opposés, puis change de côté sans te presser.',
      'Garde le bas du dos au sol et les coudes ouverts.'
    ],
    'v': 1,
    'en': 'Bicycle crunch',
    'a': 1
  },
  'crunch_mach': {
    'g': 23,
    'alt': [
      'crunch_poulie',
      'crunch',
      'crunch_ballon',
      'crunch_jambes',
      'crunch_poulie_debout',
      'crunch_decl'
    ],
    'n': 'Crunch machine',
    'c': 'machine',
    'p': ['abdos'],
    's': [],
    'o': [46],
    't': [
      'Règle l’assise pour que l’axe soit à hauteur du ventre.',
      'Enroule le buste en soufflant, puis reviens en freinant.',
      'Pousse avec le ventre, pas avec les bras.'
    ],
    'v': 1,
    'en': 'Ab crunch machine',
    'sc': 1,
    'a': 1
  },
  'crunch_poulie': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch',
      'crunch_ballon',
      'crunch_jambes',
      'crunch_decl',
      'crunch_leste'
    ],
    'n': 'Crunch à la poulie haute',
    'c': 'machine',
    'p': ['abdos'],
    's': [],
    'o': [55],
    't': [
      'À genoux face à la poulie haute, corde de chaque côté de la tête.',
      'Enroule le buste vers les cuisses en soufflant, puis déroule.',
      'Garde les hanches fixes : ne t’assieds pas sur les talons.'
    ],
    'v': 1,
    'en': 'Kneeling cable crunch',
    'sc': 2,
    'a': 1
  },
  'pupitre_ez': {
    'g': 31,
    'alt': [
      'pupitre_mach',
      'pupitre_halt',
      'pupitre_poulie',
      'curl',
      'curl_mach',
      'curl_poulie'
    ],
    'n': 'Curl au pupitre barre EZ',
    'c': 'total',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [8, 56],
    't': [
      'Aisselles contre le haut du pupitre, prise inclinée.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'v': 1,
    'en': 'EZ-bar preacher curl',
    'sc': 7,
    'a': 1
  },
  'curl_barre': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_elas', 'curl_ez'],
    'n': 'Curl barre',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Mains à largeur d’épaules, paumes vers l’avant.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 1,
    'en': 'Barbell curl',
    'sc': 7,
    'a': 1
  },
  'curl_ez': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_elas', 'curl_barre'],
    'n': 'Curl barre EZ',
    'c': 'total',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [8],
    't': [
      'Prise sur les parties inclinées de la barre, plus douce pour les poignets.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 1,
    'en': 'EZ-bar curl',
    'sc': 7,
    'a': 1
  },
  'curl_halt': {
    'g': 25,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'curl_bayesian'
    ],
    'n': 'Curl haltères',
    'c': 'haltere',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [38],
    't': [
      'Paumes vers l’avant, épaules basses.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 1,
    'en': 'Dumbbell curl',
    'r': 'curl haltères alterné',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'curl': {
    'g': 28,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'pupitre_mach'
    ],
    'v': 1,
    'en': 'Incline dumbbell curl',
    'ct': 'libre',
    'sc': 23
  },
  'curl_mach': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_poulie', 'curl_elas'],
    'n': 'Curl machine à poids',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [46],
    't': [
      'Aligne tes coudes avec l’axe de la machine.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde l’arrière des bras posé sur l’appui.'
    ],
    'v': 1,
    'en': 'Machine biceps curl',
    'sc': 1,
    'a': 1
  },
  'marteau': {
    'g': 30,
    'alt': [
      'marteau_corde',
      'marteau_croise',
      'marteau_incl',
      'curl_barre',
      'curl_ez',
      'curl_mach'
    ],
    'n': 'Curl marteau',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [38],
    't': [
      'Haltères le long des cuisses, paumes face à face.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'v': 1,
    'en': 'Hammer curl',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'curl_poulie': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_elas'],
    'n': 'Curl à la poulie basse',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Barre sur la poulie basse, à un petit pas de la machine.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 1,
    'en': 'Cable curl',
    'sc': 2,
    'a': 1
  },
  'dips_ass': {
    'g': 42,
    'alt': ['dips', 'dips_elas', 'dips_mach', 'dips_mach_md', 'dips_banc'],
    'n': 'Dips assistés à la machine',
    'c': 'aide',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [44],
    't': [
      'Règle l’aide, pose les genoux sur le coussin et baisse l’aide au fil des semaines.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 1,
    'en': 'Machine-assisted dip',
    'sc': 0,
    'a': 1
  },
  'dips': {
    'g': 42,
    'alt': [
      'dips_ass',
      'dips_barre_droite',
      'dips_anneaux',
      'dips_elas',
      'dips_anneaux_kip',
      'dips_neg'
    ],
    'n': 'Dips aux barres parallèles',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [14],
    't': [
      'Monte en appui bras tendus, jambes croisées ou droites sous toi.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 1,
    'en': 'Parallel bar dip',
    'r': 'dips buste droit',
    'sc': 15,
    'a': 1
  },
  'corde_double': {
    'g': 144,
    'alt': [
      'corde_croise',
      'corde_triple',
      'course',
      'tapis',
      'tapis_incl',
      'navette'
    ],
    'n': 'Doubles sauts',
    'c': 'lest',
    'p': ['mollets'],
    's': ['avant_bras', 'delt_ant'],
    'o': [26],
    't': [
      'Saute un peu plus haut et accélère les poignets : deux tours par saut.',
      'Saute bas, sur l’avant du pied, en tournant avec les poignets.',
      'Coudes près du corps, corde à la bonne taille : poignées aux aisselles.'
    ],
    'v': 1,
    'en': 'Double-under',
    'a': 1,
    'b': 0.9
  },
  'ohp_ar': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    'v': 1,
    'en': 'Arnold press',
    'sc': 23
  },
  'push_press': {
    'g': 79,
    'alt': [
      'push_press_halt',
      'push_press_kb',
      'push_press_kb2',
      'push_jerk_halt',
      'landmine_push',
      'push_jerk'
    ],
    'n': 'Développé avec impulsion',
    'c': 'barre',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [6],
    't': [
      'Barre sur l’avant des épaules. Les jambes lancent, les bras finissent.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la barre au-dessus de la tête, pas devant.'
    ],
    'v': 1,
    'en': 'Push press',
    'sc': 7,
    'a': 1
  },
  'couche': {
    'g': 35,
    'alt': [
      'couche_h',
      'couche_mp',
      'couche_md',
      'couche_sm',
      'couche_halt_neutre',
      'pompe'
    ],
    'v': 1,
    'en': 'Barbell bench press',
    'sc': 7
  },
  'couche_h': {
    'g': 35,
    'alt': [
      'couche',
      'couche_mp',
      'couche_md',
      'couche_sm',
      'couche_large',
      'couche_halt_neutre'
    ],
    'v': 1,
    'en': 'Dumbbell bench press',
    'ct': 'libre',
    'sc': 23
  },
  'couche_md': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_mp',
      'couche_sm',
      'couche_halt_neutre',
      'couche_large'
    ],
    'v': 1,
    'en': 'Plate-loaded chest press',
    'ct': 'libre',
    'sc': 12
  },
  'couche_mp': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_md',
      'couche_sm',
      'couche_halt_neutre',
      'couche_large'
    ],
    'v': 1,
    'en': 'Selectorized chest press',
    'sc': 1
  },
  'incline_sm': {
    'g': 37,
    'alt': [
      'incline',
      'incline_h',
      'incline_mp',
      'incline_md',
      'incline_po',
      'incline_halt_neutre'
    ],
    'v': 1,
    'en': 'Smith machine incline press',
    'sc': 12
  },
  'incline': {
    'g': 37,
    'alt': [
      'incline_h',
      'incline_sm',
      'incline_mp',
      'incline_md',
      'incline_po',
      'incline_halt_neutre'
    ],
    'v': 1,
    'en': 'Incline barbell bench press',
    'sc': 7
  },
  'incline_h': {
    'g': 37,
    'alt': [
      'incline',
      'incline_sm',
      'incline_mp',
      'incline_md',
      'incline_po',
      'incline_halt_neutre'
    ],
    'v': 1,
    'en': 'Incline dumbbell press',
    'ct': 'libre',
    'sc': 23
  },
  'incline_md': {
    'g': 37,
    'alt': [
      'incline',
      'incline_h',
      'incline_sm',
      'incline_mp',
      'incline_po',
      'incline_halt_neutre'
    ],
    'v': 1,
    'en': 'Plate-loaded incline press',
    'ct': 'libre',
    'sc': 12
  },
  'incline_mp': {
    'g': 37,
    'alt': [
      'incline',
      'incline_h',
      'incline_sm',
      'incline_md',
      'incline_po',
      'incline_halt_neutre'
    ],
    'v': 1,
    'en': 'Selectorized incline press',
    'sc': 1
  },
  'ohp_ba': {
    'g': 38,
    'alt': ['ohp', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    'v': 1,
    'en': 'Seated barbell overhead press',
    'sc': 7
  },
  'ohp': {
    'g': 38,
    'alt': [
      'ohp_ba',
      'ohp_h',
      'ohp_hd',
      'ohp_ar',
      'ohp_sm',
      'ohp_mp',
      'ohp_md'
    ],
    'v': 1,
    'en': 'Standing barbell overhead press',
    'sc': 7
  },
  'ohp_sm': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_mp', 'ohp_md'],
    'v': 1,
    'en': 'Smith machine shoulder press',
    'sc': 12
  },
  'ohp_h': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    'v': 1,
    'en': 'Seated dumbbell shoulder press',
    'ct': 'libre',
    'sc': 23
  },
  'ohp_hd': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_ar', 'ohp_sm', 'ohp_mp', 'ohp_md'],
    'v': 1,
    'en': 'Standing dumbbell shoulder press',
    'ct': 'libre',
    'sc': 23
  },
  'ohp_md': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_mp'],
    'v': 1,
    'en': 'Plate-loaded shoulder press',
    'ct': 'libre',
    'sc': 12
  },
  'ohp_mp': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_ar', 'ohp_sm', 'ohp_md'],
    'v': 1,
    'en': 'Selectorized shoulder press',
    'sc': 1
  },
  'hyper45': {
    'g': 54,
    'alt': ['superman', 'hyper_ballon', 'hyper90', 'lomb_mach', 'ghd_back'],
    'n': 'Extension au banc à 45°',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [5],
    't': [
      'Bord du coussin juste sous le pli des hanches, chevilles calées.',
      'Descends en pliant aux hanches, remonte jusqu’à aligner buste et jambes.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'v': 1,
    'en': '45-degree back extension',
    'sc': 15,
    'a': 1
  },
  'nuque_halt': {
    'g': 55,
    'alt': [
      'nuque_corde',
      'nuque_elas',
      'nuque_ez',
      'nuque_poulie_uni',
      'nuque_kb',
      'tri_elas'
    ],
    'n': 'Extension nuque haltère à deux mains',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [37],
    't': [
      'Haltère tenu à deux mains sous le plateau du haut. Vérifie le serrage.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'v': 1,
    'en': 'Two-hand overhead dumbbell extension',
    'sc': 18,
    'a': 1
  },
  'nuque_corde': {
    'g': 55,
    'alt': [
      'nuque_halt',
      'nuque_elas',
      'nuque_ez',
      'nuque_uni',
      'nuque_kb',
      'tri_elas'
    ],
    'n': 'Extension nuque à la corde',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Dos à la poulie, un pied en avant, corde derrière la tête.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'v': 1,
    'en': 'Overhead rope triceps extension',
    'sc': 2,
    'a': 1
  },
  'tri_barre': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_corde',
      'dips_mach',
      'nuque_halt',
      'tri_uni'
    ],
    'n': 'Extension triceps à la barre',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Barre droite, paumes vers le bas, mains à largeur d’épaules.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 1,
    'en': 'Bar triceps pushdown',
    'sc': 2,
    'a': 1
  },
  'tri_corde': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_barre',
      'dips_mach',
      'nuque_halt',
      'tri_uni'
    ],
    'n': 'Extension triceps à la corde',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Corde sur la poulie haute, écarte les bouts en bas.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 1,
    'en': 'Rope triceps pushdown',
    'sc': 2,
    'a': 1
  },
  'fente_arr': {
    'g': 59,
    'alt': [
      'fente_corps',
      'fente_arr_corps',
      'fente_smith',
      'fentes',
      'fente_barre',
      'fente_statique'
    ],
    'n': 'Fentes arrière haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38],
    't': [
      'Haltères le long du corps, recule un pied. Souvent plus doux pour les genoux.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Dumbbell reverse lunge',
    'ct': 'un_cote',
    'sc': 23,
    'a': 1
  },
  'fente_corps': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fentes',
      'fente_smith',
      'fente_arr_corps',
      'fente_statique_corps',
      'fente_barre'
    ],
    'n': 'Fentes avant sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27],
    't': [
      'Mains sur les hanches, grand pas en avant, reviens au départ.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Bodyweight forward lunge',
    'ct': 'un_cote',
    'a': 1
  },
  'bulgares': {
    'g': 60,
    'alt': [
      'fentes',
      'bulgares_smith',
      'bulgares_corps',
      'bulgares_kb',
      'bulgares_poulie',
      'bulgares_barre'
    ],
    'v': 1,
    'en': 'Dumbbell Bulgarian split squat',
    'ct': 'un_cote',
    'sc': 23
  },
  'fentes': {
    'g': 59,
    'alt': [
      'bulgares',
      'fente_corps',
      'fente_arr_corps',
      'fente_arr',
      'fente_smith',
      'fente_barre'
    ],
    'v': 1,
    'en': 'Dumbbell lunge',
    'ct': 'un_cote',
    'sc': 23
  },
  'marchees_halt': {
    'g': 63,
    'alt': [
      'marchees_corps',
      'marchees_sac',
      'marchees_barre',
      'fente_corps',
      'fente_arr',
      'fente_smith'
    ],
    'n': 'Fentes marchées haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38],
    't': [
      'Haltères le long du corps, sans balancement.',
      'Fais un grand pas, descends, puis avance directement l’autre jambe.',
      'Stabilise chaque pas avant de faire le suivant.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Dumbbell walking lunge',
    'sc': 23,
    'a': 1,
    'b': 2.8
  },
  'hack': {
    'g': 74,
    'alt': ['squat', 'presse', 'presse_m', 'pendulum', 'squat_sm', 'goblet'],
    'v': 1,
    'en': 'Hack squat machine',
    'sc': 12
  },
  'hip_thrust': {
    'g': 77,
    'alt': [
      'hip_thrust_mach',
      'hip_thrust_halt',
      'hip_thrust_smith',
      'hip_thrust_elas',
      'pont',
      'hip_thrust_uni'
    ],
    'v': 1,
    'en': 'Barbell hip thrust',
    'sc': 7
  },
  'hip_thrust_mach': {
    'g': 77,
    'alt': [
      'hip_thrust',
      'hip_thrust_halt',
      'hip_thrust_smith',
      'hip_thrust_elas',
      'pont',
      'hip_thrust_uni'
    ],
    'n': 'Hip thrust machine',
    'c': 'disques',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [45],
    't': [
      'Règle la ceinture sur le pli des hanches et les pieds à plat.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'v': 1,
    'en': 'Hip thrust machine',
    'sc': 12,
    'a': 1
  },
  'jumping_jack': {
    'g': 80,
    'alt': ['corde_simple', 'seal_jack', 'corde_alt'],
    'n': 'Jumping jacks',
    'c': 'lest',
    'p': ['mollets', 'delt_lat'],
    's': ['quadris', 'moyen_fessier'],
    'o': [27],
    't': [
      'Ouvre bras et jambes en sautant, puis referme.',
      'Garde un rythme régulier et des appuis légers.',
      'Genoux souples à chaque contact.'
    ],
    'ms': 'reps_duree',
    'v': 1,
    'en': 'Jumping jack',
    'a': 1,
    'b': 0.85
  },
  'kick_f_poulie': {
    'g': 82,
    'alt': ['kick_f_mach', 'kick_f_sol', 'kick_f_elas', 'kick_f_md'],
    'n': 'Kickback fessier à la poulie',
    'c': 'machine',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [55],
    't': [
      'Sangle à la cheville, face à la poulie basse, buste légèrement penché.',
      'Pousse la jambe vers l’arrière, serre le fessier, reviens lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Cable glute kickback',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'wall_ball': {
    'g': 175,
    'alt': ['squat_saute', 'box_jump', 'box_step_over'],
    'n': 'Lancer de ballon au mur',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [48],
    't': [
      'À un bras de distance du mur, cible vers 2,70 m ou 3 m selon le niveau.',
      'Descends en squat, remonte et lance vers la cible, puis amortis en redescendant.',
      'Garde le ballon haut contre la poitrine et les coudes dessous.'
    ],
    'v': 1,
    'en': 'Wall ball',
    'sc': 19,
    'a': 1,
    'b': 2.2,
    'i': 28
  },
  'legcurl_as': {
    'g': 86,
    'alt': [
      'legcurl',
      'legcurl_elas',
      'legcurl_md',
      'legcurl_poulie',
      'legcurl_halt',
      'legcurl_glisse'
    ],
    'v': 1,
    'en': 'Seated leg curl',
    'ct': 'libre',
    'sc': 1
  },
  'legcurl': {
    'g': 87,
    'alt': [
      'legcurl_as',
      'legcurl_elas',
      'legcurl_md',
      'legcurl_halt',
      'legcurl_poulie',
      'legcurl_glisse'
    ],
    'v': 1,
    'en': 'Lying leg curl',
    'ct': 'libre',
    'sc': 1
  },
  'legext': {
    'g': 90,
    'alt': ['legext_elas', 'legext_md', 'nordic_inv'],
    'v': 1,
    'en': 'Leg extension',
    'ct': 'libre',
    'sc': 1
  },
  'mollets_as': {
    'g': 99,
    'alt': [
      'mollets',
      'mollets_de',
      'mollets_as_halt',
      'mollets_as_barre',
      'mollets_corps',
      'mollets_smith'
    ],
    'v': 1,
    'en': 'Seated calf raise machine',
    'sc': 12
  },
  'mollets_de': {
    'g': 100,
    'alt': [
      'mollets',
      'mollets_as',
      'mollets_corps',
      'mollets_smith',
      'mollets_halt',
      'mollets_corps_uni'
    ],
    'v': 1,
    'en': 'Standing calf raise machine',
    'ct': 'libre',
    'sc': 1
  },
  'mollets_corps': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets',
      'mollets_smith',
      'mollets_halt',
      'mollets_ane',
      'mollets_corps_uni'
    ],
    'n': 'Mollets sans charge',
    'c': 'lest',
    'p': ['mollets'],
    's': [],
    'o': [27],
    't': [
      'Avant des pieds au bord d’une marche, doigts sur un mur.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ],
    'v': 1,
    'en': 'Bodyweight calf raise',
    'a': 1
  },
  'grimpeur': {
    'g': 72,
    'alt': [
      'grimpeur_glisse',
      'grimpeur_croise',
      'genoux_chaise',
      'genoux_susp',
      'jambes_sol',
      'crunch_mach'
    ],
    'n': 'Mountain climber',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['delt_ant', 'quadris'],
    'o': [27],
    't': [
      'Position de pompe, mains à plat, pieds qui accrochent bien le sol.',
      'Ramène un genou vers la poitrine, puis change vite de jambe.',
      'Garde les épaules au-dessus des mains et les fesses basses.'
    ],
    'v': 1,
    'en': 'Mountain climber',
    'a': 1,
    'b': 0.8
  },
  'oiseau': {
    'g': 109,
    'alt': [
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau_debout',
      'oiseau_incl',
      'oiseau_poulie',
      'oiseau_trx'
    ],
    'v': 1,
    'en': 'Seated bent-over reverse fly',
    'sc': 23
  },
  'planche': {
    'g': 70,
    'alt': [
      'planche_haute',
      'planche_genoux',
      'planche_trx',
      'planche_ballon',
      'planche_scie',
      'crunch_mach'
    ],
    'n': 'Planche avant-bras',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Coudes sous les épaules, pieds à largeur de hanches.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 1,
    'en': 'Forearm plank',
    'a': 1
  },
  'laterale': {
    'g': 69,
    'alt': [
      'laterale_genou',
      'laterale_dyn',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie',
      'pallof'
    ],
    'n': 'Planche latérale',
    'c': 'lest',
    'p': ['obliques'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Coude sous l’épaule, pieds l’un sur l’autre ou l’un devant l’autre.',
      'Monte le bassin et garde épaules, hanches et pieds alignés.',
      'Ne laisse ni le bassin tomber, ni l’épaule remonter vers l’oreille.'
    ],
    'd': 1,
    'u': 1,
    'v': 1,
    'en': 'Side plank',
    'ct': 'un_cote',
    'a': 1
  },
  'pompe': {
    'g': 115,
    'alt': [
      'pompe_genoux',
      'pompe_incl',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe_trx',
      'couche'
    ],
    'v': 1,
    'en': 'Push-up'
  },
  'pompe_incl': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'v': 1,
    'en': 'Incline push-up'
  },
  'pompe_genoux': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_incl',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'v': 1,
    'en': 'Knee push-up'
  },
  'pont': {
    'g': 120,
    'alt': [
      'pont_barre',
      'pont_ballon',
      'pont_uni',
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_halt'
    ],
    'n': 'Pont fessier',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Dos au sol, talons près des fesses, bras le long du corps.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'v': 1,
    'en': 'Glute bridge',
    'r': 'pont fessier tenu',
    'a': 1
  },
  'croise_milieu': {
    'g': 121,
    'alt': [
      'croise_haut',
      'croise_elas',
      'ecarte_halt',
      'pecdeck',
      'croise_uni',
      'pecdeck_md'
    ],
    'n': 'Poulies vis-à-vis à hauteur de poitrine',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [55],
    't': [
      'Poulies à hauteur d’épaules, mains qui se rejoignent devant la poitrine.',
      'Ramène les mains devant toi, coudes légèrement pliés, puis reviens sans te faire tirer en arrière.',
      'Bouge les bras, pas le buste.'
    ],
    'v': 1,
    'en': 'Cable crossover',
    'ct': 'libre',
    'sc': 3,
    'a': 1
  },
  'croise_haut': {
    'g': 121,
    'alt': [
      'croise_milieu',
      'croise_elas',
      'ecarte_halt',
      'pecdeck',
      'croise_uni',
      'pecdeck_md'
    ],
    'n': 'Poulies vis-à-vis, de haut en bas',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [55],
    't': [
      'Poulies en haut, mains qui descendent vers le bassin.',
      'Ramène les mains devant toi, coudes légèrement pliés, puis reviens sans te faire tirer en arrière.',
      'Bouge les bras, pas le buste.'
    ],
    'v': 1,
    'en': 'High-to-low cable crossover',
    'ct': 'libre',
    'sc': 3,
    'a': 1
  },
  'presse_siege_mobile': {
    'g': 122,
    'alt': [
      'presse_m',
      'presse_couchee',
      'presse',
      'hack',
      'squat',
      'pendulum'
    ],
    'n': 'Presse assise, siège mobile',
    'c': 'machine',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [46],
    't': [
      'Règle le chariot pour partir genoux à angle droit environ, pieds à plat au milieu de la plateforme fixe.',
      'Pousse dans la plateforme avec tout le pied : le siège recule avec toi, puis reviens en le freinant.',
      'Garde le dos et les fessiers contre le siège, genoux dans l’axe des orteils et jamais verrouillés.'
    ],
    'v': 1,
    'en': 'Seated leg press, sliding seat',
    'r': 'presse à jambes presse horizontale leg press chaîne fermée plateforme fixe pieds fixes sliding seat closed chain łańcuch zamknięty suwnica presse à jambes presse horizontale leg press chaîne fermée plateforme fixe pieds fixes',
    'ct': 'libre',
    'sc': 1
  },
  'presse_m': {
    'g': 122,
    'alt': [
      'presse_siege_mobile',
      'squat',
      'presse',
      'hack',
      'pendulum',
      'squat_sm'
    ],
    'v': 1,
    'en': 'Seated leg press, fixed seat',
    'ct': 'libre',
    'sc': 1
  },
  'presse': {
    'g': 122,
    'alt': ['squat', 'presse_m', 'hack', 'pendulum', 'squat_sm', 'goblet'],
    'v': 1,
    'en': '45-degree leg press',
    'ct': 'libre',
    'sc': 12
  },
  'situp': {
    'g': 127,
    'alt': [
      'situp_abmat',
      'situp_decl',
      'situp_medball',
      'situp_papillon',
      'situp_leste',
      'genoux_chaise'
    ],
    'n': 'Relevés de buste',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Genoux pliés, pieds au sol, calés au besoin.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 1,
    'en': 'Sit-up',
    'a': 1
  },
  'genoux_susp': {
    'g': 129,
    'alt': [
      'jambes_chaise',
      'genoux_chaise',
      'jambes_susp',
      'genoux_coudes',
      'ttr',
      'situp_decl'
    ],
    'n': 'Relevés de genoux suspendu',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [9],
    't': [
      'Épaules actives, ramène les genoux vers la poitrine.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 1,
    'en': 'Hanging knee raise',
    'sc': 15,
    'a': 1
  },
  'genoux_chaise': {
    'g': 129,
    'alt': [
      'genoux_susp',
      'genoux_coudes',
      'jambes_chaise',
      'situp',
      'grimpeur',
      'situp_decl'
    ],
    'n': 'Relevés de genoux à la chaise romaine',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [21],
    't': [
      'Avant-bras sur les appuis, dos calé, genoux vers la poitrine.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 1,
    'en': "Captain's chair knee raise",
    'sc': 15,
    'a': 1
  },
  'jambes_sol': {
    'g': 128,
    'alt': [
      'jambes_banc',
      'genoux_chaise',
      'genoux_susp',
      'ciseaux',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Relevés de jambes au sol',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': [],
    'o': [27],
    't': [
      'Dos au sol, mains sous le bassin ou le long du corps.',
      'Monte les jambes, puis descends-les lentement tant que le dos reste au sol.',
      'Remonte ou plie les genoux dès que le bas du dos se creuse.'
    ],
    'v': 1,
    'en': 'Lying leg raise',
    'a': 1
  },
  'jambes_susp': {
    'g': 129,
    'alt': [
      'jambes_chaise',
      'genoux_chaise',
      'ttb',
      'ttb_kip',
      'ttr',
      'situp_ghd'
    ],
    'n': 'Relevés de jambes suspendu',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [9],
    't': [
      'Jambes presque tendues, au moins jusqu’à l’horizontale.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 1,
    'en': 'Hanging leg raise',
    'sc': 15,
    'a': 1
  },
  'russe': {
    'g': 136,
    'alt': [
      'russe_med',
      'russe_decl',
      'russe_poulie',
      'bucheron_haut',
      'rot_mach',
      'rot_elas'
    ],
    'n': 'Rotations russes',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Assis, buste incliné, talons au sol pour débuter.',
      'Tourne les épaules d’un côté, puis de l’autre, sans à-coup.',
      'Garde le dos droit et arrête si le bas du dos gêne.'
    ],
    'v': 1,
    'en': 'Russian twist',
    'sc': 15,
    'a': 1
  },
  'roue': {
    'g': 137,
    'alt': [
      'roue_barre',
      'roue_trx',
      'roue_ballon',
      'hollow_bas',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Roue abdominale à genoux',
    'c': 'lest',
    'p': ['abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [58],
    't': [
      'Genoux sur un tapis, mains sous les épaules au départ.',
      'Avance tant que le dos reste plat, puis reviens en tirant avec le ventre.',
      'Rentre le bassin : si le bas du dos se creuse, va moins loin.'
    ],
    'v': 1,
    'en': 'Kneeling ab wheel rollout',
    'a': 1
  },
  'tbar': {
    'g': 141,
    'alt': [
      'tbar_mach',
      'austr',
      'austr_trx',
      'rowing_mach_md',
      'tirage_h',
      'austr_anneaux'
    ],
    'n': 'Rowing T-bar',
    'c': 'total',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps', 'lombaires'],
    'o': [42],
    't': [
      'Barre entre les jambes, poignée en V sous la barre, genoux souples.',
      'Tire vers le ventre en serrant les omoplates, puis redescends bras tendus.',
      'Garde l’angle du buste du début à la fin.'
    ],
    'v': 1,
    'en': 'T-bar row',
    'sc': 7,
    'a': 1
  },
  'tbar_mach': {
    'g': 141,
    'alt': [
      'tbar',
      'austr',
      'austr_trx',
      'tirage_h',
      'austr_anneaux',
      'rowing_incl_halt'
    ],
    'n': 'Rowing T-bar machine buste appuyé',
    'c': 'disques',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [45],
    't': [
      'Règle l’appui pour que le haut de la poitrine soit au bord du coussin.',
      'Tire vers le ventre en serrant les omoplates, puis redescends bras tendus.',
      'Garde l’angle du buste du début à la fin.'
    ],
    'v': 1,
    'en': 'Chest-supported T-bar row',
    'sc': 12,
    'a': 1
  },
  'austr_anneaux': {
    'g': 170,
    'alt': [
      'austr',
      'austr_trx',
      'austr_supi',
      'austr_table',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Rowing aux anneaux',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [1],
    't': [
      'Commence paumes vers le sol, laisse-les tourner en tirant.',
      'Tire la poitrine vers les anneaux, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 1,
    'en': 'Ring row',
    'a': 1
  },
  'rowing_barre': {
    'g': 138,
    'alt': [
      'rowing_halt2',
      'rowing_elas',
      'rowing_pendlay',
      'rowing_gorille',
      'rowing_kb2',
      'rowing_trap'
    ],
    'n': 'Rowing barre buste penché',
    'c': 'barre',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [6],
    't': [
      'Recule les hanches, barre sous les épaules, tire vers le nombril.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 1,
    'en': 'Bent-over barbell row',
    'sc': 7,
    'a': 1
  },
  'austr_trx': {
    'g': 170,
    'alt': [
      'austr',
      'austr_anneaux',
      'austr_supi',
      'austr_table',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Rowing en suspension',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [63],
    't': [
      'Avance les pieds sous les sangles pour rendre plus dur.',
      'Tire la poitrine vers les poignées, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 1,
    'en': 'Suspension row',
    'a': 1
  },
  'rowing_halt': {
    'g': 142,
    'alt': [
      'rowing_poulie_uni',
      'rowing_kb',
      'rowing_meadows',
      'rowing_landmine_uni',
      'rowing_high_md',
      'rowing_elas'
    ],
    'n': 'Rowing haltère à un bras',
    'c': 'haltere',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [37, 2],
    't': [
      'Main et genou du même côté sur le banc, dos à plat comme une table.',
      'Tire le coude vers la hanche, puis laisse le bras s’allonger complètement.',
      'Garde les épaules à la même hauteur : ne tourne pas le buste pour finir.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Single-arm dumbbell row',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'rowing_mach_md': {
    'g': 139,
    'alt': [
      'rowing_incl_halt',
      'rowing_mach_mp',
      'austr',
      'austr_trx',
      'rowing_seal',
      'tirage_h'
    ],
    'n': 'Rowing machine à disques',
    'c': 'disques',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [45],
    't': [
      'Même charge des deux côtés, poitrine contre le coussin.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 1,
    'en': 'Plate-loaded row',
    'r': 'rowing machine à un bras',
    'ct': 'libre',
    'sc': 12,
    'a': 1
  },
  'rowing_mach_mp': {
    'g': 139,
    'alt': [
      'rowing_incl_halt',
      'rowing_mach_md',
      'austr',
      'austr_trx',
      'rowing_seal',
      'tirage_h'
    ],
    'n': 'Rowing machine à poids',
    'c': 'machine',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [46],
    't': [
      'Règle le coussin pour attraper les poignées bras tendus.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 1,
    'en': 'Selectorized seated row machine',
    'sc': 1,
    'a': 1
  },
  'box_jump': {
    'g': 143,
    'alt': [
      'box_step_over',
      'box_over',
      'box_lat',
      'wall_ball',
      'haies',
      'squat_saute_leste'
    ],
    'n': 'Saut sur caisse',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17],
    't': [
      'Caisse stable, basse au début. Pied entier sur la caisse.',
      'Balance les bras, saute, atterris en douceur genoux pliés, puis redresse-toi.',
      'Redescends en marchant pour ménager les tendons d’Achille.'
    ],
    'ms': 'reps_hauteur',
    'v': 1,
    'en': 'Box jump',
    'a': 1,
    'b': 2.8,
    'i': 28
  },
  'deadlift': {
    'g': 154,
    'alt': [
      'sdt_halt',
      'sdt_kb',
      'sdt_elas',
      'sdt_trap',
      'sdt_mach',
      'sdt_suitcase'
    ],
    'v': 1,
    'en': 'Conventional deadlift',
    'sc': 7
  },
  'sdt_trap': {
    'g': 154,
    'alt': ['sdt_halt', 'sdt_kb', 'deadlift', 'sdt_elas', 'sdt_mach', 'rdl'],
    'n': 'Soulevé de terre barre hexagonale',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'ischios'],
    's': ['lombaires', 'trap', 'avant_bras'],
    'o': [10],
    't': [
      'Au centre de la barre, mains au milieu des poignées. Les poignées hautes sont plus faciles.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 1,
    'en': 'Trap bar deadlift',
    'sc': 7,
    'a': 1
  },
  'rdlbarre': {
    'g': 152,
    'alt': [
      'rdl',
      'rdl_kb',
      'rdl_smith',
      'rdl_landmine',
      'rdl_poulie',
      'sdt_jt_halt'
    ],
    'v': 1,
    'en': 'Barbell Romanian deadlift',
    'sc': 7
  },
  'rdl': {
    'g': 152,
    'alt': [
      'rdlbarre',
      'rdl_kb',
      'rdl_smith',
      'sdt_jt',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'v': 1,
    'en': 'Dumbbell Romanian deadlift',
    'sc': 23
  },
  'squat_sm': {
    'g': 156,
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'pendulum', 'goblet'],
    'v': 1,
    'en': 'Smith machine squat',
    'sc': 12
  },
  'squat_avant': {
    'g': 157,
    'alt': [
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_sandbag',
      'squat_zercher',
      'squat_avant_smith',
      'squat_landmine'
    ],
    'n': 'Squat avant',
    'c': 'barre',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [6, 57],
    't': [
      'Barre posée sur l’avant des épaules, tenue du bout des doigts ou bras croisés.',
      'Descends buste droit, puis remonte en poussant les coudes vers le haut.',
      'Si les coudes tombent ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 1,
    'en': 'Front squat',
    'sc': 7,
    'a': 1
  },
  'squat': {
    'g': 156,
    'alt': ['presse', 'presse_m', 'hack', 'pendulum', 'squat_sm', 'goblet'],
    'v': 1,
    'en': 'High-bar back squat',
    'sc': 7
  },
  'goblet': {
    'g': 157,
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'pendulum', 'squat_sm'],
    'v': 1,
    'en': 'Goblet squat',
    'sc': 18
  },
  'goblet_kb': {
    'g': 157,
    'alt': [
      'goblet',
      'squat_sm',
      'air_squat',
      'hack',
      'presse',
      'squat_landmine'
    ],
    'n': 'Squat gobelet kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers'],
    's': ['abdos', 'lombaires'],
    'o': [40],
    't': [
      'Tiens la kettlebell par les côtés de la poignée, contre la poitrine.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 1,
    'en': 'Kettlebell goblet squat',
    'sc': 16,
    'a': 1
  },
  'air_squat': {
    'g': 159,
    'alt': [
      'squat_trx',
      'squat_chaise',
      'hack',
      'presse',
      'goblet_kb',
      'squat_sm'
    ],
    'n': 'Squat sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Pieds à largeur d’épaules, bras tendus devant toi.',
      'Descends en reculant les hanches, puis pousse le sol pour revenir debout.',
      'Garde les talons au sol et guide les genoux dans la direction des pieds.'
    ],
    'v': 1,
    'en': 'Air squat',
    'a': 1
  },
  'squat_saute': {
    'g': 147,
    'alt': ['saut_etoile', 'fente_sautee', 'wall_ball', 'box_step_over'],
    'n': 'Squat sauté',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Quart ou demi-squat, bras qui aident.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 1,
    'en': 'Jump squat',
    'a': 1
  },
  'swing': {
    'g': 162,
    'alt': [
      'swing_halt',
      'rdl',
      'rdlbarre',
      'swing_us',
      'swing_uni',
      'rdl_smith'
    ],
    'n': 'Swing kettlebell russe',
    'c': 'kb',
    'p': ['fessiers', 'ischios'],
    's': ['lombaires', 'abdos', 'avant_bras'],
    'o': [40],
    't': [
      'Kettlebell devant toi au départ, monte à hauteur de poitrine.',
      'Recule les hanches, puis projette-les en avant : la kettlebell monte toute seule.',
      'Les bras ne soulèvent pas et le dos reste plat. Ce n’est pas un squat.'
    ],
    'v': 1,
    'en': 'Russian kettlebell swing',
    'sc': 16,
    'a': 1,
    'b': 1.6,
    'i': 28
  },
  'thruster': {
    'g': 163,
    'alt': [
      'thruster_halt',
      'thruster_kb',
      'thruster_landmine',
      'thruster_sac',
      'squat_curl_press',
      'push_press'
    ],
    'n': 'Thruster barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [6],
    't': [
      'Barre sur l’avant des épaules, prise un peu plus large qu’elles.',
      'Remonte vite du squat et utilise cet élan pour pousser au-dessus de la tête.',
      'Garde les coudes hauts en bas et les talons au sol.'
    ],
    'v': 1,
    'en': 'Barbell thruster',
    'sc': 7,
    'a': 1
  },
  'tirage_h': {
    'g': 167,
    'alt': [
      'tirage_h_elas',
      'austr',
      'austr_trx',
      'rowing_mach_md',
      'rowing_mach_mp',
      'austr_anneaux'
    ],
    'v': 1,
    'en': 'Seated cable row',
    'sc': 2
  },
  'tract_lat': {
    'g': 168,
    'alt': [
      'tractions',
      'tract_ass',
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'neut_lat'
    ],
    'v': 1,
    'en': 'Wide-grip lat pulldown',
    'sc': 2
  },
  'tirage_neutre': {
    'g': 168,
    'alt': [
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'tract_lat',
      'tirage_uni',
      'tract_elas'
    ],
    'n': 'Tirage vertical prise neutre serrée',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [55],
    't': [
      'Poignée serrée, paumes face à face, coudes devant le corps.',
      'Amène la barre vers le haut de la poitrine en descendant les coudes, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'a': 1,
    'v': 1,
    'en': 'Close neutral-grip lat pulldown',
    'h': 1
  },
  'face_pull': {
    'g': 58,
    'alt': [
      'face_pull_elas',
      'face_pull_trx',
      'row',
      'uprightpenche',
      'tirage_h_large',
      'tirage_h_corde'
    ],
    'n': 'Tirage visage à la corde',
    'c': 'machine',
    'p': ['delt_post', 'trap'],
    's': ['coiffe', 'biceps'],
    'o': [55],
    't': [
      'Corde sur une poulie à hauteur du visage ou un peu plus haut, pouces vers toi.',
      'Tire vers le visage en écartant les mains, coudes à hauteur d’épaules.',
      'Recule d’un pas et allège si ton buste part en arrière.'
    ],
    'v': 1,
    'en': 'Face pull',
    'sc': 2,
    'a': 1
  },
  'tract_ass': {
    'g': 169,
    'alt': [
      'tractions',
      'tract_lat',
      'tract_elas',
      'tract_neg',
      'neut_lat',
      'tract_anneaux'
    ],
    'v': 1,
    'en': 'Machine-assisted wide pull-up',
    'sc': 0
  },
  'tract_elas': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tract_neg',
      'tractions',
      'tract_anneaux',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions assistées à l’élastique',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9, 31],
    't': [
      'Passe l’élastique autour de la barre, mets un pied ou un genou dedans et tiens-le en descendant.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 1,
    'en': 'Band-assisted pull-up',
    'a': 1
  },
  'austr': {
    'g': 170,
    'alt': [
      'austr_anneaux',
      'austr_trx',
      'austr_table',
      'rowing_mach_md',
      'rowing_mach_mp',
      'tirage_h'
    ],
    'n': 'Tractions australiennes',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [9],
    't': [
      'Barre à hauteur de taille, talons au sol. Plus la barre est haute, plus c’est facile.',
      'Tire la poitrine vers la barre, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 1,
    'en': 'Inverted row',
    'a': 1
  },
  'tractions': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tract_lat',
      'tract_anneaux',
      'neutres',
      'tract_elas',
      'neut_lat'
    ],
    'v': 1,
    'en': 'Pull-up',
    'sc': 15
  },
  'tract_supi': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tractions',
      'tract_anneaux',
      'neutres',
      'tirage_supi',
      'neut_ass'
    ],
    'n': 'Tractions supination',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['trap', 'avant_bras'],
    'o': [9],
    't': [
      'Paumes vers toi, mains à largeur d’épaules.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 1,
    'en': 'Chin-up',
    'sc': 15,
    'a': 1
  },
  'ecarte_halt': {
    'g': 46,
    'alt': [
      'ecarte_poulie',
      'croise_haut',
      'pecdeck',
      'ecarte_sol',
      'croise_elas',
      'pecdeck_md'
    ],
    'n': 'Écarté couché haltères',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [38, 2],
    't': [
      'Pars bras au-dessus de la poitrine, paumes face à face.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 1,
    'en': 'Dumbbell fly',
    'sc': 23,
    'a': 1
  },
  'laterales': {
    'g': 48,
    'alt': [
      'lat_mach',
      'lat_poulie',
      'lat_elas',
      'lat_mach_md',
      'lat_assis',
      'lat_partielles'
    ],
    'v': 1,
    'en': 'Dumbbell lateral raise',
    'ct': 'libre',
    'sc': 23
  },
  'lat_mach': {
    'g': 48,
    'alt': [
      'laterales',
      'lat_poulie',
      'lat_assis',
      'lat_elas',
      'lat_mach_md',
      'lat_ytw'
    ],
    'n': 'Élévations latérales machine',
    'c': 'machine',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [46],
    't': [
      'Aligne l’axe de la machine avec tes épaules et pousse avec les bras, pas avec les mains.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'v': 1,
    'en': 'Machine lateral raise',
    'sc': 1,
    'a': 1
  },
  'lat_poulie': {
    'g': 48,
    'alt': [
      'lat_mach',
      'laterales',
      'lat_assis',
      'lat_elas',
      'lat_mach_md',
      'lat_ytw'
    ],
    'n': 'Élévations latérales à la poulie basse',
    'c': 'machine',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [55],
    't': [
      'Poulie en bas, câble devant ou derrière toi, main libre sur le montant.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'u': 1,
    'v': 1,
    'en': 'Cable lateral raise',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'power_clean': {
    'g': 50,
    'alt': [
      'clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'hang_clean',
      'clean_kb'
    ],
    'n': 'Épaulé debout',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Barre au-dessus du milieu des pieds, réception genoux légèrement pliés.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 1,
    'en': 'Power clean',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'clean': {
    'g': 50,
    'alt': [
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'hang_clean',
      'clean_kb'
    ],
    'n': 'Épaulé en squat',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Barre au-dessus du milieu des pieds. Reçois-la en squat avant, coudes hauts.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 1,
    'en': 'Squat clean',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'clean_jerk': {
    'g': 49,
    'alt': [
      'long_cycle',
      'clean_jerk_kb',
      'clean_jerk_halt',
      'hang_clean_jerk',
      'clean_press',
      'gto_disque'
    ],
    'n': 'Épaulé-jeté',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Épaulé complet, puis jeté en flexion ou en fente.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 1,
    'en': 'Clean and jerk',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'abd_couche': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_coquillage',
      'abd_debout_mach'
    ],
    'n': 'Abduction couché sur le côté',
    'c': 'lest',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [27],
    't': [
      'Couché sur le côté, jambe du haut tendue, talon légèrement en arrière.',
      'Écarte la jambe lentement, tiens une seconde, reviens en freinant.',
      'Garde le bassin immobile.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Side-lying leg raise',
    'ct': 'un_cote',
    'a': 1
  },
  'appui_anneaux': {
    'g': 3,
    'alt': ['appui', 'appui_rto', 'mu_barre_kip', 'mu_elas', 'mu_transition'],
    'n': 'Appui tendu aux anneaux',
    'c': 'lest',
    'p': ['triceps', 'pec'],
    's': ['trap', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Anneaux près des hanches, bras tendus. Pieds au sol pour débuter.',
      'Pousse vers le bas, épaules loin des oreilles, et respire.',
      'Descends dès que les coudes plient.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Ring support hold',
    'a': 1
  },
  'snatch_kb': {
    'g': 4,
    'alt': [
      'power_snatch',
      'snatch_halt',
      'hang_power_snatch',
      'snatch_halt_squat',
      'clean_sac',
      'snatch_kb2'
    ],
    'n': 'Arraché kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [40],
    't': [
      'Balance entre les jambes, puis perce la main vers le haut pour éviter le choc.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Kettlebell snatch',
    'ct': 'un_cote',
    'sc': 16,
    'a': 1,
    'i': 28
  },
  'hang_power_snatch': {
    'g': 4,
    'alt': [
      'power_snatch',
      'snatch_kb',
      'snatch_halt',
      'snatch',
      'snatch_kb2',
      'snatch_halt_squat'
    ],
    'n': 'Arraché suspendu debout',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Pars debout, barre à mi-cuisse, réception haute.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 2,
    'en': 'Hang power snatch',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'hang_snatch': {
    'g': 4,
    'alt': [
      'snatch',
      'power_snatch',
      'snatch_kb2',
      'snatch_kb',
      'snatch_halt',
      'snatch_halt_squat'
    ],
    'n': 'Arraché suspendu en squat',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Pars debout, barre au-dessus des genoux, réception en squat.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 2,
    'en': 'Hang squat snatch',
    'sc': 7
  },
  'hollow_bas': {
    'g': 78,
    'alt': [
      'roue',
      'hollow',
      'ramene_trx',
      'crunch_mach',
      'crunch_poulie',
      'ramene_ballon'
    ],
    'n': 'Bascule en gainage creux',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Garde la même forme et bascule d’avant en arrière, comme un bateau.',
      'Colle le bas du dos au sol et garde la forme.',
      'Remonte bras et jambes ou plie les genoux si le dos se décolle.'
    ],
    'v': 2,
    'en': 'Hollow rock',
    'a': 1,
    'b': 1.6,
    'i': 28
  },
  'ciseaux': {
    'g': 128,
    'alt': [
      'ciseaux_h',
      'jambes_sol',
      'genoux_chaise',
      'genoux_susp',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Battements de jambes',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': [],
    'o': [27],
    't': [
      'Dos au sol, mains sous le bassin, jambes tendues juste au-dessus du sol.',
      'Fais de petits battements de haut en bas, en respirant.',
      'Remonte les jambes dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Flutter kicks',
    'a': 1,
    'b': 1.2
  },
  'bird_dog': {
    'g': 12,
    'alt': ['planche_inv', 'arch'],
    'n': 'Bird dog',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['abdos', 'delt_lat'],
    'o': [27],
    't': [
      'Mains sous les épaules, genoux sous les hanches.',
      'Tends un bras et la jambe opposée, tiens une seconde, change.',
      'Garde le bassin horizontal et la nuque longue.'
    ],
    'v': 2,
    'en': 'Bird dog',
    'a': 1,
    'b': 5.0,
    'i': 28
  },
  'burpee_barre': {
    'g': 14,
    'alt': ['burpee', 'burpee_halt', 'burpee_long', 'burpee_traction'],
    'n': 'Burpee par-dessus la barre',
    'c': 'lest',
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27, 6],
    't': [
      'Face à la barre, saute par-dessus à deux pieds, puis recommence.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 2,
    'en': 'Bar-facing burpee',
    'a': 1,
    'i': 28
  },
  'burpee_simple': {
    'g': 14,
    'alt': ['sprawl', 'burpee', 'burpee_halt', 'box_step_over'],
    'n': 'Burpee sans pompe ni saut',
    'c': 'lest',
    'p': ['quadris'],
    's': ['pec', 'delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27],
    't': [
      'Debout, pose les mains au sol devant toi.',
      'Recule un pied après l’autre en planche, reviens, redresse-toi.',
      'Garde le ventre serré et avance à ton rythme.'
    ],
    'v': 2,
    'en': 'Up-down',
    'a': 1,
    'b': 3.0,
    'i': 28
  },
  'burpee_box': {
    'g': 14,
    'alt': [
      'burpee',
      'burpee_traction',
      'burpee_halt',
      'burpee_barre',
      'burpee_mu'
    ],
    'n': 'Burpee saut par-dessus la caisse',
    'c': 'lest',
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27, 17],
    't': [
      'Caisse stable, atterris pied entier dessus ou passe directement.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 2,
    'en': 'Burpee box jump-over',
    'a': 1,
    'i': 28
  },
  'bucheron_haut': {
    'g': 135,
    'alt': [
      'rot_mach',
      'rot_elas',
      'bucheron_halt',
      'bucheron_bas',
      'rot_poulie',
      'rot_landmine'
    ],
    'n': 'Bûcheron à la poulie, de haut en bas',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [55],
    't': [
      'Poulie haute, tire vers la hanche opposée.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'u': 1,
    'v': 2,
    'en': 'High-to-low cable woodchop',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'chaise': {
    'g': 16,
    'alt': [
      'presse_bas',
      'squat_landmine',
      'goblet_kb',
      'goblet',
      'hack',
      'squat_sm'
    ],
    'n': 'Chaise contre un mur',
    'c': 'lest',
    'p': ['quadris'],
    's': ['fessiers'],
    'o': [27, 49],
    't': [
      'Dos au mur, descends jusqu’à l’angle droit aux genoux, ou moins bas au début.',
      'Tiens la position en respirant normalement.',
      'Garde les genoux au-dessus des chevilles et n’appuie pas les mains sur les cuisses.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Wall sit',
    'a': 1
  },
  'mob_chat': {
    'g': 95,
    'alt': ['mob_enfant', 'mob_torsion'],
    'n': 'Chat-vache',
    'c': 'lest',
    'p': ['lombaires'],
    's': ['abdos', 'dos'],
    'o': [27],
    't': [
      'À quatre pattes, arrondis le dos, puis creuse-le doucement.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'z': 1,
    'v': 2,
    'en': 'Cat-cow',
    'a': 1
  },
  'abd_coquillage': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_couche',
      'abd_debout_mach'
    ],
    'n': 'Coquillage',
    'c': 'lest',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [27],
    't': [
      'Couché sur le côté, genoux pliés, pieds l’un sur l’autre.',
      'Ouvre le genou du haut, tiens une seconde, referme lentement.',
      'Garde les pieds joints et le bassin immobile.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Clamshell',
    'ct': 'un_cote',
    'a': 1
  },
  'crunch_inv': {
    'g': 24,
    'alt': [
      'crunch_inv_poulie',
      'genoux_poitrine',
      'crunch_inv_decl',
      'crunch_mach',
      'crunch_poulie',
      'roue'
    ],
    'n': 'Crunch inversé',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Dos au sol, genoux au-dessus des hanches, mains à plat.',
      'Enroule le bassin vers la poitrine, puis repose-le lentement.',
      'N’utilise pas l’élan des jambes.'
    ],
    'v': 2,
    'en': 'Reverse crunch',
    'a': 1
  },
  'crunch_oblique': {
    'g': 23,
    'alt': [
      'crunch_oblique_mach',
      'crunch_talons',
      'crunch_susp_oblique',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie'
    ],
    'n': 'Crunch oblique',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos'],
    'o': [27],
    't': [
      'Enroule en diagonale, épaule vers le genou opposé.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 2,
    'en': 'Oblique crunch',
    'a': 1,
    'b': 3.6,
    'i': 28
  },
  'pupitre_halt': {
    'g': 31,
    'alt': [
      'pupitre_ez',
      'pupitre_mach',
      'pupitre_barre',
      'pupitre_poulie',
      'curl_mach',
      'curl_poulie'
    ],
    'n': 'Curl au pupitre haltère',
    'c': 'haltere',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [37, 56],
    't': [
      'Un bras à la fois, l’autre main tient le pupitre.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-arm dumbbell preacher curl',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'pupitre_mach': {
    'g': 31,
    'alt': [
      'pupitre_ez',
      'pupitre_halt',
      'pupitre_barre',
      'pupitre_poulie',
      'curl',
      'curl_poulie'
    ],
    'n': 'Curl au pupitre machine',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [46],
    't': [
      'Ajuste l’assise pour que tout l’arrière du bras repose sur le coussin.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'v': 2,
    'en': 'Machine preacher curl',
    'sc': 1,
    'a': 1
  },
  'concentre': {
    'g': 27,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_poulie',
      'curl_bayesian',
      'curl_elas'
    ],
    'n': 'Curl concentré',
    'c': 'haltere',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [37, 2],
    't': [
      'Assis jambes écartées, arrière du bras contre l’intérieur de la cuisse.',
      'Monte vers l’épaule, serre, puis redescends jusqu’au bras tendu.',
      'La cuisse sert de cale, pas de levier.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Concentration curl',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'curl_alt': {
    'g': 25,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'curl_halt'
    ],
    'n': 'Curl haltères alterné',
    'c': 'haltere',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [38],
    't': [
      'Un bras après l’autre, sans pencher le buste.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'a': 1,
    'b': 3.2,
    'i': 28,
    'v': 2,
    'en': 'Alternating dumbbell curl',
    'h': 1
  },
  'marteau_alt': {
    'g': 30,
    'alt': [
      'marteau',
      'marteau_corde',
      'marteau_croise',
      'marteau_incl',
      'curl_barre',
      'curl_ez'
    ],
    'n': 'Curl marteau alterné',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    'o': [38],
    't': [
      'Haltères le long des cuisses, paumes face à face. Monte un bras après l’autre.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'a': 1,
    'b': 3.2,
    'i': 28,
    'v': 2,
    'en': 'Alternating hammer curl',
    'h': 1
  },
  'marteau_corde': {
    'g': 30,
    'alt': [
      'marteau',
      'marteau_croise',
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_elas'
    ],
    'n': 'Curl marteau à la corde',
    'c': 'machine',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [55],
    't': [
      'Corde sur la poulie basse, coudes collés aux côtes.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'v': 2,
    'en': 'Rope hammer curl',
    'sc': 2,
    'a': 1
  },
  'curl_bayesian': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_elas'],
    'n': 'Curl à la poulie derrière soi',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Dos à la poulie basse, un pas en avant, bras légèrement derrière le corps.',
      'Plie le coude sans l’avancer, puis laisse le bras se tendre.',
      'Garde le buste droit et l’épaule basse.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bayesian cable curl',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'curl_elas': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_poulie'],
    'n': 'Curl élastique',
    'c': 'elastique',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [31],
    't': [
      'Debout sur l’élastique, écarte les pieds pour durcir.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band curl',
    'ct': 'libre'
  },
  'dead_bug': {
    'g': 32,
    'alt': [
      'dead_bug_elas',
      'crunch_mach',
      'crunch_poulie',
      'roue',
      'crunch_inv',
      'crunch'
    ],
    'n': 'Dead bug',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Dos au sol, bras vers le plafond, genoux au-dessus des hanches.',
      'Allonge un bras et la jambe opposée en soufflant, puis reviens et change.',
      'Le bas du dos reste collé au sol : réduis l’amplitude sinon.'
    ],
    'v': 2,
    'en': 'Dead bug',
    'a': 1,
    'b': 5.0,
    'i': 28
  },
  'devils_press': {
    'g': 91,
    'alt': [
      'thruster',
      'man_maker',
      'clean_pull',
      'thruster_kb',
      'sdhp_kb',
      'thruster_halt'
    ],
    'n': 'Devil’s press',
    'c': 'haltere',
    'p': ['fessiers', 'ischios', 'delt_ant'],
    's': ['pec', 'triceps', 'lombaires'],
    'o': [38],
    't': [
      'Poitrine au sol entre les haltères, puis monte-les en balancier au-dessus de la tête.',
      'Enchaîne sans te presser et garde le dos plat à chaque passage au sol.',
      'Haltères à base plate, charge modérée : la technique baisse vite avec la fatigue.'
    ],
    'v': 2,
    'en': "Devil's press",
    'sc': 23,
    'a': 1,
    'b': 4.6,
    'i': 28
  },
  'dips_elas': {
    'g': 42,
    'alt': [
      'dips_ass',
      'dips',
      'dips_neg',
      'dips_mach',
      'dips_mach_md',
      'dips_banc'
    ],
    'n': 'Dips assistés à l’élastique',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [14, 31],
    't': [
      'Accroche l’élastique aux deux barres et pose les genoux ou les pieds dedans.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 2,
    'en': 'Band-assisted dip',
    'a': 1
  },
  'dips_anneaux': {
    'g': 42,
    'alt': [
      'dips_barre_droite',
      'dips',
      'dips_L',
      'dips_ass',
      'dips_anneaux_kip',
      'dips_anneaux_rto'
    ],
    'n': 'Dips aux anneaux',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Stabilise d’abord l’appui, anneaux collés au corps, avant de descendre.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 2,
    'en': 'Ring dip',
    'sc': 15,
    'a': 1
  },
  'dips_tri': {
    'g': 42,
    'alt': [
      'dips_mach',
      'dips_mach_md',
      'dips_ass',
      'dips',
      'dips_barre_droite',
      'dips_anneaux'
    ],
    'n': 'Dips buste droit',
    'c': 'lest',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [14],
    't': [
      'Buste vertical, coudes qui partent vers l’arrière.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'a': 1,
    'v': 2,
    'en': 'Triceps dip',
    'h': 1
  },
  'dips_pec': {
    'g': 42,
    'alt': [
      'dips_ass',
      'dips',
      'dips_barre_droite',
      'dips_anneaux',
      'dips_elas',
      'dips_anneaux_kip'
    ],
    'n': 'Dips buste penché',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [14],
    't': [
      'Penche le buste vers l’avant et laisse les coudes s’écarter un peu.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 2,
    'en': 'Chest dip',
    'sc': 15,
    'a': 1
  },
  'dips_banc': {
    'g': 43,
    'alt': ['dips_mach', 'dips_mach_md', 'dips', 'dips_ass', 'dips_elas'],
    'n': 'Dips sur banc',
    'c': 'lest',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [27, 2],
    't': [
      'Mains au bord d’un banc stable, pieds au sol. Plie les genoux pour rendre l’exercice plus facile.',
      'Descends jusqu’à avoir les coudes à angle droit, fesses tout près du banc, puis repousse.',
      'N’essaie pas de descendre plus bas : les épaules s’ouvrent trop.'
    ],
    'v': 2,
    'en': 'Bench dip',
    'sc': 15,
    'a': 1
  },
  'dips_barre_droite': {
    'g': 42,
    'alt': [
      'dips',
      'dips_anneaux',
      'dips_ass',
      'dips_anneaux_kip',
      'dips_elas',
      'dips_mach'
    ],
    'n': 'Dips à la barre droite',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [9],
    't': [
      'Mains devant toi sur une seule barre, buste légèrement penché, ventre près de la barre.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 2,
    'en': 'Straight bar dip',
    'sc': 15,
    'a': 1
  },
  'dips_mach': {
    'g': 42,
    'alt': ['dips', 'dips_ass', 'dips_mach_md', 'dips_banc'],
    'n': 'Dips à la machine assise',
    'c': 'machine',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [46],
    't': [
      'Attache-toi si la machine a une ceinture et garde le dos contre le dossier.',
      'Pousse les poignées vers le bas jusqu’à tendre les bras, puis laisse-les remonter lentement.',
      'Garde les épaules basses. Limite la remontée si l’avant de l’épaule tire.'
    ],
    'v': 2,
    'en': 'Seated dip machine',
    'r': 'presse à triceps',
    'sc': 1,
    'a': 1
  },
  'floor_halt': {
    'g': 41,
    'alt': [
      'floor_kb',
      'floor_barre',
      'couche',
      'couche_md',
      'couche_mp',
      'floor_kb_pont'
    ],
    'n': 'Développé au sol haltères',
    'c': 'haltere',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [38],
    't': [
      'Assieds-toi, haltères sur les cuisses, puis roule en arrière avec eux.',
      'Descends jusqu’à poser l’arrière des bras au sol, marque l’arrêt, puis repousse.',
      'Pose les coudes en douceur, sans les laisser tomber.'
    ],
    'v': 2,
    'en': 'Dumbbell floor press',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'push_press_halt': {
    'g': 79,
    'alt': [
      'push_press',
      'push_jerk',
      'push_press_kb',
      'push_press_kb2',
      'landmine_push',
      'push_jerk_halt'
    ],
    'n': 'Développé avec impulsion haltères',
    'c': 'haltere',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [38],
    't': [
      'Haltères aux épaules, coudes légèrement devant.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'v': 2,
    'en': 'Dumbbell push press',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'couche_sm': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_md',
      'couche_mp',
      'couche_halt_neutre',
      'couche_large'
    ],
    'n': 'Développé couché Smith machine',
    'c': 'disques',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [66, 2],
    't': [
      'Avance ou recule le banc : la barre doit tomber au milieu de la poitrine. Place les arrêts juste au-dessus du corps.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 2,
    'en': 'Smith machine bench press',
    'sc': 12,
    'a': 1
  },
  'serre_barre': {
    'g': 40,
    'alt': [
      'serre_halt',
      'serre_smith',
      'serre_ez',
      'jm_press',
      'pompe_diamant',
      'floor_halt'
    ],
    'n': 'Développé couché prise serrée',
    'c': 'barre',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [6, 2],
    't': [
      'Mains à largeur d’épaules, barre vers le bas de la poitrine.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'N’approche pas trop les mains : une prise très étroite force sur les poignets.'
    ],
    'v': 2,
    'en': 'Close-grip bench press',
    'sc': 7,
    'a': 1
  },
  'decline_barre': {
    'g': 36,
    'alt': [
      'decline_halt',
      'decline_smith',
      'decline_md',
      'decline_mp',
      'couche_h',
      'pompe'
    ],
    'n': 'Développé décliné barre',
    'c': 'barre',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [6, 3],
    't': [
      'Fais-toi donner la barre : la reprise sur le support est plus difficile dans cette position.',
      'Descends vers le bas de la poitrine, puis pousse à la verticale.',
      'Bloque bien les jambes et ne reste pas longtemps tête en bas entre les séries.'
    ],
    'v': 2,
    'en': 'Decline barbell bench press',
    'sc': 7,
    'a': 1
  },
  'decline_md': {
    'g': 36,
    'alt': [
      'decline_barre',
      'couche',
      'couche_h',
      'decline_halt',
      'decline_smith',
      'decline_mp'
    ],
    'n': 'Développé décliné machine à disques',
    'c': 'disques',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés, poignées au bas de la poitrine au départ.',
      'Pousse vers le bas et l’avant jusqu’à tendre presque les bras, puis reviens en 2 secondes.',
      'Garde le dos contre le dossier et les épaules basses.'
    ],
    'v': 2,
    'en': 'Plate-loaded decline press',
    'ct': 'libre',
    'sc': 12,
    'a': 1
  },
  'incline_po': {
    'g': 37,
    'alt': [
      'incline',
      'incline_h',
      'incline_sm',
      'incline_mp',
      'incline_md',
      'incline_halt_neutre'
    ],
    'v': 2,
    'en': 'Incline cable press',
    'sc': 3
  },
  'landmine_uni': {
    'g': 85,
    'alt': ['landmine_genou', 'pompe_hindoue', 'dips_pec', 'pompe_dive'],
    'n': 'Développé landmine à un bras',
    'c': 'total',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [42],
    't': [
      'Cale l’autre bout de la barre dans un coin ou un support. Pied opposé devant.',
      'Pousse vers le haut et l’avant jusqu’à tendre le bras, puis reviens à l’épaule.',
      'Garde les côtes basses et les hanches face à la barre.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-arm landmine press',
    'ct': 'un_cote',
    'sc': 7,
    'a': 1
  },
  'poulie_press': {
    'g': 34,
    'alt': ['elas_press', 'pompe', 'svend', 'couche', 'couche_h', 'couche_md'],
    'n': 'Développé poitrine debout aux poulies',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant', 'triceps', 'abdos'],
    'o': [55],
    't': [
      'Poulies à hauteur de poitrine, un pied devant l’autre, buste légèrement penché.',
      'Pousse devant toi jusqu’à tendre les bras, puis reviens lentement à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'v': 2,
    'en': 'Standing cable chest press',
    'r': 'développé poitrine à la poulie à un bras',
    'ct': 'libre',
    'sc': 3,
    'a': 1
  },
  'elas_press': {
    'g': 34,
    'alt': ['poulie_press', 'svend', 'couche', 'couche_h', 'couche_md'],
    'n': 'Développé poitrine élastique',
    'c': 'elastique',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [31],
    't': [
      'Passe l’élastique derrière le dos ou fixe-le à hauteur de poitrine, puis avance pour le tendre.',
      'Pousse devant toi jusqu’à tendre les bras, puis reviens lentement à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band chest press'
  },
  'ohp_kb': {
    'g': 38,
    'alt': ['ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_md', 'ohp_mp', 'ohp_sm'],
    'n': 'Développé épaules kettlebell à un bras',
    'c': 'kb',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap', 'obliques'],
    'o': [40],
    't': [
      'Kettlebell contre l’avant-bras, poignet droit, coude sous la main.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'a': 1,
    'v': 2,
    'en': 'Single-arm kettlebell press',
    'h': 1
  },
  'ohp_elas': {
    'g': 38,
    'alt': ['ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_md', 'ohp_mp', 'ohp_sm'],
    'n': 'Développé épaules élastique',
    'c': 'elastique',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [31],
    't': [
      'Bloque l’élastique sous les pieds et vérifie qu’il ne glisse pas.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band overhead press'
  },
  'lomb_mach': {
    'g': 54,
    'alt': [
      'hyper45',
      'ghd_back',
      'superman',
      'hyper90',
      'hyper_ballon',
      'good_elas'
    ],
    'n': 'Extension lombaire machine',
    'c': 'machine',
    'p': ['lombaires'],
    's': ['fessiers'],
    'o': [46],
    't': [
      'Assis au fond du siège, rouleau contre le haut du dos, pieds calés.',
      'Pousse le rouleau en arrière jusqu’à te redresser, puis reviens en freinant.',
      'N’arrive pas en butée et ne te cambre pas à fond.'
    ],
    'v': 2,
    'en': 'Back extension machine',
    'sc': 1,
    'a': 1
  },
  'front_halt': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_incl',
      'front_couche_poulie',
      'front_couche_elas',
      'nuque_corde',
      'tate'
    ],
    'n': 'Extension triceps couché haltères',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [38, 2],
    't': [
      'Paumes face à face, descends de chaque côté de la tête.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 2,
    'en': 'Lying dumbbell triceps extension',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'tri_mach': {
    'g': 56,
    'alt': [
      'tri_barre',
      'tri_corde',
      'tri_elas',
      'nuque_halt',
      'dips_mach',
      'front_ez'
    ],
    'n': 'Extension triceps machine',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [46],
    't': [
      'Aligne les coudes avec l’axe de la machine.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde l’arrière des bras posé sur l’appui.'
    ],
    'v': 2,
    'en': 'Machine triceps extension',
    'sc': 1,
    'a': 1
  },
  'tri_uni': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_barre',
      'tri_corde',
      'dips_mach',
      'nuque_halt'
    ],
    'n': 'Extension triceps à la poulie à un bras',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Poignée simple ou câble nu, un bras à la fois.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-arm triceps pushdown',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'tri_elas': {
    'g': 56,
    'alt': [
      'tri_barre',
      'tri_corde',
      'tri_mach',
      'dips_mach',
      'nuque_halt',
      'front_ez'
    ],
    'n': 'Extension triceps élastique',
    'c': 'elastique',
    'p': ['triceps'],
    's': [],
    'o': [31],
    't': [
      'Élastique fixé en hauteur, coudes serrés.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band triceps pushdown'
  },
  'fente_statique': {
    'g': 59,
    'alt': [
      'fente_corps',
      'fente_arr_corps',
      'fente_arr',
      'fente_smith',
      'fentes',
      'fente_barre'
    ],
    'n': 'Fente statique haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38],
    't': [
      'Pieds déjà en position, descends et monte sur place.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Dumbbell split squat',
    'ct': 'un_cote',
    'sc': 23,
    'a': 1
  },
  'fente_statique_corps': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fentes',
      'fente_corps',
      'fente_smith',
      'fente_arr_corps',
      'fente_barre'
    ],
    'n': 'Fente statique sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27],
    't': [
      'Pieds fixes, main sur un mur au besoin.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bodyweight split squat',
    'r': 'fente tenue immobile',
    'ct': 'un_cote',
    'a': 1
  },
  'fente_arr_corps': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fentes',
      'fente_corps',
      'fente_smith',
      'fente_statique_corps',
      'fente_barre'
    ],
    'n': 'Fentes arrière sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27],
    't': [
      'Recule un pied, touche presque le sol du genou, reviens.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bodyweight reverse lunge',
    'ct': 'un_cote',
    'a': 1
  },
  'fente_barre': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_kb',
      'fente_trx',
      'fente_arr_corps'
    ],
    'n': 'Fentes barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6],
    't': [
      'Barre sur les trapèzes, prise dans un rack, espace libre devant toi.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Barbell lunge',
    'ct': 'un_cote',
    'sc': 7,
    'a': 1
  },
  'bulgares_smith': {
    'g': 60,
    'alt': [
      'bulgares',
      'bulgares_corps',
      'bulgares_kb',
      'bulgares_poulie',
      'bulgares_barre',
      'fente_barre'
    ],
    'n': 'Fentes bulgares Smith machine',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [66, 2],
    't': [
      'Pied avant un peu devant la barre, banc derrière.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Smith machine Bulgarian split squat',
    'ct': 'un_cote',
    'sc': 12,
    'a': 1
  },
  'bulgares_corps': {
    'g': 60,
    'alt': [
      'bulgares',
      'bulgares_smith',
      'fente_arr',
      'bulgares_kb',
      'bulgares_poulie',
      'fente_corps'
    ],
    'n': 'Fentes bulgares sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27, 2],
    't': [
      'Trouve ta distance : tibia avant presque vertical en bas.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bodyweight Bulgarian split squat',
    'ct': 'un_cote',
    'a': 1
  },
  'fente_lat': {
    'g': 62,
    'alt': [
      'fente_lat_halt',
      'fente_glisse',
      'fente_arr',
      'fente_corps',
      'fente_smith',
      'bulgares_corps'
    ],
    'n': 'Fentes latérales',
    'c': 'lest',
    'p': ['quadris', 'adducteurs', 'fessiers'],
    's': ['moyen_fessier'],
    'o': [27],
    't': [
      'Grand pas de côté, l’autre jambe reste tendue.',
      'Assieds-toi sur la jambe pliée, puis repousse pour revenir au centre.',
      'Garde les deux pieds à plat et le dos droit.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Lateral lunge',
    'ct': 'un_cote',
    'sc': 15,
    'a': 1
  },
  'marchees_corps': {
    'g': 63,
    'alt': [
      'marchees_halt',
      'marchees_sac',
      'marchees_barre',
      'fente_arr',
      'fente_corps',
      'fente_smith'
    ],
    'n': 'Fentes marchées sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27],
    't': [
      'Mains sur les hanches ou bras libres.',
      'Fais un grand pas, descends, puis avance directement l’autre jambe.',
      'Stabilise chaque pas avant de faire le suivant.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bodyweight walking lunge',
    'a': 1,
    'b': 2.8
  },
  'fente_sautee': {
    'g': 147,
    'alt': [
      'squat_saute',
      'saut_genoux',
      'squat_saute_leste',
      'box_step_over',
      'saut_trap',
      'wall_ball'
    ],
    'n': 'Fentes sautées',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'En fente, saute et change de jambe en l’air.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 2,
    'en': 'Jumping lunge',
    'a': 1,
    'b': 1.9,
    'i': 28
  },
  'flex_lat': {
    'g': 65,
    'alt': [
      'flex_lat_banc',
      'flex_lat_poulie',
      'flex_lat_barre',
      'crunch_oblique',
      'laterale_dyn',
      'pallof'
    ],
    'n': 'Flexion latérale haltère',
    'c': 'haltere',
    'p': ['obliques'],
    's': ['lombaires'],
    'o': [37],
    't': [
      'Un seul haltère : deux se compensent et annulent l’effort.',
      'Penche-toi droit sur le côté, puis remonte avec les obliques.',
      'Ne pars ni en avant ni en arrière.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Dumbbell side bend',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'hollow': {
    'g': 78,
    'alt': [
      'hollow_bas',
      'roue',
      'planche',
      'planche_trx',
      'ramene_trx',
      'crunch_mach'
    ],
    'n': 'Gainage creux',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Bras derrière la tête, jambes tendues à 20 ou 30 cm du sol.',
      'Colle le bas du dos au sol et garde la forme.',
      'Remonte bras et jambes ou plie les genoux si le dos se décolle.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Hollow body hold',
    'a': 1
  },
  'mob_wgs': {
    'g': 97,
    'alt': ['mob_balancier', 'mob_flechisseurs', 'rouleau_fessier'],
    'n': 'Grande fente avec rotation',
    'c': 'lest',
    'p': ['flechisseurs_hanche', 'fessiers'],
    's': ['ischios', 'obliques'],
    'o': [27],
    't': [
      'Grande fente, main au sol à l’intérieur du pied avant.',
      'Tourne le buste et lève l’autre bras vers le plafond, puis repose la main. Change de côté ensuite.',
      'Mouvement lent, jambe arrière active.'
    ],
    'u': 1,
    'z': 1,
    'v': 2,
    'en': "World's greatest stretch",
    'ct': 'un_cote',
    'a': 1,
    'i': 28
  },
  'corde': {
    'g': 19,
    'alt': [
      'corde_sans',
      'tract_supi',
      'corde_L',
      'tract_kip',
      'tirage_supi',
      'tract_ass'
    ],
    'n': 'Grimper de corde',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['avant_bras', 'abdos'],
    'o': [24],
    't': [
      'Bloque la corde entre les pieds, pousse sur les jambes, puis avance les mains.',
      'Monte une main après l’autre, puis redescends main sous main.',
      'Ne glisse jamais sur la corde : brûlures assurées.'
    ],
    'v': 2,
    'en': 'Rope climb',
    'a': 1,
    'i': 28
  },
  'shrug_barre': {
    'g': 76,
    'alt': [
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_poulie',
      'shrug_incl'
    ],
    'n': 'Haussements barre',
    'c': 'barre',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Barre devant les cuisses, prise à largeur d’épaules.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 2,
    'en': 'Barbell shrug',
    'sc': 7,
    'a': 1
  },
  'shrug_halt': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_dos',
      'shrug_poulie'
    ],
    'n': 'Haussements haltères',
    'c': 'haltere',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [38],
    't': [
      'Haltères le long du corps, regard droit devant.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 2,
    'en': 'Dumbbell shrug',
    'sc': 23,
    'a': 1
  },
  'hip_thrust_halt': {
    'g': 77,
    'alt': [
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_smith',
      'hip_thrust_elas',
      'pont',
      'hip_thrust_uni'
    ],
    'n': 'Hip thrust haltère',
    'c': 'haltere',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [37, 2],
    't': [
      'Haltère posé sur le bassin, tenu à deux mains.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'v': 2,
    'en': 'Dumbbell hip thrust',
    'sc': 18,
    'a': 1
  },
  'split_jerk': {
    'g': 79,
    'alt': [
      'push_jerk_halt',
      'push_press_halt',
      'push_jerk',
      'jerk_kb',
      'jerk_kb2',
      'push_press'
    ],
    'n': 'Jeté en fente',
    'c': 'barre',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [6],
    't': [
      'Réception un pied devant, un pied derrière. Ramène d’abord le pied avant.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la barre au-dessus de la tête, pas devant.'
    ],
    'v': 2,
    'en': 'Split jerk',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'push_jerk': {
    'g': 79,
    'alt': [
      'push_jerk_halt',
      'push_press_halt',
      'split_jerk',
      'jerk_kb',
      'jerk_kb2',
      'push_press'
    ],
    'n': 'Jeté en flexion',
    'c': 'barre',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [6],
    't': [
      'Après la poussée, replie les genoux pour passer sous la barre.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la barre au-dessus de la tête, pas devant.'
    ],
    'v': 2,
    'en': 'Push jerk',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'kick_f_mach': {
    'g': 82,
    'alt': ['kick_f_poulie', 'kick_f_sol', 'kick_f_elas', 'kick_f_md'],
    'n': 'Kickback fessier machine',
    'c': 'machine',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [46],
    't': [
      'Pied au centre de la plaque, buste appuyé, ventre serré.',
      'Pousse la jambe vers l’arrière, serre le fessier, reviens lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Glute kickback machine',
    'r': 'machine multi-hanches',
    'ct': 'un_cote',
    'sc': 1,
    'a': 1
  },
  'kick_f_sol': {
    'g': 82,
    'alt': ['kick_f_poulie', 'kick_f_mach', 'kick_f_elas', 'kick_f_md'],
    'n': 'Kickback fessier à quatre pattes',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'À quatre pattes, genou plié à angle droit, semelle vers le plafond.',
      'Pousse le talon vers le plafond, serre le fessier, puis redescends lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Donkey kick',
    'ct': 'un_cote',
    'a': 1
  },
  'slam': {
    'g': 84,
    'alt': ['lancer_touche', 'slam_lat'],
    'n': 'Lancer de ballon au sol',
    'c': 'total',
    'p': ['dos', 'abdos'],
    's': ['delt_ant', 'triceps'],
    'o': [65],
    't': [
      'Ballon au-dessus de la tête, projette-le devant tes pieds.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'v': 2,
    'en': 'Ball slam',
    'sc': 19,
    'a': 1,
    'b': 2.4,
    'i': 28
  },
  'legext_uni': {
    'g': 90,
    'alt': ['legext', 'legext_elas', 'legext_md', 'nordic_inv'],
    'n': 'Leg extension à une jambe',
    'c': 'machine',
    'p': ['quadris'],
    'o': [46],
    't': [
      'Une jambe à la fois, même réglage des deux côtés.',
      'Tends les jambes, tiens une seconde, redescends en 2 à 3 secondes.',
      'Garde les fesses sur le siège et ne lance pas la charge.'
    ],
    'u': 1,
    'a': 1,
    'v': 2,
    'en': 'Single-leg extension',
    'h': 1
  },
  'mollets_smith': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets_corps',
      'mollets',
      'mollets_halt',
      'mollets_corps_uni',
      'mollets_ane'
    ],
    'n': 'Mollets Smith machine',
    'c': 'disques',
    'p': ['mollets'],
    's': [],
    'o': [66],
    't': [
      'Cale sous l’avant des pieds, barre sur les trapèzes.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ],
    'v': 2,
    'en': 'Smith machine calf raise',
    'sc': 12,
    'a': 1
  },
  'mollets': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets_as',
      'mollets_corps',
      'mollets_smith',
      'mollets_halt',
      'mollets_corps_uni'
    ],
    'v': 2,
    'en': 'Standing barbell calf raise',
    'sc': 7
  },
  'mollets_halt': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets_corps',
      'mollets_corps_uni',
      'mollets',
      'mollets_smith',
      'mollets_ane'
    ],
    'n': 'Mollets haltère à une jambe',
    'c': 'haltere',
    'p': ['mollets'],
    's': [],
    'o': [37],
    't': [
      'Haltère du côté de la jambe qui travaille, main libre sur un appui.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-leg dumbbell calf raise',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'mollets_corps_uni': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets_halt',
      'mollets',
      'mollets_smith',
      'mollets_corps',
      'mollets_ane'
    ],
    'n': 'Mollets sans charge à une jambe',
    'c': 'lest',
    'p': ['mollets'],
    's': [],
    'o': [27],
    't': [
      'Une jambe sur la marche, l’autre croisée derrière.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-leg bodyweight calf raise',
    'ct': 'un_cote',
    'a': 1
  },
  'mollets_presse': {
    'g': 101,
    'alt': [
      'mollets_horiz',
      'mollets_corps',
      'mollets',
      'mollets_smith',
      'mollets_as',
      'mollets_halt'
    ],
    'n': 'Mollets à la presse',
    'c': 'disques',
    'p': ['mollets'],
    's': [],
    'o': [45],
    't': [
      'Avant des pieds sur le bord bas, jambes presque tendues.',
      'Pousse la plateforme avec l’avant des pieds, puis laisse revenir les orteils vers toi.',
      'Garde les sécurités en place et les pieds bien accrochés.'
    ],
    'v': 2,
    'en': 'Leg press calf raise',
    'ct': 'libre',
    'sc': 12,
    'a': 1
  },
  'wall_walk': {
    'g': 104,
    'alt': ['marche_mains', 'atr_dos', 'press_epaules'],
    'n': 'Montée au mur',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['abdos', 'triceps'],
    'o': [27, 49],
    't': [
      'À plat ventre, pieds contre le mur, mains sous les épaules.',
      'Recule les mains vers le mur pendant que les pieds montent, puis redescends par le même chemin.',
      'Ventre serré, arrête-toi à mi-hauteur si le dos se creuse.'
    ],
    'v': 2,
    'en': 'Wall walk',
    'a': 1,
    'i': 28
  },
  'montees_genoux': {
    'g': 80,
    'alt': ['velo', 'velo_erg', 'velo_air'],
    'n': 'Montées de genoux',
    'c': 'lest',
    'p': ['flechisseurs_hanche', 'quadris'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Cours sur place, genoux à hauteur de hanches.',
      'Garde un rythme régulier et des appuis légers.',
      'Genoux souples à chaque contact.'
    ],
    'd': 1,
    'v': 2,
    'en': 'High knees',
    'a': 1,
    'b': 0.8
  },
  'step_halt': {
    'g': 103,
    'alt': [
      'step_corps',
      'step_down',
      'step_barre',
      'fente_arr',
      'marchees_halt',
      'fente_smith'
    ],
    'n': 'Montées sur banc haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38, 17],
    't': [
      'Haltères le long du corps, support stable.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Dumbbell step-up',
    'ct': 'un_cote',
    'sc': 23,
    'a': 1
  },
  'step_corps': {
    'g': 103,
    'alt': [
      'step_halt',
      'marchees_halt',
      'step_down',
      'step_lat',
      'step_barre',
      'fente_smith'
    ],
    'n': 'Montées sur caisse sans charge',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27, 17],
    't': [
      'Caisse à hauteur de genou au plus, pied entier dessus.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Bodyweight step-up',
    'ct': 'un_cote',
    'a': 1
  },
  'mu_anneaux_kip': {
    'g': 106,
    'alt': [
      'mu_barre',
      'mu_barre_kip',
      'mu_anneaux',
      'mu_transition',
      'planche_inversee_fig',
      'appui'
    ],
    'n': 'Muscle-up aux anneaux avec élan',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Coup de hanches puis bascule rapide, anneaux près du corps.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 2,
    'en': 'Kipping ring muscle-up'
  },
  'mu_barre_kip': {
    'g': 106,
    'alt': [
      'mu_anneaux_kip',
      'mu_anneaux',
      'mu_elas',
      'mu_neg',
      'appui',
      'planche_inversee_fig'
    ],
    'n': 'Muscle-up à la barre avec élan',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [9],
    't': [
      'Balance le corps, amène les hanches vers la barre, puis bascule le buste dessus.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 2,
    'en': 'Kipping bar muscle-up',
    'a': 1,
    'b': 2.8,
    'i': 28
  },
  'nordic': {
    'g': 107,
    'alt': [
      'ghr',
      'nordic_ass',
      'legcurl_glisse',
      'legcurl_swiss',
      'legcurl_trx',
      'legcurl'
    ],
    'n': 'Nordic curl',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [67],
    't': [
      'Genoux sur un coussin, chevilles solidement bloquées, mains prêtes à te rattraper.',
      'Descends d’un bloc le plus lentement possible, puis remonte.',
      'Ne casse pas aux hanches. Peu de reps au début : courbatures fortes.'
    ],
    'v': 2,
    'en': 'Nordic hamstring curl',
    'a': 1
  },
  'oiseau_poulies_h': {
    'g': 109,
    'alt': [
      'oiseau',
      'oiseau_debout',
      'oiseau_elas',
      'oiseau_trx',
      'reverse_pec',
      'oiseau_poulie'
    ],
    'n': 'Oiseau aux poulies hautes croisées',
    'c': 'machine',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [55],
    't': [
      'Entre deux poulies hautes, prends chaque câble avec la main opposée.',
      'Ouvre les bras sur les côtés, puis reviens en freinant.',
      'Garde les bras presque tendus et le buste droit.'
    ],
    'v': 2,
    'en': 'Standing cable reverse fly',
    'ct': 'libre',
    'sc': 3,
    'a': 1
  },
  'oiseau_incl': {
    'g': 109,
    'alt': [
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau',
      'oiseau_debout',
      'oiseau_poulie',
      'oiseau_trx'
    ],
    'n': 'Oiseau couché sur banc incliné',
    'c': 'haltere',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [38, 4],
    't': [
      'Poitrine posée sur le banc : le dos ne peut plus tricher.',
      'Ouvre les bras sur les côtés jusqu’à hauteur du dos, puis redescends lentement.',
      'Garde le buste immobile et la nuque longue : pas d’élan.'
    ],
    'v': 2,
    'en': 'Chest-supported reverse fly',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'oiseau_debout': {
    'g': 109,
    'alt': [
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau',
      'oiseau_incl',
      'oiseau_poulie',
      'oiseau_trx'
    ],
    'n': 'Oiseau debout buste penché',
    'c': 'haltere',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [38],
    't': [
      'Recule les hanches, dos plat, genoux souples.',
      'Ouvre les bras sur les côtés jusqu’à hauteur du dos, puis redescends lentement.',
      'Garde le buste immobile et la nuque longue : pas d’élan.'
    ],
    'v': 2,
    'en': 'Bent-over reverse fly',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'pallof': {
    'g': 110,
    'alt': [
      'pallof_elas',
      'pallof_genou',
      'bicyclette',
      'crunch_mach',
      'flex_lat',
      'crunch'
    ],
    'n': 'Pallof press à la poulie',
    'c': 'machine',
    'p': ['obliques', 'abdos'],
    's': [],
    'o': [55],
    't': [
      'Poulie à hauteur de poitrine, de profil, pieds à largeur d’épaules.',
      'Tends les bras, tiens deux secondes, ramène les mains.',
      'Le buste ne tourne pas : rapproche-toi de la machine si tu cèdes.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Pallof press',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'pallof_elas': {
    'g': 110,
    'alt': [
      'pallof',
      'pallof_genou',
      'bicyclette',
      'crunch_mach',
      'flex_lat',
      'crunch'
    ],
    'n': 'Pallof press élastique',
    'c': 'elastique',
    'p': ['obliques', 'abdos'],
    's': [],
    'o': [31],
    't': [
      'Élastique fixé à hauteur de poitrine, un pas de côté pour le tendre.',
      'Tends les bras, tiens deux secondes, ramène les mains.',
      'Le buste ne tourne pas : rapproche-toi du point d’attache si tu cèdes.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 2,
    'en': 'Band Pallof press',
    'ct': 'un_cote'
  },
  'abd_marche': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_coquillage',
      'abd_couche',
      'abd_poulie',
      'abd_debout_mach',
      'abd_coquillage_elas'
    ],
    'n': 'Pas latéraux élastique',
    'c': 'lest',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [31],
    't': [
      'Élastique au-dessus des genoux, demi-squat, dos droit.',
      'Fais des petits pas de côté sans laisser l’élastique se détendre.',
      'Garde les pieds parallèles et les genoux ouverts.'
    ],
    'v': 2,
    'en': 'Banded lateral walk',
    'a': 1,
    'b': 2.8,
    'i': 28
  },
  'box_step_over': {
    'g': 143,
    'alt': [
      'box_jump',
      'box_over',
      'wall_ball',
      'haies',
      'saut_trap',
      'squat_saute_leste'
    ],
    'n': 'Passage de caisse haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [38, 17],
    't': [
      'Haltères le long du corps, face à une caisse stable.',
      'Monte, traverse et redescends de l’autre côté.',
      'Pose tout le pied sur la caisse.'
    ],
    'v': 2,
    'en': 'Dumbbell box step-over',
    'sc': 23,
    'a': 1,
    'i': 28
  },
  'mob_passage': {
    'g': 96,
    'alt': ['mob_cercles', 'mob_pec'],
    'n': 'Passages d’épaules au bâton',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['coiffe', 'dos'],
    'o': [15],
    't': [
      'Bâton tenu très large, passe-le devant puis derrière, bras tendus.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'z': 1,
    'v': 2,
    'en': 'Shoulder dislocates',
    'a': 1
  },
  'pendulum': {
    'g': 111,
    'alt': ['squat', 'presse', 'presse_m', 'hack', 'squat_sm', 'goblet'],
    'v': 2,
    'en': 'Pendulum squat',
    'sc': 12
  },
  'ttb': {
    'g': 129,
    'alt': [
      'jambes_susp',
      'ttb_kip',
      'jambes_chaise',
      'ttr',
      'genoux_chaise',
      'situp_ghd'
    ],
    'n': 'Pieds à la barre',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [9],
    't': [
      'Appuie sur la barre bras tendus et monte les pieds jusqu’à elle.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 2,
    'en': 'Toes-to-bar',
    'a': 1,
    'i': 28
  },
  'ttb_kip': {
    'g': 129,
    'alt': [
      'jambes_susp',
      'ttb',
      'jambes_chaise',
      'ttr',
      'genoux_chaise',
      'situp_ghd'
    ],
    'n': 'Pieds à la barre avec élan',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [9],
    't': [
      'Suspendu, prends un petit balancement depuis les épaules.',
      'Monte les pieds jusqu’à la barre, puis ramène-les vite vers l’arrière pour relancer l’élan.',
      'Garde un balancement régulier. Arrête si tu perds le rythme.'
    ],
    'v': 2,
    'en': 'Kipping toes-to-bar',
    'a': 1,
    'b': 2.1,
    'i': 28
  },
  'pistol': {
    'g': 112,
    'alt': [
      'pistol_ass',
      'pistol_smith',
      'pistol_kb',
      'crevette',
      'pistol_box',
      'squat'
    ],
    'n': 'Pistol squat',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Jambe libre tendue devant, bras devant pour l’équilibre.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Pistol squat',
    'ct': 'un_cote',
    'sc': 15,
    'a': 1
  },
  'planche_haute': {
    'g': 70,
    'alt': [
      'planche',
      'planche_genoux',
      'planche_trx',
      'planche_ballon',
      'planche_scie',
      'crunch_mach'
    ],
    'n': 'Planche bras tendus',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Mains sous les épaules, bras tendus.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 2,
    'en': 'High plank',
    'a': 1
  },
  'pompe_mur': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'n': 'Pompes contre un mur',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Mains au mur à hauteur de poitrine, pieds à un grand pas.',
      'Approche la poitrine du mur, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 2,
    'en': 'Wall push-up',
    'a': 1
  },
  'pompe_diamant': {
    'g': 115,
    'alt': [
      'pompe_serree',
      'pompe_anneaux',
      'pompe_trx',
      'pompe_poignees',
      'pompe',
      'pompe_medball'
    ],
    'v': 2,
    'en': 'Diamond push-up'
  },
  'hspu_mur': {
    'g': 116,
    'alt': [
      'hspu_kip',
      'hspu_def',
      'hspu_anneaux',
      'hspu_kip_def',
      'hspu_neg',
      'ohp'
    ],
    'n': 'Pompes en équilibre au mur',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [27, 49],
    't': [
      'Dos au mur, mains à une vingtaine de centimètres du mur, à largeur d’épaules.',
      'Descends la tête en contrôle, devant les mains, puis repousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 2,
    'en': 'Wall handstand push-up',
    'a': 1
  },
  'hspu_kip': {
    'g': 116,
    'alt': [
      'hspu_mur',
      'hspu_def',
      'hspu_anneaux',
      'hspu_kip_def',
      'hspu_neg',
      'ohp'
    ],
    'n': 'Pompes en équilibre avec élan',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [27, 49],
    't': [
      'Descends la tête en contrôle sur un tapis, devant les mains. Maîtrise d’abord la version stricte.',
      'Ramène les genoux vers la poitrine, lance les jambes vers le haut et pousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 2,
    'en': 'Kipping handstand push-up',
    'a': 1,
    'b': 2.8,
    'i': 28
  },
  'pompe_relachee': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_anneaux',
      'pompe_trx',
      'pompe_poignees',
      'couche'
    ],
    'n': 'Pompes mains décollées',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'En bas, pose la poitrine et décolle les mains un instant, puis repousse d’un bloc.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 2,
    'en': 'Hand-release push-up',
    'a': 1
  },
  'pompe_large': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'v': 2,
    'en': 'Wide push-up'
  },
  'pompe_decl': {
    'g': 115,
    'alt': [
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe',
      'pompe_genoux',
      'pompe_medball'
    ],
    'v': 2,
    'en': 'Decline push-up'
  },
  'pike': {
    'g': 118,
    'alt': ['pike_sur', 'ohp', 'ohp_ar', 'hspu_mur', 'ohp_ba', 'ohp_h'],
    'n': 'Pompes piquées',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap'],
    'o': [27],
    't': [
      'Pieds rapprochés des mains, talons décollés.',
      'Descends la tête devant les mains, en triangle avec elles, puis repousse.',
      'Garde les fesses hautes : si le corps s’aplatit, c’est une pompe classique.'
    ],
    'v': 2,
    'en': 'Pike push-up',
    'a': 1
  },
  'pont_uni': {
    'g': 120,
    'alt': [
      'pont',
      'pont_barre',
      'pont_ballon',
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_halt'
    ],
    'n': 'Pont fessier à une jambe',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Une jambe tendue ou genou à la poitrine, bassin horizontal.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-leg glute bridge',
    'ct': 'un_cote',
    'a': 1
  },
  'vup': {
    'g': 174,
    'alt': [
      'vup_ballon',
      'genoux_susp',
      'vup_groupe',
      'vup_uni',
      'situp_decl',
      'jambes_susp'
    ],
    'n': 'Portefeuille',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Corps tendu, bras derrière la tête au départ.',
      'Monte ensemble buste et jambes, touche tes pieds, redescends sans te relâcher.',
      'Plie les genoux si le bas du dos se creuse.'
    ],
    'v': 2,
    'en': 'V-up',
    'a': 1
  },
  'vup_groupe': {
    'g': 174,
    'alt': [
      'vup_banc',
      'vup',
      'genoux_chaise',
      'vup_ballon',
      'genoux_susp',
      'situp_decl'
    ],
    'n': 'Portefeuille groupé',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Corps tendu, bras derrière la tête au départ.',
      'Monte ensemble le buste et les genoux jusqu’à les rapprocher, puis redescends sans te relâcher.',
      'Plie les genoux si le bas du dos se creuse.'
    ],
    'v': 2,
    'en': 'Tuck-up',
    'a': 1
  },
  'croise_bas': {
    'g': 121,
    'alt': [
      'croise_haut',
      'croise_milieu',
      'croise_elas',
      'ecarte_incl',
      'frontales',
      'pecdeck'
    ],
    'n': 'Poulies vis-à-vis, de bas en haut',
    'c': 'machine',
    'p': ['pec', 'delt_ant'],
    's': [],
    'o': [55],
    't': [
      'Poulies en bas, mains qui montent jusqu’à hauteur des yeux.',
      'Ramène les mains devant toi, coudes légèrement pliés, puis reviens sans te faire tirer en arrière.',
      'Bouge les bras, pas le buste.'
    ],
    'v': 2,
    'en': 'Low-to-high cable crossover',
    'ct': 'libre',
    'sc': 3,
    'a': 1
  },
  'presse_uni': {
    'g': 122,
    'alt': [
      'presse',
      'presse_m',
      'air_squat',
      'squat_sm',
      'goblet',
      'goblet_kb'
    ],
    'n': 'Presse à une jambe',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [45],
    't': [
      'Un pied au centre de la plateforme, l’autre au sol. Commence avec moins de la moitié de la charge habituelle.',
      'Descends tant que le bas du dos reste sur le siège, puis pousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ],
    'u': 1,
    'a': 1,
    'v': 2,
    'en': 'Single-leg press',
    'h': 1
  },
  'pullover_halt': {
    'g': 126,
    'alt': [
      'pullover_ez',
      'pullover_barre',
      'pullover_mach',
      'pullover_poulie',
      'croise_haut',
      'pecdeck'
    ],
    'n': 'Pull-over haltère',
    'c': 'haltere',
    'p': ['dos', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [37, 2],
    't': [
      'Tiens l’haltère à deux mains, paumes sous le plateau du haut. Vérifie qu’il est bien vissé.',
      'Descends derrière la tête tant que le bas du dos reste en place, puis reviens au-dessus de la poitrine.',
      'Garde les côtes basses et l’angle des coudes fixe.'
    ],
    'v': 2,
    'en': 'Dumbbell pullover',
    'sc': 18,
    'a': 1
  },
  'tgu': {
    'g': 130,
    'alt': [
      'tgu_halt',
      'tgu_demi',
      'lezard',
      'ours',
      'ours_sled',
      'porte_avant'
    ],
    'n': 'Relevé turc kettlebell',
    'c': 'kb',
    'p': ['delt_ant', 'abdos', 'fessiers'],
    's': ['obliques', 'quadris', 'coiffe'],
    'o': [40],
    't': [
      'Kettlebell prise à deux mains au sol, genou plié du même côté.',
      'Monte étape par étape : coude, main, bassin, genou, debout. Redescends en sens inverse.',
      'Regarde la charge et garde le bras vertical. Apprends sans poids.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Turkish get-up',
    'ct': 'un_cote',
    'sc': 16,
    'a': 1,
    'i': 28
  },
  'situp_ghd': {
    'g': 127,
    'alt': [
      'situp',
      'situp_decl',
      'situp_janda',
      'jambes_susp',
      'situp_leste',
      'ttb'
    ],
    'n': 'Relevés de buste au GHD',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [33],
    't': [
      'Règle l’appui sous les cuisses. Très peu de reps au début, l’effort est intense.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 2,
    'en': 'GHD sit-up',
    'a': 1
  },
  'situp_decl': {
    'g': 127,
    'alt': [
      'situp',
      'situp_abmat',
      'situp_ghd',
      'situp_leste',
      'genoux_susp',
      'situp_presse'
    ],
    'n': 'Relevés de buste banc décliné',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [3],
    't': [
      'Chevilles calées, inclinaison faible au début.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 2,
    'en': 'Decline sit-up',
    'sc': 15,
    'a': 1
  },
  'situp_abmat': {
    'g': 127,
    'alt': [
      'situp',
      'situp_decl',
      'situp_medball',
      'situp_papillon',
      'situp_leste',
      'genoux_chaise'
    ],
    'n': 'Relevés de buste sur coussin',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27, 0],
    't': [
      'Coussin dans le creux du dos, plantes de pieds jointes ou pieds calés.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 2,
    'en': 'AbMat sit-up',
    'a': 1
  },
  'jambes_chaise': {
    'g': 129,
    'alt': [
      'genoux_susp',
      'jambes_susp',
      'genoux_chaise',
      'situp_decl',
      'ttr',
      'vup'
    ],
    'n': 'Relevés de jambes à la chaise romaine',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [21],
    't': [
      'Avant-bras sur les appuis, jambes tendues jusqu’à l’horizontale.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 2,
    'en': "Captain's chair leg raise",
    'sc': 15,
    'a': 1
  },
  'rot_mach': {
    'g': 135,
    'alt': [
      'bucheron_haut',
      'bucheron_bas',
      'rot_elas',
      'bucheron_halt',
      'rot_landmine',
      'russe'
    ],
    'n': 'Rotation du buste machine',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [46],
    't': [
      'Assis dos droit, genoux calés, règle l’angle de départ.',
      'Tourne le buste lentement, puis reviens en freinant.',
      'Charge modérée, sans forcer en fin d’amplitude.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Torso rotation machine',
    'ct': 'un_cote',
    'sc': 1,
    'a': 1
  },
  'rowing_pendlay': {
    'g': 138,
    'alt': [
      'rowing_halt2',
      'rowing_barre',
      'rowing_elas',
      'rowing_gorille',
      'rowing_kb2',
      'rowing_trap'
    ],
    'n': 'Rowing Pendlay',
    'c': 'barre',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [6],
    't': [
      'Buste parallèle au sol, barre posée au sol au départ de chaque répétition.',
      'Arrache la barre du sol d’un coup sec, avec le dos et les bras, jusqu’au bas de la poitrine. Repose-la et marque un arrêt.',
      'L’élan vient de la vitesse du tirage, pas du buste : si tu te redresses, allège.'
    ],
    'v': 2,
    'en': 'Pendlay row',
    'sc': 7,
    'a': 1,
    'b': 2.2,
    'i': 21
  },
  'row': {
    'g': 138,
    'alt': [
      'uprightpenche',
      'face_pull',
      'tirage_h_large',
      'face_pull_elas',
      'face_pull_trx'
    ],
    'v': 2,
    'en': 'Wide-grip barbell row',
    'sc': 7
  },
  'rowing_elas': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_smith',
      'rowing_halt2',
      'rowing_pendlay',
      'rowing_gorille',
      'rowing_kb2'
    ],
    'n': 'Rowing buste penché élastique',
    'c': 'elastique',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [31],
    't': [
      'Debout sur l’élastique, buste penché avant de tirer.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Bent-over band row'
  },
  'rowing_halt2': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_pendlay',
      'rowing_elas',
      'rowing_gorille',
      'rowing_kb2',
      'rowing_trap'
    ],
    'n': 'Rowing deux haltères buste penché',
    'c': 'haltere',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [38],
    't': [
      'Haltères face à face, tire vers les hanches.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 2,
    'en': 'Bent-over dumbbell row',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'uprightpenche': {
    'g': 138,
    'alt': [
      'row',
      'face_pull',
      'tirage_h_large',
      'face_pull_elas',
      'face_pull_trx'
    ],
    'v': 2,
    'en': 'Bent-over dumbbell rear-delt row',
    'sc': 23
  },
  'rowing_incl_halt': {
    'g': 139,
    'alt': [
      'rowing_mach_md',
      'rowing_mach_mp',
      'austr',
      'austr_trx',
      'rowing_seal',
      'tirage_h'
    ],
    'n': 'Rowing haltères sur banc incliné',
    'c': 'haltere',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [38, 4],
    't': [
      'Dossier à 30 ou 45°, allonge-toi sur le ventre, menton au-dessus du bord.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 2,
    'en': 'Chest-supported dumbbell row',
    'ct': 'libre',
    'sc': 23,
    'a': 1
  },
  'rowing_high_md': {
    'g': 139,
    'alt': [
      'rowing_incl_halt',
      'rowing_low_md',
      'rowing_halt',
      'rowing_mach_md',
      'rowing_elas',
      'rowing_barre'
    ],
    'n': 'Rowing haut machine à disques',
    'c': 'disques',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [45],
    't': [
      'Attrape les poignées hautes et tire vers le bas et l’arrière.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 2,
    'en': 'Plate-loaded high row',
    'ct': 'libre',
    'sc': 12,
    'a': 1
  },
  'menton_barre': {
    'g': 140,
    'alt': [
      'upright',
      'menton_poulie',
      'menton_elas',
      'menton_kb',
      'menton_smith',
      'menton_ez'
    ],
    'n': 'Rowing menton barre',
    'c': 'barre',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [6],
    't': [
      'Mains plus larges que les épaules : la prise serrée est moins confortable pour elles.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ],
    'v': 2,
    'en': 'Barbell upright row',
    'sc': 7,
    'a': 1
  },
  'upright': {
    'g': 140,
    'alt': [
      'menton_barre',
      'menton_ez',
      'menton_poulie',
      'menton_elas',
      'menton_kb',
      'menton_smith'
    ],
    'v': 2,
    'en': 'Dumbbell upright row',
    'sc': 23
  },
  'rowing_poulie_uni': {
    'g': 142,
    'alt': [
      'rowing_halt',
      'rowing_kb',
      'rowing_meadows',
      'rowing_landmine_uni',
      'rowing_high_md',
      'rowing_elas'
    ],
    'n': 'Rowing à la poulie à un bras',
    'c': 'machine',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [55],
    't': [
      'Poulie à hauteur de ventre, pied opposé en avant.',
      'Tire le coude vers la hanche, puis laisse le bras s’allonger complètement.',
      'Garde les épaules à la même hauteur : ne tourne pas le buste pour finir.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-arm cable row',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'sac_epaule': {
    'g': 17,
    'alt': ['dball', 'sac_par_dessus', 'sled_avant'],
    'n': 'Sandbag à l’épaule',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [62],
    't': [
      'Sac aux cuisses, puis bascule-le sur une épaule. Alterne.',
      'Amène l’objet aux cuisses, serre-le contre toi, puis tends les hanches.',
      'Ne tire pas avec les biceps, surtout paumes vers le haut.'
    ],
    'v': 2,
    'en': 'Sandbag to shoulder',
    'sc': 22,
    'a': 1,
    'i': 28
  },
  'box_over': {
    'g': 143,
    'alt': [
      'box_step_over',
      'box_jump',
      'box_lat',
      'wall_ball',
      'haies',
      'squat_saute_leste'
    ],
    'n': 'Saut par-dessus la caisse',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17],
    't': [
      'Face à une caisse stable, basse au début.',
      'Saute sur la caisse, descends de l’autre côté, puis retourne-toi et recommence.',
      'Amortis chaque réception, genoux pliés, pied entier sur la caisse.'
    ],
    'ms': 'reps_hauteur',
    'v': 2,
    'en': 'Box jump-over'
  },
  'patineur': {
    'g': 145,
    'alt': ['hip_thrust', 'hip_thrust_mach', 'sled_push'],
    'n': 'Sauts du patineur',
    'c': 'lest',
    'p': ['fessiers', 'moyen_fessier'],
    's': ['quadris', 'mollets'],
    'o': [27],
    't': [
      'D’une jambe à l’autre, jambe libre derrière.',
      'Pousse sur le côté, réceptionne en douceur, stabilise.',
      'Genou d’appui dans l’axe, sans rentrer vers l’intérieur.'
    ],
    'v': 2,
    'en': 'Skater jump',
    'a': 1,
    'b': 1.9,
    'i': 28
  },
  'sdt_halt': {
    'g': 154,
    'alt': [
      'sdt_kb',
      'deadlift',
      'sdt_elas',
      'sdt_trap',
      'sdt_mach',
      'hyper45'
    ],
    'n': 'Soulevé de terre haltères',
    'c': 'haltere',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [38],
    't': [
      'Haltères de chaque côté des pieds ou devant les tibias.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 2,
    'en': 'Dumbbell deadlift',
    'sc': 23,
    'a': 1
  },
  'sdt_kb': {
    'g': 154,
    'alt': [
      'sdt_halt',
      'deadlift',
      'sdt_elas',
      'sdt_trap',
      'sdt_mach',
      'sdt_suitcase'
    ],
    'n': 'Soulevé de terre kettlebell',
    'c': 'kb',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [40],
    't': [
      'Kettlebell entre les chevilles, pas devant toi.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 2,
    'en': 'Kettlebell deadlift',
    'sc': 16,
    'a': 1
  },
  'sdt_sumo': {
    'g': 153,
    'alt': ['sdt_sumo_kb', 'sdt_trap'],
    'n': 'Soulevé de terre sumo',
    'c': 'barre',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios', 'lombaires', 'trap', 'avant_bras'],
    'o': [6],
    't': [
      'Pieds larges, pointes ouvertes, bras à la verticale entre les jambes.',
      'Écarte le sol avec les pieds, puis verrouille hanches et genoux ensemble.',
      'Garde les genoux au-dessus des pieds et la barre contre les jambes.'
    ],
    'v': 2,
    'en': 'Sumo deadlift',
    'sc': 7,
    'a': 1
  },
  'rdl_uni_halt': {
    'g': 155,
    'alt': [
      'rdl_uni_kb',
      'rdl_btk',
      'rdl_uni_corps',
      'rdl_uni_barre',
      'rdlbarre',
      'swing'
    ],
    'n': 'Soulevé de terre à une jambe haltère',
    'c': 'haltere',
    'p': ['ischios', 'fessiers'],
    's': ['moyen_fessier', 'lombaires'],
    'o': [37],
    't': [
      'Haltère dans la main opposée à la jambe d’appui, genou souple.',
      'Penche le buste pendant que la jambe libre part en arrière, puis redresse-toi.',
      'Garde le bassin face au sol, sans l’ouvrir sur le côté.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-leg dumbbell RDL',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1
  },
  'rdl_uni_kb': {
    'g': 155,
    'alt': [
      'rdl_uni_halt',
      'rdl_btk',
      'rdl_uni_corps',
      'rdl_uni_barre',
      'rdlbarre',
      'swing'
    ],
    'n': 'Soulevé de terre à une jambe kettlebell',
    'c': 'kb',
    'p': ['ischios', 'fessiers'],
    's': ['moyen_fessier', 'lombaires'],
    'o': [40],
    't': [
      'Kettlebell dans la main opposée à la jambe d’appui.',
      'Penche le buste pendant que la jambe libre part en arrière, puis redresse-toi.',
      'Garde le bassin face au sol, sans l’ouvrir sur le côté.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-leg kettlebell RDL',
    'ct': 'un_cote',
    'sc': 16,
    'a': 1
  },
  'sdhp': {
    'g': 166,
    'alt': [
      'sdhp_kb',
      'high_pull_mach',
      'clean_pull',
      'snatch_pull',
      'snatch_halt',
      'clean_halt'
    ],
    'n': 'Soulevé sumo tirage haut',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['quadris', 'delt_lat', 'lombaires'],
    'o': [6],
    't': [
      'Pieds larges, mains serrées au milieu de la barre, dos plat.',
      'Pousse le sol, étends les hanches, puis monte les coudes plus haut que les mains.',
      'Garde les bras tendus jusqu’à l’extension complète.'
    ],
    'v': 2,
    'en': 'Sumo deadlift high pull',
    'sc': 7,
    'a': 1
  },
  'squat_bb': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_anderson'
    ],
    'n': 'Squat barre basse',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios'],
    's': ['lombaires', 'adducteurs'],
    'o': [6, 57],
    't': [
      'Barre plus bas, sur l’arrière des épaules. Le buste se penche davantage, c’est normal.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 2,
    'en': 'Low-bar back squat',
    'sc': 7,
    'a': 1
  },
  'ohs': {
    'g': 158,
    'alt': ['ohs_halt', 'ohs_kb', 'pistol', 'goblet_kb', 'air_squat', 'squat'],
    'n': 'Squat bras tendus barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['abdos', 'lombaires', 'trap'],
    'o': [6],
    't': [
      'Prise large, épaules actives. Apprends avec un bâton.',
      'Descends en gardant la charge au-dessus du milieu des pieds, bras verrouillés.',
      'Si la charge part, lâche-la devant ou derrière toi et écarte-toi.'
    ],
    'v': 2,
    'en': 'Overhead squat',
    'sc': 7
  },
  'squat_halt': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_elas',
      'squat',
      'squat_box',
      'squat_safety',
      'hack'
    ],
    'n': 'Squat haltères le long du corps',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [38],
    't': [
      'Haltères le long du corps, bras relâchés.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 2,
    'en': 'Dumbbell squat',
    'sc': 23,
    'a': 1
  },
  'sumo_halt': {
    'g': 160,
    'alt': [
      'sumo_kb',
      'sumo_poulie',
      'hack',
      'presse',
      'air_squat',
      'squat_sm'
    ],
    'n': 'Squat sumo haltère',
    'c': 'haltere',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios'],
    'o': [37],
    't': [
      'Tiens l’haltère à deux mains par un bout, entre les jambes.',
      'Descends entre tes jambes, buste droit, puis remonte en serrant les fessiers.',
      'Pousse les genoux vers l’extérieur, dans l’axe des orteils.'
    ],
    'v': 2,
    'en': 'Dumbbell sumo squat',
    'sc': 18,
    'a': 1
  },
  'sumo_kb': {
    'g': 160,
    'alt': [
      'sumo_halt',
      'sumo_poulie',
      'hack',
      'presse',
      'air_squat',
      'squat_sm'
    ],
    'n': 'Squat sumo kettlebell',
    'c': 'kb',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios'],
    'o': [40],
    't': [
      'Kettlebell entre les jambes, bras tendus et relâchés.',
      'Descends entre tes jambes, buste droit, puis remonte en serrant les fessiers.',
      'Pousse les genoux vers l’extérieur, dans l’axe des orteils.'
    ],
    'v': 2,
    'en': 'Kettlebell sumo squat',
    'sc': 16,
    'a': 1
  },
  'squat_chaise': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'hack',
      'presse',
      'squat_sm',
      'squat_prisonnier'
    ],
    'n': 'Squat sur chaise',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [27, 20],
    't': [
      'Assieds-toi doucement au bord de la chaise, puis relève-toi sans élan.',
      'Descends en reculant les hanches, puis pousse le sol pour revenir debout.',
      'Garde les talons au sol et guide les genoux dans la direction des pieds.'
    ],
    'v': 2,
    'en': 'Chair squat',
    'a': 1
  },
  'belt_squat': {
    'g': 10,
    'alt': [
      'belt_squat_poulie',
      'goblet',
      'goblet_kb',
      'squat_sm',
      'air_squat',
      'squat_elas'
    ],
    'n': 'Squat à la ceinture machine',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['adducteurs'],
    'o': [45],
    't': [
      'Accroche la ceinture, tends la chaîne, puis retire la sécurité.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Garde la ceinture sur les hanches, pas sur le ventre.'
    ],
    'v': 2,
    'en': 'Belt squat machine',
    'sc': 12,
    'a': 1
  },
  'squat_elas': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_halt',
      'squat',
      'squat_box',
      'squat_safety',
      'hack'
    ],
    'n': 'Squat à l’élastique seul',
    'c': 'elastique',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [31],
    't': [
      'Élastique sous les pieds et sur les épaules, sans appuyer sur le cou.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band squat'
  },
  'superman': {
    'g': 54,
    'alt': ['hyper45', 'hyper90', 'hyper_ballon', 'lomb_mach', 'ghd_back'],
    'n': 'Superman',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Allonge-toi sur le ventre, bras devant toi.',
      'Décolle bras et jambes de quelques centimètres, tiens un instant, redescends.',
      'Regarde le sol pour garder la nuque longue.'
    ],
    'v': 2,
    'en': 'Superman',
    'r': 'superman tenu',
    'a': 1
  },
  'suspension': {
    'g': 161,
    'alt': [
      'suspension_active',
      'pince_disque',
      'tenue_barre',
      'fermier',
      'fermier_kb',
      'gripper'
    ],
    'n': 'Suspension passive',
    'c': 'lest',
    'p': ['avant_bras'],
    's': ['dos'],
    'o': [9],
    't': [
      'Bras tendus, corps relâché, mains à largeur d’épaules.',
      'Tiens la barre en respirant calmement.',
      'Descends avec une marche au lieu de te laisser tomber.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Dead hang',
    'a': 1
  },
  'swing_us': {
    'g': 162,
    'alt': ['swing', 'swing_halt', 'rdl', 'rdlbarre', 'swing_uni', 'deadlift'],
    'n': 'Swing kettlebell américain',
    'c': 'kb',
    'p': ['fessiers', 'ischios'],
    's': ['delt_ant', 'lombaires', 'abdos'],
    'o': [40],
    't': [
      'Monte la kettlebell au-dessus de la tête, seulement si tes épaules le permettent sans te cambrer.',
      'Recule les hanches, puis projette-les en avant : la kettlebell monte toute seule.',
      'Les bras ne soulèvent pas et le dos reste plat. Ce n’est pas un squat.'
    ],
    'v': 2,
    'en': 'American kettlebell swing',
    'sc': 16,
    'a': 1,
    'b': 1.6,
    'i': 28
  },
  'thruster_halt': {
    'g': 163,
    'alt': [
      'thruster',
      'thruster_kb',
      'thruster_landmine',
      'thruster_sac',
      'push_press',
      'squat_curl_press'
    ],
    'n': 'Thruster haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [38],
    't': [
      'Haltères posés sur les épaules, paumes face à face.',
      'Remonte vite du squat et utilise cet élan pour pousser au-dessus de la tête.',
      'Garde les coudes hauts en bas et les talons au sol.'
    ],
    'v': 2,
    'en': 'Dumbbell thruster',
    'sc': 23,
    'a': 1
  },
  'bras_tendus': {
    'g': 165,
    'alt': [
      'bras_tendus_elas',
      'bras_tendus_corde',
      'pullover_mach',
      'pullover_halt',
      'pullover_poulie',
      'pullover_ez'
    ],
    'n': 'Tirage bras tendus à la poulie',
    'c': 'machine',
    'p': ['dos'],
    's': ['triceps', 'delt_post'],
    'o': [55],
    't': [
      'Poulie haute, barre droite, un pas en arrière, buste légèrement penché.',
      'Descends les mains jusqu’aux cuisses en arc de cercle, puis remonte à hauteur du visage.',
      'Garde les coudes presque tendus : sinon les triceps prennent le relais.'
    ],
    'v': 2,
    'en': 'Straight-arm pulldown',
    'sc': 2,
    'a': 1
  },
  'tirage_h_elas': {
    'g': 167,
    'alt': [
      'tirage_h',
      'tirage_h_uni',
      'austr',
      'austr_trx',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Tirage horizontal assis élastique',
    'c': 'elastique',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [31],
    't': [
      'Assis jambes tendues, passe l’élastique autour des pieds et vérifie sa tenue.',
      'Tire vers le ventre en sortant la poitrine, puis laisse les épaules avancer un peu au retour.',
      'Ne balance pas le buste d’avant en arrière.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Seated band row'
  },
  'tirage_h_large': {
    'g': 167,
    'alt': [
      'tirage_h_corde',
      'tirage_h_elas',
      'face_pull_elas',
      'tirage_h',
      'row',
      'uprightpenche'
    ],
    'v': 2,
    'en': 'Wide-grip seated cable row',
    'sc': 2
  },
  'tirage_mach_md': {
    'g': 168,
    'alt': [
      'neut_lat',
      'tract_lat',
      'tirage_elas',
      'tirage_mach_mp',
      'tract_elas',
      'tract_ass'
    ],
    'n': 'Tirage vertical machine à disques',
    'c': 'disques',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [45],
    't': [
      'Charge égale des deux côtés, cuisses bien bloquées.',
      'Descends les poignées à hauteur d’épaules en tirant les coudes vers le bas, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'v': 2,
    'en': 'Plate-loaded pulldown',
    'ct': 'libre',
    'sc': 12,
    'a': 1
  },
  'tirage_mach_mp': {
    'g': 168,
    'alt': [
      'neut_lat',
      'tract_lat',
      'tirage_elas',
      'tirage_mach_md',
      'tract_elas',
      'tract_ass'
    ],
    'n': 'Tirage vertical machine à poids',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [46],
    't': [
      'Ajuste l’assise pour attraper les poignées bras tendus, cuisses calées.',
      'Descends les poignées à hauteur d’épaules en tirant les coudes vers le bas, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'v': 2,
    'en': 'Selectorized pulldown machine',
    'sc': 1,
    'a': 1
  },
  'neut_lat': {
    'g': 168,
    'alt': ['neutres', 'neut_ass', 'tirage_supi'],
    'v': 2,
    'en': 'Neutral-grip pulldown, arm focus',
    'sc': 2
  },
  'tirage_supi': {
    'g': 168,
    'alt': [
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'neut_lat',
      'tract_lat',
      'tract_supi'
    ],
    'n': 'Tirage vertical prise supination',
    'c': 'machine',
    'p': ['dos', 'biceps'],
    's': ['trap'],
    'o': [55],
    't': [
      'Paumes vers toi, mains à largeur d’épaules.',
      'Amène la barre vers le haut de la poitrine en descendant les coudes, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'v': 2,
    'en': 'Underhand lat pulldown',
    'sc': 2,
    'a': 1
  },
  'tirage_uni': {
    'g': 168,
    'alt': [
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'neut_lat',
      'tract_lat',
      'tract_elas'
    ],
    'n': 'Tirage vertical à un bras',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [55],
    't': [
      'Poignée simple, buste droit, coude vers la hanche.',
      'Descends le coude vers la hanche jusqu’à amener la main près de l’épaule, puis remonte bras tendu.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Single-arm lat pulldown',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'tirage_elas': {
    'g': 168,
    'alt': [
      'neut_lat',
      'tract_lat',
      'tirage_mach_md',
      'tirage_mach_mp',
      'tract_elas',
      'tract_ass'
    ],
    'n': 'Tirage vertical élastique',
    'c': 'elastique',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [31],
    't': [
      'À genoux, élastique fixé au-dessus de toi à un point solide.',
      'Descends les poignées à hauteur d’épaules en tirant les coudes vers le bas, puis remonte bras tendus.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band lat pulldown'
  },
  'face_pull_elas': {
    'g': 58,
    'alt': [
      'face_pull',
      'face_pull_trx',
      'tirage_h_large',
      'row',
      'uprightpenche'
    ],
    'n': 'Tirage visage élastique',
    'c': 'elastique',
    'p': ['delt_post', 'trap'],
    's': ['coiffe', 'biceps'],
    'o': [31],
    't': [
      'Fixe l’élastique à hauteur du visage et recule pour le tendre.',
      'Tire vers le visage en écartant les mains, coudes à hauteur d’épaules.',
      'Recule d’un pas et allège si ton buste part en arrière.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band face pull'
  },
  'planche_epaules': {
    'g': 70,
    'alt': [
      'planche_saut',
      'planche',
      'planche_ballon',
      'planche_scie',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Touches d’épaules en planche',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Bras tendus, pieds écartés, touche une épaule puis l’autre sans tourner le bassin.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 2,
    'en': 'Plank shoulder tap',
    'a': 1,
    'b': 3.4,
    'i': 28
  },
  'neut_ass': {
    'g': 169,
    'alt': ['neutres', 'neut_lat', 'tract_supi'],
    'v': 2,
    'en': 'Machine-assisted neutral-grip pull-up',
    'sc': 0
  },
  'tract_kip': {
    'g': 171,
    'alt': [
      'tract_kip_ctb',
      'balancement',
      'corde',
      'neut_lat',
      'tract_ass',
      'tract_lat'
    ],
    'n': 'Tractions avec élan',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'delt_ant'],
    'o': [9],
    't': [
      'Éloigne-toi de la barre en haut pour relancer le balancement.',
      'Passe de la position creuse à la position arquée, puis utilise le coup de hanches pour monter.',
      'Apprends d’abord plusieurs tractions strictes : l’élan charge beaucoup les épaules.'
    ],
    'v': 2,
    'en': 'Kipping pull-up',
    'a': 1,
    'b': 1.8,
    'i': 28
  },
  'tract_neg': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tract_elas',
      'tractions',
      'tract_anneaux',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions négatives',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Monte avec une caisse, menton au-dessus de la barre.',
      'Descends en 3 à 5 secondes jusqu’à avoir les bras tendus, épaules basses.',
      'Arrête la série dès que tu ne freines plus la descente.'
    ],
    'v': 2,
    'en': 'Negative pull-up',
    'a': 1,
    'b': 5.6,
    'i': 28
  },
  'tract_poitrine': {
    'g': 169,
    'alt': [
      'tract_large',
      'tractions',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions poitrine à la barre',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Tire assez haut pour toucher la barre avec le haut de la poitrine.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 2,
    'en': 'Chest-to-bar pull-up',
    'sc': 15,
    'a': 1
  },
  'tract_large': {
    'g': 169,
    'alt': [
      'tract_poitrine',
      'tract_ass',
      'tractions',
      'tract_anneaux',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions prise large',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Mains nettement plus larges que les épaules, amplitude un peu plus courte.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 2,
    'en': 'Wide-grip pull-up',
    'sc': 15,
    'a': 1
  },
  'tract_neutre': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tractions',
      'tract_anneaux',
      'tract_elas',
      'tirage_neutre',
      'tract_lat'
    ],
    'n': 'Tractions prise neutre',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Poignées parallèles, coudes devant le corps, tire la poitrine vers les mains.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'a': 1,
    'v': 2,
    'en': 'Neutral-grip pull-up',
    'h': 1
  },
  'neutres': {
    'g': 169,
    'alt': ['neut_ass', 'neut_lat', 'tract_supi'],
    'v': 2,
    'en': 'Neutral-grip pull-up, arm focus',
    'sc': 15
  },
  'tract_scap': {
    'g': 172,
    'alt': [
      'tract_ass',
      'tract_lat',
      'neut_lat',
      'tract_elas',
      'tirage_elas',
      'tirage_mach_md'
    ],
    'n': 'Tractions scapulaires',
    'c': 'lest',
    'p': ['trap', 'dos'],
    's': ['avant_bras'],
    'o': [9],
    't': [
      'Suspendu à largeur d’épaules, corps immobile.',
      'Tire les épaules vers le bas, tiens une seconde, relâche.',
      'Les bras restent tendus du début à la fin.'
    ],
    'v': 2,
    'en': 'Scapular pull-up',
    'a': 1
  },
  'ondes_alt': {
    'g': 20,
    'alt': ['ondes_double', 'ondes_slam'],
    'n': 'Vagues alternées aux cordes',
    'c': 'lest',
    'p': ['delt_ant', 'delt_lat'],
    's': ['abdos', 'avant_bras', 'dos'],
    'o': [25],
    't': [
      'Un bras monte pendant que l’autre descend.',
      'Garde un demi-squat, dos droit, et bouge les bras vite.',
      'Respire et avance d’un pas si les vagues meurent avant l’ancrage.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Alternating battle rope waves',
    'a': 1,
    'b': 0.6
  },
  'oiseau_elas': {
    'g': 109,
    'alt': [
      'oiseau',
      'oiseau_debout',
      'oiseau_poulies_h',
      'oiseau_poulie',
      'oiseau_trx',
      'reverse_pec'
    ],
    'n': 'Écartement d’élastique',
    'c': 'elastique',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [31],
    't': [
      'Élastique tenu devant toi à hauteur de poitrine, mains à largeur d’épaules.',
      'Ouvre les bras jusqu’à ce qu’il touche la poitrine, puis reviens lentement.',
      'Épaules basses, ne te cambre pas.'
    ],
    'ms': 'elastique_reps',
    'v': 2,
    'en': 'Band pull-apart'
  },
  'ecarte_incl': {
    'g': 46,
    'alt': [
      'ecarte_incl_poulie',
      'ecarte_halt',
      'ecarte_poulie',
      'pecdeck',
      'frontales',
      'front_disque'
    ],
    'n': 'Écarté incliné haltères',
    'c': 'haltere',
    'p': ['pec', 'delt_ant'],
    's': [],
    'o': [38, 4],
    't': [
      'Dossier à 30° environ, mains au-dessus du haut de la poitrine.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 2,
    'en': 'Incline dumbbell fly',
    'sc': 23,
    'a': 1
  },
  'front_disque': {
    'g': 47,
    'alt': [
      'front_barre',
      'front_poulie',
      'front_corde',
      'front_elas',
      'front_incline',
      'frontales'
    ],
    'n': 'Élévations frontales disque',
    'c': 'total',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [28],
    't': [
      'Tiens le disque à 3 h et 9 h, comme un volant.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 2,
    'en': 'Plate front raise',
    'sc': 20,
    'a': 1
  },
  'frontales': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_barre',
      'front_poulie',
      'croise_bas',
      'around_world',
      'bus_driver'
    ],
    'v': 2,
    'en': 'Dumbbell front raise',
    'ct': 'libre',
    'sc': 23
  },
  'clean_halt': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb',
      'clean_kb2',
      'clean_med',
      'clean_sac'
    ],
    'n': 'Épaulé haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [38],
    't': [
      'Haltères au sol de chaque côté des pieds, réception aux épaules.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 2,
    'en': 'Dumbbell clean',
    'sc': 23,
    'a': 1,
    'i': 28
  },
  'clean_kb': {
    'g': 50,
    'alt': [
      'clean_halt',
      'clean',
      'power_clean',
      'clean_halt_debout',
      'clean_med',
      'clean_sac'
    ],
    'n': 'Épaulé kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [40],
    't': [
      'Laisse la kettlebell s’enrouler autour de la main, sans choc sur l’avant-bras.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Kettlebell clean',
    'ct': 'un_cote',
    'sc': 16,
    'a': 1,
    'i': 28
  },
  'hang_power_clean': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé suspendu debout',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Pars debout, barre à mi-cuisse, réception genoux légèrement pliés.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 2,
    'en': 'Hang power clean',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'hang_clean': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé suspendu en squat',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Pars debout, descends la barre au-dessus des genoux, réception en squat.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 2,
    'en': 'Hang squat clean',
    'sc': 7,
    'a': 1,
    'i': 28
  },
  'clean_jerk_halt': {
    'g': 49,
    'alt': [
      'clean_jerk_kb',
      'clean_press',
      'gto',
      'gto_disque',
      'clean_kb',
      'snatch_halt'
    ],
    'n': 'Épaulé-jeté haltère à un bras',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [37],
    't': [
      'Haltère entre les pieds, à l’épaule, puis au-dessus de la tête.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'u': 1,
    'v': 2,
    'en': 'Dumbbell clean and jerk',
    'ct': 'un_cote',
    'sc': 18,
    'a': 1,
    'i': 28
  },
  'lsit': {
    'g': 51,
    'alt': [
      'lsit_anneaux',
      'lsit_sol',
      'lsit_suspendu',
      'lsit_ecart',
      'lsit_groupe'
    ],
    'n': 'Équerre',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [14],
    't': [
      'Bras tendus sur les barres, jambes tendues, pointes tirées.',
      'Pousse les épaules vers le bas et tiens les jambes à l’horizontale.',
      'Si le dos s’arrondit trop, replie un peu les genoux.'
    ],
    'd': 1,
    'v': 2,
    'en': 'L-sit',
    'a': 1
  },
  'atr_dos': {
    'g': 5,
    'alt': ['atr_ventre', 'atr', 'press_epaules'],
    'n': 'Équilibre dos au mur',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27, 49],
    't': [
      'Mains à une main du mur, monte une jambe après l’autre, talons au mur.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Back-to-wall handstand',
    'a': 1
  },
  'atr_ventre': {
    'g': 5,
    'alt': ['atr_dos', 'atr', 'press_epaules'],
    'n': 'Équilibre face au mur',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27, 49],
    't': [
      'Monte les pieds au mur, ventre vers lui, et rapproche les mains.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Chest-to-wall handstand',
    'a': 1
  },
  'atr': {
    'g': 5,
    'alt': [
      'atr_dos',
      'atr_ventre',
      'atr_anneaux',
      'pl_anneaux',
      'press_epaules',
      'press_flechi'
    ],
    'n': 'Équilibre libre sur les mains',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Entre dans l’équilibre avec une petite impulsion, regard entre les mains.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'v': 2,
    'en': 'Freestanding handstand',
    'a': 1
  },
  'mob_flechisseurs': {
    'g': 97,
    'alt': ['mob_canape', 'mob_wgs'],
    'n': 'Étirement des fléchisseurs de hanche',
    'c': 'lest',
    'p': ['flechisseurs_hanche'],
    's': ['quadris'],
    'o': [27],
    't': [
      'Un genou au sol, fessier serré, avance le bassin.',
      'Entre lentement dans la position et respire, 20 à 40 secondes par côté.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 2,
    'en': 'Half-kneeling hip flexor stretch',
    'ct': 'un_cote',
    'a': 1
  },
  'mob_pec': {
    'g': 96,
    'alt': ['mob_passage'],
    'n': 'Étirement des pectoraux au mur',
    'c': 'lest',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [27, 49],
    't': [
      'Avant-bras contre un mur, tourne le buste du côté opposé, 20 à 40 secondes.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 2,
    'en': 'Doorway chest stretch',
    'ct': 'un_cote',
    'a': 1
  },
  'abd_poulie': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_coquillage',
      'abd_couche',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_debout_mach'
    ],
    'n': 'Abduction à la poulie',
    'c': 'machine',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [55],
    't': [
      'Sangle à la cheville la plus loin de la poulie basse, main sur un appui.',
      'Écarte la jambe lentement, tiens une seconde, reviens en freinant.',
      'Garde le bassin immobile.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cable hip abduction',
    'ct': 'un_cote',
    'sc': 2
  },
  'add_poulie': {
    'g': 1,
    'alt': ['add_mach', 'add_elas', 'add_couche', 'add_ballon'],
    'n': 'Adduction à la poulie',
    'c': 'machine',
    'p': ['adducteurs'],
    's': [],
    'o': [55],
    't': [
      'Sangle à la cheville la plus proche de la poulie, jambe d’appui en retrait.',
      'Rapproche la jambe lentement, tiens une seconde, reviens en freinant.',
      'Avance peu à peu en amplitude pour ménager l’aine.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cable hip adduction',
    'ct': 'un_cote',
    'sc': 2
  },
  'appui': {
    'g': 3,
    'alt': ['appui_anneaux', 'mu_transition'],
    'n': 'Appui tendu aux barres',
    'c': 'lest',
    'p': ['triceps', 'pec'],
    's': ['trap', 'delt_ant', 'abdos'],
    'o': [14],
    't': [
      'Bras verrouillés, corps vertical entre les barres.',
      'Pousse vers le bas, épaules loin des oreilles, et respire.',
      'Descends dès que les coudes plient.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Parallel bar support hold'
  },
  'muscle_snatch': {
    'g': 4,
    'alt': [
      'power_snatch',
      'snatch_kb',
      'snatch_halt',
      'hang_power_snatch',
      'snatch_kb2',
      'snatch_halt_squat'
    ],
    'n': 'Arraché en force',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Sans replier les jambes, tourne les coudes vite sous la barre. Très léger.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 3,
    'en': 'Muscle snatch',
    'sc': 7
  },
  'bl_full': {
    'g': 7,
    'alt': [
      'bl_groupe',
      'bl_uni',
      'pl_ecart',
      'pl_full',
      'pl_anneaux',
      'skin_cat_an'
    ],
    'n': 'Back lever complet',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['pec', 'biceps', 'lombaires'],
    'o': [9],
    't': [
      'Jambes serrées, corps droit face au sol.',
      'Garde les bras tendus, corps gainé, et entre lentement dans la position.',
      'Prépare d’abord la suspension allemande : biceps et épaules sont très étirés.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Full back lever'
  },
  'bl_groupe': {
    'g': 7,
    'alt': [
      'bl_ecart',
      'bl_full',
      'pl_groupe',
      'skin_cat_an',
      'pl_ecart',
      'pl_anneaux'
    ],
    'n': 'Back lever groupé',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['pec', 'biceps', 'lombaires'],
    'o': [9],
    't': [
      'Depuis la suspension renversée, descends genoux pliés jusqu’au dos horizontal.',
      'Garde les bras tendus, corps gainé, et entre lentement dans la position.',
      'Prépare d’abord la suspension allemande : biceps et épaules sont très étirés.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Tuck back lever'
  },
  'mob_balancier': {
    'g': 97,
    'alt': ['mob_wgs', 'mob_flechisseurs'],
    'n': 'Balancement de jambe',
    'c': 'lest',
    'p': ['ischios', 'flechisseurs_hanche'],
    's': ['adducteurs'],
    'o': [27],
    't': [
      'Debout, une main sur un appui.',
      'Balance la jambe d’avant en arrière, puis de côté.',
      'Augmente l’amplitude peu à peu, buste immobile.'
    ],
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Leg swing',
    'ct': 'un_cote'
  },
  'balancement': {
    'g': 171,
    'alt': [
      'tract_kip',
      'tract_kip_ctb',
      'neut_lat',
      'tract_ass',
      'tract_lat',
      'tract_anneaux'
    ],
    'n': 'Balancement à la barre',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'delt_ant'],
    'o': [9],
    't': [
      'Suspendu, épaules actives, jambes serrées.',
      'Alterne corps creux et corps arqué, le mouvement part des épaules.',
      'Garde les genoux tendus et un petit balancement.'
    ],
    'v': 3,
    'en': 'Kip swing'
  },
  'front_incl': {
    'g': 9,
    'alt': [
      'front_halt',
      'front_ez',
      'front_couche_poulie',
      'tate',
      'front_couche_elas',
      'front_barre_droite'
    ],
    'n': 'Barre au front banc incliné',
    'c': 'total',
    'p': ['triceps'],
    's': [],
    'o': [8, 4],
    't': [
      'Dossier à 30 ou 45°, descends derrière la tête.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 3,
    'en': 'Incline skull crusher',
    'sc': 7
  },
  'rdl_uni_corps': {
    'g': 155,
    'alt': [
      'rdl_uni_halt',
      'rdl_uni_kb',
      'rdl_btk',
      'rdlbarre',
      'swing',
      'sdt_trap'
    ],
    'n': 'Bascule à une jambe sans charge',
    'c': 'lest',
    'p': ['ischios', 'fessiers'],
    's': ['moyen_fessier', 'lombaires'],
    'o': [27],
    't': [
      'Bras tendus devant toi ou main sur un mur pour l’équilibre.',
      'Penche le buste pendant que la jambe libre part en arrière, puis redresse-toi.',
      'Garde le bassin face au sol, sans l’ouvrir sur le côté.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Bodyweight single-leg hinge',
    'ct': 'un_cote'
  },
  'abd_hydrant': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_coquillage',
      'abd_couche'
    ],
    'n': 'Borne d’incendie',
    'c': 'lest',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [27],
    't': [
      'À quatre pattes, lève le genou plié sur le côté.',
      'Écarte la jambe lentement, tiens une seconde, reviens en freinant.',
      'Garde le bassin immobile.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Fire hydrant',
    'ct': 'un_cote'
  },
  'shadow': {
    'g': 13,
    'alt': ['sac_frappe'],
    'n': 'Boxe dans le vide',
    'c': 'lest',
    'p': ['delt_ant', 'obliques'],
    's': ['triceps', 'abdos', 'mollets'],
    'o': [27],
    't': [
      'Garde haute, déplacements légers, coups dans le vide.',
      'Tourne la hanche à chaque coup et ramène la main au visage.',
      'Ne verrouille pas le coude en bout de coup.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Shadow boxing'
  },
  'burpee_halt': {
    'g': 14,
    'alt': ['burpee', 'burpee_barre', 'burpee_traction'],
    'n': 'Burpee haltères et soulevé',
    'c': 'haltere',
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers', 'ischios'],
    'o': [38],
    't': [
      'Haltères à base plate au sol, mains dessus.',
      'Recule les pieds, fais une pompe, reviens, puis lève-toi avec les haltères.',
      'Garde le dos plat en soulevant.'
    ],
    'v': 3,
    'en': 'Dumbbell burpee deadlift',
    'sc': 23
  },
  'burpee_traction': {
    'g': 14,
    'alt': ['burpee_box', 'burpee', 'burpee_halt', 'burpee_mu'],
    'n': 'Burpee traction',
    'c': 'lest',
    'p': ['dos', 'quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [9],
    't': [
      'Place-toi sous la barre, saute et enchaîne une traction.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 3,
    'en': 'Burpee pull-up'
  },
  'pecdeck_md': {
    'g': 15,
    'alt': [
      'pecdeck',
      'croise_haut',
      'croise_milieu',
      'ecarte_halt',
      'croise_elas'
    ],
    'n': 'Butterfly machine à disques',
    'c': 'disques',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [45],
    't': [
      'Charge les deux côtés pareil et règle l’assise à hauteur de poitrine.',
      'Referme les bras devant la poitrine, serre une seconde, puis freine le retour.',
      'Ne laisse pas les bras partir loin derrière les épaules.'
    ],
    'v': 3,
    'en': 'Plate-loaded fly',
    'ct': 'libre',
    'sc': 12
  },
  'bucheron_bas': {
    'g': 135,
    'alt': [
      'rot_mach',
      'rot_elas',
      'bucheron_haut',
      'bucheron_halt',
      'rot_poulie',
      'rot_landmine'
    ],
    'n': 'Bûcheron à la poulie, de bas en haut',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [55],
    't': [
      'Poulie basse, monte vers l’épaule opposée.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Low-to-high cable woodchop',
    'ct': 'un_cote',
    'sc': 2
  },
  'mob_cercles': {
    'g': 96,
    'alt': ['mob_passage'],
    'n': 'Cercles de bras',
    'c': 'lest',
    'p': ['delt_lat', 'delt_ant'],
    's': [],
    'o': [27],
    't': [
      'Bras tendus, petits puis grands cercles, dans les deux sens.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'z': 1,
    'v': 3,
    'en': 'Arm circles'
  },
  'mob_chien': {
    'g': 98,
    'alt': ['mob_ischios', 'mob_ischios_assis'],
    'n': 'Chien tête en bas',
    'c': 'lest',
    'p': ['ischios'],
    's': ['mollets', 'delt_ant'],
    'o': [27],
    't': [
      'Pars à quatre pattes, mains sous les épaules.',
      'Pousse le sol, monte les fesses vers le plafond et respire, 20 à 40 secondes.',
      'Dos long. Garde les genoux pliés si l’arrière des cuisses tire.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': 'Downward dog'
  },
  'snatch_balance': {
    'g': 18,
    'alt': [
      'snatch_drop',
      'clean_jerk',
      'push_jerk_halt',
      'push_press_halt',
      'jerk_kb',
      'jerk_kb2'
    ],
    'n': 'Chute d’arraché',
    'c': 'barre',
    'p': ['quadris', 'delt_ant'],
    's': ['abdos', 'trap', 'fessiers'],
    'o': [6],
    't': [
      'Barre sur les trapèzes, prise large, petite impulsion des jambes avant de passer dessous.',
      'Descends vite sous la barre en tendant les bras, puis relève-toi.',
      'Barre légère, zone dégagée devant et derrière.'
    ],
    'v': 3,
    'en': 'Snatch balance',
    'sc': 7
  },
  'ciseaux_h': {
    'g': 128,
    'alt': [
      'ciseaux',
      'jambes_sol',
      'genoux_chaise',
      'genoux_susp',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Ciseaux croisés',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': [],
    'o': [27],
    't': [
      'Dos au sol, mains sous le bassin, jambes décollées.',
      'Ouvre puis croise les jambes, en alternant celle du dessus.',
      'Remonte les jambes dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Scissor kicks'
  },
  'vup_banc': {
    'g': 174,
    'alt': [
      'vup_groupe',
      'genoux_chaise',
      'vup',
      'vup_ballon',
      'genoux_susp',
      'situp_decl'
    ],
    'n': 'Ciseaux de genoux assis sur banc',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27, 2],
    't': [
      'Assis au bord du banc, mains derrière toi, jambes tendues devant.',
      'Ramène les genoux vers la poitrine, puis tends les jambes sans les poser.',
      'Penche-toi moins en arrière si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Seated knee tuck'
  },
  'mob_cobra': {
    'g': 95,
    'alt': [],
    'n': 'Cobra',
    'c': 'lest',
    'p': ['abdos'],
    's': ['lombaires'],
    'o': [27],
    't': [
      'À plat ventre, mains sous les épaules, relève la poitrine en gardant le bassin au sol.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': 'Cobra stretch'
  },
  'abd_coquillage_elas': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_coquillage',
      'abd_couche',
      'abd_poulie',
      'abd_debout_mach',
      'abd_marche'
    ],
    'n': 'Coquillage élastique',
    'c': 'elastique',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [31],
    't': [
      'Couché sur le côté, genoux pliés, élastique juste au-dessus.',
      'Ouvre le genou du haut, tiens une seconde, referme lentement.',
      'Garde les pieds joints et le bassin immobile.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 3,
    'en': 'Banded clamshell',
    'ct': 'un_cote'
  },
  'corbeau': {
    'g': 52,
    'alt': ['pl_penchee', 'pl_groupe', 'press_epaules'],
    'n': 'Corbeau',
    'c': 'lest',
    'p': ['delt_ant', 'triceps'],
    's': ['abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Genoux posés sur l’arrière des bras, doigts écartés.',
      'Penche-toi vers l’avant jusqu’à ce que les pieds décollent, puis tiens.',
      'Regarde devant tes mains et mets un coussin devant toi.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Crow stand'
  },
  'corde_alt': {
    'g': 144,
    'alt': [
      'corde_simple',
      'jumping_jack',
      'course',
      'tapis',
      'tapis_incl',
      'echelle'
    ],
    'n': 'Corde à sauter pieds alternés',
    'c': 'lest',
    'p': ['mollets'],
    's': ['avant_bras', 'delt_ant'],
    'o': [26],
    't': [
      'Passe d’un pied sur l’autre comme en courant sur place.',
      'Saute bas, sur l’avant du pied, en tournant avec les poignets.',
      'Coudes près du corps, corde à la bonne taille : poignées aux aisselles.'
    ],
    'ms': 'reps_duree',
    'v': 3,
    'en': 'Alternate-foot jump rope'
  },
  'crunch_jambes': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_ballon',
      'crunch_poulie_debout',
      'crunch_decl'
    ],
    'n': 'Crunch jambes levées',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [27],
    't': [
      'Jambes en l’air, genoux pliés à angle droit.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 3,
    'en': 'Legs-up crunch'
  },
  'crunch_leste': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_decl',
      'crunch_ballon',
      'roue'
    ],
    'n': 'Crunch lesté',
    'c': 'total',
    'p': ['abdos'],
    's': [],
    'o': [28],
    't': [
      'Disque contre la poitrine ou derrière la tête, tenu sans tirer.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 3,
    'en': 'Weighted crunch',
    'sc': 20
  },
  'crunch_ballon': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_jambes',
      'crunch_poulie_debout',
      'crunch_decl'
    ],
    'n': 'Crunch sur ballon',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [69],
    't': [
      'Bas du dos sur le ballon, pieds écartés au sol.',
      'Étends-toi légèrement, puis enroule le haut du dos.',
      'Cale le ballon s’il roule.'
    ],
    'v': 3,
    'en': 'Stability ball crunch',
    'sc': 15
  },
  'crunch_decl': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_leste',
      'crunch_ballon',
      'roue'
    ],
    'n': 'Crunch sur banc décliné',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [3],
    't': [
      'Pieds calés sur le banc décliné, mains sur la poitrine.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Ne tire pas sur la nuque et reste dans une petite amplitude.'
    ],
    'v': 3,
    'en': 'Decline crunch',
    'sc': 15
  },
  'curl_zottman': {
    'g': 25,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'curl_halt'
    ],
    'n': 'Curl Zottman',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [38],
    't': [
      'Monte paumes vers le haut, tourne en haut, redescends paumes vers le bas.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 3,
    'en': 'Zottman curl',
    'sc': 23
  },
  'araignee_ez': {
    'g': 26,
    'alt': [
      'araignee_halt',
      'curl',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'pupitre_mach'
    ],
    'n': 'Curl araignée barre EZ',
    'c': 'total',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [8, 4],
    't': [
      'Poitrine sur un banc incliné, barre prise au sol ou donnée par un partenaire.',
      'Monte sans balancer les bras, serre une seconde en haut, redescends.',
      'Garde les bras à la verticale du début à la fin.'
    ],
    'v': 3,
    'en': 'EZ-bar spider curl',
    'sc': 7
  },
  'araignee_halt': {
    'g': 26,
    'alt': [
      'araignee_ez',
      'curl_barre',
      'curl_mach',
      'curl_poulie',
      'curl_elas',
      'pupitre_mach'
    ],
    'n': 'Curl araignée haltères',
    'c': 'haltere',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [38, 4],
    't': [
      'Poitrine sur un banc incliné, haltères sous les épaules.',
      'Monte sans balancer les bras, serre une seconde en haut, redescends.',
      'Garde les bras à la verticale du début à la fin.'
    ],
    'v': 3,
    'en': 'Dumbbell spider curl',
    'ct': 'libre',
    'sc': 23
  },
  'curl_haut': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_elas'],
    'n': 'Curl aux poulies hautes',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Entre deux poulies hautes, bras en croix, paumes vers le haut.',
      'Ramène les mains vers les oreilles, puis retends lentement.',
      'Garde les coudes à hauteur d’épaules.'
    ],
    'v': 3,
    'en': 'High cable curl',
    'ct': 'libre',
    'sc': 3
  },
  'curl_trx': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_poulie'],
    'n': 'Curl en suspension',
    'c': 'lest',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [63],
    't': [
      'Face aux points d’attache, corps droit incliné en arrière, paumes vers toi.',
      'Plie les coudes pour amener les mains vers le front, puis retends.',
      'Garde les coudes hauts et le bassin aligné.'
    ],
    'v': 3,
    'en': 'Suspension biceps curl'
  },
  'inverse_barre': {
    'g': 29,
    'alt': [
      'inverse_halt',
      'inverse_poulie',
      'inverse_ez',
      'poignet_halt',
      'poignet_poulie',
      'rouleau'
    ],
    'n': 'Curl inversé barre',
    'c': 'barre',
    'p': ['avant_bras'],
    's': ['biceps'],
    'o': [6],
    't': [
      'Mains à largeur d’épaules, pouces autour de la barre.',
      'Monte paumes vers le bas, puis redescends lentement.',
      'Prends nettement plus léger qu’en curl et garde les poignets droits.'
    ],
    'v': 3,
    'en': 'Barbell reverse curl',
    'sc': 7
  },
  'inverse_ez': {
    'g': 29,
    'alt': [
      'inverse_halt',
      'inverse_poulie',
      'inverse_barre',
      'poignet_halt',
      'poignet_poulie',
      'rouleau'
    ],
    'n': 'Curl inversé barre EZ',
    'c': 'total',
    'p': ['avant_bras'],
    's': ['biceps'],
    'o': [8],
    't': [
      'Prise sur les parties inclinées, paumes vers le sol.',
      'Monte paumes vers le bas, puis redescends lentement.',
      'Prends nettement plus léger qu’en curl et garde les poignets droits.'
    ],
    'v': 3,
    'en': 'EZ-bar reverse curl',
    'sc': 7
  },
  'marteau_croise': {
    'g': 30,
    'alt': [
      'marteau_corde',
      'marteau',
      'marteau_incl',
      'curl_barre',
      'curl_ez',
      'curl_mach'
    ],
    'n': 'Curl marteau croisé',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [38],
    't': [
      'Monte chaque haltère vers l’épaule opposée.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'v': 3,
    'en': 'Cross-body hammer curl',
    'sc': 23
  },
  'curl_poulie_uni': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_elas'],
    'n': 'Curl à la poulie à un bras',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Poignée simple sur la poulie basse, main libre sur la hanche.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm cable curl',
    'ct': 'un_cote',
    'sc': 2
  },
  'dball': {
    'g': 17,
    'alt': ['sac_epaule', 'sac_par_dessus', 'sled_avant'],
    'n': 'D-ball par-dessus l’épaule',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [65],
    't': [
      'Ballon lourd entre les pieds, passe-le par-dessus l’épaule.',
      'Amène l’objet aux cuisses, serre-le contre toi, puis tends les hanches.',
      'Ne tire pas avec les biceps, surtout paumes vers le haut.'
    ],
    'v': 3,
    'en': 'D-ball over shoulder',
    'sc': 19
  },
  'step_down': {
    'g': 103,
    'alt': [
      'step_halt',
      'step_corps',
      'fente_arr',
      'step_lat',
      'step_barre',
      'fente_smith'
    ],
    'n': 'Descente contrôlée d’une marche',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27, 17],
    't': [
      'Debout sur une marche, un pied dans le vide.',
      'Descends le talon libre vers le sol, puis remonte.',
      'Garde le bassin horizontal et le genou dans l’axe.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Step-down',
    'ct': 'un_cote',
    'sc': 15
  },
  'dips_mach_md': {
    'g': 42,
    'alt': ['dips', 'dips_mach', 'dips_ass', 'dips_banc'],
    'n': 'Dips assis machine à disques',
    'c': 'disques',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [45],
    't': [
      'Charge égale des deux côtés, dos calé, pousse jusqu’à tendre les bras.',
      'Pousse les poignées vers le bas jusqu’à tendre les bras, puis laisse-les remonter lentement.',
      'Garde les épaules basses. Limite la remontée si l’avant de l’épaule tire.'
    ],
    'v': 3,
    'en': 'Plate-loaded seated dip',
    'sc': 12
  },
  'dips_neg': {
    'g': 42,
    'alt': [
      'dips_ass',
      'dips_elas',
      'dips',
      'dips_mach',
      'dips_mach_md',
      'dips_banc'
    ],
    'n': 'Dips négatifs',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [14],
    't': [
      'Monte en sautant ou avec une marche, puis descends en 3 à 5 secondes.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis pose les pieds et remonte sans pousser des bras.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 3,
    'en': 'Negative dip',
    'sc': 15
  },
  'gto_disque': {
    'g': 49,
    'alt': [
      'clean_jerk_halt',
      'thruster',
      'thruster_halt',
      'clean_med',
      'thruster_kb',
      'clean_kb'
    ],
    'n': 'Disque du sol au-dessus de la tête',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [28],
    't': [
      'Disque au sol entre les pieds, tenu à deux mains, dos plat.',
      'Pousse le sol, monte le disque près du corps, puis tends les bras au-dessus de la tête.',
      'Garde les côtes basses en haut et le dos plat en redescendant.'
    ],
    'v': 3,
    'en': 'Plate ground-to-overhead',
    'sc': 20
  },
  'dragon_flag': {
    'g': 44,
    'alt': [
      'dragon_press',
      'dragon_flag_g',
      'appui_bascule',
      'appui_roulade',
      'pullover_barre_fixe',
      'shoot_through'
    ],
    'n': 'Dragon flag',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'dos', 'lombaires'],
    'o': [27, 2],
    't': [
      'Couché sur un banc, mains accrochées derrière la tête.',
      'Descends le corps d’un bloc, puis remonte sans plier les hanches.',
      'Appuie-toi sur le haut du dos, jamais sur la nuque.'
    ],
    'v': 3,
    'en': 'Dragon flag'
  },
  'drapeau': {
    'g': 45,
    'alt': ['drapeau_ecart', 'drapeau_groupe'],
    'n': 'Drapeau',
    'c': 'lest',
    'p': ['obliques', 'dos', 'delt_lat'],
    's': ['delt_ant', 'abdos', 'triceps'],
    'o': [54],
    't': [
      'Jambes serrées, corps droit sur le côté.',
      'Pousse avec le bras du bas, tire avec celui du haut, corps gainé.',
      'Verrouille le bras du bas et vérifie la solidité du support.'
    ],
    'd': 1,
    'u': 1,
    'v': 3,
    'en': 'Human flag',
    'ct': 'un_cote'
  },
  'gto': {
    'g': 49,
    'alt': [
      'clean_jerk_kb',
      'clean_jerk',
      'clean_jerk_halt',
      'clean_press',
      'long_cycle',
      'gto_disque'
    ],
    'n': 'Du sol au-dessus de la tête',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Choisis l’arraché ou l’épaulé-jeté, le plus sûr pour toi quand tu fatigues.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 3,
    'en': 'Ground-to-overhead',
    'sc': 7
  },
  'floor_barre': {
    'g': 41,
    'alt': [
      'floor_halt',
      'floor_kb',
      'pompe_diamant',
      'floor_kb_pont',
      'pompe_serree',
      'couche_md'
    ],
    'n': 'Développé au sol barre',
    'c': 'barre',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [6],
    't': [
      'Allonge-toi dans un rack réglé bas, ou fais-toi passer la barre.',
      'Descends jusqu’à poser l’arrière des bras au sol, marque l’arrêt, puis repousse.',
      'Pose les coudes en douceur, sans les laisser tomber.'
    ],
    'v': 3,
    'en': 'Barbell floor press',
    'sc': 7
  },
  'floor_kb': {
    'g': 41,
    'alt': [
      'floor_halt',
      'floor_barre',
      'floor_kb_pont',
      'couche',
      'couche_md',
      'couche_mp'
    ],
    'n': 'Développé au sol kettlebell à un bras',
    'c': 'kb',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [40],
    't': [
      'Prends la kettlebell à deux mains pour la mettre en place, puis pousse d’un seul bras.',
      'Descends jusqu’à poser l’arrière des bras au sol, marque l’arrêt, puis repousse.',
      'Pose les coudes en douceur, sans les laisser tomber.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm kettlebell floor press',
    'ct': 'un_cote',
    'sc': 16
  },
  'push_press_kb': {
    'g': 79,
    'alt': [
      'push_press',
      'push_press_halt',
      'landmine_push',
      'push_jerk',
      'push_jerk_halt',
      'jerk_kb'
    ],
    'n': 'Développé avec impulsion kettlebell',
    'c': 'kb',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [40],
    't': [
      'Kettlebell contre l’avant-bras, un bras à la fois.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell push press',
    'ct': 'un_cote',
    'sc': 16
  },
  'couche_pause': {
    'g': 35,
    'alt': [
      'couche_h',
      'couche_md',
      'couche_mp',
      'couche_sm',
      'couche',
      'couche_halt_alt'
    ],
    'n': 'Développé couché avec pause',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2],
    't': [
      'Immobilise la barre une à deux secondes sur la poitrine, en restant gainé.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 3,
    'en': 'Paused bench press',
    'h': 1
  },
  'couche_halt_uni': {
    'g': 35,
    'alt': [
      'couche',
      'couche_md',
      'couche_mp',
      'couche_large',
      'couche_sm',
      'couche_h'
    ],
    'n': 'Développé couché haltère à un bras',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant', 'triceps', 'obliques'],
    'o': [37, 2],
    't': [
      'Une seule charge : serre les abdos et les fessiers pour ne pas basculer du côté chargé.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm dumbbell bench press',
    'h': 1
  },
  'couche_halt_neutre': {
    'g': 35,
    'alt': [
      'couche',
      'couche_md',
      'couche_mp',
      'couche_sm',
      'couche_h',
      'couche_large'
    ],
    'n': 'Développé couché haltères prise neutre',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [38, 2],
    't': [
      'Garde les paumes face à face du début à la fin, coudes plus près du corps.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 3,
    'en': 'Neutral-grip dumbbell bench press',
    'ct': 'libre',
    'sc': 23
  },
  'couche_large': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché prise large',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2],
    't': [
      'Écarte les mains d’une largeur de main de plus que d’habitude, sans dépasser les repères de la barre.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 3,
    'en': 'Wide-grip bench press',
    'sc': 7
  },
  'decline_smith': {
    'g': 36,
    'alt': [
      'decline_barre',
      'decline_halt',
      'decline_md',
      'decline_mp',
      'couche',
      'couche_h'
    ],
    'n': 'Développé décliné Smith machine',
    'c': 'disques',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [66, 3],
    't': [
      'Vérifie barre à vide qu’elle descend bien sur le bas de la poitrine.',
      'Descends vers le bas de la poitrine, puis pousse à la verticale.',
      'Bloque bien les jambes et ne reste pas longtemps tête en bas entre les séries.'
    ],
    'v': 3,
    'en': 'Smith machine decline press',
    'sc': 12
  },
  'decline_halt': {
    'g': 36,
    'alt': [
      'decline_barre',
      'decline_smith',
      'decline_md',
      'decline_mp',
      'couche',
      'pompe'
    ],
    'n': 'Développé décliné haltères',
    'c': 'haltere',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [38, 3],
    't': [
      'Garde les haltères près de toi pour t’allonger et rends-les à un partenaire en fin de série.',
      'Descends vers le bas de la poitrine, puis pousse à la verticale.',
      'Bloque bien les jambes et ne reste pas longtemps tête en bas entre les séries.'
    ],
    'v': 3,
    'en': 'Decline dumbbell press',
    'ct': 'libre',
    'sc': 23
  },
  'decline_mp': {
    'g': 36,
    'alt': [
      'decline_barre',
      'decline_md',
      'couche',
      'couche_h',
      'decline_halt',
      'decline_smith'
    ],
    'n': 'Développé décliné machine à poids',
    'c': 'machine',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [46],
    't': [
      'Ajuste l’assise pour que les poignées soient au bas de la poitrine.',
      'Pousse vers le bas et l’avant jusqu’à tendre presque les bras, puis reviens en 2 secondes.',
      'Garde le dos contre le dossier et les épaules basses.'
    ],
    'v': 3,
    'en': 'Selectorized decline press',
    'sc': 1
  },
  'incline_halt_neutre': {
    'g': 37,
    'alt': [
      'incline',
      'incline_md',
      'incline_mp',
      'incline_sm',
      'incline_po',
      'incline_h'
    ],
    'n': 'Développé incliné haltères prise neutre',
    'c': 'haltere',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [38, 4],
    't': [
      'Paumes face à face : les coudes restent plus près du corps, souvent plus doux pour les épaules.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ],
    'v': 3,
    'en': 'Neutral-grip incline dumbbell press',
    'ct': 'libre',
    'sc': 23
  },
  'landmine_poitrine': {
    'g': 34,
    'alt': [
      'incline',
      'incline_h',
      'incline_md',
      'incline_mp',
      'incline_sm',
      'elas_press'
    ],
    'n': 'Développé landmine à deux mains',
    'c': 'total',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [42],
    't': [
      'Tiens le bout de la barre à deux mains contre la poitrine, puis pousse en diagonale.',
      'Pousse vers le haut et l’avant jusqu’à tendre les bras, puis reviens à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'v': 3,
    'en': 'Two-hand landmine press',
    'sc': 7
  },
  'landmine_genou': {
    'g': 85,
    'alt': ['landmine_uni', 'pompe_hindoue', 'dips_pec', 'pompe_dive'],
    'n': 'Développé landmine à genoux',
    'c': 'total',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [42],
    't': [
      'Genou au sol du côté du bras qui pousse, fessier serré.',
      'Pousse vers le haut et l’avant jusqu’à tendre le bras, puis reviens à l’épaule.',
      'Garde les côtes basses et les hanches face à la barre.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Half-kneeling landmine press',
    'ct': 'un_cote',
    'sc': 7
  },
  'couche_conv_uni': {
    'g': 37,
    'alt': [
      'incline_conv',
      'incline_halt_uni',
      'incline_md',
      'incline_h',
      'incline',
      'couche_conv'
    ],
    'n': 'Développé incliné machine convergente à un bras',
    'c': 'disques',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [45],
    't': [
      'Pousse d’un bras. L’autre main tient sa poignée, laissée en bas sur son arrêt.',
      'Pousse vers le haut en suivant le rail, puis redescends en 2 secondes vers le haut de la poitrine.',
      'Garde le buste droit : ne le laisse pas tourner du côté qui pousse.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm iso-lateral incline press',
    'h': 1
  },
  'ohp_sol': {
    'g': 38,
    'alt': ['ohp_ar', 'ohp_h', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp'],
    'n': 'Développé militaire assis au sol',
    'c': 'barre',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap', 'abdos'],
    'o': [6],
    't': [
      'Assis au sol, jambes tendues, dos droit. Pars léger : les jambes n’aident plus.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 3,
    'en': 'Z press',
    'sc': 7
  },
  'poulie_press_uni': {
    'g': 34,
    'alt': [
      'elas_press',
      'poulie_press',
      'svend',
      'couche',
      'couche_h',
      'couche_md'
    ],
    'n': 'Développé poitrine à la poulie à un bras',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant', 'triceps', 'obliques'],
    'o': [55],
    't': [
      'Pied opposé au bras qui pousse en avant. Empêche le buste de tourner.',
      'Pousse devant toi jusqu’à tendre les bras, puis reviens lentement à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm cable chest press',
    'h': 1
  },
  'serre_smith': {
    'g': 40,
    'alt': [
      'serre_halt',
      'serre_barre',
      'serre_ez',
      'floor_halt',
      'floor_kb',
      'pompe_diamant'
    ],
    'n': 'Développé serré Smith machine',
    'c': 'disques',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [66, 2],
    't': [
      'Aligne la barre avec le bas de la poitrine et place les arrêts.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'N’approche pas trop les mains : une prise très étroite force sur les poignets.'
    ],
    'v': 3,
    'en': 'Smith machine close-grip bench press',
    'sc': 12
  },
  'serre_halt': {
    'g': 40,
    'alt': [
      'serre_smith',
      'serre_barre',
      'serre_ez',
      'floor_halt',
      'floor_kb',
      'pompe_diamant'
    ],
    'n': 'Développé serré haltères',
    'c': 'haltere',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [38, 2],
    't': [
      'Tiens les haltères paumes face à face, serrés l’un près de l’autre.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'Garde les poignets droits, au-dessus des coudes.'
    ],
    'v': 3,
    'en': 'Close-grip dumbbell press',
    'sc': 23
  },
  'ohp_kb2': {
    'g': 38,
    'alt': ['ohp', 'ohp_ar', 'ohp_ba', 'ohp_h', 'ohp_md', 'ohp_mp'],
    'n': 'Développé épaules kettlebells',
    'c': 'kb',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [41],
    't': [
      'Cale les kettlebells sur les avant-bras avant de pousser.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 3,
    'en': 'Double kettlebell press',
    'r': 'développé épaules kettlebell à un bras',
    'ct': 'libre',
    'sc': 24
  },
  'ohp_halt_uni': {
    'g': 38,
    'alt': ['ohp_kb', 'ohp_ba', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp_elas'],
    'n': 'Développé épaules haltère à un bras',
    'c': 'haltere',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap', 'obliques'],
    'o': [37],
    't': [
      'Main libre sur la hanche. Ne penche pas le buste du côté opposé.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm dumbbell shoulder press',
    'h': 1
  },
  'ohp_halt_alt': {
    'g': 38,
    'alt': ['ohp_ba', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp_elas', 'ohp'],
    'n': 'Développé épaules haltères alterné',
    'c': 'haltere',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [38],
    't': [
      'Un haltère reste à l’épaule pendant que l’autre monte.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 3,
    'en': 'Alternating dumbbell shoulder press',
    'h': 1
  },
  'hyper90': {
    'g': 54,
    'alt': ['superman', 'hyper45', 'hyper_ballon', 'lomb_mach', 'ghd_back'],
    'n': 'Extension au banc horizontal',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [5],
    't': [
      'Bassin sur le coussin, corps à l’horizontale au départ.',
      'Descends en pliant aux hanches, remonte jusqu’à aligner buste et jambes.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'v': 3,
    'en': 'Roman chair back extension',
    'sc': 15
  },
  'kick_f_md': {
    'g': 82,
    'alt': ['kick_f_poulie', 'kick_f_sol', 'kick_f_elas', 'kick_f_mach'],
    'n': 'Extension de hanche debout machine à disques',
    'c': 'disques',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [45],
    't': [
      'Pied sur l’appui, mains sur les poignées, pousse le talon en arrière.',
      'Pousse la jambe vers l’arrière, serre le fessier, reviens lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Rear kick machine',
    'ct': 'un_cote',
    'sc': 14
  },
  'ghd_ext': {
    'g': 54,
    'alt': [
      'rdl',
      'rdlbarre',
      'swing',
      'reverse_hyper',
      'hyper45',
      'rdl_uni_halt'
    ],
    'n': 'Extension de hanches au GHD',
    'c': 'lest',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires'],
    'o': [33],
    't': [
      'Coussins sous les cuisses, hanches libres, dos droit du début à la fin.',
      'Descends en pliant aux hanches, remonte jusqu’à aligner buste et jambes.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'v': 3,
    'en': 'GHD hip extension',
    'sc': 15
  },
  'poignet_ext': {
    'g': 66,
    'alt': [
      'poignet_halt',
      'poignet_ext_halt',
      'poignet_poulie',
      'rouleau',
      'poignet_barre',
      'poignet_dos'
    ],
    'n': 'Extension des poignets barre',
    'c': 'barre',
    'p': ['avant_bras'],
    's': [],
    'o': [6, 2],
    't': [
      'Avant-bras sur les cuisses ou le banc, paumes vers le bas, mains dans le vide. Plus léger que la flexion.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 3,
    'en': 'Barbell reverse wrist curl',
    'sc': 7
  },
  'ghd_back': {
    'g': 54,
    'alt': ['lomb_mach', 'hyper45', 'superman', 'hyper90', 'hyper_ballon'],
    'n': 'Extension du dos au GHD',
    'c': 'lest',
    'p': ['lombaires'],
    's': ['fessiers', 'ischios'],
    'o': [33],
    't': [
      'Bassin posé sur les coussins, enroule puis déroule le dos lentement.',
      'Enroule le dos vertèbre par vertèbre, puis déroule jusqu’à l’horizontale.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'v': 3,
    'en': 'GHD back extension',
    'sc': 15
  },
  'nuque_ez': {
    'g': 55,
    'alt': [
      'nuque_corde',
      'nuque_halt',
      'nuque_elas',
      'nuque_poulie_uni',
      'nuque_uni',
      'nuque_kb'
    ],
    'n': 'Extension nuque barre EZ',
    'c': 'total',
    'p': ['triceps'],
    's': [],
    'o': [8],
    't': [
      'Prise serrée, assis avec un dossier court ou debout.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'v': 3,
    'en': 'EZ-bar overhead extension',
    'sc': 7
  },
  'nuque_barre': {
    'g': 55,
    'alt': [
      'nuque_ez',
      'nuque_corde',
      'nuque_halt',
      'nuque_elas',
      'nuque_poulie_uni',
      'nuque_uni'
    ],
    'n': 'Extension nuque barre droite',
    'c': 'barre',
    'p': ['triceps'],
    'o': [6],
    't': [
      'Prise un peu plus serrée que les épaules, assis avec un dossier court ou debout.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'v': 3,
    'en': 'Barbell overhead extension'
  },
  'nuque_uni': {
    'g': 55,
    'alt': [
      'nuque_corde',
      'nuque_poulie_uni',
      'nuque_halt',
      'nuque_elas',
      'nuque_ez',
      'nuque_kb'
    ],
    'n': 'Extension nuque haltère à un bras',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [37],
    't': [
      'Un bras à la fois, main libre qui soutient le coude.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm overhead dumbbell extension',
    'ct': 'un_cote',
    'sc': 18
  },
  'nuque_poulie_uni': {
    'g': 55,
    'alt': [
      'nuque_halt',
      'nuque_uni',
      'nuque_corde',
      'nuque_elas',
      'nuque_ez',
      'nuque_kb'
    ],
    'n': 'Extension nuque à la poulie à un bras',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Dos à la poulie, une poignée, coude près de l’oreille.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm overhead cable extension',
    'ct': 'un_cote',
    'sc': 2
  },
  'nuque_elas': {
    'g': 55,
    'alt': [
      'nuque_corde',
      'nuque_halt',
      'nuque_ez',
      'nuque_poulie_uni',
      'nuque_uni',
      'nuque_kb'
    ],
    'n': 'Extension nuque élastique',
    'c': 'elastique',
    'p': ['triceps'],
    's': [],
    'o': [31],
    't': [
      'Élastique sous le pied arrière ou fixé en bas derrière toi.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band overhead triceps extension'
  },
  'tri_croise': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_barre',
      'tri_corde',
      'dips_mach',
      'nuque_halt'
    ],
    'n': 'Extension triceps aux poulies croisées',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Tiens chaque câble du côté opposé et tends les bras vers les côtés.',
      'Tends les bras vers le bas et l’extérieur, serre une seconde, puis reviens en freinant.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 3,
    'en': 'Cross-cable triceps extension',
    'ct': 'libre',
    'sc': 3
  },
  'tri_v': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_barre',
      'tri_corde',
      'dips_mach',
      'nuque_halt'
    ],
    'n': 'Extension triceps barre en V',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Barre en V, prise naturelle, poignets droits.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 3,
    'en': 'V-bar triceps pushdown',
    'sc': 2
  },
  'tri_trx': {
    'g': 57,
    'alt': [
      'tri_corps',
      'tri_sphinx',
      'front_ez',
      'tri_anneaux',
      'front_halt',
      'nuque_corde'
    ],
    'n': 'Extension triceps en suspension',
    'c': 'lest',
    'p': ['triceps'],
    's': ['abdos'],
    'o': [63],
    't': [
      'Dos aux points d’attache, mains devant le front.',
      'Plie seulement les coudes, puis tends les bras jusqu’au bout.',
      'Garde le corps droit et avance les pieds si c’est trop dur.'
    ],
    'v': 3,
    'en': 'Suspension triceps extension'
  },
  'tri_corps': {
    'g': 57,
    'alt': [
      'tri_trx',
      'tri_sphinx',
      'tri_anneaux',
      'front_ez',
      'front_halt',
      'nuque_corde'
    ],
    'n': 'Extension triceps à la barre basse',
    'c': 'lest',
    'p': ['triceps'],
    's': ['abdos'],
    'o': [9],
    't': [
      'Mains sur une barre basse, tête qui passe sous la barre.',
      'Plie seulement les coudes, puis tends les bras jusqu’au bout.',
      'Garde le corps droit et avance les pieds si c’est trop dur.'
    ],
    'v': 3,
    'en': 'Bodyweight triceps extension'
  },
  'fente_trx': {
    'g': 59,
    'alt': [
      'fente_barre',
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_arr_barre',
      'fente_kb'
    ],
    'n': 'Fente en suspension',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [63],
    't': [
      'Pied arrière dans la sangle, saute sur place pour trouver la bonne distance.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Suspension lunge',
    'ct': 'un_cote'
  },
  'fente_atg': {
    'g': 59,
    'alt': [
      'fente_barre',
      'fente_arr',
      'fentes',
      'fente_trx',
      'fente_arr_barre',
      'fente_kb'
    ],
    'n': 'Fente statique genou en avant',
    'c': 'lest',
    'p': ['quadris'],
    's': ['fessiers', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Pied avant surélevé au début, avance le genou loin devant, talon au sol. Sans douleur seulement.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'ATG split squat',
    'ct': 'un_cote',
    'sc': 15
  },
  'fente_smith': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_arr_corps',
      'fente_barre',
      'fente_poulie'
    ],
    'n': 'Fentes Smith machine',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [66],
    't': [
      'Avance un pied et garde l’autre en arrière, barre à la verticale du bassin.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Smith machine lunge',
    'ct': 'un_cote',
    'sc': 12
  },
  'fente_arr_barre': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_kb',
      'fente_trx',
      'fente_barre'
    ],
    'n': 'Fentes arrière barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6],
    't': [
      'Barre sur les trapèzes, recule un pied à la fois.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Barbell reverse lunge',
    'ct': 'un_cote',
    'sc': 7
  },
  'fente_rack': {
    'g': 59,
    'alt': [
      'fente_tete',
      'fente_arr',
      'fente_corps',
      'fente_halt_rack',
      'fente_kb',
      'fente_arr_corps'
    ],
    'n': 'Fentes barre en position avant',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6],
    't': [
      'Barre sur l’avant des épaules, coudes hauts.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Front-rack barbell lunge',
    'ct': 'un_cote',
    'sc': 7
  },
  'bulgares_barre': {
    'g': 60,
    'alt': [
      'bulgares',
      'bulgares_smith',
      'bulgares_corps',
      'bulgares_kb',
      'bulgares_poulie',
      'marchees_tete'
    ],
    'n': 'Fentes bulgares barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6, 2],
    't': [
      'Barre sur les trapèzes, dans un rack avec sécurités.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Barbell Bulgarian split squat',
    'ct': 'un_cote',
    'sc': 7
  },
  'fente_tete': {
    'g': 59,
    'alt': [
      'fente_rack',
      'fente_barre',
      'fentes',
      'fente_arr',
      'fente_corps',
      'fente_kb'
    ],
    'n': 'Fentes charge au-dessus de la tête',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'delt_ant', 'abdos'],
    'o': [28],
    't': [
      'Disque au-dessus de la tête, bras verrouillés, côtes basses.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Overhead lunge',
    'ct': 'un_cote',
    'sc': 20
  },
  'curtsy': {
    'g': 61,
    'alt': [
      'curtsy_halt',
      'fente_arr',
      'fente_corps',
      'fente_smith',
      'bulgares_corps',
      'bulgares_smith'
    ],
    'n': 'Fentes croisées',
    'c': 'lest',
    'p': ['fessiers', 'quadris'],
    's': ['moyen_fessier', 'adducteurs'],
    'o': [27],
    't': [
      'Pas arrière en diagonale, pas trop croisé.',
      'Croise une jambe derrière, descends droit, puis reviens.',
      'Garde le bassin de face et le genou avant stable.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Curtsy lunge',
    'ct': 'un_cote',
    'sc': 15
  },
  'fente_goblet_kb': {
    'g': 59,
    'alt': [
      'fentes',
      'bulgares',
      'fente_corps',
      'fente_arr_corps',
      'fente_arr',
      'fente_smith'
    ],
    'n': 'Fentes goblet kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [40],
    't': [
      'Kettlebell contre la poitrine, coudes près du corps, buste droit.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell goblet lunge'
  },
  'fente_halt_rack': {
    'g': 59,
    'alt': [
      'fente_barre',
      'fente_corps',
      'fente_kb',
      'fente_arr_corps',
      'fente_arr_barre',
      'fente_trx'
    ],
    'n': 'Fentes haltères en position avant',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38],
    't': [
      'Un bout de chaque haltère sur l’épaule, coudes devant.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Dumbbell front-rack lunge',
    'ct': 'un_cote',
    'sc': 23
  },
  'fente_kb': {
    'g': 59,
    'alt': [
      'fente_barre',
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_arr_barre',
      'fente_trx'
    ],
    'n': 'Fentes kettlebell en position avant',
    'c': 'kb',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [41],
    't': [
      'Kettlebells contre les avant-bras, buste bien droit.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell front-rack lunge',
    'ct': 'un_cote',
    'sc': 24
  },
  'fente_lat_halt': {
    'g': 62,
    'alt': [
      'fente_lat',
      'fente_glisse',
      'fente_corps',
      'fente_arr',
      'marchees_halt',
      'fente_smith'
    ],
    'n': 'Fentes latérales haltère',
    'c': 'haltere',
    'p': ['quadris', 'adducteurs', 'fessiers'],
    's': ['moyen_fessier'],
    'o': [37],
    't': [
      'Haltère contre la poitrine ou entre les jambes.',
      'Assieds-toi sur la jambe pliée, puis repousse pour revenir au centre.',
      'Garde les deux pieds à plat et le dos droit.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Dumbbell lateral lunge',
    'ct': 'un_cote',
    'sc': 18
  },
  'marchees_barre': {
    'g': 63,
    'alt': [
      'marchees_halt',
      'marchees_sac',
      'marchees_corps',
      'marchees_tete',
      'bulgares_smith',
      'fente_corps'
    ],
    'n': 'Fentes marchées barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6],
    't': [
      'Barre sur les trapèzes, couloir dégagé.',
      'Fais un grand pas, descends, puis avance directement l’autre jambe.',
      'Stabilise chaque pas avant de faire le suivant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Barbell walking lunge',
    'sc': 7
  },
  'marchees_tete': {
    'g': 63,
    'alt': [
      'marchees_sac',
      'marchees_barre',
      'marchees_corps',
      'marchees_halt',
      'fente_rack',
      'fente_tete'
    ],
    'n': 'Fentes marchées haltère au-dessus de la tête',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [37],
    't': [
      'Haltère au-dessus de la tête, bras verrouillé. Change de bras à mi-parcours.',
      'Fais un grand pas, descends, puis avance directement l’autre jambe.',
      'Stabilise chaque pas avant de faire le suivant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Dumbbell overhead walking lunge',
    'sc': 18
  },
  'poignet_barre': {
    'g': 66,
    'alt': [
      'poignet_halt',
      'poignet_ext_halt',
      'poignet_poulie',
      'rouleau',
      'poignet_ext',
      'poignet_dos'
    ],
    'n': 'Flexion des poignets barre',
    'c': 'barre',
    'p': ['avant_bras'],
    's': [],
    'o': [6, 2],
    't': [
      'Avant-bras sur les cuisses ou le banc, paumes vers le haut, mains dans le vide.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 3,
    'en': 'Barbell wrist curl',
    'sc': 7
  },
  'poignet_halt': {
    'g': 66,
    'alt': [
      'poignet_barre',
      'poignet_ext',
      'poignet_poulie',
      'rouleau',
      'poignet_ext_halt',
      'poignet_prono'
    ],
    'n': 'Flexion des poignets haltères',
    'c': 'haltere',
    'p': ['avant_bras'],
    's': [],
    'o': [38, 2],
    't': [
      'Avant-bras sur les cuisses ou le banc, paumes vers le haut.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 3,
    'en': 'Dumbbell wrist curl',
    'sc': 23
  },
  'flex_lat_banc': {
    'g': 65,
    'alt': [
      'flex_lat',
      'flex_lat_poulie',
      'flex_lat_barre',
      'crunch_oblique',
      'laterale_dyn',
      'pallof'
    ],
    'n': 'Flexion latérale au banc à lombaires',
    'c': 'lest',
    'p': ['obliques'],
    's': ['lombaires'],
    'o': [5],
    't': [
      'Hanche contre le coussin, pieds calés l’un devant l’autre.',
      'Penche-toi droit sur le côté, puis remonte avec les obliques.',
      'Ne pars ni en avant ni en arrière.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Roman chair side bend',
    'ct': 'un_cote',
    'sc': 15
  },
  'flex_lat_poulie': {
    'g': 65,
    'alt': [
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_barre',
      'crunch_oblique',
      'laterale_dyn',
      'pallof_elas'
    ],
    'n': 'Flexion latérale à la poulie',
    'c': 'machine',
    'p': ['obliques'],
    's': ['lombaires'],
    'o': [55],
    't': [
      'Poulie basse, poignée du côté de la machine.',
      'Penche-toi droit sur le côté, puis remonte avec les obliques.',
      'Ne pars ni en avant ni en arrière.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cable side bend',
    'ct': 'un_cote',
    'sc': 2
  },
  'sac_frappe': {
    'g': 13,
    'alt': ['shadow'],
    'n': 'Frappe au sac',
    'c': 'lest',
    'p': ['delt_ant', 'obliques'],
    's': ['triceps', 'abdos', 'mollets'],
    'o': [61],
    't': [
      'Bandes et gants obligatoires, poignet droit à l’impact.',
      'Tourne la hanche à chaque coup et ramène la main au visage.',
      'Ne verrouille pas le coude en bout de coup.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Heavy bag work'
  },
  'ondes_slam': {
    'g': 20,
    'alt': ['ondes_alt', 'ondes_double'],
    'n': 'Frappes au sol aux cordes',
    'c': 'lest',
    'p': ['delt_ant', 'delt_lat'],
    's': ['abdos', 'avant_bras', 'dos'],
    'o': [25],
    't': [
      'Lève les deux cordes, puis frappe le sol avec tout le corps.',
      'Garde un demi-squat, dos droit, et bouge les bras vite.',
      'Respire et avance d’un pas si les vagues meurent avant l’ancrage.'
    ],
    'ms': 'reps_duree',
    'v': 3,
    'en': 'Battle rope slam'
  },
  'masse': {
    'g': 93,
    'alt': ['russe', 'bucheron_haut', 'rot_mach', 'moulin', 'rot_landmine'],
    'n': 'Frappes à la masse',
    'c': 'lest',
    'p': ['obliques', 'dos'],
    's': ['delt_ant', 'avant_bras', 'abdos'],
    'o': [47, 52],
    't': [
      'Pieds larges face au pneu, change de côté à chaque série.',
      'Lève, laisse glisser la main du haut vers le bas, puis frappe à plat.',
      'Zone libre autour de toi, attention au rebond du manche.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Sledgehammer strike',
    'ct': 'un_cote'
  },
  'fl_full': {
    'g': 67,
    'alt': [
      'fl_ecart',
      'fl_uni',
      'fl_victorian',
      'planche_inversee_fig',
      'croix'
    ],
    'n': 'Front lever complet',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Jambes serrées, corps droit des épaules aux pieds.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Full front lever',
    'a': 1
  },
  'fl_groupe': {
    'g': 67,
    'alt': [
      'fl_groupe_av',
      'fl_ecart',
      'fl_victorian',
      'planche_inversee_fig',
      'croix'
    ],
    'n': 'Front lever groupé',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Genoux contre la poitrine, dos parallèle au sol.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Tuck front lever',
    'a': 1
  },
  'fl_ecart': {
    'g': 67,
    'alt': [
      'fl_full',
      'fl_uni',
      'fl_victorian',
      'planche_inversee_fig',
      'croix'
    ],
    'n': 'Front lever jambes écartées',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Jambes tendues et écartées.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Straddle front lever',
    'a': 1
  },
  'arch': {
    'g': 78,
    'alt': ['planche_inv', 'bird_dog'],
    'n': 'Gainage arqué',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['delt_post'],
    'o': [27],
    't': [
      'À plat ventre, bras tendus devant.',
      'Décolle bras, poitrine et jambes, puis tiens.',
      'Serre les fessiers et regarde le sol.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Arch hold'
  },
  'mob_cheville': {
    'g': 94,
    'alt': ['mob_mollet', 'rouleau_mollet'],
    'n': 'Genou au mur',
    'c': 'lest',
    'p': ['mollets'],
    's': ['tibial'],
    'o': [27, 49],
    't': [
      'Pied à quelques centimètres du mur, touche-le avec le genou sans lever le talon.',
      'Avance lentement, reste quelques secondes, reviens.',
      'Pas de douleur dans l’articulation.'
    ],
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Knee-to-wall ankle mobilization',
    'ct': 'un_cote'
  },
  'genoux_coudes': {
    'g': 129,
    'alt': [
      'jambes_chaise',
      'genoux_susp',
      'genoux_chaise',
      'jambes_susp',
      'ttr',
      'vup'
    ],
    'n': 'Genoux aux coudes',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [9],
    't': [
      'Penche-toi un peu en arrière et amène les genoux au contact des coudes.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 3,
    'en': 'Knees-to-elbows'
  },
  'mob_wall_slide': {
    'g': 96,
    'alt': ['rouleau_dos'],
    'n': 'Glissés de bras au mur',
    'c': 'lest',
    'p': ['dentele', 'trap'],
    's': ['coiffe'],
    'o': [27, 49],
    't': [
      'Dos au mur, avant-bras contre lui, fais-les glisser vers le haut.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'z': 1,
    'v': 3,
    'en': 'Wall slide'
  },
  'ghr': {
    'g': 107,
    'alt': [
      'nordic',
      'nordic_ass',
      'legcurl_glisse',
      'legcurl_swiss',
      'legcurl_trx',
      'legcurl'
    ],
    'n': 'Glute-ham raise',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [33],
    't': [
      'Genoux juste derrière le coussin, pieds contre la plaque.',
      'Descends d’un bloc le plus lentement possible, puis remonte.',
      'Ne casse pas aux hanches. Peu de reps au début : courbatures fortes.'
    ],
    'v': 3,
    'en': 'Glute-ham raise',
    'sc': 15
  },
  'good_morning': {
    'g': 71,
    'alt': [
      'good_elas',
      'good_assis',
      'deadlift',
      'lomb_mach',
      'ghd_back',
      'sdt_halt'
    ],
    'n': 'Good morning barre',
    'c': 'barre',
    'p': ['ischios', 'lombaires'],
    's': ['fessiers'],
    'o': [6, 57],
    't': [
      'Barre sur les trapèzes comme au squat, sécurités réglées à hauteur de poitrine penchée.',
      'Recule les hanches, buste qui s’incline, puis redresse-toi en serrant les fessiers.',
      'Commence barre à vide. Arrête-toi avant que le dos s’arrondisse.'
    ],
    'v': 3,
    'en': 'Barbell good morning',
    'sc': 7
  },
  'good_elas': {
    'g': 71,
    'alt': [
      'lomb_mach',
      'sdt_halt',
      'sdt_kb',
      'deadlift',
      'sdt_mach',
      'ghd_back'
    ],
    'n': 'Good morning élastique',
    'c': 'elastique',
    'p': ['ischios', 'lombaires'],
    's': ['fessiers'],
    'o': [31],
    't': [
      'Élastique sous les pieds et derrière les épaules, pas sur la nuque.',
      'Recule les hanches, buste qui s’incline, puis redresse-toi en serrant les fessiers.',
      'Commence avec un élastique léger. Arrête-toi avant que le dos s’arrondisse.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band good morning'
  },
  'corde_sans': {
    'g': 19,
    'alt': [
      'corde',
      'corde_L',
      'tract_supi',
      'tract_butterfly',
      'tirage_supi',
      'tract_ass'
    ],
    'n': 'Grimper de corde sans les jambes',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['avant_bras', 'abdos'],
    'o': [24],
    't': [
      'Jambes libres, petites prises rapprochées. Garde de la force pour descendre.',
      'Monte une main après l’autre, puis redescends main sous main.',
      'Ne glisse jamais sur la corde : brûlures assurées.'
    ],
    'v': 3,
    'en': 'Legless rope climb'
  },
  'hack_inverse': {
    'g': 74,
    'alt': ['hack', 'vsquat', 'air_squat', 'squat_sm', 'goblet', 'goblet_kb'],
    'n': 'Hack squat face au dossier',
    'c': 'disques',
    'p': ['fessiers', 'quadris'],
    's': ['ischios'],
    'o': [45],
    't': [
      'Tourné vers le dossier, épaules calées sous les coussins, pieds à largeur d’épaules.',
      'Recule les hanches en descendant, puis repousse la plateforme.',
      'Garde le dos plat, poitrine vers le dossier.'
    ],
    'v': 3,
    'en': 'Reverse hack squat',
    'sc': 12
  },
  'halo': {
    'g': 75,
    'alt': [
      'halo_disque',
      'lat_mach',
      'laterales',
      'lat_poulie',
      'lat_assis',
      'lat_elas'
    ],
    'n': 'Halo kettlebell',
    'c': 'kb',
    'p': ['delt_lat', 'coiffe'],
    's': ['triceps', 'abdos'],
    'o': [40],
    't': [
      'Tiens la poignée à deux mains, la boule pend dessous.',
      'Tourne lentement autour de la tête, dans un sens puis dans l’autre.',
      'Garde les côtes basses et la tête immobile.'
    ],
    'v': 3,
    'en': 'Kettlebell halo',
    'sc': 16
  },
  'shrug_smith': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_halt',
      'shrug_mach',
      'shrug_trap',
      'shrug_dos',
      'shrug_poulie'
    ],
    'n': 'Haussements Smith machine',
    'c': 'disques',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [66],
    't': [
      'Débloque la barre à hauteur de mi-cuisse.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 3,
    'en': 'Smith machine shrug',
    'sc': 12
  },
  'shrug_trap': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_dos',
      'shrug_poulie'
    ],
    'n': 'Haussements barre hexagonale',
    'c': 'total',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [10],
    't': [
      'Place-toi au centre de la barre hexagonale, poids réparti sur tout le pied.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 3,
    'en': 'Trap bar shrug',
    'sc': 7
  },
  'shrug_kb': {
    'g': 76,
    'alt': [
      'shrug_halt',
      'shrug_barre',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_dos'
    ],
    'n': 'Haussements kettlebells',
    'c': 'kb',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [41],
    't': [
      'Une kettlebell dans chaque main, bras le long du corps, regard droit devant.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 3,
    'en': 'Kettlebell shrug'
  },
  'shrug_mach': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_halt',
      'shrug_smith',
      'shrug_trap',
      'shrug_dos',
      'shrug_poulie'
    ],
    'n': 'Haussements machine',
    'c': 'machine',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [46],
    't': [
      'Règle la hauteur pour partir épaules basses, bras tendus.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 3,
    'en': 'Shrug machine',
    'sc': 1
  },
  'hip_thrust_smith': {
    'g': 77,
    'alt': [
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_halt',
      'hip_thrust_elas',
      'pont',
      'hip_thrust_uni'
    ],
    'n': 'Hip thrust Smith machine',
    'c': 'disques',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [66, 2],
    't': [
      'Banc stable parallèle à la barre, mousse sur les hanches.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'v': 3,
    'en': 'Smith machine hip thrust',
    'sc': 12
  },
  'hip_thrust_kb': {
    'g': 77,
    'alt': [
      'hip_thrust_halt',
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_smith',
      'hip_thrust_elas',
      'pont'
    ],
    'n': 'Hip thrust kettlebell',
    'c': 'kb',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [40, 2],
    't': [
      'Kettlebell posée sur le bassin, tenue à deux mains.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'v': 3,
    'en': 'Kettlebell hip thrust'
  },
  'hip_thrust_uni': {
    'g': 77,
    'alt': [
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_btk',
      'hip_thrust_halt',
      'hip_thrust_smith',
      'hip_thrust_elas'
    ],
    'n': 'Hip thrust à une jambe',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [27, 2],
    't': [
      'Un pied au sol, l’autre jambe pliée. Garde le bassin horizontal.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-leg hip thrust',
    'ct': 'un_cote',
    'sc': 15
  },
  'hip_thrust_elas': {
    'g': 77,
    'alt': [
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_halt',
      'hip_thrust_smith',
      'pont',
      'hip_thrust_uni'
    ],
    'n': 'Hip thrust élastique',
    'c': 'elastique',
    'p': ['fessiers'],
    's': ['moyen_fessier', 'ischios'],
    'o': [31, 2],
    't': [
      'Élastique au-dessus des genoux, pousse-les vers l’extérieur.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band hip thrust'
  },
  'push_jerk_halt': {
    'g': 79,
    'alt': [
      'push_jerk',
      'split_jerk',
      'jerk_kb',
      'jerk_kb2',
      'push_press_halt',
      'landmine_push'
    ],
    'n': 'Jeté en flexion haltères',
    'c': 'haltere',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [38],
    't': [
      'Haltères aux épaules, réception genoux pliés, bras tendus.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'v': 3,
    'en': 'Dumbbell push jerk',
    'sc': 23
  },
  'jerk_kb': {
    'g': 79,
    'alt': [
      'push_jerk',
      'split_jerk',
      'push_jerk_halt',
      'push_press_halt',
      'landmine_push',
      'push_press_kb'
    ],
    'n': 'Jeté kettlebell',
    'c': 'kb',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [40],
    't': [
      'Kettlebell contre l’avant-bras, deux flexions rapides des genoux.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell jerk',
    'ct': 'un_cote',
    'sc': 16
  },
  'kick_f_elas': {
    'g': 82,
    'alt': ['kick_f_poulie', 'kick_f_mach', 'kick_f_sol', 'kick_f_md'],
    'n': 'Kickback fessier élastique',
    'c': 'elastique',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [31],
    't': [
      'Élastique au-dessus des genoux ou autour des pieds.',
      'Pousse la jambe vers l’arrière, serre le fessier, reviens lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 3,
    'en': 'Band glute kickback',
    'ct': 'un_cote'
  },
  'kick_halt': {
    'g': 83,
    'alt': [
      'kick_poulie',
      'nuque_corde',
      'tri_elas',
      'tri_mach',
      'front_ez',
      'nuque_halt'
    ],
    'n': 'Kickback haltères',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [38],
    't': [
      'Buste penché, dos plat, bras parallèles au sol.',
      'Tends l’avant-bras vers l’arrière, tiens une seconde, reviens à l’angle droit.',
      'Garde le bras collé au corps, sans le balancer.'
    ],
    'v': 3,
    'en': 'Dumbbell triceps kickback',
    'ct': 'libre',
    'sc': 23
  },
  'kick_poulie': {
    'g': 83,
    'alt': [
      'kick_halt',
      'nuque_halt',
      'tri_elas',
      'tri_mach',
      'front_ez',
      'nuque_corde'
    ],
    'n': 'Kickback à la poulie',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Poulie basse devant toi, tiens le câble directement si la poignée gêne.',
      'Tends l’avant-bras vers l’arrière, tiens une seconde, reviens à l’angle droit.',
      'Garde le bras collé au corps, sans le balancer.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cable triceps kickback',
    'ct': 'un_cote',
    'sc': 2
  },
  'slam_lat': {
    'g': 84,
    'alt': ['slam', 'lancer_touche'],
    'n': 'Lancer au sol latéral',
    'c': 'total',
    'p': ['dos', 'abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [65],
    't': [
      'Lance le ballon à côté de ton pied, en tournant le buste.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Side slam',
    'ct': 'un_cote',
    'sc': 19
  },
  'slam_rot': {
    'g': 84,
    'alt': ['russe', 'bucheron_haut', 'rot_mach'],
    'n': 'Lancer rotatif au mur',
    'c': 'total',
    'p': ['obliques'],
    's': ['abdos', 'fessiers'],
    'o': [48],
    't': [
      'De profil par rapport au mur, tourne les hanches puis lance.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Rotational medicine ball throw',
    'ct': 'un_cote',
    'sc': 19
  },
  'legcurl_md': {
    'g': 87,
    'alt': [
      'legcurl',
      'legcurl_elas',
      'legcurl_halt',
      'legcurl_as',
      'legcurl_poulie',
      'legcurl_glisse'
    ],
    'n': 'Leg curl couché machine à disques',
    'c': 'disques',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés et place le rouleau juste au-dessus des talons.',
      'Ramène les talons vers les fesses, puis reviens en 2 à 3 secondes.',
      'Garde le bassin sur le banc : s’il se soulève, allège.'
    ],
    'v': 3,
    'en': 'Plate-loaded lying leg curl',
    'ct': 'libre',
    'sc': 12
  },
  'legcurl_elas': {
    'g': 87,
    'alt': [
      'legcurl',
      'legcurl_md',
      'legcurl_halt',
      'legcurl_poulie',
      'legcurl_glisse',
      'legcurl_swiss'
    ],
    'n': 'Leg curl couché élastique',
    'c': 'elastique',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [31],
    't': [
      'Élastique autour des chevilles, fixé bas derrière tes pieds.',
      'Ramène les talons vers les fesses, puis reviens en 2 à 3 secondes.',
      'Garde le bassin sur le banc : s’il se soulève, allège.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band leg curl'
  },
  'legcurl_debout': {
    'g': 88,
    'alt': [
      'legcurl_poulie',
      'legcurl_genou',
      'legcurl',
      'legcurl_elas',
      'legcurl_halt',
      'legcurl_glisse'
    ],
    'n': 'Leg curl debout à une jambe',
    'c': 'machine',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [46],
    't': [
      'Cuisse contre l’appui, rouleau au-dessus du talon.',
      'Plie le genou jusqu’au bout, puis redescends lentement.',
      'Garde la cuisse immobile et ne te cambre pas.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Standing single-leg curl',
    'ct': 'un_cote',
    'sc': 1
  },
  'legcurl_trx': {
    'g': 89,
    'alt': [
      'legcurl_glisse',
      'legcurl_swiss',
      'nordic_ass',
      'nordic',
      'legcurl',
      'legcurl_as'
    ],
    'n': 'Leg curl en suspension',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [63],
    't': [
      'Talons dans les sangles, à une trentaine de centimètres du sol.',
      'Ramène les talons vers les fesses, puis éloigne-les en freinant.',
      'Garde le bassin haut pendant toute la série.'
    ],
    'v': 3,
    'en': 'Suspension leg curl'
  },
  'legcurl_glisse': {
    'g': 89,
    'alt': [
      'legcurl_swiss',
      'legcurl_trx',
      'nordic_ass',
      'nordic',
      'legcurl',
      'legcurl_as'
    ],
    'n': 'Leg curl glissé au sol',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [29],
    't': [
      'Talons sur des patins ou des chiffons, sur un sol lisse.',
      'Ramène les talons vers les fesses, puis éloigne-les en freinant.',
      'Garde le bassin haut pendant toute la série.'
    ],
    'v': 3,
    'en': 'Slider leg curl'
  },
  'legcurl_swiss': {
    'g': 89,
    'alt': [
      'legcurl_glisse',
      'legcurl_trx',
      'nordic_ass',
      'nordic',
      'legcurl',
      'legcurl_as'
    ],
    'n': 'Leg curl sur ballon',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [69],
    't': [
      'Talons au centre du ballon, bras écartés au sol pour l’équilibre.',
      'Ramène les talons vers les fesses, puis éloigne-les en freinant.',
      'Garde le bassin haut pendant toute la série.'
    ],
    'v': 3,
    'en': 'Stability ball leg curl'
  },
  'legext_md': {
    'g': 90,
    'alt': ['legext', 'legext_elas', 'nordic_inv'],
    'n': 'Leg extension machine à disques',
    'c': 'disques',
    'p': ['quadris'],
    's': [],
    'o': [45],
    't': [
      'Équilibre les disques et vérifie que les genoux sont sur l’axe.',
      'Tends les jambes, tiens une seconde, redescends en 2 à 3 secondes.',
      'Garde les fesses sur le siège et ne lance pas la charge.'
    ],
    'v': 3,
    'en': 'Plate-loaded leg extension',
    'ct': 'libre',
    'sc': 12
  },
  'man_maker': {
    'g': 91,
    'alt': ['devils_press', 'snatch_balance', 'snatch_drop', 'renegade'],
    'n': 'Man maker',
    'c': 'haltere',
    'p': ['pec', 'dos', 'quadris', 'delt_ant'],
    's': ['abdos', 'triceps', 'fessiers'],
    'o': [38],
    't': [
      'Une pompe, un rowing par bras, debout, épaulé, puis poussée.',
      'Enchaîne sans te presser et garde le dos plat à chaque passage au sol.',
      'Haltères à base plate, charge modérée : la technique baisse vite avec la fatigue.'
    ],
    'v': 3,
    'en': 'Man maker',
    'sc': 23
  },
  'chenille': {
    'g': 33,
    'alt': ['ours', 'ours_sled', 'porte_avant', 'tgu_demi'],
    'n': 'Marche de la chenille',
    'c': 'lest',
    'p': ['abdos', 'delt_ant'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Debout, pose les mains au sol devant tes pieds.',
      'Avance les mains jusqu’en planche, puis ramène les pieds à petits pas.',
      'Plie les genoux si les ischios tirent.'
    ],
    'v': 3,
    'en': 'Inchworm'
  },
  'mob_poignets': {
    'g': 94,
    'alt': [],
    'n': 'Mobilité des poignets au sol',
    'c': 'lest',
    'p': ['avant_bras'],
    's': [],
    'o': [27],
    't': [
      'À quatre pattes, doigts vers l’avant puis vers toi, bascule doucement.',
      'Avance lentement, reste quelques secondes, reviens.',
      'Pas de douleur dans l’articulation.'
    ],
    'z': 1,
    'v': 3,
    'en': 'Wrist rocks'
  },
  'mollets_as_halt': {
    'g': 99,
    'alt': [
      'mollets_as',
      'mollets_as_barre',
      'mollets_de',
      'mollets_corps',
      'mollets',
      'mollets_smith'
    ],
    'n': 'Mollets assis haltères',
    'c': 'haltere',
    'p': ['mollets'],
    's': [],
    'o': [38, 2],
    't': [
      'Un haltère sur chaque genou, avant des pieds sur une cale.',
      'Descends les talons, puis monte au maximum et tiens une seconde.',
      'Pousse avec le gros orteil aussi, sans rouler sur l’extérieur du pied.'
    ],
    'v': 3,
    'en': 'Seated dumbbell calf raise',
    'sc': 23
  },
  'mollets_hack': {
    'g': 101,
    'alt': [
      'mollets_presse',
      'mollets_horiz',
      'mollets_corps',
      'mollets',
      'mollets_smith',
      'mollets_as'
    ],
    'n': 'Mollets au hack squat',
    'c': 'disques',
    'p': ['mollets'],
    'o': [45],
    't': [
      'Épaules sous les appuis, avant des pieds sur le bord bas de la plateforme, jambes presque tendues.',
      'Monte sur la pointe des pieds, marque un court arrêt, puis descends les talons lentement.',
      'Garde les sécurités à portée de main et les pieds bien accrochés.'
    ],
    'v': 3,
    'en': 'Hack squat calf raise'
  },
  'mollets_horiz': {
    'g': 101,
    'alt': [
      'mollets_presse',
      'mollets_corps',
      'mollets',
      'mollets_smith',
      'mollets_as',
      'mollets_halt'
    ],
    'n': 'Mollets machine horizontale',
    'c': 'machine',
    'p': ['mollets'],
    's': [],
    'o': [46],
    't': [
      'Assis dos calé, jambes presque tendues, orteils sur la plaque.',
      'Pousse la plateforme avec l’avant des pieds, puis laisse revenir les orteils vers toi.',
      'Garde les sécurités en place et les pieds bien accrochés.'
    ],
    'v': 3,
    'en': 'Horizontal calf machine',
    'ct': 'libre',
    'sc': 1
  },
  'corde_pull': {
    'g': 19,
    'alt': [
      'tract_supi',
      'tirage_supi',
      'tract_elas',
      'tract_ass',
      'tract_lat',
      'tirage_elas'
    ],
    'n': 'Montée de corde depuis le sol',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['avant_bras', 'abdos'],
    'o': [24],
    't': [
      'Couché, corps droit, monte main par main jusqu’à être debout.',
      'Monte une main après l’autre, puis redescends main sous main.',
      'Ne glisse jamais sur la corde : brûlures assurées.'
    ],
    'v': 3,
    'en': 'Lying-to-standing rope pull'
  },
  'moulin': {
    'g': 105,
    'alt': [
      'moulin_halt',
      'bent_press',
      'russe',
      'bucheron_haut',
      'rot_mach',
      'rot_landmine'
    ],
    'n': 'Moulin kettlebell',
    'c': 'kb',
    'p': ['obliques'],
    's': ['ischios', 'delt_ant', 'fessiers'],
    'o': [40],
    't': [
      'Kettlebell au-dessus de la tête, pieds tournés du côté libre.',
      'Pousse la hanche du côté chargé, descends la main libre le long de la jambe.',
      'Bras chargé vertical, yeux sur la charge, dos long.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell windmill',
    'ct': 'un_cote',
    'sc': 16
  },
  'grimpeur_croise': {
    'g': 72,
    'alt': [
      'grimpeur',
      'grimpeur_glisse',
      'genoux_chaise',
      'genoux_susp',
      'situp',
      'situp_decl'
    ],
    'n': 'Mountain climber croisé',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Amène chaque genou vers le coude opposé.',
      'Change de jambe rapidement, en rythme, en laissant le bassin tourner un peu.',
      'Garde les épaules au-dessus des mains et les fesses basses.'
    ],
    'v': 3,
    'en': 'Cross-body mountain climber'
  },
  'mu_elas': {
    'g': 106,
    'alt': [
      'mu_anneaux_kip',
      'mu_barre_kip',
      'mu_anneaux',
      'mu_neg',
      'appui',
      'planche_inversee_fig'
    ],
    'n': 'Muscle-up assisté à l’élastique',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [9, 31],
    't': [
      'Élastique sous les pieds ou les genoux, travaille surtout le passage.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 3,
    'en': 'Band-assisted muscle-up'
  },
  'mu_anneaux': {
    'g': 106,
    'alt': [
      'mu_barre',
      'mu_barre_kip',
      'mu_anneaux_kip',
      'mu_transition',
      'planche_inversee_fig',
      'appui'
    ],
    'n': 'Muscle-up strict aux anneaux',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Prise avec le poignet au-dessus de l’anneau, anneaux collés à la poitrine au passage.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 3,
    'en': 'Strict ring muscle-up',
    'sc': 15
  },
  'mu_barre': {
    'g': 106,
    'alt': [
      'mu_anneaux_kip',
      'mu_anneaux',
      'mu_barre_kip',
      'mu_elas',
      'planche_inversee_fig',
      'appui'
    ],
    'n': 'Muscle-up strict à la barre',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [9],
    't': [
      'Prise profonde sur la barre, tire vers le nombril sans élan.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 3,
    'en': 'Strict bar muscle-up',
    'sc': 15
  },
  'nordic_ass': {
    'g': 107,
    'alt': [
      'ghr',
      'nordic',
      'legcurl_glisse',
      'legcurl_swiss',
      'legcurl_trx',
      'legcurl'
    ],
    'n': 'Nordic curl assisté',
    'c': 'lest',
    'p': ['ischios'],
    's': ['fessiers'],
    'o': [67, 31],
    't': [
      'Chevilles bloquées, tiens à deux mains un élastique fixé en hauteur devant toi.',
      'Descends d’un bloc le plus lentement possible, puis remonte.',
      'Ne casse pas aux hanches. Peu de reps au début : courbatures fortes.'
    ],
    'v': 3,
    'en': 'Assisted Nordic curl'
  },
  'nordic_inv': {
    'g': 108,
    'alt': ['legext', 'legext_elas'],
    'n': 'Nordic inversé',
    'c': 'lest',
    'p': ['quadris'],
    's': ['abdos'],
    'o': [27],
    't': [
      'À genoux sur un tapis, fessiers serrés, tiens un élastique au besoin.',
      'Penche-toi en arrière d’un bloc, puis remonte avec les cuisses.',
      'Reste dans une amplitude sans douleur au genou.'
    ],
    'v': 3,
    'en': 'Reverse Nordic curl'
  },
  'oiseau_trx': {
    'g': 109,
    'alt': [
      'oiseau',
      'oiseau_debout',
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau_poulie',
      'reverse_pec'
    ],
    'n': 'Oiseau en suspension',
    'c': 'lest',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [63],
    't': [
      'Face aux points d’attache, corps droit incliné en arrière.',
      'Ouvre les bras en croix pour te redresser, puis reviens lentement.',
      'Garde les coudes presque tendus et le bassin aligné.'
    ],
    'v': 3,
    'en': 'Suspension reverse fly'
  },
  'oiseau_poulie': {
    'g': 109,
    'alt': [
      'oiseau',
      'oiseau_debout',
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau_trx',
      'reverse_pec'
    ],
    'n': 'Oiseau à la poulie basse',
    'c': 'machine',
    'p': ['delt_post'],
    's': ['trap'],
    'o': [55],
    't': [
      'Buste penché entre deux poulies basses, chaque main tient le câble du côté opposé.',
      'Ouvre les bras sur les côtés jusqu’à hauteur du dos, puis redescends lentement.',
      'Garde le buste immobile et la nuque longue : pas d’élan.'
    ],
    'v': 3,
    'en': 'Bent-over cable reverse fly',
    'sc': 3
  },
  'mob_thoracique': {
    'g': 95,
    'alt': ['mob_enfant', 'mob_dorsaux', 'rouleau_dorsaux', 'rouleau_dos'],
    'n': 'Ouverture thoracique à quatre pattes',
    'c': 'lest',
    'p': ['dos'],
    's': ['obliques'],
    'o': [27],
    't': [
      'À quatre pattes, une main derrière la tête, tourne le coude vers le plafond.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Quadruped thoracic rotation',
    'ct': 'un_cote'
  },
  'lancer_poitrine': {
    'g': 84,
    'alt': ['lancer_couche'],
    'n': 'Passe de poitrine au mur',
    'c': 'total',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [48],
    't': [
      'Face au mur, pousse le ballon depuis la poitrine.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'v': 3,
    'en': 'Medicine ball chest pass',
    'sc': 19
  },
  'pogo': {
    'g': 147,
    'alt': ['saut_lat_ligne', 'hop_uni'],
    'n': 'Petits sauts de chevilles',
    'c': 'lest',
    'p': ['mollets'],
    's': ['quadris'],
    'o': [27],
    't': [
      'Debout, jambes presque tendues, mains sur les hanches ou bras libres.',
      'Enchaîne des rebonds rapides sur l’avant du pied.',
      'Contacts très courts et sauts bas. Arrête si le tendon d’Achille tire.'
    ],
    'v': 3,
    'en': 'Pogo hops'
  },
  'pierre': {
    'g': 17,
    'alt': [
      'dball',
      'sac_epaule',
      'fut',
      'sac_par_dessus',
      'marches_force',
      'sled_avant'
    ],
    'n': 'Pierre d’Atlas',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [50],
    't': [
      'Pierre entre les pieds, bras enroulés dessous. Manchons conseillés.',
      'Amène l’objet aux cuisses, serre-le contre toi, puis tends les hanches.',
      'Ne tire pas avec les biceps, surtout paumes vers le haut.'
    ],
    'v': 3,
    'en': 'Atlas stone',
    'sc': 17
  },
  'gripper': {
    'g': 123,
    'alt': [
      'doigts',
      'gripper_mach',
      'pince_disque',
      'tenue_barre',
      'fermier',
      'fermier_kb'
    ],
    'n': 'Pince à main',
    'c': 'lest',
    'p': ['avant_bras'],
    's': [],
    'o': [35],
    't': [
      'Place la pince au creux de la main et ferme-la jusqu’au contact.',
      'Serre à fond, tiens un instant, puis rouvre lentement.',
      'Ne laisse pas la pince s’ouvrir d’un coup.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Hand gripper',
    'ct': 'un_cote'
  },
  'pince_disque': {
    'g': 123,
    'alt': [
      'tenue_barre',
      'suspension',
      'gripper',
      'doigts',
      'gripper_mach',
      'suspension_active'
    ],
    'n': 'Pincement de disques',
    'c': 'total',
    'p': ['avant_bras'],
    's': [],
    'o': [28],
    't': [
      'Pince un ou deux disques lisses entre le pouce et les doigts.',
      'Serre sans relâcher et respire normalement.',
      'Arrête avant que la charge t’échappe, pieds hors de sa trajectoire.'
    ],
    'd': 1,
    'ms': 'charge_duree',
    'v': 3,
    'en': 'Plate pinch',
    'sc': 20
  },
  'pistol_ass': {
    'g': 112,
    'alt': [
      'pistol_box',
      'pistol',
      'pistol_smith',
      'squat',
      'goblet_kb',
      'pendulum'
    ],
    'n': 'Pistol squat assisté',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [63],
    't': [
      'Tiens les sangles et réduis l’aide des bras peu à peu.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Assisted pistol squat',
    'ct': 'un_cote'
  },
  'pl_full': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_ecart',
      'pl_demi',
      'pl_maltaise',
      'bl_full',
      'press_flechi'
    ],
    'n': 'Planche complète',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Jambes serrées et tendues, corps à l’horizontale.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Full planche'
  },
  'add_copenhague': {
    'g': 1,
    'alt': ['add_mach', 'add_ballon', 'add_poulie', 'add_elas', 'add_couche'],
    'n': 'Planche de Copenhague',
    'c': 'lest',
    'p': ['adducteurs'],
    's': ['obliques'],
    'o': [27, 2],
    't': [
      'Pose la jambe du haut sur un banc, coude sous l’épaule.',
      'Monte le bassin et reste aligné de la tête aux pieds.',
      'Commence avec le genou sur le banc, plus facile que la cheville.'
    ],
    'd': 1,
    'u': 1,
    'v': 3,
    'en': 'Copenhagen plank',
    'ct': 'un_cote'
  },
  'pl_groupe': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_ecart',
      'pl_full',
      'pl_maltaise',
      'bl_groupe',
      'bl_ecart'
    ],
    'n': 'Planche groupée',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Genoux contre la poitrine, pieds décollés.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Tuck planche'
  },
  'planche_inv': {
    'g': 68,
    'alt': ['arch', 'bird_dog'],
    'n': 'Planche inversée',
    'c': 'lest',
    'p': ['fessiers', 'lombaires'],
    's': ['ischios', 'delt_post'],
    'o': [27],
    't': [
      'Mains sous les épaules, doigts vers les pieds ou les côtés.',
      'Monte le bassin, serre les fessiers et tiens.',
      'Épaules basses, ne laisse pas les hanches descendre.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Reverse plank'
  },
  'pl_ecart': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_full',
      'pl_demi',
      'pl_maltaise',
      'bl_full',
      'press_flechi'
    ],
    'n': 'Planche jambes écartées',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Jambes tendues et écartées, bassin à hauteur d’épaules.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Straddle planche'
  },
  'laterale_dyn': {
    'g': 69,
    'alt': [
      'laterale',
      'laterale_genou',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie',
      'pallof'
    ],
    'n': 'Planche latérale avec montée de bassin',
    'c': 'lest',
    'p': ['obliques'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Coude sous l’épaule, pieds l’un sur l’autre ou l’un devant l’autre.',
      'Descends le bassin près du sol, puis remonte jusqu’à aligner épaules, hanches et pieds.',
      'Ne laisse ni le bassin tomber, ni l’épaule remonter vers l’oreille.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Side plank hip dip',
    'ct': 'un_cote'
  },
  'laterale_genou': {
    'g': 69,
    'alt': [
      'laterale',
      'laterale_dyn',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie',
      'pallof'
    ],
    'n': 'Planche latérale sur le genou',
    'c': 'lest',
    'p': ['obliques'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Genoux pliés, appui sur le genou du dessous.',
      'Monte le bassin et garde épaules, hanches et pieds alignés.',
      'Ne laisse ni le bassin tomber, ni l’épaule remonter vers l’oreille.'
    ],
    'd': 1,
    'u': 1,
    'v': 3,
    'en': 'Knee side plank',
    'ct': 'un_cote'
  },
  'planche_lestee': {
    'g': 70,
    'alt': [
      'planche',
      'planche_trx',
      'planche_haute',
      'planche_ballon',
      'planche_scie',
      'genoux_susp'
    ],
    'n': 'Planche lestée',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27, 28],
    't': [
      'Disque posé au milieu du dos par un partenaire.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'ms': 'lest_duree',
    'v': 3,
    'en': 'Weighted plank',
    'sc': 15
  },
  'planche_montee': {
    'g': 70,
    'alt': [
      'planche_epaules',
      'planche_saut',
      'crunch_mach',
      'crunch_poulie',
      'planche_ballon',
      'planche_scie'
    ],
    'n': 'Planche montée et descente',
    'c': 'lest',
    'p': ['abdos'],
    's': ['triceps', 'delt_ant'],
    'o': [27],
    't': [
      'Passe des avant-bras aux mains, un bras après l’autre. Alterne le bras qui commence.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Plank up-down'
  },
  'pl_penchee': {
    'g': 113,
    'alt': [
      'pl_groupe',
      'bl_german',
      'atr_dos',
      'bl_groupe',
      'press_epaules',
      'skin_cat_an'
    ],
    'n': 'Planche penchée, pieds au sol',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Position de pompe, avance les épaules devant les mains, pieds au sol.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Planche lean'
  },
  'planche_genoux': {
    'g': 70,
    'alt': [
      'planche',
      'planche_haute',
      'planche_trx',
      'planche_ballon',
      'planche_scie',
      'crunch_mach'
    ],
    'n': 'Planche sur les genoux',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Genoux au sol sur un tapis, corps droit jusqu’aux épaules.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Knee plank'
  },
  'planche_saut': {
    'g': 70,
    'alt': [
      'planche_epaules',
      'planche',
      'planche_ballon',
      'planche_scie',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Planche écarts sautés',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Écarte puis serre les pieds en sautant, bassin stable.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Plank jack'
  },
  'pompe_uni': {
    'g': 115,
    'alt': [
      'pompe_bulgare',
      'pompe_archer',
      'pompe_anneaux',
      'pompe_superman',
      'pompe_trx',
      'pompe_poignees'
    ],
    'n': 'Pompe à un bras',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'obliques'],
    'o': [27],
    't': [
      'Pieds écartés, main sous l’épaule. Passe d’abord par la version main surélevée.',
      'Descends la poitrine près du sol, coude près du corps, puis repousse sans tourner le buste.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'u': 1,
    'v': 3,
    'en': 'One-arm push-up',
    'ct': 'un_cote'
  },
  'pompe_archer': {
    'g': 115,
    'alt': [
      'pompe_anneaux',
      'pompe_trx',
      'pompe_poignees',
      'pompe',
      'pompe_bulgare',
      'pompe_genoux'
    ],
    'n': 'Pompes archer',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Mains très larges, doigts légèrement tournés vers l’extérieur.',
      'Descends vers une main pendant que l’autre bras reste tendu, puis repousse au centre.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Archer push-up',
    'ct': 'un_cote'
  },
  'pompe_anneaux': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_poignees',
      'pompe_trx',
      'pompe_medball',
      'pompe_ballon'
    ],
    'n': 'Pompes aux anneaux',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Stabilise les anneaux près du corps avant de plier les bras.',
      'Descends la poitrine à hauteur des mains, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Ring push-up'
  },
  'pompe_elas': {
    'g': 115,
    'alt': [
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe',
      'pompe_genoux',
      'pompe_medball'
    ],
    'n': 'Pompes avec élastique',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27, 31],
    't': [
      'Élastique dans le dos, tenu sous chaque main.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Banded push-up'
  },
  'pompe_claquee': {
    'g': 117,
    'alt': ['pompe_drop', 'lancer_poitrine', 'lancer_couche'],
    'n': 'Pompes claquées',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Commence mains surélevées, frappe dans les mains devant la poitrine.',
      'Descends vite mais contrôlé, repousse fort, amortis en pliant les coudes.',
      'Arrête la série dès que la poussée ralentit.'
    ],
    'v': 3,
    'en': 'Clapping push-up'
  },
  'pompe_serree': {
    'g': 115,
    'alt': [
      'pompe_diamant',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'floor_barre',
      'pompe'
    ],
    'n': 'Pompes coudes serrés',
    'c': 'lest',
    'p': ['triceps', 'pec'],
    's': ['delt_ant'],
    'o': [27],
    't': [
      'Mains sous les épaules, corps droit.',
      'Descends en frôlant les côtes avec les coudes, puis repousse.',
      'Passe sur les genoux plutôt que de laisser tomber le bassin.'
    ],
    'v': 3,
    'en': 'Close-grip push-up'
  },
  'pompe_trx': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_poignees',
      'pompe_anneaux',
      'pompe_ballon',
      'pompe_medball'
    ],
    'n': 'Pompes en suspension',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [63],
    't': [
      'Sangles à mi-hauteur. Avance les pieds pour rendre plus facile.',
      'Descends la poitrine à hauteur des mains, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Suspension push-up'
  },
  'hspu_def': {
    'g': 116,
    'alt': [
      'hspu_ventre',
      'hspu_kip',
      'hspu_anneaux',
      'hspu_kip_def',
      'ohp',
      'ohp_sotts'
    ],
    'n': 'Pompes en équilibre en déficit',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [53, 49],
    't': [
      'Mains sur poignées ou cales stables, tapis entre les deux.',
      'Descends la tête entre les cales, puis repousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 3,
    'en': 'Deficit handstand push-up'
  },
  'hspu_ventre': {
    'g': 116,
    'alt': [
      'hspu_def',
      'hspu_anneaux',
      'hspu_kip_def',
      'hspu_kip',
      'hspu_mur',
      'ohp'
    ],
    'n': 'Pompes en équilibre face au mur',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [27, 49],
    't': [
      'Ventre face au mur, mains proches du mur, corps bien aligné.',
      'Descends la tête en contrôle, devant les mains, puis repousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 3,
    'en': 'Chest-to-wall handstand push-up'
  },
  'pompe_hindoue': {
    'g': 119,
    'alt': ['pompe_dive', 'dips_pec', 'landmine_uni', 'landmine_genou', 'pike'],
    'n': 'Pompes hindoues',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'dos'],
    'o': [27],
    't': [
      'Fesses hautes au départ, reviens directement en arrière bras tendus.',
      'Glisse la tête puis la poitrine entre les mains, finis bras tendus, buste relevé.',
      'N’écrase pas le bas du dos en fin de mouvement.'
    ],
    'v': 3,
    'en': 'Hindu push-up'
  },
  'pompe_lestee': {
    'g': 115,
    'alt': [
      'pompe_anneaux',
      'pompe_poignees',
      'pompe_trx',
      'pompe',
      'pompe_ballon',
      'pompe_genoux'
    ],
    'n': 'Pompes lestées',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27, 34],
    't': [
      'Gilet serré ou disque posé sur le haut du dos par un partenaire.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Weighted push-up',
    'sc': 15
  },
  'pompe_neg': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'n': 'Pompes négatives',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Position de pompe, bras tendus.',
      'Descends la poitrine jusqu’au sol en 4 à 5 secondes, puis remonte en passant par les genoux.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Negative push-up'
  },
  'pike_sur': {
    'g': 118,
    'alt': ['pike', 'hspu_kip', 'hspu_def', 'ohp', 'ohp_ar', 'hspu_anneaux'],
    'n': 'Pompes piquées pieds surélevés',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap'],
    'o': [27, 17],
    't': [
      'Pieds sur une caisse ou un banc, bassin au-dessus des épaules.',
      'Descends la tête devant les mains, en triangle avec elles, puis repousse.',
      'Garde les fesses hautes : si le corps s’aplatit, c’est une pompe classique.'
    ],
    'v': 3,
    'en': 'Elevated pike push-up'
  },
  'pompe_pseudo': {
    'g': 115,
    'alt': [
      'pompe_decl',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe_trx',
      'pompe_90',
      'pompe_bulgare'
    ],
    'n': 'Pompes pseudo-planche',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'dentele', 'abdos'],
    'o': [27],
    't': [
      'Mains à hauteur des côtes, doigts vers l’extérieur, épaules loin devant les mains.',
      'Descends coudes près du corps, épaules toujours devant les mains, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Pseudo planche push-up'
  },
  'pompe_scap': {
    'g': 115,
    'alt': ['protraction_barre', 'protraction_halt'],
    'n': 'Pompes scapulaires',
    'c': 'lest',
    'p': ['dentele'],
    's': ['pec'],
    'o': [27],
    't': [
      'Position de pompe, bras tendus.',
      'Laisse la poitrine descendre entre les épaules, puis repousse le sol en arrondissant le haut du dos.',
      'Les coudes restent tendus : le geste est très court.'
    ],
    'v': 3,
    'en': 'Scapular push-up'
  },
  'pompe_poignees': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_ballon',
      'pompe_medball'
    ],
    'n': 'Pompes sur poignées',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [53],
    't': [
      'Poignées à largeur d’épaules. Descends un peu plus bas qu’au sol si l’épaule suit.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 3,
    'en': 'Deficit push-up on handles'
  },
  'mob_pont': {
    'g': 95,
    'alt': ['mob_enfant', 'mob_chat'],
    'n': 'Pont complet',
    'c': 'lest',
    'p': ['lombaires', 'fessiers', 'delt_ant'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Mains près des oreilles, pousse bras et jambes. Poignets et épaules échauffés.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': 'Full bridge'
  },
  'pont_barre': {
    'g': 120,
    'alt': [
      'pont',
      'pont_uni',
      'pont_ballon',
      'hip_thrust_mach',
      'hip_thrust_halt',
      'hip_thrust'
    ],
    'n': 'Pont fessier barre',
    'c': 'barre',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [6],
    't': [
      'Fais rouler la barre sur les hanches, avec une mousse.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'v': 3,
    'en': 'Barbell glute bridge',
    'sc': 7
  },
  'pont_tenu': {
    'g': 120,
    'alt': [
      'pont',
      'pont_barre',
      'pont_ballon',
      'pont_uni',
      'hip_thrust',
      'hip_thrust_mach'
    ],
    'n': 'Pont fessier tenu',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Reste en haut, fessiers serrés, en respirant normalement.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Glute bridge hold',
    'h': 1
  },
  'vup_uni': {
    'g': 174,
    'alt': [
      'vup',
      'vup_ballon',
      'genoux_susp',
      'vup_groupe',
      'situp_decl',
      'jambes_susp'
    ],
    'n': 'Portefeuille une jambe',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Corps tendu, bras derrière la tête au départ.',
      'Monte le buste et une jambe tendue, touche ton pied avec la main opposée, redescends, puis change de jambe.',
      'Plie les genoux si le bas du dos se creuse.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Alternating V-up'
  },
  'squat_tenu': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'squat_chaise',
      'hack',
      'presse',
      'squat_sm'
    ],
    'n': 'Position basse de squat tenue',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Descends au plus bas en gardant les talons au sol.',
      'Tiens la position, coudes contre l’intérieur des genoux.',
      'Accroche-toi à un montant si tu pars en arrière.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Deep squat hold'
  },
  'planche_ours': {
    'g': 70,
    'alt': [
      'planche',
      'planche_haute',
      'planche_trx',
      'crunch_mach',
      'crunch_poulie',
      'planche_ballon'
    ],
    'n': 'Position de l’ours tenue',
    'c': 'lest',
    'p': ['abdos'],
    's': ['quadris', 'delt_ant'],
    'o': [27],
    't': [
      'À quatre pattes, mains sous les épaules.',
      'Décolle les genoux de quelques centimètres et tiens.',
      'Garde le dos plat et respire.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Bear hold'
  },
  'mob_enfant': {
    'g': 95,
    'alt': ['mob_chat', 'mob_torsion', 'rouleau_dorsaux'],
    'n': 'Posture de l’enfant',
    'c': 'lest',
    'p': ['dos', 'lombaires'],
    's': [],
    'o': [27],
    't': [
      'Fesses sur les talons, bras allongés devant, front au sol.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': "Child's pose"
  },
  'presse_couchee': {
    'g': 122,
    'alt': [
      'presse',
      'presse_m',
      'air_squat',
      'squat_sm',
      'goblet',
      'goblet_kb'
    ],
    'n': 'Presse horizontale couchée',
    'c': 'machine',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [46],
    't': [
      'Épaules contre les appuis, dos à plat, pousse le chariot.',
      'Laisse le chariot revenir en pliant les genoux, puis repousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ],
    'v': 3,
    'en': 'Lying leg press',
    'ct': 'libre',
    'sc': 1
  },
  'presse_bas': {
    'g': 122,
    'alt': [
      'presse',
      'presse_m',
      'squat_landmine',
      'goblet',
      'goblet_kb',
      'squat_sm'
    ],
    'n': 'Presse pieds bas et serrés',
    'c': 'disques',
    'p': ['quadris'],
    's': ['fessiers'],
    'o': [45],
    't': [
      'Pieds en bas et rapprochés, talons toujours en contact.',
      'Descends tant que le bas du dos reste sur le siège, puis pousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ],
    'v': 3,
    'en': 'Low-foot leg press',
    'sc': 12
  },
  'presse_haut': {
    'g': 122,
    'alt': ['presse', 'presse_m', 'squat_genoux'],
    'n': 'Presse pieds hauts et écartés',
    'c': 'disques',
    'p': ['fessiers', 'ischios'],
    's': ['quadris', 'adducteurs'],
    'o': [45],
    't': [
      'Pieds en haut et écartés, pousse surtout par les talons.',
      'Descends tant que le bas du dos reste sur le siège, puis pousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ],
    'v': 3,
    'en': 'High-foot leg press',
    'sc': 12
  },
  'tri_mach_press': {
    'g': 56,
    'alt': [
      'tri_barre',
      'tri_corde',
      'tri_elas',
      'tri_mach',
      'nuque_halt',
      'front_ez'
    ],
    'n': 'Presse à triceps',
    'c': 'machine',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [46],
    't': [
      'Dos calé, pousse les poignées vers le bas, coudes près du corps.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 3,
    'en': 'Triceps press machine',
    'h': 1
  },
  'pullover_mach': {
    'g': 126,
    'alt': [
      'pullover_poulie',
      'pullover_halt',
      'bras_tendus',
      'pullover_ez',
      'bras_tendus_elas',
      'pullover_barre'
    ],
    'n': 'Pull-over machine',
    'c': 'machine',
    'p': ['dos'],
    's': ['pec', 'triceps'],
    'o': [46],
    't': [
      'Assis, dos calé, axe de la machine à hauteur d’épaules.',
      'Pousse la barre vers le bas jusqu’aux cuisses, bras presque tendus, puis laisse-la remonter lentement.',
      'Garde le bas du dos contre le dossier.'
    ],
    'v': 3,
    'en': 'Machine pullover',
    'sc': 1
  },
  'ramene_trx': {
    'g': 73,
    'alt': [
      'ramene_ballon',
      'ramene_glisse',
      'roue',
      'ramene_pike_b',
      'hollow_bas',
      'crunch'
    ],
    'n': 'Ramené de genoux en suspension',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'delt_ant'],
    'o': [63],
    't': [
      'Pieds dans les sangles, bras tendus.',
      'Ramène les genoux vers la poitrine, puis reviens en planche.',
      'Garde les épaules au-dessus des mains.'
    ],
    'v': 3,
    'en': 'Suspension knee tuck'
  },
  'ramene_ballon': {
    'g': 73,
    'alt': [
      'ramene_trx',
      'ramene_glisse',
      'roue',
      'ramene_pike',
      'hollow_bas',
      'crunch_mach'
    ],
    'n': 'Ramené de genoux sur ballon',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'delt_ant'],
    'o': [69],
    't': [
      'Tibias sur le ballon, roule-le vers toi.',
      'Ramène les genoux vers la poitrine, puis reviens en planche.',
      'Garde les épaules au-dessus des mains.'
    ],
    'v': 3,
    'en': 'Stability ball knee tuck'
  },
  'tgu_halt': {
    'g': 130,
    'alt': ['tgu', 'tgu_demi', 'lezard', 'ours', 'ours_sled'],
    'n': 'Relevé turc haltère',
    'c': 'haltere',
    'p': ['delt_ant', 'abdos', 'fessiers'],
    's': ['obliques', 'quadris', 'coiffe'],
    'o': [37],
    't': [
      'Haltère au-dessus de l’épaule, poignet droit.',
      'Monte étape par étape : coude, main, bassin, genou, debout. Redescends en sens inverse.',
      'Regarde la charge et garde le bras vertical. Apprends sans poids.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Dumbbell Turkish get-up',
    'ct': 'un_cote',
    'sc': 18
  },
  'situp_papillon': {
    'g': 127,
    'alt': [
      'situp',
      'situp_abmat',
      'situp_decl',
      'situp_medball',
      'situp_leste',
      'genoux_chaise'
    ],
    'n': 'Relevés de buste papillon',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Plantes de pieds jointes, genoux ouverts, touche tes pieds en haut.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 3,
    'en': 'Butterfly sit-up'
  },
  'genoux_obl': {
    'g': 129,
    'alt': [
      'jambes_chaise',
      'bicyclette',
      'genoux_chaise',
      'genoux_susp',
      'roue',
      'hollow_bas'
    ],
    'n': 'Relevés de genoux obliques suspendu',
    'c': 'lest',
    'p': ['obliques', 'abdos'],
    's': ['flechisseurs_hanche'],
    'o': [9],
    't': [
      'Monte les genoux vers une épaule, puis vers l’autre.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 3,
    'en': 'Hanging oblique knee raise',
    'sc': 15
  },
  'jambes_banc': {
    'g': 128,
    'alt': [
      'jambes_sol',
      'genoux_chaise',
      'genoux_susp',
      'ciseaux',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Relevés de jambes sur banc',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': [],
    'o': [27, 2],
    't': [
      'Couché sur un banc, mains accrochées derrière la tête.',
      'Monte les jambes, puis descends-les lentement tant que le bas du dos reste sur le banc.',
      'Remonte ou plie les genoux dès que le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Bench leg raise'
  },
  'tibial_mur': {
    'g': 164,
    'alt': ['tibial_barre', 'tibial_mach', 'tibial_elas'],
    'n': 'Relevés de pointes contre un mur',
    'c': 'lest',
    'p': ['tibial'],
    's': [],
    'o': [27],
    't': [
      'Dos au mur, talons à une trentaine de centimètres.',
      'Remonte les orteils vers toi au maximum, puis redescends lentement.',
      'Séries longues, sans douleur le long du tibia.'
    ],
    'v': 3,
    'en': 'Wall tibialis raise'
  },
  'pullover_barre_fixe': {
    'g': 131,
    'alt': [
      'appui_bascule',
      'appui_roulade',
      'dragon_flag_g',
      'dragon_flag_neg',
      'fl_neg',
      'fl_rowing'
    ],
    'n': 'Renversement à la barre',
    'c': 'lest',
    'p': ['dos', 'abdos'],
    's': ['biceps', 'flechisseurs_hanche'],
    'o': [9],
    't': [
      'Tire, lève les jambes au-dessus de la barre et laisse les hanches rouler dessus.',
      'Garde la barre près du corps et finis en appui bras tendus.',
      'Redescends en contrôle, avec un tapis au début.'
    ],
    'v': 3,
    'en': 'Pullover to bar'
  },
  'pneu': {
    'g': 114,
    'alt': ['swing_us', 'swing', 'sdt_trap', 'deadlift', 'rdl', 'rdlbarre'],
    'n': 'Retournement de pneu',
    'c': 'lest',
    'p': ['fessiers', 'ischios', 'quadris'],
    's': ['dos', 'biceps', 'pec'],
    'o': [52],
    't': [
      'Pieds reculés, poitrine contre le pneu, mains dessous. Choisis un pneu que tu maîtrises.',
      'Pousse avec les jambes et la poitrine, cale un genou, puis repousse le pneu.',
      'Reste devant, jamais dessous. Ne tire pas avec les bras.'
    ],
    'v': 3,
    'en': 'Tire flip'
  },
  'reverse_hyper': {
    'g': 133,
    'alt': [
      'rdl',
      'rdlbarre',
      'swing',
      'reverse_hyper_banc',
      'ghd_ext',
      'rdl_uni_halt'
    ],
    'n': 'Reverse hyper machine',
    'c': 'disques',
    'p': ['fessiers', 'ischios'],
    's': ['lombaires'],
    'o': [45],
    't': [
      'Bord du coussin au pli des hanches, arrière des chevilles contre le rouleau, même charge des deux côtés.',
      'Monte les jambes jusqu’à l’alignement du buste, puis redescends sans balancer.',
      'Tiens fermement les poignées et n’exagère pas la montée.'
    ],
    'v': 3,
    'en': 'Reverse hyperextension machine',
    'sc': 12
  },
  'skin_cat': {
    'g': 150,
    'alt': [
      'skin_cat_an',
      'press_epaules',
      'bl_groupe',
      'bl_montee',
      'pl_groupe',
      'press_carpe'
    ],
    'n': 'Rotation arrière suspendue',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['abdos', 'biceps'],
    'o': [9],
    't': [
      'Barre assez basse pour poser les pieds en cas de besoin.',
      'Monte les genoux, passe-les entre les bras, descends doucement derrière, puis reviens.',
      'Amplitude progressive, sans te laisser tomber en fin de course.'
    ],
    'v': 3,
    'en': 'Skin the cat'
  },
  'mob_9090': {
    'g': 97,
    'alt': ['mob_wgs', 'mob_pigeon', 'rouleau_fessier'],
    'n': 'Rotation des hanches 90/90',
    'c': 'lest',
    'p': ['fessiers', 'moyen_fessier'],
    's': ['adducteurs'],
    'o': [27],
    't': [
      'Assis, deux jambes pliées à angle droit.',
      'Fais basculer les genoux d’un côté à l’autre.',
      'Mains derrière toi, sans forcer sur les genoux.'
    ],
    'z': 1,
    'v': 3,
    'en': '90/90 hip switch'
  },
  'rot_elas': {
    'g': 135,
    'alt': [
      'bucheron_haut',
      'rot_mach',
      'bucheron_bas',
      'bucheron_halt',
      'rot_landmine'
    ],
    'n': 'Rotation du buste élastique',
    'c': 'elastique',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [31],
    't': [
      'Élastique fixé à hauteur de poitrine, sur le côté.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 3,
    'en': 'Band torso rotation',
    'ct': 'un_cote'
  },
  'rot_ext_halt': {
    'g': 134,
    'alt': [
      'rot_ext_elas',
      'rot_ext_poulie',
      'rot_int_elas',
      'rot_int_poulie',
      'halo',
      'halo_disque'
    ],
    'n': 'Rotation externe haltère couché sur le côté',
    'c': 'haltere',
    'p': ['coiffe'],
    's': ['delt_post'],
    'o': [37],
    't': [
      'Couché sur le côté, coude posé sur les côtes, monte l’avant-bras.',
      'Tourne lentement l’avant-bras autour du coude, sans déplacer le coude.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Side-lying external rotation',
    'ct': 'un_cote',
    'sc': 18
  },
  'rot_ext_poulie': {
    'g': 134,
    'alt': [
      'rot_ext_elas',
      'rot_ext_halt',
      'rot_int_elas',
      'rot_int_poulie',
      'rot_90',
      'halo'
    ],
    'n': 'Rotation externe à la poulie',
    'c': 'machine',
    'p': ['coiffe'],
    's': ['delt_post'],
    'o': [55],
    't': [
      'Poulie à hauteur du coude, main opposée à la machine.',
      'Tourne lentement l’avant-bras autour du coude, sans déplacer le coude.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cable external rotation',
    'ct': 'un_cote',
    'sc': 2
  },
  'rot_ext_elas': {
    'g': 134,
    'alt': [
      'rot_ext_halt',
      'rot_ext_poulie',
      'rot_int_poulie',
      'rot_int_elas',
      'halo',
      'halo_disque'
    ],
    'n': 'Rotation externe élastique',
    'c': 'elastique',
    'p': ['coiffe'],
    's': ['delt_post'],
    'o': [31],
    't': [
      'Élastique à hauteur du coude, serviette roulée entre le coude et les côtes.',
      'Tourne lentement l’avant-bras autour du coude, sans déplacer le coude.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 3,
    'en': 'Band external rotation',
    'ct': 'un_cote'
  },
  'rot_poulie': {
    'g': 135,
    'alt': [
      'rot_mach',
      'rot_elas',
      'bucheron_haut',
      'bucheron_halt',
      'bucheron_bas',
      'rot_landmine'
    ],
    'n': 'Rotation horizontale à la poulie',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [55],
    't': [
      'Poulie à hauteur de poitrine, bras devant toi.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Horizontal cable rotation',
    'ct': 'un_cote',
    'sc': 2
  },
  'rot_landmine': {
    'g': 135,
    'alt': [
      'bucheron_haut',
      'rot_mach',
      'bucheron_bas',
      'rot_elas',
      'bucheron_halt'
    ],
    'n': 'Rotation landmine',
    'c': 'total',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [42],
    't': [
      'Bout de la barre à deux mains, passe-le d’une hanche à l’autre.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'v': 3,
    'en': 'Landmine rotation',
    'sc': 7
  },
  'russe_med': {
    'g': 136,
    'alt': [
      'russe',
      'russe_decl',
      'russe_poulie',
      'bucheron_haut',
      'rot_mach',
      'rot_elas'
    ],
    'n': 'Rotations russes médecine-ball',
    'c': 'total',
    'p': ['obliques'],
    's': ['abdos', 'flechisseurs_hanche'],
    'o': [48],
    't': [
      'Ballon à deux mains, amène-le près de chaque hanche.',
      'Tourne les épaules d’un côté, puis de l’autre, sans à-coup.',
      'Garde le dos droit et arrête si le bas du dos gêne.'
    ],
    'v': 3,
    'en': 'Medicine ball Russian twist',
    'sc': 19
  },
  'rouleau': {
    'g': 66,
    'alt': [
      'poignet_barre',
      'poignet_ext',
      'poignet_halt',
      'poignet_ext_halt',
      'poignet_poulie',
      'inverse_poulie'
    ],
    'n': 'Rouleau de poignets',
    'c': 'total',
    'p': ['avant_bras'],
    's': [],
    'o': [59],
    't': [
      'Bras devant toi, enroule la corde poignet après poignet, puis déroule en freinant.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 3,
    'en': 'Wrist roller',
    'sc': 26
  },
  'roue_ballon': {
    'g': 137,
    'alt': [
      'roue',
      'roue_barre',
      'roue_trx',
      'crunch_mach',
      'crunch_poulie',
      'crunch'
    ],
    'n': 'Rouleau sur ballon',
    'c': 'lest',
    'p': ['abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [69],
    't': [
      'À genoux, avant-bras sur le ballon, fais-le rouler devant toi.',
      'Avance tant que le dos reste plat, puis reviens en tirant avec le ventre.',
      'Rentre le bassin : si le bas du dos se creuse, va moins loin.'
    ],
    'v': 3,
    'en': 'Stability ball rollout'
  },
  'rowing_meadows': {
    'g': 142,
    'alt': [
      'rowing_halt',
      'rowing_poulie_uni',
      'rowing_kb',
      'rowing_barre',
      'rowing_landmine_uni',
      'rowing_halt2'
    ],
    'n': 'Rowing Meadows',
    'c': 'total',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [42],
    't': [
      'Place-toi de côté par rapport à la barre, avant-bras libre appuyé sur la cuisse.',
      'Tire le coude vers la hanche, puis laisse le bras s’allonger complètement.',
      'Garde les épaules à la même hauteur : ne tourne pas le buste pour finir.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Meadows row',
    'ct': 'un_cote',
    'sc': 7
  },
  'rowing_smith': {
    'g': 138,
    'alt': [
      'rowing_elas',
      'rowing_barre',
      'rowing_halt2',
      'rowing_pendlay',
      'rowing_gorille',
      'rowing_kb2'
    ],
    'n': 'Rowing Smith machine',
    'c': 'disques',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [66],
    't': [
      'Place les pieds pour que la barre monte vers le nombril.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 3,
    'en': 'Smith machine row',
    'sc': 12
  },
  'rowing_supi': {
    'g': 138,
    'alt': [
      'rowing_halt2',
      'rowing_barre',
      'rowing_elas',
      'rowing_pendlay',
      'rowing_gorille',
      'rowing_kb2'
    ],
    'n': 'Rowing barre prise supination',
    'c': 'barre',
    'p': ['dos'],
    's': ['biceps', 'trap', 'lombaires'],
    'o': [6],
    't': [
      'Paumes vers l’avant, mains à largeur d’épaules. Le biceps travaille plus.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 3,
    'en': 'Underhand barbell row',
    'sc': 7
  },
  'rowing_low_md': {
    'g': 139,
    'alt': [
      'rowing_high_md',
      'rowing_incl_halt',
      'rowing_halt',
      'rowing_mach_md',
      'rowing_elas',
      'rowing_barre'
    ],
    'n': 'Rowing bas machine à disques',
    'c': 'disques',
    'p': ['dos'],
    's': ['trap', 'biceps'],
    'o': [45],
    't': [
      'Tire vers les hanches, coudes près du corps.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 3,
    'en': 'Plate-loaded low row',
    'ct': 'libre',
    'sc': 12
  },
  'renegade': {
    'g': 91,
    'alt': ['man_maker'],
    'n': 'Rowing en planche',
    'c': 'haltere',
    'p': ['dos', 'abdos'],
    's': ['obliques', 'biceps'],
    'o': [38],
    't': [
      'En planche sur deux haltères, pieds écartés.',
      'Tire un haltère vers la hanche, repose-le, change de bras.',
      'Empêche le bassin de tourner.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Renegade row',
    'sc': 23
  },
  'rowing_gorille': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_halt2',
      'rowing_pendlay',
      'rowing_elas',
      'rowing_trap',
      'rowing_smith'
    ],
    'n': 'Rowing gorille',
    'c': 'kb',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [41],
    't': [
      'Kettlebells au sol entre les pieds : tire l’une en appuyant sur l’autre.',
      'Monte le coude le long du corps, repose la kettlebell, puis change de bras.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Gorilla row',
    'sc': 24
  },
  'rowing_kb': {
    'g': 142,
    'alt': [
      'rowing_halt',
      'rowing_poulie_uni',
      'rowing_meadows',
      'rowing_landmine_uni',
      'rowing_high_md',
      'rowing_elas'
    ],
    'n': 'Rowing kettlebell à un bras',
    'c': 'kb',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [40, 2],
    't': [
      'Appui sur le banc, poignée tenue au centre, poignet droit.',
      'Tire le coude vers la hanche, puis laisse le bras s’allonger complètement.',
      'Garde les épaules à la même hauteur : ne tourne pas le buste pour finir.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm kettlebell row',
    'ct': 'un_cote',
    'sc': 16
  },
  'rowing_mach_uni': {
    'g': 139,
    'alt': [
      'rowing_incl_halt',
      'rowing_mach_md',
      'rowing_mach_mp',
      'austr',
      'austr_trx',
      'rowing_seal'
    ],
    'n': 'Rowing machine à un bras',
    'c': 'disques',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [45],
    't': [
      'Tire d’un bras, l’autre main tient la machine.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'u': 1,
    'a': 1,
    'v': 3,
    'en': 'Single-arm iso-lateral row',
    'h': 1
  },
  'menton_ez': {
    'g': 140,
    'alt': [
      'upright',
      'menton_poulie',
      'menton_barre',
      'menton_elas',
      'menton_kb',
      'menton_smith'
    ],
    'n': 'Rowing menton barre EZ',
    'c': 'total',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [8],
    't': [
      'Tiens les coudes extérieurs de la barre EZ, poignets détendus.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ],
    'v': 3,
    'en': 'EZ-bar upright row',
    'sc': 7
  },
  'menton_poulie': {
    'g': 140,
    'alt': [
      'menton_barre',
      'upright',
      'menton_ez',
      'menton_elas',
      'menton_kb',
      'menton_smith'
    ],
    'n': 'Rowing menton à la poulie',
    'c': 'machine',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [55],
    't': [
      'Poulie basse tout près de toi, barre droite ou corde.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ],
    'v': 3,
    'en': 'Cable upright row',
    'sc': 2
  },
  'rowing_seal': {
    'g': 139,
    'alt': [
      'rowing_mach_md',
      'rowing_mach_mp',
      'rowing_incl_halt',
      'tbar',
      'austr',
      'austr_trx'
    ],
    'n': 'Rowing à plat ventre sur banc haut',
    'c': 'barre',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [6, 2],
    't': [
      'Banc assez haut pour que la barre pende bras tendus sans toucher le sol.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 3,
    'en': 'Seal row',
    'sc': 7
  },
  'drop_jump': {
    'g': 143,
    'alt': [
      'box_step_over',
      'box_jump',
      'box_uni',
      'haies',
      'saut_trap',
      'squat_saute_leste'
    ],
    'n': 'Saut en contrebas',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17],
    't': [
      'Laisse-toi tomber d’une caisse basse, sans sauter.',
      'Touche le sol et rebondis aussitôt le plus haut possible.',
      'Peu de reps, longs repos, bonne base de force avant.'
    ],
    'ms': 'reps_hauteur',
    'v': 3,
    'en': 'Depth jump'
  },
  'broad_jump': {
    'g': 146,
    'alt': ['squat_saute', 'box_step_over', 'wall_ball', 'box_jump'],
    'n': 'Saut en longueur sans élan',
    'c': null,
    'p': ['fessiers', 'quadris'],
    's': ['ischios', 'mollets'],
    'o': [27],
    't': [
      'Pieds à largeur de hanches, surface qui n’accroche pas trop.',
      'Balance les bras, saute loin, réception stable genoux pliés.',
      'Reste une seconde en place avant de repartir, sauf si tu enchaînes.'
    ],
    'ms': 'reps_distance',
    'v': 3,
    'en': 'Broad jump'
  },
  'saut_genoux': {
    'g': 147,
    'alt': [
      'fente_sautee',
      'squat_saute',
      'squat_saute_leste',
      'box_step_over',
      'saut_trap',
      'wall_ball'
    ],
    'n': 'Saut genoux groupés',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Ramène les genoux à hauteur de hanches en l’air.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 3,
    'en': 'Tuck jump'
  },
  'saut_etoile': {
    'g': 147,
    'alt': ['squat_saute', 'fente_sautee', 'wall_ball', 'box_step_over'],
    'n': 'Saut étoile',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Ouvre bras et jambes en l’air, referme avant de toucher le sol.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 3,
    'en': 'Star jump'
  },
  'saut_lat_ligne': {
    'g': 145,
    'alt': ['pogo', 'hop_uni'],
    'n': 'Sauts latéraux par-dessus une ligne',
    'c': 'lest',
    'p': ['mollets'],
    's': ['quadris'],
    'o': [27],
    't': [
      'Debout à côté d’une ligne, pieds joints.',
      'Saute d’un côté à l’autre de la ligne, avec des appuis courts et légers.',
      'Garde les genoux souples et dans la direction des pieds.'
    ],
    'v': 3,
    'en': 'Lateral line hop'
  },
  'sissy_banc': {
    'g': 149,
    'alt': [
      'sissy',
      'squat_avant',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_talons',
      'squat_sandbag'
    ],
    'n': 'Sissy squat au support',
    'c': 'lest',
    'p': ['quadris'],
    's': ['abdos'],
    'o': [68],
    't': [
      'Pieds sous le rouleau, mollets contre l’appui.',
      'Assieds-toi vers l’arrière, buste droit, jusqu’à avoir les cuisses presque à l’horizontale, puis remonte.',
      'Amplitude progressive : les genoux travaillent beaucoup. Arrête en cas de douleur.'
    ],
    'v': 3,
    'en': 'Sissy squat bench',
    'sc': 15
  },
  'sissy': {
    'g': 149,
    'alt': [
      'sissy_banc',
      'squat_avant',
      'squat_zercher',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_sandbag'
    ],
    'n': 'Sissy squat libre',
    'c': 'lest',
    'p': ['quadris'],
    's': ['abdos'],
    'o': [27],
    't': [
      'Tiens un montant d’une main, monte sur la pointe des pieds.',
      'Laisse les genoux avancer et le buste partir en arrière d’un bloc, puis remonte.',
      'Amplitude progressive : les genoux travaillent beaucoup. Arrête en cas de douleur.'
    ],
    'v': 3,
    'en': 'Bodyweight sissy squat',
    'sc': 15
  },
  'sdt_jt': {
    'g': 152,
    'alt': [
      'rdl',
      'rdlbarre',
      'rdl_kb',
      'rdl_smith',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'n': 'Soulevé de terre jambes tendues',
    'c': 'barre',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [6],
    't': [
      'Jambes presque tendues, repars du sol si ta souplesse le permet.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 3,
    'en': 'Stiff-leg deadlift',
    'sc': 7
  },
  'rdl_smith': {
    'g': 152,
    'alt': [
      'rdl',
      'rdlbarre',
      'rdl_kb',
      'sdt_jt',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'n': 'Soulevé de terre roumain Smith machine',
    'c': 'disques',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [66],
    't': [
      'Pieds juste sous la barre, qui doit frôler les cuisses.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 3,
    'en': 'Smith machine Romanian deadlift',
    'sc': 12
  },
  'rdl_btk': {
    'g': 155,
    'alt': [
      'rdl_uni_kb',
      'rdl_uni_halt',
      'rdl_uni_corps',
      'rdl_uni_barre',
      'rdlbarre',
      'swing'
    ],
    'n': 'Soulevé de terre roumain décalé',
    'c': 'haltere',
    'p': ['ischios', 'fessiers'],
    's': ['moyen_fessier', 'lombaires'],
    'o': [38],
    't': [
      'Pied arrière sur la pointe, comme une béquille. Presque tout le poids sur la jambe avant.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Garde le bassin face au sol, sans l’ouvrir sur le côté.'
    ],
    'u': 1,
    'v': 3,
    'en': 'B-stance RDL',
    'ct': 'un_cote',
    'sc': 23
  },
  'rdl_kb': {
    'g': 152,
    'alt': [
      'rdl',
      'rdlbarre',
      'rdl_smith',
      'sdt_jt',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'n': 'Soulevé de terre roumain kettlebells',
    'c': 'kb',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [41],
    't': [
      'Une kettlebell dans chaque main, bras relâchés.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 3,
    'en': 'Kettlebell Romanian deadlift',
    'sc': 24
  },
  'sdt_sumo_kb': {
    'g': 153,
    'alt': ['sdt_sumo', 'sdt_trap'],
    'n': 'Soulevé de terre sumo kettlebell',
    'c': 'kb',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios', 'lombaires', 'trap', 'avant_bras'],
    'o': [40],
    't': [
      'Kettlebell sous le bassin, bras tendus, buste droit.',
      'Écarte le sol avec les pieds, puis verrouille hanches et genoux ensemble.',
      'Garde les genoux au-dessus des pieds et la kettlebell près de toi.'
    ],
    'v': 3,
    'en': 'Kettlebell sumo deadlift',
    'sc': 16
  },
  'sdt_elas': {
    'g': 154,
    'alt': [
      'sdt_halt',
      'sdt_kb',
      'deadlift',
      'sdt_trap',
      'sdt_mach',
      'sdt_suitcase'
    ],
    'n': 'Soulevé de terre à l’élastique seul',
    'c': 'elastique',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [31],
    't': [
      'Debout sur l’élastique, prends-le court pour avoir une tension dès le bas.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band deadlift'
  },
  'sdhp_kb': {
    'g': 166,
    'alt': [
      'sdhp',
      'clean_pull',
      'high_pull_mach',
      'snatch_halt',
      'clean_halt',
      'clean_med'
    ],
    'n': 'Soulevé sumo tirage haut kettlebell',
    'c': 'kb',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['quadris', 'delt_lat', 'lombaires'],
    'o': [40],
    't': [
      'Kettlebell entre les pieds, poignée à deux mains.',
      'Pousse le sol, étends les hanches, puis monte les coudes plus haut que les mains.',
      'Garde les bras tendus jusqu’à l’extension complète.'
    ],
    'v': 3,
    'en': 'Kettlebell sumo deadlift high pull',
    'sc': 16
  },
  'squat_zercher': {
    'g': 157,
    'alt': [
      'squat_avant',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_sandbag',
      'squat_avant_smith',
      'squat_landmine'
    ],
    'n': 'Squat Zercher',
    'c': 'barre',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [6],
    't': [
      'Barre au creux des coudes, avec un manchon. Garde les mains serrées contre toi.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 3,
    'en': 'Zercher squat',
    'sc': 7,
    'a': 1
  },
  'squat_trx': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_chaise',
      'hack',
      'presse',
      'squat_sm',
      'goblet'
    ],
    'n': 'Squat assisté en suspension',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [63],
    't': [
      'Tiens les sangles bras tendus et aide-toi juste ce qu’il faut.',
      'Descends en reculant les hanches, puis pousse le sol pour revenir debout.',
      'Garde les talons au sol et guide les genoux dans la direction des pieds.'
    ],
    'v': 3,
    'en': 'Suspension-assisted squat'
  },
  'squat_avant_kb': {
    'g': 157,
    'alt': [
      'squat_avant',
      'squat_avant_halt',
      'squat_sandbag',
      'squat_avant_smith',
      'squat_landmine',
      'squat_zercher'
    ],
    'n': 'Squat avant deux kettlebells',
    'c': 'kb',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [41],
    't': [
      'Kettlebells calées contre les avant-bras, coudes près du corps.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 3,
    'en': 'Double kettlebell front squat',
    'sc': 24
  },
  'squat_avant_halt': {
    'g': 157,
    'alt': [
      'squat_avant',
      'squat_avant_kb',
      'squat_sandbag',
      'squat_avant_smith',
      'squat_landmine',
      'squat_zercher'
    ],
    'n': 'Squat avant haltères',
    'c': 'haltere',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [38],
    't': [
      'Un bout de chaque haltère posé sur l’épaule.',
      'Descends buste droit, puis remonte en poussant les coudes vers le haut.',
      'Si les coudes tombent ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 3,
    'en': 'Dumbbell front squat',
    'sc': 23
  },
  'squat_pause': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_box'
    ],
    'n': 'Squat avec pause',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57],
    't': [
      'Reste deux secondes en bas, ventre serré, sans te relâcher.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 3,
    'en': 'Paused squat',
    'h': 1
  },
  'squat_safety': {
    'g': 156,
    'alt': [
      'squat',
      'squat_sm',
      'squat_box',
      'squat_elas',
      'squat_halt',
      'pendulum'
    ],
    'n': 'Squat barre de sécurité',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [11, 57],
    't': [
      'Laisse la barre reposer sur les coussins et tiens les poignées sans tirer dessus.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 3,
    'en': 'Safety bar squat',
    'sc': 7
  },
  'ohs_halt': {
    'g': 158,
    'alt': ['ohs', 'ohs_kb', 'pistol', 'pistol_kb', 'dragon_squat', 'squat'],
    'n': 'Squat bras tendus haltère',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['abdos', 'lombaires', 'trap'],
    'o': [37],
    't': [
      'Un bras verrouillé en haut, l’autre tendu devant ou sur le côté pour l’équilibre.',
      'Descends en gardant la charge au-dessus du milieu des pieds, bras verrouillés.',
      'Si la charge part, lâche-la devant ou derrière toi et écarte-toi.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm dumbbell overhead squat',
    'ct': 'un_cote',
    'sc': 18
  },
  'squat_cosaque': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'squat_sumo_pdc',
      'pistol_ass',
      'squat',
      'sumo_halt'
    ],
    'n': 'Squat cosaque',
    'c': 'lest',
    'p': ['adducteurs', 'quadris', 'fessiers'],
    's': ['moyen_fessier'],
    'o': [27],
    't': [
      'Pieds très larges, une jambe se plie, l’autre reste tendue, pointe levée.',
      'Assieds-toi sur la jambe pliée, repousse pour revenir au centre, puis change de côté.',
      'Garde le talon de la jambe pliée au sol et le genou dans la direction du pied.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Cossack squat',
    'sc': 15
  },
  'squat_landmine': {
    'g': 157,
    'alt': [
      'goblet_kb',
      'goblet',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_sandbag',
      'squat_avant_smith'
    ],
    'n': 'Squat landmine',
    'c': 'total',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [42],
    't': [
      'Bout de la barre à deux mains devant la poitrine, laisse-la guider le geste.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 3,
    'en': 'Landmine squat',
    'sc': 7
  },
  'squat_sandbag': {
    'g': 157,
    'alt': [
      'squat_avant',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_zercher',
      'squat_avant_smith',
      'squat_landmine'
    ],
    'n': 'Squat sandbag',
    'c': 'total',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [62],
    't': [
      'Serre le sac contre la poitrine et respire avant de descendre.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Si le buste bascule ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 3,
    'en': 'Sandbag squat',
    'sc': 22
  },
  'squat_sumo_pdc': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'squat_chaise',
      'sumo_halt',
      'sumo_kb',
      'goblet'
    ],
    'n': 'Squat sumo sans charge',
    'c': 'lest',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': [],
    'o': [27],
    't': [
      'Pieds larges, pointes ouvertes, buste droit.',
      'Descends en reculant les hanches, puis pousse le sol pour revenir debout.',
      'Garde les talons au sol et guide les genoux dans la direction des pieds.'
    ],
    'v': 3,
    'en': 'Bodyweight sumo squat'
  },
  'squat_box': {
    'g': 156,
    'alt': ['squat_sm', 'squat_safety', 'squat', 'squat_elas', 'squat_halt'],
    'n': 'Squat sur caisse',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57, 17],
    't': [
      'Recule les hanches jusqu’à toucher la caisse sans t’y laisser tomber, puis remonte.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 3,
    'en': 'Box squat',
    'sc': 7
  },
  'squat_talons': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat',
      'squat_safety',
      'squat_elas',
      'squat_halt',
      'squat_serre'
    ],
    'n': 'Squat talons surélevés',
    'c': 'barre',
    'p': ['quadris'],
    's': ['fessiers'],
    'o': [6, 57],
    't': [
      'Talons sur une cale ou de petits disques, buste droit.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 3,
    'en': 'Heels-elevated squat',
    'sc': 7
  },
  'pistol_box': {
    'g': 112,
    'alt': [
      'pistol_ass',
      'pistol',
      'pistol_smith',
      'squat',
      'crevette',
      'goblet_kb'
    ],
    'n': 'Squat à une jambe sur banc',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27, 2],
    't': [
      'Assieds-toi sur un banc avec une jambe, relève-toi sans l’autre. Baisse la hauteur avec le temps.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-leg box squat',
    'ct': 'un_cote'
  },
  'superman_t': {
    'g': 54,
    'alt': [
      'hyper45',
      'hyper90',
      'superman',
      'hyper_ballon',
      'lomb_mach',
      'ghd_back'
    ],
    'n': 'Superman tenu',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Allonge-toi sur le ventre, bras devant toi.',
      'Garde bras et jambes décollés en respirant.',
      'Baisse un peu si le bas du dos pince.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Superman hold',
    'h': 1
  },
  'suspension_active': {
    'g': 161,
    'alt': [
      'suspension',
      'pince_disque',
      'tenue_barre',
      'fermier',
      'fermier_kb',
      'gripper'
    ],
    'n': 'Suspension active',
    'c': 'lest',
    'p': ['avant_bras'],
    's': ['dos', 'trap'],
    'o': [9],
    't': [
      'Bras tendus, épaules tirées loin des oreilles.',
      'Tiens la barre en respirant calmement.',
      'Descends avec une marche au lieu de te laisser tomber.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Active hang'
  },
  'bl_german': {
    'g': 7,
    'alt': [
      'pl_penchee',
      'bl_groupe',
      'bl_ecart',
      'pl_groupe',
      'press_epaules'
    ],
    'n': 'Suspension allemande',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['biceps'],
    'o': [9],
    't': [
      'Passe les jambes entre les bras et laisse-les descendre derrière toi.',
      'Tiens en respirant, bras tendus.',
      'Garde les pieds au sol au début et arrête si l’épaule tire.'
    ],
    'd': 1,
    'v': 3,
    'en': 'German hang'
  },
  'swing_uni': {
    'g': 162,
    'alt': ['swing', 'swing_halt', 'rdl', 'rdlbarre', 'swing_us', 'rdl_smith'],
    'n': 'Swing kettlebell à un bras',
    'c': 'kb',
    'p': ['fessiers', 'ischios'],
    's': ['obliques', 'avant_bras', 'lombaires'],
    'o': [40],
    't': [
      'Une main, épaule bien en place, change à chaque série.',
      'Recule les hanches, puis projette-les en avant : la kettlebell monte toute seule.',
      'Les bras ne soulèvent pas et le dos reste plat. Ce n’est pas un squat.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm kettlebell swing',
    'ct': 'un_cote',
    'sc': 16
  },
  'talons_fesses': {
    'g': 80,
    'alt': ['legcurl', 'legcurl_as', 'legcurl_elas'],
    'n': 'Talons-fesses',
    'c': 'lest',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Cours sur place, talons vers les fesses.',
      'Garde un rythme régulier et des appuis légers.',
      'Genoux souples à chaque contact.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Butt kicks'
  },
  'suspension_haut': {
    'g': 161,
    'alt': ['sled_corde'],
    'n': 'Tenue menton à la barre',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['avant_bras'],
    'o': [9],
    't': [
      'Monte avec une caisse, menton au-dessus de la barre, coudes serrés.',
      'Tiens la barre en respirant calmement.',
      'Descends avec une marche au lieu de te laisser tomber.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Flexed-arm hang'
  },
  'thruster_kb': {
    'g': 163,
    'alt': [
      'thruster',
      'thruster_halt',
      'thruster_landmine',
      'thruster_sac',
      'squat_curl_press',
      'push_press'
    ],
    'n': 'Thruster kettlebells',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [41],
    't': [
      'Kettlebells contre les avant-bras.',
      'Remonte vite du squat et utilise cet élan pour pousser au-dessus de la tête.',
      'Garde les coudes hauts en bas et les talons au sol.'
    ],
    'v': 3,
    'en': 'Kettlebell thruster',
    'sc': 24
  },
  'bras_tendus_corde': {
    'g': 165,
    'alt': [
      'bras_tendus',
      'bras_tendus_elas',
      'pullover_mach',
      'pullover_halt',
      'pullover_poulie',
      'pullover_ez'
    ],
    'n': 'Tirage bras tendus à la corde',
    'c': 'machine',
    'p': ['dos'],
    's': ['triceps', 'delt_post'],
    'o': [55],
    't': [
      'Écarte les bouts de la corde en arrivant aux hanches.',
      'Descends les mains jusqu’aux cuisses en arc de cercle, puis remonte à hauteur du visage.',
      'Garde les coudes presque tendus : sinon les triceps prennent le relais.'
    ],
    'v': 3,
    'en': 'Rope straight-arm pulldown',
    'sc': 2
  },
  'snatch_pull': {
    'g': 166,
    'alt': [
      'clean_pull',
      'sdhp_kb',
      'sdhp',
      'high_pull_mach',
      'clean_kb2',
      'clean_sac'
    ],
    'n': 'Tirage d’arraché',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['quadris', 'lombaires', 'mollets'],
    'o': [6],
    't': [
      'Prise large d’arraché, barre au pli des hanches en haut.',
      'Pousse le sol, accélère après les genoux, finis grand, sur la pointe des pieds.',
      'Garde les bras tendus jusqu’à l’extension complète.'
    ],
    'v': 3,
    'en': 'Snatch pull',
    'sc': 7
  },
  'clean_pull': {
    'g': 166,
    'alt': [
      'snatch_pull',
      'sdhp_kb',
      'sdhp',
      'high_pull_mach',
      'clean_kb2',
      'clean_sac'
    ],
    'n': 'Tirage d’épaulé',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['quadris', 'lombaires', 'mollets'],
    'o': [6],
    't': [
      'Prise d’épaulé, mains juste à l’extérieur des jambes.',
      'Pousse le sol, accélère après les genoux, finis grand, sur la pointe des pieds.',
      'Garde les bras tendus jusqu’à l’extension complète. La barre ne monte pas aux épaules : c’est ce qui le distingue de l’épaulé.'
    ],
    'v': 3,
    'en': 'Clean pull',
    'sc': 7
  },
  'pull_through': {
    'g': 125,
    'alt': ['rdl', 'rdlbarre', 'swing', 'sdt_trap', 'ghd_ext', 'hip_thrust'],
    'n': 'Tirage entre les jambes à la poulie',
    'c': 'machine',
    'p': ['fessiers', 'ischios'],
    's': ['lombaires'],
    'o': [55],
    't': [
      'Dos à la poulie basse, corde entre les jambes, deux pas en avant.',
      'Recule les hanches, puis reviens debout en serrant les fessiers.',
      'Les bras ne tirent pas : ils accompagnent.'
    ],
    'v': 3,
    'en': 'Cable pull-through',
    'sc': 2
  },
  'tirage_h_uni': {
    'g': 167,
    'alt': [
      'tirage_h_elas',
      'tirage_h',
      'austr',
      'austr_trx',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Tirage horizontal à un bras',
    'c': 'machine',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [55],
    't': [
      'Un bras à la fois, buste face à la poulie.',
      'Tire vers le ventre en sortant la poitrine, puis laisse les épaules avancer un peu au retour.',
      'Ne balance pas le buste d’avant en arrière.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm seated cable row',
    'ct': 'un_cote',
    'sc': 2,
    'a': 1
  },
  'rack_pull': {
    'g': 151,
    'alt': [
      'block_pull',
      'hyper45',
      'deadlift',
      'superman',
      'sdt_halt',
      'sdt_kb'
    ],
    'n': 'Soulevé de terre partiel sur butées',
    'c': 'barre',
    'p': ['lombaires', 'trap', 'fessiers'],
    's': ['ischios', 'avant_bras', 'dos'],
    'o': [6, 57],
    't': [
      'Barre sur les butées, au genou ou juste en dessous.',
      'Tends les hanches et finis debout, épaules au-dessus du bassin.',
      'Ne tire pas avec le bas du dos et ne te penche pas en arrière en haut.'
    ],
    'v': 3,
    'en': 'Rack pull',
    'r': 'tirage sur butées rack pull',
    'sc': 7
  },
  'tirage_genou': {
    'g': 168,
    'alt': [
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'neut_lat',
      'tirage_uni',
      'tract_elas'
    ],
    'n': 'Tirage vertical à genoux à un bras',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [55],
    't': [
      'Genou au sol du côté qui tire, coude vers la poche arrière.',
      'Descends le coude vers la hanche jusqu’à amener la main près de l’épaule, puis remonte bras tendu.',
      'Ne te couche pas en arrière pour tirer plus lourd.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Half-kneeling single-arm pulldown',
    'ct': 'un_cote',
    'sc': 2
  },
  'crunch_talons': {
    'g': 23,
    'alt': [
      'crunch_oblique',
      'crunch_oblique_mach',
      'crunch_susp_oblique',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie'
    ],
    'n': 'Touches de talons',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos'],
    'o': [27],
    't': [
      'Dos au sol, genoux pliés, épaules légèrement décollées.',
      'Penche-toi sur le côté pour toucher un talon, puis l’autre.',
      'Garde la nuque longue.'
    ],
    'v': 3,
    'en': 'Heel touches'
  },
  'tract_archer': {
    'g': 169,
    'alt': [
      'tract_uni',
      'tract_uni_ass',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions archer',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Mains très larges, paumes vers l’avant.',
      'Monte vers une main pendant que l’autre bras s’allonge, redescends, puis monte de l’autre côté.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Archer pull-up',
    'sc': 15
  },
  'austr_pieds': {
    'g': 170,
    'alt': [
      'austr_anneaux',
      'austr_trx',
      'austr',
      'tbar',
      'austr_table',
      'austr_supi'
    ],
    'n': 'Tractions australiennes pieds surélevés',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [9, 2],
    't': [
      'Talons sur un banc, corps à l’horizontale.',
      'Tire la poitrine vers la barre, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 3,
    'en': 'Feet-elevated inverted row'
  },
  'austr_supi': {
    'g': 170,
    'alt': [
      'austr_anneaux',
      'austr_trx',
      'austr',
      'austr_table',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Tractions australiennes supination',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [9],
    't': [
      'Paumes vers toi, mains à largeur d’épaules.',
      'Tire la poitrine vers la barre, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 3,
    'en': 'Underhand inverted row'
  },
  'tract_anneaux': {
    'g': 169,
    'alt': [
      'tractions',
      'neutres',
      'tract_ass',
      'neut_lat',
      'tract_lat',
      'tirage_elas'
    ],
    'n': 'Tractions aux anneaux',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [1],
    't': [
      'Laisse les anneaux tourner librement pendant la montée.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 3,
    'en': 'Ring pull-up',
    'sc': 15
  },
  'tract_L': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_ass',
      'tract_anneaux',
      'corde',
      'neut_lat'
    ],
    'n': 'Tractions en équerre',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'flechisseurs_hanche'],
    'o': [9],
    't': [
      'Jambes tendues devant toi pendant toute la série.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 3,
    'en': 'L-sit pull-up',
    'sc': 15
  },
  'tract_butterfly': {
    'g': 171,
    'alt': [
      'tract_kip',
      'glide_kip',
      'corde_sans',
      'corde',
      'neut_lat',
      'tract_ass'
    ],
    'n': 'Tractions papillon',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'delt_ant'],
    'o': [9],
    't': [
      'Trajet en cercle continu, menton au-dessus de la barre à chaque tour.',
      'Passe de la position creuse à la position arquée, puis utilise le coup de hanches pour monter.',
      'Apprends d’abord plusieurs tractions strictes : l’élan charge beaucoup les épaules.'
    ],
    'v': 3,
    'en': 'Butterfly pull-up'
  },
  'tract_kip_ctb': {
    'g': 171,
    'alt': [
      'tract_kip',
      'balancement',
      'corde',
      'neut_lat',
      'tract_ass',
      'tract_lat'
    ],
    'n': 'Tractions poitrine à la barre avec élan',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'delt_ant'],
    'o': [9],
    't': [
      'Prends l’élan des hanches et tire jusqu’au contact de la poitrine.',
      'Passe de la position creuse à la position arquée, puis utilise le coup de hanches pour monter.',
      'Apprends d’abord plusieurs tractions strictes : l’élan charge beaucoup les épaules.'
    ],
    'v': 3,
    'en': 'Kipping chest-to-bar pull-up'
  },
  'vsquat': {
    'g': 74,
    'alt': [
      'hack',
      'hack_inverse',
      'air_squat',
      'squat_sm',
      'goblet',
      'goblet_kb'
    ],
    'n': 'V-squat',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [45],
    't': [
      'Dos calé, pieds un peu en avant, déverrouille seulement une fois en place.',
      'Descends lentement jusqu’à au moins l’angle droit aux genoux, puis pousse avec tout le pied.',
      'Garde le bassin contre le dossier et ne claque pas les genoux en haut.'
    ],
    'v': 3,
    'en': 'V-squat machine',
    'sc': 12
  },
  'ondes_double': {
    'g': 20,
    'alt': ['ondes_alt', 'ondes_slam'],
    'n': 'Vagues simultanées aux cordes',
    'c': 'lest',
    'p': ['delt_ant', 'delt_lat'],
    's': ['abdos', 'avant_bras', 'dos'],
    'o': [25],
    't': [
      'Les deux bras ensemble, grandes vagues.',
      'Garde un demi-squat, dos droit, et bouge les bras vite.',
      'Respire et avance d’un pas si les vagues meurent avant l’ancrage.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Double battle rope waves'
  },
  'oiseau_ytw': {
    'g': 109,
    'alt': [
      'oiseau_elas',
      'oiseau_poulies_h',
      'oiseau',
      'oiseau_debout',
      'oiseau_poulie',
      'oiseau_trx'
    ],
    'n': 'Y-T-W sur banc incliné',
    'c': 'haltere',
    'p': ['delt_post', 'trap'],
    's': ['coiffe'],
    'o': [38, 4],
    't': [
      'Enchaîne trois positions de bras : Y, T, puis W. Charge très légère ou nulle.',
      'Monte les bras en Y, redescends, puis fais de même en T et en W.',
      'Garde le buste immobile et la nuque longue : pas d’élan.'
    ],
    'v': 3,
    'en': 'Prone Y-T-W raise',
    'sc': 23
  },
  'ecarte_poulie': {
    'g': 46,
    'alt': [
      'ecarte_halt',
      'ecarte_sol',
      'pecdeck',
      'croise_haut',
      'croise_milieu',
      'croise_elas'
    ],
    'n': 'Écarté couché aux poulies',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [55, 2],
    't': [
      'Centre le banc entre deux poulies basses pour garder la tension en haut.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 3,
    'en': 'Lying cable fly',
    'sc': 3
  },
  'croise_elas': {
    'g': 121,
    'alt': [
      'croise_haut',
      'croise_milieu',
      'ecarte_halt',
      'pecdeck',
      'pecdeck_md',
      'ecarte_sol'
    ],
    'n': 'Écarté debout élastique',
    'c': 'elastique',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [31],
    't': [
      'Fixe l’élastique derrière toi à hauteur de poitrine et avance pour le tendre.',
      'Ramène les mains devant toi, coudes légèrement pliés, puis reviens sans te faire tirer en arrière.',
      'Bouge les bras, pas le buste.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band chest fly'
  },
  'ecarte_trx': {
    'g': 46,
    'alt': [
      'ecarte_halt',
      'ecarte_decl',
      'ecarte_poulie',
      'croise_haut',
      'pecdeck',
      'ecarte_anneaux'
    ],
    'n': 'Écarté en suspension',
    'c': 'lest',
    'p': ['pec'],
    's': ['delt_ant', 'abdos'],
    'o': [63],
    't': [
      'Plus tu recules les pieds, plus c’est dur. Garde le corps droit de la tête aux talons.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 3,
    'en': 'Suspension fly'
  },
  'ecarte_incl_poulie': {
    'g': 46,
    'alt': [
      'ecarte_incl',
      'ecarte_halt',
      'pecdeck',
      'ecarte_poulie',
      'croise_bas',
      'front_disque'
    ],
    'n': 'Écarté incliné aux poulies',
    'c': 'machine',
    'p': ['pec', 'delt_ant'],
    's': [],
    'o': [55, 4],
    't': [
      'Banc incliné entre deux poulies basses, mains réunies devant le haut de la poitrine.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 3,
    'en': 'Incline cable fly',
    'sc': 3
  },
  'croise_uni': {
    'g': 121,
    'alt': [
      'croise_haut',
      'croise_milieu',
      'croise_elas',
      'ecarte_halt',
      'pecdeck',
      'pecdeck_md'
    ],
    'n': 'Écarté à la poulie à un bras',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [55],
    't': [
      'Travaille un côté à la fois, main libre sur la hanche ou sur le montant.',
      'Ramène la main devant toi, coude légèrement plié, puis reviens sans te faire tirer en arrière.',
      'Bouge les bras, pas le buste.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Single-arm cable fly',
    'ct': 'un_cote',
    'sc': 2
  },
  'y_incl': {
    'g': 48,
    'alt': [
      'lat_ytw',
      'lat_mach',
      'laterales',
      'lat_assis',
      'lat_elas',
      'lat_mach_md'
    ],
    'n': 'Élévations en Y haltères sur banc incliné',
    'c': 'haltere',
    'p': ['trap', 'delt_post'],
    's': ['delt_lat', 'coiffe'],
    'o': [38, 4],
    't': [
      'Poitrine contre le banc incliné, haltères légers, bras pendants et pouces vers le haut.',
      'Monte les bras en Y dans le prolongement du buste, puis redescends lentement.',
      'Si tu décolles la poitrine ou hausses les épaules, allège.'
    ],
    'v': 3,
    'en': 'Incline dumbbell Y-raise'
  },
  'lat_ytw': {
    'g': 48,
    'alt': [
      'lat_mach',
      'laterales',
      'lat_assis',
      'lat_elas',
      'lat_mach_md',
      'lat_poulie'
    ],
    'n': 'Élévations en Y à la poulie',
    'c': 'machine',
    'p': ['delt_lat', 'trap'],
    's': ['delt_post'],
    'o': [55],
    't': [
      'Croise les câbles bas et monte les bras en Y, pouces vers le haut.',
      'Monte les mains jusqu’au-dessus de la tête, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'v': 3,
    'en': 'Cable Y-raise',
    'sc': 3
  },
  'front_barre': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_poulie',
      'front_corde',
      'front_elas',
      'bus_driver',
      'front_incline'
    ],
    'n': 'Élévations frontales barre',
    'c': 'barre',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [6],
    't': [
      'Prise à largeur d’épaules, paumes vers le bas.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 3,
    'en': 'Barbell front raise',
    'sc': 7
  },
  'front_poulie': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_barre',
      'front_elas',
      'bus_driver',
      'front_incline',
      'frontales'
    ],
    'n': 'Élévations frontales à la poulie',
    'c': 'machine',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [55],
    't': [
      'Dos à la poulie basse, une poignée dans une main, câble le long du corps.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 3,
    'en': 'Cable front raise',
    'sc': 2,
    'u': 1,
    'ct': 'un_cote'
  },
  'lat_assis': {
    'g': 48,
    'alt': [
      'lat_mach',
      'lat_poulie',
      'laterales',
      'lat_elas',
      'lat_mach_md',
      'lat_partielles'
    ],
    'n': 'Élévations latérales assis',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [38, 2],
    't': [
      'Assis au bord du banc : tu ne peux plus t’aider des jambes.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'v': 3,
    'en': 'Seated lateral raise',
    'ct': 'libre',
    'sc': 23
  },
  'lat_mach_md': {
    'g': 48,
    'alt': [
      'laterales',
      'lat_poulie',
      'lat_mach',
      'lat_assis',
      'lat_elas',
      'lat_ytw'
    ],
    'n': 'Élévations latérales machine à disques',
    'c': 'disques',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [45],
    't': [
      'Charge égale des deux côtés, coudes au fond des coussins.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'v': 3,
    'en': 'Plate-loaded lateral raise',
    'sc': 12
  },
  'lat_elas': {
    'g': 48,
    'alt': [
      'lat_mach',
      'laterales',
      'lat_poulie',
      'lat_assis',
      'lat_mach_md',
      'lat_ytw'
    ],
    'n': 'Élévations latérales élastique',
    'c': 'elastique',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [31],
    't': [
      'Debout sur l’élastique, tension déjà présente mains en bas.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'ms': 'elastique_reps',
    'v': 3,
    'en': 'Band lateral raise'
  },
  'clean_halt_debout': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb',
      'clean_halt',
      'clean_kb2',
      'clean_med'
    ],
    'n': 'Épaulé debout haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [38],
    't': [
      'Haltères au sol, réception aux épaules genoux légèrement pliés.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Dumbbell power clean',
    'sc': 23
  },
  'clean_kb2': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_sac',
      'clean_halt',
      'clean_halt_debout',
      'clean_med'
    ],
    'n': 'Épaulé deux kettlebells',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [41],
    't': [
      'Pieds un peu plus larges, les deux kettlebells passent entre les jambes.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Double kettlebell clean',
    'sc': 24
  },
  'clean_press': {
    'g': 49,
    'alt': [
      'clean_jerk_kb',
      'clean_jerk',
      'clean_jerk_halt',
      'gto',
      'long_cycle',
      'gto_disque'
    ],
    'n': 'Épaulé et développé',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Épaulé, puis poussée stricte sans l’aide des jambes.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 3,
    'en': 'Clean and press',
    'sc': 7
  },
  'cluster': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé et poussée enchaînés',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'triceps', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Reçois en squat et enchaîne directement la poussée au-dessus de la tête.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Cluster',
    'sc': 7
  },
  'clean_med': {
    'g': 50,
    'alt': [
      'clean_halt',
      'clean_kb',
      'clean_halt_debout',
      'hang_clean_kb',
      'sdhp',
      'gto_disque'
    ],
    'n': 'Épaulé médecine-ball',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [48],
    't': [
      'Ballon au sol, étends-toi, puis passe sous le ballon en squat.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Medicine ball clean',
    'sc': 19
  },
  'clean_sac': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_halt',
      'clean_kb',
      'clean_halt_debout'
    ],
    'n': 'Épaulé sandbag',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [62],
    't': [
      'Prends le sac dessous, roule-le le long du corps jusqu’à la poitrine.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Sandbag clean',
    'sc': 22
  },
  'clean_halt_susp': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb',
      'clean_halt',
      'clean_kb2',
      'clean_med'
    ],
    'n': 'Épaulé suspendu haltères',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [38],
    't': [
      'Pars debout, haltères aux genoux, réception aux épaules.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 3,
    'en': 'Dumbbell hang clean',
    'sc': 23
  },
  'clean_jerk_kb': {
    'g': 49,
    'alt': [
      'clean_jerk',
      'clean_jerk_halt',
      'clean_press',
      'gto_disque',
      'long_cycle',
      'snatch_halt'
    ],
    'n': 'Épaulé-jeté kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [40],
    't': [
      'Kettlebell à l’épaule, puis jeté d’un bras.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'u': 1,
    'v': 3,
    'en': 'Kettlebell clean and jerk',
    'ct': 'un_cote',
    'sc': 16
  },
  'lsit_sol': {
    'g': 51,
    'alt': [
      'lsit',
      'lsit_anneaux',
      'lsit_suspendu',
      'lsit_groupe',
      'lsit_ecart',
      'vsit'
    ],
    'n': 'Équerre au sol',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [27],
    't': [
      'Mains au sol près des hanches, doigts écartés.',
      'Pousse les épaules vers le bas et tiens les jambes à l’horizontale.',
      'Si le dos s’arrondit trop, replie un peu les genoux.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Floor L-sit'
  },
  'lsit_anneaux': {
    'g': 51,
    'alt': ['lsit', 'lsit_sol', 'lsit_suspendu', 'lsit_ecart', 'lsit_groupe'],
    'n': 'Équerre aux anneaux',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [1],
    't': [
      'Anneaux collés au corps, stables avant de lever les jambes.',
      'Pousse les épaules vers le bas et tiens les jambes à l’horizontale.',
      'Si le dos s’arrondit trop, replie un peu les genoux.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Ring L-sit'
  },
  'lsit_groupe': {
    'g': 51,
    'alt': ['lsit_anneaux', 'lsit_sol', 'lsit_suspendu', 'lsit', 'lsit_ecart'],
    'n': 'Équerre groupée',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [14],
    't': [
      'Genoux vers la poitrine, pieds décollés.',
      'Pousse les épaules vers le bas et tiens les cuisses à l’horizontale.',
      'Garde le buste droit et les pieds décollés jusqu’à la fin.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Tuck L-sit'
  },
  'lsit_suspendu': {
    'g': 51,
    'alt': ['lsit', 'lsit_anneaux', 'lsit_sol', 'lsit_ecart', 'lsit_groupe'],
    'n': 'Équerre suspendue',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [9],
    't': [
      'Suspendu, épaules actives, jambes tendues devant.',
      'Tire les épaules vers le bas et tiens les jambes à l’horizontale.',
      'Si le dos s’arrondit trop, replie un peu les genoux.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Hanging L-sit'
  },
  'mob_croise': {
    'g': 96,
    'alt': [],
    'n': 'Étirement d’épaule bras croisé',
    'c': 'lest',
    'p': ['delt_post'],
    's': [],
    'o': [27],
    't': [
      'Bras devant la poitrine, rapproche-le avec l’autre main.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Cross-body shoulder stretch',
    'ct': 'un_cote'
  },
  'mob_dorsaux': {
    'g': 96,
    'alt': ['rouleau_dorsaux', 'mob_thoracique', 'rouleau_dos', 'mob_enfant'],
    'n': 'Étirement des dorsaux à la barre',
    'c': 'lest',
    'p': ['dos'],
    's': [],
    'o': [6, 57],
    't': [
      'Les deux mains sur une barre fixe à hauteur de hanches ou un peu plus haut, recule les hanches et baisse la poitrine.',
      'Tiens la position 20 à 40 secondes. Descends un peu plus à chaque expiration.',
      'Garde les bras tendus et les côtes basses au lieu de te cambrer.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': 'Lat stretch'
  },
  'mob_ischios': {
    'g': 98,
    'alt': ['mob_chien', 'mob_ischios_assis'],
    'n': 'Étirement des ischios debout',
    'c': 'lest',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Talon sur une marche basse, jambe presque tendue.',
      'Penche-toi depuis les hanches et respire, 20 à 40 secondes.',
      'Dos long, genou souple, sans à-coups.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Standing hamstring stretch',
    'ct': 'un_cote'
  },
  'mob_mollet': {
    'g': 94,
    'alt': ['mob_cheville', 'rouleau_mollet'],
    'n': 'Étirement des mollets au mur',
    'c': 'lest',
    'p': ['mollets'],
    's': ['tibial'],
    'o': [27, 49],
    't': [
      'Jambe arrière tendue, talon au sol, mains au mur, 20 à 40 secondes.',
      'Avance lentement, reste quelques secondes, reviens.',
      'Pas de douleur dans l’articulation.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Wall calf stretch',
    'ct': 'un_cote'
  },
  'mob_canape': {
    'g': 97,
    'alt': ['mob_flechisseurs', 'mob_wgs', 'rouleau_quad'],
    'n': 'Étirement des quadriceps au mur',
    'c': 'lest',
    'p': ['quadris', 'flechisseurs_hanche'],
    's': [],
    'o': [27, 49],
    't': [
      'Genou au pied d’un mur, tibia contre lui, redresse le buste.',
      'Entre lentement dans la position et respire, 20 à 40 secondes par côté.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Couch stretch',
    'ct': 'un_cote'
  },
  'mob_papillon': {
    'g': 97,
    'alt': ['mob_grenouille'],
    'n': 'Étirement du papillon',
    'c': 'lest',
    'p': ['adducteurs'],
    's': [],
    'o': [27],
    't': [
      'Assis, plantes de pieds jointes, dos long, genoux qui descendent seuls.',
      'Entre lentement dans la position et respire, 20 à 40 secondes.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'z': 1,
    'v': 3,
    'en': 'Butterfly stretch'
  },
  'mob_pigeon': {
    'g': 97,
    'alt': ['mob_wgs', 'rouleau_fessier', 'mob_9090'],
    'n': 'Étirement du pigeon',
    'c': 'lest',
    'p': ['fessiers'],
    's': [],
    'o': [27],
    't': [
      'Jambe avant pliée devant toi, jambe arrière tendue. Mets un coussin sous la hanche.',
      'Entre lentement dans la position et respire, 20 à 40 secondes par côté.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 3,
    'en': 'Pigeon stretch',
    'ct': 'un_cote'
  },
  'abd_debout_mach': {
    'g': 0,
    'alt': [
      'abd_coquillage',
      'abd_couche',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_mach'
    ],
    'n': 'Abduction debout machine',
    'c': 'machine',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [46],
    't': [
      'Coussin à l’extérieur de la jambe, buste droit, mains sur les poignées.',
      'Écarte la jambe lentement, tiens une seconde, reviens en freinant.',
      'Garde le bassin immobile.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Standing abductor machine',
    'ct': 'un_cote',
    'sc': 1
  },
  'add_couche': {
    'g': 1,
    'alt': ['add_mach', 'add_poulie', 'add_elas', 'add_ballon'],
    'n': 'Adduction couché sur le côté',
    'c': 'lest',
    'p': ['adducteurs'],
    's': [],
    'o': [27],
    't': [
      'Couché sur le côté, jambe du dessus pliée devant, jambe du dessous tendue.',
      'Monte la jambe du dessous, tiens une seconde, puis redescends lentement.',
      'Avance peu à peu en amplitude pour ménager l’aine.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Side-lying hip adduction',
    'ct': 'un_cote'
  },
  'add_elas': {
    'g': 1,
    'alt': ['add_mach', 'add_poulie', 'add_couche', 'add_ballon'],
    'n': 'Adduction élastique',
    'c': 'elastique',
    'p': ['adducteurs'],
    's': [],
    'o': [31],
    't': [
      'Élastique à la cheville, fixé du même côté, croise devant la jambe d’appui.',
      'Rapproche la jambe lentement, tiens une seconde, reviens en freinant.',
      'Avance peu à peu en amplitude pour ménager l’aine.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 4,
    'en': 'Band hip adduction',
    'ct': 'un_cote'
  },
  'appui_rto': {
    'g': 3,
    'alt': [
      'appui_anneaux',
      'appui',
      'mu_barre_kip',
      'mu_elas',
      'mu_anneaux_kip'
    ],
    'n': 'Appui aux anneaux poignets ouverts',
    'c': 'lest',
    'p': ['triceps', 'pec'],
    's': ['trap', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Paumes tournées vers l’avant, anneaux légèrement écartés du corps.',
      'Pousse vers le bas, épaules loin des oreilles, et respire.',
      'Descends dès que les coudes plient.'
    ],
    'd': 1,
    'v': 4,
    'en': 'RTO support hold'
  },
  'snatch_blocs': {
    'g': 4,
    'alt': [
      'snatch',
      'hang_snatch',
      'snatch_kb2',
      'snatch_kb',
      'snatch_halt',
      'snatch_halt_squat'
    ],
    'n': 'Arraché depuis des blocs',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6, 16],
    't': [
      'Barre sur des blocs stables, à hauteur de genou ou de cuisse.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 4,
    'en': 'Block snatch',
    'sc': 7
  },
  'snatch_kb2': {
    'g': 4,
    'alt': [
      'snatch',
      'hang_snatch',
      'snatch_halt',
      'snatch_halt_squat',
      'snatch_kb',
      'clean_sac'
    ],
    'n': 'Arraché deux kettlebells',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [41],
    't': [
      'Pieds plus larges, deux kettlebells légères. Maîtrise d’abord la version à une main.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 4,
    'en': 'Double kettlebell snatch',
    'sc': 24
  },
  'split_snatch': {
    'g': 4,
    'alt': [
      'snatch',
      'hang_snatch',
      'snatch_kb2',
      'snatch_kb',
      'snatch_halt',
      'snatch_halt_squat'
    ],
    'n': 'Arraché en fente',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Réception un pied devant, un pied derrière.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'v': 4,
    'en': 'Split snatch',
    'sc': 7
  },
  'snatch_halt_squat': {
    'g': 4,
    'alt': [
      'snatch',
      'hang_snatch',
      'snatch_kb',
      'snatch_kb2',
      'snatch_halt',
      'clean_sac'
    ],
    'n': 'Arraché haltère en squat',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['delt_ant', 'delt_lat', 'lombaires', 'abdos'],
    'o': [37],
    't': [
      'Haltère entre les pieds, réception en squat bras verrouillé.',
      'Accélère après les genoux, étends les hanches, puis passe sous la charge bras tendus.',
      'Si la charge part, lâche-la et dégage-toi. Apprends avec un entraîneur.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dumbbell squat snatch',
    'ct': 'un_cote',
    'sc': 18
  },
  'rouleau_dorsaux': {
    'g': 6,
    'alt': ['mob_dorsaux', 'rouleau_dos', 'mob_enfant'],
    'n': 'Automassage des dorsaux',
    'c': 'lest',
    'p': ['dos'],
    's': [],
    'o': [60],
    't': [
      'Sur le côté, bras tendu, rouleau sous l’aisselle.',
      'Roule lentement 30 à 60 secondes par zone, en respirant.',
      'Pression supportable, jamais directement sur une articulation ou le bas du dos.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Lat foam rolling'
  },
  'rouleau_fessier': {
    'g': 6,
    'alt': ['mob_pigeon', 'mob_wgs'],
    'n': 'Automassage des fessiers',
    'c': 'lest',
    'p': ['fessiers'],
    's': [],
    'o': [60],
    't': [
      'Assis sur le rouleau, cheville sur le genou opposé.',
      'Roule lentement 30 à 60 secondes par zone, en respirant.',
      'Pression supportable, jamais directement sur une articulation ou le bas du dos.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Glute foam rolling'
  },
  'rouleau_mollet': {
    'g': 6,
    'alt': ['mob_mollet', 'mob_cheville'],
    'n': 'Automassage des mollets',
    'c': 'lest',
    'p': ['mollets'],
    's': [],
    'o': [60],
    't': [
      'Assis, mollet sur le rouleau, l’autre jambe dessus pour appuyer plus.',
      'Roule lentement 30 à 60 secondes par zone, en respirant.',
      'Pression supportable, jamais directement sur une articulation ou le bas du dos.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Calf foam rolling'
  },
  'rouleau_quad': {
    'g': 6,
    'alt': ['mob_canape'],
    'n': 'Automassage des quadriceps',
    'c': 'lest',
    'p': ['quadris'],
    's': [],
    'o': [60],
    't': [
      'Sur le ventre, rouleau sous la cuisse, appui sur les avant-bras.',
      'Roule lentement 30 à 60 secondes par zone, en respirant.',
      'Pression supportable, jamais directement sur une articulation ou le bas du dos.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Quad foam rolling'
  },
  'rouleau_dos': {
    'g': 6,
    'alt': ['rouleau_dorsaux', 'mob_dorsaux', 'mob_thoracique'],
    'n': 'Automassage du haut du dos',
    'c': 'lest',
    'p': ['trap', 'dos'],
    's': [],
    'o': [60],
    't': [
      'Rouleau sous les omoplates, bras croisés, bassin levé.',
      'Roule lentement 30 à 60 secondes par zone, en respirant.',
      'Pression supportable, jamais directement sur une articulation ou le bas du dos.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Upper back foam rolling'
  },
  'protraction_barre': {
    'g': 124,
    'alt': ['protraction_halt'],
    'n': 'Avancée d’omoplates barre',
    'c': 'barre',
    'p': ['dentele'],
    's': ['delt_ant', 'pec'],
    'o': [6, 4],
    't': [
      'Banc légèrement incliné, barre à vide pour apprendre le geste.',
      'Pousse vers le plafond en écartant les omoplates, puis laisse-les redescendre.',
      'Garde les coudes tendus : le geste ne fait que quelques centimètres.'
    ],
    'v': 4,
    'en': 'Barbell serratus press',
    'sc': 7
  },
  'protraction_halt': {
    'g': 124,
    'alt': ['protraction_barre'],
    'n': 'Avancée d’omoplates haltères',
    'c': 'haltere',
    'p': ['dentele'],
    's': ['delt_ant', 'pec'],
    'o': [38, 2],
    't': [
      'Couché sur un banc, haltères au-dessus des épaules.',
      'Pousse vers le plafond en écartant les omoplates, puis laisse-les redescendre.',
      'Garde les coudes tendus : le geste ne fait que quelques centimètres.'
    ],
    'v': 4,
    'en': 'Dumbbell serratus press',
    'sc': 23
  },
  'bl_ecart': {
    'g': 7,
    'alt': [
      'bl_groupe',
      'bl_full',
      'pl_groupe',
      'skin_cat_an',
      'pl_ecart',
      'pl_anneaux'
    ],
    'n': 'Back lever jambes écartées',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['pec', 'biceps', 'lombaires'],
    'o': [9],
    't': [
      'Jambes tendues et écartées, bassin à hauteur d’épaules.',
      'Garde les bras tendus, corps gainé, et entre lentement dans la position.',
      'Prépare d’abord la suspension allemande : biceps et épaules sont très étirés.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Straddle back lever'
  },
  'bl_uni': {
    'g': 7,
    'alt': [
      'bl_full',
      'bl_groupe',
      'pl_ecart',
      'pl_full',
      'pl_anneaux',
      'skin_cat_an'
    ],
    'n': 'Back lever à un bras',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['pec', 'biceps', 'lombaires'],
    'o': [9],
    't': [
      'Une seule main. Uniquement après une longue maîtrise à deux bras.',
      'Garde les bras tendus, corps gainé, et entre lentement dans la position.',
      'Prépare d’abord la suspension allemande : biceps et épaules sont très étirés.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'One-arm back lever',
    'ct': 'un_cote'
  },
  'front_sol': {
    'g': 9,
    'alt': [
      'front_halt',
      'front_ez',
      'front_couche_poulie',
      'tate',
      'front_incl',
      'front_couche_elas'
    ],
    'n': 'Barre au front au sol',
    'c': 'total',
    'p': ['triceps'],
    's': [],
    'o': [8],
    't': [
      'Pose les disques au sol derrière la tête, puis repars sans élan.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 4,
    'en': 'Floor skull crusher',
    'sc': 7
  },
  'front_decl': {
    'g': 9,
    'alt': [
      'front_halt',
      'front_ez',
      'front_couche_poulie',
      'tate',
      'front_incl',
      'front_couche_elas'
    ],
    'n': 'Barre au front banc décliné',
    'c': 'total',
    'p': ['triceps'],
    's': [],
    'o': [8, 3],
    't': [
      'Jambes calées, charge légère et partenaire pour te passer la barre.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 4,
    'en': 'Decline skull crusher',
    'sc': 7
  },
  'front_barre_droite': {
    'g': 9,
    'alt': [
      'front_halt',
      'front_ez',
      'front_couche_poulie',
      'tate',
      'front_incl',
      'front_couche_elas'
    ],
    'n': 'Barre au front barre droite',
    'c': 'barre',
    'p': ['triceps'],
    's': [],
    'o': [6, 2],
    't': [
      'Mains à largeur d’épaules, pouces bien enroulés.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 4,
    'en': 'Barbell skull crusher',
    'sc': 7
  },
  'front_kb': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_halt',
      'front_couche_poulie',
      'tate',
      'front_incl',
      'front_couche_elas'
    ],
    'n': 'Barre au front kettlebell',
    'c': 'kb',
    'p': ['triceps'],
    'o': [40, 2],
    't': [
      'Tiens la kettlebell par les côtés de la poignée, bras légèrement penchés vers l’arrière.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 4,
    'en': 'Kettlebell skull crusher'
  },
  'appui_bascule': {
    'g': 131,
    'alt': [
      'pullover_barre_fixe',
      'appui_roulade',
      'dragon_flag',
      'dragon_press',
      'fl_rowing'
    ],
    'n': 'Bascule arrière à l’appui aux anneaux',
    'c': 'lest',
    'p': ['dos', 'abdos'],
    's': ['biceps', 'flechisseurs_hanche'],
    'o': [1],
    't': [
      'Suspendu aux anneaux, espace libre devant et derrière.',
      'Élance-toi, renverse le corps en arrière et repousse les anneaux jusqu’à l’appui.',
      'Très technique : à apprendre avec un entraîneur et un tapis.'
    ],
    'v': 4,
    'en': 'Backward roll to support'
  },
  'glide_kip': {
    'g': 171,
    'alt': [
      'tract_butterfly',
      'tract_kip',
      'corde_sans',
      'corde',
      'neut_lat',
      'tract_ass'
    ],
    'n': 'Bascule d’élan à la barre',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'delt_ant'],
    'o': [9],
    't': [
      'Suspendu à une barre basse, jambes devant toi.',
      'Glisse vers l’avant, ramène les pieds à la barre, puis pousse pour finir en appui.',
      'Apprends-le avec un entraîneur et un tapis.'
    ],
    'v': 4,
    'en': 'Glide kip'
  },
  'burpee_cible': {
    'g': 14,
    'alt': ['burpee', 'burpee_halt', 'burpee_barre', 'burpee_traction'],
    'n': 'Burpee avec cible',
    'c': 'lest',
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27],
    't': [
      'Touche une cible à une quinzaine de centimètres au-dessus de tes mains levées.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 4,
    'en': 'Burpee to target'
  },
  'burpee_inverse': {
    'g': 14,
    'alt': ['clean_jerk', 'hspu_def', 'jambes_susp'],
    'n': 'Burpee inversé',
    'c': 'lest',
    'p': ['abdos', 'delt_ant'],
    's': ['triceps', 'quadris', 'fessiers'],
    'o': [27],
    't': [
      'Pars debout, roule sur le dos, puis reviens.',
      'Lance-toi à l’équilibre sur les mains et redescends.',
      'Maîtrise d’abord l’équilibre au mur.'
    ],
    'v': 4,
    'en': 'Inverted burpee'
  },
  'burpee_mu': {
    'g': 14,
    'alt': ['burpee_box', 'burpee', 'burpee_traction', 'burpee_halt'],
    'n': 'Burpee muscle-up',
    'c': 'lest',
    'p': ['dos', 'quadris', 'pec'],
    's': ['triceps', 'delt_ant', 'abdos', 'fessiers'],
    'o': [9],
    't': [
      'Sous les anneaux ou la barre. Maîtrise d’abord le muscle-up seul.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'v': 4,
    'en': 'Burpee muscle-up'
  },
  'pecdeck_uni': {
    'g': 15,
    'alt': [
      'pecdeck',
      'croise_haut',
      'croise_milieu',
      'ecarte_halt',
      'pecdeck_md',
      'croise_elas'
    ],
    'n': 'Butterfly à un bras',
    'c': 'machine',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [46],
    't': [
      'Tiens-toi de la main libre et garde le buste face à la machine.',
      'Referme les bras devant la poitrine, serre une seconde, puis freine le retour.',
      'Ne laisse pas les bras partir loin derrière les épaules.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-arm machine fly',
    'h': 1
  },
  'bucheron_halt': {
    'g': 135,
    'alt': [
      'bucheron_haut',
      'rot_mach',
      'bucheron_bas',
      'rot_elas',
      'rot_landmine'
    ],
    'n': 'Bûcheron haltère',
    'c': 'haltere',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [37],
    't': [
      'Haltère à deux mains, de la hanche à l’épaule opposée.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dumbbell woodchop',
    'ct': 'un_cote',
    'sc': 18
  },
  'ramene_pike': {
    'g': 73,
    'alt': [
      'ramene_pike_b',
      'ramene_ballon',
      'ramene_glisse',
      'ramene_trx',
      'roue',
      'hollow_bas'
    ],
    'n': 'Carpé en suspension',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'delt_ant'],
    'o': [63],
    't': [
      'Pieds dans les sangles, jambes tendues, monte les fesses.',
      'Monte les hanches jambes tendues, puis reviens en planche.',
      'Garde les épaules au-dessus des mains.'
    ],
    'v': 4,
    'en': 'Suspension pike'
  },
  'ramene_pike_b': {
    'g': 73,
    'alt': [
      'ramene_pike',
      'ramene_trx',
      'ramene_glisse',
      'ramene_ballon',
      'roue',
      'jambes_susp'
    ],
    'n': 'Carpé sur ballon',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'delt_ant'],
    'o': [69],
    't': [
      'Tibias sur le ballon, jambes tendues, monte les fesses.',
      'Monte les hanches jambes tendues, puis reviens en planche.',
      'Garde les épaules au-dessus des mains.'
    ],
    'v': 4,
    'en': 'Stability ball pike'
  },
  'ondes_ext': {
    'g': 20,
    'alt': ['ondes_alt', 'ondes_double'],
    'n': 'Cercles aux cordes',
    'c': 'lest',
    'p': ['delt_ant', 'delt_lat'],
    's': ['abdos', 'avant_bras', 'dos'],
    'o': [25],
    't': [
      'Dessine des cercles vers l’extérieur, puis vers l’intérieur.',
      'Garde un demi-squat, dos droit, et bouge les bras vite.',
      'Respire et avance d’un pas si les vagues meurent avant l’ancrage.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Battle rope circles'
  },
  'chandelle': {
    'g': 44,
    'alt': ['lsit_groupe'],
    'n': 'Chandelle roulée',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'dos', 'lombaires'],
    'o': [27],
    't': [
      'Accroupi, roule sur le dos, bras au sol.',
      'Monte les jambes à la verticale, puis reviens sur les pieds.',
      'Roule sur le haut du dos, pas sur la nuque.'
    ],
    'v': 4,
    'en': 'Candlestick roll'
  },
  'fut': {
    'g': 17,
    'alt': [
      'dball',
      'pierre',
      'sac_epaule',
      'sac_par_dessus',
      'marches_force',
      'sled_avant'
    ],
    'n': 'Chargement de fût',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [32],
    't': [
      'Une main dessus, une main dessous, monte-le sur le support.',
      'Amène l’objet aux cuisses, serre-le contre toi, puis tends les hanches.',
      'Ne tire pas avec les biceps, surtout paumes vers le haut.'
    ],
    'v': 4,
    'en': 'Keg load',
    'sc': 21
  },
  'roue_trx': {
    'g': 137,
    'alt': [
      'roue',
      'roue_barre',
      'roue_ballon',
      'hollow_bas',
      'crunch',
      'crunch_mach'
    ],
    'n': 'Chute avant en suspension',
    'c': 'lest',
    'p': ['abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [63],
    't': [
      'Mains dans les sangles, penche-toi vers l’avant bras tendus.',
      'Avance tant que le dos reste plat, puis reviens en tirant avec le ventre.',
      'Rentre le bassin : si le bas du dos se creuse, va moins loin.'
    ],
    'v': 4,
    'en': 'Suspension fallout'
  },
  'snatch_drop': {
    'g': 18,
    'alt': [
      'snatch_balance',
      'clean_jerk',
      'push_jerk_halt',
      'push_press_halt',
      'jerk_kb',
      'jerk_kb2'
    ],
    'n': 'Chute d’arraché sans impulsion',
    'c': 'barre',
    'p': ['quadris', 'delt_ant'],
    's': ['abdos', 'trap', 'fessiers'],
    'o': [6],
    't': [
      'Sans impulsion : tu descends, la barre reste à la même hauteur.',
      'Descends vite sous la barre en tendant les bras, puis relève-toi.',
      'Barre légère, zone dégagée devant et derrière.'
    ],
    'v': 4,
    'en': 'Drop snatch',
    'sc': 7
  },
  'corde_croise': {
    'g': 144,
    'alt': [
      'corde_double',
      'corde_triple',
      'course',
      'tapis',
      'tapis_incl',
      'navette'
    ],
    'n': 'Corde à sauter croisée',
    'c': 'lest',
    'p': ['mollets'],
    's': ['avant_bras', 'delt_ant'],
    'o': [26],
    't': [
      'Croise les bras devant toi un tour sur deux.',
      'Saute bas, sur l’avant du pied, en tournant avec les poignets.',
      'Coudes près du corps, corde à la bonne taille : poignées aux aisselles.'
    ],
    'v': 4,
    'en': 'Crossover jump rope'
  },
  'cou_iso': {
    'g': 21,
    'alt': ['cou_ext', 'cou_flex', 'cou_harnais'],
    'n': 'Cou isométrique manuel',
    'c': 'lest',
    'p': ['cou'],
    's': ['trap'],
    'o': [27],
    't': [
      'Assis ou debout, dos droit.',
      'Pousse la tête contre ta main sans bouger, 5 à 10 secondes par direction.',
      'Monte la pression doucement et arrête en cas de douleur.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Isometric neck hold'
  },
  'cou_mach': {
    'g': 21,
    'alt': ['cou_ext', 'cou_flex', 'cou_harnais', 'cou_iso'],
    'n': 'Cou machine quatre directions',
    'c': 'disques',
    'p': ['cou'],
    's': ['trap'],
    'o': [45],
    't': [
      'Règle l’appui à hauteur du visage, une direction à la fois.',
      'Bouge lentement, dans une amplitude confortable.',
      'Charge minimale. Arrête en cas de vertige, de fourmillements ou de douleur.'
    ],
    'v': 4,
    'en': '4-way neck machine',
    'h': 1
  },
  'croix': {
    'g': 22,
    'alt': ['croix_ass', 'fl_ecart', 'fl_full', 'mu_anneaux_kip'],
    'n': 'Croix de fer',
    'c': 'lest',
    'p': ['pec', 'dos'],
    's': ['biceps', 'triceps', 'delt_lat'],
    'o': [1],
    't': [
      'Descends depuis l’appui, paumes vers le bas, et tiens quelques secondes.',
      'Pousse les bras vers le bas, tendus, corps droit.',
      'Charge énorme sur les coudes : avance avec un entraîneur.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Iron cross'
  },
  'croix_ass': {
    'g': 22,
    'alt': ['croix', 'fl_ecart', 'fl_full', 'mu_anneaux_kip'],
    'n': 'Croix de fer assistée',
    'c': 'lest',
    'p': ['pec', 'dos'],
    's': ['biceps', 'triceps', 'delt_lat'],
    'o': [1, 31],
    't': [
      'Élastique sous les pieds ou autour des avant-bras.',
      'Pousse les bras vers le bas, tendus, corps droit.',
      'Charge énorme sur les coudes : avance avec un entraîneur.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Assisted iron cross'
  },
  'croix_poulie': {
    'g': 121,
    'alt': [
      'croise_haut',
      'croise_milieu',
      'croise_elas',
      'ecarte_trx',
      'pullover_halt',
      'ecarte_halt'
    ],
    'n': 'Croix de fer aux poulies',
    'c': 'machine',
    'p': ['pec', 'dos'],
    's': ['delt_ant'],
    'o': [55],
    't': [
      'Entre deux poulies hautes, descends les bras presque tendus le long du corps. Charge légère.',
      'Arrête les mains à hauteur des hanches, puis remonte les bras lentement.',
      'Bouge les bras, pas le buste.'
    ],
    'v': 4,
    'en': 'Cable iron cross',
    'sc': 3
  },
  'crunch_bras': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_ballon',
      'crunch_poulie_debout',
      'crunch_jambes'
    ],
    'n': 'Crunch bras tendus',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [27],
    't': [
      'Bras tendus près des oreilles : garde-les alignés avec la tête.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 4,
    'en': 'Long-arm crunch'
  },
  'crunch_croise': {
    'g': 11,
    'alt': [
      'bicyclette',
      'pallof',
      'pallof_elas',
      'crunch_mach',
      'crunch_poulie',
      'genoux_obl'
    ],
    'n': 'Crunch croisé',
    'c': 'lest',
    'p': ['obliques', 'abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Cheville posée sur le genou opposé, mains derrière la tête.',
      'Monte l’épaule vers le genou opposé en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et les coudes ouverts.'
    ],
    'v': 4,
    'en': 'Cross-body crunch',
    'u': 1,
    'ct': 'un_cote'
  },
  'crunch_poulie_debout': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch',
      'crunch_poulie',
      'crunch_ballon',
      'crunch_jambes',
      'crunch_decl'
    ],
    'n': 'Crunch debout à la poulie',
    'c': 'machine',
    'p': ['abdos'],
    's': [],
    'o': [55],
    't': [
      'Dos à la poulie haute, corde au niveau de la nuque.',
      'Enroule le buste vers l’avant, puis redresse-toi lentement.',
      'Bassin fixe, les bras ne tirent pas.'
    ],
    'v': 4,
    'en': 'Standing cable crunch',
    'sc': 2
  },
  'crunch_inv_decl': {
    'g': 24,
    'alt': [
      'crunch_inv',
      'roue',
      'crunch_inv_poulie',
      'genoux_poitrine',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Crunch inversé sur banc décliné',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [3],
    't': [
      'Tête en haut du banc, mains accrochées derrière toi.',
      'Enroule le bassin vers la poitrine, puis repose-le lentement.',
      'N’utilise pas l’élan des jambes.'
    ],
    'v': 4,
    'en': 'Decline reverse crunch'
  },
  'crunch_inv_poulie': {
    'g': 24,
    'alt': [
      'crunch_inv',
      'genoux_poitrine',
      'crunch_inv_decl',
      'crunch_mach',
      'roue',
      'roue_ballon'
    ],
    'n': 'Crunch inversé à la poulie',
    'c': 'machine',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [55],
    't': [
      'Sangles aux chevilles, poulie basse, câble tendu.',
      'Enroule le bassin vers la poitrine, puis repose-le lentement.',
      'N’utilise pas l’élan des jambes.'
    ],
    'v': 4,
    'en': 'Cable reverse crunch',
    'sc': 2
  },
  'crunch_pointes': {
    'g': 23,
    'alt': [
      'crunch_mach',
      'crunch_poulie',
      'crunch',
      'crunch_ballon',
      'crunch_poulie_debout',
      'crunch_jambes'
    ],
    'n': 'Crunch mains vers les pointes',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [27],
    't': [
      'Jambes à la verticale, tends les mains vers les pieds.',
      'Enroule le haut du dos en soufflant, puis déroule lentement.',
      'Garde le bas du dos au sol et ne tire pas sur la nuque.'
    ],
    'v': 4,
    'en': 'Toe-touch crunch'
  },
  'crunch_oblique_mach': {
    'g': 23,
    'alt': [
      'crunch_oblique',
      'crunch_talons',
      'crunch_susp_oblique',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie'
    ],
    'n': 'Crunch oblique machine',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos'],
    'o': [46],
    't': [
      'Installe-toi de biais, dos calé, poignées en main.',
      'Enroule le buste vers la hanche, puis reviens en freinant.',
      'Même réglage et même charge des deux côtés.'
    ],
    'v': 4,
    'en': 'Oblique crunch machine',
    'sc': 1
  },
  'crunch_susp_oblique': {
    'g': 23,
    'alt': [
      'crunch_oblique',
      'crunch_talons',
      'crunch_oblique_mach',
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie'
    ],
    'n': 'Crunch oblique sur banc décliné',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos'],
    'o': [3],
    't': [
      'Pieds calés sur le banc décliné, une main à la tempe.',
      'Monte en tournant l’épaule vers le genou opposé, puis redescends.',
      'Ne tire pas sur la nuque.'
    ],
    'v': 4,
    'en': 'Decline oblique crunch',
    'sc': 15
  },
  'curl_21': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_trx', 'curl_elas'],
    'n': 'Curl 21',
    'c': 'total',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      '7 demi-reps en bas, 7 en haut, 7 complètes. Prends environ la moitié de ta charge habituelle.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 4,
    'en': '21s curl',
    'sc': 7
  },
  'pupitre_zottman': {
    'g': 31,
    'alt': [
      'pupitre_ez',
      'pupitre_mach',
      'pupitre_halt',
      'marteau_corde',
      'marteau',
      'pupitre_barre'
    ],
    'n': 'Curl Zottman au pupitre',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [37, 56],
    't': [
      'Monte paume vers le haut, tourne, redescends paume vers le bas. Très léger.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Zottman preacher curl',
    'ct': 'un_cote',
    'sc': 18
  },
  'pupitre_barre': {
    'g': 31,
    'alt': [
      'pupitre_mach',
      'pupitre_ez',
      'pupitre_halt',
      'pupitre_poulie',
      'curl',
      'curl_mach'
    ],
    'n': 'Curl au pupitre barre droite',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6, 56],
    't': [
      'Prise à largeur d’épaules, barre plus légère qu’en EZ si les poignets gênent.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'v': 4,
    'en': 'Barbell preacher curl',
    'sc': 7
  },
  'pupitre_poulie': {
    'g': 31,
    'alt': [
      'pupitre_ez',
      'pupitre_mach',
      'pupitre_halt',
      'pupitre_barre',
      'curl',
      'curl_mach'
    ],
    'n': 'Curl au pupitre à la poulie',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55, 56],
    't': [
      'Pupitre face à la poulie basse, câble tendu dès le départ.',
      'Descends jusqu’à avoir les bras presque tendus, puis remonte sans décoller les bras.',
      'Ne lâche pas la charge en bas : le tendon du biceps y est très sollicité.'
    ],
    'v': 4,
    'en': 'Cable preacher curl',
    'sc': 2
  },
  'curl_triche': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_trx', 'curl_elas'],
    'n': 'Curl avec élan contrôlé',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras', 'lombaires', 'delt_ant'],
    'o': [6],
    't': [
      'Barre un peu plus lourde que d’habitude, pieds bien ancrés.',
      'Lance avec un petit élan des hanches, puis descends en 3 secondes.',
      'Dos gainé. Réserve-le à la fin de séance et à un niveau avancé.'
    ],
    'v': 4,
    'en': 'Cheat curl',
    'sc': 7
  },
  'curl_large': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_elas', 'curl_barre'],
    'n': 'Curl barre prise large',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Mains plus larges que les épaules, coudes toujours près du corps.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 4,
    'en': 'Wide-grip barbell curl',
    'sc': 7
  },
  'curl_serre': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_elas', 'curl_barre'],
    'n': 'Curl barre prise serrée',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Mains presque côte à côte, poignets sans douleur.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 4,
    'en': 'Close-grip barbell curl',
    'sc': 7
  },
  'curl_couche_poulie': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_elas'],
    'n': 'Curl couché à la poulie',
    'c': 'machine',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Couché sur le dos, pieds vers la poulie basse, barre en mains.',
      'Plie les coudes jusqu’à la poitrine, puis retends.',
      'Garde l’arrière des bras au sol.'
    ],
    'v': 4,
    'en': 'Lying cable curl',
    'sc': 2
  },
  'curl_drag': {
    'g': 25,
    'alt': ['curl_halt', 'curl_mach', 'curl_poulie', 'curl_trx', 'curl_elas'],
    'n': 'Curl glissé le long du buste',
    'c': 'barre',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Barre contre les cuisses, mains à largeur d’épaules.',
      'Fais-la glisser le long du corps en reculant les coudes, puis redescends.',
      'Garde la barre au contact et les épaules basses.'
    ],
    'v': 4,
    'en': 'Drag curl',
    'sc': 7
  },
  'inverse_halt': {
    'g': 29,
    'alt': [
      'inverse_barre',
      'inverse_ez',
      'inverse_poulie',
      'poignet_poulie',
      'rouleau',
      'poignet_halt'
    ],
    'n': 'Curl inversé haltères',
    'c': 'haltere',
    'p': ['avant_bras'],
    's': ['biceps'],
    'o': [38],
    't': [
      'Haltères devant les cuisses, dos des mains vers l’avant.',
      'Monte paumes vers le bas, puis redescends lentement.',
      'Prends nettement plus léger qu’en curl et garde les poignets droits.'
    ],
    'v': 4,
    'en': 'Dumbbell reverse curl',
    'ct': 'libre',
    'sc': 23
  },
  'inverse_poulie': {
    'g': 29,
    'alt': [
      'inverse_barre',
      'inverse_ez',
      'inverse_halt',
      'poignet_halt',
      'rouleau',
      'poignet_poulie'
    ],
    'n': 'Curl inversé à la poulie',
    'c': 'machine',
    'p': ['avant_bras'],
    's': ['biceps'],
    'o': [55],
    't': [
      'Barre sur la poulie basse, coudes au corps.',
      'Monte paumes vers le bas, puis redescends lentement.',
      'Prends nettement plus léger qu’en curl et garde les poignets droits.'
    ],
    'v': 4,
    'en': 'Cable reverse curl',
    'sc': 2
  },
  'curl_kb': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_mach', 'curl_poulie'],
    'n': 'Curl kettlebell',
    'c': 'kb',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [41],
    't': [
      'Une kettlebell dans chaque main, poignets droits.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde les coudes le long du corps et le buste immobile.'
    ],
    'v': 4,
    'en': 'Kettlebell curl',
    'sc': 24
  },
  'curl_mach_md': {
    'g': 25,
    'alt': ['curl_barre', 'curl_ez', 'curl_halt', 'curl_poulie', 'curl_elas'],
    'n': 'Curl machine à disques',
    'c': 'disques',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [45],
    't': [
      'Aligne tes coudes avec l’axe de la machine, même charge des deux côtés.',
      'Monte en pliant les coudes, puis redescends jusqu’à tendre presque les bras.',
      'Garde l’arrière des bras posé sur l’appui.'
    ],
    'v': 4,
    'en': 'Plate-loaded biceps curl',
    'sc': 12
  },
  'marteau_pupitre': {
    'g': 30,
    'alt': [
      'marteau_corde',
      'marteau',
      'marteau_croise',
      'curl_barre',
      'curl_ez',
      'curl_mach'
    ],
    'n': 'Curl marteau au pupitre',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [37, 56],
    't': [
      'Bras posé sur le pupitre, pouce vers le haut.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Preacher hammer curl',
    'ct': 'un_cote',
    'sc': 18
  },
  'marteau_incl': {
    'g': 30,
    'alt': [
      'marteau_corde',
      'marteau',
      'marteau_croise',
      'curl_barre',
      'curl_ez',
      'curl_mach'
    ],
    'n': 'Curl marteau incliné',
    'c': 'haltere',
    'p': ['biceps', 'avant_bras'],
    's': [],
    'o': [38, 4],
    't': [
      'Dossier incliné, bras pendants, paumes face à face.',
      'Monte les charges pouces vers le haut, puis redescends en contrôlant.',
      'Garde les poignets droits et les coudes en place.'
    ],
    'v': 4,
    'en': 'Incline hammer curl',
    'ct': 'libre',
    'sc': 23
  },
  'curl_pelican': {
    'g': 25,
    'alt': [
      'curl_barre',
      'curl_ez',
      'curl_halt',
      'curl_mach',
      'curl_poulie',
      'curl_trx'
    ],
    'n': 'Curl pélican aux anneaux',
    'c': 'lest',
    'p': ['biceps'],
    's': ['avant_bras'],
    'o': [1],
    't': [
      'Mains dans les anneaux, réglés assez hauts, corps incliné vers l’avant.',
      'Laisse les bras partir en arrière, puis remonte en pliant les coudes.',
      'Très dur pour les biceps : avance par petites amplitudes.'
    ],
    'v': 4,
    'en': 'Pelican curl'
  },
  'dead_bug_elas': {
    'g': 32,
    'alt': [
      'dead_bug',
      'roue',
      'hollow_bas',
      'crunch_mach',
      'crunch_poulie',
      'ramene_ballon'
    ],
    'n': 'Dead bug avec élastique',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [31],
    't': [
      'Tiens à deux mains un élastique fixé derrière la tête, bras tendus vers le plafond.',
      'Garde les bras fixes et allonge une jambe en soufflant, puis reviens et change.',
      'Le bas du dos reste collé au sol : réduis l’amplitude sinon.'
    ],
    'v': 4,
    'en': 'Banded dead bug'
  },
  'tgu_demi': {
    'g': 130,
    'alt': ['tgu_halt', 'tgu', 'ours', 'ours_sled', 'porte_avant', 'chenille'],
    'n': 'Demi-relevé turc',
    'c': 'kb',
    'p': ['delt_ant', 'abdos', 'fessiers'],
    's': ['obliques', 'quadris', 'coiffe'],
    'o': [40],
    't': [
      'Kettlebell au-dessus de l’épaule, bras tendu, genou plié du même côté.',
      'Monte sur le coude, puis sur la main jusqu’à être assis. Redescends en sens inverse.',
      'Regarde la charge et garde le bras vertical. Apprends sans poids.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Half Turkish get-up',
    'ct': 'un_cote',
    'sc': 16
  },
  'dips_archer': {
    'g': 42,
    'alt': [
      'dips_barre_droite',
      'dips',
      'dips_ass',
      'dips_anneaux',
      'dips_anneaux_rto',
      'dips_elas'
    ],
    'n': 'Dips archer aux anneaux',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [1],
    't': [
      'Un bras travaille près du corps pendant que l’autre s’écarte presque tendu.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Archer ring dip',
    'ct': 'un_cote',
    'sc': 15
  },
  'dips_anneaux_kip': {
    'g': 42,
    'alt': [
      'dips',
      'dips_barre_droite',
      'dips_anneaux',
      'dips_ass',
      'dips_elas',
      'dips_anneaux_rto'
    ],
    'n': 'Dips aux anneaux avec élan',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [1],
    't': [
      'Réservé à qui réussit déjà des dips stricts aux anneaux. L’élan vient des genoux et des hanches.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'Kipping ring dip'
  },
  'dips_anneaux_rto': {
    'g': 42,
    'alt': [
      'dips_barre_droite',
      'dips',
      'dips_anneaux',
      'dips_ass',
      'dips_bulgares',
      'dips_elas'
    ],
    'n': 'Dips aux anneaux poignets ouverts',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [1],
    't': [
      'En haut, ouvre les mains, paumes devant toi, bras verrouillés.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'RTO ring dip',
    'sc': 15
  },
  'dips_bulgares': {
    'g': 42,
    'alt': [
      'dips_barre_droite',
      'dips',
      'dips_anneaux',
      'dips_ass',
      'dips_anneaux_rto',
      'dips_elas'
    ],
    'n': 'Dips bulgares aux anneaux',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [1],
    't': [
      'Ouvre les coudes en descendant, puis referme les anneaux en remontant. Avance très progressivement.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'Bulgarian ring dip',
    'sc': 15
  },
  'dips_coreens': {
    'g': 42,
    'alt': [
      'dips_anneaux',
      'dips_pec',
      'dips',
      'dips_anneaux_rto',
      'dips_barre_droite',
      'hspu_def'
    ],
    'n': 'Dips coréens',
    'c': 'lest',
    'p': ['pec', 'delt_ant'],
    's': ['triceps', 'dos'],
    'o': [9],
    't': [
      'Assis sur la barre, mains de chaque côté, barre derrière toi.',
      'Descends en laissant les hanches passer sous la barre, puis repousse.',
      'Épaules souples obligatoires, amplitude très progressive.'
    ],
    'v': 4,
    'en': 'Korean dip',
    'sc': 15
  },
  'dips_L': {
    'g': 42,
    'alt': [
      'dips_anneaux',
      'dips_barre_droite',
      'dips',
      'dips_ass',
      'dips_anneaux_kip',
      'dips_elas'
    ],
    'n': 'Dips en équerre',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant', 'abdos', 'flechisseurs_hanche'],
    'o': [14],
    't': [
      'Jambes tendues à l’horizontale pendant toute la série, ou genoux pliés pour débuter.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'L-sit dip',
    'sc': 15
  },
  'dips_impossibles': {
    'g': 42,
    'alt': [
      'dips_russes',
      'dips_barre_droite',
      'dips_anneaux',
      'dips',
      'dips_mach',
      'dips_anneaux_rto'
    ],
    'n': 'Dips impossibles',
    'c': 'lest',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [14],
    't': [
      'Descends sur les avant-bras puis remonte sans avancer le buste. Maîtrise d’abord les dips russes.',
      'Repousse des triceps jusqu’à tendre les bras, en gardant le buste droit.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'Impossible dip',
    'sc': 15
  },
  'dips_russes': {
    'g': 42,
    'alt': [
      'dips_impossibles',
      'dips_barre_droite',
      'dips_anneaux',
      'dips',
      'dips_mach',
      'dips_anneaux_rto'
    ],
    'n': 'Dips russes',
    'c': 'lest',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [14],
    't': [
      'En bas, pose les avant-bras sur les barres, puis ramène les coudes au-dessus des mains.',
      'Descends jusqu’à avoir les épaules à hauteur des coudes, puis repousse bras tendus.',
      'Garde les épaules basses et arrête-toi plus haut si l’avant de l’épaule tire.'
    ],
    'v': 4,
    'en': 'Russian dip',
    'sc': 15
  },
  'dragon_flag_g': {
    'g': 44,
    'alt': [
      'dragon_flag_neg',
      'dragon_flag',
      'pullover_barre_fixe',
      'shoot_through',
      'lsit',
      'appui_bascule'
    ],
    'n': 'Dragon flag groupé',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'dos', 'lombaires'],
    'o': [27, 2],
    't': [
      'Couché sur un banc, mains accrochées derrière la tête, genoux pliés.',
      'Descends le corps d’un bloc, genoux toujours pliés, puis remonte.',
      'Appuie-toi sur le haut du dos, jamais sur la nuque.'
    ],
    'v': 4,
    'en': 'Tuck dragon flag'
  },
  'dragon_flag_neg': {
    'g': 44,
    'alt': [
      'dragon_flag_g',
      'dragon_flag',
      'pullover_barre_fixe',
      'shoot_through',
      'lsit',
      'appui_bascule'
    ],
    'n': 'Dragon flag négatif',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'dos', 'lombaires'],
    'o': [27, 2],
    't': [
      'Remonte genoux groupés, tends les jambes en haut, puis descends en 3 à 5 secondes.',
      'Descends le corps d’un bloc, sans plier les hanches.',
      'Appuie-toi sur le haut du dos, jamais sur la nuque.'
    ],
    'v': 4,
    'en': 'Negative dragon flag'
  },
  'dragon_press': {
    'g': 44,
    'alt': [
      'dragon_flag',
      'dragon_flag_g',
      'appui_bascule',
      'appui_roulade',
      'pullover_barre_fixe',
      'shoot_through'
    ],
    'n': 'Dragon press',
    'c': 'lest',
    'p': ['abdos'],
    's': ['delt_ant', 'triceps', 'flechisseurs_hanche'],
    'o': [27, 2],
    't': [
      'Couché sur un banc, mains accrochées derrière la tête. Très avancé, tapis obligatoire.',
      'Monte les jambes, puis pousse avec les bras jusqu’à l’équilibre, corps droit.',
      'Appuie-toi sur le haut du dos, jamais sur la nuque.'
    ],
    'v': 4,
    'en': 'Dragon press'
  },
  'drapeau_groupe': {
    'g': 45,
    'alt': ['drapeau', 'drapeau_ecart'],
    'n': 'Drapeau groupé',
    'c': 'lest',
    'p': ['obliques', 'dos', 'delt_lat'],
    's': ['delt_ant', 'abdos', 'triceps'],
    'o': [54],
    't': [
      'Genoux ramenés vers la poitrine.',
      'Pousse avec le bras du bas, tire avec celui du haut, corps gainé.',
      'Verrouille le bras du bas et vérifie la solidité du support.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Tuck human flag',
    'ct': 'un_cote'
  },
  'drapeau_ecart': {
    'g': 45,
    'alt': ['drapeau', 'drapeau_groupe'],
    'n': 'Drapeau jambes écartées',
    'c': 'lest',
    'p': ['obliques', 'dos', 'delt_lat'],
    's': ['delt_ant', 'abdos', 'triceps'],
    'o': [54],
    't': [
      'Jambes tendues et écartées dans le plan du corps.',
      'Pousse avec le bras du bas, tire avec celui du haut, corps gainé.',
      'Verrouille le bras du bas et vérifie la solidité du support.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Straddle human flag',
    'ct': 'un_cote'
  },
  'ohp_bradford': {
    'g': 38,
    'alt': ['ohp_ar', 'ohp_h', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp'],
    'n': 'Développé Bradford',
    'c': 'barre',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [6],
    't': [
      'Barre légère à hauteur d’épaules, mains un peu plus larges qu’elles.',
      'Passe-la juste au-dessus de la tête, devant puis derrière, sans tendre les bras.',
      'Seulement si tes épaules sont souples et sans douleur.'
    ],
    'v': 4,
    'en': 'Bradford press',
    'sc': 7
  },
  'ohp_sotts': {
    'g': 38,
    'alt': ['ohp_ar', 'ohp', 'ohp_h', 'ohp_md', 'ohp_mp', 'ohp_sm'],
    'n': 'Développé Sotts',
    'c': 'barre',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'quadris', 'abdos'],
    'o': [6],
    't': [
      'Reste en bas du squat et pousse la barre, talons au sol. Commence avec un bâton.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Sots press',
    'sc': 7
  },
  'svend': {
    'g': 34,
    'alt': ['elas_press', 'poulie_press', 'couche', 'couche_h', 'couche_md'],
    'n': 'Développé Svend avec disque',
    'c': 'total',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [28],
    't': [
      'Écrase le disque entre tes paumes pendant tout l’aller et retour.',
      'Pousse devant toi jusqu’à tendre les bras, puis reviens lentement à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'v': 4,
    'en': 'Svend press',
    'sc': 20
  },
  'floor_kb_pont': {
    'g': 41,
    'alt': [
      'floor_halt',
      'floor_kb',
      'floor_barre',
      'pompe_diamant',
      'pompe_serree',
      'incline_serre'
    ],
    'n': 'Développé au sol en pont fessier',
    'c': 'haltere',
    'p': ['pec', 'triceps', 'fessiers'],
    's': ['delt_ant'],
    'o': [38],
    't': [
      'Monte le bassin avant la première répétition et garde-le haut toute la série.',
      'Descends jusqu’à poser l’arrière des bras au sol, marque l’arrêt, puis repousse.',
      'Pose les coudes en douceur, sans les laisser tomber.'
    ],
    'v': 4,
    'en': 'Glute bridge floor press',
    'sc': 23
  },
  'push_press_kb2': {
    'g': 79,
    'alt': [
      'push_press',
      'push_press_halt',
      'push_jerk',
      'push_jerk_halt',
      'landmine_push',
      'push_press_kb'
    ],
    'n': 'Développé avec impulsion deux kettlebells',
    'c': 'kb',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [41],
    't': [
      'Deux kettlebells calées sur les avant-bras.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'v': 4,
    'en': 'Double kettlebell push press',
    'sc': 24
  },
  'couche_spoto': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché Spoto',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2],
    't': [
      'Installe-toi comme au développé couché, sécurités réglées.',
      'Descends, arrête la barre à deux ou trois centimètres de la poitrine, puis repousse.',
      'Reste gainé pendant l’arrêt.'
    ],
    'v': 4,
    'en': 'Spoto press',
    'sc': 7
  },
  'couche_chaines': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché avec chaînes',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2, 19],
    't': [
      'Règle les chaînes pour qu’elles soient presque au sol en bas et se soulèvent en montant.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Bench press with chains',
    'sc': 9
  },
  'couche_ez': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_mp',
      'couche_md',
      'couche_sm',
      'couche_halt_neutre'
    ],
    'n': 'Développé couché barre EZ',
    'c': 'total',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [8, 2],
    't': [
      'Mains sur les parties extérieures de la barre EZ, omoplates serrées. Fais-toi assister si la charge est lourde.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'EZ-bar bench press'
  },
  'couche_elas_barre': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché barre avec élastiques',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2, 31],
    't': [
      'Fixe les élastiques de façon égale des deux côtés et freine la descente qu’ils accélèrent.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Banded bench press',
    'sc': 8
  },
  'couche_suisse': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_md',
      'couche_mp',
      'couche_large',
      'couche_sm'
    ],
    'n': 'Développé couché barre suisse',
    'c': 'total',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [12, 2],
    't': [
      'Choisis les poignées neutres les plus confortables pour tes épaules, coudes près du corps.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Swiss bar bench press',
    'sc': 7
  },
  'couche_halt_alt': {
    'g': 35,
    'alt': [
      'couche',
      'couche_md',
      'couche_mp',
      'couche_large',
      'couche_sm',
      'couche_h'
    ],
    'n': 'Développé couché haltères alterné',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [38, 2],
    't': [
      'Garde un bras tendu pendant que l’autre descend et remonte.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Alternating dumbbell bench press',
    'h': 1
  },
  'couche_squeeze': {
    'g': 35,
    'alt': [
      'couche',
      'couche_md',
      'couche_mp',
      'couche_sm',
      'couche_h',
      'couche_large'
    ],
    'n': 'Développé couché haltères serrés',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [38, 2],
    't': [
      'Presse les deux haltères l’un contre l’autre pendant toute la série.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Dumbbell squeeze press',
    'sc': 23
  },
  'couche_kb': {
    'g': 35,
    'alt': [
      'couche',
      'couche_h',
      'couche_md',
      'couche_mp',
      'couche_large',
      'couche_sm'
    ],
    'n': 'Développé couché kettlebells',
    'c': 'kb',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [41, 2],
    't': [
      'Laisse chaque kettlebell reposer sur l’avant-bras, poignets bien droits.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Kettlebell bench press',
    'ct': 'libre',
    'sc': 24
  },
  'couche_larsen': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché pieds décollés',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2],
    't': [
      'Jambes tendues et pieds décollés du sol : prends moins lourd, la stabilité vient du buste.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde les fesses sur le banc et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Larsen press',
    'sc': 7
  },
  'serre_inverse': {
    'g': 40,
    'alt': [
      'serre_barre',
      'jm_press',
      'serre_halt',
      'serre_smith',
      'pompe_diamant',
      'floor_halt'
    ],
    'n': 'Développé couché prise inversée',
    'c': 'barre',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [6, 2],
    't': [
      'Paumes tournées vers toi, pouces autour de la barre, pareur conseillé.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'N’approche pas trop les mains : une prise très étroite force sur les poignets.'
    ],
    'v': 4,
    'en': 'Reverse-grip bench press',
    'sc': 7
  },
  'pin_press': {
    'g': 39,
    'alt': [
      'board_press',
      'pompe_diamant',
      'floor_halt',
      'pompe_serree',
      'floor_barre',
      'couche_h'
    ],
    'n': 'Développé couché sur butées',
    'c': 'barre',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [6, 57, 2],
    't': [
      'Règle les butées à la hauteur où tu bloques d’habitude et pose vraiment la barre dessus.',
      'Repars de l’arrêt complet, sans élan, en restant gainé.',
      'Augmente la charge peu à peu : l’amplitude courte pousse à charger trop.'
    ],
    'v': 4,
    'en': 'Pin press',
    'sc': 7
  },
  'board_press': {
    'g': 39,
    'alt': [
      'pin_press',
      'pompe_diamant',
      'floor_halt',
      'pompe_serree',
      'floor_barre',
      'couche_h'
    ],
    'n': 'Développé couché sur planche',
    'c': 'barre',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [6, 2],
    't': [
      'Fais tenir la planche sur ta poitrine par un partenaire et touche-la sans rebond.',
      'Repars de l’arrêt complet, sans élan, en restant gainé.',
      'Augmente la charge peu à peu : l’amplitude courte pousse à charger trop.'
    ],
    'v': 4,
    'en': 'Board press',
    'sc': 7
  },
  'couche_guillotine': {
    'g': 35,
    'alt': ['couche_h', 'couche_md', 'couche_mp', 'couche_sm', 'couche'],
    'n': 'Développé couché à la gorge',
    'c': 'barre',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [6, 2],
    't': [
      'Couché sur le banc, prise large, sécurités et pareur obligatoires.',
      'Descends lentement vers le haut de la poitrine, coudes ouverts, puis repousse.',
      'Charge très légère. À éviter si tes épaules sont sensibles.'
    ],
    'v': 4,
    'en': 'Guillotine press',
    'sc': 7
  },
  'ohp_cubain': {
    'g': 38,
    'alt': ['ohp', 'ohp_ba', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp_ar'],
    'n': 'Développé cubain',
    'c': 'haltere',
    'p': ['delt_lat', 'coiffe'],
    's': ['trap', 'delt_ant'],
    'o': [38],
    't': [
      'Monte les coudes, tourne les avant-bras vers le haut, puis pousse. Charge très légère.',
      'Redescends en faisant le chemin inverse, jusqu’aux cuisses.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Cuban press',
    'sc': 23
  },
  'jammer': {
    'g': 34,
    'alt': [
      'landmine_poitrine',
      'poulie_press',
      'pompe_decl',
      'elas_press',
      'incline',
      'incline_h'
    ],
    'n': 'Développé debout sur leviers',
    'c': 'disques',
    'p': ['pec', 'delt_ant'],
    's': ['triceps', 'quadris', 'abdos'],
    'o': [45],
    't': [
      'Un pied en avant, pousse les leviers bras tendus en gardant le corps gainé.',
      'Pousse devant toi jusqu’à tendre les bras, puis reviens lentement à la poitrine.',
      'Ne hausse pas les épaules et ne cambre pas le bas du dos.'
    ],
    'v': 4,
    'en': 'Jammer press',
    'sc': 12
  },
  'ohp_circus': {
    'g': 38,
    'alt': ['ohp', 'ohp_nuque', 'ohp_log', 'ohp_kb2', 'ohp_md', 'ohp_mp'],
    'n': 'Développé haltère géant',
    'c': 'haltere',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [37],
    't': [
      'Amène l’haltère à l’épaule à deux mains, puis pousse d’un seul bras.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Circus dumbbell press',
    'ct': 'un_cote',
    'sc': 18
  },
  'couche_swiss': {
    'g': 35,
    'alt': [
      'couche',
      'couche_md',
      'couche_mp',
      'couche_large',
      'couche_sm',
      'couche_h'
    ],
    'n': 'Développé haltères sur ballon',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant', 'triceps', 'abdos'],
    'o': [38, 69],
    't': [
      'Cale le haut du dos sur le ballon, bassin haut. Prends plus léger que sur un banc.',
      'Descends en 2 secondes jusqu’au milieu de la poitrine, puis repousse sans rebondir.',
      'Garde le bassin haut et les poignets droits, au-dessus des coudes.'
    ],
    'v': 4,
    'en': 'Stability ball dumbbell press',
    'sc': 23
  },
  'bent_press': {
    'g': 105,
    'alt': ['moulin_halt', 'moulin', 'russe', 'bucheron_haut', 'rot_mach'],
    'n': 'Développé incliné du buste',
    'c': 'kb',
    'p': ['obliques'],
    's': ['ischios', 'delt_ant', 'fessiers'],
    'o': [40],
    't': [
      'Kettlebell à l’épaule, pieds tournés du côté libre. Très technique.',
      'Penche le buste du côté libre pendant que le bras se tend, puis redresse-toi, charge au-dessus de la tête.',
      'Bras chargé vertical, yeux sur la charge, dos long.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Bent press',
    'ct': 'un_cote',
    'sc': 16
  },
  'incline_halt_uni': {
    'g': 37,
    'alt': [
      'incline',
      'incline_md',
      'incline_mp',
      'incline_sm',
      'incline_po',
      'incline_h'
    ],
    'n': 'Développé incliné haltère à un bras',
    'c': 'haltere',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [37, 4],
    't': [
      'Serre les abdos pour garder les deux épaules sur le dossier.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-arm incline dumbbell press',
    'h': 1
  },
  'incline_inverse': {
    'g': 37,
    'alt': [
      'incline_h',
      'incline_md',
      'incline_mp',
      'incline_sm',
      'incline_po',
      'incline'
    ],
    'n': 'Développé incliné prise inversée',
    'c': 'barre',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [6, 4],
    't': [
      'Paumes vers toi, pouces bien enroulés autour de la barre. Fais-toi aider pour la sortir du rack.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ],
    'v': 4,
    'en': 'Reverse-grip incline bench press',
    'sc': 7
  },
  'incline_serre': {
    'g': 37,
    'alt': [
      'incline_h',
      'incline_md',
      'incline_mp',
      'incline_sm',
      'pompe_diamant',
      'incline_po'
    ],
    'n': 'Développé incliné prise serrée',
    'c': 'barre',
    'p': ['triceps', 'pec'],
    's': [],
    'o': [6, 4],
    't': [
      'Mains à largeur d’épaules, coudes proches du corps.',
      'Descends vers le haut de la poitrine, puis pousse vers le plafond.',
      'Garde le dos en contact avec le dossier au lieu de cambrer pour transformer le geste en développé plat.'
    ],
    'v': 4,
    'en': 'Close-grip incline bench press',
    'sc': 7
  },
  'ohp_bottoms': {
    'g': 38,
    'alt': ['ohp', 'ohp_ar', 'ohp_sol', 'ohp_h', 'ohp_md', 'ohp_mp'],
    'n': 'Développé kettlebell à l’envers',
    'c': 'kb',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'coiffe', 'avant_bras'],
    'o': [40],
    't': [
      'Tiens la kettlebell à l’envers, boule vers le haut, et serre fort la poignée. Charge très légère.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Bottoms-up kettlebell press',
    'ct': 'un_cote',
    'sc': 16
  },
  'landmine_push': {
    'g': 79,
    'alt': [
      'push_press',
      'push_press_halt',
      'push_press_kb',
      'push_jerk',
      'jerk_kb',
      'push_jerk_halt'
    ],
    'n': 'Développé landmine avec impulsion',
    'c': 'total',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [42],
    't': [
      'Bout de la barre à l’épaule, aide-toi d’une petite flexion des jambes.',
      'Plie un peu les genoux, puis pousse fort dans le sol et tends le bras vers l’avant et le haut.',
      'Garde le ventre serré et le buste de face.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Landmine push press',
    'ct': 'un_cote',
    'sc': 7
  },
  'ohp_nuque': {
    'g': 38,
    'alt': ['ohp_ar', 'ohp_h', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp'],
    'n': 'Développé nuque',
    'c': 'barre',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [6, 2],
    't': [
      'Assis, dos calé, barre derrière la tête, prise large.',
      'Pousse au-dessus de la tête, puis redescends à hauteur des oreilles.',
      'Charge légère, seulement si tu lèves les bras sans gêne.'
    ],
    'v': 4,
    'en': 'Behind-the-neck press',
    'sc': 7
  },
  'push_press_nuque': {
    'g': 79,
    'alt': [
      'push_jerk_halt',
      'push_press_halt',
      'push_jerk',
      'split_jerk',
      'jerk_kb',
      'jerk_kb2'
    ],
    'n': 'Développé nuque avec impulsion',
    'c': 'barre',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [6],
    't': [
      'Barre sur les trapèzes. Épaules souples nécessaires, amortis bien le retour.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la barre au-dessus de la tête, pas devant.'
    ],
    'v': 4,
    'en': 'Behind-the-neck push press',
    'sc': 7
  },
  'serre_ez': {
    'g': 40,
    'alt': [
      'serre_barre',
      'serre_halt',
      'serre_smith',
      'jm_press',
      'pompe_diamant',
      'floor_halt'
    ],
    'n': 'Développé serré barre EZ',
    'c': 'total',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [8, 2],
    't': [
      'Prends les coudes intérieurs de la barre EZ, poignets dans l’alignement des avant-bras.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'N’approche pas trop les mains : une prise très étroite force sur les poignets.'
    ],
    'v': 4,
    'en': 'Close-grip EZ-bar press',
    'sc': 7
  },
  'ohp_viking': {
    'g': 38,
    'alt': ['ohp', 'ohp_ar', 'ohp_ba', 'ohp_h', 'ohp_sm', 'ohp_kb2'],
    'n': 'Développé viking',
    'c': 'disques',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [45],
    't': [
      'Place-toi sous les poignées et pousse en suivant la trajectoire de la machine.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Viking press',
    'sc': 12
  },
  'ohp_axle': {
    'g': 38,
    'alt': ['ohp', 'ohp_ar', 'ohp_sol', 'ohp_log', 'ohp_h', 'ohp_md'],
    'n': 'Développé à la barre épaisse',
    'c': 'total',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap', 'avant_bras'],
    'o': [7],
    't': [
      'Barre épaisse : serre fort et place-la bien au creux des mains.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Axle press',
    'sc': 7
  },
  'ohp_log': {
    'g': 38,
    'alt': ['ohp', 'ohp_ar', 'ohp_sol', 'ohp_h', 'ohp_md', 'ohp_mp'],
    'n': 'Développé à la bûche',
    'c': 'total',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [43],
    't': [
      'Bûche calée sur le haut de la poitrine, coudes hauts, tête légèrement en arrière.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Log press',
    'sc': 7
  },
  'ohp_kb_assis': {
    'g': 38,
    'alt': ['ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_md', 'ohp_mp', 'ohp_sm'],
    'n': 'Développé épaules kettlebell assis',
    'c': 'kb',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [40, 2],
    't': [
      'Assis sans dossier de préférence, buste droit, pousse d’un bras.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Seated kettlebell press',
    'ct': 'un_cote',
    'sc': 16
  },
  'ohp_genou': {
    'g': 38,
    'alt': ['ohp_kb2', 'ohp_ba', 'ohp_md', 'ohp_mp', 'ohp_sm', 'ohp_elas'],
    'n': 'Développé épaules à genoux',
    'c': 'haltere',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap', 'obliques'],
    'o': [37],
    't': [
      'Genou au sol du côté qui pousse, fessier serré.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Half-kneeling shoulder press',
    'ct': 'un_cote',
    'sc': 18
  },
  'ohp_poulie': {
    'g': 38,
    'alt': ['ohp_ba', 'ohp_h', 'ohp_hd', 'ohp_md', 'ohp_mp', 'ohp_sm'],
    'n': 'Développé épaules à la poulie',
    'c': 'machine',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [55],
    't': [
      'Poulies basses, poignées à hauteur d’épaules, un pas en avant.',
      'Pousse au-dessus de la tête jusqu’à tendre les bras, puis redescends à hauteur d’épaules.',
      'Serre le ventre et les fessiers pour ne pas te cambrer.'
    ],
    'v': 4,
    'en': 'Cable shoulder press',
    'sc': 2
  },
  'mob_jefferson': {
    'g': 98,
    'alt': ['mob_chien', 'mob_chat'],
    'n': 'Enroulement vertébral lesté',
    'c': 'haltere',
    'p': ['ischios', 'lombaires'],
    's': [],
    'o': [38, 17],
    't': [
      'Debout sur une marche, charge très légère.',
      'Enroule le dos vertèbre par vertèbre en 4 à 5 secondes, puis déroule aussi lentement.',
      'Progresse très lentement. À éviter en cas de mal de dos.'
    ],
    'v': 4,
    'en': 'Jefferson curl',
    'sc': 23
  },
  'marches_force': {
    'g': 17,
    'alt': [
      'dball',
      'pierre',
      'sac_epaule',
      'fut',
      'sac_par_dessus',
      'sled_avant'
    ],
    'n': 'Escalier de force',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [22],
    't': [
      'Charge entre les jambes, tenue bras tendus, dos plat.',
      'Étends les hanches pour poser la charge sur la marche, puis passe à la suivante.',
      'Ne tire pas avec les bras : ce sont les hanches qui montent la charge.'
    ],
    'v': 4,
    'en': 'Power stairs',
    'sc': 6
  },
  'essuie_sol': {
    'g': 53,
    'alt': [
      'rot_landmine',
      'russe',
      'russe_decl',
      'bucheron_haut',
      'rot_mach',
      'russe_med'
    ],
    'n': 'Essuie-glaces au sol',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos'],
    'o': [27],
    't': [
      'Bras en croix, jambes à la verticale.',
      'Descends les jambes sur un côté sans décoller les épaules, puis remonte.',
      'Plie les genoux pour rendre plus facile.'
    ],
    'v': 4,
    'en': 'Floor windshield wiper'
  },
  'essuie': {
    'g': 129,
    'alt': [
      'genoux_obl',
      'jambes_susp',
      'jambes_chaise',
      'ttr',
      'bicyclette',
      'roue_debout'
    ],
    'n': 'Essuie-glaces suspendu',
    'c': 'lest',
    'p': ['obliques', 'abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [9],
    't': [
      'Suspendu, bras tendus, jambes à la verticale, pieds vers la barre.',
      'Fais passer les jambes d’un côté à l’autre, lentement.',
      'Plie les genoux pour rendre plus facile.'
    ],
    'v': 4,
    'en': 'Hanging windshield wiper'
  },
  'tate': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_incl',
      'front_halt',
      'front_couche_poulie',
      'front_couche_elas',
      'nuque_corde'
    ],
    'n': 'Extension Tate',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [38, 2],
    't': [
      'Haltères au-dessus de la poitrine, paumes vers les pieds.',
      'Plie les coudes vers l’extérieur pour descendre les haltères vers le sternum, puis tends les bras.',
      'Charge légère. Allège si les coudes te font mal.'
    ],
    'v': 4,
    'en': 'Tate press',
    'sc': 23
  },
  'legext_elas': {
    'g': 90,
    'alt': ['legext', 'nordic_inv'],
    'n': 'Extension de jambe élastique',
    'c': 'elastique',
    'p': ['quadris'],
    's': [],
    'o': [31],
    't': [
      'Assis, élastique autour des deux chevilles et fixé derrière toi.',
      'Tends les jambes, tiens une seconde, redescends en 2 à 3 secondes.',
      'Garde les fesses sur le siège et ne lance pas la charge.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band leg extension'
  },
  'poignet_ext_halt': {
    'g': 66,
    'alt': [
      'poignet_barre',
      'poignet_ext',
      'poignet_poulie',
      'rouleau',
      'poignet_halt',
      'poignet_prono'
    ],
    'n': 'Extension des poignets haltères',
    'c': 'haltere',
    'p': ['avant_bras'],
    's': [],
    'o': [38, 2],
    't': [
      'Paumes vers le bas, un ou deux bras à la fois.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 4,
    'en': 'Dumbbell reverse wrist curl',
    'sc': 23
  },
  'cou_harnais': {
    'g': 21,
    'alt': ['cou_ext', 'cou_flex', 'cou_iso'],
    'n': 'Extension du cou au harnais',
    'c': 'total',
    'p': ['cou'],
    's': ['trap'],
    'o': [39],
    't': [
      'Harnais ajusté, assis buste penché, mains sur les cuisses.',
      'Relève la tête pour soulever la charge, puis redescends lentement.',
      'Charge minimale. Arrête en cas de vertige, de fourmillements ou de douleur.'
    ],
    'v': 4,
    'en': 'Neck harness extension',
    'sc': 25
  },
  'cou_ext': {
    'g': 21,
    'alt': ['cou_harnais', 'cou_flex', 'cou_iso'],
    'n': 'Extension du cou avec disque',
    'c': 'total',
    'p': ['cou'],
    's': ['trap'],
    'o': [28, 2],
    't': [
      'Couché sur le ventre, tête hors du banc, disque tenu derrière la tête.',
      'Relève la tête jusqu’à l’aligner avec le dos, puis redescends lentement.',
      'Charge minimale. Arrête en cas de vertige, de fourmillements ou de douleur.'
    ],
    'v': 4,
    'en': 'Plate neck extension',
    'sc': 20
  },
  'hyper_ballon': {
    'g': 54,
    'alt': ['hyper45', 'superman', 'hyper90', 'lomb_mach', 'ghd_back'],
    'n': 'Extension lombaire sur ballon',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [69],
    't': [
      'Ventre et bassin sur le ballon, pieds calés contre un mur.',
      'Descends en pliant aux hanches, remonte jusqu’à aligner buste et jambes.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'v': 4,
    'en': 'Stability ball back extension'
  },
  'nuque_kb': {
    'g': 55,
    'alt': [
      'nuque_corde',
      'nuque_halt',
      'nuque_elas',
      'nuque_ez',
      'nuque_poulie_uni',
      'nuque_uni'
    ],
    'n': 'Extension nuque kettlebell',
    'c': 'kb',
    'p': ['triceps'],
    's': [],
    'o': [40],
    't': [
      'Tiens la kettlebell par les côtés de la poignée, boule vers le bas derrière la tête.',
      'Descends derrière la tête en pliant les coudes, puis tends les bras vers le haut.',
      'Rentre les côtes pour ne pas te cambrer et garde les coudes orientés devant.'
    ],
    'v': 4,
    'en': 'Kettlebell overhead triceps extension',
    'sc': 16
  },
  'tri_anneaux': {
    'g': 57,
    'alt': [
      'tri_corps',
      'tri_trx',
      'tri_sphinx',
      'tiger_bend',
      'front_ez',
      'front_halt'
    ],
    'n': 'Extension triceps aux anneaux',
    'c': 'lest',
    'p': ['triceps'],
    's': ['abdos'],
    'o': [1],
    't': [
      'Anneaux bas, stabilise les mains avant de plier les coudes.',
      'Plie seulement les coudes, puis tends les bras jusqu’au bout.',
      'Garde le corps droit et avance les pieds si c’est trop dur.'
    ],
    'v': 4,
    'en': 'Ring triceps extension'
  },
  'front_couche_poulie': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_halt',
      'front_incl',
      'tate',
      'front_couche_elas',
      'tri_trx'
    ],
    'n': 'Extension triceps couché à la poulie',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55, 2],
    't': [
      'Tête vers la poulie basse, câble tendu tout du long.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'v': 4,
    'en': 'Lying cable triceps extension',
    'sc': 2
  },
  'front_couche_elas': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_halt',
      'front_incl',
      'nuque_corde',
      'nuque_halt',
      'tri_barre'
    ],
    'n': 'Extension triceps couché élastique',
    'c': 'elastique',
    'p': ['triceps'],
    's': [],
    'o': [31, 2],
    't': [
      'Élastique fixé derrière la tête, en bas, coudes vers le plafond.',
      'Plie les coudes pour descendre vers le front ou juste derrière, puis tends les bras.',
      'Coudes pointés vers le plafond, sans s’ouvrir. Allège s’ils te font mal.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band skull crusher'
  },
  'tri_supi': {
    'g': 56,
    'alt': [
      'tri_elas',
      'tri_mach',
      'tri_barre',
      'tri_corde',
      'dips_mach',
      'nuque_halt'
    ],
    'n': 'Extension triceps prise supination',
    'c': 'machine',
    'p': ['triceps'],
    's': [],
    'o': [55],
    't': [
      'Paumes vers le haut, charge plus légère.',
      'Tends les bras vers le bas, serre une seconde, remonte jusqu’à l’angle droit ou un peu plus haut.',
      'Seuls les avant-bras bougent : garde les coudes contre les côtes.'
    ],
    'v': 4,
    'en': 'Reverse-grip triceps pushdown',
    'sc': 2
  },
  'rolling_tri': {
    'g': 9,
    'alt': [
      'front_ez',
      'front_incl',
      'front_halt',
      'front_couche_poulie',
      'front_couche_elas',
      'nuque_corde'
    ],
    'n': 'Extension triceps roulée',
    'c': 'haltere',
    'p': ['triceps'],
    's': [],
    'o': [38, 2],
    't': [
      'Couché, haltères au-dessus de la poitrine, paumes face à face.',
      'Descends en laissant partir les coudes vers l’arrière, ramène-les, puis tends les bras.',
      'Geste fluide et charge modérée, sans douleur aux coudes.'
    ],
    'v': 4,
    'en': 'Rolling dumbbell triceps extension',
    'sc': 23
  },
  'hyper_uni': {
    'g': 54,
    'alt': [
      'superman',
      'hyper45',
      'hyper_ballon',
      'ghd_back',
      'hyper90',
      'lomb_mach'
    ],
    'n': 'Extension à 45° à une jambe',
    'c': 'lest',
    'p': ['lombaires', 'fessiers'],
    's': ['ischios'],
    'o': [5],
    't': [
      'Une seule cheville calée, l’autre jambe tendue à côté.',
      'Descends en pliant aux hanches, remonte jusqu’à aligner buste et jambes.',
      'Ne te cambre pas en haut et ne lance pas le buste.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-leg back extension',
    'ct': 'un_cote',
    'sc': 15
  },
  'fente_poulie': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_arr_corps',
      'fente_smith',
      'fente_barre'
    ],
    'n': 'Fente arrière à la poulie',
    'c': 'machine',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [55],
    't': [
      'Face à la poulie basse, poignée en main, recule la jambe.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Cable reverse lunge',
    'ct': 'un_cote',
    'sc': 2
  },
  'fente_rot': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_arr_corps',
      'fente_smith',
      'fente_barre'
    ],
    'n': 'Fente avec rotation du buste',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['obliques'],
    'o': [48],
    't': [
      'En bas, tourne le buste vers la jambe avant, bassin fixe.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Lunge with twist',
    'ct': 'un_cote',
    'sc': 19
  },
  'fente_glisse': {
    'g': 62,
    'alt': [
      'fente_lat',
      'fente_lat_halt',
      'fente_arr',
      'fente_corps',
      'fente_smith',
      'bulgares_smith'
    ],
    'n': 'Fente latérale glissée',
    'c': 'lest',
    'p': ['quadris', 'adducteurs', 'fessiers'],
    's': ['moyen_fessier'],
    'o': [29],
    't': [
      'Pied qui glisse sur le côté, tout le poids sur la jambe d’appui.',
      'Assieds-toi sur la jambe pliée, puis repousse pour revenir au centre.',
      'Garde les deux pieds à plat et le dos droit.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Slider lateral lunge',
    'ct': 'un_cote'
  },
  'fente_tenue': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fentes',
      'fente_corps',
      'fente_smith',
      'fente_arr_corps',
      'fente_barre'
    ],
    'n': 'Fente tenue immobile',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27],
    't': [
      'Installe-toi en fente, genou arrière juste au-dessus du sol.',
      'Tiens sans bouger, buste droit.',
      'Répartis le poids sur tout le pied avant.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Isometric split squat hold',
    'h': 1
  },
  'fente_zercher': {
    'g': 59,
    'alt': [
      'fente_arr',
      'fente_corps',
      'fentes',
      'fente_kb',
      'fente_trx',
      'fente_tete'
    ],
    'n': 'Fentes Zercher',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6],
    't': [
      'Barre au creux des coudes avec un manchon, buste droit.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Zercher lunge',
    'ct': 'un_cote',
    'sc': 7
  },
  'fente_arr_deficit': {
    'g': 59,
    'alt': [
      'fente_barre',
      'fente_corps',
      'fente_arr_barre',
      'fente_kb',
      'fente_trx',
      'fente_arr_corps'
    ],
    'n': 'Fentes arrière en déficit',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [38],
    't': [
      'Pied avant sur un disque ou une marche basse.',
      'Descends le genou arrière près du sol, puis pousse dans le pied avant.',
      'Garde le genou avant dans l’axe des orteils et les pieds à largeur de hanches.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Deficit reverse lunge',
    'ct': 'un_cote',
    'sc': 23
  },
  'bulgares_kb': {
    'g': 60,
    'alt': [
      'bulgares',
      'bulgares_smith',
      'bulgares_corps',
      'bulgares_poulie',
      'bulgares_barre',
      'fente_barre'
    ],
    'n': 'Fentes bulgares kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [40, 2],
    't': [
      'Kettlebell contre la poitrine ou dans la main opposée.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kettlebell Bulgarian split squat',
    'ct': 'un_cote',
    'sc': 16
  },
  'bulgares_poulie': {
    'g': 60,
    'alt': [
      'bulgares',
      'bulgares_smith',
      'bulgares_corps',
      'bulgares_kb',
      'bulgares_barre',
      'fente_barre'
    ],
    'n': 'Fentes bulgares à la poulie',
    'c': 'machine',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [55, 2],
    't': [
      'Face à la poulie basse, poignée tenue bras tendu.',
      'Descends droit sur la jambe avant, puis pousse avec tout le pied.',
      'Le pied arrière sert d’équilibre : ne pousse pas avec.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Cable Bulgarian split squat',
    'ct': 'un_cote',
    'sc': 2
  },
  'curtsy_halt': {
    'g': 61,
    'alt': [
      'curtsy',
      'fente_corps',
      'fente_arr',
      'marchees_halt',
      'fente_smith',
      'bulgares_smith'
    ],
    'n': 'Fentes croisées haltères',
    'c': 'haltere',
    'p': ['fessiers', 'quadris'],
    's': ['moyen_fessier', 'adducteurs'],
    'o': [38],
    't': [
      'Haltères le long du corps, petite charge au début.',
      'Croise une jambe derrière, descends droit, puis reviens.',
      'Garde le bassin de face et le genou avant stable.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dumbbell curtsy lunge',
    'ct': 'un_cote',
    'sc': 23
  },
  'mob_ischios_assis': {
    'g': 98,
    'alt': ['mob_chien', 'mob_ischios'],
    'n': 'Flexion avant assis',
    'c': 'lest',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Assis jambes tendues, sur un coussin si le dos s’arrondit.',
      'Penche-toi depuis les hanches et respire, 20 à 40 secondes.',
      'Dos long, genou souple, sans à-coups.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Seated forward fold'
  },
  'jerk_dip': {
    'g': 79,
    'alt': [
      'push_jerk_halt',
      'push_press_halt',
      'push_jerk',
      'split_jerk',
      'jerk_kb',
      'jerk_kb2'
    ],
    'n': 'Flexion d’appel du jeté',
    'c': 'barre',
    'p': ['quadris'],
    's': ['abdos'],
    'o': [6],
    't': [
      'Barre lourde sur l’avant des épaules, dans un rack.',
      'Plie les genoux de quelques centimètres, puis remonte.',
      'Buste vertical, talons au sol.'
    ],
    'v': 4,
    'en': 'Jerk dip squat',
    'sc': 7
  },
  'tibial_elas': {
    'g': 164,
    'alt': ['tibial_mur', 'tibial_barre', 'tibial_mach'],
    'n': 'Flexion de cheville élastique',
    'c': 'elastique',
    'p': ['tibial'],
    's': [],
    'o': [31],
    't': [
      'Élastique sur le dessus du pied, fixé devant toi.',
      'Remonte les orteils vers toi au maximum, puis redescends lentement.',
      'Séries longues, sans douleur le long du tibia.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 4,
    'en': 'Band dorsiflexion',
    'ct': 'un_cote'
  },
  'flex_poulie': {
    'g': 64,
    'alt': ['flex_elas'],
    'n': 'Flexion de hanche à la poulie',
    'c': 'machine',
    'p': ['flechisseurs_hanche'],
    's': ['abdos', 'quadris'],
    'o': [55],
    't': [
      'Sangle au pied, dos à la poulie basse, main sur un appui.',
      'Monte le genou au-dessus de la hanche, puis redescends lentement.',
      'Reste grand, sans arrondir ni balancer le dos.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Cable hip flexion',
    'ct': 'un_cote',
    'sc': 2
  },
  'flex_elas': {
    'g': 64,
    'alt': ['flex_poulie'],
    'n': 'Flexion de hanche élastique',
    'c': 'elastique',
    'p': ['flechisseurs_hanche'],
    's': ['abdos', 'quadris'],
    'o': [31],
    't': [
      'Élastique autour des deux pieds, un pied fixe au sol.',
      'Monte le genou au-dessus de la hanche, puis redescends lentement.',
      'Reste grand, sans arrondir ni balancer le dos.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 4,
    'en': 'Band hip flexion',
    'ct': 'un_cote'
  },
  'doigts': {
    'g': 123,
    'alt': [
      'gripper',
      'gripper_mach',
      'pince_disque',
      'fermier',
      'fermier_kb',
      'suspension'
    ],
    'n': 'Flexion des doigts à la barre',
    'c': 'barre',
    'p': ['avant_bras'],
    's': [],
    'o': [6],
    't': [
      'Laisse la barre descendre au bout des doigts, puis referme la main.',
      'Monte la barre en enroulant les doigts, serre une seconde, puis redescends lentement.',
      'Arrête avant que la charge t’échappe, pieds hors de sa trajectoire.'
    ],
    'v': 4,
    'en': 'Barbell finger curl',
    'sc': 7
  },
  'poignet_dos': {
    'g': 66,
    'alt': [
      'poignet_halt',
      'poignet_ext_halt',
      'poignet_poulie',
      'rouleau',
      'poignet_barre',
      'poignet_ext'
    ],
    'n': 'Flexion des poignets derrière le dos',
    'c': 'barre',
    'p': ['avant_bras'],
    's': [],
    'o': [6],
    't': [
      'Barre derrière les cuisses, laisse-la rouler vers les doigts puis referme la main.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 4,
    'en': 'Behind-the-back wrist curl',
    'sc': 7
  },
  'poignet_poulie': {
    'g': 66,
    'alt': [
      'poignet_barre',
      'poignet_ext',
      'poignet_halt',
      'poignet_ext_halt',
      'rouleau',
      'inverse_poulie'
    ],
    'n': 'Flexion des poignets à la poulie',
    'c': 'machine',
    'p': ['avant_bras'],
    's': [],
    'o': [55],
    't': [
      'Poulie basse, avant-bras posés, câble tendu.',
      'Bouge seulement la main, lentement, sur toute l’amplitude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'v': 4,
    'en': 'Cable wrist curl',
    'sc': 2
  },
  'cou_flex': {
    'g': 21,
    'alt': ['cou_harnais', 'cou_ext', 'cou_iso'],
    'n': 'Flexion du cou avec disque',
    'c': 'total',
    'p': ['cou'],
    's': ['trap'],
    'o': [28, 2],
    't': [
      'Couché sur le dos, tête hors du banc, serviette sous un petit disque posé sur le front.',
      'Rentre le menton et enroule la tête vers la poitrine, puis redescends lentement.',
      'Charge minimale. Arrête en cas de vertige, de fourmillements ou de douleur.'
    ],
    'v': 4,
    'en': 'Plate neck curl',
    'sc': 20
  },
  'mob_pancake': {
    'g': 97,
    'alt': ['mob_ecart', 'mob_papillon'],
    'n': 'Flexion jambes écartées',
    'c': 'lest',
    'p': ['adducteurs', 'ischios'],
    's': [],
    'o': [27],
    't': [
      'Assis jambes écartées, penche-toi depuis les hanches, dos long.',
      'Entre lentement dans la position et respire, 20 à 40 secondes.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Pancake stretch'
  },
  'flex_lat_sax': {
    'g': 65,
    'alt': [
      'flex_lat_banc',
      'flex_lat_poulie',
      'flex_lat_barre',
      'flex_lat',
      'crunch_oblique',
      'crunch_susp_oblique'
    ],
    'n': 'Flexion latérale au-dessus de la tête',
    'c': 'haltere',
    'p': ['obliques'],
    's': ['lombaires'],
    'o': [38],
    't': [
      'Deux haltères très légers tenus au-dessus de la tête.',
      'Penche-toi droit sur le côté, puis remonte avec les obliques.',
      'Ne pars ni en avant ni en arrière.'
    ],
    'v': 4,
    'en': 'Saxon side bend',
    'sc': 23
  },
  'flex_lat_barre': {
    'g': 65,
    'alt': [
      'flex_lat',
      'flex_lat_banc',
      'flex_lat_poulie',
      'crunch_oblique',
      'crunch_talons',
      'crunch_oblique_mach'
    ],
    'n': 'Flexion latérale barre',
    'c': 'barre',
    'p': ['obliques'],
    's': ['lombaires'],
    'o': [6],
    't': [
      'Barre légère sur les trapèzes, petite amplitude.',
      'Penche-toi droit sur le côté, puis remonte avec les obliques.',
      'Ne pars ni en avant ni en arrière.'
    ],
    'v': 4,
    'en': 'Barbell side bend',
    'sc': 7
  },
  'fl_groupe_av': {
    'g': 67,
    'alt': [
      'fl_groupe',
      'fl_ecart',
      'fl_victorian',
      'planche_inversee_fig',
      'croix'
    ],
    'n': 'Front lever groupé avancé',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Dos plat, hanches à angle droit.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Advanced tuck front lever',
    'a': 1
  },
  'fl_neg': {
    'g': 67,
    'alt': [
      'fl_groupe',
      'fl_montee',
      'fl_victorian',
      'planche_inversee_fig',
      'skin_cat_an'
    ],
    'n': 'Front lever négatif',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Monte en suspension renversée, corps droit.',
      'Descends lentement jusqu’à la suspension, bras tendus.',
      'Groupe les genoux si la descente s’emballe.'
    ],
    'v': 4,
    'en': 'Negative front lever'
  },
  'fl_uni': {
    'g': 67,
    'alt': [
      'fl_ecart',
      'fl_full',
      'fl_victorian',
      'planche_inversee_fig',
      'croix'
    ],
    'n': 'Front lever une jambe tendue',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Une jambe tendue, l’autre pliée. Change de côté.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 4,
    'en': 'One-leg front lever'
  },
  'genoux_poitrine': {
    'g': 24,
    'alt': [
      'crunch_inv',
      'crunch_inv_poulie',
      'crunch_inv_decl',
      'crunch_mach',
      'crunch_poulie',
      'roue'
    ],
    'n': 'Genoux à la poitrine au sol',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Jambes presque tendues au départ, ramène les genoux vers toi.',
      'Enroule le bassin vers la poitrine, puis repose-le lentement.',
      'N’utilise pas l’élan des jambes.'
    ],
    'v': 4,
    'en': 'Lying knee tuck'
  },
  'good_smith': {
    'g': 71,
    'alt': [
      'good_morning',
      'good_elas',
      'good_assis',
      'deadlift',
      'lomb_mach',
      'ghd_back'
    ],
    'n': 'Good morning Smith machine',
    'c': 'disques',
    'p': ['ischios', 'lombaires'],
    's': ['fessiers'],
    'o': [66],
    't': [
      'Barre sur les trapèzes, sécurités réglées à hauteur de poitrine penchée.',
      'Recule les hanches, buste qui s’incline, puis redresse-toi en serrant les fessiers.',
      'Commence barre à vide. Arrête-toi avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Smith machine good morning'
  },
  'good_assis': {
    'g': 71,
    'alt': ['good_morning', 'good_elas', 'lomb_mach', 'ghd_back'],
    'n': 'Good morning assis',
    'c': 'barre',
    'p': ['lombaires', 'adducteurs'],
    's': ['fessiers'],
    'o': [6, 2],
    't': [
      'Assis au bout d’un banc, jambes écartées, barre légère sur les trapèzes.',
      'Penche le buste entre les cuisses, puis redresse-toi.',
      'Dos plat, amplitude limitée à ce que tu contrôles.'
    ],
    'v': 4,
    'en': 'Seated good morning',
    'sc': 7
  },
  'good_halt': {
    'g': 71,
    'alt': [
      'good_morning',
      'good_elas',
      'good_assis',
      'deadlift',
      'lomb_mach',
      'ghd_back'
    ],
    'n': 'Good morning haltères',
    'c': 'haltere',
    'p': ['ischios', 'lombaires'],
    's': ['fessiers'],
    'o': [38],
    't': [
      'Haltères posés sur le haut des épaules, coudes devant, pieds à largeur de hanches.',
      'Recule les hanches, buste qui s’incline, puis redresse-toi en serrant les fessiers.',
      'Commence léger. Arrête-toi avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Dumbbell good morning'
  },
  'mob_ecart_ant': {
    'g': 97,
    'alt': ['mob_flechisseurs', 'mob_pancake'],
    'n': 'Grand écart antérieur',
    'c': 'lest',
    'p': ['ischios', 'flechisseurs_hanche'],
    's': [],
    'o': [27],
    't': [
      'Une jambe devant, une derrière, cales sous les mains, bassin de face.',
      'Entre lentement dans la position et respire, 20 à 40 secondes par côté.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 4,
    'en': 'Front split stretch',
    'ct': 'un_cote'
  },
  'mob_ecart': {
    'g': 97,
    'alt': ['mob_papillon', 'mob_pancake'],
    'n': 'Grand écart facial',
    'c': 'lest',
    'p': ['adducteurs'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Écarte les jambes par étapes, mains au sol, hanches chaudes.',
      'Entre lentement dans la position et respire, 20 à 40 secondes.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Side split stretch'
  },
  'corde_L': {
    'g': 19,
    'alt': [
      'corde_sans',
      'corde',
      'tract_supi',
      'tract_butterfly',
      'tirage_supi',
      'tract_ass'
    ],
    'n': 'Grimper de corde en équerre',
    'c': 'lest',
    'p': ['dos', 'biceps'],
    's': ['avant_bras', 'abdos'],
    'o': [24],
    't': [
      'Jambes tendues devant toi pendant toute la montée.',
      'Monte une main après l’autre, puis redescends main sous main.',
      'Ne glisse jamais sur la corde : brûlures assurées.'
    ],
    'v': 4,
    'en': 'L-sit rope climb'
  },
  'hack_barre': {
    'g': 74,
    'alt': [
      'hack',
      'hack_inverse',
      'presse_smith',
      'air_squat',
      'squat_sm',
      'pistol'
    ],
    'n': 'Hack squat barre derrière soi',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [6],
    't': [
      'Barre au sol derrière les mollets, talons sur une cale, mains à largeur d’épaules.',
      'Pousse le sol pour te lever en gardant la barre près des jambes, puis redescends.',
      'Commence très léger : la barre doit frôler les jambes sans les accrocher.'
    ],
    'v': 4,
    'en': 'Barbell hack squat',
    'sc': 7
  },
  'halo_disque': {
    'g': 75,
    'alt': [
      'halo',
      'lat_mach',
      'laterales',
      'lat_poulie',
      'lat_assis',
      'lat_elas'
    ],
    'n': 'Halo avec disque',
    'c': 'total',
    'p': ['delt_lat', 'coiffe'],
    's': ['triceps', 'abdos'],
    'o': [28],
    't': [
      'Disque léger tenu à deux mains.',
      'Tourne lentement autour de la tête, dans un sens puis dans l’autre.',
      'Garde les côtes basses et la tête immobile.'
    ],
    'v': 4,
    'en': 'Plate halo',
    'sc': 20
  },
  'shrug_ez': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_poulie'
    ],
    'n': 'Haussements barre EZ',
    'c': 'total',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [8],
    't': [
      'Barre EZ devant les cuisses, mains sur les parties extérieures.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 4,
    'en': 'EZ-bar shrug'
  },
  'shrug_dos': {
    'g': 76,
    'alt': [
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_barre',
      'shrug_poulie'
    ],
    'n': 'Haussements barre derrière le dos',
    'c': 'barre',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [6],
    't': [
      'Barre derrière les cuisses, prise dans le rack. Amplitude plus courte.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 4,
    'en': 'Behind-the-back shrug',
    'sc': 7
  },
  'shrug_haut': {
    'g': 76,
    'alt': [
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_barre',
      'shrug_incl'
    ],
    'n': 'Haussements bras au-dessus de la tête',
    'c': 'barre',
    'p': ['trap'],
    's': ['delt_lat', 'dentele'],
    'o': [6],
    't': [
      'Bras verrouillés au-dessus de la tête, pousse la barre vers le plafond. Barre légère.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 4,
    'en': 'Overhead shrug',
    'sc': 7
  },
  'shrug_incl': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_halt',
      'shrug_dos'
    ],
    'n': 'Haussements buste incliné',
    'c': 'haltere',
    'p': ['trap'],
    's': ['dos'],
    'o': [38, 4],
    't': [
      'Poitrine sur un banc incliné, bras pendants avec les haltères.',
      'Monte les épaules vers l’arrière et le haut, tiens une seconde, relâche.',
      'Garde les bras tendus.'
    ],
    'v': 4,
    'en': 'Chest-supported shrug',
    'sc': 23
  },
  'shrug_poulie': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_halt',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_dos'
    ],
    'n': 'Haussements à la poulie',
    'c': 'machine',
    'p': ['trap'],
    's': ['avant_bras'],
    'o': [55],
    't': [
      'Poulie basse, barre droite, à un pas de la machine.',
      'Monte les épaules droit vers les oreilles, tiens une seconde, redescends complètement.',
      'Ne fais pas rouler les épaules et garde les bras tendus.'
    ],
    'v': 4,
    'en': 'Cable shrug',
    'sc': 2
  },
  'hefesto': {
    'g': 106,
    'alt': ['mu_anneaux_kip', 'mu_anneaux', 'mu_barre', 'mu_barre_kip'],
    'n': 'Hefesto',
    'c': 'lest',
    'p': ['biceps', 'dos'],
    's': ['delt_ant', 'triceps'],
    'o': [9],
    't': [
      'En appui, barre derrière le dos, paumes vers l’arrière.',
      'Descends en pliant les coudes, puis remonte avec les biceps.',
      'Prépare longuement coudes et épaules, pieds au sol au début.'
    ],
    'v': 4,
    'en': 'Hefesto',
    'sc': 15
  },
  'hip_thrust_btk': {
    'g': 77,
    'alt': [
      'hip_thrust_mach',
      'hip_thrust_uni',
      'hip_thrust_halt',
      'hip_thrust',
      'hip_thrust_smith',
      'hip_thrust_elas'
    ],
    'n': 'Hip thrust jambe décalée',
    'c': 'barre',
    'p': ['fessiers'],
    's': ['ischios', 'quadris'],
    'o': [6, 2],
    't': [
      'Un pied à plat, l’autre avancé sur le talon pour l’équilibre seulement.',
      'Monte les hanches jusqu’à aligner épaules, bassin et genoux, puis redescends.',
      'Rentre le menton et finis avec les fessiers, pas en cambrant.'
    ],
    'u': 1,
    'v': 4,
    'en': 'B-stance hip thrust',
    'ct': 'un_cote',
    'sc': 7
  },
  'kb_huit': {
    'g': 81,
    'alt': ['kb_tour'],
    'n': 'Huit kettlebell',
    'c': 'kb',
    'p': ['abdos', 'avant_bras'],
    's': ['fessiers', 'ischios'],
    'o': [40],
    't': [
      'Demi-squat, la kettlebell passe entre les jambes en huit.',
      'Passe la charge d’une main à l’autre sans à-coup.',
      'Dos plat, regarde devant toi.'
    ],
    'v': 4,
    'en': 'Kettlebell figure 8',
    'sc': 16
  },
  'jm_press': {
    'g': 40,
    'alt': [
      'serre_barre',
      'serre_halt',
      'serre_inverse',
      'serre_smith',
      'pompe_diamant',
      'floor_halt'
    ],
    'n': 'JM press',
    'c': 'barre',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [6, 2],
    't': [
      'Descends la barre vers la gorge en pliant surtout les coudes, puis repousse. Commence très léger.',
      'Garde les coudes proches du corps à la descente comme à la montée.',
      'N’approche pas trop les mains : une prise très étroite force sur les poignets.'
    ],
    'v': 4,
    'en': 'JM press',
    'sc': 7
  },
  'jambes_decollees': {
    'g': 128,
    'alt': [
      'ciseaux',
      'ciseaux_h',
      'genoux_chaise',
      'genoux_susp',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Jambes décollées tenues',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': [],
    'o': [27],
    't': [
      'Dos au sol, jambes tendues à 20 ou 30 cm du sol.',
      'Tiens sans bouger, en respirant.',
      'Remonte les jambes dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Leg raise hold'
  },
  'jerk_kb2': {
    'g': 79,
    'alt': [
      'push_jerk',
      'split_jerk',
      'push_jerk_halt',
      'push_press_halt',
      'jerk_kb',
      'landmine_push'
    ],
    'n': 'Jeté deux kettlebells',
    'c': 'kb',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [41],
    't': [
      'Deux kettlebells, coudes appuyés sur les hanches avant l’impulsion.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la charge au-dessus de la tête, pas devant.'
    ],
    'v': 4,
    'en': 'Double kettlebell jerk',
    'sc': 24
  },
  'squat_jerk': {
    'g': 79,
    'alt': [
      'push_jerk_halt',
      'push_press_halt',
      'push_jerk',
      'split_jerk',
      'jerk_kb',
      'jerk_kb2'
    ],
    'n': 'Jeté en squat',
    'c': 'barre',
    'p': ['delt_ant', 'triceps', 'quadris'],
    's': ['fessiers', 'mollets', 'abdos', 'trap'],
    'o': [6],
    't': [
      'Réception en squat complet. Mobilité et niveau très élevés.',
      'Plie un peu les genoux, buste droit, pousse fort dans le sol, puis verrouille les bras.',
      'Garde le poids sur tout le pied et la barre au-dessus de la tête, pas devant.'
    ],
    'v': 4,
    'en': 'Squat jerk',
    'sc': 7
  },
  'seal_jack': {
    'g': 80,
    'alt': ['jumping_jack', 'corde_simple', 'corde_alt'],
    'n': 'Jumping jacks bras en avant',
    'c': 'lest',
    'p': ['mollets', 'pec'],
    's': ['quadris', 'moyen_fessier'],
    'o': [27],
    't': [
      'Ouvre et ferme les bras devant toi au lieu de les lever.',
      'Garde un rythme régulier et des appuis légers.',
      'Genoux souples à chaque contact.'
    ],
    'ms': 'reps_duree',
    'v': 4,
    'en': 'Seal jack'
  },
  'lancer_arriere': {
    'g': 84,
    'alt': ['lancer_bas'],
    'n': 'Lancer arrière au-dessus de la tête',
    'c': 'total',
    'p': ['fessiers', 'ischios'],
    's': ['delt_ant', 'lombaires', 'quadris'],
    'o': [48],
    't': [
      'Dos à une zone libre, descends puis lance derrière toi.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'v': 4,
    'en': 'Overhead backward throw',
    'sc': 19
  },
  'lancer_touche': {
    'g': 84,
    'alt': ['slam', 'slam_lat'],
    'n': 'Lancer au-dessus de la tête',
    'c': 'total',
    'p': ['dos', 'abdos'],
    's': ['delt_ant', 'triceps'],
    'o': [48],
    't': [
      'Ballon derrière la tête, lance vers le mur en avançant un pied.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'v': 4,
    'en': 'Overhead throw',
    'sc': 19
  },
  'lancer_bas': {
    'g': 84,
    'alt': ['lancer_arriere'],
    'n': 'Lancer de bas en haut',
    'c': 'total',
    'p': ['fessiers', 'ischios'],
    's': ['delt_ant', 'abdos'],
    'o': [48],
    't': [
      'Ballon entre les jambes, lance vers le haut avec les hanches.',
      'Utilise tout le corps, puis relâche le ballon avec force.',
      'Vérifie que le ballon est fait pour ça et attention au rebond.'
    ],
    'v': 4,
    'en': 'Scoop throw',
    'sc': 19
  },
  'lancer_couche': {
    'g': 84,
    'alt': ['lancer_poitrine'],
    'n': 'Lancer de poitrine couché',
    'c': 'total',
    'p': ['pec', 'triceps'],
    's': ['delt_ant'],
    'o': [48],
    't': [
      'Couché sur le dos, genoux pliés, ballon léger sur la poitrine.',
      'Pousse fort des deux bras et lâche le ballon vers le plafond, puis rattrape-le en pliant les coudes.',
      'Garde les yeux sur le ballon : il retombe au-dessus de toi.'
    ],
    'v': 4,
    'en': 'Supine chest throw',
    'sc': 19
  },
  'legcurl_halt': {
    'g': 87,
    'alt': [
      'legcurl',
      'legcurl_elas',
      'legcurl_md',
      'legcurl_glisse',
      'legcurl_swiss',
      'legcurl_trx'
    ],
    'n': 'Leg curl couché haltère',
    'c': 'haltere',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [37, 2],
    't': [
      'Haltère serré entre les pieds. Fais-toi aider pour le placer.',
      'Ramène les talons vers les fesses, puis reviens en 2 à 3 secondes.',
      'Garde le bassin sur le banc : s’il se soulève, allège.'
    ],
    'v': 4,
    'en': 'Dumbbell leg curl',
    'sc': 18
  },
  'legcurl_genou': {
    'g': 88,
    'alt': [
      'legcurl_poulie',
      'legcurl_debout',
      'legcurl',
      'legcurl_elas',
      'legcurl_halt',
      'legcurl_glisse'
    ],
    'n': 'Leg curl à genoux machine à disques',
    'c': 'disques',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [45],
    't': [
      'Un genou sur l’appui, avant-bras posés, dos plat.',
      'Plie le genou jusqu’au bout, puis redescends lentement.',
      'Garde la cuisse immobile et ne te cambre pas.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kneeling leg curl',
    'ct': 'un_cote',
    'sc': 14
  },
  'legcurl_poulie': {
    'g': 88,
    'alt': [
      'legcurl_debout',
      'legcurl_genou',
      'legcurl_elas',
      'legcurl_halt',
      'legcurl_glisse',
      'legcurl_swiss'
    ],
    'n': 'Leg curl à la poulie',
    'c': 'machine',
    'p': ['ischios'],
    's': ['mollets'],
    'o': [55],
    't': [
      'Sangle de cheville sur la poulie basse, mains sur le montant.',
      'Plie le genou jusqu’au bout, puis redescends lentement.',
      'Garde la cuisse immobile et ne te cambre pas.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Standing cable leg curl',
    'ct': 'un_cote',
    'sc': 2
  },
  'gripper_mach': {
    'g': 123,
    'alt': [
      'gripper',
      'doigts',
      'pince_disque',
      'tenue_barre',
      'fermier',
      'fermier_kb'
    ],
    'n': 'Machine de préhension',
    'c': 'disques',
    'p': ['avant_bras'],
    's': [],
    'o': [45],
    't': [
      'Règle l’écartement pour refermer les doigts complètement.',
      'Serre à fond, tiens un instant, puis rouvre lentement.',
      'Ne laisse pas retomber la charge.'
    ],
    'v': 4,
    'en': 'Plate-loaded gripper',
    'sc': 14
  },
  'multi_hip': {
    'g': 82,
    'alt': [
      'kick_f_poulie',
      'kick_f_sol',
      'kick_f_elas',
      'kick_f_mach',
      'kick_f_md',
      'abd_coquillage'
    ],
    'n': 'Machine multi-hanches',
    'c': 'machine',
    'p': ['fessiers', 'moyen_fessier'],
    's': ['ischios'],
    'o': [46],
    't': [
      'Règle l’axe à hauteur de hanche, puis choisis l’extension ou l’abduction.',
      'Pousse la jambe vers l’arrière, serre le fessier, reviens lentement.',
      'Ne cambre pas pour monter plus haut.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Multi-hip machine',
    'h': 1
  },
  'pl_maltaise': {
    'g': 113,
    'alt': ['pl_ecart', 'pl_full', 'pl_anneaux', 'bl_german'],
    'n': 'Maltaise',
    'c': 'lest',
    'p': ['delt_ant', 'pec', 'biceps'],
    's': ['dentele', 'abdos', 'triceps'],
    'o': [1],
    't': [
      'Bras très écartés, corps à l’horizontale. Réservé au très haut niveau.',
      'Repousse les anneaux vers le bas, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Maltese'
  },
  'manna': {
    'g': 51,
    'alt': [
      'lsit',
      'lsit_anneaux',
      'lsit_suspendu',
      'lsit_groupe',
      'vsit',
      'lsit_sol'
    ],
    'n': 'Manna',
    'c': 'lest',
    'p': ['triceps', 'delt_post', 'abdos'],
    's': ['flechisseurs_hanche'],
    'o': [27],
    't': [
      'Mains au sol derrière les hanches, doigts vers l’arrière. Demande des années de pratique.',
      'Pousse le bassin vers l’avant et le haut, jambes au-dessus de la tête, puis tiens.',
      'Plie un peu les genoux si l’arrière des cuisses tire trop.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Manna'
  },
  'abd_monster': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_coquillage',
      'abd_couche',
      'abd_marche',
      'abd_poulie',
      'abd_debout_mach'
    ],
    'n': 'Marche du monstre élastique',
    'c': 'lest',
    'p': ['moyen_fessier'],
    's': ['fessiers'],
    'o': [31],
    't': [
      'Élastique au-dessus des genoux, demi-squat, pieds écartés.',
      'Avance puis recule à petits pas en gardant cet écart.',
      'Ne laisse pas les genoux rentrer.'
    ],
    'v': 4,
    'en': 'Monster walk'
  },
  'mollets_as_barre': {
    'g': 99,
    'alt': [
      'mollets_as',
      'mollets_as_halt',
      'mollets_de',
      'mollets_corps',
      'mollets_smith',
      'mollets_halt'
    ],
    'n': 'Mollets assis barre',
    'c': 'barre',
    'p': ['mollets'],
    's': [],
    'o': [6, 2],
    't': [
      'Barre avec une mousse sur le bas des cuisses, tenue à deux mains.',
      'Descends les talons, puis monte au maximum et tiens une seconde.',
      'Pousse avec le gros orteil aussi, sans rouler sur l’extérieur du pied.'
    ],
    'v': 4,
    'en': 'Seated barbell calf raise',
    'sc': 7
  },
  'mollets_ane': {
    'g': 100,
    'alt': [
      'mollets_corps',
      'mollets',
      'mollets_smith',
      'mollets_de',
      'mollets_halt',
      'mollets_corps_uni'
    ],
    'n': 'Mollets à l’âne',
    'c': 'machine',
    'p': ['mollets'],
    's': [],
    'o': [46],
    't': [
      'Buste penché sur l’appui, charge sur le bas du dos ou le bassin.',
      'Laisse descendre les talons, puis monte aussi haut que possible et tiens une seconde.',
      'Pas de rebond en bas, genoux tendus mais pas forcés.'
    ],
    'v': 4,
    'en': 'Donkey calf raise',
    'sc': 1
  },
  'mollets_elas': {
    'g': 100,
    'alt': [
      'mollets_de',
      'mollets_corps',
      'mollets',
      'mollets_smith',
      'mollets_halt',
      'mollets_corps_uni'
    ],
    'n': 'Mollets élastique',
    'c': 'elastique',
    'p': ['mollets'],
    's': [],
    'o': [31],
    't': [
      'Assis au sol, jambes tendues, élastique sous l’avant des pieds, tenu à deux mains.',
      'Pousse la pointe des pieds loin devant, tiens une seconde, puis laisse revenir les orteils vers toi.',
      'Garde l’élastique tendu du début à la fin.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band calf raise'
  },
  'press_carpe': {
    'g': 102,
    'alt': [
      'press_flechi',
      'press_epaules',
      'press_ecart',
      'press_stalder',
      'pl_anneaux',
      'bl_montee'
    ],
    'n': 'Montée en force jambes serrées',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['delt_lat', 'trap', 'abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Jambes serrées, ventre près des cuisses le plus longtemps possible.',
      'Avance les épaules, monte les hanches au-dessus d’elles, puis les jambes.',
      'Bras tendus, sans élan. Travaille d’abord la descente lente.'
    ],
    'v': 4,
    'en': 'Pike press to handstand'
  },
  'press_ecart': {
    'g': 102,
    'alt': [
      'press_flechi',
      'press_epaules',
      'press_carpe',
      'press_stalder',
      'pl_anneaux',
      'bl_montee'
    ],
    'n': 'Montée en force jambes écartées',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['delt_lat', 'trap', 'abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Mains au sol, jambes écartées, pointes qui décollent sans saut.',
      'Avance les épaules, monte les hanches au-dessus d’elles, puis les jambes.',
      'Bras tendus, sans élan. Travaille d’abord la descente lente.'
    ],
    'v': 4,
    'en': 'Straddle press to handstand'
  },
  'step_poliquin': {
    'g': 103,
    'alt': [
      'step_halt',
      'step_corps',
      'step_down',
      'fente_arr',
      'step_barre',
      'fente_smith'
    ],
    'n': 'Montée talon surélevé',
    'c': 'lest',
    'p': ['quadris'],
    's': ['fessiers'],
    'o': [27, 17],
    't': [
      'Talon sur une cale, marche basse, petite amplitude contrôlée.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Poliquin step-up',
    'ct': 'un_cote',
    'sc': 15
  },
  'press_flechi': {
    'g': 102,
    'alt': [
      'press_carpe',
      'press_ecart',
      'press_epaules',
      'pl_anneaux',
      'bl_montee',
      'skin_cat'
    ],
    'n': 'Montée à l’équilibre bras fléchis',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['delt_lat', 'trap', 'abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Mains au sol à largeur d’épaules, coudes pliés, genoux groupés.',
      'Penche-toi vers l’avant bras pliés, monte les jambes, puis pousse jusqu’à l’équilibre.',
      'Apprends d’abord l’équilibre et la descente lente.'
    ],
    'v': 4,
    'en': 'Bent-arm press to handstand'
  },
  'bl_montee': {
    'g': 7,
    'alt': [
      'bl_full',
      'bl_groupe',
      'skin_cat_an',
      'press_carpe',
      'press_ecart',
      'press_flechi'
    ],
    'n': 'Montées en back lever',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['pec', 'biceps', 'lombaires'],
    'o': [9],
    't': [
      'Pars de la suspension allemande, bras tendus.',
      'Remonte le corps gainé jusqu’à la suspension renversée, puis redescends.',
      'Garde les genoux pliés tant que tu ne contrôles pas la descente.'
    ],
    'v': 4,
    'en': 'Back lever pull'
  },
  'drapeau_dyn': {
    'g': 45,
    'alt': ['drapeau', 'drapeau_ecart'],
    'n': 'Montées en drapeau',
    'c': 'lest',
    'p': ['obliques', 'dos', 'delt_lat'],
    's': ['delt_ant', 'abdos', 'triceps'],
    'o': [54],
    't': [
      'Descends du haut vers l’horizontale, puis remonte.',
      'Pousse avec le bras du bas, tire avec celui du haut, corps gainé.',
      'Verrouille le bras du bas et vérifie la solidité du support.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Human flag raise',
    'ct': 'un_cote'
  },
  'fl_montee': {
    'g': 67,
    'alt': [
      'fl_rowing',
      'fl_ecart',
      'fl_victorian',
      'planche_inversee_fig',
      'appui_bascule'
    ],
    'n': 'Montées en front lever',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Suspendu, bras tendus, corps gainé.',
      'Monte jusqu’à l’horizontale en tirant la barre vers les hanches, puis redescends.',
      'Groupe les genoux si le corps se casse.'
    ],
    'v': 4,
    'en': 'Front lever raise'
  },
  'step_genou': {
    'g': 103,
    'alt': [
      'step_halt',
      'step_corps',
      'step_down',
      'fentes',
      'step_barre',
      'fente_smith'
    ],
    'n': 'Montées genou haut',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'flechisseurs_hanche'],
    'o': [27, 17],
    't': [
      'En haut, lève le genou libre devant toi.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Step-up with knee drive',
    'ct': 'un_cote'
  },
  'step_lat': {
    'g': 103,
    'alt': [
      'step_halt',
      'step_corps',
      'step_down',
      'fente_arr',
      'step_barre',
      'fente_smith'
    ],
    'n': 'Montées latérales',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [27, 17],
    't': [
      'Place-toi à côté de la caisse et monte sur le côté.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Lateral step-up',
    'ct': 'un_cote',
    'sc': 15
  },
  'step_barre': {
    'g': 103,
    'alt': [
      'step_halt',
      'step_corps',
      'bulgares',
      'step_down',
      'bulgares_smith',
      'fente_kb'
    ],
    'n': 'Montées sur banc barre',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [6, 17],
    't': [
      'Barre sur les trapèzes, caisse basse, espace libre derrière.',
      'Pousse sur la jambe du dessus, tiens-toi droit en haut, redescends lentement.',
      'Ne t’élance pas avec le pied resté au sol.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Barbell step-up',
    'ct': 'un_cote',
    'sc': 7
  },
  'moulin_halt': {
    'g': 105,
    'alt': [
      'moulin',
      'bent_press',
      'russe',
      'bucheron_haut',
      'rot_mach',
      'rot_landmine'
    ],
    'n': 'Moulin haltère',
    'c': 'haltere',
    'p': ['obliques'],
    's': ['ischios', 'delt_ant', 'fessiers'],
    'o': [37],
    't': [
      'Haltère au-dessus de la tête, charge légère.',
      'Pousse la hanche du côté chargé, descends la main libre le long de la jambe.',
      'Bras chargé vertical, yeux sur la charge, dos long.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dumbbell windmill',
    'ct': 'un_cote',
    'sc': 18
  },
  'grimpeur_glisse': {
    'g': 72,
    'alt': [
      'grimpeur',
      'grimpeur_croise',
      'genoux_chaise',
      'genoux_susp',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Mountain climber glissé',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['delt_ant', 'quadris'],
    'o': [29],
    't': [
      'Pieds sur des patins, glisse sans les décoller.',
      'Ramène un genou vers la poitrine, puis change vite de jambe.',
      'Garde les épaules au-dessus des mains et les fesses basses.'
    ],
    'v': 4,
    'en': 'Slider mountain climber'
  },
  'mu_neg': {
    'g': 106,
    'alt': [
      'mu_barre_kip',
      'mu_anneaux_kip',
      'mu_anneaux',
      'mu_elas',
      'appui',
      'planche_inversee_fig'
    ],
    'n': 'Muscle-up négatif',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [9],
    't': [
      'Monte en appui à l’aide d’une caisse, bras tendus.',
      'Descends en dips, passe lentement les coudes sous la barre, puis finis bras tendus.',
      'Contrôle surtout le passage du milieu.'
    ],
    'v': 4,
    'en': 'Negative muscle-up'
  },
  'mu_uni': {
    'g': 106,
    'alt': [
      'mu_anneaux_kip',
      'mu_anneaux',
      'mu_barre',
      'mu_barre_kip',
      'planche_inversee_fig',
      'appui'
    ],
    'n': 'Muscle-up à un bras',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [9],
    't': [
      'Seulement après avoir maîtrisé la traction à un bras des deux côtés.',
      'Tire très haut d’un bras, bascule au-dessus de la barre, puis pousse.',
      'Extrêmement avancé : coudes et épaules très exposés, tapis dessous.'
    ],
    'u': 1,
    'v': 4,
    'en': 'One-arm muscle-up',
    'ct': 'un_cote',
    'sc': 15
  },
  'pallof_genou': {
    'g': 110,
    'alt': [
      'pallof_elas',
      'pallof',
      'bicyclette',
      'crunch_mach',
      'flex_lat',
      'crunch'
    ],
    'n': 'Pallof press à genoux',
    'c': 'machine',
    'p': ['obliques', 'abdos'],
    's': [],
    'o': [55],
    't': [
      'Un genou au sol, celui du côté de la machine.',
      'Tends les bras, tiens deux secondes, ramène les mains.',
      'Le buste ne tourne pas : rapproche-toi de la machine si tu cèdes.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Half-kneeling Pallof press',
    'ct': 'un_cote',
    'sc': 2
  },
  'shoot_through': {
    'g': 148,
    'alt': ['dragon_flag_g', 'dragon_flag_neg'],
    'n': 'Passage de jambes en appui',
    'c': 'lest',
    'p': ['triceps', 'abdos'],
    's': ['pec', 'flechisseurs_hanche'],
    'o': [53],
    't': [
      'Poignées ou caisses stables et assez hautes, à largeur d’épaules.',
      'Passe les jambes entre les bras, étends-toi, puis reviens en position de pompe.',
      'Pousse fort sur les poignées, épaules basses.'
    ],
    'v': 4,
    'en': 'Shoot-through'
  },
  'vup_ballon': {
    'g': 174,
    'alt': [
      'vup',
      'vup_groupe',
      'genoux_susp',
      'situp_decl',
      'jambes_chaise',
      'genoux_chaise'
    ],
    'n': 'Passe de ballon mains-pieds',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [69],
    't': [
      'Corps tendu, ballon tenu à deux mains derrière la tête.',
      'Monte buste et jambes, passe le ballon des mains aux pieds, redescends, puis fais l’inverse.',
      'Plie les genoux si le bas du dos se creuse.'
    ],
    'v': 4,
    'en': 'Stability ball pass'
  },
  'ttr': {
    'g': 129,
    'alt': [
      'jambes_susp',
      'ttb',
      'jambes_chaise',
      'genoux_chaise',
      'situp_ghd',
      'vup'
    ],
    'n': 'Pieds aux anneaux',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques', 'avant_bras'],
    'o': [1],
    't': [
      'Pousse les anneaux vers le bas et monte les pieds entre eux.',
      'Enroule le bassin pour monter les jambes, puis redescends lentement.',
      'Stoppe le balancement entre deux répétitions.'
    ],
    'v': 4,
    'en': 'Toes-to-rings'
  },
  'atr_pirouette': {
    'g': 5,
    'alt': [
      'atr_anneaux',
      'atr_epaule_tape',
      'atr',
      'press_flechi',
      'press_epaules',
      'pl_anneaux'
    ],
    'n': 'Pirouette en équilibre',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Tourne par petits pas de mains, bassin au-dessus des épaules.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'v': 4,
    'en': 'Handstand pirouette'
  },
  'pistol_kb': {
    'g': 112,
    'alt': [
      'pistol',
      'dragon_squat',
      'pistol_ass',
      'pistol_smith',
      'ohs',
      'ohs_halt'
    ],
    'n': 'Pistol squat kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [40],
    't': [
      'Tiens la kettlebell contre toi : elle sert aussi de contrepoids.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kettlebell pistol squat',
    'ct': 'un_cote',
    'sc': 16
  },
  'pl_anneaux': {
    'g': 113,
    'alt': [
      'pl_ecart',
      'pl_full',
      'pl_maltaise',
      'bl_full',
      'press_flechi',
      'bl_groupe'
    ],
    'n': 'Planche aux anneaux',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [1],
    't': [
      'Anneaux tournés vers l’extérieur. Maîtrise d’abord la figure au sol.',
      'Repousse les anneaux vers le bas, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Ring planche'
  },
  'planche_long': {
    'g': 70,
    'alt': [
      'planche',
      'planche_trx',
      'planche_lestee',
      'planche_ballon',
      'planche_scie',
      'planche_tire'
    ],
    'n': 'Planche bras allongés',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Avance les coudes devant les épaules, peu à peu.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Long-lever plank'
  },
  'planche_leve': {
    'g': 70,
    'alt': [
      'planche',
      'planche_trx',
      'planche_lestee',
      'planche_ballon',
      'planche_scie',
      'planche_tire'
    ],
    'n': 'Planche bras et jambe opposés levés',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Lève un bras et la jambe opposée, pieds écartés pour l’équilibre.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Plank arm-leg reach'
  },
  'planche_rkc': {
    'g': 70,
    'alt': [
      'planche',
      'planche_trx',
      'planche_lestee',
      'planche_ballon',
      'planche_scie',
      'planche_tire'
    ],
    'n': 'Planche contractée',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Tire les coudes vers les orteils et contracte tout, 10 à 20 secondes suffisent.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 4,
    'en': 'RKC plank'
  },
  'pl_demi': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_ecart',
      'pl_full',
      'pl_maltaise',
      'bl_full',
      'press_flechi'
    ],
    'n': 'Planche demi-tendue',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Cuisses alignées avec le buste, genoux pliés.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Half-lay planche'
  },
  'planche_trx': {
    'g': 70,
    'alt': [
      'planche',
      'planche_lestee',
      'planche_ballon',
      'planche_scie',
      'planche_tire',
      'roue'
    ],
    'n': 'Planche en suspension',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [63],
    't': [
      'Pieds dans les sangles, à hauteur de tibia.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Suspension plank'
  },
  'pl_groupe_av': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_ecart',
      'pl_full',
      'pl_maltaise',
      'bl_full',
      'press_flechi'
    ],
    'n': 'Planche groupée avancée',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['pec', 'dentele', 'abdos', 'triceps'],
    'o': [27],
    't': [
      'Dos plat, cuisses à la verticale, pieds décollés.',
      'Repousse le sol, haut du dos arrondi, bras verrouillés, et tiens.',
      'Séries courtes et progression sur des mois : poignets et coudes fatiguent.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Advanced tuck planche'
  },
  'planche_inversee_fig': {
    'g': 67,
    'alt': ['fl_victorian', 'fl_ecart', 'fl_full', 'mu_anneaux_kip'],
    'n': 'Planche inversée (figure)',
    'c': 'lest',
    'p': ['dos', 'triceps'],
    's': ['abdos', 'delt_post', 'trap'],
    'o': [27],
    't': [
      'Mains derrière les hanches, ventre vers le plafond, corps soulevé sans appui des pieds. Très rare et très avancé.',
      'Pousse le sol bras tendus, ventre et fessiers serrés, et tiens.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Reverse planche'
  },
  'laterale_rot': {
    'g': 69,
    'alt': [
      'laterale_dyn',
      'laterale',
      'flex_lat',
      'crunch_susp_oblique',
      'flex_lat_banc',
      'flex_lat_poulie'
    ],
    'n': 'Planche latérale avec rotation',
    'c': 'lest',
    'p': ['obliques'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Passe le bras libre sous le corps, puis ouvre-le vers le plafond.',
      'Monte le bassin et garde épaules, hanches et pieds alignés.',
      'Ne laisse ni le bassin tomber, ni l’épaule remonter vers l’oreille.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Side plank thread-through',
    'ct': 'un_cote'
  },
  'laterale_jambe': {
    'g': 69,
    'alt': [
      'laterale',
      'laterale_genou',
      'flex_lat',
      'flex_lat_sax',
      'crunch_susp_oblique',
      'flex_lat_banc'
    ],
    'n': 'Planche latérale jambe levée',
    'c': 'lest',
    'p': ['obliques'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Lève la jambe du dessus et tiens-la tendue.',
      'Monte le bassin et garde épaules, hanches et pieds alignés.',
      'Ne laisse ni le bassin tomber, ni l’épaule remonter vers l’oreille.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Side plank leg raise',
    'ct': 'un_cote'
  },
  'planche_scie': {
    'g': 70,
    'alt': [
      'planche_epaules',
      'planche_ballon',
      'planche',
      'planche_tire',
      'roue',
      'planche_trx'
    ],
    'n': 'Planche scie',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [29],
    't': [
      'Pieds sur des patins, avance et recule le corps de quelques centimètres.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 4,
    'en': 'Body saw'
  },
  'coude_levier': {
    'g': 52,
    'alt': ['coude_levier_uni', 'dragon_flag_g'],
    'n': 'Planche sur les coudes',
    'c': 'lest',
    'p': ['abdos', 'lombaires'],
    's': ['delt_ant', 'triceps'],
    'o': [27],
    't': [
      'Coudes calés dans le ventre, corps à l’horizontale, jambes serrées.',
      'Penche-toi vers l’avant jusqu’à ce que les pieds décollent, puis tiens.',
      'Regarde devant tes mains et mets un coussin devant toi.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Elbow lever'
  },
  'coude_levier_uni': {
    'g': 52,
    'alt': ['coude_levier'],
    'n': 'Planche sur un coude',
    'c': 'lest',
    'p': ['abdos', 'obliques', 'lombaires'],
    's': ['delt_ant', 'triceps'],
    'o': [27],
    't': [
      'Un coude contre la hanche, jambes écartées, l’autre bras équilibre.',
      'Penche-toi vers l’avant jusqu’à ce que les pieds décollent, puis tiens.',
      'Regarde devant tes mains et mets un coussin devant toi.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'One-arm elbow lever',
    'ct': 'un_cote'
  },
  'pompe_superman': {
    'g': 115,
    'alt': [
      'pompe_bulgare',
      'pompe_anneaux',
      'pompe_uni',
      'pompe_poignees',
      'pompe_trx',
      'pompe'
    ],
    'n': 'Pompe Superman',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Position de pompe, tapis dessous.',
      'Pousse le plus fort possible, tends bras et jambes en l’air, puis amortis sur les mains.',
      'Maîtrise d’abord les pompes claquées.'
    ],
    'v': 4,
    'en': 'Superman push-up'
  },
  'tiger_bend': {
    'g': 57,
    'alt': [
      'tri_anneaux',
      'tri_corps',
      'tri_trx',
      'front_ez',
      'front_halt',
      'nuque_corde'
    ],
    'n': 'Pompe avant-bras en équilibre',
    'c': 'lest',
    'p': ['triceps'],
    's': ['delt_ant', 'delt_lat'],
    'o': [27, 49],
    't': [
      'En équilibre contre un mur, bras tendus. Coudes préparés indispensables.',
      'Pose les avant-bras au sol en contrôle, puis remonte jusqu’aux bras tendus.',
      'Garde le corps droit et reviens aux pompes sphinx si c’est trop dur.'
    ],
    'v': 4,
    'en': 'Tiger bend push-up'
  },
  'pompe_90': {
    'g': 115,
    'alt': [
      'pompe_pseudo',
      'pompe_bulgare',
      'pompe_decl',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe_trx'
    ],
    'n': 'Pompe à 90 degrés',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'delt_lat', 'abdos', 'lombaires'],
    'o': [27],
    't': [
      'Pars de l’équilibre sur les mains, bras tendus.',
      'Descends en planche bras pliés, puis repousse jusqu’à l’équilibre.',
      'Niveau très avancé, tapis et maîtrise des pompes en équilibre exigés.'
    ],
    'v': 4,
    'en': '90-degree push-up'
  },
  'pompe_spider': {
    'g': 115,
    'alt': [
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe',
      'pompe_genoux',
      'pompe_medball'
    ],
    'n': 'Pompes araignée',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'obliques', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'En descendant, amène un genou vers le coude du même côté.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Spiderman push-up'
  },
  'pompe_bulgare': {
    'g': 115,
    'alt': [
      'pompe_superman',
      'pompe_uni',
      'pompe_poignees',
      'pompe_trx',
      'pompe_ballon',
      'pompe_medball'
    ],
    'n': 'Pompes bulgares aux anneaux',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Laisse les anneaux s’ouvrir en descendant, puis referme-les en haut. Amplitude progressive.',
      'Descends la poitrine à hauteur des mains, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Bulgarian ring push-up'
  },
  'pompe_t': {
    'g': 115,
    'alt': [
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'pompe',
      'pompe_genoux',
      'pompe_medball'
    ],
    'n': 'Pompes en T',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'obliques', 'delt_ant'],
    'o': [27],
    't': [
      'Après chaque pompe, tourne le corps et lève un bras vers le plafond.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'T push-up'
  },
  'pl_pompe': {
    'g': 113,
    'alt': [
      'pl_anneaux',
      'pl_ecart',
      'pl_full',
      'pl_maltaise',
      'press_flechi',
      'press_epaules'
    ],
    'n': 'Pompes en planche',
    'c': 'lest',
    'p': ['delt_ant', 'triceps'],
    's': ['pec', 'dentele', 'abdos'],
    'o': [27],
    't': [
      'En planche groupée, jambes écartées ou complète, selon ton niveau.',
      'Plie les bras sans perdre l’horizontale, puis repousse.',
      'Arrête dès que le bassin monte ou tombe.'
    ],
    'v': 4,
    'en': 'Planche push-up'
  },
  'hspu_anneaux': {
    'g': 116,
    'alt': [
      'hspu_def',
      'hspu_ventre',
      'hspu_kip',
      'hspu_kip_def',
      'ohp',
      'ohp_sotts'
    ],
    'n': 'Pompes en équilibre aux anneaux',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [1],
    't': [
      'Pieds contre les sangles au début, anneaux tournés vers l’extérieur en haut.',
      'Descends la tête entre les anneaux, puis repousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 4,
    'en': 'Ring handstand push-up'
  },
  'hspu_kip_def': {
    'g': 116,
    'alt': [
      'hspu_ventre',
      'hspu_kip',
      'hspu_anneaux',
      'hspu_def',
      'ohp',
      'ohp_sotts'
    ],
    'n': 'Pompes en équilibre en déficit avec élan',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [53, 49],
    't': [
      'Mains sur cales, descends la tête en contrôle entre elles. Réservé aux pratiquants réguliers.',
      'Ramène les genoux vers la poitrine, lance les jambes vers le haut et pousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 4,
    'en': 'Kipping deficit handstand push-up'
  },
  'hspu_libre': {
    'g': 116,
    'alt': [
      'hspu_def',
      'hspu_anneaux',
      'hspu_kip_def',
      'hspu_ventre',
      'hspu_mur',
      'ohp'
    ],
    'n': 'Pompes en équilibre libres',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [27],
    't': [
      'Tiens d’abord l’équilibre 20 à 30 secondes, corrige avec les doigts.',
      'Descends la tête en contrôle, devant les mains, puis repousse jusqu’aux bras tendus.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 4,
    'en': 'Freestanding handstand push-up'
  },
  'hspu_neg': {
    'g': 116,
    'alt': [
      'hspu_kip',
      'hspu_mur',
      'hspu_def',
      'hspu_anneaux',
      'hspu_kip_def',
      'ohp'
    ],
    'n': 'Pompes en équilibre négatives',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['triceps', 'delt_lat', 'trap', 'abdos'],
    'o': [27, 49],
    't': [
      'Dos au mur, mains à largeur d’épaules, bras tendus.',
      'Descends la tête en 3 à 5 secondes, devant les mains, puis sors par les pieds sans repousser.',
      'Tapis sous la tête, et ne descends jamais plus vite que tu ne contrôles.'
    ],
    'v': 4,
    'en': 'Negative handstand push-up'
  },
  'pompe_typewriter': {
    'g': 115,
    'alt': [
      'pompe_anneaux',
      'pompe_poignees',
      'pompe_trx',
      'pompe',
      'pompe_bulgare',
      'pompe_archer'
    ],
    'n': 'Pompes machine à écrire',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Mains très larges, doigts légèrement tournés vers l’extérieur.',
      'Descends, déplace la poitrine d’une main à l’autre au ras du sol, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Typewriter push-up'
  },
  'pompe_medball': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_anneaux',
      'pompe_trx',
      'pompe_poignees',
      'pompe_ballon'
    ],
    'n': 'Pompes mains sur médecine-ball',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [48],
    't': [
      'Les deux mains sur le ballon, doigts écartés, corps gainé.',
      'Descends la poitrine vers le ballon, coudes près du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Medicine ball push-up'
  },
  'pompe_ballon': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_poignees',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_medball'
    ],
    'n': 'Pompes pieds sur ballon',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [69],
    't': [
      'Tibias ou pieds sur le ballon, corps bien gainé.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Stability ball push-up'
  },
  'pompe_dive': {
    'g': 119,
    'alt': [
      'pompe_hindoue',
      'dips_pec',
      'landmine_uni',
      'landmine_genou',
      'pike'
    ],
    'n': 'Pompes plongeantes aller-retour',
    'c': 'lest',
    'p': ['delt_ant', 'pec'],
    's': ['triceps', 'dos'],
    'o': [27],
    't': [
      'Fesses hautes au départ, plonge vers l’avant, puis refais le trajet en sens inverse.',
      'Glisse la tête puis la poitrine entre les mains, finis bras tendus, buste relevé.',
      'N’écrase pas le bas du dos en fin de mouvement.'
    ],
    'v': 4,
    'en': 'Dive bomber push-up'
  },
  'pompe_drop': {
    'g': 117,
    'alt': ['pompe_claquee', 'lancer_poitrine', 'lancer_couche'],
    'n': 'Pompes sautées sur cales',
    'c': 'lest',
    'p': ['pec', 'triceps'],
    's': ['delt_ant', 'abdos'],
    'o': [27, 17],
    't': [
      'Laisse-toi tomber de deux petites cales vers le sol, puis repousse pour y remonter.',
      'Descends vite mais contrôlé, repousse fort, amortis en pliant les coudes.',
      'Arrête la série dès que la poussée ralentit.'
    ],
    'v': 4,
    'en': 'Depth drop push-up'
  },
  'tri_sphinx': {
    'g': 57,
    'alt': [
      'tri_trx',
      'tri_corps',
      'tri_anneaux',
      'front_ez',
      'front_halt',
      'nuque_corde'
    ],
    'n': 'Pompes sphinx',
    'c': 'lest',
    'p': ['triceps'],
    's': ['abdos'],
    'o': [27],
    't': [
      'Avant-bras au sol, coudes sous les épaules, corps droit.',
      'Pousse dans les mains jusqu’à tendre les bras, puis repose les coudes lentement.',
      'Garde le corps droit et passe sur les genoux si c’est trop dur.'
    ],
    'v': 4,
    'en': 'Sphinx push-up'
  },
  'pompe_poing': {
    'g': 115,
    'alt': [
      'pompe',
      'pompe_genoux',
      'pompe_trx',
      'pompe_anneaux',
      'pompe_poignees',
      'couche'
    ],
    'n': 'Pompes sur les poings',
    'c': 'lest',
    'p': ['pec'],
    's': ['triceps', 'delt_ant', 'abdos'],
    'o': [27],
    't': [
      'Poings au sol sur un tapis, poignets droits.',
      'Descends la poitrine près du sol, coudes à 45° environ du corps, puis repousse.',
      'Garde le corps droit : ni fesses hautes, ni ventre qui tombe.'
    ],
    'v': 4,
    'en': 'Knuckle push-up'
  },
  'pont_grenouille': {
    'g': 120,
    'alt': [
      'pont',
      'pont_barre',
      'pont_ballon',
      'pont_uni',
      'hip_thrust',
      'hip_thrust_mach'
    ],
    'n': 'Pont fessier en grenouille',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['moyen_fessier'],
    'o': [27],
    't': [
      'Plantes de pieds jointes, genoux ouverts, petites amplitudes.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'v': 4,
    'en': 'Frog pump'
  },
  'pont_ballon': {
    'g': 120,
    'alt': [
      'pont',
      'pont_barre',
      'pont_uni',
      'hip_thrust',
      'hip_thrust_mach',
      'hip_thrust_halt'
    ],
    'n': 'Pont fessier sur ballon',
    'c': 'lest',
    'p': ['fessiers'],
    's': ['ischios'],
    'o': [69],
    't': [
      'Haut du dos sur le ballon, pieds à plat. Cale-le contre un mur au début.',
      'Pousse dans les talons pour monter le bassin, serre les fessiers, redescends.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'v': 4,
    'en': 'Stability ball glute bridge'
  },
  'pont_isc': {
    'g': 120,
    'alt': ['pont', 'pont_barre', 'rdl', 'rdlbarre', 'swing', 'sdt_trap'],
    'n': 'Pont pieds éloignés',
    'c': 'lest',
    'p': ['ischios', 'fessiers'],
    's': [],
    'o': [27],
    't': [
      'Bassin levé, éloigne puis rapproche les talons à petits pas.',
      'Garde le bassin haut pendant toute la série.',
      'Ne monte pas plus haut en creusant le bas du dos.'
    ],
    'v': 4,
    'en': 'Hamstring bridge walkout'
  },
  'vup_lat': {
    'g': 174,
    'alt': [
      'flex_lat',
      'crunch_susp_oblique',
      'flex_lat_banc',
      'flex_lat_poulie',
      'laterale_rot',
      'crunch_oblique'
    ],
    'n': 'Portefeuille latéral',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Couché sur le côté, jambes tendues, main du dessus derrière la tête.',
      'Monte ensemble les jambes et le coude du haut pour les rapprocher, puis redescends lentement.',
      'Plie les genoux si c’est trop dur.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Side jackknife',
    'ct': 'un_cote'
  },
  'presse_verticale': {
    'g': 122,
    'alt': [
      'presse',
      'presse_m',
      'squat',
      'presse_smith',
      'air_squat',
      'squat_sm'
    ],
    'n': 'Presse verticale',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [45],
    't': [
      'Allonge-toi sous la plateforme et vérifie les sécurités avant de la débloquer.',
      'Descends tant que le bas du dos reste sur le siège, puis pousse avec tout le pied.',
      'Garde les genoux dans l’axe des orteils et légèrement pliés en haut.'
    ],
    'v': 4,
    'en': 'Vertical leg press',
    'ct': 'libre',
    'sc': 12
  },
  'presse_smith': {
    'g': 122,
    'alt': ['presse', 'presse_m', 'squat', 'hack_barre', 'air_squat', 'pistol'],
    'n': 'Presse à cuisses à la Smith machine',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [66],
    't': [
      'Couché sous la barre, pieds bien centrés dessus, arrêts et partenaire obligatoires.',
      'Plie les genoux vers la poitrine, puis repousse la barre.',
      'Garde le bassin au sol. Une vraie presse est bien plus sûre.'
    ],
    'v': 4,
    'en': 'Smith machine leg press',
    'sc': 12
  },
  'poignet_prono': {
    'g': 66,
    'alt': [
      'poignet_barre',
      'poignet_ext',
      'poignet_poulie',
      'rouleau',
      'poignet_halt',
      'poignet_ext_halt'
    ],
    'n': 'Pronation et supination à l’haltère',
    'c': 'haltere',
    'p': ['avant_bras'],
    's': [],
    'o': [37],
    't': [
      'Tiens l’haltère par un bout et tourne la paume vers le haut puis vers le bas.',
      'Tourne lentement l’avant-bras, sans bouger le coude.',
      'Séries longues et charge légère : les tendons fatiguent vite.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dumbbell pronation-supination',
    'ct': 'un_cote',
    'sc': 18
  },
  'pullover_barre': {
    'g': 126,
    'alt': [
      'pullover_halt',
      'pullover_ez',
      'pullover_mach',
      'pullover_poulie',
      'croise_haut',
      'ecarte_halt'
    ],
    'n': 'Pull-over barre',
    'c': 'barre',
    'p': ['dos', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [6, 2],
    't': [
      'Mains à largeur d’épaules, barre légère au départ.',
      'Descends derrière la tête tant que le bas du dos reste en place, puis reviens au-dessus de la poitrine.',
      'Garde les côtes basses et l’angle des coudes fixe.'
    ],
    'v': 4,
    'en': 'Barbell pullover',
    'sc': 7
  },
  'pullover_ez': {
    'g': 126,
    'alt': [
      'pullover_halt',
      'pullover_mach',
      'pullover_poulie',
      'pullover_barre',
      'croise_haut',
      'ecarte_halt'
    ],
    'n': 'Pull-over barre EZ',
    'c': 'total',
    'p': ['dos', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [8, 2],
    't': [
      'Prise serrée sur la barre EZ, coudes un peu pliés.',
      'Descends derrière la tête tant que le bas du dos reste en place, puis reviens au-dessus de la poitrine.',
      'Garde les côtes basses et l’angle des coudes fixe.'
    ],
    'v': 4,
    'en': 'EZ-bar pullover',
    'sc': 7
  },
  'pullover_poulie': {
    'g': 126,
    'alt': [
      'pullover_mach',
      'pullover_halt',
      'pullover_ez',
      'bras_tendus',
      'bras_tendus_elas',
      'pullover_barre'
    ],
    'n': 'Pull-over couché à la poulie',
    'c': 'machine',
    'p': ['dos'],
    's': ['pec', 'triceps'],
    'o': [55, 2],
    't': [
      'Place le banc dos à une poulie basse et garde le câble tendu.',
      'Descends derrière la tête tant que le bas du dos reste en place, puis reviens au-dessus de la poitrine.',
      'Garde les côtes basses et l’angle des coudes fixe.'
    ],
    'v': 4,
    'en': 'Lying cable pullover',
    'sc': 2
  },
  'pullover_kb': {
    'g': 126,
    'alt': [
      'pullover_halt',
      'pullover_ez',
      'pullover_barre',
      'pullover_mach',
      'pullover_poulie',
      'croise_haut'
    ],
    'n': 'Pull-over kettlebell',
    'c': 'kb',
    'p': ['dos', 'pec'],
    's': ['triceps', 'dentele'],
    'o': [40, 2],
    't': [
      'Tiens la kettlebell à deux mains par les côtés de la poignée.',
      'Descends derrière la tête tant que le bas du dos reste en place, puis reviens au-dessus de la poitrine.',
      'Garde les côtes basses et l’angle des coudes fixe.'
    ],
    'v': 4,
    'en': 'Kettlebell pullover'
  },
  'ramene_glisse': {
    'g': 73,
    'alt': [
      'ramene_ballon',
      'ramene_trx',
      'roue',
      'ramene_pike',
      'ramene_pike_b',
      'hollow_bas'
    ],
    'n': 'Ramené de genoux glissé',
    'c': 'lest',
    'p': ['abdos'],
    's': ['flechisseurs_hanche', 'delt_ant'],
    'o': [29],
    't': [
      'Pieds sur des patins, sol lisse.',
      'Ramène les genoux vers la poitrine, puis reviens en planche.',
      'Garde les épaules au-dessus des mains.'
    ],
    'v': 4,
    'en': 'Slider knee tuck'
  },
  'situp_janda': {
    'g': 127,
    'alt': [
      'situp_ghd',
      'situp_decl',
      'jambes_susp',
      'situp',
      'situp_leste',
      'genoux_susp'
    ],
    'n': 'Relevés de buste Janda',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [27],
    't': [
      'Tire les talons vers les fesses pendant toute la montée.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 4,
    'en': 'Janda sit-up'
  },
  'situp_presse': {
    'g': 127,
    'alt': [
      'situp_decl',
      'situp',
      'situp_abmat',
      'situp_ghd',
      'situp_leste',
      'genoux_susp'
    ],
    'n': 'Relevés de buste avec développé',
    'c': 'barre',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['delt_ant', 'triceps'],
    'o': [6],
    't': [
      'Barre légère sur la poitrine, pousse-la au-dessus de la tête en montant.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 4,
    'en': 'Sit-up press',
    'sc': 7
  },
  'situp_medball': {
    'g': 127,
    'alt': [
      'situp',
      'situp_abmat',
      'situp_decl',
      'situp_leste',
      'genoux_chaise',
      'genoux_susp'
    ],
    'n': 'Relevés de buste avec lancer',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [48],
    't': [
      'Lance en montant à un partenaire ou au mur, amortis en descendant.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 4,
    'en': 'Medicine ball sit-up throw'
  },
  'situp_leste': {
    'g': 127,
    'alt': [
      'situp_decl',
      'situp',
      'situp_abmat',
      'situp_ghd',
      'genoux_susp',
      'situp_presse'
    ],
    'n': 'Relevés de buste lestés',
    'c': 'total',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [28],
    't': [
      'Disque contre la poitrine.',
      'Monte jusqu’à être assis, puis redescends vertèbre par vertèbre.',
      'Ne tire pas sur la tête. Passe au crunch si le bas du dos gêne.'
    ],
    'v': 4,
    'en': 'Weighted sit-up',
    'sc': 20
  },
  'tibial_barre': {
    'g': 164,
    'alt': ['tibial_mur', 'tibial_mach', 'tibial_elas'],
    'n': 'Relevés de pointes barre à tibial',
    'c': 'total',
    'p': ['tibial'],
    's': [],
    'o': [13],
    't': [
      'Assis, pieds sous la barre à tibial, talons posés.',
      'Remonte les orteils vers toi au maximum, puis redescends lentement.',
      'Séries longues, sans douleur le long du tibia.'
    ],
    'v': 4,
    'en': 'Tib bar raise',
    'sc': 13
  },
  'tibial_mach': {
    'g': 164,
    'alt': ['tibial_mur', 'tibial_barre', 'tibial_elas'],
    'n': 'Relevés de pointes machine',
    'c': 'machine',
    'p': ['tibial'],
    's': [],
    'o': [46],
    't': [
      'Pied sous l’appui, talon fixe.',
      'Remonte les orteils vers toi au maximum, puis redescends lentement.',
      'Séries longues, sans douleur le long du tibia.'
    ],
    'v': 4,
    'en': 'Tibialis raise machine',
    'sc': 1
  },
  'reverse_hyper_banc': {
    'g': 133,
    'alt': [
      'reverse_hyper',
      'rdl',
      'rdlbarre',
      'pull_through',
      'swing',
      'sdt_trap'
    ],
    'n': 'Reverse hyper sur banc',
    'c': 'lest',
    'p': ['fessiers', 'ischios'],
    's': ['lombaires'],
    'o': [27, 2],
    't': [
      'À plat ventre sur un banc haut et stable, jambes dans le vide.',
      'Monte les jambes jusqu’à l’alignement du buste, puis redescends sans balancer.',
      'Tiens fermement le banc et n’exagère pas la montée.'
    ],
    'v': 4,
    'en': 'Bench reverse hyper'
  },
  'skin_cat_an': {
    'g': 150,
    'alt': [
      'skin_cat',
      'bl_groupe',
      'press_epaules',
      'pl_groupe',
      'press_carpe',
      'press_flechi'
    ],
    'n': 'Rotation arrière aux anneaux',
    'c': 'lest',
    'p': ['dos', 'delt_ant'],
    's': ['abdos', 'biceps'],
    'o': [1],
    't': [
      'Anneaux à hauteur de poitrine, genoux groupés au début.',
      'Monte les genoux, passe-les entre les bras, descends doucement derrière, puis reviens.',
      'Amplitude progressive, sans te laisser tomber en fin de course.'
    ],
    'v': 4,
    'en': 'Ring skin the cat'
  },
  'hip_airplane': {
    'g': 0,
    'alt': [
      'abd_mach',
      'abd_marche',
      'abd_coquillage_elas',
      'abd_poulie',
      'abd_coquillage',
      'abd_couche'
    ],
    'n': 'Rotation de hanche en équilibre',
    'c': 'lest',
    'p': ['moyen_fessier', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Sur une jambe, buste penché, dos droit, une main sur un appui.',
      'Ouvre le bassin vers le côté, puis referme-le lentement.',
      'Garde le genou d’appui souple et stable.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Hip airplane',
    'ct': 'un_cote'
  },
  'rot_base': {
    'g': 135,
    'alt': [
      'bucheron_haut',
      'rot_landmine',
      'bucheron_bas',
      'rot_elas',
      'rot_mach',
      'bucheron_halt'
    ],
    'n': 'Rotation debout sur leviers',
    'c': 'disques',
    'p': ['obliques'],
    's': ['abdos', 'delt_lat'],
    'o': [45],
    't': [
      'Pieds larges, pousse un levier en tournant les hanches.',
      'Tourne épaules et hanches ensemble, pied arrière qui pivote.',
      'Garde les bras presque tendus et le mouvement fluide.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Ground base twist',
    'h': 1
  },
  'rot_90': {
    'g': 134,
    'alt': [
      'rot_ext_elas',
      'rot_ext_halt',
      'rot_ext_poulie',
      'rot_int_elas',
      'rot_int_poulie',
      'halo'
    ],
    'n': 'Rotation externe bras à 90°',
    'c': 'haltere',
    'p': ['coiffe'],
    's': ['delt_post'],
    'o': [38],
    't': [
      'Un haltère léger dans chaque main, bras levés sur les côtés à hauteur d’épaules, coudes pliés à angle droit.',
      'Tourne les avant-bras vers le haut sans bouger les coudes, puis redescends lentement.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'v': 4,
    'en': '90/90 external rotation',
    'sc': 23
  },
  'rot_int_poulie': {
    'g': 134,
    'alt': [
      'rot_int_elas',
      'rot_ext_elas',
      'rot_ext_halt',
      'rot_ext_poulie',
      'rot_90',
      'halo'
    ],
    'n': 'Rotation interne à la poulie',
    'c': 'machine',
    'p': ['coiffe'],
    's': ['pec'],
    'o': [55],
    't': [
      'Poulie à hauteur du coude, du côté du bras qui travaille.',
      'Tourne lentement l’avant-bras autour du coude, sans déplacer le coude.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Cable internal rotation',
    'ct': 'un_cote',
    'sc': 2
  },
  'rot_int_elas': {
    'g': 134,
    'alt': [
      'rot_int_poulie',
      'rot_ext_halt',
      'rot_ext_poulie',
      'rot_ext_elas',
      'halo',
      'halo_disque'
    ],
    'n': 'Rotation interne élastique',
    'c': 'elastique',
    'p': ['coiffe'],
    's': ['pec'],
    'o': [31],
    't': [
      'Élastique fixé du côté du bras qui travaille, ramène la main vers le ventre.',
      'Tourne lentement l’avant-bras autour du coude, sans déplacer le coude.',
      'Charge légère : dès que l’épaule avance ou monte, réduis.'
    ],
    'ms': 'elastique_reps',
    'u': 1,
    'v': 4,
    'en': 'Band internal rotation',
    'ct': 'un_cote'
  },
  'russe_poulie': {
    'g': 136,
    'alt': ['russe', 'russe_decl', 'russe_med', 'rot_mach', 'rot_landmine'],
    'n': 'Rotation russe à la poulie',
    'c': 'machine',
    'p': ['obliques'],
    's': ['abdos', 'flechisseurs_hanche'],
    'o': [55, 69],
    't': [
      'Dos sur le ballon, câble sur le côté, bras tendus au-dessus de la poitrine.',
      'Tourne les épaules du côté opposé à la poulie, puis reviens en freinant.',
      'Garde le dos droit et arrête si le bas du dos gêne.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Cable Russian twist',
    'ct': 'un_cote',
    'sc': 2
  },
  'russe_decl': {
    'g': 136,
    'alt': [
      'russe',
      'russe_med',
      'russe_poulie',
      'rot_landmine',
      'bucheron_haut',
      'rot_mach'
    ],
    'n': 'Rotations russes banc décliné',
    'c': 'lest',
    'p': ['obliques'],
    's': ['abdos', 'flechisseurs_hanche'],
    'o': [3, 28],
    't': [
      'Pieds calés sur le banc décliné, charge légère.',
      'Tourne les épaules d’un côté, puis de l’autre, sans à-coup.',
      'Garde le dos droit et arrête si le bas du dos gêne.'
    ],
    'v': 4,
    'en': 'Decline Russian twist',
    'sc': 15
  },
  'roue_debout': {
    'g': 137,
    'alt': [
      'roue',
      'roue_barre',
      'roue_trx',
      'roue_ballon',
      'hollow_bas',
      'jambes_susp'
    ],
    'n': 'Roue abdominale debout',
    'c': 'lest',
    'p': ['abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [58],
    't': [
      'Pars debout, face à un mur pour limiter la distance au début.',
      'Avance tant que le dos reste plat, puis reviens en tirant avec le ventre.',
      'Rentre le bassin : si le bas du dos se creuse, va moins loin.'
    ],
    'v': 4,
    'en': 'Standing ab wheel rollout'
  },
  'appui_roulade': {
    'g': 131,
    'alt': [
      'pullover_barre_fixe',
      'appui_bascule',
      'dragon_flag',
      'dragon_press',
      'fl_rowing'
    ],
    'n': 'Roulade avant depuis l’appui',
    'c': 'lest',
    'p': ['dos', 'abdos'],
    's': ['biceps', 'flechisseurs_hanche'],
    'o': [1],
    't': [
      'En appui aux anneaux, anneaux près du corps.',
      'Penche-toi bras pliés, monte les hanches et roule vers l’avant jusqu’à la suspension.',
      'Apprends-le anneaux bas, avec un tapis et un entraîneur.'
    ],
    'v': 4,
    'en': 'Forward roll from support'
  },
  'roue_barre': {
    'g': 137,
    'alt': [
      'roue',
      'roue_trx',
      'roue_ballon',
      'hollow_bas',
      'crunch_mach',
      'crunch_poulie'
    ],
    'n': 'Rouleau avec barre',
    'c': 'lest',
    'p': ['abdos'],
    's': ['dos', 'flechisseurs_hanche'],
    'o': [6],
    't': [
      'Disques ronds sur la barre, mains à largeur d’épaules.',
      'Avance tant que le dos reste plat, puis reviens en tirant avec le ventre.',
      'Rentre le bassin : si le bas du dos se creuse, va moins loin.'
    ],
    'v': 4,
    'en': 'Barbell rollout'
  },
  'rowing_kroc': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_pendlay',
      'rowing_gorille',
      'rowing_elas',
      'rowing_halt2',
      'rowing_kb2'
    ],
    'n': 'Rowing Kroc',
    'c': 'haltere',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [37],
    't': [
      'Haltère lourd, main libre sur le banc, sangles possibles.',
      'Tire vers la hanche en série longue, avec une légère aide du buste.',
      'Le dos reste plat jusqu’à la dernière reps.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kroc row',
    'ct': 'un_cote',
    'sc': 18
  },
  'rowing_trap': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_halt2',
      'rowing_pendlay',
      'rowing_elas',
      'rowing_gorille',
      'rowing_kb2'
    ],
    'n': 'Rowing barre hexagonale',
    'c': 'total',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [10],
    't': [
      'Au centre de la barre hexagonale, paumes face à face, tire vers les hanches.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 4,
    'en': 'Trap bar row',
    'sc': 7
  },
  'rowing_kb2': {
    'g': 138,
    'alt': [
      'rowing_barre',
      'rowing_halt2',
      'rowing_pendlay',
      'rowing_elas',
      'rowing_trap',
      'rowing_smith'
    ],
    'n': 'Rowing deux kettlebells',
    'c': 'kb',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps', 'lombaires'],
    'o': [41],
    't': [
      'Une kettlebell dans chaque main, à l’extérieur des jambes, coudes le long du corps.',
      'Tire en amenant les coudes vers l’arrière, puis laisse les bras se tendre.',
      'Garde le dos plat et le buste fixe : si tu te redresses à chaque reps, allège.'
    ],
    'v': 4,
    'en': 'Double kettlebell row',
    'ct': 'libre',
    'sc': 24
  },
  'rowing_landmine_uni': {
    'g': 142,
    'alt': [
      'rowing_halt',
      'rowing_poulie_uni',
      'rowing_kb',
      'rowing_meadows',
      'rowing_barre',
      'rowing_halt2'
    ],
    'n': 'Rowing landmine à un bras',
    'c': 'total',
    'p': ['dos'],
    's': ['trap', 'delt_post', 'biceps'],
    'o': [42],
    't': [
      'Debout le long de la barre, tiens-la juste sous les disques.',
      'Tire le coude vers la hanche, puis laisse le bras s’allonger complètement.',
      'Garde les épaules à la même hauteur : ne tourne pas le buste pour finir.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-arm landmine row',
    'ct': 'un_cote',
    'sc': 7
  },
  'rowing_dy': {
    'g': 139,
    'alt': [
      'rowing_high_md',
      'rowing_low_md',
      'rowing_incl_halt',
      'rowing_halt',
      'rowing_elas',
      'rowing_barre'
    ],
    'n': 'Rowing machine à disques prise supination',
    'c': 'disques',
    'p': ['dos'],
    's': ['biceps', 'trap'],
    'o': [45],
    't': [
      'Paumes vers le haut, tire vers le bas des côtes.',
      'Tire les coudes en arrière, serre les omoplates une seconde, puis allonge les bras.',
      'Laisse la poitrine sur l’appui pendant toute la série.'
    ],
    'v': 4,
    'en': 'Plate-loaded underhand row',
    'ct': 'libre',
    'sc': 12
  },
  'menton_smith': {
    'g': 140,
    'alt': [
      'menton_barre',
      'upright',
      'menton_ez',
      'menton_poulie',
      'menton_elas',
      'menton_kb'
    ],
    'n': 'Rowing menton Smith machine',
    'c': 'disques',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [66],
    't': [
      'Tiens-toi près de la barre pour qu’elle monte le long du corps.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ],
    'v': 4,
    'en': 'Smith machine upright row',
    'sc': 12
  },
  'menton_kb': {
    'g': 140,
    'alt': [
      'menton_barre',
      'upright',
      'menton_ez',
      'menton_poulie',
      'menton_elas',
      'menton_smith'
    ],
    'n': 'Rowing menton kettlebell',
    'c': 'kb',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [40],
    't': [
      'Poignée à deux mains, coudes qui montent plus haut que les mains.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Si l’épaule pince, monte moins haut ou arrête.'
    ],
    'v': 4,
    'en': 'Kettlebell upright row',
    'sc': 16
  },
  'menton_elas': {
    'g': 140,
    'alt': [
      'menton_barre',
      'upright',
      'menton_ez',
      'menton_poulie',
      'menton_kb',
      'menton_smith'
    ],
    'n': 'Rowing menton élastique',
    'c': 'elastique',
    'p': ['delt_lat', 'trap'],
    's': ['biceps'],
    'o': [31],
    't': [
      'Debout sur l’élastique, mains écartées.',
      'Monte les coudes sur les côtés, et arrête-les à hauteur d’épaules.',
      'Arrête si l’épaule pince et élargis la prise.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band upright row'
  },
  'austr_table': {
    'g': 170,
    'alt': [
      'austr',
      'austr_trx',
      'austr_anneaux',
      'austr_supi',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Rowing sous une table',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [27, 70],
    't': [
      'Table lourde et stable : teste-la avant de t’y suspendre.',
      'Tire la poitrine vers le bord de la table, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'v': 4,
    'en': 'Table row'
  },
  'sac_par_dessus': {
    'g': 17,
    'alt': ['dball', 'sac_epaule', 'sled_avant'],
    'n': 'Sandbag par-dessus l’épaule',
    'c': 'total',
    'p': ['fessiers', 'lombaires', 'ischios'],
    's': ['dos', 'biceps', 'quadris'],
    'o': [62],
    't': [
      'Une fois sur l’épaule, laisse-le tomber derrière toi, zone libre.',
      'Amène l’objet aux cuisses, serre-le contre toi, puis tends les hanches.',
      'Ne tire pas avec les biceps, surtout paumes vers le haut.'
    ],
    'v': 4,
    'en': 'Sandbag over shoulder',
    'sc': 22
  },
  'saut_trap': {
    'g': 147,
    'alt': [
      'fente_sautee',
      'squat_saute_leste',
      'squat_saute',
      'box_step_over',
      'haies',
      'wall_ball'
    ],
    'n': 'Saut barre hexagonale',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [10],
    't': [
      'Au centre de la barre, charge légère, bras tendus.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 4,
    'en': 'Trap bar jump',
    'sc': 7
  },
  'saut_genou_squat': {
    'g': 147,
    'alt': [
      'saut_trap',
      'squat_saute_leste',
      'fente_sautee',
      'squat_saute',
      'box_step_over',
      'haies'
    ],
    'n': 'Saut depuis la position à genoux',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'À genoux sur un tapis, lance les bras et projette les hanches pour ramener les pieds sous toi.',
      'Reçois-toi en squat, pieds à plat, puis redresse-toi. Repose un genou après l’autre avant de recommencer.',
      'Garde les genoux dans la direction des pieds. Arrête quand la réception devient lourde.'
    ],
    'v': 4,
    'en': 'Kneeling jump'
  },
  'box_lat': {
    'g': 143,
    'alt': [
      'box_step_over',
      'box_jump',
      'box_over',
      'wall_ball',
      'haies',
      'saut_trap'
    ],
    'n': 'Saut latéral sur caisse',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17],
    't': [
      'Place-toi de profil, saute sur le côté.',
      'Balance les bras, saute, atterris en douceur genoux pliés, puis redresse-toi.',
      'Redescends en marchant pour ménager les tendons d’Achille.'
    ],
    'ms': 'reps_hauteur',
    'v': 4,
    'en': 'Lateral box jump'
  },
  'box_assis': {
    'g': 143,
    'alt': [
      'box_step_over',
      'box_jump',
      'box_over',
      'haies',
      'saut_trap',
      'squat_saute_leste'
    ],
    'n': 'Saut sur caisse départ assis',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17, 2],
    't': [
      'Assis sur un banc, saute sans prendre d’élan.',
      'Balance les bras, saute, atterris en douceur genoux pliés, puis redresse-toi.',
      'Redescends en marchant pour ménager les tendons d’Achille.'
    ],
    'ms': 'reps_hauteur',
    'v': 4,
    'en': 'Seated box jump'
  },
  'box_uni': {
    'g': 143,
    'alt': [
      'drop_jump',
      'box_step_over',
      'box_jump',
      'haies',
      'saut_trap',
      'squat_saute_leste'
    ],
    'n': 'Saut sur caisse à une jambe',
    'c': 'hauteur',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'ischios'],
    'o': [27, 17],
    't': [
      'Appel et réception sur une jambe, caisse très basse.',
      'Balance les bras, saute, atterris en douceur genoux pliés, puis redresse-toi.',
      'Redescends en marchant pour ménager les tendons d’Achille.'
    ],
    'ms': 'reps_hauteur',
    'u': 1,
    'v': 4,
    'en': 'Single-leg box jump',
    'ct': 'un_cote'
  },
  'haies': {
    'g': 146,
    'alt': [
      'bonds',
      'box_jump',
      'box_step_over',
      'saut_trap',
      'squat_saute_leste',
      'wall_ball'
    ],
    'n': 'Sauts de haies',
    'c': 'lest',
    'p': ['fessiers', 'quadris'],
    's': ['ischios', 'mollets'],
    'o': [36],
    't': [
      'Haies basses, pieds à largeur de hanches.',
      'Saute par-dessus chaque haie, amortis, puis rebondis aussitôt vers la suivante.',
      'Arrête la série dès que les sauts ralentissent.'
    ],
    'v': 4,
    'en': 'Hurdle hops'
  },
  'hop_uni': {
    'g': 145,
    'alt': ['saut_lat_ligne', 'burpee_simple'],
    'n': 'Sauts sur une jambe',
    'c': 'lest',
    'p': ['mollets', 'quadris'],
    's': ['moyen_fessier'],
    'o': [27],
    't': [
      'Debout sur une jambe, genou souple. Petits sauts au début.',
      'Saute vers l’avant ou sur le côté et retombe en douceur sur la même jambe.',
      'Genou d’appui dans l’axe, sans rentrer vers l’intérieur.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-leg hop',
    'ct': 'un_cote'
  },
  'shrug_kelso': {
    'g': 76,
    'alt': [
      'shrug_barre',
      'shrug_mach',
      'shrug_smith',
      'shrug_trap',
      'shrug_halt',
      'shrug_dos'
    ],
    'n': 'Serrage d’omoplates buste appuyé',
    'c': 'haltere',
    'p': ['trap'],
    's': ['dos'],
    'o': [38, 4],
    't': [
      'Poitrine sur un banc incliné, bras pendants avec les haltères.',
      'Serre les omoplates sans plier les coudes, tiens une seconde, relâche.',
      'Garde la nuque longue et le geste court.'
    ],
    'v': 4,
    'en': 'Kelso shrug',
    'sc': 23
  },
  'add_ballon': {
    'g': 1,
    'alt': ['add_mach', 'add_poulie', 'add_couche', 'add_elas'],
    'n': 'Serrage de ballon entre les genoux',
    'c': 'lest',
    'p': ['adducteurs'],
    's': [],
    'o': [48],
    't': [
      'Assis au bord d’un banc, pieds au sol, ballon entre les genoux.',
      'Serre progressivement, tiens en respirant, puis relâche sans laisser tomber le ballon.',
      'Reste sous le seuil de douleur.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Ball adductor squeeze'
  },
  'sdt_chaines': {
    'g': 154,
    'alt': [
      'sdt_elas_barre',
      'deadlift',
      'sdt_halt',
      'sdt_kb',
      'sdt_deficit',
      'sdt_elas'
    ],
    'n': 'Soulevé de terre barre avec chaînes',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [6, 19],
    't': [
      'Même poids de chaînes de chaque côté. Verrouille en haut sans à-coup.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Deadlift with chains',
    'sc': 9
  },
  'sdt_pause': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_halt',
      'sdt_kb',
      'sdt_chaines',
      'sdt_elas',
      'sdt_trap'
    ],
    'n': 'Soulevé de terre avec pause',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [6],
    't': [
      'Marque deux secondes d’arrêt juste sous les genoux.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Paused deadlift',
    'h': 1
  },
  'sdt_axle': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_voiture',
      'sdt_chaines',
      'sdt_halt',
      'sdt_kb',
      'sdt_elas'
    ],
    'n': 'Soulevé de terre barre épaisse',
    'c': 'total',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [7],
    't': [
      'Serre très fort : la barre épaisse limite surtout la poigne.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Axle deadlift',
    'sc': 7
  },
  'sdt_deficit': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_halt',
      'sdt_kb',
      'sdt_chaines',
      'sdt_elas',
      'sdt_trap'
    ],
    'n': 'Soulevé de terre en déficit',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [6, 28],
    't': [
      'Debout sur un disque ou une cale de 2 à 5 cm, avec moins de charge.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Deficit deadlift',
    'sc': 7
  },
  'sdt_jt_halt': {
    'g': 152,
    'alt': ['rdlbarre', 'rdl', 'rdl_kb', 'rdl_smith', 'sdt_jt', 'rdl_landmine'],
    'n': 'Soulevé de terre jambes tendues haltères',
    'c': 'haltere',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [38],
    't': [
      'Jambes presque tendues, haltères devant les tibias.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Dumbbell stiff-leg deadlift',
    'sc': 23
  },
  'sdt_mach': {
    'g': 154,
    'alt': [
      'sdt_halt',
      'sdt_kb',
      'deadlift',
      'sdt_elas',
      'sdt_trap',
      'sdt_suitcase'
    ],
    'n': 'Soulevé de terre machine',
    'c': 'disques',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [45],
    't': [
      'Place les pieds pour que les poignées soient à côté de tes chevilles.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Machine deadlift',
    'sc': 12
  },
  'sdt_snatch': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_halt',
      'sdt_kb',
      'sdt_chaines',
      'sdt_elas',
      'sdt_trap'
    ],
    'n': 'Soulevé de terre prise large',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['trap', 'dos', 'avant_bras', 'quadris'],
    'o': [6],
    't': [
      'Mains très écartées, sangles utiles. Hanches un peu plus basses.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Snatch-grip deadlift',
    'sc': 7
  },
  'rdl_ez': {
    'g': 152,
    'alt': [
      'rdlbarre',
      'rdl',
      'rdl_kb',
      'rdl_smith',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'n': 'Soulevé de terre roumain barre EZ',
    'c': 'total',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [8],
    't': [
      'Barre EZ devant les cuisses, mains sur les parties extérieures, genoux souples.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'EZ-bar Romanian deadlift'
  },
  'rdl_deficit': {
    'g': 152,
    'alt': [
      'rdl',
      'rdlbarre',
      'rdl_kb',
      'rdl_smith',
      'rdl_landmine',
      'rdl_poulie'
    ],
    'n': 'Soulevé de terre roumain en déficit',
    'c': 'barre',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [6, 28],
    't': [
      'Debout sur un petit disque, seulement si tu gardes le dos plat jusqu’en bas.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Deficit Romanian deadlift',
    'sc': 7
  },
  'rdl_landmine': {
    'g': 152,
    'alt': ['rdl', 'rdlbarre', 'rdl_kb', 'rdl_smith', 'sdt_jt', 'rdl_poulie'],
    'n': 'Soulevé de terre roumain landmine',
    'c': 'total',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [42],
    't': [
      'Bout de la barre à deux mains, face au point d’ancrage.',
      'Recule les hanches, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Landmine Romanian deadlift',
    'sc': 7
  },
  'rdl_poulie': {
    'g': 152,
    'alt': ['rdl', 'rdlbarre', 'rdl_kb', 'rdl_smith', 'sdt_jt', 'rdl_landmine'],
    'n': 'Soulevé de terre roumain à la poulie',
    'c': 'machine',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [55],
    't': [
      'Face à la poulie basse, assez loin pour garder le câble tendu en bas.',
      'Recule les hanches, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'v': 4,
    'en': 'Cable Romanian deadlift',
    'sc': 2
  },
  'rdl_elas': {
    'g': 152,
    'alt': ['rdl', 'rdlbarre', 'rdl_kb', 'rdl_smith', 'sdt_jt', 'rdl_landmine'],
    'n': 'Soulevé de terre roumain élastique',
    'c': 'elastique',
    'p': ['ischios', 'fessiers'],
    's': ['lombaires', 'avant_bras'],
    'o': [31],
    't': [
      'Élastique sous les pieds, tendu même en position basse.',
      'Recule les hanches en gardant la charge contre les jambes, puis reviens debout en serrant les fessiers.',
      'Arrête la descente quand le bassin ne recule plus, avant que le dos s’arrondisse.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band Romanian deadlift'
  },
  'block_pull': {
    'g': 151,
    'alt': [
      'rack_pull',
      'hyper45',
      'deadlift',
      'superman',
      'sdt_halt',
      'sdt_kb'
    ],
    'n': 'Soulevé de terre sur cales',
    'c': 'barre',
    'p': ['lombaires', 'trap', 'fessiers'],
    's': ['ischios', 'avant_bras', 'dos'],
    'o': [6],
    't': [
      'Disques posés sur des cales stables, de même hauteur.',
      'Tends les hanches et finis debout, épaules au-dessus du bassin.',
      'Ne tire pas avec le bas du dos et ne te penche pas en arrière en haut.'
    ],
    'v': 4,
    'en': 'Block pull',
    'sc': 7
  },
  'sdt_voiture': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_axle',
      'sdt_chaines',
      'sdt_halt',
      'sdt_kb',
      'sdt_elas'
    ],
    'n': 'Soulevé de terre sur châssis',
    'c': 'total',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [23],
    't': [
      'Au centre du châssis, pousse avec les jambes avant de tendre les hanches.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Car deadlift',
    'sc': 10
  },
  'sdt_suitcase': {
    'g': 154,
    'alt': [
      'deadlift',
      'sdt_kb',
      'sdt_elas',
      'sdt_trap',
      'sdt_halt',
      'sdt_chaines'
    ],
    'n': 'Soulevé de terre valise',
    'c': 'haltere',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['obliques', 'avant_bras', 'quadris'],
    'o': [37],
    't': [
      'Charge d’un seul côté : garde les épaules et le bassin horizontaux.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Suitcase deadlift',
    'ct': 'un_cote',
    'sc': 18
  },
  'rdl_uni_barre': {
    'g': 155,
    'alt': [
      'rdl_uni_halt',
      'rdl_uni_kb',
      'rdl_btk',
      'rdl_uni_corps',
      'swing',
      'rdlbarre'
    ],
    'n': 'Soulevé de terre à une jambe barre',
    'c': 'barre',
    'p': ['ischios', 'fessiers'],
    's': ['moyen_fessier', 'lombaires'],
    'o': [6],
    't': [
      'Barre à deux mains contre la jambe d’appui. Maîtrise d’abord la version haltère.',
      'Penche le buste pendant que la jambe libre part en arrière, puis redresse-toi.',
      'Garde le bassin face au sol, sans l’ouvrir sur le côté.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Single-leg barbell RDL',
    'ct': 'un_cote',
    'sc': 7
  },
  'sprawl': {
    'g': 14,
    'alt': ['burpee_simple', 'burpee', 'burpee_halt', 'box_step_over'],
    'n': 'Sprawl',
    'c': 'lest',
    'p': ['quadris'],
    's': ['pec', 'delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27],
    't': [
      'Debout, pose les mains au sol devant toi.',
      'Jette les pieds en arrière, hanches basses, sans pompe, puis relève-toi.',
      'Garde les bras solides à la réception et un rythme régulier.'
    ],
    'v': 4,
    'en': 'Sprawl'
  },
  'squat_jefferson': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_bb'
    ],
    'n': 'Squat Jefferson',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6],
    't': [
      'Barre entre les jambes, une main devant, une main derrière. Change de côté à chaque série.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Jefferson squat',
    'sc': 7
  },
  'squat_archer': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'squat',
      'squat_chaise',
      'pendulum',
      'hack'
    ],
    'n': 'Squat archer',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Pieds très larges, une jambe se plie, l’autre reste tendue, pied à plat.',
      'Assieds-toi sur la jambe pliée, repousse pour revenir au centre, puis change de côté.',
      'Garde le talon de la jambe pliée au sol et le genou dans la direction du pied.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Archer squat'
  },
  'squat_avant_smith': {
    'g': 157,
    'alt': [
      'squat_avant',
      'squat_avant_halt',
      'squat_avant_kb',
      'squat_sandbag',
      'squat_landmine',
      'squat_zercher'
    ],
    'n': 'Squat avant Smith machine',
    'c': 'disques',
    'p': ['quadris'],
    's': ['fessiers', 'abdos', 'lombaires'],
    'o': [66],
    't': [
      'Barre sur l’avant des épaules, pieds presque sous elle.',
      'Descends buste droit, puis remonte en poussant les coudes vers le haut.',
      'Si les coudes tombent ou si le dos s’arrondit, arrête la série.'
    ],
    'v': 4,
    'en': 'Smith machine front squat',
    'sc': 12
  },
  'squat_chaines': {
    'g': 156,
    'alt': [
      'squat_elas_barre',
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt'
    ],
    'n': 'Squat barre avec chaînes',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57, 19],
    't': [
      'Même poids de chaînes de chaque côté, presque tout au sol en bas : la charge augmente en montant.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Barbell squat with chains',
    'sc': 9
  },
  'ohs_kb': {
    'g': 158,
    'alt': ['ohs', 'ohs_halt', 'pistol', 'dragon_squat', 'squat', 'pistol_kb'],
    'n': 'Squat bras tendus kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['abdos', 'lombaires', 'trap'],
    'o': [40],
    't': [
      'Kettlebell contre l’avant-bras, regard devant toi.',
      'Descends en gardant la charge au-dessus du milieu des pieds, bras verrouillés.',
      'Si la charge part, lâche-la devant ou derrière toi et écarte-toi.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kettlebell overhead squat',
    'ct': 'un_cote',
    'sc': 16
  },
  'squat_atg': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_bb'
    ],
    'n': 'Squat complet très profond',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57],
    't': [
      'Descends au maximum sans que le bas du dos s’arrondisse. Chaussures à talon utiles.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Ass-to-grass squat',
    'sc': 7
  },
  'crevette': {
    'g': 112,
    'alt': [
      'pistol',
      'pistol_ass',
      'pistol_smith',
      'pistol_kb',
      'pistol_box',
      'squat'
    ],
    'n': 'Squat crevette',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'Tiens le pied arrière dans la main et pose le genou au sol en douceur.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Shrimp squat',
    'ct': 'un_cote'
  },
  'squat_anderson': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_bb'
    ],
    'n': 'Squat depuis les butées',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57],
    't': [
      'Barre posée sur les butées en position basse, repars de l’arrêt complet.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Anderson pin squat',
    'sc': 7
  },
  'dragon_squat': {
    'g': 112,
    'alt': [
      'pistol_kb',
      'pistol',
      'pistol_ass',
      'pistol_smith',
      'crevette',
      'ohs'
    ],
    'n': 'Squat dragon',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [27],
    't': [
      'La jambe libre passe derrière puis sur le côté, au ras du sol. Hanches et chevilles très souples.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Dragon squat',
    'ct': 'un_cote'
  },
  'high_pull_mach': {
    'g': 166,
    'alt': [
      'sdhp',
      'sdhp_kb',
      'clean_pull',
      'clean_halt',
      'snatch_halt',
      'clean_kb'
    ],
    'n': 'Squat et tirage haut machine',
    'c': 'disques',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['quadris', 'lombaires', 'mollets'],
    'o': [45],
    't': [
      'Pousse les jambes, puis termine en montant les coudes.',
      'Pousse le sol, accélère après les genoux, finis grand, sur la pointe des pieds.',
      'Garde les bras tendus jusqu’à l’extension complète.'
    ],
    'v': 4,
    'en': 'Ground base squat high pull',
    'sc': 12
  },
  'squat_prisonnier': {
    'g': 159,
    'alt': [
      'air_squat',
      'squat_trx',
      'squat_chaise',
      'hack',
      'presse',
      'squat_sm'
    ],
    'n': 'Squat mains derrière la tête',
    'c': 'lest',
    'p': ['quadris', 'fessiers'],
    's': ['ischios'],
    'o': [27],
    't': [
      'Doigts derrière la tête, coudes ouverts, poitrine haute.',
      'Descends en reculant les hanches, puis pousse le sol pour revenir debout.',
      'Garde les talons au sol et guide les genoux dans la direction des pieds.'
    ],
    'v': 4,
    'en': 'Prisoner squat'
  },
  'squat_serre': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt',
      'squat_talons'
    ],
    'n': 'Squat pieds serrés',
    'c': 'barre',
    'p': ['quadris'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57],
    't': [
      'Pieds à largeur de hanches. Surélève les talons s’ils décollent.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Narrow-stance squat',
    'sc': 7
  },
  'squat_large': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat',
      'squat_safety',
      'squat_elas',
      'squat_halt',
      'squat_box'
    ],
    'n': 'Squat pieds écartés',
    'c': 'barre',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios', 'lombaires'],
    'o': [6, 57],
    't': [
      'Pieds nettement plus larges que les épaules, pointes ouvertes.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Wide-stance squat',
    'sc': 7
  },
  'squat_saute_leste': {
    'g': 147,
    'alt': [
      'fente_sautee',
      'squat_saute',
      'saut_trap',
      'haies',
      'box_step_over',
      'wall_ball'
    ],
    'n': 'Squat sauté lesté',
    'c': 'haltere',
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [38],
    't': [
      'Haltères légers bras tendus, 10 à 20 % de ta charge de squat au plus.',
      'Saute haut, puis amortis en pliant hanches et genoux.',
      'Genoux qui suivent la direction des pieds. Arrête quand la hauteur baisse.'
    ],
    'v': 4,
    'en': 'Weighted jump squat',
    'sc': 23
  },
  'squat_genoux': {
    'g': 156,
    'alt': [
      'squat_sm',
      'squat',
      'squat_safety',
      'squat_elas',
      'squat_halt',
      'squat_box'
    ],
    'n': 'Squat à genoux barre',
    'c': 'barre',
    'p': ['fessiers'],
    's': ['quadris'],
    'o': [6, 57],
    't': [
      'Genoux sur un tapis épais, barre sur les trapèzes, sécurités obligatoires.',
      'Recule les hanches vers les talons, puis redresse-toi en serrant les fessiers.',
      'Garde le dos droit et commence barre à vide.'
    ],
    'v': 4,
    'en': 'Barbell kneeling squat',
    'sc': 7
  },
  'belt_squat_poulie': {
    'g': 10,
    'alt': [
      'belt_squat',
      'goblet',
      'goblet_kb',
      'hack',
      'squat_sm',
      'air_squat'
    ],
    'n': 'Squat à la ceinture à la poulie',
    'c': 'machine',
    'p': ['quadris', 'fessiers'],
    's': ['adducteurs'],
    'o': [55, 18],
    't': [
      'Place-toi sur deux marches stables au-dessus de la poulie basse.',
      'Descends buste droit, puis remonte en poussant dans le sol.',
      'Garde la ceinture sur les hanches, pas sur le ventre.'
    ],
    'v': 4,
    'en': 'Cable belt squat',
    'sc': 2
  },
  'sumo_poulie': {
    'g': 160,
    'alt': ['sumo_halt', 'sumo_kb', 'hack', 'presse', 'air_squat', 'squat_sm'],
    'n': 'Squat à la poulie basse',
    'c': 'machine',
    'p': ['fessiers', 'adducteurs', 'quadris'],
    's': ['ischios'],
    'o': [55],
    't': [
      'Poulie basse devant toi, poignée tenue bras tendus, légèrement en arrière.',
      'Descends entre tes jambes, buste droit, puis remonte en serrant les fessiers.',
      'Pousse les genoux vers l’extérieur, dans l’axe des orteils.'
    ],
    'v': 4,
    'en': 'Cable squat',
    'sc': 2
  },
  'pistol_smith': {
    'g': 112,
    'alt': [
      'pistol',
      'crevette',
      'pistol_ass',
      'pistol_kb',
      'squat',
      'squat_avant'
    ],
    'n': 'Squat à une jambe Smith machine',
    'c': 'disques',
    'p': ['quadris', 'fessiers'],
    's': ['moyen_fessier', 'abdos'],
    'o': [66],
    't': [
      'Barre sur les trapèzes, pied un peu en avant, arrêts en place.',
      'Descends lentement sur une jambe, puis remonte en poussant tout le pied.',
      'Garde le talon au sol et le genou au-dessus du pied.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Smith machine single-leg squat',
    'ct': 'un_cote',
    'sc': 12
  },
  'squat_curl_press': {
    'g': 163,
    'alt': [
      'thruster',
      'thruster_kb',
      'thruster_halt',
      'thruster_landmine',
      'thruster_sac',
      'gto_disque'
    ],
    'n': 'Squat, curl et développé',
    'c': 'haltere',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['biceps', 'triceps'],
    'o': [38],
    't': [
      'Haltères le long du corps. Choisis la charge selon ton curl.',
      'Descends en squat, remonte en pliant les coudes, puis pousse les haltères au-dessus de la tête.',
      'Garde les talons au sol et ne te cambre pas.'
    ],
    'v': 4,
    'en': 'Squat curl press',
    'sc': 23
  },
  'press_stalder': {
    'g': 102,
    'alt': [
      'press_flechi',
      'press_epaules',
      'press_carpe',
      'press_ecart',
      'pl_anneaux',
      'bl_montee'
    ],
    'n': 'Stalder',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['delt_lat', 'trap', 'abdos', 'flechisseurs_hanche'],
    'o': [27],
    't': [
      'Pars de l’équerre jambes écartées, sans toucher le sol.',
      'Avance les épaules, monte les hanches au-dessus d’elles, puis les jambes.',
      'Bras tendus, sans élan. Travaille d’abord la descente lente.'
    ],
    'v': 4,
    'en': 'Stalder press'
  },
  'suspension_inv': {
    'g': 67,
    'alt': ['fl_groupe', 'fl_groupe_av', 'skin_cat_an'],
    'n': 'Suspension renversée',
    'c': 'lest',
    'p': ['dos'],
    's': ['abdos', 'delt_post', 'triceps', 'trap'],
    'o': [9],
    't': [
      'Suspendu, monte les genoux puis les jambes jusqu’à avoir la tête en bas.',
      'Tiens, corps droit, bras tendus.',
      'Tapis dessous, redescends lentement.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Inverted hang'
  },
  'suspension_uni': {
    'g': 161,
    'alt': [
      'suspension',
      'suspension_active',
      'pince_disque',
      'tenue_barre',
      'gripper',
      'fermier'
    ],
    'n': 'Suspension à un bras',
    'c': 'lest',
    'p': ['avant_bras'],
    's': ['dos'],
    'o': [9],
    't': [
      'Une main, l’autre prête à reprendre. Commence avec un pied au sol.',
      'Tiens la barre en respirant calmement.',
      'Descends avec une marche au lieu de te laisser tomber.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'One-arm hang',
    'ct': 'un_cote'
  },
  'swing_halt': {
    'g': 162,
    'alt': ['swing', 'swing_us', 'rdlbarre', 'rdl', 'rdl_smith', 'sdt_jt'],
    'n': 'Swing haltère',
    'c': 'haltere',
    'p': ['fessiers', 'ischios'],
    's': ['lombaires', 'abdos', 'avant_bras'],
    'o': [37],
    't': [
      'Haltère tenu à deux mains par un bout, serrage vérifié.',
      'Recule les hanches, puis projette-les en avant : l’haltère monte tout seul.',
      'Les bras ne soulèvent pas et le dos reste plat. Ce n’est pas un squat.'
    ],
    'v': 4,
    'en': 'Dumbbell swing',
    'sc': 18
  },
  'tenue_barre': {
    'g': 123,
    'alt': [
      'pince_disque',
      'suspension',
      'gripper',
      'gripper_mach',
      'suspension_active',
      'doigts'
    ],
    'n': 'Tenue de barre',
    'c': 'barre',
    'p': ['avant_bras'],
    's': [],
    'o': [6],
    't': [
      'Prends la barre dans un rack à mi-cuisse et tiens-la, épaules basses.',
      'Serre sans relâcher et respire normalement.',
      'Arrête avant que la charge t’échappe, pieds hors de sa trajectoire.'
    ],
    'd': 1,
    'ms': 'charge_duree',
    'v': 4,
    'en': 'Barbell hold',
    'sc': 7
  },
  'crucifix': {
    'g': 92,
    'alt': ['jumping_jack', 'lat_mach', 'ohp'],
    'n': 'Tenue en croix',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['delt_ant', 'trap'],
    'o': [38],
    't': [
      'Bras tendus à l’horizontale, une charge légère dans chaque main.',
      'Tiens la position, épaules basses.',
      'Arrête quand les bras descendent, sans te cambrer.'
    ],
    'd': 1,
    'ms': 'charge_duree',
    'v': 4,
    'en': 'Crucifix hold',
    'sc': 23
  },
  'thruster_landmine': {
    'g': 163,
    'alt': [
      'thruster',
      'thruster_halt',
      'thruster_kb',
      'thruster_sac',
      'squat_curl_press',
      'push_press'
    ],
    'n': 'Thruster landmine',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [42],
    't': [
      'Bout de la barre à deux mains, poussée vers l’avant et le haut.',
      'Remonte vite du squat et utilise cet élan pour pousser la barre vers l’avant et le haut.',
      'Garde les coudes hauts en bas et les talons au sol.'
    ],
    'v': 4,
    'en': 'Landmine thruster',
    'sc': 7
  },
  'thruster_sac': {
    'g': 163,
    'alt': [
      'thruster',
      'thruster_halt',
      'thruster_kb',
      'thruster_landmine',
      'squat_curl_press',
      'push_press'
    ],
    'n': 'Thruster sandbag',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'delt_ant'],
    's': ['triceps', 'abdos'],
    'o': [62],
    't': [
      'Sac serré contre la poitrine, prises solides.',
      'Remonte vite du squat et utilise cet élan pour pousser au-dessus de la tête.',
      'Garde les coudes hauts en bas et les talons au sol.'
    ],
    'v': 4,
    'en': 'Sandbag thruster',
    'sc': 22
  },
  'bras_tendus_elas': {
    'g': 165,
    'alt': [
      'bras_tendus',
      'bras_tendus_corde',
      'pullover_mach',
      'pullover_halt',
      'pullover_ez',
      'pullover_barre'
    ],
    'n': 'Tirage bras tendus élastique',
    'c': 'elastique',
    'p': ['dos'],
    's': ['triceps', 'delt_post'],
    'o': [31],
    't': [
      'Élastique fixé en hauteur, recule jusqu’à le sentir tendu.',
      'Descends les mains jusqu’aux cuisses en arc de cercle, puis remonte à hauteur du visage.',
      'Garde les coudes presque tendus : sinon les triceps prennent le relais.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band straight-arm pulldown'
  },
  'planche_tire': {
    'g': 70,
    'alt': [
      'planche_epaules',
      'planche',
      'planche_ballon',
      'planche_scie',
      'roue',
      'genoux_susp'
    ],
    'n': 'Tirage de charge en planche',
    'c': 'kb',
    'p': ['abdos'],
    's': ['obliques', 'dos'],
    'o': [40],
    't': [
      'Bras tendus, passe la charge sous toi d’une main à l’autre.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 4,
    'en': 'Plank drag',
    'sc': 16
  },
  'clean_high_pull': {
    'g': 166,
    'alt': [
      'sdhp_kb',
      'sdhp',
      'clean_pull',
      'high_pull_mach',
      'snatch_kb',
      'snatch_halt'
    ],
    'n': 'Tirage haut',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'trap'],
    's': ['delt_lat', 'quadris', 'lombaires'],
    'o': [6],
    't': [
      'Prise d’épaulé, mains juste à l’extérieur des jambes.',
      'Pousse le sol, accélère après les genoux, étends les hanches, puis monte les coudes haut sur les côtés.',
      'Garde les bras tendus jusqu’à l’extension complète.'
    ],
    'v': 4,
    'en': 'High pull',
    'sc': 7
  },
  'tirage_h_debout': {
    'g': 167,
    'alt': [
      'tirage_h_elas',
      'tirage_h',
      'austr',
      'austr_trx',
      'rowing_mach_md',
      'rowing_mach_mp'
    ],
    'n': 'Tirage horizontal debout à la poulie',
    'c': 'machine',
    'p': ['dos', 'trap'],
    's': ['delt_post', 'biceps'],
    'o': [55],
    't': [
      'Poulie à hauteur de ventre, genoux souples, poids sur les talons.',
      'Tire vers le ventre en sortant la poitrine, puis laisse les épaules avancer un peu au retour.',
      'Ne balance pas le buste d’avant en arrière.'
    ],
    'v': 4,
    'en': 'Standing cable row',
    'sc': 2
  },
  'tirage_h_supi': {
    'g': 167,
    'alt': [
      'tirage_h_elas',
      'rowing_halt',
      'tirage_h',
      'rowing_high_md',
      'rowing_elas',
      'rowing_barre'
    ],
    'n': 'Tirage horizontal prise supination',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap'],
    'o': [55],
    't': [
      'Paumes vers le haut, coudes serrés, tire vers le nombril.',
      'Tire vers le ventre en sortant la poitrine, puis laisse les épaules avancer un peu au retour.',
      'Ne balance pas le buste d’avant en arrière.'
    ],
    'v': 4,
    'en': 'Underhand seated cable row',
    'sc': 2
  },
  'tirage_h_corde': {
    'g': 167,
    'alt': [
      'tirage_h_large',
      'tirage_h_elas',
      'face_pull_elas',
      'tirage_h',
      'row',
      'uprightpenche'
    ],
    'n': 'Tirage horizontal à la corde vers le cou',
    'c': 'machine',
    'p': ['delt_post', 'trap'],
    's': ['biceps', 'dos'],
    'o': [55],
    't': [
      'Corde sur la poulie basse, assis, buste droit.',
      'Tire vers le haut de la poitrine, coudes hauts, puis allonge les bras.',
      'Charge plus légère qu’en tirage classique, sans balancer.'
    ],
    'v': 4,
    'en': 'Rope row to neck',
    'sc': 2
  },
  'tirage_nuque': {
    'g': 168,
    'alt': [
      'tirage_elas',
      'tirage_mach_md',
      'tirage_mach_mp',
      'neut_lat',
      'tract_large',
      'tract_lat'
    ],
    'n': 'Tirage nuque',
    'c': 'machine',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post'],
    'o': [55],
    't': [
      'Assis, cuisses calées, prise large, tête droite.',
      'Descends la barre jusqu’à hauteur des oreilles, puis remonte bras tendus.',
      'Seulement avec des épaules souples. Le tirage devant convient à presque tout le monde.'
    ],
    'v': 4,
    'en': 'Behind-the-neck pulldown',
    'sc': 2
  },
  'face_pull_trx': {
    'g': 58,
    'alt': [
      'face_pull',
      'face_pull_elas',
      'row',
      'uprightpenche',
      'tirage_h_large'
    ],
    'n': 'Tirage visage en suspension',
    'c': 'lest',
    'p': ['delt_post', 'trap'],
    's': ['coiffe', 'biceps'],
    'o': [63],
    't': [
      'Corps droit incliné en arrière, amène les mains de chaque côté du front.',
      'Tire vers le visage en écartant les mains, coudes à hauteur d’épaules.',
      'Corps gainé : avance les pieds pour durcir, recule-les pour alléger.'
    ],
    'v': 4,
    'en': 'Suspension face pull'
  },
  'mob_torsion': {
    'g': 95,
    'alt': ['mob_enfant', 'mob_chat'],
    'n': 'Torsion au sol',
    'c': 'lest',
    'p': ['obliques', 'lombaires'],
    's': ['fessiers'],
    'o': [27],
    't': [
      'Sur le dos, bras en croix, laisse les genoux tomber d’un côté, épaules au sol.',
      'Bouge lentement au rythme de la respiration.',
      'Reste dans une amplitude confortable.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 4,
    'en': 'Supine spinal twist',
    'ct': 'un_cote'
  },
  'atr_epaule_tape': {
    'g': 5,
    'alt': [
      'atr',
      'atr_pirouette',
      'atr_anneaux',
      'press_epaules',
      'press_flechi',
      'pl_anneaux'
    ],
    'n': 'Touches d’épaules en équilibre',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27, 49],
    't': [
      'Contre le mur, passe le poids d’un côté puis touche l’épaule opposée.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'v': 4,
    'en': 'Handstand shoulder taps'
  },
  'planche_ballon': {
    'g': 70,
    'alt': [
      'planche_epaules',
      'planche_scie',
      'planche',
      'planche_tire',
      'roue',
      'planche_trx'
    ],
    'n': 'Touiller le ballon',
    'c': 'lest',
    'p': ['abdos'],
    's': ['obliques', 'delt_ant'],
    'o': [69],
    't': [
      'Avant-bras sur le ballon, dessine de petits cercles.',
      'Serre ventre et fessiers, corps droit, et respire.',
      'Arrête dès que le bas du dos se creuse.'
    ],
    'v': 4,
    'en': 'Stir the pot'
  },
  'kb_tour': {
    'g': 81,
    'alt': ['kb_huit'],
    'n': 'Tour de taille kettlebell',
    'c': 'kb',
    'p': ['abdos', 'avant_bras'],
    's': ['fessiers', 'ischios'],
    'o': [40],
    't': [
      'Debout, fais tourner la kettlebell autour de la taille.',
      'Passe la charge d’une main à l’autre sans à-coup.',
      'Dos plat, regarde devant toi.'
    ],
    'v': 4,
    'en': 'Kettlebell around the body',
    'sc': 16
  },
  'around_world': {
    'g': 47,
    'alt': [
      'front_disque',
      'frontales',
      'front_barre',
      'front_poulie',
      'croise_bas',
      'bus_driver'
    ],
    'n': 'Tours complets avec haltères',
    'c': 'haltere',
    'p': ['pec', 'delt_ant'],
    's': ['delt_lat'],
    'o': [38, 2],
    't': [
      'Couché sur un banc, haltères très légers près des hanches, paumes vers le haut.',
      'Dessine un grand arc sur les côtés jusqu’au-dessus de la tête, puis reviens.',
      'Garde les coudes souples et arrête si l’épaule accroche.'
    ],
    'v': 4,
    'en': 'Around the world',
    'sc': 23
  },
  'austr_uni': {
    'g': 170,
    'alt': [
      'austr_archer',
      'austr_anneaux',
      'austr_trx',
      'austr',
      'austr_pieds',
      'tbar'
    ],
    'n': 'Traction australienne à un bras',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [9],
    't': [
      'Pieds écartés, un bras tire, empêche le buste de tourner.',
      'Tire la poitrine vers la barre, serre les omoplates, redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'u': 1,
    'v': 4,
    'en': 'One-arm inverted row',
    'ct': 'un_cote'
  },
  'tract_360': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Traction avec tour complet',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Très avancé : traction explosive, tour complet du corps, reprise de la barre. Tapis et surveillance.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': '360 pull-up'
  },
  'tract_uni': {
    'g': 169,
    'alt': [
      'tract_archer',
      'tract_uni_ass',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Traction à un bras',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Une main sur la barre, corps gainé. Peu de reps et beaucoup de repos pour ménager les coudes.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'u': 1,
    'v': 4,
    'en': 'One-arm pull-up',
    'ct': 'un_cote',
    'sc': 15
  },
  'tract_uni_ass': {
    'g': 169,
    'alt': [
      'tract_archer',
      'tract_uni',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Traction à un bras assistée',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9, 31],
    't': [
      'Une main sur la barre, l’autre sur un élastique ou une serviette plus bas.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Assisted one-arm pull-up',
    'ct': 'un_cote'
  },
  'tract_sternum': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_ass',
      'tract_anneaux',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions au sternum',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Penche-toi en arrière et amène le bas de la poitrine à la barre.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Sternum pull-up',
    'sc': 15
  },
  'austr_archer': {
    'g': 170,
    'alt': [
      'austr_uni',
      'austr',
      'austr_trx',
      'austr_anneaux',
      'tbar',
      'austr_table'
    ],
    'n': 'Tractions australiennes archer',
    'c': 'lest',
    'p': ['dos', 'trap'],
    's': ['biceps', 'delt_post'],
    'o': [1],
    't': [
      'Une main dans chaque anneau. Un bras tire pendant que l’autre reste tendu et s’écarte.',
      'Amène la poitrine vers l’anneau du bras qui tire, puis redescends bras tendus.',
      'Garde le corps droit, bassin haut.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Archer row'
  },
  'tract_claquee': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions claquées',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Tire très fort, frappe dans les mains, reprends la barre bras légèrement pliés.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Clapping pull-up'
  },
  'tract_commando': {
    'g': 169,
    'alt': [
      'tractions',
      'tract_anneaux',
      'tract_ass',
      'neutres',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions commando',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Dans l’axe de la barre, mains l’une devant l’autre.',
      'Monte en passant la tête d’un côté de la barre, redescends bras tendus, puis change de côté.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Commando pull-up',
    'sc': 15
  },
  'fl_rowing': {
    'g': 67,
    'alt': [
      'fl_montee',
      'fl_ecart',
      'fl_victorian',
      'planche_inversee_fig',
      'appui_bascule'
    ],
    'n': 'Tractions en front lever',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'abdos', 'trap'],
    'o': [9],
    't': [
      'Installe-toi en front lever, groupé au début.',
      'Tire la barre vers le ventre, puis retends les bras.',
      'Garde le corps à l’horizontale à chaque reps.'
    ],
    'v': 4,
    'en': 'Front lever pull-up'
  },
  'tract_haute': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions explosives hautes',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Tire le plus vite possible, barre au niveau du ventre.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'High pull-up'
  },
  'tract_typewriter': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_anneaux',
      'tract_ass',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions machine à écrire',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Mains très larges, paumes vers l’avant.',
      'Monte menton à hauteur de barre, déplace-toi d’une main à l’autre, puis redescends.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Typewriter pull-up',
    'sc': 15
  },
  'tract_nuque': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_ass',
      'tract_anneaux',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions nuque',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Seulement avec des épaules souples, sans pousser la tête vers l’avant.',
      'Tire les coudes vers le bas jusqu’à amener la barre derrière la tête, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Behind-the-neck pull-up',
    'sc': 15
  },
  'tract_mixte': {
    'g': 169,
    'alt': [
      'tractions',
      'tract_anneaux',
      'tract_ass',
      'neutres',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions prise mixte',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Une paume vers toi, l’autre vers l’avant. Change à chaque série.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Mixed-grip pull-up',
    'sc': 15
  },
  'tract_serree': {
    'g': 169,
    'alt': [
      'tract_ass',
      'tractions',
      'tract_anneaux',
      'neutres',
      'neut_lat',
      'tract_lat'
    ],
    'n': 'Tractions prise serrée',
    'c': 'lest',
    'p': ['dos'],
    's': ['biceps', 'trap', 'delt_post', 'avant_bras'],
    'o': [9],
    't': [
      'Mains presque côte à côte, paumes vers l’avant.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Close-grip pull-up',
    'sc': 15
  },
  'tract_serviette': {
    'g': 169,
    'alt': [
      'tract_large',
      'tract_poitrine',
      'tract_ass',
      'tract_anneaux',
      'tract_lat',
      'corde'
    ],
    'n': 'Tractions à la serviette',
    'c': 'lest',
    'p': ['dos'],
    's': ['avant_bras', 'biceps'],
    'o': [9, 64],
    't': [
      'Une serviette solide sur la barre, une main sur chaque bout.',
      'Abaisse les épaules, tire les coudes vers les côtes, puis redescends bras tendus.',
      'Contrôle la descente et ne tire pas le menton en avant pour finir.'
    ],
    'v': 4,
    'en': 'Towel pull-up',
    'sc': 15
  },
  'mu_transition': {
    'g': 106,
    'alt': ['mu_barre_kip', 'mu_elas', 'appui_anneaux', 'appui', 'appui_rto'],
    'n': 'Transition basse aux anneaux',
    'c': 'lest',
    'p': ['dos', 'pec', 'triceps'],
    's': ['biceps', 'delt_ant', 'abdos'],
    'o': [1],
    't': [
      'Anneaux bas, pieds au sol : répète le passage de la traction au dips.',
      'Tire haut, passe les coudes au-dessus des mains, puis pousse bras tendus.',
      'Avant d’essayer : environ 8 tractions et 8 dips stricts propres.'
    ],
    'v': 4,
    'en': 'Low ring transition'
  },
  'corde_triple': {
    'g': 144,
    'alt': [
      'corde_double',
      'corde_croise',
      'course',
      'tapis',
      'tapis_incl',
      'navette'
    ],
    'n': 'Triples sauts',
    'c': 'lest',
    'p': ['mollets'],
    's': ['avant_bras', 'delt_ant'],
    'o': [26],
    't': [
      'Trois tours par saut. Enchaîne d’abord les doubles facilement.',
      'Saute bas, sur l’avant du pied, en tournant avec les poignets.',
      'Coudes près du corps, corde à la bonne taille : poignées aux aisselles.'
    ],
    'v': 4,
    'en': 'Triple-under'
  },
  'vsit': {
    'g': 51,
    'alt': [
      'lsit',
      'lsit_anneaux',
      'lsit_suspendu',
      'lsit_groupe',
      'lsit_sol',
      'lsit_ecart'
    ],
    'n': 'V-sit',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [27],
    't': [
      'Mains au sol près des hanches, jambes tendues. Souplesse des ischios indispensable.',
      'Pousse les épaules vers le bas, monte les pieds à hauteur de la tête ou plus haut, puis tiens.',
      'Plie un peu les genoux si l’arrière des cuisses tire trop.'
    ],
    'd': 1,
    'v': 4,
    'en': 'V-sit'
  },
  'vsquat_inverse': {
    'g': 74,
    'alt': [
      'hack',
      'goblet',
      'goblet_kb',
      'squat_sm',
      'hack_inverse',
      'air_squat'
    ],
    'n': 'V-squat face au dossier',
    'c': 'disques',
    'p': ['fessiers', 'ischios', 'quadris'],
    's': [],
    'o': [45],
    't': [
      'Face à la machine, épaules sous les coussins.',
      'Laisse les hanches partir en arrière, puis repousse la plateforme.',
      'Garde le dos plat et tout le pied en appui.'
    ],
    'v': 4,
    'en': 'Reverse V-squat',
    'sc': 12
  },
  'vacuum': {
    'g': 173,
    'alt': [
      'planche',
      'planche_haute',
      'crunch_mach',
      'crunch_poulie',
      'roue',
      'planche_trx'
    ],
    'n': 'Vacuum abdominal',
    'c': 'lest',
    'p': ['abdos'],
    's': [],
    'o': [27],
    't': [
      'Debout, à quatre pattes ou allongé, genoux pliés.',
      'Vide l’air, rentre le nombril et tiens 10 à 20 secondes.',
      'À jeun de préférence. Évite-le en cas de grossesse ou d’hypertension.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Stomach vacuum'
  },
  'fl_victorian': {
    'g': 67,
    'alt': [
      'planche_inversee_fig',
      'fl_ecart',
      'fl_full',
      'mu_anneaux_kip',
      'mu_anneaux'
    ],
    'n': 'Victorienne',
    'c': 'lest',
    'p': ['dos', 'triceps'],
    's': ['abdos', 'delt_post', 'trap'],
    'o': [1],
    't': [
      'Corps à l’horizontale, bras le long du corps sur les anneaux. Réservé au très haut niveau.',
      'Tire les épaules vers le bas, bras tendus, ventre et fessiers serrés.',
      'Reviens à une version plus facile dès que le bassin tombe.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Victorian'
  },
  'bus_driver': {
    'g': 47,
    'alt': [
      'front_barre',
      'front_poulie',
      'front_disque',
      'front_corde',
      'front_elas',
      'frontales'
    ],
    'n': 'Volant avec disque',
    'c': 'total',
    'p': ['delt_ant'],
    's': ['delt_lat', 'avant_bras'],
    'o': [28],
    't': [
      'Tiens un disque à deux mains devant toi, bras presque tendus.',
      'Tourne-le d’un quart de tour d’un côté, puis de l’autre.',
      'Garde les bras à hauteur d’épaules sans te cambrer.'
    ],
    'v': 4,
    'en': 'Plate steering wheel',
    'sc': 20
  },
  'ecarte_sol': {
    'g': 46,
    'alt': [
      'ecarte_halt',
      'ecarte_poulie',
      'croise_haut',
      'pecdeck',
      'croise_elas',
      'pecdeck_md'
    ],
    'n': 'Écarté au sol haltères',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [38],
    't': [
      'Le sol arrête les bras : pose-les doucement, sans t’y reposer.',
      'Ouvre les bras jusqu’à les poser au sol, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 4,
    'en': 'Dumbbell floor fly',
    'sc': 23
  },
  'ecarte_anneaux': {
    'g': 46,
    'alt': [
      'ecarte_incl',
      'ecarte_trx',
      'ecarte_incl_poulie',
      'ecarte_halt',
      'ecarte_poulie',
      'pecdeck'
    ],
    'n': 'Écarté aux anneaux',
    'c': 'lest',
    'p': ['pec', 'delt_ant'],
    's': ['abdos', 'biceps'],
    'o': [1],
    't': [
      'Commence à genoux ou anneaux hauts, coudes un peu fléchis, et ouvre seulement ce que tu contrôles.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 4,
    'en': 'Ring fly',
    'sc': 15
  },
  'ecarte_decl': {
    'g': 46,
    'alt': [
      'ecarte_halt',
      'ecarte_poulie',
      'ecarte_trx',
      'croise_haut',
      'pecdeck',
      'ecarte_sol'
    ],
    'n': 'Écarté décliné haltères',
    'c': 'haltere',
    'p': ['pec'],
    's': ['delt_ant'],
    'o': [38, 3],
    't': [
      'Cale les jambes, prends léger et arrête-toi à hauteur du buste.',
      'Ouvre les bras jusqu’à sentir l’étirement de la poitrine, puis referme en arc de cercle.',
      'Garde l’angle des coudes fixe : s’il se ferme, tu passes en développé.'
    ],
    'v': 4,
    'en': 'Decline dumbbell fly',
    'sc': 23
  },
  'echelle': {
    'g': 2,
    'alt': [
      'course',
      'corde_simple',
      'tapis',
      'navette',
      'tapis_marche',
      'ruck'
    ],
    'n': 'Échelle de rythme',
    'c': 'lest',
    'p': ['mollets', 'quadris'],
    's': ['moyen_fessier', 'fessiers'],
    'o': [30],
    't': [
      'Commence par un pied par case, regarde devant toi.',
      'Appuis rapides et légers, sur l’avant du pied.',
      'Reste bas, genoux souples, sol non glissant.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Agility ladder'
  },
  'lat_incline': {
    'g': 48,
    'alt': [
      'lat_poulie',
      'lat_mach',
      'laterales',
      'lat_elas',
      'lat_mach_md',
      'lat_assis'
    ],
    'n': 'Élévation latérale couché sur banc incliné',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [37, 4],
    't': [
      'Couché sur le côté contre un banc incliné, haltère dans la main du dessus.',
      'Monte le bras jusqu’à le sentir au-dessus de l’épaule, puis redescends lentement.',
      'Charge légère, épaule loin de l’oreille.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Lying incline lateral raise',
    'ct': 'un_cote',
    'sc': 18
  },
  'lat_penche': {
    'g': 48,
    'alt': [
      'lat_poulie',
      'lat_mach',
      'laterales',
      'lat_elas',
      'lat_mach_md',
      'lat_assis'
    ],
    'n': 'Élévation latérale incliné, main accrochée',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [37],
    't': [
      'Tiens un montant et penche-toi sur le côté : la charge agit plus tôt.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Leaning lateral raise',
    'ct': 'un_cote',
    'sc': 18
  },
  'lat_plan_scap': {
    'g': 48,
    'alt': [
      'lat_mach',
      'lat_poulie',
      'laterales',
      'lat_elas',
      'lat_mach_md',
      'lat_assis'
    ],
    'n': 'Élévations dans le plan de l’omoplate',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['trap', 'coiffe'],
    'o': [38],
    't': [
      'Lève les bras en V, à 30° devant toi, pouces vers le haut.',
      'Monte les coudes jusqu’à hauteur d’épaules, puis redescends lentement.',
      'Si tu balances le buste ou hausses les épaules, allège.'
    ],
    'v': 4,
    'en': 'Scaption raise',
    'ct': 'libre',
    'sc': 23
  },
  'frontales_ez': {
    'g': 47,
    'alt': [
      'front_barre',
      'front_disque',
      'front_poulie',
      'front_corde',
      'front_elas',
      'bus_driver'
    ],
    'n': 'Élévations frontales barre EZ',
    'c': 'total',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [8],
    't': [
      'Prise sur les parties inclinées, paumes vers le bas.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 4,
    'en': 'EZ-bar front raise'
  },
  'front_incline': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_barre',
      'front_poulie',
      'front_corde',
      'front_elas',
      'bus_driver'
    ],
    'n': 'Élévations frontales sur banc incliné',
    'c': 'haltere',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [38, 4],
    't': [
      'Dos sur un banc incliné, bras pendants. L’étirement est plus fort, prends léger.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 4,
    'en': 'Incline front raise',
    'ct': 'libre',
    'sc': 23
  },
  'front_corde': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_barre',
      'front_elas',
      'front_poulie',
      'bus_driver',
      'front_incline'
    ],
    'n': 'Élévations frontales à la corde entre les jambes',
    'c': 'machine',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [55],
    't': [
      'Enjambe le câble et monte les deux bouts de la corde ensemble.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'v': 4,
    'en': 'Rope front raise',
    'sc': 2
  },
  'front_elas': {
    'g': 47,
    'alt': [
      'front_disque',
      'front_barre',
      'front_poulie',
      'front_corde',
      'bus_driver',
      'front_incline'
    ],
    'n': 'Élévations frontales élastique',
    'c': 'elastique',
    'p': ['delt_ant'],
    's': ['pec', 'delt_lat'],
    'o': [31],
    't': [
      'Debout sur l’élastique, pieds écartés pour régler la tension.',
      'Monte jusqu’à hauteur des yeux, marque un court arrêt, puis freine la descente.',
      'Ne te penche pas en arrière pour lancer la charge.'
    ],
    'ms': 'elastique_reps',
    'v': 4,
    'en': 'Band front raise',
    'ct': 'libre'
  },
  'lat_partielles': {
    'g': 48,
    'alt': [
      'lat_mach',
      'lat_poulie',
      'laterales',
      'lat_elas',
      'lat_mach_md',
      'lat_assis'
    ],
    'n': 'Élévations latérales partielles',
    'c': 'haltere',
    'p': ['delt_lat'],
    's': ['trap'],
    'o': [38],
    't': [
      'Haltères le long du corps, coudes à peine pliés.',
      'Monte seulement jusqu’à mi-hauteur, puis redescends en contrôlant.',
      'Amplitude courte ne veut pas dire élan : garde le buste fixe.'
    ],
    'v': 4,
    'en': 'Lateral raise partials',
    'ct': 'libre',
    'sc': 23
  },
  'clean_blocs': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé depuis des blocs',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6, 16],
    't': [
      'Barre sur des blocs à hauteur de genou ou de cuisse, stables et égaux.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 4,
    'en': 'Block clean',
    'sc': 7
  },
  'split_clean': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé en fente',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Reçois la barre un pied devant, un pied derrière, puis ramène les pieds.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 4,
    'en': 'Split clean',
    'sc': 7
  },
  'muscle_clean': {
    'g': 50,
    'alt': [
      'clean',
      'power_clean',
      'clean_kb2',
      'clean_sac',
      'clean_halt',
      'clean_kb'
    ],
    'n': 'Épaulé en force',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [6],
    't': [
      'Sans replier les jambes : l’extension et les bras suffisent. Barre légère.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'v': 4,
    'en': 'Muscle clean',
    'sc': 7
  },
  'clean_press_log': {
    'g': 49,
    'alt': [
      'clean_jerk',
      'hang_clean_jerk',
      'long_cycle',
      'clean_jerk_kb',
      'clean_jerk_halt',
      'gto_disque'
    ],
    'n': 'Épaulé et développé à la bûche',
    'c': 'total',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [43],
    't': [
      'Roule la bûche sur les cuisses puis sur la poitrine, et pousse.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 4,
    'en': 'Log clean and press',
    'sc': 7
  },
  'hang_clean_jerk': {
    'g': 49,
    'alt': [
      'clean_jerk',
      'long_cycle',
      'clean_jerk_kb',
      'clean_jerk_halt',
      'clean_press',
      'gto_disque'
    ],
    'n': 'Épaulé suspendu et jeté',
    'c': 'barre',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [6],
    't': [
      'Pars barre aux cuisses, sans repasser par le sol entre l’épaulé et le jeté.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 4,
    'en': 'Hang clean and jerk',
    'sc': 7
  },
  'hang_clean_kb': {
    'g': 50,
    'alt': [
      'clean_halt',
      'clean',
      'power_clean',
      'clean_kb',
      'clean_halt_debout',
      'clean_med'
    ],
    'n': 'Épaulé suspendu kettlebell',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'ischios', 'trap'],
    's': ['lombaires', 'delt_ant', 'abdos', 'mollets'],
    'o': [40],
    't': [
      'Balance la kettlebell entre les jambes sans la poser au sol.',
      'Pousse le sol, étends complètement les hanches, puis passe vite les coudes sous la charge.',
      'Ne tire pas avec les bras trop tôt et garde la charge près du corps.'
    ],
    'u': 1,
    'v': 4,
    'en': 'Kettlebell hang clean',
    'ct': 'un_cote',
    'sc': 16
  },
  'long_cycle': {
    'g': 49,
    'alt': [
      'clean_jerk',
      'hang_clean_jerk',
      'clean_jerk_halt',
      'clean_jerk_kb',
      'gto_disque',
      'thruster_halt'
    ],
    'n': 'Épaulé-jeté deux kettlebells',
    'c': 'kb',
    'p': ['quadris', 'fessiers', 'delt_ant', 'trap'],
    's': ['ischios', 'triceps', 'lombaires', 'abdos'],
    'o': [41],
    't': [
      'Deux kettlebells, repose-les en balancier entre chaque répétition. Trouve ton rythme.',
      'Amène la charge aux épaules, stabilise-toi, puis pousse-la au-dessus de la tête.',
      'Respire et replace les pieds entre les deux temps.'
    ],
    'v': 4,
    'en': 'Kettlebell long cycle',
    'sc': 24
  },
  'lsit_ecart': {
    'g': 51,
    'alt': [
      'lsit',
      'lsit_anneaux',
      'lsit_suspendu',
      'lsit_groupe',
      'lsit_sol',
      'vsit'
    ],
    'n': 'Équerre jambes écartées',
    'c': 'lest',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['triceps', 'quadris'],
    'o': [27],
    't': [
      'Mains devant toi entre les jambes écartées, penche-toi un peu.',
      'Pousse les épaules vers le bas et tiens les jambes à l’horizontale.',
      'Si le dos s’arrondit trop, replie un peu les genoux.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Straddle L-sit'
  },
  'press_epaules': {
    'g': 102,
    'alt': [
      'press_carpe',
      'press_ecart',
      'press_flechi',
      'skin_cat',
      'skin_cat_an',
      'pl_anneaux'
    ],
    'n': 'Équerre vers appui renversé sur les épaules',
    'c': 'lest',
    'p': ['delt_ant'],
    's': ['delt_lat', 'trap', 'abdos', 'flechisseurs_hanche'],
    'o': [14],
    't': [
      'Depuis l’équerre, roule vers l’avant et pose les épaules sur les barres, coudes ouverts.',
      'Monte les hanches au-dessus des épaules, puis déplie les jambes vers le haut.',
      'Garde les coudes ouverts pour ne pas glisser entre les barres.'
    ],
    'v': 4,
    'en': 'L-sit to shoulder stand'
  },
  'atr_anneaux': {
    'g': 5,
    'alt': ['atr', 'atr_cambre', 'pl_anneaux', 'press_flechi', 'press_epaules'],
    'n': 'Équilibre aux anneaux',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [1],
    't': [
      'Bras ou pieds contre les sangles au début, anneaux tournés vers l’extérieur.',
      'Pousse vers le bas, bras tendus, corps gainé, et empêche les anneaux de s’écarter.',
      'Maîtrise d’abord l’équilibre au sol et garde un tapis dessous.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Ring handstand'
  },
  'atr_flechi': {
    'g': 5,
    'alt': [
      'atr_anneaux',
      'atr',
      'atr_cambre',
      'pl_anneaux',
      'press_flechi',
      'press_epaules'
    ],
    'n': 'Équilibre bras fléchis à 90°',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Bras pliés à angle droit, corps penché vers l’horizontale.',
      'Pousse le sol, coudes à angle droit, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Bent-arm 90-degree hold'
  },
  'atr_cambre': {
    'g': 5,
    'alt': [
      'atr_anneaux',
      'atr',
      'atr_flechi',
      'pl_anneaux',
      'press_flechi',
      'press_epaules'
    ],
    'n': 'Équilibre cambré',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Avance la poitrine et laisse les jambes partir derrière. Épaules et dos souples nécessaires.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Hollowback handstand'
  },
  'balance_ar': {
    'g': 8,
    'alt': ['balance_av', 'equilibre_planche'],
    'n': 'Équilibre jambe tenue derrière',
    'c': 'lest',
    'p': ['moyen_fessier', 'fessiers'],
    's': ['ischios', 'abdos'],
    'o': [27],
    't': [
      'Une jambe tendue levée derrière, buste penché, bras écartés.',
      'Fixe un point et tiens, genou d’appui souple.',
      'Garde le bassin stable, main près d’un appui au début.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Back scale',
    'ct': 'un_cote'
  },
  'balance_av': {
    'g': 8,
    'alt': ['balance_ar', 'equilibre_planche'],
    'n': 'Équilibre jambe tenue devant',
    'c': 'lest',
    'p': ['moyen_fessier', 'fessiers'],
    's': ['ischios', 'abdos'],
    'o': [27],
    't': [
      'Une jambe tendue levée devant toi, buste droit.',
      'Fixe un point et tiens, genou d’appui souple.',
      'Garde le bassin stable, main près d’un appui au début.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'Front scale',
    'ct': 'un_cote'
  },
  'atr_tete': {
    'g': 5,
    'alt': ['atr_dos', 'atr_ventre', 'press_epaules'],
    'n': 'Équilibre sur la tête',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Tête et mains en triangle, sur un tapis épais.',
      'Garde presque tout le poids sur les mains ou les avant-bras, monte les genoux puis les jambes.',
      'À éviter en cas de problème de cou ou de tension.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Headstand'
  },
  'equilibre_planche': {
    'g': 8,
    'alt': ['balance_ar', 'balance_av'],
    'n': 'Équilibre sur plateau instable',
    'c': 'lest',
    'p': ['moyen_fessier', 'fessiers'],
    's': ['ischios', 'abdos'],
    'o': [51],
    't': [
      'Pieds de chaque côté du plateau, garde les bords décollés du sol.',
      'Fixe un point et tiens, genou d’appui souple.',
      'Garde le bassin stable, main près d’un appui au début.'
    ],
    'd': 1,
    'v': 4,
    'en': 'Balance board stand'
  },
  'atr_uni': {
    'g': 5,
    'alt': [
      'atr_anneaux',
      'atr',
      'atr_cambre',
      'pl_anneaux',
      'press_flechi',
      'press_epaules'
    ],
    'n': 'Équilibre sur une main',
    'c': 'lest',
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos', 'avant_bras'],
    'o': [27],
    't': [
      'Déplace lentement le poids sur une main, jambes écartées. Très avancé.',
      'Pousse le sol, bras tendus, corps gainé, et corrige avec les doigts.',
      'Apprends d’abord à sortir : pivote sur le côté et repose les pieds.'
    ],
    'd': 1,
    'u': 1,
    'v': 4,
    'en': 'One-arm handstand',
    'ct': 'un_cote'
  },
  'mob_grenouille': {
    'g': 97,
    'alt': ['mob_papillon'],
    'n': 'Étirement de la grenouille',
    'c': 'lest',
    'p': ['adducteurs'],
    's': [],
    'o': [27],
    't': [
      'À quatre pattes, genoux larges, recule les hanches.',
      'Entre lentement dans la position et respire, 20 à 40 secondes.',
      'Étirement oui, douleur ou pincement non.'
    ],
    'd': 1,
    'z': 1,
    'v': 4,
    'en': 'Frog stretch'
  },
  'mob_triceps': {
    'g': 96,
    'alt': [],
    'n': 'Étirement des triceps',
    'c': 'lest',
    'p': ['triceps'],
    's': [],
    'o': [27],
    't': [
      'Coude vers le plafond, main dans le dos, l’autre main guide le coude.',
      'Mouvement lent, sans douleur, en respirant.',
      'Garde les côtes basses au lieu de te cambrer.'
    ],
    'd': 1,
    'u': 1,
    'z': 1,
    'v': 4,
    'en': 'Overhead triceps stretch',
    'ct': 'un_cote'
  },
  'couche_conv': {
    'g': 35,
    'alt': [
      'couche_md',
      'couche_h',
      'couche',
      'couche_mp',
      'incline_conv',
      'decline_conv'
    ],
    'n': 'Développé couché machine convergente',
    'c': 'disques',
    'p': ['pec'],
    's': ['delt_ant', 'triceps'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés et place le banc pour que les poignées arrivent à mi-poitrine.',
      'Pousse vers le haut : les poignées se rapprochent en suivant les rails. Redescends en 2 secondes.',
      'Garde les fesses et les épaules sur le banc, et pousse autant d’un bras que de l’autre.'
    ],
    'v': 3,
    'en': 'Iso-lateral chest press',
    'r': 'machine convergente convergente rails smith convergente bras indépendants à plat',
    'ct': 'libre',
    'sc': 12
  },
  'decline_conv': {
    'g': 36,
    'alt': [
      'decline_md',
      'decline_mp',
      'decline_halt',
      'decline_barre',
      'couche_conv',
      'couche_h'
    ],
    'n': 'Développé décliné machine convergente',
    'c': 'disques',
    'p': ['pec'],
    's': ['triceps', 'delt_ant'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés, cale les chevilles sous le boudin et place les poignées au bas de la poitrine.',
      'Pousse vers le haut : les poignées se rapprochent en suivant les rails. Redescends en 2 secondes.',
      'Garde les épaules sur le banc et ne reste pas longtemps tête en bas entre les séries.'
    ],
    'v': 3,
    'en': 'Iso-lateral decline press',
    'r': 'machine convergente convergente rails smith convergente bras indépendants',
    'ct': 'libre',
    'sc': 12
  },
  'incline_conv': {
    'g': 37,
    'alt': ['incline_md', 'incline_h', 'incline', 'incline_mp', 'ohp_conv'],
    'n': 'Développé incliné machine convergente',
    'c': 'disques',
    'p': ['pec', 'delt_ant'],
    's': ['triceps'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés et place le banc pour que les poignées arrivent au haut de la poitrine.',
      'Pousse vers le haut : les poignées se rapprochent en suivant les rails. Redescends en 2 secondes.',
      'Garde le dos collé au dossier au lieu de cambrer, et pousse autant d’un bras que de l’autre.'
    ],
    'v': 3,
    'en': 'Iso-lateral incline press',
    'r': 'machine convergente convergente rails smith convergente bras indépendants développé incliné machine convergente à un bras unilatéral',
    'ct': 'libre',
    'sc': 12
  },
  'ohp_conv': {
    'g': 38,
    'alt': ['ohp_md', 'ohp_sm', 'ohp_mp', 'ohp_ba', 'ohp_h', 'incline_conv'],
    'n': 'Développé épaules machine convergente',
    'c': 'disques',
    'p': ['delt_ant', 'delt_lat'],
    's': ['triceps', 'trap'],
    'o': [45],
    't': [
      'Charge le même poids des deux côtés, dossier presque droit, poignées juste au-dessus des épaules.',
      'Pousse au-dessus de la tête : les poignées se rapprochent en suivant les rails. Redescends à hauteur d’épaules.',
      'Garde le dos collé au dossier et serre le ventre pour ne pas te cambrer.'
    ],
    'v': 3,
    'en': 'Converging Smith shoulder press',
    'r': 'machine convergente convergente rails smith convergente bras indépendants',
    'ct': 'libre',
    'sc': 12
  },
  'iso_pull': {
    'g': 151,
    'alt': ['rack_pull', 'block_pull', 'deadlift'],
    'n': 'Tirage isométrique contre butées',
    'c': 'barre',
    'p': ['lombaires', 'trap', 'fessiers'],
    's': ['ischios', 'avant_bras', 'dos', 'quadris'],
    'o': [6, 57],
    't': [
      'Barre posée sur les butées du bas, deuxième paire de butées une dizaine de centimètres plus haut.',
      'Monte la barre jusqu’aux butées du haut, puis tire de toutes tes forces contre elles pendant 3 à 6 secondes.',
      'Mets la tension peu à peu, sans à-coup, et garde le dos plat.'
    ],
    'd': 1,
    'v': 3,
    'en': 'Isometric pin pull',
    'r': 'tirage sur butées isométrique pin pull',
    'sc': 7
  },
  'vup_disque': {
    'g': 174,
    'alt': [
      'vup_kb',
      'vup_halt',
      'vup',
      'vup_groupe_disque',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille disque',
    'c': 'total',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [28],
    't': [
      'Couché, corps tendu, tiens le disque à deux mains derrière la tête, sans le poser.',
      'Monte ensemble le buste et les jambes tendues, amène le disque vers tes pieds, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Weight plate V-up',
    'r': 'lesté plaque',
    'sc': 20
  },
  'vup_kb': {
    'g': 174,
    'alt': [
      'vup_disque',
      'vup_halt',
      'vup',
      'vup_groupe_kb',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille kettlebell',
    'c': 'kb',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [40],
    't': [
      'Couché, corps tendu, tiens la kettlebell à deux mains derrière la tête, sans la poser.',
      'Monte ensemble le buste et les jambes tendues, amène la kettlebell vers tes pieds, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Kettlebell V-up',
    'r': 'lesté KB',
    'sc': 16
  },
  'vup_halt': {
    'g': 174,
    'alt': [
      'vup_disque',
      'vup_kb',
      'vup',
      'vup_groupe_halt',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille haltère',
    'c': 'haltere',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [37],
    't': [
      'Couché, corps tendu, tiens l’haltère à deux mains derrière la tête, sans le poser.',
      'Monte ensemble le buste et les jambes tendues, amène l’haltère vers tes pieds, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Dumbbell V-up',
    'r': 'lesté',
    'sc': 18
  },
  'vup_groupe_disque': {
    'g': 174,
    'alt': [
      'vup_groupe_kb',
      'vup_groupe_halt',
      'vup_groupe',
      'vup_disque',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille groupé disque',
    'c': 'total',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [28],
    't': [
      'Couché, corps tendu, tiens le disque à deux mains derrière la tête, sans le poser.',
      'Monte ensemble le buste et les genoux, amène le disque au-dessus des genoux, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Weight plate tuck-up',
    'r': 'lesté plaque',
    'sc': 20
  },
  'vup_groupe_kb': {
    'g': 174,
    'alt': [
      'vup_groupe_disque',
      'vup_groupe_halt',
      'vup_groupe',
      'vup_kb',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille groupé kettlebell',
    'c': 'kb',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [40],
    't': [
      'Couché, corps tendu, tiens la kettlebell à deux mains derrière la tête, sans la poser.',
      'Monte ensemble le buste et les genoux, amène la kettlebell au-dessus des genoux, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Kettlebell tuck-up',
    'r': 'lesté KB',
    'sc': 16
  },
  'vup_groupe_halt': {
    'g': 174,
    'alt': [
      'vup_groupe_disque',
      'vup_groupe_kb',
      'vup_groupe',
      'vup_halt',
      'situp_leste',
      'crunch_leste'
    ],
    'n': 'Portefeuille groupé haltère',
    'c': 'haltere',
    'p': ['abdos', 'flechisseurs_hanche'],
    's': ['obliques'],
    'o': [37],
    't': [
      'Couché, corps tendu, tiens l’haltère à deux mains derrière la tête, sans le poser.',
      'Monte ensemble le buste et les genoux, amène l’haltère au-dessus des genoux, puis redescends en freinant.',
      'Commence léger, et passe sans charge si le bas du dos se creuse.'
    ],
    'v': 3,
    'en': 'Dumbbell tuck-up',
    'r': 'lesté',
    'sc': 18
  },
  'dips_banc_pieds': {
    'g': 43,
    'alt': [
      'dips_banc',
      'dips_mach',
      'dips_mach_md',
      'dips',
      'dips_ass',
      'dips_elas'
    ],
    'n': 'Dips sur banc, pieds surélevés',
    'c': 'lest',
    'p': ['triceps'],
    's': ['pec', 'delt_ant'],
    'o': [27, 2],
    't': [
      'Mains au bord d’un banc, talons sur un second banc de même hauteur, jambes presque tendues.',
      'Descends jusqu’à avoir les coudes à angle droit, fesses tout près du banc, puis repousse.',
      'N’essaie pas de descendre plus bas : les épaules s’ouvrent trop.'
    ],
    'v': 2,
    'en': 'Feet-elevated bench dip',
    'sc': 15
  },
  'squat_elas_barre': {
    'g': 156,
    'alt': [
      'squat_chaines',
      'squat_sm',
      'squat_safety',
      'squat',
      'squat_elas',
      'squat_halt'
    ],
    'n': 'Squat barre avec élastiques',
    'c': 'barre',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'lombaires', 'adducteurs'],
    'o': [6, 57, 31],
    't': [
      'Accroche un élastique identique de chaque côté, déjà un peu tendu en bas, et freine la descente qu’il accélère.',
      'Descends hanches et genoux ensemble, aussi bas que ton dos reste stable, puis pousse le sol.',
      'Garde tout le pied au sol et les genoux dans la direction des orteils.'
    ],
    'v': 4,
    'en': 'Barbell squat with bands',
    'sc': 8
  },
  'sdt_elas_barre': {
    'g': 154,
    'alt': [
      'sdt_chaines',
      'deadlift',
      'sdt_halt',
      'sdt_kb',
      'sdt_deficit',
      'sdt_elas'
    ],
    'n': 'Soulevé de terre barre avec élastiques',
    'c': 'barre',
    'p': ['ischios', 'fessiers', 'lombaires'],
    's': ['quadris', 'trap', 'avant_bras', 'dos'],
    'o': [6, 31],
    't': [
      'Accroche un élastique identique de chaque côté. Il tire de plus en plus fort en montant : verrouille sans à-coup.',
      'Pousse le sol avec les jambes, puis tends les hanches. Redescends par le même chemin.',
      'Garde la charge près de toi et le dos plat. Si le dos s’arrondit, allège.'
    ],
    'v': 4,
    'en': 'Deadlift with bands',
    'sc': 8
  },
  'marche_mains': {
    'g': 176,
    'alt': [
      'wall_walk',
      'atr_epaule_tape',
      'press_epaules',
      'atr_anneaux',
      'press_flechi',
      'pl_anneaux'
    ],
    'n': 'Marche sur les mains',
    'c': null,
    'p': ['delt_ant', 'trap'],
    's': ['triceps', 'abdos'],
    'o': [27],
    't': [
      'Sache d’abord tenir l’équilibre 20 secondes face au mur.',
      'Penche-toi légèrement, puis avance à petits pas de mains.',
      'Garde les bras tendus et un espace libre autour de toi.'
    ],
    'ms': 'distance',
    'v': 2,
    'en': 'Handstand walk'
  },
  'marchees_sac': {
    'g': 63,
    'alt': [
      'marchees_halt',
      'marchees_barre',
      'marchees_corps',
      'marchees_tete',
      'bulgares_smith',
      'fente_barre'
    ],
    'n': 'Fentes marchées sandbag',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'moyen_fessier'],
    'o': [62],
    't': [
      'Sac sur les épaules ou serré contre la poitrine.',
      'Fais un grand pas, descends, puis avance directement l’autre jambe.',
      'Stabilise chaque pas avant de faire le suivant.'
    ],
    'ms': 'charge_distance',
    'u': 1,
    'v': 2,
    'en': 'Sandbag walking lunge',
    'sc': 22
  },
  'burpee_long': {
    'g': 14,
    'alt': ['burpee', 'burpee_halt', 'burpee_barre', 'burpee_traction'],
    'n': 'Burpee saut en longueur',
    'c': null,
    'p': ['quadris', 'pec'],
    's': ['delt_ant', 'triceps', 'abdos', 'fessiers'],
    'o': [27],
    't': [
      'Après la pompe, saute vers l’avant, réception genoux souples.',
      'Pose les mains, recule les pieds, descends, reviens et saute.',
      'Garde un rythme régulier et amortis chaque réception.'
    ],
    'ms': 'distance',
    'v': 2,
    'en': 'Burpee broad jump'
  },
  'bonds': {
    'g': 146,
    'alt': [
      'haies',
      'box_step_over',
      'box_jump',
      'broad_jump',
      'saut_trap',
      'squat_saute_leste'
    ],
    'n': 'Bonds alternés',
    'c': null,
    'p': ['fessiers', 'quadris'],
    's': ['ischios', 'mollets'],
    'o': [27],
    't': [
      'Grands pas bondissants, un pied après l’autre.',
      'Pousse fort sur un pied, retombe sur l’autre et enchaîne.',
      'Amortis chaque appui, genou dans la direction du pied.'
    ],
    'ms': 'distance',
    'v': 4,
    'en': 'Alternating bounds'
  },
  'fermier': {
    'g': 92,
    'alt': [
      'fermier_kb',
      'fermier_trap',
      'valise',
      'gripper',
      'doigts',
      'gripper_mach'
    ],
    'n': 'Marche du fermier haltères',
    'c': 'haltere',
    'p': ['avant_bras', 'trap'],
    's': ['abdos', 'obliques', 'fessiers'],
    'o': [38],
    't': [
      'Un haltère dans chaque main, épaules basses.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 1,
    'en': "Dumbbell farmer's carry",
    'sc': 23
  },
  'fermier_kb': {
    'g': 92,
    'alt': [
      'fermier',
      'fermier_trap',
      'valise',
      'gripper',
      'doigts',
      'gripper_mach'
    ],
    'n': 'Marche du fermier kettlebells',
    'c': 'kb',
    'p': ['avant_bras', 'trap'],
    's': ['abdos', 'obliques', 'fessiers'],
    'o': [41],
    't': [
      'Une kettlebell dans chaque main, sans la laisser taper les jambes.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 1,
    'en': "Kettlebell farmer's carry",
    'sc': 24
  },
  'fermier_poignees': {
    'g': 92,
    'alt': [
      'fermier',
      'fermier_kb',
      'rickshaw',
      'fermier_trap',
      'yoke',
      'porte_tete'
    ],
    'n': 'Marche du fermier poignées lourdes',
    'c': 'total',
    'p': ['avant_bras', 'trap'],
    's': ['abdos', 'obliques', 'fessiers'],
    'o': [71],
    't': [
      'Prends les poignées au milieu, lève avec les jambes.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': "Strongman farmer's walk",
    'sc': 4
  },
  'fermier_trap': {
    'g': 92,
    'alt': [
      'fermier',
      'fermier_kb',
      'valise',
      'gripper',
      'doigts',
      'gripper_mach'
    ],
    'n': 'Marche barre hexagonale',
    'c': 'total',
    'p': ['avant_bras', 'trap'],
    's': ['abdos', 'obliques', 'fessiers'],
    'o': [10],
    't': [
      'Au centre de la barre, équilibre-la avant d’avancer.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Trap bar carry',
    'sc': 7
  },
  'valise': {
    'g': 92,
    'alt': [
      'fermier',
      'fermier_kb',
      'fermier_trap',
      'porte_epaule',
      'gripper',
      'doigts'
    ],
    'n': 'Marche valise',
    'c': 'kb',
    'p': ['obliques', 'avant_bras'],
    's': ['abdos', 'trap'],
    'o': [40],
    't': [
      'Charge d’un seul côté, sans te pencher.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'u': 1,
    'v': 2,
    'en': 'Suitcase carry',
    'ct': 'un_cote',
    'sc': 16
  },
  'porte_avant': {
    'g': 92,
    'alt': [
      'ours',
      'porte_ours',
      'ours_sled',
      'porte_zercher',
      'porte_epaule',
      'chenille'
    ],
    'n': 'Marche charge en position avant',
    'c': 'kb',
    'p': ['abdos', 'delt_ant'],
    's': ['trap', 'dos'],
    'o': [41],
    't': [
      'Kettlebells aux épaules, coudes devant, côtes basses.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Front-rack carry',
    'sc': 24
  },
  'porte_tete': {
    'g': 92,
    'alt': ['fermier', 'fermier_kb', 'fermier_trap', 'porte_avant'],
    'n': 'Marche charge au-dessus de la tête',
    'c': 'kb',
    'p': ['delt_ant', 'trap'],
    's': ['abdos', 'triceps'],
    'o': [40],
    't': [
      'Bras verrouillé au-dessus de l’épaule, l’autre main libre.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'u': 1,
    'v': 3,
    'en': 'Overhead carry',
    'ct': 'un_cote',
    'sc': 16
  },
  'porte_ours': {
    'g': 92,
    'alt': ['porte_avant', 'porte_epaule'],
    'n': 'Marche sac contre la poitrine',
    'c': 'total',
    'p': ['abdos', 'dos'],
    's': ['biceps', 'fessiers'],
    'o': [62],
    't': [
      'Serre le sac haut contre la poitrine, respire par petites prises.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Bear hug carry',
    'sc': 22
  },
  'porte_zercher': {
    'g': 92,
    'alt': ['porte_avant', 'porte_ours', 'porte_epaule'],
    'n': 'Marche Zercher',
    'c': 'barre',
    'p': ['abdos', 'biceps'],
    's': ['dos'],
    'o': [6],
    't': [
      'Barre au creux des coudes avec un manchon.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Zercher carry',
    'sc': 7
  },
  'porte_epaule': {
    'g': 92,
    'alt': ['valise', 'porte_avant', 'porte_ours'],
    'n': 'Marche sac à l’épaule',
    'c': 'total',
    'p': ['obliques', 'abdos'],
    's': ['trap', 'fessiers'],
    'o': [62],
    't': [
      'Sac sur une épaule, change à mi-parcours.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Shoulder carry',
    'sc': 22
  },
  'yoke': {
    'g': 92,
    'alt': [
      'fermier_poignees',
      'fermier',
      'fermier_kb',
      'rickshaw',
      'porte_zercher',
      'porte_avant'
    ],
    'n': 'Marche du joug',
    'c': 'total',
    'p': ['quadris', 'abdos', 'trap'],
    's': ['fessiers', 'lombaires'],
    'o': [72],
    't': [
      'Joug calé sur les trapèzes, lève-le avec les jambes, pas courts.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Yoke carry',
    'sc': 11
  },
  'rickshaw': {
    'g': 92,
    'alt': [
      'fermier_poignees',
      'fermier',
      'fermier_kb',
      'fermier_trap',
      'yoke',
      'porte_tete'
    ],
    'n': 'Marche au cadre',
    'c': 'total',
    'p': ['avant_bras', 'trap'],
    's': ['abdos', 'obliques', 'fessiers'],
    'o': [23],
    't': [
      'Au centre du cadre, poignées à la même hauteur.',
      'Marche droit, à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Frame carry',
    'sc': 10
  },
  'conan': {
    'g': 92,
    'alt': [
      'porte_zercher',
      'yoke',
      'porte_ours',
      'porte_avant',
      'bras_sur_bras',
      'sled_corde'
    ],
    'n': 'Roue de Conan',
    'c': 'total',
    'p': ['abdos', 'biceps', 'dos'],
    's': ['fessiers'],
    'o': [23],
    't': [
      'Barre au creux des bras, serrée contre toi.',
      'Tourne autour de l’axe à petits pas, ventre serré.',
      'Pose la charge en pliant les jambes, avant de lâcher.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': "Conan's wheel",
    'sc': 10
  },
  'sled_push': {
    'g': 178,
    'alt': ['grenouille', 'sled_arriere', 'canard'],
    'n': 'Poussée de traîneau',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'delt_ant', 'abdos'],
    'o': [73],
    't': [
      'Mains en haut des montants pour débuter, plus bas pour durcir.',
      'Penche-toi, bras fermes, et pousse à pas courts et puissants.',
      'Garde le dos plat et les hanches plus basses que les épaules ou à leur niveau.'
    ],
    'ms': 'charge_distance',
    'v': 1,
    'en': 'Sled push',
    'sc': 5
  },
  'sled_corde': {
    'g': 181,
    'alt': ['sled_row', 'suspension_haut'],
    'n': 'Traction de traîneau à la corde',
    'c': 'total',
    'p': ['dos', 'biceps'],
    's': ['quadris', 'fessiers', 'avant_bras'],
    'o': [73],
    't': [
      'Assis dans tes hanches, ramène la corde main par main.',
      'Tire de façon régulière, sans à-coup.',
      'Garde le dos plat et la corde tendue.'
    ],
    'ms': 'charge_distance',
    'v': 2,
    'en': 'Rope sled pull',
    'sc': 5
  },
  'sled_arriere': {
    'g': 181,
    'alt': ['sled_push', 'sled_tete', 'grenouille', 'canard'],
    'n': 'Marche arrière au traîneau',
    'c': 'total',
    'p': ['quadris'],
    's': ['mollets'],
    'o': [73],
    't': [
      'Face au traîneau, sangle en mains, recule à petits pas, genoux pliés.',
      'Recule de façon régulière, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'v': 2,
    'en': 'Backward sled drag',
    'sc': 5
  },
  'sled_avant': {
    'g': 181,
    'alt': ['sac_epaule'],
    'n': 'Traction de traîneau au harnais',
    'c': 'total',
    'p': ['fessiers', 'ischios'],
    's': ['quadris', 'mollets'],
    'o': [73],
    't': [
      'Harnais ou ceinture, penche-toi et pousse le sol derrière toi.',
      'Avance de façon régulière, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Harness sled drag',
    'sc': 5
  },
  'sled_lat': {
    'g': 181,
    'alt': ['abd_mach', 'add_mach', 'abd_coquillage'],
    'n': 'Traction latérale de traîneau',
    'c': 'total',
    'p': ['moyen_fessier', 'adducteurs'],
    's': ['quadris'],
    'o': [73],
    't': [
      'De profil, sangle à la taille, pas de côté sans croiser.',
      'Avance de côté de façon régulière, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'u': 1,
    'v': 4,
    'en': 'Lateral sled drag',
    'ct': 'un_cote',
    'sc': 5
  },
  'sled_row': {
    'g': 181,
    'alt': ['sled_corde'],
    'n': 'Rowing au traîneau',
    'c': 'total',
    'p': ['dos', 'delt_post'],
    's': ['biceps'],
    'o': [73],
    't': [
      'Face au traîneau, tire les poignées vers le ventre, recule, recommence.',
      'Tire les coudes en arrière, puis tends les bras en reculant, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Sled row',
    'sc': 5
  },
  'bras_sur_bras': {
    'g': 181,
    'alt': ['sled_corde', 'sled_row', 'conan', 'suspension_haut'],
    'n': 'Traction bras sur bras de véhicule',
    'c': 'total',
    'p': ['dos', 'biceps'],
    's': ['quadris', 'fessiers', 'avant_bras'],
    'o': [22],
    't': [
      'Assis ou calé, pieds contre un appui, tire la corde main par main.',
      'Tire de façon régulière, sans à-coup.',
      'Garde le dos plat et la corde tendue.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Arm-over-arm pull',
    'sc': 6
  },
  'camion': {
    'g': 181,
    'alt': ['sled_arriere', 'sled_push', 'canard', 'grenouille'],
    'n': 'Traction de camion',
    'c': 'total',
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'lombaires'],
    'o': [22],
    't': [
      'Harnais, corps très penché, petits pas. Uniquement avec encadrement.',
      'Avance de façon régulière, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Truck pull',
    'sc': 6
  },
  'ours': {
    'g': 33,
    'alt': ['ours_sled', 'chenille', 'porte_avant', 'tgu_demi'],
    'n': 'Marche de l’ours',
    'c': null,
    'p': ['delt_ant', 'abdos'],
    's': ['quadris', 'triceps'],
    'o': [27],
    't': [
      'Genoux à quelques centimètres du sol, dos plat.',
      'Avance lentement, main et pied opposés, sans perdre le gainage.',
      'Pose les mains à plat et arrête si les poignets font mal.'
    ],
    'ms': 'distance',
    'v': 2,
    'en': 'Bear crawl'
  },
  'crabe': {
    'g': 33,
    'alt': ['grenouille', 'canard'],
    'n': 'Marche du crabe',
    'c': null,
    'p': ['triceps', 'fessiers'],
    's': ['delt_post'],
    'o': [27],
    't': [
      'Ventre vers le plafond, bassin levé, mains sous les épaules.',
      'Avance lentement, main et pied opposés, sans perdre le gainage.',
      'Pose les mains à plat et arrête si les poignets font mal.'
    ],
    'ms': 'distance',
    'v': 3,
    'en': 'Crab walk'
  },
  'canard': {
    'g': 33,
    'alt': ['sled_push', 'grenouille', 'sled_arriere', 'crabe'],
    'n': 'Marche du canard',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Accroupi, buste droit, mains devant toi.',
      'Avance à petits pas en restant bas.',
      'À éviter si tes genoux sont sensibles.'
    ],
    'ms': 'distance',
    'v': 4,
    'en': 'Duck walk'
  },
  'lezard': {
    'g': 33,
    'alt': ['ours_sled', 'ours', 'chenille', 'tgu', 'porte_avant', 'tgu_halt'],
    'n': 'Marche du lézard',
    'c': null,
    'p': ['delt_ant', 'abdos'],
    's': ['pec', 'triceps', 'obliques'],
    'o': [27],
    't': [
      'Position de pompe basse, genou vers le coude à chaque pas.',
      'Avance lentement, main et pied opposés, sans perdre le gainage.',
      'Pose les mains à plat et arrête si les poignets font mal.'
    ],
    'ms': 'distance',
    'v': 4,
    'en': 'Lizard crawl'
  },
  'grenouille': {
    'g': 33,
    'alt': ['sled_push', 'canard', 'sled_arriere', 'crabe'],
    'n': 'Sauts de grenouille',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Accroupi, mains entre les pieds.',
      'Saute vers l’avant et réceptionne accroupi.',
      'Amortis bien, petits sauts au début.'
    ],
    'ms': 'distance',
    'v': 4,
    'en': 'Frog jump'
  },
  'ours_sled': {
    'g': 33,
    'alt': ['ours', 'chenille', 'porte_avant', 'tgu', 'tgu_halt'],
    'n': 'Marche de l’ours avec traîneau',
    'c': 'total',
    'p': ['delt_ant', 'abdos'],
    's': ['quadris', 'triceps'],
    'o': [73],
    't': [
      'Harnais à la taille, marche à quatre pattes, traîneau léger.',
      'Avance lentement, main et pied opposés, sans perdre le gainage.',
      'Pose les mains à plat et arrête si les poignets font mal.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Bear crawl sled drag',
    'sc': 5
  },
  'course': {
    'g': 185,
    'alt': ['tapis', 'tapis_marche', 'ruck', 'marche', 'navette', 'velo'],
    'n': 'Course à pied',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [27],
    't': [
      'Commence à une allure où tu peux parler.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'al': 1,
    'v': 1,
    'en': 'Running'
  },
  'tapis': {
    'g': 185,
    'alt': ['course', 'marche', 'tapis_marche', 'ruck', 'tapis_courbe', 'velo'],
    'n': 'Course sur tapis',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [74],
    't': [
      'Démarre lentement, clip de sécurité attaché.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'al': 1,
    'v': 1,
    'en': 'Treadmill running'
  },
  'tapis_incl': {
    'g': 185,
    'alt': [
      'course',
      'marche',
      'tapis',
      'tapis_marche',
      'ruck',
      'corde_simple'
    ],
    'n': 'Marche inclinée sur tapis',
    'c': null,
    'p': ['fessiers', 'mollets'],
    's': ['ischios'],
    'o': [74],
    't': [
      'Pente de 5 à 12 %, sans te tenir aux barres.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 1,
    'en': 'Incline treadmill walk'
  },
  'tapis_marche': {
    'g': 185,
    'alt': ['course', 'marche', 'tapis', 'ruck', 'tapis_courbe', 'velo'],
    'n': 'Marche sur tapis',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [74],
    't': [
      'Pas naturel, bras qui balancent.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Treadmill walking'
  },
  'tapis_courbe': {
    'g': 185,
    'alt': ['course', 'navette', 'tapis', 'ruck', 'tapis_marche', 'velo_air'],
    'n': 'Course sur tapis incurvé',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [74],
    't': [
      'Avance vers le haut de la courbe pour accélérer, recule pour ralentir.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'al': 1,
    'v': 3,
    'en': 'Curved treadmill running'
  },
  'sprint': {
    'g': 185,
    'alt': ['tapis', 'tapis_incl', 'course', 'escalier', 'ruck', 'marche'],
    'n': 'Sprint',
    'c': null,
    'p': ['ischios', 'fessiers', 'quadris'],
    's': ['mollets'],
    'o': [27],
    't': [
      'Échauffe-toi 10 à 15 minutes et monte en vitesse sur les premiers essais.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Sprint'
  },
  'sprint_cote': {
    'g': 185,
    'alt': ['tapis', 'tapis_courbe', 'course', 'ruck', 'marche', 'velo_air'],
    'n': 'Sprint en côte',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [27],
    't': [
      'Pente modérée de 20 à 60 mètres, récupération en marchant.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Hill sprint'
  },
  'navette': {
    'g': 185,
    'alt': ['tapis', 'tapis_marche', 'course', 'ruck', 'marche', 'velo'],
    'n': 'Course navette',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [27],
    't': [
      'Ralentis et baisse-toi avant chaque demi-tour, change de pied d’appui.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Shuttle run'
  },
  'ruck': {
    'g': 185,
    'alt': ['course', 'tapis', 'navette', 'tapis_marche', 'velo', 'velo_erg'],
    'n': 'Marche avec sac lesté',
    'c': 'total',
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers', 'trap'],
    'o': [75],
    't': [
      'Sac haut et serré contre le dos, 5 à 10 % de ton poids au début.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'charge_distance',
    'v': 3,
    'en': 'Rucking',
    'sc': 22
  },
  'velo': {
    'g': 190,
    'alt': ['velo_air', 'velo_erg', 'velo_spin', 'tapis', 'rameur', 'course'],
    'n': 'Vélo droit',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'mollets', 'ischios'],
    'o': [76],
    't': [
      'Selle à hauteur de hanche : genou à peine plié en bas.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 1,
    'en': 'Upright bike'
  },
  'velo_allonge': {
    'g': 190,
    'alt': ['velo', 'velo_air', 'velo_erg', 'tapis', 'rameur', 'course'],
    'n': 'Vélo semi-allongé',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'mollets', 'ischios'],
    'o': [76],
    't': [
      'Règle le siège pour garder le genou légèrement plié jambe allongée.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 3,
    'en': 'Recumbent bike'
  },
  'velo_spin': {
    'g': 190,
    'alt': ['velo', 'velo_air', 'velo_erg', 'tapis', 'rameur', 'course'],
    'n': 'Vélo de biking',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'mollets', 'ischios'],
    'o': [76],
    't': [
      'Selle à hauteur de hanche, guidon à la même hauteur ou plus haut.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Indoor cycling bike'
  },
  'velo_air': {
    'g': 190,
    'alt': ['velo', 'velo_erg', 'course', 'tapis', 'rameur', 'tapis_courbe'],
    'n': 'Vélo à air',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'delt_ant', 'dos'],
    'o': [77],
    't': [
      'Pousse et tire avec les bras en même temps que les jambes.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 1,
    'en': 'Air bike'
  },
  'velo_erg': {
    'g': 190,
    'alt': ['velo', 'velo_air', 'velo_spin', 'course', 'tapis', 'rameur'],
    'n': 'BikeErg',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'mollets', 'ischios'],
    'o': [76],
    't': [
      'Règle selle et guidon, puis le volet d’air vers 3 à 5.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Bike erg'
  },
  'velo_bras': {
    'g': 190,
    'alt': ['curl', 'curl_barre', 'curl_ez'],
    'n': 'Vélo à bras',
    'c': null,
    'p': ['delt_ant', 'triceps', 'biceps'],
    's': ['dos'],
    'o': [78],
    't': [
      'Axe à hauteur d’épaules, bras jamais complètement tendus.',
      'Tourne les manivelles sans à-coup, en poussant et en tirant.',
      'Garde le dos droit et les épaules relâchées.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Arm ergometer'
  },
  'rameur': {
    'g': 196,
    'alt': ['velo', 'velo_erg', 'velo_air'],
    'n': 'Rameur',
    'c': null,
    'p': ['dos', 'quadris'],
    's': ['ischios', 'fessiers', 'biceps'],
    'o': [79],
    't': [
      'Sangle sur le milieu du pied, volet d’air vers 3 à 5.',
      'Pousse avec les jambes, ouvre le buste, tire les bras. Reviens dans l’ordre inverse.',
      'Garde le dos droit et prends deux fois plus de temps au retour.'
    ],
    'ms': 'cardio',
    'v': 1,
    'en': 'Rowing machine'
  },
  'skierg': {
    'g': 203,
    'alt': ['neut_lat', 'tract_ass', 'tract_lat'],
    'n': 'SkiErg',
    'c': null,
    'p': ['dos', 'triceps'],
    's': ['abdos', 'delt_post'],
    'o': [80],
    't': [
      'Pieds à largeur de hanches, mains à hauteur du visage au départ.',
      'Tire en fléchissant hanches et genoux, puis remonte grand.',
      'Le ventre tire autant que les bras : ne reste pas debout tout droit.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Ski erg'
  },
  'elliptique': {
    'g': 211,
    'alt': ['escalier', 'stepper', 'velo', 'velo_erg', 'velo_air', 'jacob'],
    'n': 'Vélo elliptique',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['ischios', 'delt_ant', 'dos'],
    'o': [81],
    't': [
      'Pousse et tire les poignées mobiles, résistance suffisante pour ne pas t’emballer.',
      'Mouvement continu, pieds à plat sur les pédales.',
      'Tiens-toi droit, sans t’affaler sur les poignées.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Elliptical trainer'
  },
  'escalier': {
    'g': 220,
    'alt': ['stepper', 'jacob', 'elliptique', 'velo', 'velo_erg', 'sprint'],
    'n': 'Escalier mécanique',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [82],
    't': [
      'Commence lentement et repère le bouton d’arrêt.',
      'Monte à rythme régulier, pied entier sur la marche.',
      'Effleure les rampes sans t’y suspendre.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Stair climber'
  },
  'stepper': {
    'g': 220,
    'alt': ['escalier', 'jacob', 'elliptique', 'velo', 'velo_erg', 'sprint'],
    'n': 'Stepper',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['mollets'],
    'o': [83],
    't': [
      'Amplitude moyenne, sans toucher les butées.',
      'Monte à rythme régulier, pied entier sur la marche.',
      'Effleure les rampes sans t’y suspendre.'
    ],
    'ms': 'cardio',
    'v': 3,
    'en': 'Stepper machine'
  },
  'jacob': {
    'g': 220,
    'alt': ['escalier', 'stepper', 'velo_air', 'elliptique', 'sprint', 'velo'],
    'n': 'Échelle inclinée',
    'c': null,
    'p': ['quadris', 'fessiers'],
    's': ['mollets', 'delt_ant', 'abdos'],
    'o': [84],
    't': [
      'Ceinture réglée, monte main et pied opposés.',
      'Monte à rythme régulier, milieu du pied sur les barreaux.',
      'Garde le corps droit et près de l’échelle.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': "Jacob's ladder"
  },
  'nage_crawl': {
    'g': 230,
    'alt': ['nage_dos', 'nage_papillon'],
    'n': 'Natation crawl',
    'c': null,
    'p': ['dos', 'delt_ant'],
    's': ['triceps', 'abdos', 'fessiers'],
    'o': [85],
    't': [
      'Respire sur le côté, battements réguliers.',
      'Allonge le corps et souffle dans l’eau.',
      'Reste dans une zone surveillée et où tu as pied si tu débutes.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Freestyle swimming'
  },
  'nage_brasse': {
    'g': 230,
    'alt': ['velo_air', 'velo', 'velo_erg'],
    'n': 'Natation brasse',
    'c': null,
    'p': ['pec', 'quadris'],
    's': ['adducteurs', 'triceps'],
    'o': [85],
    't': [
      'Bras, respiration, jambes, puis glisse.',
      'Allonge le corps et souffle dans l’eau.',
      'Reste dans une zone surveillée et où tu as pied si tu débutes.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Breaststroke'
  },
  'nage_dos': {
    'g': 230,
    'alt': ['nage_crawl', 'nage_papillon'],
    'n': 'Natation dos',
    'c': null,
    'p': ['dos', 'delt_ant'],
    's': ['triceps', 'abdos', 'fessiers'],
    'o': [85],
    't': [
      'Bassin haut, regard au plafond, repère le bord.',
      'Allonge le corps et respire régulièrement, visage hors de l’eau.',
      'Reste dans une zone surveillée et où tu as pied si tu débutes.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Backstroke'
  },
  'pas_chasses': {
    'g': 2,
    'alt': ['velo', 'velo_erg', 'velo_air', 'echelle'],
    'n': 'Pas chassés',
    'c': null,
    'p': ['moyen_fessier', 'quadris'],
    's': ['fessiers'],
    'o': [27],
    't': [
      'Demi-squat, pas de côté sans croiser les pieds.',
      'Appuis rapides et légers, sur l’avant du pied.',
      'Reste bas, genoux souples, sol non glissant.'
    ],
    'ms': 'distance',
    'v': 4,
    'en': 'Lateral shuffle'
  },
  'sled_tete': {
    'g': 181,
    'alt': ['sled_arriere'],
    'n': 'Marche arrière au traîneau bras levés',
    'c': 'total',
    'p': ['delt_ant', 'quadris'],
    's': ['trap', 'mollets'],
    'o': [73],
    't': [
      'Recule bras tendus au-dessus de la tête, charge légère.',
      'Recule de façon régulière, sans à-coup.',
      'Garde le dos plat et la sangle tendue.'
    ],
    'ms': 'charge_distance',
    'v': 4,
    'en': 'Overhead backward sled walk',
    'sc': 5
  },
  'nage_papillon': {
    'g': 230,
    'alt': ['nage_crawl', 'nage_dos'],
    'n': 'Natation papillon',
    'c': null,
    'p': ['dos', 'delt_ant'],
    's': ['abdos', 'triceps'],
    'o': [85],
    't': [
      'Ondulation depuis la poitrine, deux battements par mouvement de bras.',
      'Allonge le corps et souffle dans l’eau.',
      'Reste dans une zone surveillée et où tu as pied si tu débutes.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Butterfly swimming'
  },
  'velo_route': {
    'g': 190,
    'alt': ['velo', 'velo_air', 'velo_erg', 'course', 'tapis', 'rameur'],
    'n': 'Vélo en extérieur',
    'c': null,
    'p': ['quadris'],
    's': ['fessiers', 'mollets', 'ischios'],
    'o': [76],
    't': [
      'Casque, éclairage, selle réglée comme en salle.',
      'Pédale rond, sans à-coup, épaules relâchées.',
      'Genoux qui suivent la direction des pieds.'
    ],
    'ms': 'cardio',
    'v': 3,
    'en': 'Outdoor cycling'
  },
  'randonnee': {
    'g': 185,
    'alt': ['tapis', 'tapis_marche', 'course', 'marche', 'ruck', 'velo'],
    'n': 'Randonnée',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [27],
    't': [
      'Chaussures adaptées, eau, allure régulière.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 4,
    'en': 'Hiking'
  },
  'marche': {
    'g': 185,
    'alt': ['tapis', 'tapis_marche', 'course', 'navette', 'ruck', 'velo'],
    'n': 'Marche à pied',
    'c': null,
    'p': ['quadris', 'mollets'],
    's': ['ischios', 'fessiers'],
    'o': [27],
    't': [
      'Pas dynamique, bras libres.',
      'Pose le pied sous toi, épaules relâchées, regard loin devant.',
      'Augmente la durée ou la vitesse peu à peu, pas les deux.'
    ],
    'ms': 'cardio',
    'v': 2,
    'en': 'Walking'
  }
};
/* identifiants retirés du catalogue -> l'exercice gardé et le réglage qui le remplace */
const REMPLACES = {
  'tri_mach_press': ['dips_mach', {}],
  'dips_tri': ['dips', {}],
  'tirage_neutre': ['neut_lat', {}],
  'tract_neutre': ['neutres', {}],
  'multi_hip': ['kick_f_mach', {}],
  'couche_pause': ['couche', { 'pause_bas': 2 }],
  'squat_pause': ['squat', { 'pause_bas': 2 }],
  'sdt_pause': ['deadlift', { 'pause_bas': 2 }],
  'superman_t': ['superman', { 'mesure': 'duree' }],
  'pont_tenu': ['pont', { 'mesure': 'duree' }],
  'fente_tenue': ['fente_statique_corps', { 'mesure': 'duree' }],
  'couche_halt_uni': ['couche_h', { 'cote': 'un_cote' }],
  'couche_halt_alt': ['couche_h', { 'cote': 'alterne' }],
  'incline_halt_uni': ['incline_h', { 'cote': 'un_cote' }],
  'ohp_halt_uni': ['ohp_hd', { 'cote': 'un_cote' }],
  'ohp_halt_alt': ['ohp_hd', { 'cote': 'alterne' }],
  'ohp_kb': ['ohp_kb2', { 'cote': 'un_cote' }],
  'curl_alt': ['curl_halt', { 'cote': 'alterne' }],
  'legext_uni': ['legext', { 'cote': 'un_cote' }],
  'presse_uni': ['presse', { 'cote': 'un_cote' }],
  'pecdeck_uni': ['pecdeck', { 'cote': 'un_cote' }],
  'couche_conv_uni': ['incline_conv', { 'cote': 'un_cote' }],
  'rowing_mach_uni': ['rowing_mach_md', { 'cote': 'un_cote' }],
  'poulie_press_uni': ['poulie_press', { 'cote': 'un_cote' }],
  'marteau_alt': ['marteau', { 'cote': 'alterne' }]
};
/* animation à montrer quand un réglage de côté est choisi */
const ANIM_COTE = {
  'couche_h': { 'un_cote': 'couche_halt_uni', 'alterne': 'couche_halt_alt' },
  'poulie_press': { 'un_cote': 'poulie_press_uni' },
  'incline_h': { 'un_cote': 'incline_halt_uni' },
  'incline_conv': { 'un_cote': 'couche_conv_uni' },
  'pecdeck': { 'un_cote': 'pecdeck_uni' },
  'ohp_hd': { 'un_cote': 'ohp_halt_uni', 'alterne': 'ohp_halt_alt' },
  'ohp_kb2': { 'un_cote': 'ohp_kb' },
  'rowing_mach_md': { 'un_cote': 'rowing_mach_uni' },
  'curl_halt': { 'alterne': 'curl_alt' },
  'marteau': { 'alterne': 'marteau_alt' },
  'marteau_incl': { 'alterne': 'marteau_incl_alt' },
  'curl': { 'alterne': 'curl_incl_alt' },
  'presse': { 'un_cote': 'presse_uni' },
  'legext': { 'un_cote': 'legext_uni' }
};
/* ce que veut dire la charge notée, d'après le catalogue */
const SENS = [
  'Aide donnée par la machine : plus elle est grande, plus c’est facile',
  'Charge indiquée par la machine',
  'Charge indiquée sur la pile de la poulie',
  'Charge indiquée sur la pile, pour chaque poulie',
  'Charge par poignée, poignée comprise',
  'Charge posée sur le traîneau, traîneau non compris',
  'Charge totale déplacée',
  'Charge totale, barre comprise',
  'Charge totale, barre comprise, sans la tension des élastiques',
  'Charge totale, barre comprise, sans les chaînes',
  'Charge totale, châssis compris',
  'Charge totale, joug compris',
  'Disques posés de chaque côté (par côté), machine non comprise',
  'Disques posés, barre non comprise',
  'Disques posés, machine non comprise',
  'Lest ajouté au poids du corps. 0 = sans lest',
  'Poids de la kettlebell',
  'Poids de la pierre',
  'Poids de l’haltère',
  'Poids du ballon',
  'Poids du disque',
  'Poids du fût',
  'Poids du sac',
  'Poids d’un seul haltère, pas des deux',
  'Poids d’une seule kettlebell, pas des deux',
  'Poids suspendu au harnais',
  'Poids suspendu au rouleau'
];
(() => {
  const groupes = {};
  for (const [id, x] of Object.entries(CATALOGUE)) {
    if (!x.h) {
      if (!groupes[x.g]) groupes[x.g] = [];
      groupes[x.g].push(id);
    }
    const plus = {
      ct: x.ct,
      sens: x.sc == null ? undefined : SENS[x.sc],
      ms: x.ms,
      al: x.al,
      retire: x.h
    };
    const deja = EX[id];
    if (deja) {
      Object.assign(deja, { a: 1, en: x.en, f: TRAVAIL[id].p, v1: x.v }, plus);
      continue;
    }
    EX[id] = {
      n: x.n,
      en: x.en,
      c: x.c,
      m: [...x.p, ...(x.s || []).slice(0, 1)]
        .map((k, i) => (i ? MUSCLES[k].toLowerCase() : MUSCLES[k]))
        .join(', '),
      t: x.t,
      f: x.p,
      o: x.o.map((i) => MATERIEL[i]).join(' '),
      v1: x.v,
      d: x.d,
      cote: x.u,
      a: x.a,
      b: x.b,
      i: x.i,
      r: x.r,
      ...plus
    };
    TRAVAIL[id] = x.z ? { p: [], s: [] } : { p: x.p, s: x.s || [] };
  }
  /* machines à disques notées par côté : un type de charge à part, pour les pas, les disques dessinés et la reprise des anciennes charges */
  for (const id of Object.keys(CATALOGUE))
    if (EX[id].c === 'disques' && /\(par côté\)/.test(EX[id].sens || ''))
      EX[id].c = 'disques_cote';
  /* variantes : les plus proches d'abord, puis tout le même mouvement ; ce qui ne se compte pas pareil ne se mélange pas */
  const compte = (e) =>
    e.ms === 'cardio' || e.d
      ? 's'
      : e.ms === 'distance' || e.ms === 'charge_distance'
        ? 'm'
        : 'reps';
  for (const [id, x] of Object.entries(CATALOGUE))
    EX[id].alt = [
      ...new Set([...(x.alt || []), ...(groupes[x.g] || [])])
    ].filter(
      (a) =>
        a !== id && EX[a] && !EX[a].retire && compte(EX[a]) === compte(EX[id])
    );
})();
if (typeof module !== 'undefined')
  module.exports = { CATALOGUE, MATERIEL, REMPLACES, ANIM_COTE, SENS };
