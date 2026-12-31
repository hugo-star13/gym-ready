/* Muscles : p = principaux, s = secondaires. Produit avec les animations 3D. */
const MUSCLES = {"pec": "Pectoraux", "delt_ant": "Épaules, avant", "delt_lat": "Épaules, côté", "delt_post": "Épaules, arrière", "trap": "Trapèzes", "dos": "Dorsaux", "lombaires": "Bas du dos", "abdos": "Abdos", "biceps": "Biceps", "triceps": "Triceps", "avant_bras": "Avant-bras", "fessiers": "Fessiers", "quadris": "Quadriceps", "ischios": "Ischios", "mollets": "Mollets", "obliques": "Obliques", "adducteurs": "Adducteurs", "moyen_fessier": "Moyen fessier", "coiffe": "Coiffe des rotateurs", "tibial": "Tibial antérieur", "cou": "Cou", "flechisseurs_hanche": "Fléchisseurs de hanche", "dentele": "Dentelé antérieur"};
const TRAVAIL = {
  hip_thrust:{p:["fessiers"],s:["ischios", "quadris"]},
  tirage_h:{p:["dos", "trap"],s:["delt_post", "biceps"]},
  tirage_h_large:{p:["trap", "delt_post"],s:["dos", "biceps"]},
  pompe:{p:["pec"],s:["triceps", "delt_ant", "abdos"]},
  pompe_genoux:{p:["pec"],s:["triceps", "delt_ant", "abdos"]},
  pompe_incl:{p:["pec"],s:["triceps", "delt_ant", "abdos"]},
  pompe_large:{p:["pec"],s:["triceps", "delt_ant", "abdos"]},
  pompe_diamant:{p:["triceps", "pec"],s:["delt_ant", "abdos"]},
  pompe_decl:{p:["pec", "delt_ant"],s:["triceps", "abdos"]},
  bulgares:{p:["quadris", "fessiers"],s:["ischios"]},
  couche:{p:["pec"],s:["delt_ant", "triceps"]},
  couche_h:{p:["pec"],s:["delt_ant", "triceps"]},
  couche_md:{p:["pec"],s:["delt_ant", "triceps"]},
  couche_mp:{p:["pec"],s:["delt_ant", "triceps"]},
  curl:{p:["biceps"],s:["avant_bras"]},
  deadlift:{p:["ischios", "fessiers", "lombaires"],s:["quadris", "trap", "avant_bras", "dos"]},
  fentes:{p:["quadris", "fessiers"],s:["ischios"]},
  frontales:{p:["pec", "delt_ant"],s:[]},
  goblet:{p:["quadris", "fessiers"],s:["delt_ant"]},
  hack:{p:["quadris", "fessiers"],s:["ischios"]},
  incline:{p:["pec", "delt_ant"],s:["triceps"]},
  incline_h:{p:["pec", "delt_ant"],s:["triceps"]},
  incline_md:{p:["pec", "delt_ant"],s:["triceps"]},
  incline_mp:{p:["pec", "delt_ant"],s:["triceps"]},
  incline_po:{p:["pec", "delt_ant"],s:["triceps"]},
  incline_sm:{p:["pec", "delt_ant"],s:["triceps"]},
  laterales:{p:["delt_lat"],s:["trap"]},
  legcurl:{p:["ischios"],s:["mollets"]},
  legcurl_as:{p:["ischios"],s:["mollets"]},
  legext:{p:["quadris"],s:[]},
  mollets:{p:["mollets"],s:[]},
  mollets_as:{p:["mollets"],s:[]},
  mollets_de:{p:["mollets"],s:[]},
  neut_ass:{p:["biceps", "avant_bras"],s:["dos"]},
  neut_lat:{p:["biceps", "avant_bras"],s:["dos"]},
  neutres:{p:["biceps", "avant_bras"],s:["dos"]},
  ohp:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_ar:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_ba:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_h:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_hd:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_md:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_mp:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  ohp_sm:{p:["delt_ant", "delt_lat"],s:["triceps", "trap"]},
  oiseau:{p:["delt_post"],s:["trap"]},
  pendulum:{p:["quadris", "fessiers"],s:["ischios"]},
  presse:{p:["quadris", "fessiers"],s:["ischios"]},
  presse_m:{p:["quadris", "fessiers"],s:["ischios"]},
  rdl:{p:["ischios", "fessiers"],s:["lombaires", "avant_bras"]},
  rdlbarre:{p:["ischios", "fessiers"],s:["lombaires", "avant_bras"]},
  row:{p:["delt_post", "trap"],s:["dos", "biceps"]},
  squat:{p:["quadris", "fessiers"],s:["ischios", "lombaires"]},
  squat_sm:{p:["quadris", "fessiers"],s:["ischios", "lombaires"]},
  tract_ass:{p:["dos"],s:["biceps", "delt_post", "avant_bras"]},
  tract_lat:{p:["dos"],s:["biceps", "delt_post", "avant_bras"]},
  tractions:{p:["dos"],s:["biceps", "delt_post", "avant_bras"]},
  upright:{p:["delt_lat", "trap"],s:["biceps"]},
  uprightpenche:{p:["delt_post", "trap"],s:["dos", "biceps"]}
};
/* exercices qui commencent par l'effort : la montée est rapide, le retour lent */
const TIRE = new Set(["hip_thrust", "tirage_h", "tirage_h_large", "tractions", "tract_ass", "tract_lat", "neutres", "neut_ass", "neut_lat", "frontales", "curl", "laterales", "oiseau", "upright", "deadlift", "legcurl", "legcurl_as", "legext", "mollets", "row", "uprightpenche", "mollets_de", "mollets_as"]);
const CORPS = {"face":{"pec":"M2 91C13 85 27 84 34 87C42 91 46 99 45 106C40 116 30 122 18 122C9 122 3 118 2 112Z","delt_ant":"M35 84C38 76 46 71.500 53 72C54 82 51 94 47 101C46 93 42 87 35 84Z","delt_lat":"M55.500 72.500C63 74 69 84 71 93C66 94 59 96 54.500 100C52.500 98.500 51 98 50 98C54 90 56 82 55.500 72.500Z","biceps":"M56 103C60 98 66 95.500 71 96C78 104 84 112 85 118C84 123 80 126 76 126C68 121 60 112 56 103Z","avant_bras":"M79 127C82 121 87 119 91 121C98 129 104 137 107 146C108 150 105 151 101 149C93 146 84 137 79 127Z","abdos":"M2 127C7 125.500 13 126 17 128L17 140L2 141ZM2 143L17 142L17 156L2 157ZM2 159L17 158L16.500 172L2 173ZM2 175L16 174C15 184 9 193 2 197ZM20 130C26 129 31 125 34 119C35 129 34 141 33 151C34 163 36 172 38 182C31 184 24 185 19 188C21 169 21 149 20 130Z","quadris":"M40 198C45 209 45.500 226 44 240C43 254 41 266 37 272C32 270 30.500 262 30.500 250C30.500 229 33 213 40 198ZM37 196C29 208 27 226 28 243C28 250 25 253 22 250C16 243 9 228 8 212C14 203 26 198 37 196ZM15 241C20 251 25 256 29.500 256C32 263 31 273 26 276C20 272 17 258 15 241Z","mollets":"M45 300C50 306 51.500 320 49.500 334C47 342 44.500 344 43.500 340C42.500 326 42.500 312 45 300ZM28 300C32 304 34 316 35 330C32 336 30 331 28 322C27 314 27 306 28 300Z","c":"M146.2 4.4Q142.4 4.4 139.8 5.4Q137.2 6.4 134.8 8.8Q132.4 11.2 131.4 14.2Q130.4 17.2 130.2 21.6Q130 26 128.4 27.6Q126.8 29.2 127.6 33.4Q128.4 37.6 130.2 39Q132 40.4 132.8 43.2Q133.6 46 133.6 49.4Q133.6 52.8 132.4 55.4Q131.2 58 129.6 59.6Q128 61.2 122.8 63.2Q117.6 65.2 105.6 67.2Q93.6 69.2 91.2 70.4Q88.8 71.6 86.4 73.8Q84 76 72.4 94.6Q60.8 113.2 54.2 119.8Q47.6 126.4 43.2 132.8Q38.8 139.2 31.2 148.2Q23.6 157.2 20.6 162.8Q17.6 168.4 15.8 176Q14 183.6 14.6 184Q15.2 184.4 17.2 183.2Q19.2 182 20 181Q20.8 180 21.4 177.8Q22 175.6 23.8 175.2Q25.6 174.8 26.2 174.2Q26.8 173.6 27 170.6Q27.2 167.6 29.4 165.2Q31.6 162.8 33.8 162.2Q36 161.6 38 163.2Q40 164.8 41 164.6Q42 164.4 41.8 162.8Q41.6 161.2 39.6 157.6Q37.6 154 38.2 153.2Q38.8 152.4 49.8 146.6Q60.8 140.8 68.4 132.6Q76 124.4 83 118.8Q90 113.2 94 107.4Q98 101.6 98.8 101.4Q99.6 101.2 100.2 101.8Q100.8 102.4 102 107Q103.2 111.6 106.4 116.8Q109.6 122 112 127.2Q114.4 132.4 115.2 136.4Q116 140.4 114.8 146Q113.6 151.6 113.2 157.8Q112.8 164 111.6 169.2Q110.4 174.4 110 180.6Q109.6 186.8 106.2 196.8Q102.8 206.8 102.2 211.6Q101.6 216.4 101.6 224.4Q101.6 232.4 103 240.8Q104.4 249.2 104.8 257Q105.2 264.8 103.2 275.2Q101.2 285.6 98.6 292.6Q96 299.6 95 304.8Q94 310 93.8 319.6Q93.6 329.2 94.8 349Q96 368.8 94.6 378Q93.2 387.2 91.6 390.8Q90 394.4 91.8 395.8Q93.6 397.2 100.8 397.2Q108 397.2 109.2 396.6Q110.4 396 111 394.6Q111.6 393.2 110 389.2Q108.4 385.2 107.6 379.6Q106.8 374 107.2 367.6Q107.6 361.2 109.8 353.2Q112 345.2 116 333.8Q120 322.4 121.2 307.4Q122.4 292.4 131.4 266.2Q140.4 240 141.8 223.2Q143.2 206.4 143.8 205.4Q144.4 204.4 145.8 204.2Q147.2 204 148.2 205.2Q149.2 206.4 150.6 223.2Q152 240 160.6 264.8Q169.2 289.6 170 293Q170.8 296.4 171.4 308.6Q172 320.8 178.4 341Q184.8 361.2 185.2 367.4Q185.6 373.6 184.8 379.2Q184 384.8 182.4 388.2Q180.8 391.6 181 393.2Q181.2 394.8 183 396Q184.8 397.2 192 397.2Q199.2 397.2 200.6 396.2Q202 395.2 202.2 394.4Q202.4 393.6 200.8 390.4Q199.2 387.2 197.8 378.2Q196.4 369.2 197.6 349.2Q198.8 329.2 198.8 321.8Q198.8 314.4 197.6 307Q196.4 299.6 193.8 292.6Q191.2 285.6 189.2 275.2Q187.2 264.8 187.2 260.4Q187.2 256 189 244.2Q190.8 232.4 190.8 224.6Q190.8 216.8 190.2 211.8Q189.6 206.8 186.2 197Q182.8 187.2 182.4 180.8Q182 174.4 180.8 169.4Q179.6 164.4 179.2 158.2Q178.8 152 177.6 146.4Q176.4 140.8 177 137Q177.6 133.2 183.6 121.8Q189.6 110.4 190.6 106.4Q191.6 102.4 192.2 101.8Q192.8 101.2 193.6 101.4Q194.4 101.6 198.2 107.2Q202 112.8 209 118.4Q216 124 223.8 132.4Q231.6 140.8 234 142.4Q236.4 144 242.8 146.8Q249.2 149.6 252 151.6Q254.8 153.6 252.8 157.4Q250.8 161.2 250.8 163Q250.8 164.8 252.2 164.6Q253.6 164.4 255 163Q256.4 161.6 258 161.8Q259.6 162 262 164.2Q264.4 166.4 265 170Q265.6 173.6 266.2 174.2Q266.8 174.8 268.6 175.2Q270.4 175.6 271.2 178.2Q272 180.8 274.6 182.6Q277.2 184.4 277.8 183.4Q278.4 182.4 276.6 175.4Q274.8 168.4 272 163.2Q269.2 158 261.4 148.6Q253.6 139.2 249.2 132.8Q244.8 126.4 238.2 119.8Q231.6 113.2 229.8 110.8Q228 108.4 218 92Q208 75.6 205.8 73.6Q203.6 71.6 200.8 70.2Q198 68.8 186.6 67Q175.2 65.2 171.6 64Q168 62.8 165.2 61.2Q162.4 59.6 160.8 57Q159.2 54.4 159 50.2Q158.8 46 159.8 42.8Q160.8 39.6 162.4 38.6Q164 37.6 164.8 33.4Q165.6 29.2 164 27.6Q162.4 26 161.8 20.2Q161.2 14.4 160 12Q158.8 9.6 157 8Q155.2 6.4 152.6 5.4Q150 4.4 146.2 4.4Z"},"dos":{"trap":"M1.500 50C6 54 8 61 13 65C22 68 33 68 40 70C33 75 26 79 21 86C16 99 8 117 1.500 131Z","delt_post":"M29 82C35 75 44 71.500 52 72C62 73 69 84 71 93C62 90 54 91 47 95C44 88 37 84 29 82Z","triceps":"M50 98.500C56 94.500 66 94 72 96C79 105 85 113 86 119C82 124 77 126 74 124C66 118 57 108 50 98.500Z","avant_bras":"M79 127C82 121 87 119 91 121C98 129 104 137 107 146C108 150 105 151 101 149C93 146 84 137 79 127Z","dos":"M24 90C32 88 40 94 45 101C41 110 36 122 33 134C31 144 27 152 20 156C12 152 6 143 3 133C12 121 19 106 24 90Z","lombaires":"M1.500 139C5 147 11 154 18 159C16 168 10 177 1.500 182Z","fessiers":"M2 189C8 183 22 181 34 185C42 192 44.500 202 42.500 209C34 217 14 218 5 212C2.500 205 2 197 2 189Z","ischios":"M26 220C33 219 40 217 43.500 213C45.500 230 44.500 250 41 268C37 276 32 274 31 264C30 248 28.500 233 26 220ZM7.500 219C13 221 19 221 23 220.500C26 236 28 252 28.500 266C27 274 23 272 20.500 266C14.500 252 9.500 236 7.500 219Z","mollets":"M40 292C46 294 50 304 51 316C51.500 330 48.500 340 44 342C39.500 338 38.500 322 38.500 310C38.500 302 38.500 296 40 292ZM35.500 293C37 304 37 320 36.500 332C34.500 342 30.500 340 28.500 330C26 316 25.500 302 29 294C31 291 34.500 291 35.500 293Z","c":"M146.2 4.4Q142.4 4.4 139.8 5.4Q137.2 6.4 134.8 8.8Q132.4 11.2 131.4 14.2Q130.4 17.2 130.2 21.6Q130 26 128.4 27.6Q126.8 29.2 127.6 33.4Q128.4 37.6 130.2 39Q132 40.4 132.8 43.2Q133.6 46 133.6 49.4Q133.6 52.8 132.4 55.4Q131.2 58 129.6 59.6Q128 61.2 122.8 63.2Q117.6 65.2 105.6 67.2Q93.6 69.2 91.2 70.4Q88.8 71.6 86.4 73.8Q84 76 72.4 94.6Q60.8 113.2 54.2 119.8Q47.6 126.4 43.2 132.8Q38.8 139.2 31.2 148.2Q23.6 157.2 20.6 162.8Q17.6 168.4 15.8 176Q14 183.6 14.6 184Q15.2 184.4 17.2 183.2Q19.2 182 20 181Q20.8 180 21.4 177.8Q22 175.6 23.8 175.2Q25.6 174.8 26.2 174.2Q26.8 173.6 27 170.6Q27.2 167.6 29.4 165.2Q31.6 162.8 33.8 162.2Q36 161.6 38 163.2Q40 164.8 41 164.6Q42 164.4 41.8 162.8Q41.6 161.2 39.6 157.6Q37.6 154 38.2 153.2Q38.8 152.4 49.8 146.6Q60.8 140.8 68.4 132.6Q76 124.4 83 118.8Q90 113.2 94 107.4Q98 101.6 98.8 101.4Q99.6 101.2 100.2 101.8Q100.8 102.4 102 107Q103.2 111.6 106.4 116.8Q109.6 122 112 127.2Q114.4 132.4 115.2 136.4Q116 140.4 114.8 146Q113.6 151.6 113.2 157.8Q112.8 164 111.6 169.2Q110.4 174.4 110 180.6Q109.6 186.8 106.2 196.8Q102.8 206.8 102.2 211.6Q101.6 216.4 101.6 224.4Q101.6 232.4 103 240.8Q104.4 249.2 104.8 257Q105.2 264.8 103.2 275.2Q101.2 285.6 98.6 292.6Q96 299.6 95 304.8Q94 310 93.8 319.6Q93.6 329.2 94.8 349Q96 368.8 94.6 378Q93.2 387.2 91.6 390.8Q90 394.4 91.8 395.8Q93.6 397.2 100.8 397.2Q108 397.2 109.2 396.6Q110.4 396 111 394.6Q111.6 393.2 110 389.2Q108.4 385.2 107.6 379.6Q106.8 374 107.2 367.6Q107.6 361.2 109.8 353.2Q112 345.2 116 333.8Q120 322.4 121.2 307.4Q122.4 292.4 131.4 266.2Q140.4 240 141.8 223.2Q143.2 206.4 143.8 205.4Q144.4 204.4 145.8 204.2Q147.2 204 148.2 205.2Q149.2 206.4 150.6 223.2Q152 240 160.6 264.8Q169.2 289.6 170 293Q170.8 296.4 171.4 308.6Q172 320.8 178.4 341Q184.8 361.2 185.2 367.4Q185.6 373.6 184.8 379.2Q184 384.8 182.4 388.2Q180.8 391.6 181 393.2Q181.2 394.8 183 396Q184.8 397.2 192 397.2Q199.2 397.2 200.6 396.2Q202 395.2 202.2 394.4Q202.4 393.6 200.8 390.4Q199.2 387.2 197.8 378.2Q196.4 369.2 197.6 349.2Q198.8 329.2 198.8 321.8Q198.8 314.4 197.6 307Q196.4 299.6 193.8 292.6Q191.2 285.6 189.2 275.2Q187.2 264.8 187.2 260.4Q187.2 256 189 244.2Q190.8 232.4 190.8 224.6Q190.8 216.8 190.2 211.8Q189.6 206.8 186.2 197Q182.8 187.2 182.4 180.8Q182 174.4 180.8 169.4Q179.6 164.4 179.2 158.2Q178.8 152 177.6 146.4Q176.4 140.8 177 137Q177.6 133.2 183.6 121.8Q189.6 110.4 190.6 106.4Q191.6 102.4 192.2 101.8Q192.8 101.2 193.6 101.4Q194.4 101.6 198.2 107.2Q202 112.8 209 118.4Q216 124 223.8 132.4Q231.6 140.8 234 142.4Q236.4 144 242.8 146.8Q249.2 149.6 252 151.6Q254.8 153.6 252.8 157.4Q250.8 161.2 250.8 163Q250.8 164.8 252.2 164.6Q253.6 164.4 255 163Q256.4 161.6 258 161.8Q259.6 162 262 164.2Q264.4 166.4 265 170Q265.6 173.6 266.2 174.2Q266.8 174.8 268.6 175.2Q270.4 175.6 271.2 178.2Q272 180.8 274.6 182.6Q277.2 184.4 277.8 183.4Q278.4 182.4 276.6 175.4Q274.8 168.4 272 163.2Q269.2 158 261.4 148.6Q253.6 139.2 249.2 132.8Q244.8 126.4 238.2 119.8Q231.6 113.2 229.8 110.8Q228 108.4 218 92Q208 75.6 205.8 73.6Q203.6 71.6 200.8 70.2Q198 68.8 186.6 67Q175.2 65.2 171.6 64Q168 62.8 165.2 61.2Q162.4 59.6 160.8 57Q159.2 54.4 159 50.2Q158.8 46 159.8 42.8Q160.8 39.6 162.4 38.6Q164 37.6 164.8 33.4Q165.6 29.2 164 27.6Q162.4 26 161.8 20.2Q161.2 14.4 160 12Q158.8 9.6 157 8Q155.2 6.4 152.6 5.4Q150 4.4 146.2 4.4Z"}};
/* métadonnées minimales des exercices de data.js, pour fonctionner avant le chargement à la demande de catalogue.js */
if (typeof EX !== 'undefined') (() => {
  const s = ["Poids d’un seul haltère, pas des deux","Charge totale, barre comprise","Disques posés de chaque côté (par côté), machine non comprise","Charge indiquée par la machine","Poids de l’haltère","Charge indiquée sur la pile, pour chaque poulie","Aide donnée par la machine : plus elle est grande, plus c’est facile","Charge indiquée sur la pile de la poulie","Lest ajouté au poids du corps. 0 = sans lest"];
  const dc = new Set(["couche_md","hack","incline_md","incline_sm","mollets_as","ohp_md","ohp_sm","pendulum","presse","squat_sm"]);
  const ct = { bulgares:"un_cote",couche_h:"libre",couche_md:"libre",curl:"libre",fentes:"un_cote",frontales:"libre",incline_h:"libre",incline_md:"libre",laterales:"libre",legcurl:"libre",legcurl_as:"libre",legext:"libre",mollets_de:"libre",ohp_h:"libre",ohp_hd:"libre",ohp_md:"libre",presse:"libre",presse_m:"libre" };
  const sc = { bulgares:0,couche:1,couche_h:0,couche_md:2,couche_mp:3,curl:0,deadlift:1,fentes:0,frontales:0,goblet:4,hack:2,hip_thrust:1,incline:1,incline_h:0,incline_md:2,incline_mp:3,incline_po:5,incline_sm:2,laterales:0,legcurl:3,legcurl_as:3,legext:3,mollets:1,mollets_as:2,mollets_de:3,neut_ass:6,neut_lat:7,neutres:8,ohp:1,ohp_ar:0,ohp_ba:1,ohp_h:0,ohp_hd:0,ohp_md:2,ohp_mp:3,ohp_sm:2,oiseau:0,pendulum:2,presse:2,presse_m:3,rdl:0,rdlbarre:1,row:1,squat:1,squat_sm:2,tirage_h:7,tirage_h_large:7,tract_ass:6,tract_lat:7,tractions:8,upright:0,uprightpenche:0 };
  for (const [id, e] of Object.entries(EX)) {
    if (!TRAVAIL[id]) continue;
    e.a = 1; e.f = TRAVAIL[id].p; e.v1 = 1;
    if (dc.has(id)) e.c = 'disques_cote';
    if (ct[id]) e.ct = ct[id];
    if (id in sc) e.sens = s[sc[id]];
  }
})();
if (typeof module !== 'undefined') module.exports = { MUSCLES, TRAVAIL, TIRE, CORPS };
