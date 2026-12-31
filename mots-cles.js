/* Mots-clés invisibles des exercices, communs aux trois apps. Produit par build.py à partir de mots.txt, ne pas modifier à la main.
   MOTS_CLES les expressions, CLES_EXOS par identifiant : fréquence d'usage de 1 (courant) à 4 (rare), un demi-point de moins pour l'exercice de référence d'un mouvement, puis numéros des expressions en base 36, d'abord les autres noms, puis après « / » le premier muscle, le matériel et la famille, puis après le second « / » les autres muscles principaux (tous, pour le cardio, les étirements et les gestes de tout le corps). */
const MOTS_CLES = [
  'pectoraux',
  'pecs',
  'poitrine',
  'torse',
  'chest',
  'pectoral',
  'klatka',
  'klata',
  'dos',
  'grand dorsal',
  'dorsal',
  'back',
  'lats',
  'plecy',
  'trapèze',
  'traps',
  'haut du dos',
  'kaptury',
  'lombaires',
  'lower back',
  'érecteurs',
  'épaule',
  'deltoïde',
  'shoulders',
  'delts',
  'barki',
  'ramiona',
  "avant d'épaule",
  'deltoïde antérieur',
  'front delt',
  'deltoïde moyen',
  'deltoïde latéral',
  'side delt',
  "arrière d'épaule",
  'deltoïde postérieur',
  'rear delt',
  'rotateurs',
  'rotator cuff',
  'biceps',
  'bras',
  'arms',
  'bicek',
  'triceps',
  'tricek',
  'avant-bras',
  'poigne',
  'grip',
  'forearms',
  'przedramiona',
  'abdos',
  'abdominaux',
  'ventre',
  'sangle abdominale',
  'core',
  'abs',
  'brzuch',
  'obliques',
  'taille',
  'côtés du ventre',
  'adducteurs',
  'jambes',
  'cuisses',
  'legs',
  'nogi',
  'uda',
  'fesses',
  'fessiers',
  'fessier',
  'glutes',
  'booty',
  'pośladki',
  'quadriceps',
  'quadri',
  'quads',
  'avant de cuisse',
  'ischios',
  'ischio-jambiers',
  'arrière de cuisse',
  'hamstrings',
  'biceps fémoral',
  'intérieur de cuisse',
  'adductor',
  'extérieur de hanche',
  'abducteurs',
  'petit fessier',
  'mollets',
  'calves',
  'łydki',
  'tibias',
  'shin',
  'cou',
  'neck',
  'szyja',
  'psoas',
  'hip flexors',
  'sans matériel',
  'à la maison',
  'bodyweight',
  'pdc',
  'bez sprzętu',
  'barre',
  'barbell',
  'sztanga',
  'ez bar',
  'barre coudée',
  'trap bar',
  'hex bar',
  'safety bar',
  'ssb',
  'haltère',
  'dumbbell',
  'db',
  'hantle',
  'kettlebell',
  'kb',
  'girya',
  'kettle',
  'barre guidée',
  'smith',
  'cadre guidé',
  'suwnica smitha',
  'machine',
  'machine guidée',
  'maszyna',
  'plate loaded',
  'hammer strength',
  'poulie',
  'câble',
  'cable',
  'vis-à-vis',
  'wyciąg',
  'élastique',
  'bande élastique',
  'band',
  'guma',
  'anneaux',
  'rings',
  'gymnastique',
  'kółka',
  'trx',
  'sangles',
  'suspension',
  'taśmy',
  'barre fixe',
  'barre de traction',
  'drążek',
  'barres parallèles',
  'barre à dips',
  'poręcze',
  'swiss ball',
  'gym ball',
  'ballon de gym',
  'fitball',
  'medecine ball',
  'med ball',
  'mb',
  'piłka lekarska',
  'sac de sable',
  'sandbag',
  'box',
  'caisse',
  'caisson',
  'plyo box',
  'sled',
  'traîneau',
  'prowler',
  'ab wheel',
  'roulette',
  'foam roller',
  'rouleau de massage',
  'battle rope',
  'cordes',
  'poids',
  'plate',
  'galette',
  'landmine',
  'barre dans un coin',
  'pupitre',
  'banc larry scott',
  'modlitewnik',
  'cardio',
  'endurance',
  'échauffement',
  'étirement',
  'stretching',
  'souplesse',
  'mobilité',
  'assouplissement',
  'stretch',
  'rozciąganie',
  'haltérophilie',
  'haltéro',
  'weightlifting',
  'olympique',
  'pliométrie',
  'saut',
  'explosif',
  'plyo',
  'strongman',
  'homme fort',
  'gainage',
  'stabilité',
  'crosstraining',
  'crossfit',
  'cross training',
  'wod',
  'calisthénie',
  'street workout',
  'poids du corps',
  'unilatéral',
  'un côté à la fois',
  'single',
  'dc',
  'bench',
  'bench press',
  'développé couché',
  'développé poitrine',
  'wyciskanie leżąc',
  'chest press',
  'développé assis',
  'presse à pectoraux',
  'développé machine',
  'presse pectoraux',
  'machine convergente',
  'iso latéral',
  'bras indépendants',
  'di',
  'développé incliné',
  'incline bench',
  'haut des pectoraux',
  'haut des pecs',
  'wyciskanie skos dodatni',
  'dd',
  'développé décliné',
  'bas des pectoraux',
  'bas des pecs',
  'floor press',
  'développé serré',
  'close grip bench',
  'écarté couché',
  'fly',
  'flye',
  'rozpiętki',
  'pec deck',
  'pec fly',
  'écarté machine',
  'fly machine',
  'butterfly',
  'écarté poulie',
  'poulie vis-à-vis',
  'crossover',
  'cable cross over',
  'cable fly',
  'croisé poulie',
  'écarté debout poulie',
  'écarté poulie vis-à-vis',
  'pull over',
  'dips',
  'répulsions',
  'pompki na poręczach',
  'dips sur banc',
  'dips chaise',
  'bench dips',
  'pompe',
  'push up',
  'pushup',
  'pompki',
  'pompes triceps',
  'pompes mains serrées',
  'pompes serrées',
  'pompes déclinées',
  'pompes inclinées',
  'pompes faciles',
  'pompes débutant',
  'dm',
  'développé militaire',
  'développé épaules',
  'shoulder press',
  'overhead press',
  'ohp',
  'military press',
  'wyciskanie nad głowę',
  'żołnierskie',
  'presse épaules',
  'presse à épaules',
  'arnold press',
  'développé derrière la nuque',
  'btn press',
  'élévation latérale',
  'lateral raise',
  'écarté latéral',
  'oiseau debout côté',
  'unoszenie bokiem',
  'wznosy bokiem',
  'élévation frontale',
  'élévation avant',
  'front raise',
  'oiseau',
  'rear delt fly',
  'reverse fly',
  'élévation arrière',
  'écarté inversé',
  'odwrotne rozpiętki',
  'oiseau machine',
  'reverse pec deck',
  'pec deck inversé',
  'band pull apart',
  'face pull',
  'tirage visage',
  'tirage corde visage',
  'tirage menton',
  'upright row',
  'rowing debout',
  'shrug',
  "haussement d'épaules",
  'szrugsy',
  'l-fly',
  'rotation externe',
  'rotation interne',
  'prévention épaule',
  'pike push up',
  'pompes épaules',
  'hspu',
  'handstand push up',
  'pompes équilibre',
  'pompes atr',
  'rowing',
  'row',
  'tirage dos',
  'wiosłowanie',
  'tirage buste penché',
  'bent over row',
  'yates row',
  'rowing un bras',
  'rowing bûcheron',
  'bûcheron dos',
  't bar',
  'tbar',
  't-barre',
  'rowing t',
  'tirage horizontal',
  'rowing assis',
  'poulie basse',
  'tirage assis',
  'seated row',
  'tirage poulie basse',
  'tirage bûcheron assis',
  'tirage',
  'tirage vertical',
  'tirage poitrine',
  'poulie haute',
  'tirage poulie haute',
  'lat pulldown',
  'pulldown',
  'lat machine',
  'ściąganie drążka',
  'tirage triangle',
  'tirage horizontal triangle',
  'pull over poulie',
  'pullover debout',
  'pulldown bras tendus',
  'straight arm pulldown',
  'traction',
  'pull up',
  'pullup',
  'podciąganie',
  'chin up',
  'tractions biceps',
  'tractions prise inversée',
  'traction aidée',
  'traction machine',
  'gravitron',
  'traction facile',
  'rowing inversé',
  'tirage inversé',
  'australian pull up',
  'tractions horizontales',
  'inverted row',
  'scap pull',
  'dépression scapulaire',
  'suspension barre',
  'dead hang',
  'muscle up',
  'extension lombaire',
  'hyperextension',
  'banc à lombaires',
  'extension du dos',
  'back extension',
  'hyperextension inversée',
  'curl biceps',
  'flexion de bras',
  'uginanie',
  'larry scott',
  'preacher curl',
  'curl pupitre',
  'hammer curl',
  'prise neutre',
  'brachial',
  'reverse curl',
  'curl pronation',
  'curl prise pronation',
  'spider curl',
  'extension triceps',
  'triceps poulie',
  'pushdown',
  'push down',
  'poulie haute triceps',
  'prostowanie',
  'extension triceps couché',
  'barre au front',
  'skull crusher',
  'skullcrusher',
  'french press',
  'extension nuque',
  'extension triceps nuque',
  'extension triceps au-dessus de la tête',
  'overhead extension',
  'extension verticale triceps',
  'triceps derrière la tête',
  'extension triceps basse',
  'kick back',
  'extension arrière triceps',
  'kickback triceps',
  'triceps poids du corps',
  'wrist curl',
  'curl poignet',
  'poignets',
  'force de préhension',
  'squat',
  'przysiad',
  'back squat',
  'squat arrière',
  'squat barre',
  'squat nuque',
  'low bar',
  'front squat',
  'squat devant',
  'overhead squat',
  'ohs',
  'goblet squat',
  'gobelet',
  'hack squat',
  'squat machine',
  'presse à cuisses',
  'presse à jambes',
  'leg press',
  'presse jambes',
  'prasa',
  'suwnica',
  'presse inclinée',
  'presse 45',
  'presse oblique',
  'leg press 45',
  'presse horizontale',
  'presse assise',
  'chaîne ouverte',
  'plateforme mobile',
  'pieds qui bougent',
  'presse à poids réglables',
  'chaîne fermée',
  'plateforme fixe',
  'pieds fixes',
  'leg extension',
  'extension de jambes',
  'extension quadriceps',
  'prostowanie nóg',
  'leg curl',
  'flexion de jambes',
  'ischios machine',
  'hamstring curl',
  'uginanie nóg',
  'leg curl allongé',
  'ischios allongé',
  'nordic hamstring',
  'curl nordique',
  'ghr',
  'ghd',
  'sdt',
  'soulevé de terre',
  'deadlift',
  'martwy ciąg',
  'sdt roumain',
  'rdl',
  'romanian deadlift',
  'soulevé jambes tendues',
  'soulevé de terre roumain',
  'rumuński',
  'sdtjt',
  'sldl',
  'stiff leg',
  'sdt jambes tendues',
  'sdt une jambe',
  'sdt unilatéral',
  'rdl une jambe',
  'single leg rdl',
  'b-stance',
  'kickstand',
  'good morning',
  'bonjour',
  'flexion du buste barre',
  'hip thrust',
  'relevé de bassin',
  'poussée de hanches',
  'extension de hanche',
  'glute bridge',
  'pont de hanche',
  'mosty',
  'abduction hanche',
  'écartement des jambes',
  'ouverture de hanche',
  'adduction hanche',
  'serrage des jambes',
  'intérieur des cuisses',
  'marche latérale',
  'band walk',
  'donkey kick',
  'kick back fessier',
  'extension de mollets',
  'calf raise',
  'calf',
  'élévation talons',
  'wspięcia',
  'fente',
  'lunge',
  'wykroki',
  'bulgarian split squat',
  'squat bulgare',
  'fente pied surélevé',
  'split squat',
  'bss',
  'fente arrière surélevée',
  'walking lunge',
  'fentes en marchant',
  'side lunge',
  'step up',
  'montée sur box',
  'montée de marche',
  'montée sur banc',
  'squat une jambe',
  'squat unilatéral',
  'single leg squat',
  'squat poids du corps',
  'squat au poids du corps',
  'chaise',
  'wall sit',
  'chaise contre mur',
  'montée de genou',
  'relevé de genou poulie',
  'crunch',
  'enroulement',
  'brzuszki',
  'sit up',
  'situp',
  'redressement',
  'relevé de jambes',
  'leg raise',
  'lever de jambes',
  'bas des abdos',
  'bas du ventre',
  'toes to bar',
  't2b',
  'ttb',
  'orteils à la barre',
  'k2e',
  'knees to elbow',
  'v-up',
  'jackknife',
  'planche',
  'plank',
  'deska',
  'planche haute',
  'gainage ventral',
  'gainage frontal',
  'gainage coudes',
  'gainage avant-bras',
  'planche classique',
  'gainage oblique',
  'side plank',
  'gainage côté',
  'gainage latéral',
  'hollow hold',
  'hollow body',
  'banane',
  'mountain climber',
  'grimpeur',
  'montées de genoux au sol',
  'roulette abdos',
  'rollout',
  'ab roller',
  'roue abdos',
  'russian twist',
  'twist russe',
  'rotation buste',
  'woodchop',
  'bûcheron',
  'pallof',
  'anti-rotation',
  'side bend',
  'inclinaison latérale',
  'flexion latérale',
  'stomach vacuum',
  'transverse',
  'ventre creux',
  'clean',
  'zarzut',
  'snatch',
  'arraché',
  'rwanie',
  'clean and jerk',
  'c&j',
  'épaulé jeté',
  'podrzut',
  'jerk',
  'jeté',
  'push press',
  'poussé jeté',
  'développé élan',
  'high pull',
  'sdhp',
  'thruster',
  'squat développé',
  'front squat et développé',
  'wall ball',
  'wb',
  'lancer de médecine ball',
  'kb swing',
  'balancé kettlebell',
  'swing',
  'turkish get up',
  'tgu',
  'lever turc',
  'burpees',
  'box jump',
  'saut sur box',
  'saut caisse',
  'air squat',
  'saut vertical',
  'jump squat',
  'broad jump',
  'saut horizontal',
  'corde à sauter',
  'skipping',
  'jump rope',
  'skakanka',
  'double under',
  'du',
  'single under',
  'lancer de balle',
  'ball slam',
  'slam ball',
  'farmer walk',
  'farmer carry',
  'marche du fermier',
  'porter lourd',
  'spacer farmera',
  'dball',
  'atlas stone',
  'sled push',
  'pousser le traîneau',
  'sled pull',
  'tirer le traîneau',
  'rope climb',
  'grimper à la corde',
  'handstand walk',
  'hsw',
  'atr',
  'handstand',
  'poirier',
  'équilibre sur les mains',
  'stanie na rękach',
  'planche calisthénie',
  'planche lestée au vide',
  'l-sit',
  'l sit',
  'human flag',
  'drapeau humain',
  'lever',
  'courir',
  'jogging',
  'footing',
  'running',
  'bieganie',
  'tapis de course',
  'tapis roulant',
  'treadmill',
  'bieżnia',
  'marche inclinée',
  '12-3-30',
  'course à pied',
  'vélo',
  'bike',
  'cyclisme',
  'rower',
  "vélo d'appartement",
  'vélo stationnaire',
  'spinning',
  'rpm',
  'assault bike',
  'air bike',
  'airdyne',
  'echo bike',
  'rameur',
  'aviron',
  'ergomètre',
  'wioślarz',
  'ski erg',
  'ski',
  'elliptique',
  'crosstrainer',
  'orbitrek',
  'stairmaster',
  'escaliers',
  "simulateur d'escalier",
  'stair climber',
  'jumping jack',
  'pantin',
  'pajacyki',
  'high knees',
  'genoux hauts',
  'montées de genoux',
  'talon fesse',
  'nager',
  'piscine',
  'swimming',
  'pływanie',
  'boxe',
  'boxing',
  'sac de boxe',
  'punching ball',
  'shadow boxing',
  'marcher',
  'walking',
  'rucking',
  'rando sac à dos',
  'worlds greatest stretch',
  'pigeon',
  'étirement fessier',
  'ouverture de hanches',
  'étirement ischios',
  'étirement arrière de cuisse',
  'étirement quadriceps',
  'étirement psoas',
  'grand écart',
  'split',
  'étirement dos',
  'étirement du dos',
  'étirement épaule',
  'mobilité épaule',
  'mobilité hanche',
  'étirement hanche',
  'étirement mollet',
  'mobilité cheville',
  'yoga',
  'downward dog',
  'massage',
  'automassage',
  'auto-massage',
  'Presse à triceps',
  'Triceps press machine',
  'Dips buste droit',
  'Triceps dip',
  'Tirage vertical prise neutre serrée',
  'Close neutral-grip lat pulldown',
  'Tractions prise neutre',
  'Neutral-grip pull-up',
  'Machine multi-hanches',
  'Multi-hip machine',
  'Développé couché avec pause',
  'Paused bench press',
  'Squat avec pause',
  'Paused squat',
  'Soulevé de terre avec pause',
  'Paused deadlift',
  'Superman tenu',
  'Superman hold',
  'Pont fessier tenu',
  'Glute bridge hold',
  'Fente tenue immobile',
  'Isometric split squat hold',
  'Développé couché haltère à un bras',
  'Single-arm dumbbell bench press',
  'Développé couché haltères alterné',
  'Alternating dumbbell bench press',
  'Développé incliné haltère à un bras',
  'Single-arm incline dumbbell press',
  'Développé épaules haltère à un bras',
  'Single-arm dumbbell shoulder press',
  'Développé épaules haltères alterné',
  'Alternating dumbbell shoulder press',
  'Développé épaules kettlebell à un bras',
  'Single-arm kettlebell press',
  'Curl haltères alterné',
  'Alternating dumbbell curl',
  'Leg extension à une jambe',
  'Single-leg extension',
  'Presse à une jambe',
  'Single-leg press',
  'Butterfly à un bras',
  'Single-arm machine fly',
  'Développé incliné machine convergente à un bras',
  'Single-arm iso-lateral incline press',
  'Rowing machine à un bras',
  'Single-arm iso-lateral row',
  'Développé poitrine à la poulie à un bras',
  'Single-arm cable chest press',
  'alterné',
  'mięśnie piersiowe',
  'klatka piersiowa',
  'upper back',
  'najszerszy grzbietu',
  'grzbiet',
  'trapezius',
  'kaptur',
  'czworoboczny',
  'spinal erectors',
  'dolne plecy',
  'dół pleców',
  'prostowniki grzbietu',
  'lędźwie',
  'shoulder',
  'deltoids',
  'bark',
  'naramienne',
  'front delts',
  'anterior delt',
  'przód barku',
  'przedni akton',
  'side delts',
  'lateral delt',
  'bok barku',
  'środkowy akton',
  'rear delts',
  'posterior delt',
  'tył barku',
  'tylny akton',
  'shoulder rehab',
  'stożek rotatorów',
  'rotatory',
  'bicep',
  'dwugłowy ramienia',
  'ręce',
  'tricep',
  'trójgłowy',
  'forearm',
  'grip strength',
  'przedramię',
  'chwyt',
  'siła chwytu',
  'six pack',
  'stomach',
  'belly',
  'mięśnie brzucha',
  'kaloryfer',
  'love handles',
  'waist',
  'skośne brzucha',
  'boczki',
  'talia',
  'thighs',
  'czworogłowe',
  'czworogłowy uda',
  'przód uda',
  'hams',
  'dwugłowe uda',
  'dwójki',
  'tył uda',
  'glute',
  'butt',
  'pośladek',
  'pupa',
  'glute medius',
  'side glutes',
  'outer hip',
  'pośladkowy średni',
  'bok biodra',
  'inner thigh',
  'adductors',
  'groin',
  'przywodziciele',
  'wewnętrzna strona uda',
  'łydka',
  'shins',
  'tibialis',
  'piszczel',
  'piszczelowy przedni',
  'kark',
  'mięśnie szyi',
  'hip flexor',
  'zginacze bioder',
  'biodrowo lędźwiowy',
  'body weight',
  'no equipment',
  'at home',
  'masa ciała',
  'w domu',
  'bez obciążenia',
  'bar',
  'gryf',
  'ze sztangą',
  'ez curl bar',
  'gryf łamany',
  'sztanga łamana',
  'gryf trapowy',
  'sztanga sześciokątna',
  'swiss bar',
  'football bar',
  'gryf szwajcarski',
  'dumbbells',
  'dbs',
  'hantla',
  'z hantlami',
  'sztangielki',
  'kettlebells',
  'kettlebelle',
  'odważnik kulowy',
  'smith machine',
  'maszyna smitha',
  'weight machine',
  'selectorized',
  'maszyna ze stosem',
  'na maszynie',
  'maszyna na talerze',
  'cables',
  'pulley',
  'cablemachine',
  'brama',
  'na wyciągu',
  'linka',
  'resistance band',
  'bands',
  'gumy',
  'taśma oporowa',
  'z gumą',
  'ring',
  'gymnastic rings',
  'kółka gimnastyczne',
  'suspension trainer',
  'suspension straps',
  'taśmy trx',
  'pull up bar',
  'chin up bar',
  'na drążku',
  'parallel bars',
  'dip bars',
  'na poręczach',
  'stability ball',
  'exercise ball',
  'piłka gimnastyczna',
  'duża piłka',
  'medicine ball',
  'worek z piaskiem',
  'worek',
  'skrzynia',
  'flat bench',
  'ławka płaska',
  'ławka skośna',
  'skos',
  'decline bench',
  'skos ujemny',
  'sanie',
  'wózek z obciążeniem',
  'kółko do brzucha',
  'wałek do brzucha',
  'wałek',
  'roller',
  'rolowanie',
  'battle ropes',
  'liny bojowe',
  'liny',
  'skipping rope',
  'weight plate',
  'talerz',
  'krążek',
  'półsztanga',
  'preacher bench',
  "captain's chair",
  'krzesło rzymskie',
  'roman chair',
  'ławka rzymska',
  'weight vest',
  'weighted vest',
  'kamizelka',
  'conditioning',
  'kondycja',
  'wytrzymałość',
  'kardio',
  'mobility',
  'flexibility',
  'stretches',
  'mobilność',
  'rozciągające',
  'rozgrzewka',
  'olympic lifts',
  'olympic weightlifting',
  'podnoszenie ciężarów',
  'dwubój',
  'plyometrics',
  'jumps',
  'explosive',
  'skoki',
  'plyometria',
  'siłacz',
  'core stability',
  'stabilizacja',
  'mięśnie głębokie',
  'gymnastics',
  'statics',
  'gimnastyka',
  'functional training',
  'trening funkcjonalny',
  'calisthenics',
  'kalistenika',
  'bodyweight exercise',
  'ćwiczenia bez sprzętu',
  'unilateral',
  'single arm',
  'single leg',
  'one side',
  'jednostronnie',
  'jednorącz',
  'jednonóż',
  'alternating',
  'single side',
  'naprzemiennie',
  'barbell bench',
  'wyciskanie na ławce',
  'wyciskanie na płaskiej',
  'ławka',
  'standing chest press',
  'wyciskanie na klatkę',
  'machine chest press',
  'machine bench',
  'wyciskanie na maszynie',
  'wyciskanie siedząc na klatkę',
  'converging machine',
  'iso lateral',
  'maszyna konwergentna',
  'incline press',
  'incline bench press',
  'upper chest',
  'wyciskanie na skosie',
  'wyciskanie na ławce skośnej',
  'góra klatki',
  'skos dodatni',
  'decline press',
  'lower chest',
  'wyciskanie na skosie ujemnym',
  'głową w dół',
  'dół klatki',
  'wyciskanie z podłogi',
  'wyciskanie na podłodze',
  'pin press',
  'board press',
  'partial bench',
  'wyciskanie z deską',
  'częściowe wyciskanie',
  'close grip bench press',
  'narrow bench',
  'wyciskanie wąsko',
  'wyciskanie wąskim chwytem',
  'chest fly',
  'dumbbell flys',
  'flyes',
  'rozpiętki z hantlami',
  'otwarcia',
  'pec deck machine',
  'chest fly machine',
  'machine fly',
  'rozpiętki na maszynie',
  'motylek',
  'cable crossover',
  'cable chest fly',
  'rozpiętki na bramie',
  'krzyżowanie linek',
  'rozpiętki na wyciągu',
  'dumbbell pullover',
  'przenoszenie hantla za głowę',
  'przenoszenie za głowę',
  'dip',
  'parallel bar dips',
  'dipy',
  'bench dip',
  'chair dips',
  'triceps dips',
  'dipy na ławce',
  'pompki tyłem',
  'pompki odwrotne',
  'push ups',
  'press up',
  'press ups',
  'pompka',
  'pompki klasyczne',
  'close grip push up',
  'triceps push up',
  'pompki wąskie',
  'pompki na triceps',
  'easy push up',
  'beginner push up',
  'pompki dla początkujących',
  'clap push up',
  'plyo push up',
  'pompki z klaśnięciem',
  'strict press',
  'standing press',
  'wyciskanie żołnierskie',
  'wyciskanie na barki',
  'wyciskanie sztangi nad głowę',
  'arnoldki',
  'behind the neck press',
  'wyciskanie zza karku',
  'wyciskanie zza głowy',
  'landmine shoulder press',
  'wyciskanie półsztangi',
  'side raise',
  'side lateral raise',
  'lateral raises',
  'unoszenie ramion bokiem',
  'unoszenie hantli bokiem',
  'wznosy ramion bokiem',
  'wznosy',
  'front raises',
  'unoszenie przodem',
  'unoszenie ramion przodem',
  'wznosy przodem',
  'rear delt raise',
  'bent over lateral raise',
  'reverse flyes',
  'rear fly',
  'rozpiętki odwrotne',
  'wznosy w opadzie',
  'unoszenie w opadzie tułowia',
  'rear delt machine',
  'odwrotny motylek',
  'face pulls',
  'rope face pull',
  'przyciąganie do twarzy',
  'przyciąganie liny do twarzy',
  'upright rows',
  'podciąganie sztangi do brody',
  'podciąganie wzdłuż tułowia',
  'wiosłowanie pionowe',
  'shrugs',
  'trap raise',
  'wzruszanie ramion',
  'unoszenie barków',
  'external rotation',
  'internal rotation',
  'rotacja zewnętrzna',
  'rotacja wewnętrzna',
  'rotacja barku',
  'pike pushup',
  'pompki pike',
  'pompki na barki',
  'handstand pushup',
  'pompki w staniu na rękach',
  'rows',
  'back row',
  'wiosło',
  'barbell row',
  'bb row',
  'wiosłowanie sztangą',
  'wiosłowanie w opadzie',
  'pendlay row',
  'one arm row',
  'single arm row',
  'dumbbell row',
  'wiosłowanie jednorącz',
  'wiosłowanie hantlem',
  't bar row',
  'wiosłowanie półsztangą',
  'wiosłowanie t bar',
  'chest supported row',
  'machine row',
  'wiosłowanie z podparciem',
  'wiosłowanie na maszynie',
  'seated cable row',
  'cable row',
  'low row',
  'low pulley row',
  'wyciąg dolny',
  'przyciąganie wyciągu dolnego',
  'wiosłowanie siedząc',
  'przyciąganie do brzucha',
  'lat pull down',
  'pull down',
  'cable pulldown',
  'wyciąg górny',
  'ściąganie wyciągu górnego',
  'ściąganie do klatki',
  'drążek do klatki',
  'close grip pulldown',
  'v bar pulldown',
  'ściąganie wąsko',
  'straight arm pushdown',
  'lat pushdown',
  'cable pullover',
  'ściąganie na prostych ramionach',
  'narciarz',
  'pull ups',
  'pullups',
  'podciąganie na drążku',
  'podciąganie nachwytem',
  'chin ups',
  'chinup',
  'underhand pull up',
  'podciąganie podchwytem',
  'assisted pull up',
  'assisted chin up',
  'podciąganie z gumą',
  'podciąganie ze wspomaganiem',
  'podciąganie dla początkujących',
  'negative pull up',
  'negatywne podciąganie',
  'negatywy',
  'inverted rows',
  'bodyweight row',
  'ring row',
  'podciąganie australijskie',
  'wiosłowanie odwrócone',
  'scapular pull up',
  'scapula pull',
  'podciąganie łopatkowe',
  'retrakcja łopatek',
  'bar hang',
  'hanging',
  'zwis',
  'zwis na drążku',
  'wiszenie',
  'muscle ups',
  'wspieranie siłowe',
  'wejście siłą',
  'back extensions',
  'hyperextensions',
  'hyper',
  'superman',
  'prostowanie tułowia',
  'wyprosty tułowia',
  'wyprosty na ławce rzymskiej',
  'opady tułowia',
  'reverse hyper',
  'reverse hyperextension',
  'odwrotne wyprosty',
  'rope climbing',
  'wchodzenie po linie',
  'wspinanie po linie',
  'bicep curl',
  'biceps curls',
  'arm curl',
  'uginanie ramion',
  'uginanie przedramion',
  'uginanie na biceps',
  'scott curl',
  'preacher curls',
  'uginanie na modlitewniku',
  'hammer curls',
  'neutral grip curl',
  'uginanie młotkowe',
  'młotki',
  'reverse curls',
  'overhand curl',
  'uginanie nachwytem',
  'spider curls',
  'uginanie pająk',
  'concentration curl',
  'uginanie w podporze o kolano',
  'uginanie skoncentrowane',
  'incline curl',
  'uginanie na ławce skośnej',
  'triceps pushdown',
  'tricep pushdown',
  'rope pushdown',
  'cable pushdown',
  'triceps extension',
  'prostowanie ramion',
  'prostowanie ramion na wyciągu',
  'ściąganie na triceps',
  'wyciąg na triceps',
  'lying triceps extension',
  'skull crushers',
  'nose breaker',
  'wyciskanie francuskie',
  'francuz',
  'francuskie leżąc',
  'overhead triceps extension',
  'overhead tricep extension',
  'triceps behind head',
  'wyciskanie francuskie siedząc',
  'prostowanie zza głowy',
  'francuskie zza głowy',
  'tricep kickback',
  'triceps kickbacks',
  'prostowanie ramienia w opadzie',
  'kickback',
  'bodyweight triceps extension',
  'prostowanie ramion z masą ciała',
  'wrist curls',
  'wrist extension',
  'forearm curl',
  'uginanie nadgarstków',
  'prostowanie nadgarstków',
  'nadgarstki',
  'grip training',
  'hand gripper',
  'plate pinch',
  'ściskacz',
  'ściskanie',
  'trening chwytu',
  'squats',
  'przysiady',
  'siady',
  'siad',
  'barbell squat',
  'high bar squat',
  'przysiad ze sztangą',
  'przysiad na plecach',
  'przysiad tylny',
  'low bar squat',
  'przysiad low bar',
  'front squats',
  'przysiad przedni',
  'przysiad ze sztangą z przodu',
  'overhead squats',
  'przysiad rwaniowy',
  'przysiad ze sztangą nad głową',
  'sumo squat',
  'plie squat',
  'przysiad sumo',
  'goblet squats',
  'goblet',
  'przysiad goblet',
  'przysiad pucharowy',
  'hack squats',
  'hack przysiad',
  'hak przysiad',
  'hack maszyna',
  'belt squats',
  'przysiad z pasem',
  'leg press machine',
  'wyciskanie nogami',
  'wypychanie nogami',
  'prasa do nóg',
  'sissy squats',
  'leg extensions',
  'quad extension',
  'knee extension',
  'prostowanie nóg siedząc',
  'wyprosty nóg',
  'prostowanie kolan',
  'leg curls',
  'hamstring curls',
  'uginanie nóg na maszynie',
  'dwójki na maszynie',
  'lying leg curl',
  'prone leg curl',
  'uginanie nóg leżąc',
  'seated leg curl',
  'uginanie nóg siedząc',
  'nordic curl',
  'nordic hamstring curl',
  'nordyckie',
  'uginanie nordyckie',
  'deadlifts',
  'dead lift',
  'martwe ciągi',
  'martwy',
  'conventional deadlift',
  'klasyczny martwy ciąg',
  'martwy ciąg klasyczny',
  'rack pulls',
  'block pull',
  'martwy ciąg z podwyższenia',
  'częściowy martwy ciąg',
  'sumo deadlift',
  'martwy ciąg sumo',
  'romanian deadlifts',
  'stiff leg deadlift',
  'straight leg deadlift',
  'rumuński martwy ciąg',
  'martwy ciąg na prostych nogach',
  'single leg deadlift',
  'one leg deadlift',
  'martwy ciąg na jednej nodze',
  'good mornings',
  'dzień dobry',
  'skłony ze sztangą',
  'hip thrusts',
  'barbell hip thrust',
  'wypychanie bioder',
  'unoszenie bioder ze sztangą',
  'glute bridges',
  'hip bridge',
  'hip raise',
  'mostek biodrowy',
  'mostek',
  'unoszenie bioder',
  'cable pull through',
  'przeciąganie linki między nogami',
  'hip abductor',
  'hip abduction machine',
  'clamshell',
  'odwodzenie nóg',
  'odwodzenie nogi',
  'odwodziciele',
  'muszelka',
  'hip adductor',
  'hip adduction machine',
  'przywodzenie nóg',
  'przywodzenie nogi',
  'lateral band walk',
  'monster walk',
  'chodzenie z gumą',
  'spacer z gumą',
  'glute kickback',
  'cable kickback',
  'donkey kicks',
  'odwodzenie nogi w tył',
  'wykop w tył',
  'zakopywanie',
  'knee drive',
  'hip flexion',
  'unoszenie kolana',
  'calf raises',
  'heel raise',
  'standing calf raise',
  'wspięcia na palce',
  'unoszenie pięt',
  'łydki stojąc',
  'seated calf raise',
  'wspięcia siedząc',
  'łydki siedząc',
  'tibialis raise',
  'toe raise',
  'shin raise',
  'unoszenie palców stóp',
  'lunges',
  'wykrok',
  'zakrok',
  'zakroki',
  'reverse lunge',
  'backward lunge',
  'wykroki w tył',
  'walking lunges',
  'wykroki chodzone',
  'wykroki w marszu',
  'lateral lunge',
  'side lunges',
  'wykroki boczne',
  'wykrok w bok',
  'curtsy lunge',
  'wykrok skrzyżny',
  'wykrok dygnięcie',
  'bulgarian squat',
  'bulgarian lunge',
  'rear foot elevated split squat',
  'przysiad bułgarski',
  'bułgary',
  'bułgarskie',
  'step ups',
  'box step up',
  'wejścia na ławkę',
  'wejścia na skrzynię',
  'wchodzenie na podwyższenie',
  'pistol squat',
  'one leg squat',
  'single leg squats',
  'przysiad na jednej nodze',
  'pistolet',
  'air squats',
  'bodyweight squat',
  'przysiady bez obciążenia',
  'przysiad z masą ciała',
  'wall squat',
  'krzesełko',
  'krzesełko przy ścianie',
  'crunches',
  'ab crunch',
  'ćwiczenia na brzuch',
  'spięcia brzucha',
  'spięcia',
  'cable crunch',
  'kneeling cable crunch',
  'allahy',
  'spięcia na wyciągu',
  'reverse crunch',
  'lower abs',
  'odwrotne spięcia',
  'dolne partie brzucha',
  'bicycle crunch',
  'bicycles',
  'rowerek',
  'nożyce rowerek',
  'sit ups',
  'situps',
  'siady z leżenia',
  'pełne brzuszki',
  'leg raises',
  'hanging leg raise',
  'knee raise',
  'unoszenie nóg',
  'wznosy nóg',
  'unoszenie nóg w zwisie',
  'unoszenie kolan',
  'lying leg raise',
  'flutter kicks',
  'unoszenie nóg leżąc',
  'nożyce',
  'v up',
  'v ups',
  'scyzoryk',
  'scyzoryki',
  'planks',
  'front plank',
  'forearm plank',
  'deska przodem',
  'podpór przodem',
  'side planks',
  'deska boczna',
  'deska bokiem',
  'reverse plank',
  'deska odwrotna',
  'podpór tyłem',
  'hollow body hold',
  'hollow rock',
  'kołyska',
  'łódeczka',
  'dead bugs',
  'martwy robak',
  'bird dogs',
  'ptak pies',
  'mountain climbers',
  'wspinaczka',
  'wspinaczka górska',
  'ab rollout',
  'ab wheel rollout',
  'kółko',
  'rolowanie kółkiem',
  'knee tuck',
  'pike',
  'suspended knee tuck',
  'przyciąganie kolan',
  'russian twists',
  'rosyjskie skręty',
  'skręty tułowia',
  'wood chop',
  'cable woodchopper',
  'cable rotation',
  'drwal',
  'rąbanie drewna',
  'rotacje tułowia',
  'pallof press',
  'anti rotation press',
  'wyciskanie pallofa',
  'antyrotacja',
  'side bends',
  'dumbbell side bend',
  'skłony boczne',
  'skłony w bok',
  'vacuum',
  'próżnia',
  'wciąganie brzucha',
  'dragon flags',
  'smocza flaga',
  'cleans',
  'power clean',
  'zarzut siłowy',
  'zarzuty',
  'high pulls',
  'clean pull',
  'snatch pull',
  'ciąg do zarzutu',
  'wysoki ciąg',
  'snatches',
  'power snatch',
  'rwanie siłowe',
  'clean & jerk',
  'clean and press',
  'zarzut i podrzut',
  'zarzut i wyciskanie',
  'split jerk',
  'push jerk',
  'wyciskopodrzut',
  'wybicie',
  'thrusters',
  'squat to press',
  'przysiad z wyciskaniem',
  'thrustery',
  'wall balls',
  'wall ball shot',
  'rzuty piłką o ścianę',
  'rzuty do ściany',
  'man makers',
  'devil press',
  'wiosłowanie renegata',
  'swings',
  'kettlebell swings',
  'wymachy kettlebell',
  'swing kettlem',
  'wymach',
  'turkish getup',
  'get up',
  'tureckie wstawanie',
  'wstawanie tureckie',
  'windmill',
  'wiatrak',
  'halos',
  'krążenia wokół głowy',
  'figure 8',
  'ósemka',
  'around the world',
  'padnij powstań',
  'krokodylki',
  'box jumps',
  'jump on box',
  'wskoki na skrzynię',
  'skoki na skrzynię',
  'squat jump',
  'jump squats',
  'tuck jump',
  'przysiad z wyskokiem',
  'wyskoki',
  'skok w górę',
  'broad jumps',
  'long jump',
  'bounds',
  'skok w dal',
  'skoki w dal',
  'skater jumps',
  'skaters',
  'lateral hop',
  'łyżwiarz',
  'skoki boczne',
  'jumping rope',
  'rope skipping',
  'skakanie na skakance',
  'double unders',
  'podwójne skoki',
  'podwójna skakanka',
  'jumping jacks',
  'star jumps',
  'pajac',
  'bieg z wysokim unoszeniem kolan',
  'skip a',
  'butt kicks',
  'skip c',
  'pięty do pośladków',
  'medicine ball throw',
  'ball slams',
  'rzuty piłką',
  'rzut piłką lekarską',
  'rope waves',
  'fale linami',
  'farmers walk',
  'farmers carry',
  'loaded carry',
  'carries',
  'carry',
  'noszenie ciężarów',
  'suitcase carry',
  'spacer z walizką',
  'overhead carry',
  'waiter walk',
  'spacer z ciężarem nad głową',
  'stone lift',
  'atlas stones',
  'keg',
  'sandbag to shoulder',
  'kula atlasa',
  'kamienie',
  'beczka',
  'tire flip',
  'tyre flip',
  'przerzucanie opony',
  'opona',
  'sledgehammer',
  'sledgehammer tire',
  'uderzanie młotem',
  'młot',
  'sled pushes',
  'prowler push',
  'pchanie sanek',
  'sanki',
  'pchanie sań',
  'sled drag',
  'sled pulls',
  'ciągnięcie sanek',
  'ciągnięcie sań',
  'animal flow',
  'animal walk',
  'crawl',
  'chód zwierząt',
  'na czworakach',
  'handstand walking',
  'walking on hands',
  'chodzenie na rękach',
  'handstands',
  'freestanding handstand',
  'hand balance',
  'stójka',
  'stójka na rękach',
  'wall walks',
  'wejście na ścianę',
  'wspinanie po ścianie',
  'planche lean',
  'planche hold',
  'planszeta',
  'waga na rękach',
  'l sits',
  'l hold',
  'poziomka',
  'kątówka',
  'human flags',
  'flaga',
  'ludzka flaga',
  'front levers',
  'waga przodem',
  'back levers',
  'waga tyłem',
  'iron cross',
  'krzyż na kółkach',
  'crow pose',
  'crow',
  'kruk',
  'pozycja kruka',
  'support hold',
  'ring support',
  'podpór na poręczach',
  'balance',
  'single leg balance',
  'równowaga',
  'run',
  'jog',
  'bieg',
  'biegi',
  'trucht',
  'treadmill run',
  'treadmill walk',
  'bieżnia mechaniczna',
  'na bieżni',
  'sprints',
  'sprinty',
  'interwały',
  'cycling',
  'exercise bike',
  'stationary bike',
  'biking',
  'rowerek stacjonarny',
  'spin bike',
  'indoor cycling',
  'airbike',
  'fan bike',
  'rower powietrzny',
  'rowing machine',
  'rowing erg',
  'erg',
  'wiosła',
  'ergometr',
  'wiosłowanie na ergometrze',
  'skiing',
  'narty',
  'elliptical',
  'cross trainer',
  'eliptyk',
  'stairs',
  'stair machine',
  'step mill',
  'schody',
  'wchodzenie po schodach',
  'shadowboxing',
  'heavy bag',
  'punching bag',
  'boks',
  'walka z cieniem',
  'worek bokserski',
  'swim',
  'pool',
  'basen',
  'pływać',
  'agility',
  'agility ladder',
  'footwork',
  'drabinka',
  'zwinność',
  'walk',
  'hike',
  'spacer',
  'marsz',
  'chodzenie',
  'hamstring stretch',
  'rozciąganie dwugłowych',
  'rozciąganie tyłu uda',
  'hip stretch',
  'hip opener',
  'hip mobility',
  'rozciąganie bioder',
  'otwieranie bioder',
  'mobilność bioder',
  'couch stretch',
  'quad stretch',
  'rozciąganie czworogłowych',
  'rozciąganie przodu uda',
  'pigeon pose',
  'glute stretch',
  'gołąb',
  'rozciąganie pośladków',
  'splits',
  'front split',
  'side split',
  'szpagat',
  'back stretch',
  'spine mobility',
  'rozciąganie pleców',
  'mobilność kręgosłupa',
  "child's pose",
  'pozycja dziecka',
  'cat cow',
  'koci grzbiet',
  'cobra stretch',
  'kobra',
  'pies z głową w dół',
  'shoulder stretch',
  'shoulder mobility',
  'rozciąganie barków',
  'mobilność barków',
  'chest stretch',
  'doorway stretch',
  'rozciąganie klatki',
  'triceps stretch',
  'lat stretch',
  'calf stretch',
  'rozciąganie łydek',
  'ankle mobility',
  'mobilność kostki',
  'wrist mobility',
  'wrist stretch',
  'mobilność nadgarstków',
  'foam rolling',
  'self massage',
  'smr',
  'masaż',
  'wyciskanie na ławce płaskiej',
  'curl',
  'biceps curl',
  'épaulé',
  'wyciskanie skośne',
  'z press',
  'développé couché avec pause',
  'Wyciskanie sztangi leżąc',
  'développé couché haltère à un bras',
  'développé couché haltères alterné',
  'Wyciskanie hantli leżąc',
  'Wyciskanie na maszynie ze stosem',
  'Wyciskanie na maszynie na talerze',
  'convergente',
  'rails',
  'smith convergente',
  'à plat',
  'Wyciskanie leżąc na maszynie konwergentnej',
  'Wyciskanie leżąc na suwnicy Smitha',
  'Wyciskanie sztangi leżąc szerokim chwytem',
  'Wyciskanie Spoto',
  'Wyciskanie leżąc z uniesionymi nogami (Larsen)',
  'Wyciskanie hantli leżąc chwytem neutralnym',
  'Wyciskanie złączonych hantli leżąc',
  'Wyciskanie leżąc gryfem szwajcarskim',
  'Wyciskanie leżąc do szyi (gilotyna)',
  'Wyciskanie leżąc z łańcuchami',
  'Wyciskanie sztangi leżąc z gumami',
  'Wyciskanie kettlebelli leżąc',
  'Wyciskanie hantli na piłce',
  'développé poitrine à la poulie à un bras',
  'Wyciskanie na wyciągach stojąc',
  'Wyciskanie na klatkę z gumą',
  'Wyciskanie Svenda z talerzem',
  'Wyciskanie landmine oburącz',
  'Wyciskanie sztangi z podłogi',
  'Wyciskanie hantli z podłogi',
  'Wyciskanie kettlebella z podłogi jednorącz',
  'Wyciskanie z podłogi w mostku biodrowym',
  'Wyciskanie leżąc z ograniczników (pin press)',
  'Wyciskanie leżąc na desce (board press)',
  'Wyciskanie sztangi na ławce skośnej',
  'développé incliné haltère à un bras',
  'Wyciskanie hantli na ławce skośnej',
  'Wyciskanie skośne na suwnicy Smitha',
  'Wyciskanie skośne na maszynie ze stosem',
  'Wyciskanie skośne na maszynie na talerze',
  'développé incliné machine convergente à un bras',
  'Wyciskanie skośne na maszynie konwergentnej',
  'Wyciskanie skośne na wyciągach',
  'Wyciskanie hantli skośnie chwytem neutralnym',
  'Wyciskanie skośne podchwytem',
  'Wyciskanie skośne wąskim chwytem',
  'Wyciskanie sztangi głową w dół',
  'Wyciskanie hantli głową w dół',
  'Wyciskanie głową w dół na suwnicy Smitha',
  'Wyciskanie w dół na maszynie ze stosem',
  'Wyciskanie w dół na maszynie na talerze',
  'Wyciskanie w dół na maszynie konwergentnej',
  'Wyciskanie sztangi wąskim chwytem',
  'Wyciskanie wąsko gryfem łamanym',
  'Wyciskanie wąsko na suwnicy Smitha',
  'Wyciskanie hantli wąsko',
  'Wyciskanie leżąc podchwytem',
  'JM press',
  'Rozpiętki z hantlami leżąc',
  'Rozpiętki z hantlami na ławce skośnej',
  'Rozpiętki z hantlami głową w dół',
  'Rozpiętki leżąc na wyciągach',
  'Rozpiętki na ławce skośnej na wyciągach',
  'Rozpiętki z hantlami na podłodze',
  'Rozpiętki na kółkach',
  'Rozpiętki na taśmach',
  'butterfly à un bras',
  'Butterfly na maszynie',
  'Krzyżowanie linek z góry na dół',
  'Krzyżowanie linek na wysokości klatki',
  'Krzyżowanie linek z dołu do góry',
  'Rozpiętka na wyciągu jednorącz',
  'Rozpiętki stojąc z gumą',
  'Przenoszenie hantli za głowę',
  'Pullover ze sztangą',
  'Pullover gryfem łamanym',
  'Pullover na maszynie',
  'Pullover leżąc na wyciągu',
  'dips buste droit',
  'Dipy na poręczach',
  'Dipy z pochylonym tułowiem',
  'Dipy na maszynie ze wspomaganiem',
  'Dipy z gumą',
  'Dipy negatywne',
  'presse à triceps',
  'Dipy siedząc na maszynie',
  'Dipy siedząc na maszynie na talerze',
  'Dipy na prostym drążku',
  'Dipy na kółkach',
  'Dipy na kółkach z kipem',
  'Dipy na kółkach z obróconymi dłońmi',
  'Dipy bułgarskie na kółkach',
  'Dipy koreańskie',
  'Dipy rosyjskie',
  'Impossible dips',
  'Dipy łucznicze na kółkach',
  'Dipy w poziomce',
  'Dipy na ławce',
  'Dipy na ławce ze stopami na podwyższeniu',
  'Wyciskanie sztangi nad głowę stojąc',
  'Wyciskanie sztangi nad głowę siedząc',
  'Wyciskanie hantli nad głowę siedząc',
  'développé épaules haltère à un bras',
  'développé épaules haltères alterné',
  'Wyciskanie hantli nad głowę stojąc',
  'Wyciskanie Arnolda',
  'Wyciskanie na barki na suwnicy Smitha',
  'Wyciskanie na barki na maszynie ze stosem',
  'Wyciskanie na barki na maszynie na talerze',
  'Wyciskanie na barki na maszynie konwergentnej',
  'Wyciskanie sztangi zza karku',
  'développé épaules kettlebell à un bras',
  'Wyciskanie dwóch kettlebelli nad głowę',
  'Wyciskanie kettlebella do góry dnem',
  'Wyciskanie na barki na wyciągu',
  'Wyciskanie gumy nad głowę',
  'Wyciskanie nad głowę w klęku',
  'Wyciskanie siedząc na podłodze (Z press)',
  'Wyciskanie Bradforda',
  'Wyciskanie kubańskie',
  'Viking press',
  'Wyciskanie belki (log)',
  'Wyciskanie grubego gryfu nad głowę',
  'Wyciskanie wielkiej hantli (circus)',
  'Wyciskanie Sottsa',
  'Wyciskanie landmine jednorącz',
  'Wyciskanie landmine w klęku',
  'Unoszenie hantli bokiem',
  'Unoszenie hantli bokiem siedząc',
  'Unoszenie ramienia bokiem na wyciągu dolnym',
  'Unoszenie ramion bokiem na maszynie',
  'Unoszenie ramion bokiem na maszynie na talerze',
  'Unoszenie ramion bokiem z gumą',
  'Unoszenie hantli bokiem leżąc na ławce skośnej',
  'Unoszenie hantli bokiem w wychyleniu',
  'Częściowe unoszenie hantli bokiem',
  'Unoszenie ramion w płaszczyźnie łopatki',
  'Unoszenie ramion w Y na wyciągu',
  'Unoszenie hantli przodem',
  'Unoszenie sztangi przodem',
  'Unoszenie talerza przodem',
  'Unoszenie ramion przodem na wyciągu',
  'Unoszenie liny przodem między nogami',
  'Unoszenie gumy przodem',
  'Unoszenie hantli przodem na ławce skośnej',
  'Kierownica z talerzem',
  'Pełne kręgi z hantlami',
  'Odwrotne rozpiętki siedząc w opadzie',
  'Odwrotne rozpiętki stojąc w opadzie',
  'Odwrotne rozpiętki na ławce skośnej',
  'Odwrotne rozpiętki na wyciągu dolnym',
  'Odwrotne rozpiętki na wyciągach górnych',
  'Odwrotne rozpiętki na taśmach',
  'Rozciąganie gumy przed klatką',
  'Unoszenie Y-T-W na ławce skośnej',
  'Odwrotny butterfly na maszynie',
  'Face pull z liną',
  'Face pull z gumą',
  'Face pull na taśmach',
  'Podciąganie hantli wzdłuż tułowia',
  'Podciąganie sztangi wzdłuż tułowia',
  'Podciąganie gryfu łamanego wzdłuż tułowia',
  'Podciąganie drążka wyciągu wzdłuż tułowia',
  'Podciąganie wzdłuż tułowia na suwnicy Smitha',
  'Podciąganie kettlebella wzdłuż tułowia',
  'Podciąganie gumy wzdłuż tułowia',
  'Szrugsy z hantlami',
  'Szrugsy ze sztangą',
  'Szrugsy ze sztangą za plecami',
  'Szrugsy na suwnicy Smitha',
  'Szrugsy ze sztangą trap bar',
  'Szrugsy na maszynie',
  'Szrugsy na wyciągu',
  'Szrugsy na ławce skośnej',
  'Szrugsy nad głową',
  'Rotacja zewnętrzna z gumą',
  'Rotacja zewnętrzna na wyciągu',
  'Rotacja zewnętrzna z hantlą leżąc bokiem',
  'Rotacja wewnętrzna z gumą',
  'Rotacja wewnętrzna na wyciągu',
  'Rotacja zewnętrzna z ramieniem pod 90°',
  'Wiosłowanie sztangą w opadzie',
  'Wiosłowanie sztangą szerokim chwytem',
  'Wiosłowanie hantlami w opadzie na tył barków',
  'Wiosłowanie sztangą podchwytem',
  'Wiosłowanie Pendlaya',
  'Wiosłowanie dwiema hantlami w opadzie',
  'Wiosłowanie na suwnicy Smitha',
  'Wiosłowanie dwoma kettlebellami',
  'Wiosłowanie z gumą w opadzie',
  'Gorilla row z kettlebellami',
  'Wiosłowanie sztangą trap bar',
  'Kroc row',
  'Wiosłowanie hantlą jednorącz',
  'Wiosłowanie kettlebellem jednorącz',
  'Wiosłowanie Meadowsa',
  'Wiosłowanie na wyciągu jednorącz',
  'Wiosłowanie T-bar',
  'Wiosłowanie T-bar z podparciem klatki',
  'Wiosłowanie hantlami na ławce skośnej',
  'Wiosłowanie leżąc na wysokiej ławce (seal row)',
  'Wiosłowanie na maszynie ze stosem',
  'rowing machine à un bras',
  'Wiosłowanie na maszynie na talerze',
  'Wiosłowanie z dołu na maszynie na talerze',
  'Wiosłowanie z góry na maszynie na talerze',
  'Wiosłowanie siedząc na wyciągu wąskim chwytem',
  'Wiosłowanie siedząc na wyciągu szerokim chwytem',
  'Wiosłowanie siedząc na wyciągu podchwytem',
  'Wiosłowanie siedząc na wyciągu jednorącz',
  'Wiosłowanie z gumą siedząc',
  'Wiosłowanie stojąc na wyciągu',
  'Ściąganie drążka szerokim chwytem',
  'tirage vertical prise neutre serrée',
  'Ściąganie drążka chwytem neutralnym',
  'Ściąganie drążka podchwytem',
  'Ściąganie uchwytu jednorącz',
  'Ściąganie drążka za kark',
  'Ściąganie na maszynie ze stosem',
  'Ściąganie na maszynie na talerze',
  'Ściąganie gumy z góry',
  'Ściąganie uchwytu jednorącz w klęku',
  'Ściąganie drążka prostymi ramionami',
  'Ściąganie liny prostymi ramionami',
  'Ściąganie gumy prostymi ramionami',
  'Uginanie ramion ze sztangą',
  'Uginanie ramion gryfem łamanym',
  'curl haltères alterné',
  'Uginanie ramion z hantlami',
  'Uginanie ramion na wyciągu dolnym',
  'Uginanie ramienia na wyciągu jednorącz',
  'Uginanie ramion z gumą',
  'Uginanie ramion z kettlebellem',
  'Drag curl ze sztangą',
  'Uginanie ramion z kontrolowanym zamachem',
  'Uginanie ramion 21',
  'Uginanie ramion ze sztangą szeroko',
  'Uginanie ramion ze sztangą wąsko',
  'Uginanie Zottmana',
  'Uginanie ramion na maszynie ze stosem',
  'Uginanie ramion na maszynie na talerze',
  'Uginanie ramion na taśmach',
  'Uginanie ramienia na wyciągu zza ciała (Bayesian)',
  'Uginanie ramion na wyciągach górnych',
  'Uginanie ramion leżąc na wyciągu',
  'Uginanie młotkowe',
  'Uginanie młotkowe z liną',
  'Uginanie młotkowe w poprzek ciała',
  'Uginanie młotkowe na ławce skośnej',
  'Uginanie młotkowe na modlitewniku',
  'Uginanie ramion z hantlami na ławce skośnej',
  'Uginanie ramion na modlitewniku gryfem łamanym',
  'Uginanie ramion na modlitewniku prostym gryfem',
  'Uginanie ramienia z hantlą na modlitewniku',
  'Uginanie ramion na modlitewniku na maszynie',
  'Uginanie ramion na modlitewniku z wyciągiem',
  'Spider curl z hantlami',
  'Spider curl z gryfem łamanym',
  'Uginanie ramienia w podporze o udo',
  'Uginanie ramion nachwytem z gryfem łamanym',
  'Uginanie ramion nachwytem ze sztangą',
  'Uginanie ramion nachwytem na wyciągu',
  'Uginanie ramion nachwytem z hantlami',
  'Prostowanie ramion na wyciągu z liną',
  'Prostowanie ramion na wyciągu z drążkiem',
  'Prostowanie ramion na wyciągu z drążkiem V',
  'Prostowanie ramion na wyciągu podchwytem',
  'Prostowanie ramienia na wyciągu jednorącz',
  'Prostowanie ramion na skrzyżowanych linkach',
  'Prostowanie ramion z gumą',
  'Prostowanie ramion na maszynie',
  'Wyciskanie francuskie gryfem łamanym',
  'Wyciskanie francuskie prostym gryfem',
  'Wyciskanie francuskie hantli leżąc',
  'Wyciskanie francuskie na ławce skośnej',
  'Wyciskanie francuskie głową w dół',
  'Prostowanie ramion leżąc na wyciągu',
  'Wyciskanie francuskie na podłodze',
  'Wyciskanie Tate’a',
  'Prostowanie ramion z hantlami z przetoczeniem',
  'Prostowanie ramion z hantlą zza głowy oburącz',
  'Prostowanie ramienia z hantlą zza głowy jednorącz',
  'Prostowanie ramion zza głowy gryfem łamanym',
  'Prostowanie ramion z liną zza głowy',
  'Prostowanie ramion z kettlebellem zza głowy',
  'Prostowanie ramion zza głowy z gumą',
  'Prostowanie ramienia zza głowy na wyciągu jednorącz',
  'Prostowanie ramion z hantlami w opadzie',
  'Prostowanie ramienia w opadzie na wyciągu',
  'Uginanie nadgarstków ze sztangą',
  'Uginanie nadgarstków z hantlami',
  'Uginanie nadgarstków ze sztangą za plecami',
  'Prostowanie nadgarstków ze sztangą',
  'Prostowanie nadgarstków z hantlami',
  'Uginanie nadgarstków na wyciągu',
  'Nawijanie ciężaru na drążek (wrist roller)',
  'Pronacja i supinacja z hantlą',
  'Chwyt szczypcowy talerzy',
  'Ściskacz do dłoni',
  'Maszyna do chwytu',
  'Trzymanie sztangi',
  'Zginanie palców ze sztangą',
  'squat avec pause',
  'Przysiad ze sztangą (high bar)',
  'Przysiad ze sztangą (low bar)',
  'Przysiad na suwnicy Smitha',
  'Przysiad do skrzyni',
  'Przysiad szeroki',
  'Przysiad wąski',
  'Przysiad z gryfem safety bar',
  'Przysiad ze sztangą i łańcuchami',
  'Przysiad ze sztangą i gumami',
  'Przysiad z ograniczników (Anderson)',
  'Przysiad z piętami na podwyższeniu',
  'Przysiad Jeffersona',
  'Przysiad z hantlami wzdłuż ciała',
  'Przysiad z samą gumą',
  'Przysiad przedni ze sztangą',
  'Przysiad przedni na suwnicy Smitha',
  'Przysiad z dwoma kettlebellami z przodu',
  'Przysiad z hantlami z przodu',
  'Przysiad Zerchera',
  'Przysiad z workiem',
  'Goblet squat z hantlą',
  'Goblet squat z kettlebellem',
  'Przysiad landmine',
  'Przysiad ze sztangą nad głową',
  'Przysiad z hantlą nad głową jednorącz',
  'Przysiad z kettlebellem nad głową',
  'Przysiad sumo z hantlą',
  'Przysiad sumo z kettlebellem',
  'Przysiad na wyciągu dolnym',
  'Hack przysiad na maszynie',
  'Hack przysiad przodem do oparcia',
  'Hack przysiad ze sztangą za sobą',
  'V-squat na maszynie',
  'Pendulum squat',
  'Przysiad z pasem na maszynie',
  'Przysiad z pasem na wyciągu',
  'presse à une jambe',
  'Wyciskanie nogami na suwnicy 45°',
  'Wyciskanie nogami siedząc, siedzisko nieruchome',
  'Wyciskanie nogami siedząc, siedzisko ruchome',
  'Pionowe wyciskanie nogami',
  'Suwnica ze stopami wysoko i szeroko',
  'Suwnica ze stopami nisko i wąsko',
  'Sissy squat bez obciążenia',
  'Sissy squat na przyrządzie',
  'leg extension à une jambe',
  'Prostowanie nóg na maszynie',
  'Prostowanie nóg na maszynie na talerze',
  'Prostowanie nogi z gumą',
  'soulevé de terre avec pause',
  'Martwy ciąg',
  'Martwy ciąg ze sztangą trap bar',
  'Martwy ciąg z hantlami',
  'Martwy ciąg z kettlebellem',
  'Martwy ciąg z podwyższenia',
  'Martwy ciąg chwytem rwaniowym',
  'Martwy ciąg na maszynie',
  'Martwy ciąg z grubym gryfem',
  'Martwy ciąg ze sztangą i łańcuchami',
  'Martwy ciąg ze sztangą i gumami',
  'Martwy ciąg na ramie (car deadlift)',
  'Martwy ciąg z samą gumą',
  'Martwy ciąg walizkowy',
  'tirage sur butées',
  'rack pull',
  'Częściowy martwy ciąg z ograniczników (rack pull)',
  'isométrique',
  'pin pull',
  'Izometryczny ciąg przeciw ogranicznikom',
  'Martwy ciąg z bloków',
  'Martwy ciąg sumo',
  'Martwy ciąg sumo z kettlebellem',
  'Rumuński martwy ciąg z hantlami',
  'Rumuński martwy ciąg ze sztangą',
  'Rumuński martwy ciąg na suwnicy Smitha',
  'Rumuński martwy ciąg z kettlebellami',
  'Rumuński martwy ciąg na wyciągu',
  'Rumuński martwy ciąg z gumą',
  'Rumuński martwy ciąg landmine',
  'Martwy ciąg na prostych nogach',
  'Martwy ciąg na prostych nogach z hantlami',
  'Martwy ciąg na jednej nodze z hantlą',
  'Martwy ciąg na jednej nodze z kettlebellem',
  'Martwy ciąg na jednej nodze ze sztangą',
  'Skłon na jednej nodze bez obciążenia',
  'Rumuński martwy ciąg B-stance',
  'Good morning ze sztangą',
  'Good morning siedząc',
  'Good morning z gumą',
  'Hip thrust ze sztangą',
  'Hip thrust na maszynie',
  'Hip thrust na suwnicy Smitha',
  'Hip thrust z hantlą',
  'Hip thrust jednonóż',
  'Hip thrust z gumą',
  'Hip thrust B-stance',
  'pont fessier tenu',
  'Mostek biodrowy',
  'Mostek biodrowy jednonóż',
  'Mostek biodrowy ze sztangą',
  'Mostek żabka (frog pump)',
  'Mostek z odsuwaniem stóp',
  'Przeciąganie liny między nogami',
  'Prostowanie tułowia na ławce 45°',
  'Prostowanie tułowia na ławce poziomej',
  'Prostowanie tułowia 45° jednonóż',
  'Prostowanie tułowia na maszynie',
  'Prostowanie bioder na GHD',
  'Prostowanie pleców na GHD',
  'superman tenu',
  'Superman',
  'Reverse hyper na maszynie',
  'Reverse hyper na ławce',
  'Uginanie nóg leżąc',
  'Uginanie nóg leżąc na maszynie na talerze',
  'Uginanie nóg leżąc z hantlą',
  'Uginanie nóg leżąc z gumą',
  'Uginanie nóg siedząc',
  'Uginanie nogi stojąc na maszynie',
  'Uginanie nogi w klęku na maszynie na talerze',
  'Uginanie nogi na wyciągu',
  'Uginanie nóg na piłce',
  'Uginanie nóg na ślizgach',
  'Uginanie nóg na taśmach',
  'Nordic curl',
  'Nordic curl ze wspomaganiem',
  'Glute-ham raise',
  'Odwrotny Nordic curl',
  'Odwodzenie nóg na maszynie',
  'Odwodzenie nogi w bok na wyciągu',
  'Unoszenie nogi leżąc bokiem',
  'Muszelka (clamshell)',
  'Muszelka z gumą',
  'Odwodzenie nogi stojąc na maszynie',
  'Hydrant (odwodzenie nogi na czworakach)',
  'Chód bokiem z gumą',
  'Monster walk z gumą',
  'Przywodzenie nóg na maszynie',
  'Przywodzenie nogi na wyciągu',
  'Przywodzenie nogi leżąc bokiem',
  'Deska kopenhaska',
  'Ściskanie piłki między kolanami',
  'Odwodzenie nogi w tył na wyciągu',
  'machine multi-hanches',
  'Kickback pośladkowy na maszynie',
  'Wypychanie nogi w tył na maszynie na talerze',
  'Odwodzenie nogi w tył na czworakach',
  'Odwodzenie nogi w tył z gumą',
  'Zginanie biodra na wyciągu',
  'Zginanie biodra z gumą',
  'Wspięcia na palce ze sztangą stojąc',
  'Wspięcia na palce stojąc na maszynie',
  'Wspięcia na palce na suwnicy Smitha',
  'Wspięcia na palce jednonóż z hantlą',
  'Wspięcia na palce bez obciążenia',
  'Wspięcia na palce jednonóż bez obciążenia',
  'Ośle wspięcia',
  'Wspięcia na palce siedząc na maszynie',
  'Wspięcia na palce siedząc z hantlami',
  'Wspięcia na palce siedząc ze sztangą',
  'Wspięcia na palce na suwnicy do nóg',
  'Wspięcia na palce na maszynie poziomej',
  'Unoszenie palców przy ścianie',
  'Unoszenie palców z tib bar',
  'Unoszenie palców na maszynie',
  'Zginanie stopy z gumą',
  'Zginanie szyi z talerzem',
  'Prostowanie szyi z talerzem',
  'Prostowanie szyi w uprzęży',
  'Izometria szyi z oporem dłoni',
  'Pompki',
  'Pompki na kolanach',
  'Pompki z dłońmi na podwyższeniu',
  'Pompki przy ścianie',
  'Pompki z nogami na podwyższeniu',
  'Pompki szerokie',
  'Pompki diamentowe',
  'Pompki wąskie',
  'Pompki z obciążeniem',
  'Pompki z gumą',
  'Pompki na uchwytach',
  'Pompki łucznicze',
  'Pompka na jednej ręce',
  'Pompki typewriter',
  'Pompki pseudo planche',
  'Pompki Spiderman',
  'Pompki T',
  'Pompki z odrywaniem dłoni',
  'Pompki negatywne',
  'Pompki na kółkach',
  'Pompki na taśmach',
  'Pompki z dłońmi na piłce lekarskiej',
  'Pompki ze stopami na piłce',
  'Pompki łopatkowe',
  'Pompki na pięściach',
  'Pompka 90 stopni',
  'Pompka Superman',
  'Pompki z klaśnięciem',
  'Pompki z zeskokiem z podwyższeń',
  'Pompki hinduskie',
  'Pompki dive bomber',
  'Pompki pike',
  'Pompki pike z nogami na podwyższeniu',
  'Pompki w staniu na rękach przy ścianie',
  'Pompki w staniu na rękach z kipem',
  'Pompki w staniu na rękach brzuchem do ściany',
  'Pompki w staniu na rękach z deficytem',
  'Pompki w staniu na rękach bez podparcia',
  'Negatywne pompki w staniu na rękach',
  'Prostowanie ramion na niskim drążku',
  'Pompki sfinks',
  'Prostowanie ramion na taśmach',
  'Prostowanie ramion na kółkach',
  'Podciąganie na drążku',
  'Podciąganie szerokim chwytem na maszynie ze wspomaganiem',
  'Podciąganie chwytem neutralnym na maszynie ze wspomaganiem',
  'tractions prise neutre',
  'Podciąganie chwytem neutralnym, akcent na ramiona',
  'Podciąganie podchwytem',
  'Podciąganie szerokim chwytem',
  'Podciąganie wąskim chwytem',
  'Podciąganie chwytem mieszanym',
  'Podciąganie z gumą',
  'Podciąganie negatywne',
  'Podciąganie klatką do drążka',
  'Wysokie eksplozywne podciąganie',
  'Podciąganie za kark',
  'Podciąganie w poziomce',
  'Podciąganie łucznicze',
  'Podciąganie typewriter',
  'Podciąganie na jednej ręce ze wspomaganiem',
  'Podciąganie na jednej ręce',
  'Podciąganie na ręczniku',
  'Podciąganie na kółkach',
  'Podciąganie commando',
  'Podciąganie z klaśnięciem',
  'Podciąganie do mostka',
  'Podciąganie z kipem',
  'Podciąganie butterfly',
  'Podciąganie klatką do drążka z kipem',
  'Kip na drążku (bujanie)',
  'Podciąganie łopatkowe',
  'Zwis bierny',
  'Zwis aktywny',
  'Zwis na jednej ręce',
  'Zwis z brodą nad drążkiem',
  'Podciąganie australijskie',
  'Podciąganie australijskie z nogami na podwyższeniu',
  'Podciąganie australijskie podchwytem',
  'Podciąganie australijskie na jednej ręce',
  'Podciąganie australijskie łucznicze',
  'Wiosłowanie na kółkach',
  'Wiosłowanie na taśmach',
  'Wiosłowanie pod stołem',
  'Ścisły muscle-up na drążku',
  'Muscle-up na drążku z kipem',
  'Ścisły muscle-up na kółkach',
  'Muscle-up na kółkach z kipem',
  'Muscle-up z gumą',
  'Muscle-up negatywny',
  'Przejście do muscle-upa na niskich kółkach',
  'Muscle-up na jednej ręce',
  'Hefesto',
  'Wymyk na drążku',
  'Przewrót w przód z podporu',
  'Przewrót w tył do podporu na kółkach',
  'Wspinanie po linie',
  'Wspinanie po linie bez nóg',
  'Wspinanie po linie w poziomce',
  'Wciąganie się po linie z leżenia',
  'Podpór na poręczach',
  'Podpór na kółkach',
  'Podpór na kółkach z obróconymi dłońmi',
  'Poziomka z ugiętymi kolanami',
  'Poziomka (L-sit)',
  'Poziomka na podłodze',
  'Poziomka na kółkach',
  'Poziomka w zwisie',
  'Poziomka w rozkroku',
  'V-sit',
  'Manna',
  'Kruk (crow stand)',
  'Poziomka na łokciach (elbow lever)',
  'Elbow lever na jednej ręce',
  'Stanie na głowie',
  'Stanie na rękach plecami do ściany',
  'Stanie na rękach brzuchem do ściany',
  'Stanie na rękach bez podparcia',
  'Stanie na jednej ręce',
  'Dotykanie barków w staniu na rękach',
  'Piruet w staniu na rękach',
  'Stanie na rękach w łuku (hollowback)',
  'Podpór poziomy na rękach ugiętych pod 90°',
  'Chodzenie na rękach',
  'Wchodzenie stopami po ścianie',
  'Wejście siłowe do stania na rękach, nogi w rozkroku',
  'Wejście siłowe do stania na rękach, nogi złączone',
  'Stalder press',
  'Wejście do stania na rękach z ugiętych ramion',
  'Z poziomki do stania na barkach',
  'Planche lean ze stopami na podłodze',
  'Planche tuck',
  'Planche zaawansowany tuck',
  'Planche straddle',
  'Planche half-lay',
  'Planche pełny',
  'Pompki w planche',
  'Planche na kółkach',
  'Maltańczyk (maltese)',
  'Front lever tuck',
  'Front lever zaawansowany tuck',
  'Front lever z jedną nogą prostą',
  'Front lever straddle',
  'Front lever pełny',
  'Podciąganie w front lever',
  'Unoszenie do front lever',
  'Front lever negatywny',
  'Victorian',
  'Zwis tyłem (german hang)',
  'Back lever tuck',
  'Back lever straddle',
  'Back lever pełny',
  'Unoszenie do back lever',
  'Back lever na jednej ręce',
  'Skin the cat na drążku',
  'Skin the cat na kółkach',
  'Ludzka flaga tuck',
  'Ludzka flaga straddle',
  'Ludzka flaga',
  'Unoszenie do ludzkiej flagi',
  'Krzyż na kółkach ze wspomaganiem',
  'Krzyż na kółkach',
  'Przysiad bez obciążenia',
  'Przysiad do krzesła',
  'Przysiad z pomocą taśm',
  'Przysiad sumo bez obciążenia',
  'Przysiad z dłońmi za głową',
  'Głęboki przysiad statyczny',
  'Przysiad kozacki',
  'Przysiad łuczniczy',
  'Krzesełko przy ścianie',
  'Pistolet (przysiad na jednej nodze)',
  'Pistolet ze wspomaganiem',
  'Przysiad na jednej nodze do ławki',
  'Przysiad krewetka (shrimp squat)',
  'Dragon squat',
  'Pistolet z kettlebellem',
  'Przysiad na jednej nodze na suwnicy Smitha',
  'Wykroki z hantlami',
  'Wykroki bez obciążenia',
  'Wykroki ze sztangą',
  'Zakroki z hantlami',
  'Zakroki bez obciążenia',
  'Zakroki ze sztangą',
  'Zakroki z podwyższenia',
  'Wykroki na suwnicy Smitha',
  'Przysiad w wykroku z hantlami',
  'fente tenue immobile',
  'Przysiad w wykroku bez obciążenia',
  'Wykroki z kettlebellem z przodu',
  'Wykroki ze sztangą z przodu',
  'Wykroki z ciężarem nad głową',
  'Wykrok z nogą w taśmie',
  'Wykrok z rotacją tułowia',
  'Wykroki Zerchera',
  'Zakrok na wyciągu',
  'Wykroki chodzone bez obciążenia',
  'Wykroki chodzone z hantlami',
  'Wykroki chodzone ze sztangą',
  'Wykroki chodzone z workiem',
  'Wykroki chodzone z hantlą nad głową',
  'Wykroki w bok',
  'Wykroki w bok z hantlą',
  'Wykrok w bok na ślizgu',
  'Zakroki skrzyżne',
  'Zakroki skrzyżne z hantlami',
  'Przysiad bułgarski z hantlami',
  'Przysiad bułgarski bez obciążenia',
  'Przysiad bułgarski ze sztangą',
  'Przysiad bułgarski na suwnicy Smitha',
  'Przysiad bułgarski z kettlebellem',
  'Przysiad bułgarski na wyciągu',
  'Wejścia na skrzynię bez obciążenia',
  'Wejścia na ławkę z hantlami',
  'Wejścia na ławkę ze sztangą',
  'Wejścia bokiem',
  'Kontrolowane zejście ze stopnia',
  'Wejścia z uniesieniem kolana',
  'Spięcia brzucha',
  'Spięcia brzucha z obciążeniem',
  'Spięcia brzucha głową w dół',
  'Spięcia brzucha na maszynie',
  'Spięcia brzucha klęcząc na wyciągu górnym',
  'Spięcia brzucha stojąc na wyciągu',
  'Spięcia brzucha na piłce',
  'Spięcia brzucha z prostymi rękami',
  'Dotykanie pięt leżąc',
  'Skośne spięcia brzucha',
  'Spięcia brzucha z nogami w górze',
  'Spięcia brzucha z dotykaniem stóp',
  'Skośne spięcia na maszynie',
  'Odwrotne spięcia brzucha',
  'Odwrotne spięcia na ławce skośnej',
  'Odwrotne spięcia na wyciągu',
  'Rowerek',
  'Spięcia brzucha na skos',
  'Brzuszki',
  'Brzuszki na AbMat',
  'Brzuszki na ławce głową w dół',
  'Brzuszki motylkowe',
  'Brzuszki z obciążeniem',
  'Brzuszki na GHD',
  'Brzuszki z rzutem piłką',
  'Brzuszki z wyciśnięciem',
  'Brzuszki Jandy',
  'Scyzoryk (V-up)',
  'lesté',
  'plaque',
  'Scyzoryk z talerzem',
  'KB',
  'Scyzoryk z kettlebellem',
  'Scyzoryk z hantlą',
  'Scyzoryk z ugiętymi kolanami',
  'Scyzoryk z ugiętymi kolanami i talerzem',
  'Scyzoryk z ugiętymi kolanami i kettlebellem',
  'Scyzoryk z ugiętymi kolanami i hantlą',
  'Scyzoryk naprzemienny',
  'Przyciąganie kolan siedząc na ławce',
  'Podawanie piłki z dłoni do stóp',
  'Scyzoryk bokiem',
  'Unoszenie nóg leżąc',
  'Unoszenie nóg na ławce',
  'Nożyce pionowe',
  'Nożyce poziome',
  'Utrzymanie uniesionych nóg',
  'Unoszenie kolan w zwisie',
  'Unoszenie nóg w zwisie',
  'Unoszenie kolan na poręczach z oparciem',
  'Unoszenie nóg na poręczach z oparciem',
  'Skośne unoszenie kolan w zwisie',
  'Kolana do łokci',
  'Stopy do drążka',
  'Stopy do drążka z kipem',
  'Stopy do kółek',
  'Wycieraczki w zwisie',
  'Wycieraczki na podłodze',
  'Dragon flag',
  'Dragon flag tuck',
  'Dragon flag negatywny',
  'Deska na przedramionach',
  'Deska na prostych ramionach',
  'Deska na kolanach',
  'Deska z obciążeniem',
  'Deska RKC',
  'Deska z dotykaniem barków',
  'Deska góra-dół',
  'Deska z rozkrokiem w podskoku',
  'Deska z uniesioną ręką i nogą',
  'Deska z wysuniętymi ramionami',
  'Deska piła (body saw)',
  'Mieszanie na piłce (stir the pot)',
  'Deska na taśmach',
  'Przeciąganie ciężaru w desce',
  'Pozycja niedźwiedzia',
  'Deska bokiem',
  'Deska bokiem na kolanie',
  'Deska bokiem z unoszeniem bioder',
  'Deska bokiem z uniesioną nogą',
  'Deska bokiem z rotacją',
  'Odwrotna deska',
  'Hollow body',
  'Hollow rock',
  'Arch hold (łuk na brzuchu)',
  'Dead bug',
  'Dead bug z gumą',
  'Bird dog',
  'Wspinaczka górska (mountain climber)',
  'Wspinaczka górska na skos',
  'Wspinaczka górska na ślizgach',
  'Kółko do brzucha na kolanach',
  'Kółko do brzucha stojąc',
  'Wytaczanie sztangi',
  'Wytaczanie piłki na kolanach',
  'Wychylenie w przód na taśmach',
  'Przyciąganie kolan na taśmach',
  'Przyciąganie kolan na piłce',
  'Pike na taśmach',
  'Pike na piłce',
  'Przyciąganie kolan na ślizgach',
  'Russian twist',
  'Russian twist z piłką lekarską',
  'Russian twist na ławce głową w dół',
  'Drwal na wyciągu z góry na dół',
  'Drwal na wyciągu z dołu do góry',
  'Rotacja pozioma na wyciągu',
  'Rotacja tułowia z gumą',
  'Rotacja landmine',
  'Rotacja tułowia na maszynie',
  'Drwal z hantlą',
  'Pallof press na wyciągu',
  'Pallof press z gumą',
  'Pallof press w klęku',
  'Skłony boczne z hantlą',
  'Skłony boczne na wyciągu',
  'Skłony boczne na ławce rzymskiej',
  'Skłony boczne z hantlami nad głową',
  'Próżnia brzucha (vacuum)',
  'Przekładanie nóg w podporze',
  'Zarzut na siad',
  'Zarzut na półprzysiad (power clean)',
  'Zarzut ze zwisu na siad',
  'Zarzut ze zwisu na półprzysiad',
  'Zarzut na nożyce',
  'Zarzut z bloków',
  'Zarzut siłowy (muscle clean)',
  'Zarzut hantli',
  'Zarzut hantli ze zwisu',
  'Zarzut hantli na półprzysiad',
  'Zarzut kettlebella',
  'Zarzut dwóch kettlebelli',
  'Zarzut piłki lekarskiej',
  'Zarzut worka',
  'Zarzut z thrusterem (cluster)',
  'Ciąg zarzutowy',
  'Ciąg rwaniowy',
  'Wysoki ciąg',
  'Martwy ciąg sumo z podciągnięciem',
  'Martwy ciąg sumo z podciągnięciem kettlebella',
  'Przysiad z wysokim ciągiem na maszynie',
  'Rwanie na siad',
  'Rwanie na półprzysiad (power snatch)',
  'Rwanie ze zwisu na siad',
  'Rwanie ze zwisu na półprzysiad',
  'Rwanie na nożyce',
  'Rwanie siłowe (muscle snatch)',
  'Rwanie z bloków',
  'Rwanie hantli jednorącz',
  'Rwanie hantli na siad',
  'Rwanie kettlebella',
  'Snatch balance',
  'Drop snatch',
  'Push press ze sztangą',
  'Push press z hantlami',
  'Push press z kettlebellem',
  'Push press zza karku',
  'Podrzut na półprzysiad (push jerk)',
  'Podrzut hantli na półprzysiad',
  'Podrzut na nożyce (split jerk)',
  'Podrzut na siad (squat jerk)',
  'Podrzut kettlebella',
  'Ugięcie do podrzutu (jerk dip)',
  'Push press landmine',
  'Zarzut i podrzut',
  'Zarzut i wyciśnięcie',
  'Z podłogi nad głowę',
  'Zarzut i podrzut hantli jednorącz',
  'Zarzut i podrzut kettlebella',
  'Zarzut i podrzut dwóch kettlebelli',
  'Talerz z podłogi nad głowę',
  'Zarzut i wyciśnięcie belki',
  'Thruster ze sztangą',
  'Thruster z hantlami',
  'Thruster z kettlebellami',
  'Thruster z workiem',
  'Thruster landmine',
  'Przysiad, uginanie i wyciskanie',
  'Rzut piłką o ścianę (wall ball)',
  'Man maker',
  'Devil’s press',
  'Wiosłowanie w desce (renegade row)',
  'Swing rosyjski z kettlebellem',
  'Swing amerykański z kettlebellem',
  'Swing jednorącz z kettlebellem',
  'Swing z hantlą',
  'Wstawanie tureckie z kettlebellem',
  'Wstawanie tureckie z hantlą',
  'Pół wstawania tureckiego',
  'Wiatrak z kettlebellem',
  'Bent press',
  'Halo z kettlebellem',
  'Halo z talerzem',
  'Ósemki z kettlebellem',
  'Kettlebell wokół talii',
  'Burpee',
  'Burpee bez pompki i skoku',
  'Burpee z przeskokiem przez skrzynię',
  'Burpee z przeskokiem przez sztangę',
  'Burpee ze skokiem w dal',
  'Burpee z podciągnięciem',
  'Burpee z muscle-upem',
  'Burpee z hantlami i martwym ciągiem',
  'Burpee do celu',
  'Odwrócone burpee',
  'Sprawl',
  'Wskok na skrzynię',
  'Przeskok przez skrzynię',
  'Wskok na skrzynię na jednej nodze',
  'Wskok na skrzynię z siadu',
  'Boczny wskok na skrzynię',
  'Zeskok z wyskokiem (depth jump)',
  'Przejścia przez skrzynię z hantlami',
  'Przysiad z wyskokiem',
  'Przysiad z wyskokiem z obciążeniem',
  'Wyskok z kolanami do klatki',
  'Skok gwiazda',
  'Pogo (małe skoki z kostek)',
  'Wyskok ze sztangą trap bar',
  'Wykroki z przeskokiem',
  'Skok w dal z miejsca',
  'Wieloskoki naprzemienne',
  'Skoki przez płotki',
  'Skoki łyżwiarza',
  'Skoki boczne przez linię',
  'Skakanka',
  'Double under',
  'Skakanka skrzyżna',
  'Skakanka z nogi na nogę',
  'Triple under',
  'Pajacyki',
  'Bieg z wysokim unoszeniem kolan',
  'Bieg z piętami do pośladków',
  'Pajacyki z rękami przed sobą',
  'Rzut piłką o podłogę (slam)',
  'Rzut piłką o podłogę bokiem',
  'Rzut rotacyjny o ścianę',
  'Rzut piłką od klatki o ścianę',
  'Rzut za siebie nad głową',
  'Rzut zza głowy',
  'Liny treningowe naprzemiennie',
  'Liny treningowe jednocześnie',
  'Uderzenia linami o podłogę',
  'Kręgi linami treningowymi',
  'Spacer farmera z hantlami',
  'Spacer farmera z kettlebellami',
  'Spacer farmera z walizkami strongman',
  'Spacer ze sztangą trap bar',
  'Spacer z ciężarem w jednej ręce',
  'Spacer z ciężarem na barkach z przodu',
  'Spacer z ciężarem nad głową',
  'Spacer z workiem przy klatce',
  'Spacer Zerchera',
  'Spacer z workiem na barku',
  'Spacer z jarzmem',
  'Spacer z ramą (frame carry)',
  'Koło Conana',
  'Trzymanie ciężaru na wyprostowanych ramionach (crucifix)',
  'Kamień Atlasa',
  'Zarzucanie worka na bark',
  'Przerzucanie worka przez bark',
  'Przerzucanie piłki D-ball przez bark',
  'Załadunek beczki',
  'Wnoszenie ciężaru po stopniach',
  'Przewracanie opony',
  'Uderzenia młotem',
  'Pchanie sań',
  'Przyciąganie sań liną',
  'Ciągnięcie sań tyłem',
  'Ciągnięcie sań w uprzęży',
  'Ciągnięcie sań bokiem',
  'Wiosłowanie z saniami',
  'Przeciąganie pojazdu liną',
  'Przeciąganie ciężarówki',
  'Chód niedźwiedzia',
  'Chód kraba',
  'Chód kaczki',
  'Gąsienica (inchworm)',
  'Chód jaszczurki',
  'Żabie skoki',
  'Chód niedźwiedzia z saniami',
  'Bieganie',
  'Bieg na bieżni',
  'Marsz na bieżni pod górę',
  'Marsz na bieżni',
  'Bieg na zakrzywionej bieżni',
  'Sprint',
  'Sprint pod górę',
  'Bieg wahadłowy',
  'Marsz z obciążonym plecakiem',
  'Rower stacjonarny pionowy',
  'Rower stacjonarny poziomy',
  'Rower spinningowy',
  'Rower powietrzny',
  'BikeErg',
  'Ergometr ręczny',
  'Wioślarz (ergometr)',
  'SkiErg',
  'Orbitrek',
  'Schody treningowe',
  'Stepper',
  'Drabina Jakuba',
  'Walka z cieniem',
  'Uderzenia w worek bokserski',
  'Pływanie kraulem',
  'Pływanie żabką',
  'Pływanie na grzbiecie',
  'Drabinka koordynacyjna',
  'Krok odstawno-dostawny',
  'Rozciąganie zginaczy bioder',
  'Rotacja bioder 90/90',
  'Pozycja gołębia',
  'Pozycja motyla',
  'Długi wykrok z rotacją',
  'Pozycja żaby',
  'Rozciąganie czworogłowych przy ścianie',
  'Wymachy nogi',
  'Szpagat poprzeczny',
  'Szpagat podłużny',
  'Skłon w rozkroku siedząc (pancake)',
  'Rozciąganie dwugłowych uda stojąc',
  'Skłon w siadzie',
  'Pies z głową w dół',
  'Jefferson curl',
  'Koci grzbiet',
  'Rotacja odcinka piersiowego na czworakach',
  'Pozycja dziecka',
  'Kobra',
  'Skręt leżąc na plecach',
  'Pełny mostek',
  'Przenoszenie kija nad głową',
  'Rozciąganie klatki przy ścianie',
  'Ślizgi ramion po ścianie',
  'Rozciąganie najszerszych grzbietu przy drążku',
  'Rozciąganie tricepsa',
  'Rozciąganie barku w poprzek klatki',
  'Krążenia ramion',
  'Rozciąganie łydek przy ścianie',
  'Kolano do ściany',
  'Mobilizacja nadgarstków na podłodze',
  'Rolowanie czworogłowych',
  'Rolowanie łydek',
  'Rolowanie górnych pleców',
  'Rolowanie pośladków',
  'Rolowanie najszerszych grzbietu',
  'Butterfly na maszynie na talerze',
  'Krzyż na wyciągach',
  'Wyciskanie dźwigni stojąc (jammer)',
  'Wyciskanie kettlebella nad głowę siedząc',
  'Wiosłowanie podchwytem na maszynie na talerze',
  'Przyciąganie liny do szyi siedząc',
  'Wiosłowanie landmine jednorącz',
  'Szrugsy Kelso',
  'Wysuwanie łopatek z hantlami',
  'Wysuwanie łopatek ze sztangą',
  'Wyciskanie francuskie z gumą',
  'Pelican curl na kółkach',
  'Uginanie Zottmana na modlitewniku',
  'Przysiad na kolanach ze sztangą',
  'Bardzo głęboki przysiad (ATG)',
  'V-squat przodem do oparcia',
  'Wyciskanie nogami leżąc',
  'Wyciskanie nogami na suwnicy Smitha',
  'Przysiad w wykroku z kolanem do przodu (ATG)',
  'Wykroki z hantlami na barkach',
  'Wejście z uniesioną piętą (Poliquin)',
  'Prostowanie tułowia na piłce',
  'Mostek biodrowy na piłce',
  'Przywodzenie nogi z gumą',
  'Samolot (hip airplane)',
  'Wspięcia na palce z gumą',
  'Rumuński martwy ciąg z podwyższenia',
  'Skłony boczne ze sztangą',
  'Russian twist na wyciągu',
  'Skośne spięcia głową w dół',
  'Przyciąganie kolan do klatki leżąc',
  'Pompki bułgarskie na kółkach',
  'Tiger bend w staniu na rękach',
  'Pompki w staniu na rękach z deficytem i kipem',
  'Pompki w staniu na rękach na kółkach',
  'Stanie na rękach na kółkach',
  'Podciągnięcie z obrotem 360',
  'Kip z wysunięciem na drążku',
  'Zwis odwrócony',
  'Odwrócone planche (figura)',
  'Dragon press',
  'Świeca z przetoczeniem',
  'Waga z nogą z przodu',
  'Waga z nogą w tyle',
  'Stanie na desce balansowej',
  'Zarzut kettlebella ze zwisu',
  'Zarzut ze zwisu i podrzut',
  'Rwanie dwóch kettlebelli',
  'Podrzut dwóch kettlebelli',
  'Push press z dwoma kettlebellami',
  'Wiatrak z hantlą',
  'Ciągnięcie sań tyłem z rękami nad głową',
  'Rzut od klatki leżąc',
  'Rzut z dołu w górę',
  'Wyskok z klęku',
  'Skoki na jednej nodze',
  'Pływanie motylkiem',
  'Jazda na rowerze',
  'Wędrówka',
  'Marsz'
];
const CLES_EXOS = {
  'couche':
    '0.5 5w 5x 5y 5z 60 61 lb lc qh 62 sg sh si sj 1f3 1f9 1fa/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_h':
    '1 5w 5x 5y 5z 60 61 ln lo lp lq qh 62 sg sh si 1fb 1fc 1fd/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb qi sd se sf sa',
  'couche_mp':
    '1 5w 5x 5y 5z 60 61 62 63 64 65 66 qh sg sh si sm sn so sp 1fe/0 1 2 3 4 5 6 7 3d 3e 3f me mf ph pi pj pk',
  'couche_md':
    '1 5w 5x 5y 5z 60 61 62 63 64 65 66 qh sg sh si sm sn so sp 1ff/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa',
  'couche_conv':
    '3 5w 5x 5y 5z 60 61 62 63 64 65 66 67 68 69 qh sg sh si sm sn so sp sq sr ss 1fg 1fh 1fi 1fj 1fk/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa',
  'couche_sm':
    '2 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fl/0 1 2 3 4 5 6 7 39 3a 3b 3c me mf pf cg pg qi',
  'couche_large':
    '3 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fm/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_spoto':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fn/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_larsen':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fo/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_halt_neutre':
    '3 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fp/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb qi sd se sf sa',
  'couche_squeeze':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fq/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb qi',
  'couche_suisse':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fr/0 1 2 3 4 5 6 7 2s 2t 2u me mf p4 p5 p6 qi',
  'couche_guillotine':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fs/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_chaines':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1ft/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qi',
  'couche_elas_barre':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fu/0 1 2 3 4 5 6 7 2s 2t 2u 3n 3o 3p 3q me mf ow ox oy ps pt pu pv pw qi',
  'couche_kb':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fv/0 1 2 3 4 5 6 7 35 36 37 38 md 5t me mf pc pd pe qi sd se sf sa',
  'couche_swiss':
    '4 5w 5x 5y 5z 60 61 qh 62 sg sh si 1fw/0 1 2 3 4 5 6 7 31 32 33 34 45 46 47 48 me mf p7 p8 p9 pa pb q9 qa qb qc',
  'poulie_press':
    '1.5 60 62 mb mc sk sl 1fx 1fy/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m md 5t me mf pm pn po pp pq pr sd se sf sa',
  'elas_press':
    '2 60 62 sk sl 1fz/0 1 2 3 4 5 6 7 3n 3o 3p 3q me mf ps pt pu pv pw',
  'svend': '4 60 62 sk sl 1g0/0 1 2 3 4 5 6 7 4s 4t 4u me mf qy qz r0',
  'landmine_poitrine':
    '3 60 62 sk sl 1g1/0 1 2 3 4 5 6 7 4v 4w me mf r1/l m n o p q r s t mr ms mt mu mv mw mx my',
  'floor_barre':
    '3 6k t5 t6 1g2/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy/16 13 14 17 nd ne nc',
  'floor_halt':
    '1.5 6k t5 t6 1g3/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb sd se sf sa/16 13 14 17 nd ne nc',
  'floor_kb':
    '3 6k t5 t6 1g4/0 1 2 3 4 5 6 7 35 36 37 38 5t 5u 5v me mf pc pd pe s6 s7 s8 s9 sa sb sc/16 13 14 17 nd ne nc',
  'floor_kb_pont':
    '4 6k t5 t6 1g5/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb/16 13 14 17 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y nd ne nc o2 o3 o4 o5',
  'pin_press':
    '3.5 t7 t8 t9 ta tb 1g6/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qh qi/16 13 14 17 nd ne nc',
  'board_press':
    '4 t7 t8 t9 ta tb 1g7/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qh qi/16 13 14 17 nd ne nc',
  'incline':
    '0.5 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1f7 1g8/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_h':
    '1 6a 6b 6c 6d 6e 6f lr ls st su sv sw sx sy sz 1f7 1g9 1ga/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb qj qk sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_sm':
    '1 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gb/0 1 2 3 4 5 6 7 39 3a 3b 3c me mf pf cg pg qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_mp':
    '1 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gc/0 1 2 3 4 5 6 7 3d 3e 3f me mf ph pi pj pk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_md':
    '1 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gd/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_conv':
    '3 67 68 69 6a 6b 6c 6d 6e 6f m7 m8 sq sr ss st su sv sw sx sy sz 1fg 1fh 1fi 1ge 5t 1gf/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md me mf pl pk sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_po':
    '2 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gg/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m me mf pm pn po pp pq pr qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_halt_neutre':
    '3 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gh/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb qj qk sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_inverse':
    '4 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gi/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'incline_serre':
    '4 6a 6b 6c 6d 6e 6f st su sv sw sx sy sz 1gj/16 13 14 17 2s 2t 2u nd ne nc ow ox oy qj qk/0 1 2 3 4 5 6 7 me mf',
  'decline_barre':
    '1.5 6g 6h 6i 6j t0 ql t1 t2 t3 t4 1gk/0 1 2 3 4 5 6 7 2s 2t 2u me mf ow ox oy qm',
  'decline_halt':
    '3 6g 6h 6i 6j t0 ql t1 t2 t3 t4 1gl/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb qm sd se sf sa',
  'decline_smith':
    '3 6g 6h 6i 6j t0 ql t1 t2 t3 t4 1gm/0 1 2 3 4 5 6 7 39 3a 3b 3c me mf pf cg pg qm',
  'decline_mp':
    '3 6g 6h 6i 6j t0 ql t1 t2 t3 t4 1gn/0 1 2 3 4 5 6 7 3d 3e 3f me mf ph pi pj pk',
  'decline_md':
    '2 6g 6h 6i 6j t0 ql t1 t2 t3 t4 1go/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa',
  'decline_conv':
    '3 67 68 69 6g 6h 6i 6j sq sr ss t0 ql t1 t2 t3 t4 1fg 1fh 1fi 1gp/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa',
  'serre_barre':
    '1.5 6l 6m tc td te tf 1gq/16 13 14 17 2s 2t 2u nd ne nc ow ox oy qh qi',
  'serre_ez':
    '4 6l 6m tc td te tf 1gr/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1 qh qi',
  'serre_smith':
    '3 6l 6m tc td te tf 1gs/16 13 14 17 39 3a 3b 3c nd ne nc pf cg pg qh qi',
  'serre_halt':
    '3 6l 6m tc td te tf 1gt/16 13 14 17 31 32 33 34 nd ne nc p7 p8 p9 pa pb qh qi',
  'serre_inverse':
    '4 6l 6m tc td te tf 1gu/16 13 14 17 2s 2t 2u nd ne nc ow ox oy qh qi',
  'jm_press':
    '4 6l 6m tc td te tf 1gv/16 13 14 17 2s 2t 2u nd ne nc ow ox oy qh qi',
  'ecarte_halt':
    '0.5 6n 6o 6p 6q tg th ti tj tk 1gw/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb qh qi',
  'ecarte_incl':
    '2 6n 6o 6p 6q tg th ti tj tk 1gx/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb 6c qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'ecarte_decl':
    '4 6n 6o 6p 6q tg th ti tj tk 1gy/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb ql qm',
  'ecarte_poulie':
    '3 6n 6o 6p 6q tg th ti tj tk 1gz/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m me mf pm pn po pp pq pr qh qi',
  'ecarte_incl_poulie':
    '3 6n 6o 6p 6q tg th ti tj tk 1h0/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m me mf pm pn po pp pq pr 6c qj qk/l m n o p q r s t mr ms mt mu mv mw mx my',
  'ecarte_sol':
    '4 6n 6o 6p 6q tg th ti tj tk 1h1/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb',
  'ecarte_anneaux':
    '4 6n 6o 6p 6q tg th ti tj tk 1h2/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5q 5r me mf px py pz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'ecarte_trx':
    '3 6n 6o 6p 6q tg th ti tj tk 1h3/0 1 2 3 4 5 6 7 3v 3w 3x 3y 5s me mf q0 q1 q2 s4 s5',
  'pecdeck':
    '0.5 6r 6s 6t 6u 6v m5 m6 tl tm tn to tp 1h4 1h5/0 1 2 3 4 5 6 7 3d 3e 3f md 5t me mf ph pi pj pk sd se sf sa',
  'croise_haut':
    '0.5 6w 6x 6y 6z 70 71 6i 6j tq tr ts tt tu 1h6/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m md 5t me mf pm pn po pp pq pr sd se sf sa',
  'croise_milieu':
    '1 6w 6x 6y 6z 70 71 72 73 tq tr ts tt tu 1h7/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m md 5t me mf pm pn po pp pq pr sd se sf sa',
  'croise_bas':
    '2 6w 6x 6y 6z 70 71 6d 6e tq tr ts tt tu 1h8/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m md 5t me mf pm pn po pp pq pr sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'croise_uni':
    '3 6w 6x 6y 6z 70 71 tq tr ts tt tu 1h9/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m 5t 5u 5v me mf pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'croise_elas':
    '3 6w 6x 6y 6z 70 71 tq tr ts tt tu 1ha/0 1 2 3 4 5 6 7 3n 3o 3p 3q me mf ps pt pu pv pw',
  'pullover_halt':
    '1.5 74 tv tw tx 1hb/8 9 a b c d 31 32 33 34 mg mh mi p7 p8 p9 pa pb qh qi/0 1 2 3 4 5 6 7 me mf',
  'pullover_barre':
    '4 74 tv tw tx 1hc/8 9 a b c d 2s 2t 2u mg mh mi ow ox oy qh qi/0 1 2 3 4 5 6 7 me mf',
  'pullover_ez':
    '4 74 tv tw tx 1hd/8 9 a b c d 2s 2t 2u 2v 2w mg mh mi oz p0 p1 qh qi/0 1 2 3 4 5 6 7 me mf',
  'pullover_mach':
    '3 74 tv tw tx 1he/8 9 a b c d 3d 3e 3f mg mh mi ph pi pj pk',
  'pullover_poulie':
    '4 74 tv tw tx 1hf/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr qh qi',
  'dips':
    '0.5 75 76 77 l3 l4 ty tz u0 1hg 1hh/0 1 2 3 4 5 6 7 42 43 44 5m 5n 5o 5p 5q 5r 5s me mf q6 q7 q8 s0 s1 s2 s3 s4 s5/16 13 14 17 nd ne nc',
  'dips_pec':
    '2 75 76 77 ty tz u0 1hi/0 1 2 3 4 5 6 7 42 43 44 5q 5r me mf q6 q7 q8 s2 s3',
  'dips_ass':
    '1 75 76 77 ty tz u0 1hj/0 1 2 3 4 5 6 7 3d 3e 3f me mf ph pi pj pk/16 13 14 17 nd ne nc',
  'dips_elas':
    '2 75 76 77 ty tz u0 1hk/0 1 2 3 4 5 6 7 3n 3o 3p 3q 42 43 44 5m 5n 5o 5p 5q 5r 5s me mf ps pt pu pv pw q6 q7 q8 s0 s1 s2 s3 s4 s5/16 13 14 17 nd ne nc',
  'dips_neg':
    '3 75 76 77 ty tz u0 1hl/0 1 2 3 4 5 6 7 42 43 44 5q 5r 5s me mf q6 q7 q8 s2 s3 s4 s5/16 13 14 17 nd ne nc',
  'dips_mach':
    '2 75 76 77 l1 l2 ty tz u0 1hm 1hn/16 13 14 17 3d 3e 3f nd ne nc ph pi pj pk',
  'dips_mach_md':
    '3 75 76 77 ty tz u0 1ho/16 13 14 17 3d 3e 3g 3h 3f nd ne nc pl pk',
  'dips_barre_droite':
    '2 75 76 77 ty tz u0 1hp/0 1 2 3 4 5 6 7 3z 40 41 5q 5r me mf q3 q4 q5 s2 s3/16 13 14 17 nd ne nc',
  'dips_anneaux':
    '2 75 76 77 ty tz u0 1hq/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5m 5n 5o 5p 5q 5r me mf px py pz s0 s1 s2 s3/16 13 14 17 nd ne nc',
  'dips_anneaux_kip':
    '4 75 76 77 ty tz u0 1hr/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5m 5n 5o 5p me mf px py pz s0 s1/16 13 14 17 nd ne nc',
  'dips_anneaux_rto':
    '4 75 76 77 ty tz u0 1hs/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5q 5r me mf px py pz s2 s3/16 13 14 17 nd ne nc',
  'dips_bulgares':
    '4 75 76 77 ty tz u0 1ht/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5q 5r me mf px py pz s2 s3/16 13 14 17 nd ne nc',
  'dips_coreens':
    '4 75 76 77 ty tz u0 1hu/0 1 2 3 4 5 6 7 3z 40 41 5q 5r me mf q3 q4 q5 s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'dips_russes':
    '4 75 76 77 ty tz u0 1hv/16 13 14 17 42 43 44 5q 5r nd ne nc q6 q7 q8 s2 s3',
  'dips_impossibles':
    '4 75 76 77 ty tz u0 1hw/16 13 14 17 42 43 44 5q 5r nd ne nc q6 q7 q8 s2 s3',
  'dips_archer':
    '4 75 76 77 ty tz u0 1hx/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5q 5r 5t 5u 5v me mf px py pz s2 s3 s6 s7 s8 s9 sa sb sc/16 13 14 17 nd ne nc',
  'dips_L':
    '4 75 76 77 ty tz u0 1hy/0 1 2 3 4 5 6 7 42 43 44 5q 5r me mf q6 q7 q8 s2 s3/16 13 14 17 nd ne nc',
  'dips_banc':
    '1.5 75 76 77 78 79 7a ty tz u0 u1 u2 u3 u4 u5 u6 1hz/16 13 14 17 2n 2o 2p 2q 2r 5s nd ne nc oq or os ot ou ov qh qi s4 s5',
  'dips_banc_pieds':
    '2 75 76 77 ty tz u0 u1 u2 u3 u4 u5 u6 1i0/16 13 14 17 2n 2o 2p 2q 2r 5s nd ne nc oq or os ot ou ov qh qi s4 s5',
  'ohp':
    '0.5 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1i1/l m n o p q r s t 2s 2t 2u 5m 5n 5o 5p mr ms mt mu mv mw mx my ow ox oy s0 s1/u v w mz n0 n1 n2',
  'ohp_ba':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1i2/l m n o p q r s t 2s 2t 2u mr ms mt mu mv mw mx my ow ox oy qh qi/u v w mz n0 n1 n2',
  'ohp_h':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1i3/l m n o p q r s t 31 32 33 34 md 5t mr ms mt mu mv mw mx my p7 p8 p9 pa pb qh qi sd se sf sa/u v w mz n0 n1 n2',
  'ohp_hd':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u lt lu lv lw um un uo up uq 1i4 1i5 1i6/l m n o p q r s t 31 32 33 34 md 5t mr ms mt mu mv mw mx my p7 p8 p9 pa pb sd se sf sa/u v w mz n0 n1 n2',
  'ohp_ar':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u 7x um un uo up uq ur 1i7/l m n o p q r s t 31 32 33 34 mr ms mt mu mv mw mx my p7 p8 p9 pa pb qh qi/u v w mz n0 n1 n2',
  'ohp_sm':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1i8/l m n o p q r s t 39 3a 3b 3c mr ms mt mu mv mw mx my pf cg pg qh qi/u v w mz n0 n1 n2',
  'ohp_mp':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u 7v 7w um un uo up uq 1i9/l m n o p q r s t 3d 3e 3f mr ms mt mu mv mw mx my ph pi pj pk/u v w mz n0 n1 n2',
  'ohp_md':
    '1 7m 7n 7o 7p 7q 7r 7s 7t 7u 7v 7w um un uo up uq 1ia/l m n o p q r s t 3d 3e 3g 3h 3f md 5t mr ms mt mu mv mw mx my pl pk sd se sf sa/u v w mz n0 n1 n2',
  'ohp_conv':
    '3 7m 7n 7o 7p 7q 7r 7s 7t 7u sq sr ss um un uo up uq 67 1fg 1fh 1fi 69 1ib/l m n o p q r s t 3d 3e 3g 3h 3f md 5t mr ms mt mu mv mw mx my pl pk sd se sf sa/u v w mz n0 n1 n2',
  'ohp_nuque':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u 7y 7z um un uo up uq us ut uu 1ic/l m n o p q r s t 2s 2t 2u mr ms mt mu mv mw mx my ow ox oy qh qi/u v w mz n0 n1 n2',
  'ohp_kb2':
    '3 7m 7n 7o 7p 7q 7r 7s 7t 7u lx ly um un uo up uq 1id 1ie/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p md 5t mr ms mt mu mv mw mx my pc pd pe s0 s1 sd se sf sa/u v w mz n0 n1 n2',
  'ohp_bottoms':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1if/l m n o p q r s t 35 36 37 38 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s6 s7 s8 s9 sa sb sc/u v w mz n0 n1 n2',
  'ohp_poulie':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1ig/l m n o p q r s t 3i 3j 3k 3l 3m mr ms mt mu mv mw mx my pm pn po pp pq pr/u v w mz n0 n1 n2',
  'ohp_elas':
    '2 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1ih/l m n o p q r s t 3n 3o 3p 3q mr ms mt mu mv mw mx my ps pt pu pv pw/u v w mz n0 n1 n2',
  'ohp_genou':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1ii/l m n o p q r s t 31 32 33 34 5t 5u 5v mr ms mt mu mv mw mx my p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/u v w mz n0 n1 n2',
  'ohp_sol':
    '3 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1f8 1ij/l m n o p q r s t 2s 2t 2u mr ms mt mu mv mw mx my ow ox oy/u v w mz n0 n1 n2',
  'ohp_bradford':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1ik/l m n o p q r s t 2s 2t 2u mr ms mt mu mv mw mx my ow ox oy/u v w mz n0 n1 n2',
  'ohp_cubain':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1il/l m n o p q u v w 31 32 33 34 mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb/10 11 n7 n8 n9',
  'ohp_viking':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1im/l m n o p q r s t 3d 3e 3g 3h 3f mr ms mt mu mv mw mx my pl pk/u v w mz n0 n1 n2',
  'ohp_log':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1in/5i 5j 5m 5n 5o 5p rt s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ohp_axle':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1io/2s 2t 2u 5i 5j 5m 5n 5o 5p rt s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ohp_circus':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1ip/31 32 33 34 5i 5j 5m 5n 5o 5p 5t 5u 5v p7 p8 p9 pa pb rt s0 s1 s6 s7 s8 s9 sa sb sc/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ohp_sotts':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 1iq/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'landmine_uni':
    '1.5 uv uw 1ir/l m n o p q r s t 4v 4w 5t 5u 5v mr ms mt mu mv mw mx my r1 s6 s7 s8 s9 sa sb sc/0 1 2 3 4 5 6 7 me mf',
  'landmine_genou':
    '3 uv uw 1is/l m n o p q r s t 4v 4w 5t 5u 5v mr ms mt mu mv mw mx my r1 s6 s7 s8 s9 sa sb sc/0 1 2 3 4 5 6 7 me mf',
  'laterales':
    '0.5 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1it/l m n o p q u v w 31 32 33 34 md 5t mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb sd se sf sa',
  'lat_assis':
    '3 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1iu/l m n o p q u v w 31 32 33 34 md 5t mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb qh qi sd se sf sa',
  'lat_poulie':
    '1 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1iv/l m n o p q u v w 3i 3j 3k 3l 3m 5t 5u 5v mr ms mt mu mz n0 n1 n2 pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'lat_mach':
    '1 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1iw/l m n o p q u v w 3d 3e 3f mr ms mt mu mz n0 n1 n2 ph pi pj pk',
  'lat_mach_md':
    '3 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1ix/l m n o p q u v w 3d 3e 3g 3h 3f mr ms mt mu mz n0 n1 n2 pl pk',
  'lat_elas':
    '3 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1iy/l m n o p q u v w 3n 3o 3p 3q mr ms mt mu mz n0 n1 n2 ps pt pu pv pw',
  'lat_incline':
    '4 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1iz/l m n o p q u v w 31 32 33 34 5t 5u 5v mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb 6c qj qk s6 s7 s8 s9 sa sb sc',
  'lat_penche':
    '4 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1j0/l m n o p q u v w 31 32 33 34 5t 5u 5v mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'lat_partielles':
    '4 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1j1/l m n o p q u v w 31 32 33 34 md 5t mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb sd se sf sa',
  'lat_plan_scap':
    '4 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1j2/l m n o p q u v w 31 32 33 34 md 5t mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb sd se sf sa',
  'lat_ytw':
    '3 80 81 82 83 84 85 ux uy uz v0 v1 v2 v3 1j3/l m n o p q u v w 3i 3j 3k 3l 3m mr ms mt mu mz n0 n1 n2 pm pn po pp pq pr/8 e f g d h mj mg mk ml',
  'frontales':
    '1.5 86 87 88 v4 v5 v6 v7 1j4/0 1 2 3 4 5 6 7 31 32 33 34 md 5t me mf p7 p8 p9 pa pb sd se sf sa/l m n o p q r s t mr ms mt mu mv mw mx my',
  'front_barre':
    '3 86 87 88 v4 v5 v6 v7 1j5/l m n o p q r s t 2s 2t 2u mr ms mt mu mv mw mx my ow ox oy',
  'front_disque':
    '2 86 87 88 v4 v5 v6 v7 1j6/l m n o p q r s t 4s 4t 4u mr ms mt mu mv mw mx my qy qz r0',
  'front_poulie':
    '3 86 87 88 v4 v5 v6 v7 1j7/l m n o p q r s t 3i 3j 3k 3l 3m 5t 5u 5v mr ms mt mu mv mw mx my pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'front_corde':
    '4 86 87 88 v4 v5 v6 v7 1j8/l m n o p q r s t 3i 3j 3k 3l 3m mr ms mt mu mv mw mx my pm pn po pp pq pr',
  'front_elas':
    '4 86 87 88 v4 v5 v6 v7 1j9/l m n o p q r s t 3n 3o 3p 3q md 5t mr ms mt mu mv mw mx my ps pt pu pv pw sd se sf sa',
  'front_incline':
    '4 86 87 88 v4 v5 v6 v7 1ja/l m n o p q r s t 31 32 33 34 md 5t mr ms mt mu mv mw mx my p7 p8 p9 pa pb 6c qj qk sd se sf sa',
  'bus_driver':
    '4 86 87 88 v4 v5 v6 v7 1jb/l m n o p q r s t 4s 4t 4u mr ms mt mu mv mw mx my qy qz r0',
  'around_world':
    '4 86 87 88 v4 v5 v6 v7 1jc/0 1 2 3 4 5 6 7 31 32 33 34 me mf p7 p8 p9 pa pb qh qi/l m n o p q r s t mr ms mt mu mv mw mx my',
  'oiseau':
    '0.5 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1jd/l m n o p q x y z 31 32 33 34 mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb qh qi',
  'oiseau_debout':
    '2 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1je/l m n o p q x y z 31 32 33 34 md 5t mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb sd se sf sa',
  'oiseau_incl':
    '2 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1jf/l m n o p q x y z 31 32 33 34 md 5t mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb 6c qj qk sd se sf sa',
  'oiseau_poulie':
    '3 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1jg/l m n o p q x y z 3i 3j 3k 3l 3m mr ms mt mu n3 n4 n5 n6 pm pn po pp pq pr',
  'oiseau_poulies_h':
    '2 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1jh/l m n o p q x y z 3i 3j 3k 3l 3m md 5t mr ms mt mu n3 n4 n5 n6 pm pn po pp pq pr sd se sf sa',
  'oiseau_trx':
    '3 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1ji/l m n o p q x y z 3v 3w 3x 3y 5s mr ms mt mu n3 n4 n5 n6 q0 q1 q2 s4 s5',
  'oiseau_elas':
    '2 89 8a 8b 8c 8d 8e 8i v8 v9 va vb vc vd ve 1jj/l m n o p q x y z 3n 3o 3p 3q mr ms mt mu n3 n4 n5 n6 ps pt pu pv pw',
  'oiseau_ytw':
    '3 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve 1jk/l m n o p q x y z 31 32 33 34 mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb 6c qj qk/8 e f g d h mj mg mk ml',
  'reverse_pec':
    '0.5 89 8a 8b 8c 8d 8e 8f 8g 8h v8 v9 va vb vc vd ve vf vg 1jl/l m n o p q x y z 3d 3e 3f md 5t mr ms mt mu n3 n4 n5 n6 ph pi pj pk sd se sf sa',
  'face_pull':
    '0.5 8j 8k 8l vh vi vj vk 1jm/l m n o p q x y z 3i 3j 3k 3l 3m mr ms mt mu n3 n4 n5 n6 pm pn po pp pq pr/8 e f g d h mj mg mk ml',
  'face_pull_elas':
    '2 8j 8k 8l vh vi vj vk 1jn/l m n o p q x y z 3n 3o 3p 3q mr ms mt mu n3 n4 n5 n6 ps pt pu pv pw/8 e f g d h mj mg mk ml',
  'face_pull_trx':
    '4 8j 8k 8l vh vi vj vk 1jo/l m n o p q x y z 3v 3w 3x 3y 5s mr ms mt mu n3 n4 n5 n6 q0 q1 q2 s4 s5/8 e f g d h mj mg mk ml',
  'upright':
    '1.5 8m 8n 8o vl vm vn vo 1jp/l m n o p q u v w 31 32 33 34 mr ms mt mu mz n0 n1 n2 p7 p8 p9 pa pb/8 e f g d h mj mg mk ml',
  'menton_barre':
    '2 8m 8n 8o vl vm vn vo 1jq/l m n o p q u v w 2s 2t 2u mr ms mt mu mz n0 n1 n2 ow ox oy/8 e f g d h mj mg mk ml',
  'menton_ez':
    '3 8m 8n 8o vl vm vn vo 1jr/l m n o p q u v w 2s 2t 2u 2v 2w mr ms mt mu mz n0 n1 n2 oz p0 p1/8 e f g d h mj mg mk ml',
  'menton_poulie':
    '3 8m 8n 8o vl vm vn vo 1js/l m n o p q u v w 3i 3j 3k 3l 3m mr ms mt mu mz n0 n1 n2 pm pn po pp pq pr/8 e f g d h mj mg mk ml',
  'menton_smith':
    '4 8m 8n 8o vl vm vn vo 1jt/l m n o p q u v w 39 3a 3b 3c mr ms mt mu mz n0 n1 n2 pf cg pg/8 e f g d h mj mg mk ml',
  'menton_kb':
    '4 8m 8n 8o vl vm vn vo 1ju/l m n o p q u v w 35 36 37 38 mr ms mt mu mz n0 n1 n2 pc pd pe/8 e f g d h mj mg mk ml',
  'menton_elas':
    '4 8m 8n 8o vl vm vn vo 1jv/l m n o p q u v w 3n 3o 3p 3q mr ms mt mu mz n0 n1 n2 ps pt pu pv pw/8 e f g d h mj mg mk ml',
  'shrug_halt':
    '1.5 8p 8q 8r vp vq vr vs 1jw/8 e f g d h 31 32 33 34 mj mg mk ml p7 p8 p9 pa pb',
  'shrug_barre':
    '2 8p 8q 8r vp vq vr vs 1jx/8 e f g d h 2s 2t 2u mj mg mk ml ow ox oy',
  'shrug_dos':
    '4 8p 8q 8r vp vq vr vs 1jy/8 e f g d h 2s 2t 2u mj mg mk ml ow ox oy',
  'shrug_smith':
    '3 8p 8q 8r vp vq vr vs 1jz/8 e f g d h 39 3a 3b 3c mj mg mk ml pf cg pg',
  'shrug_trap':
    '3 8p 8q 8r vp vq vr vs 1k0/8 e f g d h 2s 2t 2u 2x 2y mj mg mk ml p2 p3',
  'shrug_mach':
    '3 8p 8q 8r vp vq vr vs 1k1/8 e f g d h 3d 3e 3f mj mg mk ml ph pi pj pk',
  'shrug_poulie':
    '4 8p 8q 8r vp vq vr vs 1k2/8 e f g d h 3i 3j 3k 3l 3m mj mg mk ml pm pn po pp pq pr',
  'shrug_incl':
    '4 8p 8q 8r vp vq vr vs 1k3/8 e f g d h 31 32 33 34 mj mg mk ml p7 p8 p9 pa pb 6c qj qk',
  'shrug_haut':
    '4 8p 8q 8r vp vq vr vs 1k4/8 e f g d h 2s 2t 2u mj mg mk ml ow ox oy',
  'rot_ext_elas':
    '2.5 8s 8t 8u 8v vt vu vv vw vx 1k5/l m n o p q 10 11 3n 3o 3p 3q 5t 5u 5v mr ms mt mu n7 n8 n9 ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'rot_ext_poulie':
    '3 8s 8t 8u 8v vt vu vv vw vx 1k6/l m n o p q 10 11 3i 3j 3k 3l 3m 5t 5u 5v mr ms mt mu n7 n8 n9 pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'rot_ext_halt':
    '3 8s 8t 8u 8v vt vu vv vw vx 1k7/l m n o p q 10 11 31 32 33 34 5t 5u 5v mr ms mt mu n7 n8 n9 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'rot_int_elas':
    '4 8s 8t 8u 8v vt vu vv vw vx 1k8/l m n o p q 10 11 3n 3o 3p 3q 5t 5u 5v mr ms mt mu n7 n8 n9 ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'rot_int_poulie':
    '4 8s 8t 8u 8v vt vu vv vw vx 1k9/l m n o p q 10 11 3i 3j 3k 3l 3m 5t 5u 5v mr ms mt mu n7 n8 n9 pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'rot_90':
    '4 8s 8t 8u 8v vt vu vv vw vx 1ka/l m n o p q 10 11 31 32 33 34 mr ms mt mu n7 n8 n9 p7 p8 p9 pa pb',
  'rowing_barre':
    '1 92 93 94 95 96 97 w3 w4 w5 w6 w7 w8 w9 1kb/8 9 a b c d 2s 2t 2u mg mh mi ow ox oy',
  'row':
    '1.5 92 93 94 95 w3 w4 w5 1kc/l m n o p q x y z 2s 2t 2u mr ms mt mu n3 n4 n5 n6 ow ox oy/8 e f g d h mj mg mk ml',
  'uprightpenche':
    '2 92 93 94 95 w3 w4 w5 1kd/l m n o p q x y z 31 32 33 34 mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb/8 e f g d h mj mg mk ml',
  'rowing_supi':
    '3 92 93 94 95 98 w3 w4 w5 1ke/8 9 a b c d 2s 2t 2u mg mh mi ow ox oy',
  'rowing_pendlay':
    '2 92 93 94 95 w3 w4 w5 wa 1kf/8 9 a b c d 2s 2t 2u mg mh mi ow ox oy',
  'rowing_halt2':
    '2 92 93 94 95 w3 w4 w5 1kg/8 9 a b c d 31 32 33 34 md 5t mg mh mi p7 p8 p9 pa pb sd se sf sa',
  'rowing_smith':
    '3 92 93 94 95 w3 w4 w5 1kh/8 9 a b c d 39 3a 3b 3c mg mh mi pf cg pg',
  'rowing_kb2':
    '4 92 93 94 95 w3 w4 w5 1ki/8 9 a b c d 35 36 37 38 md 5t mg mh mi pc pd pe sd se sf sa',
  'rowing_elas':
    '2 92 93 94 95 w3 w4 w5 1kj/8 9 a b c d 3n 3o 3p 3q mg mh mi ps pt pu pv pw',
  'rowing_gorille':
    '3 92 93 94 95 w3 w4 w5 1kk/8 9 a b c d 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mg mh mi pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc',
  'rowing_trap':
    '4 92 93 94 95 w3 w4 w5 1kl/8 9 a b c d 2s 2t 2u 2x 2y mg mh mi p2 p3',
  'rowing_kroc':
    '4 92 93 94 95 w3 w4 w5 1km/8 9 a b c d 31 32 33 34 5t 5u 5v mg mh mi p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'rowing_halt':
    '0.5 92 93 94 95 99 9a 9b w3 w4 w5 wb wc wd we wf 1kn/8 9 a b c d 31 32 33 34 5t 5u 5v mg mh mi p7 p8 p9 pa pb qh qi s6 s7 s8 s9 sa sb sc',
  'rowing_kb':
    '3 92 93 94 95 99 9a 9b w3 w4 w5 wb wc wd we wf 1ko/8 9 a b c d 35 36 37 38 5t 5u 5v mg mh mi pc pd pe qh qi s6 s7 s8 s9 sa sb sc',
  'rowing_meadows':
    '3 92 93 94 95 99 9a 9b w3 w4 w5 wb wc wd we wf 1kp/8 9 a b c d 4v 4w 5t 5u 5v mg mh mi r1 s6 s7 s8 s9 sa sb sc',
  'rowing_poulie_uni':
    '2 92 93 94 95 99 9a 9b w3 w4 w5 wb wc wd we wf 1kq/8 9 a b c d 3i 3j 3k 3l 3m 5t 5u 5v mg mh mi pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'tbar':
    '0.5 92 93 94 95 9c 9d 9e 9f w3 w4 w5 wg wh wi 1kr/8 9 a b c d 4v 4w mg mh mi r1/e f g h mj mk ml',
  'tbar_mach':
    '1 92 93 94 95 9c 9d 9e 9f w3 w4 w5 wg wh wi 1ks/8 9 a b c d 3d 3e 3g 3h 3f mg mh mi pl pk/e f g h mj mk ml',
  'rowing_incl_halt':
    '2 92 93 94 95 w3 w4 w5 wj wk wl wm 1kt/8 9 a b c d 31 32 33 34 md 5t mg mh mi p7 p8 p9 pa pb 6c qj qk sd se sf sa/e f g h mj mk ml',
  'rowing_seal':
    '3 92 93 94 95 w3 w4 w5 wj wk wl wm 1ku/8 9 a b c d 2s 2t 2u mg mh mi ow ox oy qh qi/e f g h mj mk ml',
  'rowing_mach_mp':
    '0.5 92 93 94 95 w3 w4 w5 wj wk wl wm 1kv/8 9 a b c d 3d 3e 3f mg mh mi ph pi pj pk/e f g h mj mk ml',
  'rowing_mach_md':
    '1 92 93 94 95 m9 ma w3 w4 w5 wj wk wl wm 1kw 1kx/8 9 a b c d 3d 3e 3g 3h 3f md 5t mg mh mi pl pk sd se sf sa/e f g h mj mk ml',
  'rowing_low_md':
    '3 92 93 94 95 w3 w4 w5 wj wk wl wm 1ky/8 9 a b c d 3d 3e 3g 3h 3f md 5t mg mh mi pl pk sd se sf sa',
  'rowing_high_md':
    '2 92 93 94 95 w3 w4 w5 wj wk wl wm 1kz/8 9 a b c d 3d 3e 3g 3h 3f md 5t mg mh mi pl pk sd se sf sa',
  'tirage_h':
    '0.5 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n 9w 9x w3 w4 w5 wn wo wp wq wr ws wt wu 1l0/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr/e f g h mj mk ml',
  'tirage_h_large':
    '2 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 1l1/8 e f g d h 3i 3j 3k 3l 3m mj mg mk ml pm pn po pp pq pr/l m n o p q x y z mr ms mt mu n3 n4 n5 n6',
  'tirage_h_supi':
    '4 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 1l2/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr',
  'tirage_h_uni':
    '3 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 1l3/8 9 a b c d 3i 3j 3k 3l 3m 5t 5u 5v mg mh mi pm pn po pp pq pr s6 s7 s8 s9 sa sb sc/e f g h mj mk ml',
  'tirage_h_elas':
    '2 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 1l4/8 9 a b c d 3n 3o 3p 3q mg mh mi ps pt pu pv pw/e f g h mj mk ml',
  'tirage_h_debout':
    '4 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 1l5/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr/e f g h mj mk ml',
  'tract_lat':
    '0.5 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1l6/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr',
  'neut_lat':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n 9w l5 l6 wv ww wx wy wz x0 x1 x2 x3 x4 1l7 1l8/12 13 14 15 3i 3j 3k 3l 3m na nb nc pm pn po pp pq pr/18 19 1a 1b 1c nf ng nh ni nj',
  'tirage_supi':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1l9/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr/12 13 14 15 na nb nc',
  'tirage_uni':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1la/8 9 a b c d 3i 3j 3k 3l 3m 5t 5u 5v mg mh mi pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'tirage_nuque':
    '4 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1lb/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr',
  'tirage_mach_mp':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1lc/8 9 a b c d 3d 3e 3f mg mh mi ph pi pj pk',
  'tirage_mach_md':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1ld/8 9 a b c d 3d 3e 3g 3h 3f md 5t mg mh mi pl pk sd se sf sa',
  'tirage_elas':
    '2 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1le/8 9 a b c d 3n 3o 3p 3q mg mh mi ps pt pu pv pw',
  'tirage_genou':
    '3 9o 9p 9q 9r 9s 9t 9u 9v 9n wv ww wx wy wz x0 x1 1lf/8 9 a b c d 3i 3j 3k 3l 3m 5t 5u 5v mg mh mi pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'bras_tendus':
    '1.5 9y 9z a0 a1 x5 x6 x7 x8 x9 1lg/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr',
  'bras_tendus_corde':
    '3 9y 9z a0 a1 x5 x6 x7 x8 x9 1lh/8 9 a b c d 3i 3j 3k 3l 3m mg mh mi pm pn po pp pq pr',
  'bras_tendus_elas':
    '4 9y 9z a0 a1 x5 x6 x7 x8 x9 1li/8 9 a b c d 3n 3o 3p 3q mg mh mi ps pt pu pv pw',
  'curl_barre':
    '0.5 at au av yl ym yn yo yp yq 1f4 1f5 1lj/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_ez':
    '1 at au av yl ym yn yo yp yq 1lk/12 13 14 15 2s 2t 2u 2v 2w na nb nc oz p0 p1',
  'curl_halt':
    '1 at au av lz m0 yl ym yn yo yp yq 1ll 1lm/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb sd se sf sa',
  'curl_poulie':
    '1 at au av yl ym yn yo yp yq 1ln/12 13 14 15 3i 3j 3k 3l 3m na nb nc pm pn po pp pq pr',
  'curl_poulie_uni':
    '3 at au av yl ym yn yo yp yq 1lo/12 13 14 15 3i 3j 3k 3l 3m 5t 5u 5v na nb nc pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'curl_elas':
    '2 at au av yl ym yn yo yp yq 1lp/12 13 14 15 3n 3o 3p 3q md 5t na nb nc ps pt pu pv pw sd se sf sa',
  'curl_kb':
    '4 at au av yl ym yn yo yp yq 1lq/12 13 14 15 35 36 37 38 na nb nc pc pd pe',
  'curl_drag':
    '4 at au av yl ym yn yo yp yq 1lr/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_triche':
    '4 at au av yl ym yn yo yp yq 1ls/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_21':
    '4 at au av yl ym yn yo yp yq 1lt/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_large':
    '4 at au av yl ym yn yo yp yq 1lu/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_serre':
    '4 at au av yl ym yn yo yp yq 1lv/12 13 14 15 2s 2t 2u na nb nc ow ox oy',
  'curl_zottman':
    '3 at au av yl ym yn yo yp yq 1lw/12 13 14 15 31 32 33 34 na nb nc p7 p8 p9 pa pb/18 19 1a 1b 1c nf ng nh ni nj',
  'curl_mach':
    '1 at au av yl ym yn yo yp yq 1lx/12 13 14 15 3d 3e 3f na nb nc ph pi pj pk',
  'curl_mach_md':
    '4 at au av yl ym yn yo yp yq 1ly/12 13 14 15 3d 3e 3g 3h 3f na nb nc pl pk',
  'curl_trx':
    '3 at au av yl ym yn yo yp yq 1lz/12 13 14 15 3v 3w 3x 3y 5s na nb nc q0 q1 q2 s4 s5',
  'curl_bayesian':
    '2 at au av yl ym yn yo yp yq 1m0/12 13 14 15 3i 3j 3k 3l 3m 5t 5u 5v na nb nc pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'curl_haut':
    '3 at au av yl ym yn yo yp yq 1m1/12 13 14 15 3i 3j 3k 3l 3m md 5t na nb nc pm pn po pp pq pr sd se sf sa',
  'curl_couche_poulie':
    '4 at au av yl ym yn yo yp yq 1m2/12 13 14 15 3i 3j 3k 3l 3m na nb nc pm pn po pp pq pr',
  'marteau':
    '0.5 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx 1m3/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb sd se sf sa/18 19 1a 1b 1c nf ng nh ni nj',
  'marteau_corde':
    '2 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx 1m4/12 13 14 15 3i 3j 3k 3l 3m na nb nc pm pn po pp pq pr/18 19 1a 1b 1c nf ng nh ni nj',
  'marteau_croise':
    '3 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx 1m5/12 13 14 15 31 32 33 34 na nb nc p7 p8 p9 pa pb/18 19 1a 1b 1c nf ng nh ni nj',
  'marteau_incl':
    '4 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx 1m6/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb 6c qj qk sd se sf sa/18 19 1a 1b 1c nf ng nh ni nj',
  'marteau_pupitre':
    '4 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx 1m7/12 13 14 15 31 32 33 34 4x 4y 4z 5t 5u 5v na nb nc p7 p8 p9 pa pb r2 s6 s7 s8 s9 sa sb sc/18 19 1a 1b 1c nf ng nh ni nj',
  'curl':
    '0.5 at au av yl ym yn yo yp yq z6 z7 1m8/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb 6c qj qk sd se sf sa',
  'pupitre_ez':
    '0.5 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 1m9/12 13 14 15 2s 2t 2u 2v 2w 4x 4y na nb nc oz p0 p1 r2',
  'pupitre_barre':
    '4 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 1ma/12 13 14 15 2s 2t 2u 4x 4y na nb nc ow ox oy r2',
  'pupitre_halt':
    '2 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 1mb/12 13 14 15 31 32 33 34 4x 4y 5t 5u 5v na nb nc p7 p8 p9 pa pb r2 s6 s7 s8 s9 sa sb sc',
  'pupitre_mach':
    '2 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 1mc/12 13 14 15 3d 3e 3f na nb nc ph pi pj pk',
  'pupitre_poulie':
    '4 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 1md/12 13 14 15 3i 3j 3k 3l 3m 4x 4y na nb nc pm pn po pp pq pr r2',
  'araignee_halt':
    '2.5 at au av b5 yl ym yn yo yp yq z1 z2 1me/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb 6c qj qk sd se sf sa',
  'araignee_ez':
    '3 at au av b5 yl ym yn yo yp yq z1 z2 1mf/12 13 14 15 2s 2t 2u 2v 2w na nb nc oz p0 p1 6c qj qk',
  'concentre':
    '1.5 at au av yl ym yn yo yp yq z3 z4 z5 1mg/12 13 14 15 31 32 33 34 5t 5u 5v na nb nc p7 p8 p9 pa pb qh qi s6 s7 s8 s9 sa sb sc',
  'inverse_ez':
    '2.5 at au av b2 b3 b4 yl ym yn yo yp yq yy yz z0 1mh/18 19 1a 1b 1c 2s 2t 2u 2v 2w nf ng nh ni nj oz p0 p1',
  'inverse_barre':
    '3 at au av b2 b3 b4 yl ym yn yo yp yq yy yz z0 1mi/18 19 1a 1b 1c 2s 2t 2u nf ng nh ni nj ow ox oy',
  'inverse_poulie':
    '4 at au av b2 b3 b4 yl ym yn yo yp yq yy yz z0 1mj/18 19 1a 1b 1c 3i 3j 3k 3l 3m nf ng nh ni nj pm pn po pp pq pr',
  'inverse_halt':
    '4 at au av b2 b3 b4 yl ym yn yo yp yq yy yz z0 1mk/18 19 1a 1b 1c 31 32 33 34 md 5t nf ng nh ni nj p7 p8 p9 pa pb sd se sf sa',
  'tri_corde':
    '0.5 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1ml/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr',
  'tri_barre':
    '1 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mm/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr',
  'tri_v':
    '3 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mn/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr',
  'tri_supi':
    '4 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mo/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr',
  'tri_uni':
    '2 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mp/16 13 14 17 3i 3j 3k 3l 3m 5t 5u 5v nd ne nc pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'tri_croise':
    '3 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mq/16 13 14 17 3i 3j 3k 3l 3m md 5t nd ne nc pm pn po pp pq pr sd se sf sa',
  'tri_elas':
    '2 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1mr/16 13 14 17 3n 3o 3p 3q nd ne nc ps pt pu pv pw',
  'tri_mach':
    '2 b6 b7 b8 b9 ba bb z8 z9 za zb zc zd ze zf zg 1ms/16 13 14 17 3d 3e 3f nd ne nc ph pi pj pk',
  'front_ez':
    '0.5 bc bd be bf bg zh zi zj zk zl zm 1mt/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1 qh qi',
  'front_barre_droite':
    '4 bc bd be bf bg zh zi zj zk zl zm 1mu/16 13 14 17 2s 2t 2u nd ne nc ow ox oy qh qi',
  'front_halt':
    '2 bc bd be bf bg zh zi zj zk zl zm 1mv/16 13 14 17 31 32 33 34 md 5t nd ne nc p7 p8 p9 pa pb qh qi sd se sf sa',
  'front_incl':
    '3 bc bd be bf bg zh zi zj zk zl zm 1mw/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1 6c qj qk',
  'front_decl':
    '4 bc bd be bf bg zh zi zj zk zl zm 1mx/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1 ql qm',
  'front_couche_poulie':
    '4 bc bd be bf bg zh zi zj zk zl zm 1my/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr qh qi',
  'front_sol':
    '4 bc bd be bf bg zh zi zj zk zl zm 1mz/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1',
  'tate':
    '4 bc zh zi zj zk zl zm 1n0/16 13 14 17 31 32 33 34 nd ne nc p7 p8 p9 pa pb qh qi',
  'rolling_tri':
    '4 bc zh zi zj zk zl zm 1n1/16 13 14 17 31 32 33 34 nd ne nc p7 p8 p9 pa pb qh qi',
  'nuque_halt':
    '0.5 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n2/16 13 14 17 31 32 33 34 nd ne nc p7 p8 p9 pa pb',
  'nuque_uni':
    '3 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n3/16 13 14 17 31 32 33 34 5t 5u 5v nd ne nc p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'nuque_ez':
    '3 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n4/16 13 14 17 2s 2t 2u 2v 2w nd ne nc oz p0 p1',
  'nuque_corde':
    '0.2 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n5/16 13 14 17 3i 3j 3k 3l 3m nd ne nc pm pn po pp pq pr',
  'nuque_kb':
    '4 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n6/16 13 14 17 35 36 37 38 nd ne nc pc pd pe',
  'nuque_elas':
    '3 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n7/16 13 14 17 3n 3o 3p 3q nd ne nc ps pt pu pv pw',
  'nuque_poulie_uni':
    '0.3 bh bi bj bk bg bl bm bn zn zo zp zq zr zs 1n8/16 13 14 17 3i 3j 3k 3l 3m 5t 5u 5v nd ne nc pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'kick_halt':
    '2.5 bo bp bq zt zu zv zw 1n9/16 13 14 17 31 32 33 34 md 5t nd ne nc p7 p8 p9 pa pb sd se sf sa',
  'kick_poulie':
    '3 bo bp bq zt zu zv zw 1na/16 13 14 17 3i 3j 3k 3l 3m 5t 5u 5v nd ne nc pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'poignet_barre':
    '2.5 bs bt bu zz 100 101 102 103 104 1nb/18 19 1a 1b 1c 2s 2t 2u nf ng nh ni nj ow ox oy qh qi',
  'poignet_halt':
    '3 bs bt bu zz 100 101 102 103 104 1nc/18 19 1a 1b 1c 31 32 33 34 nf ng nh ni nj p7 p8 p9 pa pb qh qi',
  'poignet_dos':
    '4 bs bt bu zz 100 101 102 103 104 1nd/18 19 1a 1b 1c 2s 2t 2u nf ng nh ni nj ow ox oy',
  'poignet_ext':
    '3 bs bt bu zz 100 101 102 103 104 1ne/18 19 1a 1b 1c 2s 2t 2u nf ng nh ni nj ow ox oy qh qi',
  'poignet_ext_halt':
    '4 bs bt bu zz 100 101 102 103 104 1nf/18 19 1a 1b 1c 31 32 33 34 nf ng nh ni nj p7 p8 p9 pa pb qh qi',
  'poignet_poulie':
    '4 bs bt bu zz 100 101 102 103 104 1ng/18 19 1a 1b 1c 3i 3j 3k 3l 3m nf ng nh ni nj pm pn po pp pq pr',
  'rouleau':
    '3 bs bt bu zz 100 101 102 103 104 1nh/18 19 1a 1b 1c nf ng nh ni nj',
  'poignet_prono':
    '4 bs bt bu zz 100 101 102 103 104 1ni/18 19 1a 1b 1c 31 32 33 34 5t 5u 5v nf ng nh ni nj p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'pince_disque':
    '2.5 19 1a bv 105 106 107 108 109 10a ni 1nj/18 1b 1c 4s 4t 4u nf ng nh nj qy qz r0',
  'gripper':
    '3 19 1a bv 105 106 107 108 109 10a ni 1nk/18 1b 1c 5t 5u 5v nf ng nh nj s6 s7 s8 s9 sa sb sc',
  'gripper_mach':
    '4 19 1a bv 105 106 107 108 109 10a ni 1nl/18 1b 1c 3d 3e 3g 3h 3f nf ng nh nj pl pk',
  'tenue_barre':
    '4 19 1a bv 105 106 107 108 109 10a ni 1nm/18 1b 1c 2s 2t 2u nf ng nh nj ow ox oy',
  'doigts':
    '4 19 1a bv 105 106 107 108 109 10a ni 1nn/18 1b 1c 2s 2t 2u nf ng nh nj ow ox oy',
  'squat':
    '0.5 bw bx by bz c0 c1 ld le 10b 10c 10d 10e 10f 10g 10h 10i 10j 1q 1r 1no 1np/1n 1o 1p 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p nu nv nw nx ow ox oy s0 s1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_bb':
    '2 bw bx c2 by 10b 10c 10d 10e 10k 10l 1nq/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'squat_sm':
    '1 bw bx 10b 10c 10d 10e 1nr/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c nu nv nw nx pf cg pg/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_box':
    '3 bw bx 10b 10c 10d 10e 1ns/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 4f 4g 4h 4i nu nv nw nx ow ox oy qg/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_large':
    '4 bw bx 10b 10c 10d 10e 1nt/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u o2 o3 o4 o5 ow ox oy/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'squat_serre':
    '4 bw bx 10b 10c 10d 10e 1nu/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy',
  'squat_safety':
    '3 bw bx 10b 10c 10d 10e 1nv/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 2z 30 nu nv nw nx/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_chaines':
    '4 bw bx 10b 10c 10d 10e 1nw/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_elas_barre':
    '4 bw bx 10b 10c 10d 10e 1nx/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 3n 3o 3p 3q nu nv nw nx ow ox oy ps pt pu pv pw/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_anderson':
    '4 bw bx 10b 10c 10d 10e 1ny/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_talons':
    '3 bw bx 10b 10c 10d 10e 1nz/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy',
  'squat_jefferson':
    '4 bw bx 10b 10c 10d 10e 1o0/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_halt':
    '2 bw bx 10b 10c 10d 10e 1o1/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 nu nv nw nx p7 p8 p9 pa pb/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_elas':
    '2 bw bx 10b 10c 10d 10e 1o2/1n 1o 1p 1q 1r 1s 1z 20 21 22 3n 3o 3p 3q nu nv nw nx ps pt pu pv pw/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_avant':
    '1 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o3/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p nu nv nw nx ow ox oy s0 s1',
  'squat_avant_smith':
    '4 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o4/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c nu nv nw nx pf cg pg',
  'squat_avant_kb':
    '3 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o5/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p nu nv nw nx pc pd pe s0 s1',
  'squat_avant_halt':
    '3 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o6/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p nu nv nw nx p7 p8 p9 pa pb s0 s1',
  'squat_zercher':
    '3 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o7/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p nu nv nw nx ow ox oy s0 s1',
  'squat_sandbag':
    '3 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1o8/1n 1o 1p 1q 1r 1s 1z 20 21 22 4d 4e 5m 5n 5o 5p nu nv nw nx qe qf s0 s1',
  'goblet':
    '0.5 bw bx c3 c4 c7 c8 10b 10c 10d 10e 10m 10n 10o 10v 10w 10x 10y 1o9/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 nu nv nw nx p7 p8 p9 pa pb/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'goblet_kb':
    '1 bw bx c3 c4 c7 c8 10b 10c 10d 10e 10m 10n 10o 10v 10w 10x 10y 1oa/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p nu nv nw nx pc pd pe s0 s1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_landmine':
    '3 bw bx c3 c4 10b 10c 10d 10e 10m 10n 10o 1ob/1n 1o 1p 1q 1r 1s 1z 20 21 22 4v 4w nu nv nw nx r1',
  'ohs':
    '1.5 bw bx c5 c6 10b 10c 10d 10e 10p 10q 10r 1oc/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'ohs_halt':
    '3 bw bx c5 c6 10b 10c 10d 10e 10p 10q 10r 1od/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/l m n o p q r s t 1t 1u 1v 1w 1x 1y mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'ohs_kb':
    '4 bw bx c5 c6 10b 10c 10d 10e 10p 10q 10r 1oe/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/l m n o p q r s t 1t 1u 1v 1w 1x 1y mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'sumo_halt':
    '1.5 bw bx 10b 10c 10d 10e 10s 10t 10u 1of/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 31 32 33 34 o2 o3 o4 o5 p7 p8 p9 pa pb/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'sumo_kb':
    '2 bw bx 10b 10c 10d 10e 10s 10t 10u 1og/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 35 36 37 38 o2 o3 o4 o5 pc pd pe/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'sumo_poulie':
    '4 bw bx 10b 10c 10d 10e 10s 10t 10u 1oh/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3i 3j 3k 3l 3m o2 o3 o4 o5 pm pn po pp pq pr/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'hack':
    '0.5 c9 ca 10z 110 111 112 1oi/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f nu nv nw nx pl pk/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'hack_inverse':
    '3 c9 ca 10z 110 111 112 1oj/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f o2 o3 o4 o5 pl pk/1z 20 21 22 nu nv nw nx',
  'hack_barre':
    '4 c9 ca 10z 110 111 112 1ok/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'vsquat':
    '3 c9 ca 10z 110 111 112 1ol/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f nu nv nw nx pl pk/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pendulum':
    '1.5 ca 1om/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f nu nv nw nx pl pk/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'belt_squat':
    '1.5 ca 113 114 1on/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f nu nv nw nx pl pk/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'belt_squat_poulie':
    '4 ca 113 114 1oo/1n 1o 1p 1q 1r 1s 1z 20 21 22 3i 3j 3k 3l 3m nu nv nw nx pm pn po pp pq pr/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse':
    '0.5 cb cc cd ce cf cg ch ci cj ck m3 m4 115 116 117 118 1q 1r 1op 1oq/1n 1o 1p 1s 1z 20 21 22 3d 3e 3g 3h 3f md 5t nu nv nw nx pl pk sd se sf sa/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse_m':
    '1 cb cc cd ce cf cg cl cm cn co cp cq 115 116 117 118 1or/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3f md 5t nu nv nw nx ph pi pj pk sd se sf sa/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse_siege_mobile':
    '1 cb cc cd ce cf cg cl cm cr cs ct 115 116 117 118 1os/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3f md 5t nu nv nw nx ph pi pj pk sd se sf sa/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse_verticale':
    '4 cb cc cd ce cf cg 115 116 117 118 1ot/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f md 5t nu nv nw nx pl pk sd se sf sa/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse_haut':
    '3 cb cc cd ce cf cg 115 116 117 118 1ou/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f o2 o3 o4 o5 pl pk/23 24 25 26 27 ny nz o0 o1',
  'presse_bas':
    '3 cb cc cd ce cf cg 115 116 117 118 1ov/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f nu nv nw nx pl pk',
  'sissy':
    '2.5 119 1ow/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5q 5r 5s nu nv nw nx oq or os ot ou ov s2 s3 s4 s5',
  'sissy_banc': '3 119 1ox/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'legext':
    '0.5 cu cv cw cx m1 m2 11a 11b 11c 11d 11e 11f 1oy 1oz/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3f md 5t nu nv nw nx ph pi pj pk sd se sf sa',
  'legext_md':
    '3 cu cv cw cx 11a 11b 11c 11d 11e 11f 1p0/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3g 3h 3f md 5t nu nv nw nx pl pk sd se sf sa',
  'legext_elas':
    '4 cu cv cw cx 11a 11b 11c 11d 11e 11f 1p1/1n 1o 1p 1q 1r 1s 1z 20 21 22 3n 3o 3p 3q nu nv nw nx ps pt pu pv pw',
  'deadlift':
    '0.5 d9 da db dc lf lg 11t 11u 11v 11w 11x 11y 11z 1p2 1p3/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 5m 5n 5o 5p ny nz o0 o1 ow ox oy s0 s1/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_trap':
    '1 d9 da db dc 11t 11u 11v 11w 1p4/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 2x 2y nu nv nw nx p2 p3/1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'sdt_halt':
    '2 d9 da db dc 11t 11u 11v 11w 1p5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 5m 5n 5o 5p ny nz o0 o1 p7 p8 p9 pa pb s0 s1/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_kb':
    '2 d9 da db dc 11t 11u 11v 11w 1p6/1n 1o 1p 1q 1r 1s 23 24 25 26 27 35 36 37 38 5m 5n 5o 5p ny nz o0 o1 pc pd pe s0 s1/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_deficit':
    '4 d9 da db dc 11t 11u 11v 11w 1p7/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 4s 4t 4u ny nz o0 o1 ow ox oy qy qz r0/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_snatch':
    '4 d9 da db dc 11t 11u 11v 11w 1p8/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u ny nz o0 o1 ow ox oy/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_mach':
    '4 d9 da db dc 11t 11u 11v 11w 1p9/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3g 3h 3f ny nz o0 o1 pl pk/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_axle':
    '4 d9 da db dc 11t 11u 11v 11w 1pa/2s 2t 2u 5i 5j 5m 5n 5o 5p rt s0 s1/8 i j k d 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1 o2 o3 o4 o5',
  'sdt_chaines':
    '4 d9 da db dc 11t 11u 11v 11w 1pb/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u ny nz o0 o1 ow ox oy/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_elas_barre':
    '4 d9 da db dc 11t 11u 11v 11w 1pc/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 3n 3o 3p 3q ny nz o0 o1 ow ox oy ps pt pu pv pw/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_voiture':
    '4 d9 da db dc 11t 11u 11v 11w 1pd/5i 5j 5m 5n 5o 5p rt s0 s1/8 i j k d 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1 o2 o3 o4 o5',
  'sdt_elas':
    '3 d9 da db dc 11t 11u 11v 11w 1pe/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3n 3o 3p 3q ny nz o0 o1 ps pt pu pv pw/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'sdt_suitcase':
    '4 d9 da db dc 11t 11u 11v 11w 1pf/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 5t 5u 5v ny nz o0 o1 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/8 i j k d 1t 1u 1v 1w 1x 1y mm mn mo mp mq o2 o3 o4 o5',
  'rack_pull':
    '2.5 d9 da db dc 11t 11u 11v 11w 120 121 122 123 1pg 1ph 1pi/8 i j k d 2s 2t 2u mm mn mo mp mq ow ox oy/e f g h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y mj mg mk ml o2 o3 o4 o5',
  'iso_pull':
    '3 d9 da db dc 11t 11u 11v 11w 120 121 122 123 1pg 1pj 1pk 1pl/8 i j k d 2s 2t 2u mm mn mo mp mq ow ox oy/e f g h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y mj mg mk ml o2 o3 o4 o5',
  'block_pull':
    '4 d9 da db dc 11t 11u 11v 11w 120 121 122 123 1pm/8 i j k d 2s 2t 2u mm mn mo mp mq ow ox oy/e f g h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y mj mg mk ml o2 o3 o4 o5',
  'sdt_sumo':
    '1.5 d9 da db dc 11t 11u 11v 11w 124 125 1pn/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u 5m 5n 5o 5p o2 o3 o4 o5 ow ox oy s0 s1/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'sdt_sumo_kb':
    '3 d9 da db dc 11t 11u 11v 11w 124 125 1po/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 35 36 37 38 o2 o3 o4 o5 pc pd pe/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'rdl':
    '0.5 dd de df dg dh di 126 127 128 129 12a 1pp/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 ny nz o0 o1 p7 p8 p9 pa pb/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdlbarre':
    '1 dd de df dg dh di 126 127 128 129 12a 1pq/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u ny nz o0 o1 ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_smith':
    '3 dd de df dg dh di 126 127 128 129 12a 1pr/1n 1o 1p 1q 1r 1s 23 24 25 26 27 39 3a 3b 3c ny nz o0 o1 pf cg pg/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_kb':
    '3 dd de df dg dh di 126 127 128 129 12a 1ps/1n 1o 1p 1q 1r 1s 23 24 25 26 27 35 36 37 38 ny nz o0 o1 pc pd pe/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_poulie':
    '4 dd de df dg dh di 126 127 128 129 12a 1pt/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3i 3j 3k 3l 3m ny nz o0 o1 pm pn po pp pq pr/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_elas':
    '4 dd de df dg dh di 126 127 128 129 12a 1pu/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3n 3o 3p 3q ny nz o0 o1 ps pt pu pv pw/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_landmine':
    '4 dd de df dg dh di 126 127 128 129 12a 1pv/1n 1o 1p 1q 1r 1s 23 24 25 26 27 4v 4w ny nz o0 o1 r1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'sdt_jt':
    '3 dd de df dg dh di dj dk dl dm 126 127 128 129 12a 1pw/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u ny nz o0 o1 ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'sdt_jt_halt':
    '4 dd de df dg dh di dj dk dl dm 126 127 128 129 12a 1px/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 ny nz o0 o1 p7 p8 p9 pa pb/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_uni_halt':
    '1.5 dn do dp dq 12b 12c 12d 1py/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 5t 5u 5v ny nz o0 o1 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_uni_kb':
    '2 dn do dp dq 12b 12c 12d 1pz/1n 1o 1p 1q 1r 1s 23 24 25 26 27 35 36 37 38 5t 5u 5v ny nz o0 o1 pc pd pe s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_uni_barre':
    '4 dn do dp dq 12b 12c 12d 1q0/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 5t 5u 5v ny nz o0 o1 ow ox oy s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_uni_corps':
    '3 dn do dp dq 12b 12c 12d 1q1/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2n 2o 2p 2q 2r 5s 5t 5u 5v ny nz o0 o1 oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rdl_btk':
    '3 dn do dp dq dr ds 12b 12c 12d 1q2/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 5t 5u 5v ny nz o0 o1 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'good_morning':
    '2.5 dt du dv 12e 12f 12g 1q3/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 5m 5n 5o 5p ny nz o0 o1 ow ox oy s0 s1/8 i j k d mm mn mo mp mq',
  'good_assis':
    '4 dt du dv 12e 12f 12g 1q4/8 i j k d 2s 2t 2u mm mn mo mp mq ow ox oy qh qi/1n 1o 1p 1q 1r 1s 28 29 ob oc od oe of',
  'good_elas':
    '3 dt du dv 12e 12f 12g 1q5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3n 3o 3p 3q ny nz o0 o1 ps pt pu pv pw/8 i j k d mm mn mo mp mq',
  'hip_thrust':
    '0.5 dw dx dy dz 12h 12i 12j 12k 1q6/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u o2 o3 o4 o5 ow ox oy qh qi',
  'hip_thrust_mach':
    '1 dw dx dy dz 12h 12i 12j 12k 1q7/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f o2 o3 o4 o5 pl pk',
  'hip_thrust_smith':
    '3 dw dx dy dz 12h 12i 12j 12k 1q8/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 39 3a 3b 3c o2 o3 o4 o5 pf cg pg qh qi',
  'hip_thrust_halt':
    '2 dw dx dy dz 12h 12i 12j 12k 1q9/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 31 32 33 34 o2 o3 o4 o5 p7 p8 p9 pa pb qh qi',
  'hip_thrust_uni':
    '3 dw dx dy dz 12h 12i 12j 12k 1qa/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s 5t 5u 5v o2 o3 o4 o5 oq or os ot ou ov qh qi s4 s5 s6 s7 s8 s9 sa sb sc',
  'hip_thrust_elas':
    '3 dw dx dy dz 12h 12i 12j 12k 1qb/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3n 3o 3p 3q o2 o3 o4 o5 ps pt pu pv pw qh qi',
  'hip_thrust_btk':
    '4 dr ds dw dx dy dz 12h 12i 12j 12k 1qc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u 5t 5u 5v o2 o3 o4 o5 ow ox oy qh qi s6 s7 s8 s9 sa sb sc',
  'pont':
    '0.5 e0 dx e1 e2 lj lk 12l 12m 12n 12o 12p 12q 1qd 1qe/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s o2 o3 o4 o5 oq or os ot ou ov s4 s5',
  'pont_uni':
    '2 e0 dx e1 e2 12l 12m 12n 12o 12p 12q 1qf/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s 5t 5u 5v o2 o3 o4 o5 oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'pont_barre':
    '3 e0 dx e1 e2 12l 12m 12n 12o 12p 12q 1qg/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u o2 o3 o4 o5 ow ox oy',
  'pont_grenouille':
    '4 e0 dx e1 e2 12l 12m 12n 12o 12p 12q 1qh/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s o2 o3 o4 o5 oq or os ot ou ov s4 s5',
  'pont_isc':
    '4 e0 dx e1 e2 12l 12m 12n 12o 12p 12q 1qi/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2n 2o 2p 2q 2r 5s ny nz o0 o1 oq or os ot ou ov s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pull_through':
    '2.5 12r 12s 1qj/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3i 3j 3k 3l 3m o2 o3 o4 o5 pm pn po pp pq pr/23 24 25 26 27 ny nz o0 o1',
  'hyper45':
    '0.5 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1qk/8 i j k d mm mn mo mp mq r5 r6/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'hyper90':
    '3 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1ql/8 i j k d mm mn mo mp mq r5 r6/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'hyper_uni':
    '4 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1qm/8 i j k d 5t 5u 5v mm mn mo mp mq r5 r6 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'lomb_mach':
    '2 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1qn/8 i j k d 3d 3e 3f mm mn mo mp mq ph pi pj pk',
  'ghd_ext':
    '3 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1qo/1n 1o 1p 1q 1r 1s 23 24 25 26 27 5m 5n 5o 5p ny nz o0 o1 s0 s1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'ghd_back':
    '3 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 1qp/8 i j k d 5m 5n 5o 5p mm mn mo mp mq s0 s1',
  'superman':
    '2 an ao ap aq ar lh li y7 y8 y9 ya yb yc yd ye 1qq 1qr/8 i j k d 2n 2o 2p 2q 2r 5s mm mn mo mp mq oq or os ot ou ov s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'reverse_hyper':
    '2.5 as yf yg yh 1qs/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f o2 o3 o4 o5 pl pk/23 24 25 26 27 ny nz o0 o1',
  'reverse_hyper_banc':
    '4 as yf yg yh 1qt/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s o2 o3 o4 o5 oq or os ot ou ov qh qi s4 s5/23 24 25 26 27 ny nz o0 o1',
  'legcurl':
    '0.5 cy cz d0 d1 d2 d3 d4 11g 11h 11i 11j 11k 11l 11m 1qu/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3f md 5t ny nz o0 o1 ph pi pj pk sd se sf sa',
  'legcurl_md':
    '3 cy cz d0 d1 d2 11g 11h 11i 11j 1qv/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3g 3h 3f md 5t ny nz o0 o1 pl pk sd se sf sa',
  'legcurl_halt':
    '4 cy cz d0 d1 d2 11g 11h 11i 11j 1qw/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 ny nz o0 o1 p7 p8 p9 pa pb qh qi',
  'legcurl_elas':
    '3 cy cz d0 d1 d2 11g 11h 11i 11j 1qx/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3n 3o 3p 3q ny nz o0 o1 ps pt pu pv pw',
  'legcurl_as':
    '0.5 cy cz d0 d1 d2 11g 11h 11i 11j 11n 11o 1qy/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3f md 5t ny nz o0 o1 ph pi pj pk sd se sf sa',
  'legcurl_debout':
    '2.5 cy cz d0 d1 d2 11g 11h 11i 11j 1qz/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3f 5t 5u 5v ny nz o0 o1 ph pi pj pk s6 s7 s8 s9 sa sb sc',
  'legcurl_genou':
    '4 cy cz d0 d1 d2 11g 11h 11i 11j 1r0/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3g 3h 3f 5t 5u 5v ny nz o0 o1 pl pk s6 s7 s8 s9 sa sb sc',
  'legcurl_poulie':
    '4 cy cz d0 d1 d2 11g 11h 11i 11j 1r1/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3i 3j 3k 3l 3m 5t 5u 5v ny nz o0 o1 pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'legcurl_swiss':
    '2.5 cy cz d0 d1 d2 11g 11h 11i 11j 1r2/1n 1o 1p 1q 1r 1s 23 24 25 26 27 45 46 47 48 ny nz o0 o1 q9 qa qb qc',
  'legcurl_glisse':
    '3 cy cz d0 d1 d2 11g 11h 11i 11j 1r3/1n 1o 1p 1q 1r 1s 23 24 25 26 27 ny nz o0 o1',
  'legcurl_trx':
    '3 cy cz d0 d1 d2 11g 11h 11i 11j 1r4/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3v 3w 3x 3y 5s ny nz o0 o1 q0 q1 q2 s4 s5',
  'nordic':
    '1.5 d5 d6 11p 11q 11r 11s 1r5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 5q 5r 5s ny nz o0 o1 s2 s3 s4 s5',
  'nordic_ass':
    '3 d5 d6 11p 11q 11r 11s 1r6/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3n 3o 3p 3q 5s ny nz o0 o1 ps pt pu pv pw s4 s5',
  'ghr':
    '3 d5 d6 d7 d8 11p 11q 11r 11s 1r7/1n 1o 1p 1q 1r 1s 23 24 25 26 27 5m 5n 5o 5p ny nz o0 o1 s0 s1',
  'nordic_inv':
    '2.5 1r8/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5q 5r 5s nu nv nw nx oq or os ot ou ov s2 s3 s4 s5',
  'abd_mach':
    '0.5 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1r9/1t 1u 1v 1w 1x 1y 1r 2a 2c 3d 3e 3f o6 o7 o8 o9 oa ph pi pj pk',
  'abd_poulie':
    '3 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1ra/1t 1u 1v 1w 1x 1y 1r 2a 2c 3i 3j 3k 3l 3m 5t 5u 5v o6 o7 o8 o9 oa pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'abd_couche':
    '2 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1rb/1t 1u 1v 1w 1x 1y 1r 2a 2c 2n 2o 2p 2q 2r 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'abd_coquillage':
    '2 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1rc/1t 1u 1v 1w 1x 1y 1r 2a 2c 2n 2o 2p 2q 2r 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'abd_coquillage_elas':
    '3 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1rd/1t 1u 1v 1w 1x 1y 1r 2a 2c 3n 3o 3p 3q 5t 5u 5v o6 o7 o8 o9 oa ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'abd_debout_mach':
    '4 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1re/1t 1u 1v 1w 1x 1y 1r 2a 2c 3d 3e 3f 5t 5u 5v o6 o7 o8 o9 oa ph pi pj pk s6 s7 s8 s9 sa sb sc',
  'abd_hydrant':
    '3 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 1rf/1t 1u 1v 1w 1x 1y 1r 2a 2c 2n 2o 2p 2q 2r 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'abd_marche':
    '2 e3 2b e4 e5 e9 ea 12t 12u 12v 12w 12x 12y 12z 134 135 136 137 1rg/1t 1u 1v 1w 1x 1y 1r 2a 2c 3n 3o 3p 3q o6 o7 o8 o9 oa ps pt pu pv pw',
  'abd_monster':
    '4 e3 2b e4 e5 e9 ea 12t 12u 12v 12w 12x 12y 12z 134 135 136 137 1rh/1t 1u 1v 1w 1x 1y 1r 2a 2c 3n 3o 3p 3q o6 o7 o8 o9 oa ps pt pu pv pw',
  'add_mach':
    '0.5 e6 e7 e8 130 131 132 133 oe 1ri/1n 1o 1p 1q 1r 1s 28 29 3d 3e 3f ob oc od of ph pi pj pk',
  'add_poulie':
    '3 e6 e7 e8 130 131 132 133 oe 1rj/1n 1o 1p 1q 1r 1s 28 29 3i 3j 3k 3l 3m 5t 5u 5v ob oc od of pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'add_couche':
    '4 e6 e7 e8 130 131 132 133 oe 1rk/1n 1o 1p 1q 1r 1s 28 29 2n 2o 2p 2q 2r 5s 5t 5u 5v ob oc od of oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'add_copenhague':
    '3 e6 e7 e8 130 131 132 133 oe 1rl/1n 1o 1p 1q 1r 1s 28 29 2n 2o 2p 2q 2r 5s 5t 5u 5v ob oc od of oq or os ot ou ov qh qi s4 s5 s6 s7 s8 s9 sa sb sc',
  'add_ballon':
    '4 e6 e7 e8 130 131 132 133 oe 1rm/1n 1o 1p 1q 1r 1s 28 29 49 4a 4b 4c 5m 5n 5o 5p ob oc od of qd i1 s0 s1',
  'kick_f_poulie':
    '0.5 dz eb ec 138 139 13a 13b 13c 13d 1rn/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3i 3j 3k 3l 3m 5t 5u 5v o2 o3 o4 o5 pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'kick_f_mach':
    '2 dz eb ec l9 la 138 139 13a 13b 13c 13d 1ro 1rp/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3f 5t 5u 5v o2 o3 o4 o5 ph pi pj pk s6 s7 s8 s9 sa sb sc',
  'kick_f_md':
    '3 dz eb ec 138 139 13a 13b 13c 13d 1rq/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f 5t 5u 5v o2 o3 o4 o5 pl pk s6 s7 s8 s9 sa sb sc',
  'kick_f_sol':
    '2 dz eb ec 138 139 13a 13b 13c 13d 1rr/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s 5t 5u 5v o2 o3 o4 o5 oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'kick_f_elas':
    '3 dz eb ec 138 139 13a 13b 13c 13d 1rs/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3n 3o 3p 3q 5t 5u 5v o2 o3 o4 o5 ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'flex_poulie':
    '3.5 f6 f7 13e 13f 13g 1rt/2l 2m 3i 3j 3k 3l 3m 5t 5u 5v on oo op pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'flex_elas':
    '4 f6 f7 13e 13f 13g 1ru/2l 2m 3n 3o 3p 3q 5t 5u 5v on oo op ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'mollets':
    '2 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1rv/2d 1o 2e 2f 2s 2t 2u og ow ox oy',
  'mollets_de':
    '0.5 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1rw/2d 1o 2e 2f 3d 3e 3f md 5t og ph pi pj pk sd se sf sa',
  'mollets_smith':
    '2 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1rx/2d 1o 2e 2f 39 3a 3b 3c og pf cg pg',
  'mollets_halt':
    '2 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1ry/2d 1o 2e 2f 31 32 33 34 5t 5u 5v og p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'mollets_corps':
    '1 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1rz/2d 1o 2e 2f 2n 2o 2p 2q 2r 5s og oq or os ot ou ov s4 s5',
  'mollets_corps_uni':
    '2 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1s0/2d 1o 2e 2f 2n 2o 2p 2q 2r 5s 5t 5u 5v og oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'mollets_ane':
    '4 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1s1/2d 1o 2e 2f 3d 3e 3f og ph pi pj pk',
  'mollets_as':
    '0.5 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 13n 13o 13p 1s2/2d 1o 2e 2f 3d 3e 3g 3h 3f og pl pk',
  'mollets_as_halt':
    '3 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 13n 13o 13p 1s3/2d 1o 2e 2f 31 32 33 34 og p7 p8 p9 pa pb qh qi',
  'mollets_as_barre':
    '4 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 13n 13o 13p 1s4/2d 1o 2e 2f 2s 2t 2u og ow ox oy qh qi',
  'mollets_presse':
    '1.5 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1s5/2d 1o 2e 2f 3d 3e 3g 3h 3f md 5t og pl pk sd se sf sa',
  'mollets_horiz':
    '3 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 1s6/2d 1o 2e 2f 3d 3e 3f md 5t og ph pi pj pk sd se sf sa',
  'tibial_mur':
    '2.5 13q 13r 13s 13t 1s7/1o 2g 2h 2n 2o 2p 2q 2r 5s oh oi oj ok oq or os ot ou ov s4 s5',
  'tibial_barre': '4 13q 13r 13s 13t 1s8/1o 2g 2h oh oi oj ok',
  'tibial_mach':
    '4 13q 13r 13s 13t 1s9/1o 2g 2h 3d 3e 3f oh oi oj ok ph pi pj pk',
  'tibial_elas':
    '4 13q 13r 13s 13t 1sa/1o 2g 2h 3n 3o 3p 3q 5t 5u 5v oh oi oj ok ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'cou_flex': '3.5 1sb/2i 2j 2k 4s 4t 4u ol om qh qi qy qz r0',
  'cou_ext': '4 1sc/2i 2j 2k 4s 4t 4u ol om qh qi qy qz r0',
  'cou_harnais': '4 1sd/2i 2j 2k ol om',
  'cou_iso': '4 1se/2i 2j 2k 2n 2o 2p 2q 2r 5s ol om oq or os ot ou ov s4 s5',
  'pompe':
    '0.5 7b 7c 7d 7e u7 u8 u9 ua ub 1sf/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s me mf oq or os ot ou ov s0 s1 s2 s3 s4 s5',
  'pompe_genoux':
    '1 7b 7c 7d 7e 7k 7l u7 u8 u9 ua ub ug uh ui 1sg/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_incl':
    '1 7b 7c 7d 7e 7j u7 u8 u9 ua ub ug uh ui 1sh/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov qh qi s4 s5',
  'pompe_mur':
    '2 7b 7c 7d 7e 7k 7l u7 u8 u9 ua ub ug uh ui 1si/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_decl':
    '2 7b 7c 7d 7e 7i u7 u8 u9 ua ub 1sj/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov qh qi s4 s5/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pompe_large':
    '2 7b 7c 7d 7e u7 u8 u9 ua ub 1sk/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_diamant':
    '2 7b 7c 7d 7e 7f 7g 7h u7 u8 u9 ua ub uc ud ue uf 1sl/16 13 14 17 2n 2o 2p 2q 2r 5q 5r 5s nd ne nc oq or os ot ou ov s2 s3 s4 s5/0 1 2 3 4 5 6 7 me mf',
  'pompe_serree':
    '3 7b 7c 7d 7e 7f 7g 7h u7 u8 u9 ua ub uc ud ue uf 1sm/16 13 14 17 2n 2o 2p 2q 2r 5s nd ne nc oq or os ot ou ov s4 s5/0 1 2 3 4 5 6 7 me mf',
  'pompe_lestee':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sn/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5q 5r 5s me mf oq or os ot ou ov r7 r8 r9 s2 s3 s4 s5',
  'pompe_elas':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1so/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 3n 3o 3p 3q 5s me mf oq or os ot ou ov ps pt pu pv pw s4 s5',
  'pompe_poignees': '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sp/0 1 2 3 4 5 6 7 me mf',
  'pompe_archer':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sq/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5q 5r 5s 5t 5u 5v me mf oq or os ot ou ov s2 s3 s4 s5 s6 s7 s8 s9 sa sb sc',
  'pompe_uni':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sr/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5q 5r 5s 5t 5u 5v me mf oq or os ot ou ov s2 s3 s4 s5 s6 s7 s8 s9 sa sb sc',
  'pompe_typewriter':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1ss/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5q 5r me mf oq or os ot ou ov s2 s3',
  'pompe_pseudo':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1st/l m n o p q r s t 2n 2o 2p 2q 2r 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s2 s3/0 1 2 3 4 5 6 7 me mf',
  'pompe_spider':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1su/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_t':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1sv/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_relachee':
    '2 7b 7c 7d 7e u7 u8 u9 ua ub 1sw/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s me mf oq or os ot ou ov s0 s1 s4 s5',
  'pompe_neg':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sx/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_anneaux':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sy/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5m 5n 5o 5p 5q 5r me mf px py pz s0 s1 s2 s3',
  'pompe_trx':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1sz/0 1 2 3 4 5 6 7 3v 3w 3x 3y 5s me mf q0 q1 q2 s4 s5',
  'pompe_medball':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t0/0 1 2 3 4 5 6 7 49 4a 4b 4c 5m 5n 5o 5p 5s me mf qd i1 s0 s1 s4 s5',
  'pompe_ballon':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t1/0 1 2 3 4 5 6 7 45 46 47 48 me mf q9 qa qb qc',
  'pompe_scap':
    '3 7b 7c 7d 7e u7 u8 u9 ua ub 1t2/2n 2o 2p 2q 2r 5s oq or os ot ou ov s4 s5',
  'pompe_poing':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t3/0 1 2 3 4 5 6 7 2n 2o 2p 2q 2r 5s me mf oq or os ot ou ov s4 s5',
  'pompe_90':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t4/l m n o p q r s t 2n 2o 2p 2q 2r 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s2 s3/0 1 2 3 4 5 6 7 me mf',
  'pompe_superman':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t5/2n 2o 2p 2q 2r 5e 5f 5g 5h 5q 5r oq or os ot ou ov ro rp rq rr rs s2 s3/0 1 2 3 4 5 6 7 me mf',
  'pompe_claquee':
    '2.5 7b 7c 7d 7e u7 u8 u9 ua ub uj uk ul 1t6/2n 2o 2p 2q 2r 5e 5f 5g 5h 5q 5r 5s oq or os ot ou ov ro rp rq rr rs s2 s3 s4 s5/0 1 2 3 4 5 6 7 16 13 14 17 me mf nd ne nc',
  'pompe_drop':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t7/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5s oq or os ot ou ov qg ro rp rq rr rs s4 s5/0 1 2 3 4 5 6 7 16 13 14 17 me mf nd ne nc',
  'pompe_hindoue':
    '2.5 7b 7c 7d 7e u7 u8 u9 ua ub 1t8/l m n o p q r s t 2n 2o 2p 2q 2r 5s mr ms mt mu mv mw mx my oq or os ot ou ov s4 s5/0 1 2 3 4 5 6 7 me mf',
  'pompe_dive':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 1t9/l m n o p q r s t 2n 2o 2p 2q 2r 5s mr ms mt mu mv mw mx my oq or os ot ou ov s4 s5/0 1 2 3 4 5 6 7 me mf',
  'pike':
    '1.5 8w 8x vy vz w0 1ta/l m n o p q r s t 2n 2o 2p 2q 2r 5q 5r 5s mr ms mt mu mv mw mx my oq or os ot ou ov s2 s3 s4 s5',
  'pike_sur':
    '3 8w 8x vy vz w0 1tb/l m n o p q r s t 2n 2o 2p 2q 2r 4f 4g 4h 4i 5m 5n 5o 5p 5q 5r 5s mr ms mt mu mv mw mx my oq or os ot ou ov qg s0 s1 s2 s3 s4 s5',
  'hspu_mur':
    '1.5 8y 8z 90 91 8x w1 w2 w0 1tc/l m n o p q r s t 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s0 s1 s2 s3',
  'hspu_kip':
    '2 8y 8z 90 91 8x w1 w2 w0 1td/l m n o p q r s t 2n 2o 2p 2q 2r 5m 5n 5o 5p mr ms mt mu mv mw mx my oq or os ot ou ov s0 s1',
  'hspu_ventre':
    '3 8y 8z 90 91 8x w1 w2 w0 1te/l m n o p q r s t 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s0 s1 s2 s3',
  'hspu_def':
    '3 8y 8z 90 91 8x w1 w2 w0 1tf/l m n o p q r s t 5m 5n 5o 5p 5q 5r mr ms mt mu mv mw mx my s0 s1 s2 s3',
  'hspu_libre':
    '4 8y 8z 90 91 8x w1 w2 w0 1tg/l m n o p q r s t 2n 2o 2p 2q 2r 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s2 s3',
  'hspu_neg':
    '4 8y 8z 90 91 8x w1 w2 w0 1th/l m n o p q r s t 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r mr ms mt mu mv mw mx my oq or os ot ou ov s0 s1 s2 s3',
  'tri_corps':
    '2.5 b6 br zx zy 1ti/16 13 14 17 3z 40 41 5q 5r nd ne nc q3 q4 q5 s2 s3',
  'tri_sphinx':
    '4 b6 br zx zy 1tj/16 13 14 17 2n 2o 2p 2q 2r 5s nd ne nc oq or os ot ou ov s4 s5',
  'tri_trx':
    '3 b6 br zx zy 1tk/16 13 14 17 3v 3w 3x 3y 5s nd ne nc q0 q1 q2 s4 s5',
  'tri_anneaux':
    '4 b6 br zx zy 1tl/16 13 14 17 3r 3s 3t 3u 5q 5r nd ne nc px py pz s2 s3',
  'tractions':
    '0.5 a2 a3 a4 3z a5 xa xb xc xd 41 1tm/8 9 a b c d 40 5m 5n 5o 5p 5q 5r 5s mg mh mi q3 q4 q5 s0 s1 s2 s3 s4 s5',
  'tract_ass':
    '1 a2 a3 a4 3z a5 a9 aa ab ac xa xb xc xd 41 xi xj xk xl xm 1tn/8 9 a b c d 3d 3e 3f mg mh mi ph pi pj pk',
  'neut_ass':
    '2 a2 a3 a4 3z a5 a9 aa ab ac xa xb xc xd 41 xi xj xk xl xm 1to/12 13 14 15 3d 3e 3f na nb nc ph pi pj pk/18 19 1a 1b 1c nf ng nh ni nj',
  'neutres':
    '2 a2 a3 a4 3z a5 l7 l8 xa xb xc xd 41 1tp 1tq/12 13 14 15 40 5q 5r na nb nc q3 q4 q5 s2 s3/18 19 1a 1b 1c nf ng nh ni nj',
  'tract_supi':
    '1 a2 a3 a4 3z a5 a6 a7 a8 xa xb xc xd 41 xe xf xg xh 1tr/8 9 a b c d 40 5q 5r 5s mg mh mi q3 q4 q5 s2 s3 s4 s5/12 13 14 15 na nb nc',
  'tract_large':
    '2 a2 a3 a4 3z a5 xa xb xc xd 41 1ts/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_serree':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1tt/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_mixte':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1tu/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_elas':
    '1 a2 a3 a4 3z a5 a9 aa ab ac xa xb xc xd 41 xi xj xk xl xm 1tv/8 9 a b c d 3n 3o 3p 3q 40 5m 5n 5o 5p 5q 5r 5s mg mh mi ps pt pu pv pw q3 q4 q5 s0 s1 s2 s3 s4 s5',
  'tract_neg':
    '2 a2 a3 a4 3z a5 xa xb xc xd 41 xn xo xp 1tw/8 9 a b c d 40 5q 5r 5s mg mh mi q3 q4 q5 s2 s3 s4 s5',
  'tract_poitrine':
    '2 a2 a3 a4 3z a5 xa xb xc xd 41 1tx/8 9 a b c d 40 5m 5n 5o 5p 5q 5r mg mh mi q3 q4 q5 s0 s1 s2 s3',
  'tract_haute':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1ty/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_nuque':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1tz/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_L':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1u0/8 9 a b c d 40 5m 5n 5o 5p 5q 5r mg mh mi q3 q4 q5 s0 s1 s2 s3',
  'tract_archer':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1u1/8 9 a b c d 40 5q 5r 5t 5u 5v mg mh mi q3 q4 q5 s2 s3 s6 s7 s8 s9 sa sb sc',
  'tract_typewriter':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u2/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_uni_ass':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u3/8 9 a b c d 3n 3o 3p 3q 40 5q 5r 5t 5u 5v mg mh mi ps pt pu pv pw q3 q4 q5 s2 s3 s6 s7 s8 s9 sa sb sc',
  'tract_uni':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u4/8 9 a b c d 40 5q 5r 5t 5u 5v mg mh mi q3 q4 q5 s2 s3 s6 s7 s8 s9 sa sb sc',
  'tract_serviette':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u5/8 9 a b c d 40 5m 5n 5o 5p 5q 5r mg mh mi q3 q4 q5 s0 s1 s2 s3',
  'tract_anneaux':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1u6/8 9 a b c d 3r 3s 3t 3u 5m 5n 5o 5p 5q 5r mg mh mi px py pz s0 s1 s2 s3',
  'tract_commando':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u7/8 9 a b c d 40 5m 5n 5o 5p 5q 5r mg mh mi q3 q4 q5 s0 s1 s2 s3',
  'tract_claquee':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u8/40 5e 5f 5g 5h 5q 5r q3 q4 q5 ro rp rq rr rs s2 s3/8 9 a b c d mg mh mi',
  'tract_sternum':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 1u9/8 9 a b c d 40 5q 5r mg mh mi q3 q4 q5 s2 s3',
  'tract_kip':
    '1.5 a2 a3 a4 3z a5 xa xb xc xd 41 1ua/8 9 a b c d 40 5m 5n 5o 5p mg mh mi q3 q4 q5 s0 s1',
  'tract_butterfly':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1ub/8 9 a b c d 40 5m 5n 5o 5p mg mh mi q3 q4 q5 s0 s1',
  'tract_kip_ctb':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1uc/8 9 a b c d 40 5m 5n 5o 5p mg mh mi q3 q4 q5 s0 s1',
  'balancement':
    '3 a2 a3 a4 3z a5 xa xb xc xd 41 1ud/8 9 a b c d 40 5m 5n 5o 5p mg mh mi q3 q4 q5 s0 s1',
  'tract_scap':
    '1.5 ai aj xv xw xx xy 1ue/8 e f g d h 3z 40 41 5m 5n 5o 5p 5q 5r 5s mj mg mk ml q3 q4 q5 s0 s1 s2 s3 s4 s5/9 a b c mh mi',
  'suspension':
    '1.5 ak al xz y0 y1 y2 y3 1a ni 1uf/18 19 1b 1c 3z 40 41 5m 5n 5o 5p 5q 5r 5s nf ng nh nj q3 q4 q5 s0 s1 s2 s3 s4 s5',
  'suspension_active':
    '3 ak al xz y0 y1 y2 y3 1a ni 1ug/18 19 1b 1c 3z 40 41 5q 5r 5s nf ng nh nj q3 q4 q5 s2 s3 s4 s5',
  'suspension_uni':
    '4 ak al xz y0 y1 y2 y3 1a ni 1uh/18 19 1b 1c 3z 40 41 5q 5r 5t 5u 5v nf ng nh nj q3 q4 q5 s2 s3 s6 s7 s8 s9 sa sb sc',
  'suspension_haut':
    '3 ak al xz y0 y1 y2 y3 1a ni 1ui/8 9 a b c d 3z 40 41 5q 5r 5s mg mh mi q3 q4 q5 s2 s3 s4 s5/12 13 14 15 na nb nc',
  'austr':
    '0.5 ad ae af ag ah xq xr xs xt xu 1uj/8 9 a b c d 3z 40 41 5q 5r 5s mg mh mi q3 q4 q5 s2 s3 s4 s5/e f g h mj mk ml',
  'austr_pieds':
    '3 ad ae af ag ah xq xr xs xt xu 1uk/8 9 a b c d 3z 40 41 5q 5r 5s mg mh mi q3 q4 q5 qh qi s2 s3 s4 s5/e f g h mj mk ml',
  'austr_supi':
    '3 ad ae af ag ah xq xr xs xt xu 1ul/8 9 a b c d 3z 40 41 5q 5r 5s mg mh mi q3 q4 q5 s2 s3 s4 s5/e f g h mj mk ml',
  'austr_uni':
    '4 ad ae af ag ah xq xr xs xt xu 1um/8 9 a b c d 3z 40 41 5q 5r 5t 5u 5v mg mh mi q3 q4 q5 s2 s3 s6 s7 s8 s9 sa sb sc/e f g h mj mk ml',
  'austr_archer':
    '4 ad ae af ag ah xq xr xs xt xu 1un/8 9 a b c d 3r 3s 3t 3u 5q 5r 5t 5u 5v mg mh mi px py pz s2 s3 s6 s7 s8 s9 sa sb sc/e f g h mj mk ml',
  'austr_anneaux':
    '1 ad ae af ag ah xq xr xs xt xu 1uo/8 9 a b c d 3r 3s 3t 3u 5m 5n 5o 5p 5q 5r mg mh mi px py pz s0 s1 s2 s3/e f g h mj mk ml',
  'austr_trx':
    '1 ad ae af ag ah xq xr xs xt xu 1up/8 9 a b c d 3v 3w 3x 3y 5s mg mh mi q0 q1 q2 s4 s5/e f g h mj mk ml',
  'austr_table':
    '4 ad ae af ag ah xq xr xs xt xu 1uq/8 9 a b c d 2n 2o 2p 2q 2r 5s mg mh mi oq or os ot ou ov s4 s5/e f g h mj mk ml',
  'mu_barre':
    '3 am y4 y5 y6 1ur/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_barre_kip':
    '1.5 am y4 y5 y6 1us/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_anneaux':
    '3 am y4 y5 y6 1ut/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_anneaux_kip':
    '2 am y4 y5 y6 1uu/3r 3s 3t 3u 5m 5n 5o 5p px py pz rx ry rz s0 s1/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_elas':
    '3 am y4 y5 y6 1uv/3n 3o 3p 3q 3z 40 41 3t 5m 5n 5o 5p 5q 5r ps pt pu pv pw q3 q4 q5 rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_neg':
    '4 am y4 y5 y6 1uw/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_transition':
    '4 am y4 y5 y6 1ux/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'mu_uni':
    '4 am y4 y5 y6 1uy/3z 40 41 3t 5q 5r 5t 5u 5v q3 q4 q5 rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/0 1 2 3 4 5 6 7 8 9 a b c d 16 13 14 17 me mf mg mh mi nd ne nc',
  'hefesto':
    '4 am y4 y5 y6 1uz/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d 12 13 14 15 mg mh mi na nb nc',
  'pullover_barre_fixe':
    '2.5 1v0/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/8 9 a b c d 1d 1e 1f 1g 1h 1i 1j mg mh mi nk nl nm nn no',
  'appui_roulade':
    '4 1v1/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/8 9 a b c d 1d 1e 1f 1g 1h 1i 1j mg mh mi nk nl nm nn no',
  'appui_bascule':
    '4 1v2/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/8 9 a b c d 1d 1e 1f 1g 1h 1i 1j mg mh mi nk nl nm nn no',
  'corde':
    '1.5 id ie yi yj yk 1v3/8 9 a b c d 5m 5n 5o 5p mg mh mi s0 s1/12 13 14 15 na nb nc',
  'corde_sans':
    '3 id ie yi yj yk 1v4/8 9 a b c d 5m 5n 5o 5p 5q 5r mg mh mi s0 s1 s2 s3/12 13 14 15 na nb nc',
  'corde_L':
    '4 id ie yi yj yk 1v5/8 9 a b c d 5m 5n 5o 5p 5q 5r mg mh mi s0 s1 s2 s3/12 13 14 15 na nb nc',
  'corde_pull':
    '3 id ie yi yj yk 1v6/8 9 a b c d 5m 5n 5o 5p mg mh mi s0 s1/12 13 14 15 na nb nc',
  'appui':
    '3 1bv 1bw 1bx 1v7/42 43 44 3t 5q 5r 5s q6 q7 q8 rx ry rz s2 s3 s4 s5/0 1 2 3 4 5 6 7 16 13 14 17 me mf nd ne nc',
  'appui_anneaux':
    '1.5 1bv 1bw 1bx 1v8/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/0 1 2 3 4 5 6 7 16 13 14 17 me mf nd ne nc',
  'appui_rto':
    '4 1bv 1bw 1bx 1v9/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/0 1 2 3 4 5 6 7 16 13 14 17 me mf nd ne nc',
  'lsit_groupe':
    '3 io ip 1be 1bf 1bg 1bh 1va/42 43 44 3t 5m 5n 5o 5p 5q 5r q6 q7 q8 rx ry rz s0 s1 s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'lsit':
    '1.5 io ip 1be 1bf 1bg 1bh 1vb/42 43 44 3t 5m 5n 5o 5p 5q 5r q6 q7 q8 rx ry rz s0 s1 s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'lsit_sol':
    '3 io ip 1be 1bf 1bg 1bh 1vc/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'lsit_anneaux':
    '3 io ip 1be 1bf 1bg 1bh 1vd/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'lsit_suspendu':
    '3 io ip 1be 1bf 1bg 1bh 1ve/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'lsit_ecart':
    '4 io ip 1be 1bf 1bg 1bh 1vf/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'vsit':
    '4 io ip 1be 1bf 1bg 1bh 1vg/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j 2l 2m nk nl nm nn no on oo op',
  'manna':
    '4 io ip 1be 1bf 1bg 1bh 1vh/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q x y z 16 13 14 17 1d 1e 1f 1g 1h 1i 1j mr ms mt mu n3 n4 n5 n6 nd ne nc nk nl nm nn no',
  'corbeau':
    '2.5 1br 1bs 1bt 1bu 1vi/2n 2o 2p 2q 2r 3t 5q 5r 5s oq or os ot ou ov rx ry rz s2 s3 s4 s5/l m n o p q r s t 16 13 14 17 mr ms mt mu mv mw mx my nd ne nc',
  'coude_levier':
    '4 1br 1bs 1bt 1bu 1vj/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/8 i j k d 1d 1e 1f 1g 1h 1i 1j mm mn mo mp mq nk nl nm nn no',
  'coude_levier_uni':
    '4 1br 1bs 1bt 1bu 1vk/2n 2o 2p 2q 2r 3t 5q 5r 5t 5u 5v oq or os ot ou ov rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 i j k d 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mm mn mo mp mq nk nl nm nn no np nq nr ns nt',
  'atr_tete':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vl/2n 2o 2p 2q 2r 3t 5q 5r 5s oq or os ot ou ov rx ry rz s2 s3 s4 s5/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_dos':
    '1.5 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vm/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_ventre':
    '2 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vn/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr':
    '2 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vo/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_uni':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vp/2n 2o 2p 2q 2r 3t 5q 5r 5t 5u 5v oq or os ot ou ov rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_epaule_tape':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vq/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_pirouette':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vr/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_cambre':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vs/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'atr_flechi':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vt/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'marche_mains':
    '1.5 if ig 1az 1b0 1b1 1vu/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'wall_walk':
    '1.5 1b7 1b8 1b9 1vv/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'press_ecart':
    '3.5 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vw/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5q 5r oq or os ot ou ov rx ry rz s0 s1 s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'press_carpe':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vx/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'press_stalder':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vy/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'press_flechi':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1vz/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'press_epaules':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 1w0/42 43 44 3t 5m 5n 5o 5p 5q 5r q6 q7 q8 rx ry rz s0 s1 s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_penchee':
    '2.5 im in fr 1ba 1bb 1bc 1bd 1w1/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_groupe':
    '3 im in fr 1ba 1bb 1bc 1bd 1w2/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_groupe_av':
    '4 im in fr 1ba 1bb 1bc 1bd 1w3/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_ecart':
    '3 im in fr 1ba 1bb 1bc 1bd 1w4/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_demi':
    '4 im in fr 1ba 1bb 1bc 1bd 1w5/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_full':
    '3 im in fr 1ba 1bb 1bc 1bd 1w6/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_pompe':
    '4 im in fr 1ba 1bb 1bc 1bd 1w7/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/l m n o p q r s t 16 13 14 17 mr ms mt mu mv mw mx my nd ne nc',
  'pl_anneaux':
    '4 im in fr 1ba 1bb 1bc 1bd 1w8/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/l m n o p q r s t mr ms mt mu mv mw mx my',
  'pl_maltaise':
    '4 im in fr 1ba 1bb 1bc 1bd 1w9/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/0 1 2 3 4 5 6 7 l m n o p q r s t 12 13 14 15 me mf mr ms mt mu mv mw mx my na nb nc',
  'fl_groupe':
    '2.5 is 1bl 1bm 1wa/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_groupe_av':
    '4 is 1bl 1bm 1wb/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_uni':
    '4 is 1bl 1bm 1wc/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_ecart':
    '3 is 1bl 1bm 1wd/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_full':
    '3 is 1bl 1bm 1we/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_rowing':
    '4 is 1bl 1bm 1wf/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_montee':
    '4 is 1bl 1bm 1wg/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_neg':
    '4 is 1bl 1bm 1wh/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'fl_victorian':
    '4 is 1bl 1bm 1wi/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/8 9 a b c d 16 13 14 17 mg mh mi nd ne nc',
  'bl_german':
    '2.5 is 1bn 1bo 1wj/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/0 1 2 3 4 5 6 7 l m n o p q r s t me mf mr ms mt mu mv mw mx my',
  'bl_groupe':
    '3 is 1bn 1bo 1wk/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'bl_ecart':
    '4 is 1bn 1bo 1wl/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'bl_full':
    '3 is 1bn 1bo 1wm/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'bl_montee':
    '4 is 1bn 1bo 1wn/3z 40 41 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'bl_uni':
    '4 is 1bn 1bo 1wo/3z 40 41 3t 5q 5r 5t 5u 5v q3 q4 q5 rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'skin_cat':
    '2.5 1wp/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'skin_cat_an':
    '4 1wq/3r 3s 3t 3u 5m 5n 5o 5p 5q 5r px py pz rx ry rz s0 s1 s2 s3/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'drapeau_groupe':
    '4 iq ir 1bi 1bj 1bk 1wr/3t 5q 5r 5t 5u 5v rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 9 a b c d l m n o p q u v w 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mg mh mi mr ms mt mu mz n0 n1 n2 np nq nr ns nt',
  'drapeau_ecart':
    '4 iq ir 1bi 1bj 1bk 1ws/3t 5q 5r 5t 5u 5v rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 9 a b c d l m n o p q u v w 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mg mh mi mr ms mt mu mz n0 n1 n2 np nq nr ns nt',
  'drapeau':
    '2.5 iq ir 1bi 1bj 1bk 1wt/3t 5q 5r 5t 5u 5v rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 9 a b c d l m n o p q u v w 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mg mh mi mr ms mt mu mz n0 n1 n2 np nq nr ns nt',
  'drapeau_dyn':
    '4 iq ir 1bi 1bj 1bk 1wu/3t 5q 5r 5t 5u 5v rx ry rz s2 s3 s6 s7 s8 s9 sa sb sc/8 9 a b c d l m n o p q u v w 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mg mh mi mr ms mt mu mz n0 n1 n2 np nq nr ns nt',
  'croix_ass':
    '3.5 1bp 1bq 1wv/3n 3o 3p 3q 3r 3s 3t 3u 5q 5r ps pt pu pv pw px py pz rx ry rz s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d me mf mg mh mi',
  'croix':
    '4 1bp 1bq 1ww/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/0 1 2 3 4 5 6 7 8 9 a b c d me mf mg mh mi',
  'air_squat':
    '0.5 f1 f2 hn 14r 14s 14t 14u 1wx/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nu nv nw nx oq or os ot ou ov s0 s1 s2 s3 s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_chaise':
    '2 f1 f2 hn 14r 14s 14t 14u 1wy/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s nu nv nw nx oq or os ot ou ov s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_trx':
    '3 f1 f2 hn 14r 14s 14t 14u 1wz/1n 1o 1p 1q 1r 1s 1z 20 21 22 3v 3w 3x 3y 5s nu nv nw nx q0 q1 q2 s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_sumo_pdc':
    '3 f1 f2 hn 14r 14s 14t 14u 1x0/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s o2 o3 o4 o5 oq or os ot ou ov s4 s5/1z 20 21 22 28 29 nu nv nw nx ob oc od oe of',
  'squat_prisonnier':
    '4 f1 f2 hn 14r 14s 14t 14u 1x1/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s nu nv nw nx oq or os ot ou ov s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_tenu':
    '3 f1 f2 hn 14r 14s 14t 14u 1x2/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s nu nv nw nx oq or os ot ou ov s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_cosaque':
    '3 f1 f2 hn 14r 14s 14t 14u 1x3/1n 1o 1p 1q 1r 1s 28 29 2n 2o 2p 2q 2r 5s 5t 5u 5v ob oc od oe of oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'squat_archer':
    '4 f1 f2 hn 14r 14s 14t 14u 1x4/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5q 5r 5t 5u 5v nu nv nw nx oq or os ot ou ov s2 s3 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'chaise':
    '1.5 f3 f4 f5 14v 14w 14x 1x5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nu nv nw nx oq or os ot ou ov s0 s1 s4 s5',
  'pistol':
    '1.5 ey ez f0 14m 14n 14o 14p 14q 1x6/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s0 s1 s2 s3 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pistol_ass':
    '3 ey ez f0 14m 14n 14o 14p 14q 1x7/1n 1o 1p 1q 1r 1s 1z 20 21 22 3v 3w 3x 3y 5m 5n 5o 5p 5q 5r 5s 5t 5u 5v nu nv nw nx q0 q1 q2 s0 s1 s2 s3 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pistol_box':
    '3 ey ez f0 14m 14n 14o 14p 14q 1x8/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qh qi s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'crevette':
    '4 ey ez f0 14m 14n 14o 14p 14q 1x9/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5q 5r 5t 5u 5v nu nv nw nx oq or os ot ou ov s2 s3 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'dragon_squat':
    '4 ey ez f0 14m 14n 14o 14p 14q 1xa/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5q 5r 5t 5u 5v nu nv nw nx oq or os ot ou ov s2 s3 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pistol_kb':
    '4 ey ez f0 14m 14n 14o 14p 14q 1xb/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pistol_smith':
    '4 ey ez f0 14m 14n 14o 14p 14q 1xc/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c 5t 5u 5v nu nv nw nx pf cg pg s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fentes':
    '0.5 ei ej ek 13u 13v 13w 13x 1xd/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_corps':
    '1 ei ej ek 13u 13v 13w 13x 1xe/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_barre':
    '2 ei ej ek 13u 13v 13w 13x 1xf/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5t 5u 5v nu nv nw nx ow ox oy s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_arr':
    '1 ei ej ek 13u 13v 13w 13x 13y 13z 140 1xg/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_arr_corps':
    '2 ei ej ek 13u 13v 13w 13x 1xh/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_arr_barre':
    '3 ei ej ek 13u 13v 13w 13x 1xi/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5t 5u 5v nu nv nw nx ow ox oy s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_arr_deficit':
    '4 ei ej ek 13u 13v 13w 13x 1xj/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_smith':
    '3 ei ej ek 13u 13v 13w 13x 1xk/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c 5t 5u 5v nu nv nw nx pf cg pg s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_statique':
    '2 ei ej ek eo 13u 13v 13w 13x 1xl/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_statique_corps':
    '2 ei ej ek eo ll lm 13u 13v 13w 13x 1xm 1xn/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_kb':
    '3 ei ej ek 13u 13v 13w 13x 1xo/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_rack':
    '3 ei ej ek 13u 13v 13w 13x 1xp/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p 5t 5u 5v nu nv nw nx ow ox oy s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_tete':
    '3 ei ej ek 13u 13v 13w 13x 1xq/1n 1o 1p 1q 1r 1s 1z 20 21 22 4s 4t 4u 5m 5n 5o 5p 5t 5u 5v nu nv nw nx qy qz r0 s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_trx':
    '3 ei ej ek 13u 13v 13w 13x 1xr/1n 1o 1p 1q 1r 1s 1z 20 21 22 3v 3w 3x 3y 5s 5t 5u 5v nu nv nw nx q0 q1 q2 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_rot':
    '4 ei ej ek 13u 13v 13w 13x 1xs/1n 1o 1p 1q 1r 1s 1z 20 21 22 49 4a 4b 4c 5m 5n 5o 5p 5t 5u 5v nu nv nw nx qd i1 s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_zercher':
    '4 ei ej ek 13u 13v 13w 13x 1xt/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5t 5u 5v nu nv nw nx ow ox oy s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_poulie':
    '4 ei ej ek 13u 13v 13w 13x 1xu/1n 1o 1p 1q 1r 1s 1z 20 21 22 3i 3j 3k 3l 3m 5t 5u 5v nu nv nw nx pm pn po pp pq pr s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'marchees_corps':
    '2 ei ej ek er es 13u 13v 13w 13x 141 142 143 1xv/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'marchees_halt':
    '0.5 ei ej ek er es 13u 13v 13w 13x 141 142 143 1xw/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'marchees_barre':
    '3 ei ej ek er es 13u 13v 13w 13x 141 142 143 1xx/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p 5t 5u 5v nu nv nw nx ow ox oy s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'marchees_sac':
    '2 ei ej ek er es 13u 13v 13w 13x 141 142 143 1xy/1n 1o 1p 1q 1r 1s 1z 20 21 22 4d 4e 5m 5n 5o 5p 5t 5u 5v nu nv nw nx qe qf s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'marchees_tete':
    '3 ei ej ek er es 13u 13v 13w 13x 141 142 143 1xz/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_lat':
    '1.5 ei ej ek et 13u 13v 13w 13x 144 145 146 147 1y0/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y 28 29 o2 o3 o4 o5 ob oc od oe of',
  'fente_lat_halt':
    '3 ei ej ek et 13u 13v 13w 13x 144 145 146 147 1y1/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y 28 29 o2 o3 o4 o5 ob oc od oe of',
  'fente_glisse':
    '4 ei ej ek et 13u 13v 13w 13x 144 145 146 147 1y2/1n 1o 1p 1q 1r 1s 1z 20 21 22 5t 5u 5v nu nv nw nx s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y 28 29 o2 o3 o4 o5 ob oc od oe of',
  'curtsy':
    '2.5 ei ej ek 13u 13v 13w 13x 148 149 14a 1y3/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s 5t 5u 5v o2 o3 o4 o5 oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1z 20 21 22 nu nv nw nx',
  'curtsy_halt':
    '4 ei ej ek 13u 13v 13w 13x 148 149 14a 1y4/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 31 32 33 34 5t 5u 5v o2 o3 o4 o5 p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc/1z 20 21 22 nu nv nw nx',
  'bulgares':
    '0.5 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1y5/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb qh qi s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'bulgares_corps':
    '2 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1y6/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qh qi s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'bulgares_barre':
    '3 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1y7/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5t 5u 5v nu nv nw nx ow ox oy qh qi s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'bulgares_smith':
    '2 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1y8/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c 5t 5u 5v nu nv nw nx pf cg pg qh qi s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'bulgares_kb':
    '4 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1y9/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5t 5u 5v nu nv nw nx pc pd pe qh qi s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'bulgares_poulie':
    '4 el em en eo ep eq 14b 14c 14d 14e 14f 14g 1ya/1n 1o 1p 1q 1r 1s 1z 20 21 22 3i 3j 3k 3l 3m 5t 5u 5v nu nv nw nx pm pn po pp pq pr qh qi s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_corps':
    '1.5 eu ev ew ex 14h 14i 14j 14k 14l 1yb/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 4f 4g 4h 4i 5m 5n 5o 5p 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qg s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_halt':
    '2 eu ev ew ex 14h 14i 14j 14k 14l 1yc/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 4f 4g 4h 4i 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb qg s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_barre':
    '4 eu ev ew ex 14h 14i 14j 14k 14l 1yd/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 4f 4g 4h 4i 5t 5u 5v nu nv nw nx ow ox oy qg s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_lat':
    '4 eu ev ew ex 14h 14i 14j 14k 14l 1ye/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 4f 4g 4h 4i 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qg s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_down':
    '3 eu ev ew ex 14h 14i 14j 14k 14l 1yf/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 4f 4g 4h 4i 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qg s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_genou':
    '4 eu ev ew ex 14h 14i 14j 14k 14l 1yg/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 4f 4g 4h 4i 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qg s4 s5 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'crunch':
    '0.5 f8 f9 fa 14y 14z 150 151 152 1yh/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'crunch_leste':
    '3 f8 f9 fa 14y 14z 150 151 152 1yi/1d 1e 1f 1g 1h 1i 1j 4s 4t 4u nk nl nm nn no qy qz r0',
  'crunch_decl':
    '3 f8 f9 fa 14y 14z 150 151 152 1yj/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no ql qm',
  'crunch_mach':
    '1 f8 f9 fa 14y 14z 150 151 152 1yk/1d 1e 1f 1g 1h 1i 1j 3d 3e 3f nk nl nm nn no ph pi pj pk',
  'crunch_poulie':
    '1 f8 f9 fa 14y 14z 150 151 152 153 154 155 156 1yl/1d 1e 1f 1g 1h 1i 1j 3i 3j 3k 3l 3m nk nl nm nn no pm pn po pp pq pr',
  'crunch_poulie_debout':
    '4 f8 f9 fa 14y 14z 150 151 152 1ym/1d 1e 1f 1g 1h 1i 1j 3i 3j 3k 3l 3m nk nl nm nn no pm pn po pp pq pr',
  'crunch_ballon':
    '3 f8 f9 fa 14y 14z 150 151 152 1yn/1d 1e 1f 1g 1h 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc',
  'crunch_bras':
    '4 f8 f9 fa 14y 14z 150 151 152 1yo/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'crunch_talons':
    '3 f8 f9 fa 14y 14z 150 151 152 1yp/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s np nq nr ns nt oq or os ot ou ov s4 s5',
  'crunch_oblique':
    '2 f8 f9 fa 14y 14z 150 151 152 1yq/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s np nq nr ns nt oq or os ot ou ov s4 s5',
  'crunch_jambes':
    '3 f8 f9 fa 14y 14z 150 151 152 1yr/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'crunch_pointes':
    '4 f8 f9 fa 14y 14z 150 151 152 1ys/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'crunch_oblique_mach':
    '4 f8 f9 fa 14y 14z 150 151 152 1yt/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3d 3e 3f np nq nr ns nt ph pi pj pk',
  'crunch_inv':
    '1.5 f8 f9 fa fh fi 14y 14z 150 151 152 157 158 159 15a 1yu/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'crunch_inv_decl':
    '4 f8 f9 fa fh fi 14y 14z 150 151 152 157 158 159 15a 1yv/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no ql qm',
  'crunch_inv_poulie':
    '4 f8 f9 fa fh fi 14y 14z 150 151 152 157 158 159 15a 1yw/1d 1e 1f 1g 1h 1i 1j 3i 3j 3k 3l 3m nk nl nm nn no pm pn po pp pq pr',
  'bicyclette':
    '0.5 f8 f9 fa 14y 14z 150 151 152 15b 15c 15d 15e 1yx/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s np nq nr ns nt oq or os ot ou ov s4 s5/nk nl nm nn no',
  'crunch_croise':
    '4 f8 f9 fa 14y 14z 150 151 152 15b 15c 15d 15e 1yy/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/nk nl nm nn no',
  'situp':
    '0.5 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1yz/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nk nl nm nn no oq or os ot ou ov s0 s1 s4 s5/2l 2m on oo op',
  'situp_abmat':
    '2 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z0/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p nk nl nm nn no oq or os ot ou ov s0 s1/2l 2m on oo op',
  'situp_decl':
    '2 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z1/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no ql qm/2l 2m on oo op',
  'situp_papillon':
    '3 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z2/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nk nl nm nn no oq or os ot ou ov s0 s1 s4 s5/2l 2m on oo op',
  'situp_leste':
    '4 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z3/1d 1e 1f 1g 1h 1i 1j 4s 4t 4u 5m 5n 5o 5p nk nl nm nn no qy qz r0 s0 s1/2l 2m on oo op',
  'situp_ghd':
    '2 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z4/1d 1e 1f 1g 1h 1i 1j 5m 5n 5o 5p nk nl nm nn no s0 s1/2l 2m on oo op',
  'situp_medball':
    '4 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z5/1d 1e 1f 1g 1h 1i 1j 49 4a 4b 4c 5m 5n 5o 5p nk nl nm nn no qd i1 s0 s1/2l 2m on oo op',
  'situp_presse':
    '4 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z6/1d 1e 1f 1g 1h 1i 1j 2s 2t 2u nk nl nm nn no ow ox oy/2l 2m on oo op',
  'situp_janda':
    '4 f8 f9 fa fb fc fd 14y 14z 150 151 152 15f 15g 15h 15i 1z7/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/2l 2m on oo op',
  'vup':
    '1.5 fp fq 15u 15v 15w 15x 1z8/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no oq or os ot ou ov s0 s1 s2 s3 s4 s5/2l 2m on oo op',
  'vup_disque':
    '3 fp fq 15u 15v 15w 15x 1z9 1za 1zb/1d 1e 1f 1g 1h 1i 1j 4s 4t 4u 5m 5n 5o 5p nk nl nm nn no qy qz r0 s0 s1/2l 2m on oo op',
  'vup_kb':
    '3 fp fq 15u 15v 15w 15x 1z9 1zc 1zd/1d 1e 1f 1g 1h 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1/2l 2m on oo op',
  'vup_halt':
    '3 fp fq 15u 15v 15w 15x 1z9 1ze/1d 1e 1f 1g 1h 1i 1j 31 32 33 34 5m 5n 5o 5p nk nl nm nn no p7 p8 p9 pa pb s0 s1/2l 2m on oo op',
  'vup_groupe':
    '2 fp fq 15u 15v 15w 15x 1zf/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no oq or os ot ou ov s0 s1 s2 s3 s4 s5/2l 2m on oo op',
  'vup_groupe_disque':
    '3 fp fq 15u 15v 15w 15x 1z9 1za 1zg/1d 1e 1f 1g 1h 1i 1j 4s 4t 4u 5m 5n 5o 5p nk nl nm nn no qy qz r0 s0 s1/2l 2m on oo op',
  'vup_groupe_kb':
    '3 fp fq 15u 15v 15w 15x 1z9 1zc 1zh/1d 1e 1f 1g 1h 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1/2l 2m on oo op',
  'vup_groupe_halt':
    '3 fp fq 15u 15v 15w 15x 1z9 1zi/1d 1e 1f 1g 1h 1i 1j 31 32 33 34 5m 5n 5o 5p nk nl nm nn no p7 p8 p9 pa pb s0 s1/2l 2m on oo op',
  'vup_uni':
    '3 fp fq 15u 15v 15w 15x 1zj/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s 5t 5u 5v nk nl nm nn no oq or os ot ou ov s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/2l 2m on oo op',
  'vup_banc':
    '3 fp fq 15u 15v 15w 15x 1zk/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov qh qi s4 s5/2l 2m on oo op',
  'vup_ballon':
    '4 fp fq 15u 15v 15w 15x 1zl/1d 1e 1f 1g 1h 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc/2l 2m on oo op',
  'vup_lat':
    '4 fp fq 15u 15v 15w 15x 1zm/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'jambes_sol':
    '0.5 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 15q 15r 15s 15t 1zn/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/2l 2m on oo op',
  'jambes_banc':
    '3 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 15q 15r 15s 15t 1zo/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov qh qi s4 s5/2l 2m on oo op',
  'ciseaux':
    '2 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 15q 15r 15s 15t 1zp/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/2l 2m on oo op',
  'ciseaux_h':
    '3 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 15q 15r 15s 15t 1zq/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/2l 2m on oo op',
  'jambes_decollees':
    '4 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 15q 15r 15s 15t 1zr/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/2l 2m on oo op',
  'genoux_susp':
    '0.5 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 1zs/1d 1e 1f 1g 1h 1i 1j 3z 40 41 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no q3 q4 q5 s0 s1 s2 s3 s4 s5/2l 2m on oo op',
  'jambes_susp':
    '1 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 1zt/1d 1e 1f 1g 1h 1i 1j 3z 40 41 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no q3 q4 q5 s0 s1 s2 s3 s4 s5/2l 2m on oo op',
  'genoux_chaise':
    '1 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 1zu/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no r3 r4/2l 2m on oo op',
  'jambes_chaise':
    '2 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 1zv/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no r3 r4/2l 2m on oo op',
  'genoux_obl':
    '3 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 1zw/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3z 40 41 5q 5r np nq nr ns nt q3 q4 q5 s2 s3/nk nl nm nn no',
  'genoux_coudes':
    '3 fe ff fg fh fi fn fo 15j 15k 15l 158 15m 15n 15o 15a 15p 1zx/1d 1e 1f 1g 1h 1i 1j 3z 40 41 5m 5n 5o 5p nk nl nm nn no q3 q4 q5 s0 s1/2l 2m on oo op',
  'ttb':
    '2 fe ff fg fh fi fj fk fl fm 15j 15k 15l 158 15m 15n 15o 15a 15p 1zy/1d 1e 1f 1g 1h 1i 1j 3z 40 41 5m 5n 5o 5p 5q 5r nk nl nm nn no q3 q4 q5 s0 s1 s2 s3/2l 2m on oo op',
  'ttb_kip':
    '2 fe ff fg fh fi fj fk fl fm 15j 15k 15l 158 15m 15n 15o 15a 15p 1zz/1d 1e 1f 1g 1h 1i 1j 3z 40 41 5m 5n 5o 5p nk nl nm nn no q3 q4 q5 s0 s1/2l 2m on oo op',
  'ttr':
    '4 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 200/1d 1e 1f 1g 1h 1i 1j 3r 3s 3t 3u 5m 5n 5o 5p nk nl nm nn no px py pz s0 s1/2l 2m on oo op',
  'essuie':
    '4 fe ff fg fh fi 15j 15k 15l 158 15m 15n 15o 15a 15p 201/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3z 40 41 5m 5n 5o 5p 5q 5r np nq nr ns nt q3 q4 q5 s0 s1 s2 s3/nk nl nm nn no',
  'essuie_sol':
    '3.5 202/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s np nq nr ns nt oq or os ot ou ov s4 s5',
  'dragon_flag':
    '2.5 17c 17d 203/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov qh qi rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'dragon_flag_g':
    '4 17c 17d 204/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov qh qi rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'dragon_flag_neg':
    '4 17c 17d 205/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov qh qi rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'planche':
    '0.5 5k 1h 5l fr fs ft fv fw fx fy fz ru rv rw 15y 15z 160 161 162 206/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no oq or os ot ou ov s0 s1 s2 s3 s4 s5',
  'planche_haute':
    '2 5k 1h 5l fr fs ft fu ru rv rw 15y 15z 160 161 162 207/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_genoux':
    '3 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 208/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_lestee':
    '3 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 209/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 4s 4t 4u 5s nk nl nm nn no oq or os ot ou ov qy qz r0 s4 s5',
  'planche_rkc':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20a/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_epaules':
    '2 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20b/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_montee':
    '3 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20c/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_saut':
    '3 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20d/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_leve':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20e/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_long':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20f/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'planche_scie':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20g/1d 1e 1f 1g 1i 1j nk nl nm nn no',
  'planche_ballon':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20h/1d 1e 1f 1g 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc',
  'planche_trx':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20i/1d 1e 1f 1g 1i 1j 3v 3w 3x 3y 5s nk nl nm nn no q0 q1 q2 s4 s5',
  'planche_tire':
    '4 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20j/1d 1e 1f 1g 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1',
  'planche_ours':
    '3 5k 1h 5l fr fs ft ru rv rw 15y 15z 160 161 162 20k/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'laterale':
    '0.5 5k 1h 5l g0 g1 g2 g3 ru rv rw 163 164 165 20l/1d 1e 1f 1g 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'laterale_genou':
    '3 5k 1h 5l g0 g1 g2 g3 ru rv rw 163 164 165 20m/1d 1e 1f 1g 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'laterale_dyn':
    '3 5k 1h 5l g0 g1 g2 g3 ru rv rw 163 164 165 20n/1d 1e 1f 1g 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'laterale_jambe':
    '4 5k 1h 5l g0 g1 g2 g3 ru rv rw 163 164 165 20o/1d 1e 1f 1g 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'laterale_rot':
    '4 5k 1h 5l g0 g1 g2 g3 ru rv rw 163 164 165 20p/1d 1e 1f 1g 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5s 5t 5u 5v np nq nr ns nt oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'planche_inv':
    '2.5 5k 1h 5l ru rv rw 166 167 168 20q/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2n 2o 2p 2q 2r 5s o2 o3 o4 o5 oq or os ot ou ov s4 s5/8 i j k d mm mn mo mp mq',
  'hollow':
    '1.5 5k 1h 5l g4 g5 g6 ru rv rw 169 16a 16b 16c 20r/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no oq or os ot ou ov s0 s1 s2 s3 s4 s5',
  'hollow_bas':
    '2 5k 1h 5l g4 g5 g6 ru rv rw 169 16a 16b 16c 20s/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s nk nl nm nn no oq or os ot ou ov s0 s1 s2 s3 s4 s5',
  'arch':
    '3 5k 1h 5l g4 g5 g6 ru rv rw 169 16a 16b 16c 20t/8 i j k d 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s mm mn mo mp mq oq or os ot ou ov s0 s1 s2 s3 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'dead_bug':
    '1.5 5k 1h 5l ru rv rw 16d 16e 20u/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'dead_bug_elas':
    '4 5k 1h 5l ru rv rw 16d 16e 20v/1d 1e 1f 1g 1i 1j 3n 3o 3p 3q nk nl nm nn no ps pt pu pv pw',
  'bird_dog':
    '1.5 5k 1h 5l ru rv rw 16f 16g 20w/8 i j k d 2n 2o 2p 2q 2r 5s mm mn mo mp mq oq or os ot ou ov s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'grimpeur':
    '0.5 5k 1h 5l g7 g8 g9 ru rv rw 16h 16i 16j 20x/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nk nl nm nn no oq or os ot ou ov s0 s1 s4 s5/2l 2m on oo op',
  'grimpeur_croise':
    '3 5k 1h 5l g7 g8 g9 ru rv rw 16h 16i 16j 20y/1d 1e 1f 1g 1i 1j 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nk nl nm nn no oq or os ot ou ov s0 s1 s4 s5/2l 2m on oo op',
  'grimpeur_glisse':
    '4 5k 1h 5l g7 g8 g9 ru rv rw 16h 16i 16j 20z/1d 1e 1f 1g 1i 1j nk nl nm nn no/2l 2m on oo op',
  'roue':
    '0.5 4m ga gb gc gd 16k 16l 16m 16n 210/1d 1e 1f 1g 1h 1i 1j 4n nk nl nm nn no qp qq',
  'roue_debout':
    '4 4m ga gb gc gd 16k 16l 16m 16n 211/1d 1e 1f 1g 1h 1i 1j 4n 5q 5r nk nl nm nn no qp qq s2 s3',
  'roue_barre':
    '4 4m ga gb gc gd 16k 16l 16m 16n 212/1d 1e 1f 1g 1h 1i 1j 2s 2t 2u nk nl nm nn no ow ox oy',
  'roue_ballon':
    '3 4m ga gb gc gd 16k 16l 16m 16n 213/1d 1e 1f 1g 1h 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc',
  'roue_trx':
    '4 4m ga gb gc gd 16k 16l 16m 16n 214/1d 1e 1f 1g 1h 1i 1j 3v 3w 3x 3y 5s nk nl nm nn no q0 q1 q2 s4 s5',
  'ramene_trx':
    '2.5 16o 16p 16q 16r 215/1d 1e 1f 1g 1h 1i 1j 3v 3w 3x 3y 5s nk nl nm nn no q0 q1 q2 s4 s5',
  'ramene_ballon':
    '3 16o 16p 16q 16r 216/1d 1e 1f 1g 1h 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc',
  'ramene_pike':
    '4 16o 16p 16q 16r 217/1d 1e 1f 1g 1h 1i 1j 3v 3w 3x 3y 5s nk nl nm nn no q0 q1 q2 s4 s5',
  'ramene_pike_b':
    '4 16o 16p 16q 16r 218/1d 1e 1f 1g 1h 1i 1j 45 46 47 48 nk nl nm nn no q9 qa qb qc',
  'ramene_glisse': '4 16o 16p 16q 16r 219/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'russe':
    '0.5 ge gf gg 16s 16t 16u 21a/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s np nq nr ns nt oq or os ot ou ov s0 s1 s4 s5',
  'russe_med':
    '3 ge gf gg 16s 16t 16u 21b/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 49 4a 4b 4c 5m 5n 5o 5p np nq nr ns nt qd i1 s0 s1',
  'russe_decl':
    '4 ge gf gg 16s 16t 16u 21c/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 4s 4t 4u np nq nr ns nt ql qm qy qz r0',
  'bucheron_haut':
    '1.5 gh gi gg 16v 16w 16x 16y 16z 170 21d/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'bucheron_bas':
    '3 gh gi gg 16v 16w 16x 16y 16z 170 21e/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'rot_poulie':
    '3 gh gi gg 16v 16w 16x 16y 16z 170 21f/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'rot_elas':
    '3 gh gi gg 16v 16w 16x 16y 16z 170 21g/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3n 3o 3p 3q 5t 5u 5v np nq nr ns nt ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'rot_landmine':
    '3 gh gi gg 16v 16w 16x 16y 16z 170 21h/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 4v 4w np nq nr ns nt r1',
  'rot_mach':
    '2 gh gi gg 16v 16w 16x 16y 16z 170 21i/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3d 3e 3f 5t 5u 5v np nq nr ns nt ph pi pj pk s6 s7 s8 s9 sa sb sc',
  'bucheron_halt':
    '4 gh gi gg 16v 16w 16x 16y 16z 170 21j/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 31 32 33 34 5t 5u 5v np nq nr ns nt p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'pallof':
    '1.5 5k 1h 5l gj gk ru rv rw 171 172 173 174 21k/1d 1e 1f 1g 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc/nk nl nm nn no',
  'pallof_elas':
    '2 5k 1h 5l gj gk ru rv rw 171 172 173 174 21l/1d 1e 1f 1g 1i 1j 1k 1l 1m 3n 3o 3p 3q 5t 5u 5v np nq nr ns nt ps pt pu pv pw s6 s7 s8 s9 sa sb sc/nk nl nm nn no',
  'pallof_genou':
    '4 5k 1h 5l gj gk ru rv rw 171 172 173 174 21m/1d 1e 1f 1g 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc/nk nl nm nn no',
  'flex_lat':
    '1.5 gl gm gn 175 176 177 178 21n/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 31 32 33 34 5t 5u 5v np nq nr ns nt p7 p8 p9 pa pb s6 s7 s8 s9 sa sb sc',
  'flex_lat_poulie':
    '3 gl gm gn 175 176 177 178 21o/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 5t 5u 5v np nq nr ns nt pm pn po pp pq pr s6 s7 s8 s9 sa sb sc',
  'flex_lat_banc':
    '3 gl gm gn 175 176 177 178 21p/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 5t 5u 5v np nq nr ns nt r5 r6 s6 s7 s8 s9 sa sb sc',
  'flex_lat_sax':
    '4 gl gm gn 175 176 177 178 21q/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 31 32 33 34 np nq nr ns nt p7 p8 p9 pa pb',
  'vacuum':
    '3.5 go gp gq 179 17a 17b 21r/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'shoot_through':
    '3.5 21s/3t 5m 5n 5o 5p 5q 5r rx ry rz s0 s1 s2 s3/16 13 14 17 1d 1e 1f 1g 1h 1i 1j nd ne nc nk nl nm nn no',
  'clean':
    '0.5 gr gs 17e 17f 17g 17h 1f6 21t/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'power_clean':
    '1 gr gs 17e 17f 17g 17h 21u/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'hang_clean':
    '2 gr gs 17e 17f 17g 17h 21v/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'hang_power_clean':
    '2 gr gs 17e 17f 17g 17h 21w/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'split_clean':
    '4 gr gs 17e 17f 17g 17h 21x/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_blocs':
    '4 gr gs 17e 17f 17g 17h 21y/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'muscle_clean':
    '4 gr gs 17e 17f 17g 17h 21z/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_halt':
    '2 gr gs 17e 17f 17g 17h 220/31 32 33 34 5a 5b 5c 5d 5m 5n 5o 5p p7 p8 p9 pa pb rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_halt_susp':
    '3 gr gs 17e 17f 17g 17h 221/31 32 33 34 5a 5b 5c 5d 5m 5n 5o 5p p7 p8 p9 pa pb rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_halt_debout':
    '3 gr gs 17e 17f 17g 17h 222/31 32 33 34 5a 5b 5c 5d 5m 5n 5o 5p p7 p8 p9 pa pb rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_kb':
    '2 gr gs 17e 17f 17g 17h 223/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'clean_kb2':
    '3 gr gs 17e 17f 17g 17h 224/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p nu nv nw nx pc pd pe s0 s1/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'clean_med':
    '3 gr gs 17e 17f 17g 17h 225/1n 1o 1p 1q 1r 1s 1z 20 21 22 49 4a 4b 4c 5m 5n 5o 5p nu nv nw nx qd i1 s0 s1/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'clean_sac':
    '3 gr gs 17e 17f 17g 17h 226/1n 1o 1p 1q 1r 1s 1z 20 21 22 4d 4e 5m 5n 5o 5p nu nv nw nx qe qf s0 s1/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'cluster':
    '3 gr gs 17e 17f 17g 17h 227/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'clean_pull':
    '3 h5 17i 17j 17k 17l 17m 228/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'snatch_pull':
    '3 h5 17i 17j 17k 17l 17m 229/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'clean_high_pull':
    '4 h5 17i 17j 17k 17l 17m 22a/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'sdhp':
    '1.5 h5 h6 17i 17j 17k 17l 17m 22b/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'sdhp_kb':
    '3 h5 h6 17i 17j 17k 17l 17m 22c/1n 1o 1p 1q 1r 1s 23 24 25 26 27 35 36 37 38 5m 5n 5o 5p ny nz o0 o1 pc pd pe s0 s1/8 e f g d h 1t 1u 1v 1w 1x 1y mj mg mk ml o2 o3 o4 o5',
  'high_pull_mach':
    '4 h5 17i 17j 17k 17l 17m 22d/1n 1o 1p 1q 1r 1s 23 24 25 26 27 3d 3e 3g 3h 3f ny nz o0 o1 pl pk/8 e f g d h 1t 1u 1v 1w 1x 1y mj mg mk ml o2 o3 o4 o5',
  'snatch':
    '0.5 gt gu gv 17n 17o 17p 22e/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'power_snatch':
    '1 gt gu gv 17n 17o 17p 22f/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'hang_snatch':
    '2 gt gu gv 17n 17o 17p 22g/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'hang_power_snatch':
    '2 gt gu gv 17n 17o 17p 22h/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'split_snatch':
    '4 gt gu gv 17n 17o 17p 22i/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'muscle_snatch':
    '3 gt gu gv 17n 17o 17p 22j/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'snatch_blocs':
    '4 gt gu gv 17n 17o 17p 22k/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'snatch_halt':
    '1 gt gu gv 17n 17o 17p 22l/31 32 33 34 5a 5b 5c 5d 5m 5n 5o 5p 5t 5u 5v p7 p8 p9 pa pb rk rl rm rn s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'snatch_halt_squat':
    '4 gt gu gv 17n 17o 17p 22m/31 32 33 34 5a 5b 5c 5d 5m 5n 5o 5p 5t 5u 5v p7 p8 p9 pa pb rk rl rm rn s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 mj mg mk ml nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'snatch_kb':
    '2 gt gu gv 17n 17o 17p 22n/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'snatch_balance':
    '2.5 17n 17o 17p 22o/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx',
  'snatch_drop':
    '4 17n 17o 17p 22p/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx',
  'push_press':
    '0.5 h0 h1 h2 h3 h4 17u 17v 17w 17x gz 22q/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nd ne nc nu nv nw nx',
  'push_press_halt':
    '2 h0 h1 h2 h3 h4 17u 17v 17w 17x gz 22r/l m n o p q r s t 31 32 33 34 5m 5n 5o 5p md 5t mr ms mt mu mv mw mx my p7 p8 p9 pa pb s0 s1 sd se sf sa/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'push_press_kb':
    '3 h0 h1 h2 h3 h4 17u 17v 17w 17x gz 22s/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'push_press_nuque':
    '4 h0 h1 h2 h3 h4 17u 17v 17w 17x gz 22t/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nd ne nc nu nv nw nx',
  'push_jerk':
    '2 h0 h1 17u 17v h2 17w 17x gz 22u/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nd ne nc nu nv nw nx',
  'push_jerk_halt':
    '3 h0 h1 17u 17v h2 17w 17x gz 22v/l m n o p q r s t 31 32 33 34 5m 5n 5o 5p mr ms mt mu mv mw mx my p7 p8 p9 pa pb s0 s1/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'split_jerk':
    '2 h0 h1 17u 17v h2 17w 17x gz 22w/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nd ne nc nu nv nw nx',
  'squat_jerk':
    '4 h0 h1 17u 17v h2 17w 17x gz 22x/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/l m n o p q r s t 16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 mr ms mt mu mv mw mx my nd ne nc nu nv nw nx',
  'jerk_kb':
    '3 h0 h1 17u 17v h2 17w 17x gz 22y/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'jerk_dip':
    '4 h0 h1 17u 17v h2 17w 17x gz 22z/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'landmine_push':
    '4 h0 h1 17u 17v h2 17w 17x gz 230/l m n o p q r s t 4v 4w 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my r1 s0 s1 s6 s7 s8 s9 sa sb sc/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'clean_jerk':
    '0.5 gw gx gy gz 17q 17r 17s 17t 231/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mj mg mk ml mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'clean_press':
    '3 gw gx gy gz 17q 17r 17s 17t 232/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p nu nv nw nx ow ox oy s0 s1/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'gto':
    '3 gw gx gy gz 17q 17r 17s 17t 233/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u 5m 5n 5o 5p nu nv nw nx ow ox oy s0 s1/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'clean_jerk_halt':
    '2 gw gx gy gz 17q 17r 17s 17t 234/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'clean_jerk_kb':
    '3 gw gx gy gz 17q 17r 17s 17t 235/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'long_cycle':
    '4 gw gx gy gz 17q 17r 17s 17t 236/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p nu nv nw nx pc pd pe s0 s1/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'gto_disque':
    '3 gw gx gy gz 17q 17r 17s 17t 237/1n 1o 1p 1q 1r 1s 1z 20 21 22 4s 4t 4u 5m 5n 5o 5p nu nv nw nx qy qz r0 s0 s1/8 e f g d h l m n o p q r s t 1t 1u 1v 1w 1x 1y mj mg mk ml mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'clean_press_log':
    '4 gw gx gy gz 17q 17r 17s 17t 238/5i 5j 5m 5n 5o 5p rt s0 s1/8 e f g d h l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mj mg mk ml mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'thruster':
    '0.5 h7 h8 h9 17y 17z 180 181 239/2s 2t 2u 5m 5n 5o 5p ow ox oy s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'thruster_halt':
    '2 h7 h8 h9 17y 17z 180 181 23a/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'thruster_kb':
    '3 h7 h8 h9 17y 17z 180 181 23b/35 36 37 38 5m 5n 5o 5p pc pd pe s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'thruster_sac':
    '4 h7 h8 h9 17y 17z 180 181 23c/4d 4e 5m 5n 5o 5p qe qf s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'thruster_landmine':
    '4 h7 h8 h9 17y 17z 180 181 23d/4v 4w 5m 5n 5o 5p r1 s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'squat_curl_press':
    '4 h7 h8 h9 17y 17z 180 181 23e/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'wall_ball':
    '0.5 ha hb hc 182 183 184 185 23f/49 4a 4b 4c 5m 5n 5o 5p qd i1 s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'man_maker':
    '3 186 187 188 23g/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/0 1 2 3 4 5 6 7 8 9 a b c d l m n o p q r s t 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf mg mh mi mr ms mt mu mv mw mx my nu nv nw nx',
  'devils_press':
    '1.5 186 187 188 23h/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mr ms mt mu mv mw mx my ny nz o0 o1 o2 o3 o4 o5',
  'renegade':
    '3 186 187 188 23i/31 32 33 34 5m 5n 5o 5p 5t 5u 5v p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/8 9 a b c d 1d 1e 1f 1g 1h 1i 1j mg mh mi nk nl nm nn no',
  'swing':
    '0.5 hd he hf 189 18a 18b 18c 18d 23j/35 36 37 38 5m 5n 5o 5p pc pd pe s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'swing_us':
    '2 hd he hf 189 18a 18b 18c 18d 23k/35 36 37 38 5m 5n 5o 5p pc pd pe s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'swing_uni':
    '3 hd he hf 189 18a 18b 18c 18d 23l/35 36 37 38 5m 5n 5o 5p 5t 5u 5v pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'swing_halt':
    '4 hd he hf 189 18a 18b 18c 18d 23m/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 ny nz o0 o1 o2 o3 o4 o5',
  'tgu':
    '1.5 hg hh hi 18e 18f 18g 18h 23n/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/1d 1e 1f 1g 1h 1i 1j 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y nk nl nm nn no o2 o3 o4 o5',
  'tgu_halt':
    '3 hg hh hi 18e 18f 18g 18h 23o/l m n o p q r s t 31 32 33 34 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/1d 1e 1f 1g 1h 1i 1j 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y nk nl nm nn no o2 o3 o4 o5',
  'tgu_demi':
    '4 hg hh hi 18e 18f 18g 18h 23p/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/1d 1e 1f 1g 1h 1i 1j 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y nk nl nm nn no o2 o3 o4 o5',
  'moulin':
    '2.5 18i 18j 23q/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 35 36 37 38 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc',
  'bent_press':
    '4 18i 18j 23r/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 35 36 37 38 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc',
  'halo':
    '2.5 18k 18l 23s/l m n o p q u v w 35 36 37 38 5m 5n 5o 5p mr ms mt mu mz n0 n1 n2 pc pd pe s0 s1/10 11 n7 n8 n9',
  'halo_disque':
    '4 18k 18l 23t/l m n o p q u v w 4s 4t 4u 5m 5n 5o 5p mr ms mt mu mz n0 n1 n2 qy qz r0 s0 s1/10 11 n7 n8 n9',
  'kb_huit':
    '3.5 18m 18n 18o 23u/1d 1e 1f 1g 1h 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1/18 19 1a 1b 1c nf ng nh ni nj',
  'kb_tour':
    '4 18m 18n 18o 23v/1d 1e 1f 1g 1h 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1/18 19 1a 1b 1c nf ng nh ni nj',
  'burpee':
    '0.5 hj 18p 18q 23w/2n 2o 2p 2q 2r 5m 5n 5o 5p 5s oq or os ot ou ov s0 s1 s4 s5/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_simple':
    '2 hj 18p 18q 23x/2n 2o 2p 2q 2r 5m 5n 5o 5p 5s oq or os ot ou ov s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'burpee_box':
    '2 hj 18p 18q 23y/2n 2o 2p 2q 2r 4f 4g 4h 4i 5m 5n 5o 5p oq or os ot ou ov qg s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_barre':
    '2 hj 18p 18q 23z/2n 2o 2p 2q 2r 2s 2t 2u 5m 5n 5o 5p oq or os ot ou ov ow ox oy s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_long':
    '2 hj 18p 18q 240/2n 2o 2p 2q 2r 5m 5n 5o 5p oq or os ot ou ov s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_traction':
    '3 hj 18p 18q 241/3z 40 41 5m 5n 5o 5p q3 q4 q5 s0 s1/0 1 2 3 4 5 6 7 8 9 a b c d 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf mg mh mi nu nv nw nx',
  'burpee_mu':
    '4 hj 18p 18q 242/3z 40 41 5m 5n 5o 5p q3 q4 q5 s0 s1/0 1 2 3 4 5 6 7 8 9 a b c d 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf mg mh mi nu nv nw nx',
  'burpee_halt':
    '3 hj 18p 18q 243/31 32 33 34 5m 5n 5o 5p p7 p8 p9 pa pb s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_cible':
    '4 hj 18p 18q 244/2n 2o 2p 2q 2r 5m 5n 5o 5p oq or os ot ou ov s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'burpee_inverse':
    '4 hj 18p 18q 245/2n 2o 2p 2q 2r 5m 5n 5o 5p oq or os ot ou ov s0 s1/l m n o p q r s t 1d 1e 1f 1g 1h 1i 1j mr ms mt mu mv mw mx my nk nl nm nn no',
  'sprawl':
    '4 hj 18p 18q 246/2n 2o 2p 2q 2r 5m 5n 5o 5p oq or os ot ou ov s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'box_jump':
    '0.5 hk hl hm 18r 18s 18t 18u 247/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5m 5n 5o 5p 5s oq or os ot ou ov qg ro rp rq rr rs s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'box_over':
    '2 hk hl hm 18r 18s 18t 18u 248/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5m 5n 5o 5p oq or os ot ou ov qg ro rp rq rr rs s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'box_uni':
    '4 hk hl hm 18r 18s 18t 18u 249/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5s 5t 5u 5v oq or os ot ou ov qg ro rp rq rr rs s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'box_assis':
    '4 hk hl hm 18r 18s 18t 18u 24a/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5s oq or os ot ou ov qg qh qi ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'box_lat':
    '4 hk hl hm 18r 18s 18t 18u 24b/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5s oq or os ot ou ov qg ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'drop_jump':
    '3 hk hl hm 18r 18s 18t 18u 24c/2n 2o 2p 2q 2r 4f 4g 4h 4i 5e 5f 5g 5h 5s oq or os ot ou ov qg ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'box_step_over':
    '2 hk hl hm 18r 18s 18t 18u 24d/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 4f 4g 4h 4i 5m 5n 5o 5p nu nv nw nx p7 p8 p9 pa pb qg s0 s1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'squat_saute':
    '0.5 ho hp 18v 18w 18x 18y 18z 190 24e/2n 2o 2p 2q 2r 5e 5f 5g 5h 5m 5n 5o 5p 5q 5r 5s oq or os ot ou ov ro rp rq rr rs s0 s1 s2 s3 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'squat_saute_leste':
    '4 ho hp 18v 18w 18x 18y 18z 190 24f/31 32 33 34 5e 5f 5g 5h 5m 5n 5o 5p p7 p8 p9 pa pb ro rp rq rr rs s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'saut_genoux':
    '3 ho 18v 18w 18x 18y 18z 190 24g/2n 2o 2p 2q 2r 5e 5f 5g 5h 5m 5n 5o 5p 5s oq or os ot ou ov ro rp rq rr rs s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'saut_etoile':
    '3 ho 18v 18w 18x 18y 18z 190 24h/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'pogo':
    '3 ho 18v 18w 18x 18y 18z 190 24i/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/2d 1o 2e 2f ef og',
  'saut_trap':
    '4 ho 18v 18w 18x 18y 18z 190 24j/2s 2t 2u 2x 2y 5e 5f 5g 5h p2 p3 ro rp rq rr rs/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'fente_sautee':
    '2 ho 18v 18w 18x 18y 18z 190 24k/2n 2o 2p 2q 2r 5e 5f 5g 5h 5m 5n 5o 5p 5s oq or os ot ou ov ro rp rq rr rs s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'broad_jump':
    '2.5 hq hr 191 192 193 194 195 24l/2n 2o 2p 2q 2r 5e 5f 5g 5h 5m 5n 5o 5p 5s oq or os ot ou ov ro rp rq rr rs s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'bonds':
    '4 191 192 193 194 195 24m/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'haies':
    '4 191 192 193 194 195 24n/5e 5f 5g 5h ro rp rq rr rs/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'patineur':
    '1.5 196 197 198 199 19a 24o/2n 2o 2p 2q 2r 5e 5f 5g 5h 5m 5n 5o 5p 5s oq or os ot ou ov ro rp rq rr rs s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2a 2b 2c o2 o3 o4 o5 o6 o7 o8 o9 oa',
  'saut_lat_ligne':
    '3 196 197 198 199 19a 24p/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/2d 1o 2e 2f ef og',
  'corde_simple':
    '0.5 hs ht hu hv hy 19b 19c 19d 24q/50 51 52 5m 5n 5o 5p 5s qx ra rb rc rd s0 s1 s4 s5/2d 1o 2e 2f ef og',
  'corde_double':
    '1 hs ht hu hv hw hx 19b 19c 19d 19e 19f 19g 24r/50 51 52 5m 5n 5o 5p qx ra rb rc rd s0 s1/2d 1o 2e 2f ef og',
  'corde_croise':
    '4 hs ht hu hv 19b 19c 19d 24s/50 51 52 5m 5n 5o 5p qx ra rb rc rd s0 s1/2d 1o 2e 2f ef og',
  'corde_alt':
    '3 hs ht hu hv 19b 19c 19d 24t/50 51 52 5m 5n 5o 5p 5s qx ra rb rc rd s0 s1 s4 s5/2d 1o 2e 2f ef og',
  'corde_triple':
    '4 hs ht hu hv 19b 19c 19d 24u/50 51 52 5m 5n 5o 5p qx ra rb rc rd s0 s1/2d 1o 2e 2f ef og',
  'jumping_jack':
    '0.5 ju jv jw 19h 19i 19j 24v/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/l m n o p q u v w 2d 1o 2e 2f mr ms mt mu mz n0 n1 n2 ef og',
  'montees_genoux':
    '2 ju jv jw jx jy jz 19h 19i 19j 19k 19l 24w/2n 2o 2p 2q 2r 50 51 52 5s oq or os ot ou ov ra rb rc rd s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2l 2m nu nv nw nx on oo op',
  'talons_fesses':
    '3 ju jv jw k0 19h 19i 19j 19m 19n 19o 24x/2n 2o 2p 2q 2r 50 51 52 5s oq or os ot ou ov ra rb rc rd s4 s5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 ny nz o0 o1',
  'seal_jack':
    '4 ju jv jw 19h 19i 19j 24y/2n 2o 2p 2q 2r 50 51 52 5s oq or os ot ou ov ra rb rc rd s4 s5/0 1 2 3 4 5 6 7 2d 1o 2e 2f me mf ef og',
  'slam':
    '1.5 hz i0 i1 19p 19q 19r 19s 24z/8 9 a b c d 49 4a 4b 4c 5m 5n 5o 5p mg mh mi qd s0 s1/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'slam_lat':
    '3 hz i0 i1 19p 19q 19r 19s 250/8 9 a b c d 49 4a 4b 4c 5m 5n 5o 5p 5t 5u 5v mg mh mi qd s0 s1 s6 s7 s8 s9 sa sb sc/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'slam_rot':
    '3 hz 19p 19q 19r 19s 251/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 49 4a 4b 4c 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt qd i1 s0 s1 s6 s7 s8 s9 sa sb sc',
  'lancer_poitrine':
    '3 hz 19p 19q 19r 19s 252/0 1 2 3 4 5 6 7 49 4a 4b 4c 5m 5n 5o 5p me mf qd i1 s0 s1/16 13 14 17 nd ne nc',
  'lancer_arriere':
    '4 hz 19p 19q 19r 19s 253/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 49 4a 4b 4c 5m 5n 5o 5p o2 o3 o4 o5 qd i1 s0 s1/23 24 25 26 27 ny nz o0 o1',
  'lancer_touche':
    '4 hz 19p 19q 19r 19s 254/8 9 a b c d 49 4a 4b 4c 5m 5n 5o 5p mg mh mi qd i1 s0 s1/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'ondes_alt':
    '1.5 qu 19t 19u qw 255/4q 4r 50 51 52 5m 5n 5o 5p qv ra rb rc rd s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ondes_double':
    '3 qu 19t 19u qw 256/4q 4r 50 51 52 5m 5n 5o 5p qv ra rb rc rd s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ondes_slam':
    '3 qu 19t 19u qw 257/4q 4r 50 51 52 5m 5n 5o 5p qv ra rb rc rd s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'ondes_ext':
    '4 qu 19t 19u qw 258/4q 4r 50 51 52 5m 5n 5o 5p qv ra rb rc rd s0 s1/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'fermier':
    '0.5 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 259/18 19 1a 1b 1c 31 32 33 34 5m 5n 5o 5p nf ng nh ni nj p7 p8 p9 pa pb s0 s1/8 e f g d h mj mg mk ml',
  'fermier_kb':
    '1 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25a/18 19 1a 1b 1c 35 36 37 38 5m 5n 5o 5p nf ng nh ni nj pc pd pe s0 s1/8 e f g d h mj mg mk ml',
  'fermier_poignees':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25b/5i 5j 5m 5n 5o 5p rt s0 s1/8 e f g d h 18 19 1a 1b 1c mj mg mk ml nf ng nh ni nj',
  'fermier_trap':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25c/18 19 1a 1b 1c 2s 2t 2u 2x 2y 5m 5n 5o 5p nf ng nh ni nj p2 p3 s0 s1/8 e f g d h mj mg mk ml',
  'valise':
    '2 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 1a1 1a2 25d/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 35 36 37 38 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/18 19 1a 1b 1c nf ng nh ni nj',
  'porte_avant':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25e/1d 1e 1f 1g 1h 1i 1j 35 36 37 38 5m 5n 5o 5p nk nl nm nn no pc pd pe s0 s1/l m n o p q r s t mr ms mt mu mv mw mx my',
  'porte_tete':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 1a3 1a4 1a5 25f/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h mj mg mk ml',
  'porte_ours':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25g/1d 1e 1f 1g 1h 1i 1j 4d 4e 5m 5n 5o 5p nk nl nm nn no qe qf s0 s1/8 9 a b c d mg mh mi',
  'porte_zercher':
    '4 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25h/1d 1e 1f 1g 1h 1i 1j 2s 2t 2u 5m 5n 5o 5p nk nl nm nn no ow ox oy s0 s1/12 13 14 15 na nb nc',
  'porte_epaule':
    '4 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25i/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 4d 4e 5m 5n 5o 5p np nq nr ns nt qe qf s0 s1/nk nl nm nn no',
  'yoke':
    '3 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25j/5i 5j 5m 5n 5o 5p rt s0 s1/8 e f g d h 1d 1e 1f 1g 1h 1i 1j 1n 1o 1p 1q 1r 1s 1z 20 21 22 mj mg mk ml nk nl nm nn no nu nv nw nx',
  'rickshaw':
    '4 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25k/5i 5j 5m 5n 5o 5p rt s0 s1/8 e f g d h 18 19 1a 1b 1c mj mg mk ml nf ng nh ni nj',
  'conan':
    '4 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25l/5i 5j 5m 5n 5o 5p rt s0 s1/8 9 a b c d 12 13 14 15 1d 1e 1f 1g 1h 1i 1j mg mh mi na nb nc nk nl nm nn no',
  'crucifix':
    '4 i2 i3 i4 i5 i6 19v 19w 19x 19y 19z 1a0 25m/31 32 33 34 5i 5j 5m 5n 5o 5p p7 p8 p9 pa pb rt s0 s1/l m n o p q u v w mr ms mt mu mz n0 n1 n2',
  'pierre':
    '3 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25n/5i 5j 5m 5n 5o 5p rt s0 s1/8 i j k d 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1 o2 o3 o4 o5',
  'sac_epaule':
    '1.5 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25o/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 4d 4e 5m 5n 5o 5p o2 o3 o4 o5 qe qf s0 s1/8 i j k d 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1',
  'sac_par_dessus':
    '4 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25p/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 4d 4e 5m 5n 5o 5p o2 o3 o4 o5 qe qf s0 s1/8 i j k d 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1',
  'dball':
    '3 i7 i8 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25q/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 49 4a 4b 4c 5m 5n 5o 5p o2 o3 o4 o5 qd i1 s0 s1/8 i j k d 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1',
  'fut':
    '4 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25r/5i 5j 5m 5n 5o 5p rt s0 s1/8 i j k d 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1 o2 o3 o4 o5',
  'marches_force':
    '4 1a6 1a7 1a8 1a9 1aa 1ab 1ac 25s/5i 5j 5m 5n 5o 5p rt s0 s1/8 i j k d 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1 o2 o3 o4 o5',
  'pneu':
    '2.5 1ad 1ae 1af 1ag 25t/5i 5j 5m 5n 5o 5p rt s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'masse':
    '2.5 1ah 1ai 1aj 1ak 25u/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt s0 s1 s6 s7 s8 s9 sa sb sc/8 9 a b c d mg mh mi',
  'sled_push':
    '0.5 i9 ia 4l 1al 1am 1an 1ao 1ap 25v/1n 1o 1p 1q 1r 1s 1z 20 21 22 4j 4k 5m 5n 5o 5p nu nv nw nx qn qo s0 s1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'sled_corde':
    '1.5 ib ic 1aq 1ar 1as 1ao 1at 25w/8 9 a b c d 4j 4k 4l 5m 5n 5o 5p mg mh mi qn qo s0 s1/12 13 14 15 na nb nc',
  'sled_arriere':
    '2 ib ic 1aq 1ar 1as 1ao 1at 25x/1n 1o 1p 1q 1r 1s 1z 20 21 22 4j 4k 4l 5m 5n 5o 5p nu nv nw nx qn qo s0 s1',
  'sled_avant':
    '3 ib ic 1aq 1ar 1as 1ao 1at 25y/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 4j 4k 4l 5m 5n 5o 5p o2 o3 o4 o5 qn qo s0 s1/23 24 25 26 27 ny nz o0 o1',
  'sled_lat':
    '4 ib ic 1aq 1ar 1as 1ao 1at 25z/1t 1u 1v 1w 1x 1y 1r 2a 2b 2c 4j 4k 4l 5m 5n 5o 5p 5t 5u 5v o6 o7 o8 o9 oa qn qo s0 s1 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1s 28 29 ob oc od oe of',
  'sled_row':
    '4 ib ic 1aq 1ar 1as 1ao 1at 260/8 9 a b c d 4j 4k 4l 5m 5n 5o 5p mg mh mi qn qo s0 s1/l m n o p q x y z mr ms mt mu n3 n4 n5 n6',
  'bras_sur_bras':
    '4 ib ic 1aq 1ar 1as 1ao 1at 261/5i 5j 5m 5n 5o 5p rt s0 s1/8 9 a b c d 12 13 14 15 mg mh mi na nb nc',
  'camion':
    '4 ib ic 1aq 1ar 1as 1ao 1at 262/5i 5j 5m 5n 5o 5p rt s0 s1/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'ours':
    '1.5 1au 1av 1aw 1ax 1ay 263/l m n o p q r s t 2n 2o 2p 2q 2r 5m 5n 5o 5p 5q 5r 5s mr ms mt mu mv mw mx my oq or os ot ou ov s0 s1 s2 s3 s4 s5/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'crabe':
    '3 1au 1av 1aw 1ax 1ay 264/16 13 14 17 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s nd ne nc oq or os ot ou ov s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'canard':
    '4 1au 1av 1aw 1ax 1ay 265/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s nu nv nw nx oq or os ot ou ov s4 s5/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'chenille':
    '3 1au 1av 1aw 1ax 1ay 266/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5/l m n o p q r s t mr ms mt mu mv mw mx my',
  'lezard':
    '4 1au 1av 1aw 1ax 1ay 267/l m n o p q r s t 2n 2o 2p 2q 2r 5q 5r 5s mr ms mt mu mv mw mx my oq or os ot ou ov s2 s3 s4 s5/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'grenouille':
    '4 1au 1av 1aw 1ax 1ay 268/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'ours_sled':
    '4 1au 1av 1aw 1ax 1ay 269/l m n o p q r s t 4j 4k 4l 5m 5n 5o 5p mr ms mt mu mv mw mx my qn qo s0 s1/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'course':
    '0.5 it iu iv iw ix j4 1c1 1c2 1c3 1c4 1c5 26a/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'tapis':
    '1 it iu iv iw ix iy iz j0 j1 1c1 1c2 1c3 1c4 1c5 1c6 1c7 1c8 1c9 26b/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'tapis_incl':
    '1 it iu iv iw ix iy iz j0 j1 j2 j3 1c1 1c2 1c3 1c4 1c5 1c6 1c7 1c8 1c9 26c/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2d 2e 2f o2 o3 o4 o5 ef og',
  'tapis_marche':
    '2 it iu iv iw ix iy iz j0 j1 ka kb 1c1 1c2 1c3 1c4 1c5 1c6 1c7 1c8 1c9 1di 1dj 1dk 1dl 1dm 26d/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'tapis_courbe':
    '3 it iu iv iw ix iy iz j0 j1 1c1 1c2 1c3 1c4 1c5 1c6 1c7 1c8 1c9 26e/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'sprint':
    '2 it iu iv iw ix j4 1c1 1c2 1c3 1c4 1c5 1ca 1cb 1cc 26f/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 23 24 25 26 27 nu nv nw nx ny nz o0 o1 o2 o3 o4 o5',
  'sprint_cote':
    '4 it iu iv iw ix 1c1 1c2 1c3 1c4 1c5 1ca 1cb 1cc 26g/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'navette':
    '2 it iu iv iw ix 1c1 1c2 1c3 1c4 1c5 1ca 1cb 1cc 26h/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'ruck':
    '3 it iu iv iw ix kc kd 1c1 1c2 1c3 1c4 1c5 1di 1dj 1dk 1dl 1dm 26i/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'velo':
    '0.5 j5 j6 j7 j8 j9 ja 1cd 1ce 1cf 1cg 15d 1ch 26j/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'velo_allonge':
    '3 j5 j6 j7 j8 j9 ja 1cd 1ce 1cf 1cg 15d 1ch 26k/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'velo_spin':
    '2 j5 j6 j7 j8 j9 ja jb jc 1cd 1ce 1cf 1cg 15d 1ch 1ci 1cj 26l/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'velo_air':
    '1 j5 j6 j7 j8 jd je jf jg 1cd 1ce 1cf 1cg 15d 1ch 1ck 1cl 1cm 26m/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'velo_erg':
    '2 j5 j6 j7 j8 1cd 1ce 1cf 1cg 15d 1ch 26n/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'velo_bras':
    '4 j5 j6 j7 j8 1cd 1ce 1cf 1cg 15d 1ch 26o/50 51 52 ra rb rc rd/l m n o p q r s t 12 13 14 15 16 17 mr ms mt mu mv mw mx my na nb nc nd ne',
  'rameur':
    '0.5 jh j8 ji jj jk 1cn 1co 1cp 1cq 1cr 1cs 26p/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/8 9 a b c d 1n 1o 1p 1q 1r 1s 1z 20 21 22 mg mh mi nu nv nw nx',
  'skierg':
    '1.5 jl jm 1ct 1cu 26q/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/8 9 a b c d 16 13 14 17 mg mh mi nd ne nc',
  'elliptique':
    '1.5 jn jo jp 1cv 1cw 1cx 26r/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'escalier':
    '1.5 jq jr js jt 1cy 1cz 1d0 1d1 1d2 26s/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'stepper':
    '3 jq jr js jt 1cy 1cz 1d0 1d1 1d2 26t/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'jacob':
    '4 jq jr js jt 1cy 1cz 1d0 1d1 1d2 26u/50 51 52 ra rb rc rd/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'shadow':
    '2.5 k5 k6 k7 k8 k9 1d3 1d4 1d5 1d6 1d7 1d8 26v/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/l m n o p q r s t 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mr ms mt mu mv mw mx my np nq nr ns nt',
  'sac_frappe':
    '3 k5 k6 k7 k8 1d3 1d4 1d5 1d6 1d7 1d8 26w/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/l m n o p q r s t 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mr ms mt mu mv mw mx my np nq nr ns nt',
  'nage_crawl':
    '3.5 k1 k2 k3 k4 1d9 1da 1db 1dc 26x/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'nage_brasse':
    '4 k1 k2 k3 k4 1d9 1da 1db 1dc 26y/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/0 1 2 3 4 5 6 7 1n 1o 1p 1q 1r 1s 1z 20 21 22 me mf nu nv nw nx',
  'nage_dos':
    '4 k1 k2 k3 k4 1d9 1da 1db 1dc 26z/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'echelle':
    '3.5 1dd 1de 1df 1dg 1dh 270/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'pas_chasses':
    '4 1dd 1de 1df 1dg 1dh 271/2n 2o 2p 2q 2r 50 51 52 5m 5n 5o 5p 5s oq or os ot ou ov ra rb rc rd s0 s1 s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 2a 2b 2c nu nv nw nx o6 o7 o8 o9 oa',
  'mob_flechisseurs':
    '1.5 kl ks kt 1dq 1dr 1ds 1dt 1du 1dv 272/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/2l 2m on oo op',
  'mob_9090':
    '3 ks kt 1dq 1dr 1ds 1dt 1du 1dv 273/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2a 2b 2c o2 o3 o4 o5 o6 o7 o8 o9 oa',
  'mob_pigeon':
    '3 kf kg kh ks kt 1dq 1dr 1ds 1dt 1du 1dv 1e0 1e1 1e2 1e3 274/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'mob_papillon':
    '3 ks kt 1dq 1dr 1ds 1dt 1du 1dv 275/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1n 1o 1p 1q 1r 1s 28 29 ob oc od oe of',
  'mob_wgs':
    '2 ke ks kt 1dq 1dr 1ds 1dt 1du 1dv 276/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2l 2m o2 o3 o4 o5 on oo op',
  'mob_grenouille':
    '4 ks kt 1dq 1dr 1ds 1dt 1du 1dv 277/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1n 1o 1p 1q 1r 1s 28 29 ob oc od oe of',
  'mob_canape':
    '3 kk kl ks kt 1dq 1dr 1ds 1dt 1du 1dv 1dw 1dx 1dy 1dz 278/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1z 20 21 22 2l 2m nu nv nw nx on oo op',
  'mob_balancier':
    '3 ks kt 1dq 1dr 1ds 1dt 1du 1dv 279/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2l 2m ny nz o0 o1 on oo op',
  'mob_ecart':
    '4 km kn ks kt 1dq 1dr 1ds 1dt 1du 1dv 1e4 1e5 1e6 1e7 27a/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5q 5r oq or os ot ou ov re rf rg rh ri rj s2 s3/1n 1o 1p 1q 1r 1s 28 29 ob oc od oe of',
  'mob_ecart_ant':
    '4 km kn ks kt 1dq 1dr 1ds 1dt 1du 1dv 1e4 1e5 1e6 1e7 27b/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5q 5r 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s2 s3 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2l 2m ny nz o0 o1 on oo op',
  'mob_pancake':
    '4 ks kt 1dq 1dr 1ds 1dt 1du 1dv 27c/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5q 5r oq or os ot ou ov re rf rg rh ri rj s2 s3/1n 1o 1p 1q 1r 1s 23 24 25 26 27 28 29 ny nz o0 o1 ob oc od oe of',
  'mob_ischios':
    '2.5 ki kj 1dn 1do 1dp 27d/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 23 24 25 26 27 ny nz o0 o1',
  'mob_ischios_assis':
    '4 ki kj 1dn 1do 1dp 27e/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 ny nz o0 o1',
  'mob_chien':
    '3 ki kj kw kx 1dn 1do 1dp 1ei 27f/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1n 1o 1p 1q 1r 1s 23 24 25 26 27 ny nz o0 o1',
  'mob_jefferson':
    '4 ki kj 1dn 1do 1dp 27g/31 32 33 34 4f 4g 4h 4i 53 54 55 56 57 58 59 5q 5r p7 p8 p9 pa pb qg re rf rg rh ri rj s2 s3/8 i j k d 1n 1o 1p 1q 1r 1s 23 24 25 26 27 mm mn mo mp mq ny nz o0 o1',
  'mob_chat':
    '1.5 ko kp kw 1e8 1e9 1ea 1eb 1ee 1ef 27h/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/8 i j k d mm mn mo mp mq',
  'mob_thoracique':
    '3 ko kp 1e8 1e9 1ea 1eb 27i/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/8 9 a b c d mg mh mi',
  'mob_enfant':
    '3 ko kp kw 1e8 1e9 1ea 1eb 1ec 1ed 27j/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/8 9 a b c d i j k mg mh mi mm mn mo mp mq',
  'mob_cobra':
    '3 ko kp kw 1e8 1e9 1ea 1eb 1eg 1eh 27k/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'mob_torsion':
    '4 ko kp 1e8 1e9 1ea 1eb 27l/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/8 i j k d 1d 1e 1f 1g 1h 1i 1j 1k 1l 1m mm mn mo mp mq np nq nr ns nt',
  'mob_pont':
    '3 ko kp 1e8 1e9 1ea 1eb 27m/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5q 5r 5s oq or os ot ou ov re rf rg rh ri rj s2 s3 s4 s5/8 i j k d l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y mm mn mo mp mq mr ms mt mu mv mw mx my o2 o3 o4 o5',
  'mob_passage':
    '1.5 kq kr 1ej 1ek 1el 1em 27n/53 54 55 56 57 58 59 re rf rg rh ri rj/0 1 2 3 4 5 6 7 l m n o p q r s t me mf mr ms mt mu mv mw mx my',
  'mob_pec':
    '2 kq kr 1ej 1ek 1el 1em 1en 1eo 1ep 27o/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/0 1 2 3 4 5 6 7 me mf',
  'mob_wall_slide':
    '3 kq kr 1ej 1ek 1el 1em 27p/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/8 e f g d h mj mg mk ml',
  'mob_dorsaux':
    '3 ko kp kq kr 1ej 1ek 1el 1em 1er 1ea 27q/2s 2t 2u 53 54 55 56 57 58 59 5s ow ox oy re rf rg rh ri rj s4 s5/8 9 a b c d mg mh mi',
  'mob_triceps':
    '4 kq kr 1ej 1ek 1el 1em 1eq 27r/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/16 13 14 17 nd ne nc',
  'mob_croise':
    '3 kq kr 1ej 1ek 1el 1em 27s/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/l m n o p q x y z mr ms mt mu n3 n4 n5 n6',
  'mob_cercles':
    '3 kq kr 1ej 1ek 1el 1em 27t/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s oq or os ot ou ov re rf rg rh ri rj s4 s5/l m n o p q r s t u v w mr ms mt mu mv mw mx my mz n0 n1 n2',
  'mob_mollet':
    '2.5 ku 1es 1et 27u/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/2d 1o 2e 2f ef og',
  'mob_cheville':
    '3 kv 1eu 1ev 27v/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5s 5t 5u 5v oq or os ot ou ov re rf rg rh ri rj s4 s5 s6 s7 s8 s9 sa sb sc/2d 1o 2e 2f ef og',
  'mob_poignets':
    '3 1ew 1ex 1ey 27w/2n 2o 2p 2q 2r 53 54 55 56 57 58 59 5m 5n 5o 5p 5q 5r 5s oq or os ot ou ov re rf rg rh ri rj s0 s1 s2 s3 s4 s5/18 19 1a 1b 1c nf ng nh ni nj',
  'rouleau_quad':
    '3.5 ky 4o kz l0 1ez 1f0 1f1 qt 1f2 27x/4p 53 54 55 56 57 58 59 qr qs re rf rg rh ri rj/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'rouleau_mollet':
    '4 ky 4o kz l0 1ez 1f0 1f1 qt 1f2 27y/4p 53 54 55 56 57 58 59 qr qs re rf rg rh ri rj/2d 1o 2e 2f ef og',
  'rouleau_dos':
    '4 ky 4o kz l0 1ez 1f0 1f1 qt 1f2 27z/4p 53 54 55 56 57 58 59 qr qs re rf rg rh ri rj/8 9 a b c d e f g h mg mh mi mj mk ml',
  'rouleau_fessier':
    '4 ky 4o kz l0 1ez 1f0 1f1 qt 1f2 280/4p 53 54 55 56 57 58 59 qr qs re rf rg rh ri rj/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'rouleau_dorsaux':
    '4 ky 4o kz l0 1ez 1f0 1f1 qt 1f2 281/4p 53 54 55 56 57 58 59 qr qs re rf rg rh ri rj/8 9 a b c d mg mh mi',
  'pecdeck_md':
    '3 6r 6s 6t 6u 6v tl tm tn to tp 282/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f md 5t me mf pl pk sd se sf sa',
  'croix_poulie':
    '4 6w 6x 6y 6z 70 71 tq tr ts tt tu 283/0 1 2 3 4 5 6 7 3i 3j 3k 3l 3m me mf pm pn po pp pq pr/8 9 a b c d mg mh mi',
  'jammer':
    '4 60 62 sk sl 284/0 1 2 3 4 5 6 7 3d 3e 3g 3h 3f 5m 5n 5o 5p me mf pl pk s0 s1/l m n o p q r s t mr ms mt mu mv mw mx my',
  'ohp_kb_assis':
    '4 7m 7n 7o 7p 7q 7r 7s 7t 7u um un uo up uq 285/l m n o p q r s t 35 36 37 38 5t 5u 5v mr ms mt mu mv mw mx my pc pd pe qh qi s6 s7 s8 s9 sa sb sc/u v w mz n0 n1 n2',
  'rowing_dy':
    '4 92 93 94 95 w3 w4 w5 wj wk wl wm 286/8 9 a b c d 3d 3e 3g 3h 3f md 5t mg mh mi pl pk sd se sf sa',
  'tirage_h_corde':
    '4 92 93 94 95 9g 9h 9i 9j 9k 9l 9m 9n w3 w4 w5 wn wo wp wq wr ws wt wu 287/l m n o p q x y z 3i 3j 3k 3l 3m mr ms mt mu n3 n4 n5 n6 pm pn po pp pq pr/8 e f g d h mj mg mk ml',
  'rowing_landmine_uni':
    '4 92 93 94 95 99 9a 9b w3 w4 w5 wb wc wd we wf 288/8 9 a b c d 4v 4w 5t 5u 5v mg mh mi r1 s6 s7 s8 s9 sa sb sc',
  'shrug_kelso':
    '4 8p 8q 8r vp vq vr vs 289/8 e f g d h 31 32 33 34 mj mg mk ml p7 p8 p9 pa pb 6c qj qk',
  'protraction_halt': '3.5 28a/31 32 33 34 p7 p8 p9 pa pb qh qi',
  'protraction_barre': '4 28b/2s 2t 2u ow ox oy 6c qj qk',
  'front_couche_elas':
    '4 bc bd be bf bg zh zi zj zk zl zm 28c/16 13 14 17 3n 3o 3p 3q nd ne nc ps pt pu pv pw qh qi',
  'curl_pelican':
    '4 at au av yl ym yn yo yp yq 28d/12 13 14 15 3r 3s 3t 3u 5q 5r na nb nc px py pz s2 s3',
  'pupitre_zottman':
    '4 at au av aw ax ay yl ym yn yo yp yq yr ys yt 4z 28e/12 13 14 15 31 32 33 34 4x 4y 5t 5u 5v na nb nc p7 p8 p9 pa pb r2 s6 s7 s8 s9 sa sb sc/18 19 1a 1b 1c nf ng nh ni nj',
  'squat_genoux':
    '4 bw bx 10b 10c 10d 10e 28f/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 2s 2t 2u o2 o3 o4 o5 ow ox oy',
  'squat_atg':
    '4 bw bx 10b 10c 10d 10e 28g/1n 1o 1p 1q 1r 1s 1z 20 21 22 2s 2t 2u nu nv nw nx ow ox oy/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'vsquat_inverse':
    '4 c9 ca 10z 110 111 112 28h/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 3d 3e 3g 3h 3f o2 o3 o4 o5 pl pk/1z 20 21 22 23 24 25 26 27 nu nv nw nx ny nz o0 o1',
  'presse_couchee':
    '3 cb cc cd ce cf cg 115 116 117 118 28i/1n 1o 1p 1q 1r 1s 1z 20 21 22 3d 3e 3f md 5t nu nv nw nx ph pi pj pk sd se sf sa/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'presse_smith':
    '4 cb cc cd ce cf cg 115 116 117 118 28j/1n 1o 1p 1q 1r 1s 1z 20 21 22 39 3a 3b 3c nu nv nw nx pf pg/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'fente_atg':
    '3 ei ej ek 13u 13v 13w 13x 28k/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc',
  'fente_halt_rack':
    '3 ei ej ek 13u 13v 13w 13x 28l/1n 1o 1p 1q 1r 1s 1z 20 21 22 31 32 33 34 5m 5n 5o 5p 5t 5u 5v nu nv nw nx p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'step_poliquin':
    '4 eu ev ew ex 14h 14i 14j 14k 14l 28m/1n 1o 1p 1q 1r 1s 1z 20 21 22 2n 2o 2p 2q 2r 4f 4g 4h 4i 5s 5t 5u 5v nu nv nw nx oq or os ot ou ov qg s4 s5 s6 s7 s8 s9 sa sb sc',
  'hyper_ballon':
    '4 an ao ap aq ar y7 y8 y9 ya yb yc yd ye 28n/8 i j k d 45 46 47 48 mm mn mo mp mq q9 qa qb qc/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'pont_ballon':
    '4 e0 dx e1 e2 12l 12m 12n 12o 12p 12q 28o/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 45 46 47 48 o2 o3 o4 o5 q9 qa qb qc',
  'add_elas':
    '4 e6 e7 e8 130 131 132 133 oe 28p/1n 1o 1p 1q 1r 1s 28 29 3n 3o 3p 3q 5t 5u 5v ob oc od of ps pt pu pv pw s6 s7 s8 s9 sa sb sc',
  'hip_airplane':
    '4 e3 2b e4 e5 12t 12u 12v 12w 12x 12y 12z 28q/1t 1u 1v 1w 1x 1y 1r 2a 2c 2n 2o 2p 2q 2r 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1s o2 o3 o4 o5',
  'mollets_elas':
    '4 ed ee ef eg eh 13h 13i 13j 13k 13l 13m 28r/2d 1o 2e 2f 3n 3o 3p 3q og ps pt pu pv pw',
  'rdl_deficit':
    '4 dd de df dg dh di 126 127 128 129 12a 28s/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 4s 4t 4u ny nz o0 o1 ow ox oy qy qz r0/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'flex_lat_barre':
    '4 gl gm gn 175 176 177 178 28t/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 2s 2t 2u np nq nr ns nt ow ox oy',
  'russe_poulie':
    '4 ge gf gg 16s 16t 16u 28u/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 3i 3j 3k 3l 3m 45 46 47 48 5t 5u 5v np nq nr ns nt pm pn po pp pq pr q9 qa qb qc s6 s7 s8 s9 sa sb sc',
  'crunch_susp_oblique':
    '4 f8 f9 fa 14y 14z 150 151 152 28v/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m np nq nr ns nt ql qm',
  'genoux_poitrine':
    '4 f8 f9 fa fh fi 14y 14z 150 151 152 157 158 159 15a 28w/1d 1e 1f 1g 1h 1i 1j 2n 2o 2p 2q 2r 5s nk nl nm nn no oq or os ot ou ov s4 s5',
  'pompe_bulgare':
    '4 7b 7c 7d 7e u7 u8 u9 ua ub 28x/0 1 2 3 4 5 6 7 3r 3s 3t 3u 5q 5r me mf px py pz s2 s3',
  'tiger_bend':
    '4 b6 br zx zy 28y/16 13 14 17 2n 2o 2p 2q 2r 5q 5r nd ne nc oq or os ot ou ov s2 s3',
  'hspu_kip_def':
    '4 8y 8z 90 91 8x w1 w2 w0 28z/l m n o p q r s t 5m 5n 5o 5p mr ms mt mu mv mw mx my s0 s1',
  'hspu_anneaux':
    '4 8y 8z 90 91 8x w1 w2 w0 290/l m n o p q r s t 3r 3s 3t 3u 5m 5n 5o 5p 5q 5r mr ms mt mu mv mw mx my px py pz s0 s1 s2 s3',
  'atr_anneaux':
    '4 ih ii ij ik il 1b2 1b3 1b4 1b5 1b6 291/3r 3s 3t 3u 5q 5r px py pz rx ry rz s2 s3/8 e f g d h l m n o p q r s t mj mg mk ml mr ms mt mu mv mw mx my',
  'tract_360':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 292/40 3t 5q 5r q3 q4 q5 rx ry rz s2 s3/8 9 a b c d mg mh mi',
  'glide_kip':
    '4 a2 a3 a4 3z a5 xa xb xc xd 41 293/8 9 a b c d 40 5m 5n 5o 5p mg mh mi q3 q4 q5 s0 s1',
  'suspension_inv':
    '4 is 1bl 1bm 294/3z 40 41 3t 5m 5n 5o 5p 5q 5r q3 q4 q5 rx ry rz s0 s1 s2 s3/8 9 a b c d mg mh mi',
  'planche_inversee_fig':
    '4 is 1bl 1bm 295/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov rx ry rz s2 s3/8 9 a b c d 16 13 14 17 mg mh mi nd ne nc',
  'dragon_press':
    '4 17c 17d 296/2n 2o 2p 2q 2r 3t 5q 5r oq or os ot ou ov qh qi rx ry rz s2 s3/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'chandelle':
    '4 17c 17d 297/2n 2o 2p 2q 2r 3t 5m 5n 5o 5p 5s oq or os ot ou ov rx ry rz s0 s1 s4 s5/1d 1e 1f 1g 1h 1i 1j nk nl nm nn no',
  'balance_av':
    '3.5 1by 1bz 1c0 298/1t 1u 1v 1w 1x 1y 1r 2a 2b 2c 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1s o2 o3 o4 o5',
  'balance_ar':
    '4 1by 1bz 1c0 299/1t 1u 1v 1w 1x 1y 1r 2a 2b 2c 2n 2o 2p 2q 2r 5m 5n 5o 5p 5s 5t 5u 5v o6 o7 o8 o9 oa oq or os ot ou ov s0 s1 s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1s o2 o3 o4 o5',
  'equilibre_planche':
    '4 1by 1bz 1c0 29a/1t 1u 1v 1w 1x 1y 1r 2a 2b 2c o6 o7 o8 o9 oa/1n 1o 1p 1q 1s o2 o3 o4 o5',
  'hang_clean_kb':
    '4 gr gs 17e 17f 17g 17h 29b/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p 5t 5u 5v nu nv nw nx pc pd pe s0 s1 s6 s7 s8 s9 sa sb sc/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'hang_clean_jerk':
    '4 gw gx gy gz 17q 17r 17s 17t 29c/2s 2t 2u 5a 5b 5c 5d 5m 5n 5o 5p ow ox oy rk rl rm rn s0 s1/8 e f g d h l m n o p q r s t 1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 mj mg mk ml mr ms mt mu mv mw mx my nu nv nw nx o2 o3 o4 o5',
  'snatch_kb2':
    '4 gt gu gv 17n 17o 17p 29d/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5m 5n 5o 5p nu nv nw nx pc pd pe s0 s1/8 e f g d h 1t 1u 1v 1w 1x 1y 23 24 25 26 27 mj mg mk ml ny nz o0 o1 o2 o3 o4 o5',
  'jerk_kb2':
    '4 h0 h1 17u 17v h2 17w 17x gz 29e/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p mr ms mt mu mv mw mx my pc pd pe s0 s1/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'push_press_kb2':
    '4 h0 h1 h2 h3 h4 17u 17v 17w 17x gz 29f/l m n o p q r s t 35 36 37 38 5m 5n 5o 5p mr ms mt mu mv mw mx my pc pd pe s0 s1/16 13 14 17 1n 1o 1p 1q 1r 1s 1z 20 21 22 nd ne nc nu nv nw nx',
  'moulin_halt':
    '4 18i 18j 29g/1d 1e 1f 1g 1h 1i 1j 1k 1l 1m 31 32 33 34 5m 5n 5o 5p 5t 5u 5v np nq nr ns nt p7 p8 p9 pa pb s0 s1 s6 s7 s8 s9 sa sb sc',
  'sled_tete':
    '4 ib ic 1aq 1ar 1as 1ao 1at 29h/l m n o p q r s t 4j 4k 4l 5m 5n 5o 5p mr ms mt mu mv mw mx my qn qo s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'lancer_couche':
    '4 hz 19p 19q 19r 19s 29i/0 1 2 3 4 5 6 7 49 4a 4b 4c 5m 5n 5o 5p me mf qd i1 s0 s1/16 13 14 17 nd ne nc',
  'lancer_bas':
    '4 hz 19p 19q 19r 19s 29j/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 49 4a 4b 4c 5m 5n 5o 5p o2 o3 o4 o5 qd i1 s0 s1/23 24 25 26 27 ny nz o0 o1',
  'saut_genou_squat':
    '4 ho 18v 18w 18x 18y 18z 190 29k/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s oq or os ot ou ov ro rp rq rr rs s4 s5/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 1z 20 21 22 nu nv nw nx o2 o3 o4 o5',
  'hop_uni':
    '4 196 197 198 199 19a 29l/2n 2o 2p 2q 2r 5e 5f 5g 5h 5s 5t 5u 5v oq or os ot ou ov ro rp rq rr rs s4 s5 s6 s7 s8 s9 sa sb sc/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'nage_papillon':
    '4 k1 k2 k3 k4 1d9 1da 1db 1dc 29m/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/8 9 a b c d l m n o p q r s t mg mh mi mr ms mt mu mv mw mx my',
  'velo_route':
    '3 j5 j6 j7 j8 1cd 1ce 1cf 1cg 15d 1ch 29n/50 51 52 5m 5n 5o 5p ra rb rc rd s0 s1/1n 1o 1p 1q 1r 1s 1z 20 21 22 nu nv nw nx',
  'randonnee':
    '4 it iu iv iw ix ka kb 1c1 1c2 1c3 1c4 1c5 1di 1dj 1dk 1dl 1dm 29o/2n 2o 2p 2q 2r 50 51 52 5s oq or os ot ou ov ra rb rc rd s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'marche':
    '2 it iu iv iw ix ka kb 1c1 1c2 1c3 1c4 1c5 1di 1dj 1dk 1dl 1dm 29p/2n 2o 2p 2q 2r 50 51 52 5s oq or os ot ou ov ra rb rc rd s4 s5/1n 1o 1p 1q 1r 1s 1z 20 21 22 2d 2e 2f nu nv nw nx ef og',
  'marteau_alt':
    '3 at au av az b0 b1 yl ym yn yo yp yq yu yv yw yx/12 13 14 15 31 32 33 34 md 5t na nb nc p7 p8 p9 pa pb sd se sf sa/18 19 1a 1b 1c nf ng nh ni nj',
  'couche_ez':
    '3 5w 5x 5y 5z 60 61 qh 62 sg sh si/0 1 2 3 4 5 6 7 2s 2t 2u 2v 2w me mf oz p0 p1 qi',
  'nuque_barre':
    '3 bh bi bj bk bg bl bm bn zn zo zp zq zr zs/16 13 14 17 2s 2t 2u nd ne nc ow ox oy',
  'shrug_ez':
    '3 8p 8q 8r vp vq vr vs/8 e f g d h 2s 2t 2u 2v 2w mj mg mk ml oz p0 p1',
  'frontales_ez':
    '3 86 87 88 v4 v5 v6 v7/l m n o p q r s t 2s 2t 2u 2v 2w mr ms mt mu mv mw mx my oz p0 p1',
  'rdl_ez':
    '3 dd de df dg dh di 126 127 128 129 12a/1n 1o 1p 1q 1r 1s 23 24 25 26 27 2s 2t 2u 2v 2w ny nz o0 o1 oz p0 p1/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'shrug_kb':
    '3 8p 8q 8r vp vq vr vs/8 e f g d h 35 36 37 38 mj mg mk ml pc pd pe',
  'hip_thrust_kb':
    '3 dw dx dy dz 12h 12i 12j 12k/1n 1o 1p 1q 1r 1s 1t 1u 1v 1w 1x 1y 35 36 37 38 o2 o3 o4 o5 pc pd pe qh qi',
  'pullover_kb':
    '3 74 tv tw tx/8 9 a b c d 35 36 37 38 mg mh mi pc pd pe qh qi/0 1 2 3 4 5 6 7 me mf',
  'front_kb':
    '3 bc bd be bf bg zh zi zj zk zl zm/16 13 14 17 35 36 37 38 nd ne nc pc pd pe qh qi',
  'fente_goblet_kb':
    '3 ei ej ek 13u 13v 13w 13x/1n 1o 1p 1q 1r 1s 1z 20 21 22 35 36 37 38 5t 5u 5v nu nv nw nx pc pd pe s6 s7 s8 s9 sa sb sc/1t 1u 1v 1w 1x 1y o2 o3 o4 o5',
  'good_halt':
    '3 dt du dv 12e 12f 12g/1n 1o 1p 1q 1r 1s 23 24 25 26 27 31 32 33 34 5m 5n 5o 5p ny nz o0 o1 p7 p8 p9 pa pb s0 s1/8 i j k d mm mn mo mp mq',
  'good_smith':
    '3 dt du dv 12e 12f 12g/1n 1o 1p 1q 1r 1s 23 24 25 26 27 39 3a 3b 3c 5m 5n 5o 5p ny nz o0 o1 pf cg pg s0 s1/8 i j k d mm mn mo mp mq',
  'mollets_hack':
    '3 ed ee ef eg eh 13h 13i 13j 13k 13l 13m/2d 1o 2e 2f 3d 3e 3g 3h 3f md 5t og pl pk sd se sf sa',
  'y_incl':
    '3 89 8a 8b 8c 8d 8e v8 v9 va vb vc vd ve/l m n o p q x y z 31 32 33 34 mr ms mt mu n3 n4 n5 n6 p7 p8 p9 pa pb 6c qj qk/8 e f g d h mj mg mk ml'
};
if (typeof module !== 'undefined')
  module.exports = { MOTS: MOTS_CLES, CLES: CLES_EXOS };
