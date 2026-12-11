/* MHTri Database - offline Monster Hunter Tri (PAL, RMHP08) database with the look of the
   Gathering Hall Studios apps (MHGU Database). Plain JS, no dependencies, works from file://. */
'use strict';
const DB = window.DB;
const LANGS = Object.keys(DB.langs);

// ---------------------------------------------------------------- UI strings
const UI = {
  it: {
    app: 'MHTri Database', monsters: 'Mostri', weapons: 'Armi', armor: 'Armature', items: 'Oggetti', decos: 'Gioielli', skills: 'Abilità',
    settings: 'Impostazioni', about: 'Informazioni', other: 'Altro', search: 'Cerca', noResults: 'Nessun risultato',
    summary: 'Riepilogo', damage: 'Danni', lr: 'Basso rango', hr: 'Alto rango', status: 'Stati', traps: 'Trappole', breaks: 'Parti rompibili',
    hp: 'HP', hpBase: 'HP base', hpVillage: 'Villaggio', hpCity: 'Città', part: 'Parte', cut: 'Taglio', impact: 'Impatto', shot: 'Proiettili', ko: 'KO',
    stun: 'Stordimento', exhaust: 'Sfinimento', immune: 'Immune', initial: 'Soglia', increase: 'Aumento', max: 'Massimo', duration: 'Durata', decay: 'Calo',
    pit: 'Trappola a fossa', shock: 'Trappola shock', normal: 'Normale', enraged: 'Furia', tired: 'Sfinito', attempt: 'Cattura',
    brk: 'si rompe', sev: 'si taglia', noData: 'Nessun dato', poisonDmg: 'danni totali',
    materials: 'Materiali', chance: 'Prob. stimata', chanceNote: 'Probabilità stimata di ottenere il materiale in una caccia (intaglio, cattura, rotture e ricompense), dai dati del disco.',
    attack: 'Attacco', affinity: 'Affinità', element: 'Elemento', sharpness: 'Affilatura', sharpUp: 'con Affilatura +1', slots: 'Spazi', rarity: 'Rarità', phial: 'Fiala',
    defense: 'Difesa', gender: 'Sesso', male: 'Maschio', female: 'Femmina', both: 'Entrambi', class: 'Classe', blade: 'Spadaccino', gun: 'Artigliere', bothCls: 'Entrambe',
    create: 'Creazione', upgrade: 'Potenziamento', upgradesFrom: 'Deriva da', upgradesTo: 'Si potenzia in', capacity: 'Capacità', levels: 'Livelli',
    level: 'Livello', usedIn: 'Usato per', source: 'Si ottiene da', activations: 'Attivazioni', armorPieces: 'Pezzi d\'armatura', points: 'Punti',
    hidden: 'nascosto (serve Risveglio)', none: 'Nessuno', language: 'Lingua', all: 'Tutti', set: 'Set', pieces: 'pezzi',
    g_m: 'Materiali di mostri', g_gen: 'Minerali e raccolta', g_oth: 'Altri oggetti', g_coin: 'Monete e ticket', elders: 'Draghi anziani',
    ph: ['', 'Potere', 'Elemento', 'Paralisi', 'Drago'], st: ['', 'Veleno', 'Paralisi', 'Sonno'],
    sh: ['Rosso', 'Arancione', 'Giallo', 'Verde', 'Blu', 'Bianco'], sec: 's', every: 'ogni',
    aboutText: 'Database non ufficiale e offline di Monster Hunter Tri (Wii, versione europea RMHP08). Tutti i valori vengono dai file del disco PAL, letti con l\'aiuto della decompilazione della comunità.',
    styleText: 'Aspetto e organizzazione delle schermate ripresi dalle app di Gathering Hall Studios (MHGU Database, MHWorld Database), progetti open source con licenza MIT.',
    legal: 'Progetto amatoriale, non affiliato a Capcom. Monster Hunter, i nomi, le icone e le immagini dei mostri sono © CAPCOM.',
    dataVer: 'Dati generati il',
    recoil: 'Rinculo', deviation: 'Deviazione', devDir: ['', 'Sinistra', 'Destra', 'Entrambe'], devLv: ['lieve', 'forte'],
    asb: 'Costruttore set', newSet: 'Nuovo set', asbEmpty: 'Nessun set. Tocca + per crearne uno.', equipment: 'Equipaggiamento', weapon: 'Arma', talisman: 'Talismano', addDeco: 'Aggiungi gioiello', freeSlots: 'Spazi liberi', choose: 'Tocca per scegliere', torsoNote: 'Ogni pezzo con Busto su ripete i punti del pettorale e dei suoi gioielli.',
    combos: 'Combinazioni', comboNote: 'Probabilità di riuscita senza abilità né libri delle combinazioni; quantità ottenuta per combinazione.',
    locations: 'Luoghi', points: 'punti', point: 'Punto', table: 'Tabella', gathering: 'Raccolta', gatherNote: "Punti di raccolta della mappa con le probabilità di ogni oggetto. Il disco ha due tabelle per mappa; in quale area si trovi ogni punto e quale tabella usi ciascuna quest non è ancora stato decodificato.",
    large: 'Grandi', small: 'Piccoli', wishlists: 'Liste desideri', wishlist: 'Lista', newWishlist: 'Nuova lista', addToWishlist: 'Aggiungi alla lista', addedTo: 'Aggiunto a', cancel: 'Annulla', del: 'Elimina', wlItems: 'Contenuto', wishEmpty: 'Nessuna lista. Tocca + per crearne una.', wishHint: 'Aggiungi armi, armature e gioielli con il segnalibro in alto nella loro scheda.', ownedNote: 'Tocca + e − per segnare quanti materiali hai già.',
    weight: 'Peso', reload: 'Ricarica', range: 'Gittata',
    quests: 'Quest', village: 'Villaggio', city: 'Città', arena: 'Arena', goal: 'Obiettivo', subquest: 'Sottoquest', fee: 'Costo', rewardZ: 'Premio', time: 'Tempo', minutes: 'min', location: 'Luogo', client: 'Cliente', hrp: 'Punti GR', faint: 'Penalità svenimento', failCond: 'Fallimento', mainRewards: 'Ricompense principali', subRewards: 'Ricompense sottoquest', questOf: 'Quest',
    carveBody: 'Intaglio corpo', carveTail: 'Intaglio coda', carveOther: 'Altro intaglio', carves: 'intagli', carve1: 'intaglio', shiny: 'Oggetto luccicante', capture: 'Cattura', breakOf: 'Rottura:', questReward: 'Ricompense quest', carry: 'Max', buy: 'Acquisto', sell: 'Vendita', g_ammo: 'Munizioni',
  },
  en: {
    app: 'MHTri Database', monsters: 'Monsters', weapons: 'Weapons', armor: 'Armor', items: 'Items', decos: 'Decorations', skills: 'Skills',
    settings: 'Settings', about: 'About', other: 'Other', search: 'Search', noResults: 'No results',
    summary: 'Summary', damage: 'Damage', lr: 'Low Rank', hr: 'High Rank', status: 'Status', traps: 'Traps', breaks: 'Breakable parts',
    hp: 'HP', hpBase: 'Base HP', hpVillage: 'Village', hpCity: 'City', part: 'Part', cut: 'Cut', impact: 'Impact', shot: 'Shot', ko: 'KO',
    stun: 'Stun', exhaust: 'Exhaust', immune: 'Immune', initial: 'Initial', increase: 'Increase', max: 'Max', duration: 'Duration', decay: 'Decay',
    pit: 'Pitfall Trap', shock: 'Shock Trap', normal: 'Normal', enraged: 'Enraged', tired: 'Exhausted', attempt: 'Capture',
    brk: 'breakable', sev: 'severable', noData: 'No data', poisonDmg: 'total damage',
    materials: 'Materials', chance: 'Est. chance', chanceNote: 'Estimated chance to get the material from one hunt (carves, capture, breaks and rewards), from the disc data.',
    attack: 'Attack', affinity: 'Affinity', element: 'Element', sharpness: 'Sharpness', sharpUp: 'with Sharpness +1', slots: 'Slots', rarity: 'Rarity', phial: 'Phial',
    defense: 'Defense', gender: 'Gender', male: 'Male', female: 'Female', both: 'Both', class: 'Class', blade: 'Blademaster', gun: 'Gunner', bothCls: 'Both',
    create: 'Create', upgrade: 'Upgrade', upgradesFrom: 'Upgrades from', upgradesTo: 'Upgrades into', capacity: 'Capacity', levels: 'Levels',
    level: 'Level', usedIn: 'Used in', source: 'Obtained from', activations: 'Activations', armorPieces: 'Armor pieces', points: 'Points',
    hidden: 'hidden (needs Awaken)', none: 'None', language: 'Language', all: 'All', set: 'Set', pieces: 'pieces',
    g_m: 'Monster materials', g_gen: 'Ores and gathering', g_oth: 'Other items', g_coin: 'Coins and tickets', elders: 'Elder Dragons',
    ph: ['', 'Power', 'Element', 'Paralysis', 'Dragon'], st: ['', 'Poison', 'Paralysis', 'Sleep'],
    sh: ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'White'], sec: 's', every: 'every',
    aboutText: 'Unofficial offline database for Monster Hunter Tri (Wii, European release RMHP08). Every value comes from the PAL disc files, read with help from the community decompilation.',
    styleText: 'Look and screen layout follow the Gathering Hall Studios apps (MHGU Database, MHWorld Database), open source projects under the MIT license.',
    legal: 'Fan project, not affiliated with Capcom. Monster Hunter and the monster names, icons and images are © CAPCOM.',
    dataVer: 'Data built on',
    recoil: 'Recoil', deviation: 'Deviation', devDir: ['', 'Left', 'Right', 'Both'], devLv: ['slight', 'strong'],
    asb: 'Armor Set Builder', newSet: 'New set', asbEmpty: 'No sets yet. Tap + to create one.', equipment: 'Equipment', weapon: 'Weapon', talisman: 'Talisman', addDeco: 'Add decoration', freeSlots: 'Free slots', choose: 'Tap to choose', torsoNote: 'Each Torso Up piece repeats the points of the chest and its decorations.',
    combos: 'Combining', comboNote: 'Success rate without skills or Combo Books; quantity made per combination.',
    locations: 'Locations', points: 'points', point: 'Point', table: 'Table', gathering: 'Gathering', gatherNote: "Gathering points of the map with the chance of each item. The disc has two tables per map; which area each point is in, and which table each quest uses, is not decoded yet.",
    large: 'Large', small: 'Small', wishlists: 'Wishlists', wishlist: 'Wishlist', newWishlist: 'New wishlist', addToWishlist: 'Add to wishlist', addedTo: 'Added to', cancel: 'Cancel', del: 'Delete', wlItems: 'Items', wishEmpty: 'No wishlists yet. Tap + to create one.', wishHint: 'Add weapons, armor and decorations with the bookmark button on their page.', ownedNote: 'Tap + and − to track how many materials you already have.',
    weight: 'Weight', reload: 'Reload', range: 'Range',
    quests: 'Quests', village: 'Village', city: 'City', arena: 'Arena', goal: 'Goal', subquest: 'Subquest', fee: 'Fee', rewardZ: 'Reward', time: 'Time', minutes: 'min', location: 'Location', client: 'Client', hrp: 'HRP', faint: 'Faint penalty', failCond: 'Failure', mainRewards: 'Main rewards', subRewards: 'Subquest rewards', questOf: 'Quest',
    carveBody: 'Body carve', carveTail: 'Tail carve', carveOther: 'Other carve', carves: 'carves', carve1: 'carve', shiny: 'Shiny drop', capture: 'Capture', breakOf: 'Break:', questReward: 'Quest rewards', carry: 'Carry', buy: 'Buy', sell: 'Sell', g_ammo: 'Ammo',
  },
  fr: {
    app: 'MHTri Database', monsters: 'Monstres', weapons: 'Armes', armor: 'Armures', items: 'Objets', decos: 'Joyaux', skills: 'Talents',
    settings: 'Paramètres', about: 'À propos', other: 'Autre', search: 'Rechercher', noResults: 'Aucun résultat',
    summary: 'Résumé', damage: 'Dégâts', lr: 'Rang inférieur', hr: 'Rang supérieur', status: 'États', traps: 'Pièges', breaks: 'Parties destructibles',
    hp: 'PV', hpBase: 'PV de base', hpVillage: 'Village', hpCity: 'Ville', part: 'Partie', cut: 'Tranchant', impact: 'Contondant', shot: 'Munitions', ko: 'KO',
    stun: 'Étourdissement', exhaust: 'Épuisement', immune: 'Immunisé', initial: 'Seuil', increase: 'Hausse', max: 'Max', duration: 'Durée', decay: 'Baisse',
    pit: 'Piège-trappe', shock: 'Piège électrique', normal: 'Normal', enraged: 'Enragé', tired: 'Épuisé', attempt: 'Capture',
    brk: 'destructible', sev: 'tranchable', noData: 'Aucune donnée', poisonDmg: 'dégâts totaux',
    materials: 'Matériaux', chance: 'Prob. estimée', chanceNote: 'Probabilité estimée d\'obtenir le matériau en une chasse (découpes, capture, destructions et récompenses), d\'après les données du disque.',
    attack: 'Attaque', affinity: 'Affinité', element: 'Élément', sharpness: 'Tranchant', sharpUp: 'avec Tranchant +1', slots: 'Fentes', rarity: 'Rareté', phial: 'Fiole',
    defense: 'Défense', gender: 'Sexe', male: 'Homme', female: 'Femme', both: 'Les deux', class: 'Classe', blade: 'Épéiste', gun: 'Artilleur', bothCls: 'Les deux',
    create: 'Fabrication', upgrade: 'Amélioration', upgradesFrom: 'Amélioré depuis', upgradesTo: 'S\'améliore en', capacity: 'Capacité', levels: 'Niveaux',
    level: 'Niveau', usedIn: 'Utilisé pour', source: 'Obtenu sur', activations: 'Activations', armorPieces: 'Pièces d\'armure', points: 'Points',
    hidden: 'caché (Éveil requis)', none: 'Aucun', language: 'Langue', all: 'Tous', set: 'Ensemble', pieces: 'pièces',
    g_m: 'Matériaux de monstres', g_gen: 'Minerais et cueillette', g_oth: 'Autres objets', g_coin: 'Pièces et tickets', elders: 'Dragons anciens',
    ph: ['', 'Puissance', 'Élément', 'Paralysie', 'Dragon'], st: ['', 'Poison', 'Paralysie', 'Sommeil'],
    sh: ['Rouge', 'Orange', 'Jaune', 'Vert', 'Bleu', 'Blanc'], sec: 's', every: 'toutes les',
    aboutText: 'Base de données non officielle et hors ligne de Monster Hunter Tri (Wii, version européenne RMHP08). Toutes les valeurs viennent des fichiers du disque PAL.',
    styleText: 'Apparence et organisation des écrans reprises des applications Gathering Hall Studios (MHGU Database, MHWorld Database), projets libres sous licence MIT.',
    legal: 'Projet de fan, non affilié à Capcom. Monster Hunter et les noms, icônes et images des monstres sont © CAPCOM.',
    dataVer: 'Données générées le',
    recoil: 'Recul', deviation: 'Déviation', devDir: ['', 'Gauche', 'Droite', 'Les deux'], devLv: ['légère', 'forte'],
    asb: 'Créateur d\'ensemble', newSet: 'Nouvel ensemble', asbEmpty: 'Aucun ensemble. Touchez + pour en créer un.', equipment: 'Équipement', weapon: 'Arme', talisman: 'Talisman', addDeco: 'Ajouter un joyau', freeSlots: 'Fentes libres', choose: 'Touchez pour choisir', torsoNote: 'Chaque pièce avec Torse+ répète les points du buste et de ses joyaux.',
    combos: 'Combinaisons', comboNote: 'Taux de réussite sans talents ni livres de combinaison ; quantité obtenue par combinaison.',
    locations: 'Lieux', points: 'points', point: 'Point', table: 'Table', gathering: 'Récolte', gatherNote: "Points de récolte de la carte avec la probabilité de chaque objet. Le disque a deux tables par carte ; la zone de chaque point et la table utilisée par chaque quête ne sont pas encore décodées.",
    large: 'Grands', small: 'Petits', wishlists: 'Listes de souhaits', wishlist: 'Liste', newWishlist: 'Nouvelle liste', addToWishlist: 'Ajouter à la liste', addedTo: 'Ajouté à', cancel: 'Annuler', del: 'Supprimer', wlItems: 'Contenu', wishEmpty: 'Aucune liste. Touchez + pour en créer une.', wishHint: 'Ajoutez armes, armures et joyaux avec le signet en haut de leur page.', ownedNote: 'Touchez + et − pour noter les matériaux que vous avez déjà.',
    weight: 'Poids', reload: 'Rechargement', range: 'Portée',
    quests: 'Quêtes', village: 'Village', city: 'Ville', arena: 'Arène', goal: 'Objectif', subquest: 'Sous-quête', fee: 'Coût', rewardZ: 'Prime', time: 'Temps', minutes: 'min', location: 'Lieu', client: 'Client', hrp: 'Points RC', faint: 'Pénalité KO', failCond: 'Échec', mainRewards: 'Récompenses principales', subRewards: 'Récompenses de sous-quête', questOf: 'Quête',
    carveBody: 'Découpe corps', carveTail: 'Découpe queue', carveOther: 'Autre découpe', carves: 'découpes', carve1: 'découpe', shiny: 'Objet brillant', capture: 'Capture', breakOf: 'Destruction :', questReward: 'Récompenses de quête', carry: 'Max', buy: 'Achat', sell: 'Vente', g_ammo: 'Munitions',
  },
  es: {
    app: 'MHTri Database', monsters: 'Monstruos', weapons: 'Armas', armor: 'Armaduras', items: 'Objetos', decos: 'Joyas', skills: 'Habilidades',
    settings: 'Ajustes', about: 'Acerca de', other: 'Otros', search: 'Buscar', noResults: 'Sin resultados',
    summary: 'Resumen', damage: 'Daño', lr: 'Rango bajo', hr: 'Rango alto', status: 'Estados', traps: 'Trampas', breaks: 'Partes rompibles',
    hp: 'PS', hpBase: 'PS base', hpVillage: 'Aldea', hpCity: 'Ciudad', part: 'Parte', cut: 'Corte', impact: 'Impacto', shot: 'Munición', ko: 'KO',
    stun: 'Aturdimiento', exhaust: 'Agotamiento', immune: 'Inmune', initial: 'Umbral', increase: 'Aumento', max: 'Máx.', duration: 'Duración', decay: 'Bajada',
    pit: 'Trampa de foso', shock: 'Trampa eléctrica', normal: 'Normal', enraged: 'Furia', tired: 'Agotado', attempt: 'Captura',
    brk: 'rompible', sev: 'cortable', noData: 'Sin datos', poisonDmg: 'daño total',
    materials: 'Materiales', chance: 'Prob. estimada', chanceNote: 'Probabilidad estimada de conseguir el material en una caza (despieces, captura, roturas y recompensas), según los datos del disco.',
    attack: 'Ataque', affinity: 'Afinidad', element: 'Elemento', sharpness: 'Filo', sharpUp: 'con Filo +1', slots: 'Ranuras', rarity: 'Rareza', phial: 'Vial',
    defense: 'Defensa', gender: 'Sexo', male: 'Hombre', female: 'Mujer', both: 'Ambos', class: 'Clase', blade: 'Espadachín', gun: 'Artillero', bothCls: 'Ambas',
    create: 'Fabricar', upgrade: 'Mejorar', upgradesFrom: 'Mejora de', upgradesTo: 'Se mejora a', capacity: 'Capacidad', levels: 'Niveles',
    level: 'Nivel', usedIn: 'Se usa en', source: 'Se obtiene de', activations: 'Activaciones', armorPieces: 'Piezas de armadura', points: 'Puntos',
    hidden: 'oculto (requiere Despertar)', none: 'Ninguno', language: 'Idioma', all: 'Todos', set: 'Conjunto', pieces: 'piezas',
    g_m: 'Materiales de monstruos', g_gen: 'Minerales y recolección', g_oth: 'Otros objetos', g_coin: 'Monedas y tickets', elders: 'Dragones ancianos',
    ph: ['', 'Fuerza', 'Elemento', 'Parálisis', 'Dragón'], st: ['', 'Veneno', 'Parálisis', 'Sueño'],
    sh: ['Rojo', 'Naranja', 'Amarillo', 'Verde', 'Azul', 'Blanco'], sec: 's', every: 'cada',
    aboutText: 'Base de datos no oficial y sin conexión de Monster Hunter Tri (Wii, versión europea RMHP08). Todos los valores vienen de los archivos del disco PAL.',
    styleText: 'Aspecto y organización de las pantallas tomados de las apps de Gathering Hall Studios (MHGU Database, MHWorld Database), proyectos libres con licencia MIT.',
    legal: 'Proyecto de fans, no afiliado a Capcom. Monster Hunter y los nombres, iconos e imágenes de los monstruos son © CAPCOM.',
    dataVer: 'Datos generados el',
    recoil: 'Retroceso', deviation: 'Desviación', devDir: ['', 'Izquierda', 'Derecha', 'Ambas'], devLv: ['leve', 'fuerte'],
    asb: 'Creador de conjuntos', newSet: 'Nuevo conjunto', asbEmpty: 'No hay conjuntos. Toca + para crear uno.', equipment: 'Equipo', weapon: 'Arma', talisman: 'Talismán', addDeco: 'Añadir joya', freeSlots: 'Ranuras libres', choose: 'Toca para elegir', torsoNote: 'Cada pieza con Torso+ repite los puntos del pecho y de sus joyas.',
    combos: 'Combinaciones', comboNote: 'Probabilidad de éxito sin habilidades ni libros de combinación; cantidad obtenida por combinación.',
    locations: 'Lugares', points: 'puntos', point: 'Punto', table: 'Tabla', gathering: 'Recolección', gatherNote: "Puntos de recolección del mapa con la probabilidad de cada objeto. El disco tiene dos tablas por mapa; aún no se ha descodificado en qué zona está cada punto ni qué tabla usa cada misión.",
    large: 'Grandes', small: 'Pequeños', wishlists: 'Listas de deseos', wishlist: 'Lista', newWishlist: 'Nueva lista', addToWishlist: 'Añadir a la lista', addedTo: 'Añadido a', cancel: 'Cancelar', del: 'Eliminar', wlItems: 'Contenido', wishEmpty: 'No hay listas. Toca + para crear una.', wishHint: 'Añade armas, armaduras y joyas con el marcador de arriba en su página.', ownedNote: 'Toca + y − para anotar los materiales que ya tienes.',
    weight: 'Peso', reload: 'Recarga', range: 'Alcance',
    quests: 'Misiones', village: 'Aldea', city: 'Ciudad', arena: 'Arena', goal: 'Objetivo', subquest: 'Submisión', fee: 'Coste', rewardZ: 'Recompensa', time: 'Tiempo', minutes: 'min', location: 'Lugar', client: 'Cliente', hrp: 'Puntos RC', faint: 'Penalización', failCond: 'Fracaso', mainRewards: 'Recompensas principales', subRewards: 'Recompensas de submisión', questOf: 'Misión',
    carveBody: 'Despiece cuerpo', carveTail: 'Despiece cola', carveOther: 'Otro despiece', carves: 'despieces', carve1: 'despiece', shiny: 'Objeto brillante', capture: 'Captura', breakOf: 'Rotura:', questReward: 'Recompensas de misión', carry: 'Máx.', buy: 'Compra', sell: 'Venta', g_ammo: 'Munición',
  },
  de: {
    app: 'MHTri Database', monsters: 'Monster', weapons: 'Waffen', armor: 'Rüstungen', items: 'Gegenstände', decos: 'Juwelen', skills: 'Fähigkeiten',
    settings: 'Einstellungen', about: 'Info', other: 'Sonstiges', search: 'Suchen', noResults: 'Keine Ergebnisse',
    summary: 'Übersicht', damage: 'Schaden', lr: 'Niedriger Rang', hr: 'Hoher Rang', status: 'Zustände', traps: 'Fallen', breaks: 'Zerstörbare Teile',
    hp: 'LP', hpBase: 'Basis-LP', hpVillage: 'Dorf', hpCity: 'Stadt', part: 'Teil', cut: 'Schnitt', impact: 'Stumpf', shot: 'Munition', ko: 'KO',
    stun: 'Betäubung', exhaust: 'Erschöpfung', immune: 'Immun', initial: 'Schwelle', increase: 'Anstieg', max: 'Max.', duration: 'Dauer', decay: 'Abbau',
    pit: 'Fallgrube', shock: 'Schockfalle', normal: 'Normal', enraged: 'Wütend', tired: 'Erschöpft', attempt: 'Fang',
    brk: 'zerstörbar', sev: 'abtrennbar', noData: 'Keine Daten', poisonDmg: 'Gesamtschaden',
    materials: 'Materialien', chance: 'Gesch. Chance', chanceNote: 'Geschätzte Chance, das Material bei einer Jagd zu erhalten (Schnitzen, Fang, Zerstörung und Belohnungen), aus den Disc-Daten.',
    attack: 'Angriff', affinity: 'Affinität', element: 'Element', sharpness: 'Schärfe', sharpUp: 'mit Schärfe +1', slots: 'Slots', rarity: 'Seltenheit', phial: 'Phiole',
    defense: 'Verteid.', gender: 'Geschlecht', male: 'Mann', female: 'Frau', both: 'Beide', class: 'Klasse', blade: 'Klingenmeister', gun: 'Schütze', bothCls: 'Beide',
    create: 'Herstellen', upgrade: 'Verbessern', upgradesFrom: 'Verbessert aus', upgradesTo: 'Verbessert zu', capacity: 'Kapazität', levels: 'Stufen',
    level: 'Stufe', usedIn: 'Verwendet für', source: 'Erhältlich von', activations: 'Aktivierungen', armorPieces: 'Rüstungsteile', points: 'Punkte',
    hidden: 'versteckt (Erwachen nötig)', none: 'Keins', language: 'Sprache', all: 'Alle', set: 'Set', pieces: 'Teile',
    g_m: 'Monstermaterialien', g_gen: 'Erze und Sammeln', g_oth: 'Andere Gegenstände', g_coin: 'Münzen und Tickets', elders: 'Ältere Drachen',
    ph: ['', 'Kraft', 'Element', 'Lähmung', 'Drache'], st: ['', 'Gift', 'Lähmung', 'Schlaf'],
    sh: ['Rot', 'Orange', 'Gelb', 'Grün', 'Blau', 'Weiß'], sec: 's', every: 'alle',
    aboutText: 'Inoffizielle Offline-Datenbank für Monster Hunter Tri (Wii, europäische Version RMHP08). Alle Werte stammen aus den Dateien der PAL-Disc.',
    styleText: 'Aussehen und Aufbau der Bildschirme folgen den Apps von Gathering Hall Studios (MHGU Database, MHWorld Database), Open-Source-Projekte unter MIT-Lizenz.',
    legal: 'Fanprojekt, nicht mit Capcom verbunden. Monster Hunter sowie Namen, Symbole und Bilder der Monster sind © CAPCOM.',
    dataVer: 'Daten erstellt am',
    recoil: 'Rückstoß', deviation: 'Abweichung', devDir: ['', 'Links', 'Rechts', 'Beide'], devLv: ['leicht', 'stark'],
    asb: 'Set-Planer', newSet: 'Neues Set', asbEmpty: 'Keine Sets. Tippe auf +, um eines zu erstellen.', equipment: 'Ausrüstung', weapon: 'Waffe', talisman: 'Talisman', addDeco: 'Juwel hinzufügen', freeSlots: 'Freie Slots', choose: 'Zum Auswählen tippen', torsoNote: 'Jedes Teil mit Torso auf wiederholt die Punkte des Brustschutzes und seiner Juwelen.',
    combos: 'Kombinieren', comboNote: 'Erfolgschance ohne Fähigkeiten oder Kombi-Bücher; Menge pro Kombination.',
    locations: 'Gebiete', points: 'Punkte', point: 'Punkt', table: 'Tabelle', gathering: 'Sammeln', gatherNote: "Sammelpunkte der Karte mit der Chance jedes Gegenstands. Die Disc hat zwei Tabellen pro Karte; in welchem Gebiet jeder Punkt liegt und welche Tabelle eine Quest nutzt, ist noch nicht entschlüsselt.",
    large: 'Groß', small: 'Klein', wishlists: 'Wunschlisten', wishlist: 'Liste', newWishlist: 'Neue Liste', addToWishlist: 'Zur Wunschliste', addedTo: 'Hinzugefügt zu', cancel: 'Abbrechen', del: 'Löschen', wlItems: 'Inhalt', wishEmpty: 'Keine Listen. Tippe auf +, um eine zu erstellen.', wishHint: 'Füge Waffen, Rüstungen und Juwelen mit dem Lesezeichen oben auf ihrer Seite hinzu.', ownedNote: 'Tippe auf + und −, um vorhandene Materialien zu zählen.',
    weight: 'Gewicht', reload: 'Nachladen', range: 'Reichweite',
    quests: 'Quests', village: 'Dorf', city: 'Stadt', arena: 'Arena', goal: 'Ziel', subquest: 'Nebenquest', fee: 'Gebühr', rewardZ: 'Belohnung', time: 'Zeit', minutes: 'Min.', location: 'Ort', client: 'Auftraggeber', hrp: 'JR-Punkte', faint: 'Abzug bei Ohnmacht', failCond: 'Fehlschlag', mainRewards: 'Hauptbelohnungen', subRewards: 'Nebenquest-Belohnungen', questOf: 'Quest',
    carveBody: 'Körper schnitzen', carveTail: 'Schwanz schnitzen', carveOther: 'Weiteres Schnitzen', carves: 'Schnitzvorgänge', carve1: 'Schnitzvorgang', shiny: 'Glänzendes Objekt', capture: 'Fang', breakOf: 'Zerstört:', questReward: 'Quest-Belohnungen', carry: 'Max.', buy: 'Kauf', sell: 'Verkauf', g_ammo: 'Munition',
  },
};

// ---------------------------------------------------------------- state & helpers
let lang = localStorage.getItem('mhtri-db-lang');
if (!LANGS.includes(lang)) lang = (navigator.language || 'it').slice(0, 2);
if (!LANGS.includes(lang)) lang = 'en';
let T = UI[lang];
const N = o => (o && typeof o === 'object') ? (o[lang] ?? o.en ?? Object.values(o)[0]) : (o ?? '');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fmt = n => n.toLocaleString({ it: 'it-IT', en: 'en-GB', fr: 'fr-FR', es: 'es-ES', de: 'de-DE' }[lang]);
const sec = f => { const x = f / 30; return (Number.isInteger(x) ? x : +x.toFixed(1)).toLocaleString(lang) + ' ' + T.sec; };
const pct = p => (p >= 0.995 ? '≈100' : Math.round(p * 100)) + '%';
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

const P = { // Material Design icon paths (Apache 2.0) + MDI sword
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  chev: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  expand: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
  sword: 'M6.92 5H5l9 9 1-.94m4.96 6.06l-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.02.01 1.41z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  bag: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z',
  gem: 'M6 3h12l4 6-10 12L2 9z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  gun: 'M7 5h14v4h-2v2h-3l-1 3h-3l-1 4H6l1-4H4v-3l3-2V5z',
  map: 'M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z',
  combo: 'M7 2v11h3v9l7-12h-4l4-8z',
  build: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  bookmarkAdd: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm-2 8h-2v2h-2v-2H9V9h2V7h2v2h2v2z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  del: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  quest: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
};
const svg = (p, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path d="${P[p]}"/></svg>`;

// item icons: cells of the in-game grayscale atlas tinted with the item color, as the game draws them
const ICON_CACHE = new Map();
const ATLAS = DB.itemIcons ? Object.assign(new Image(), { src: DB.itemIcons.atlas }) : null;
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
// col: item color index, or a CSS color string (equipment tinted by rarity)
function iconURL(ic, col) {
  const key = ic + ':' + col;
  if (ICON_CACHE.has(key)) return ICON_CACHE.get(key);
  if (!ATLAS || !ATLAS.complete || !ATLAS.naturalWidth) return null;
  const { cell: C, cols } = DB.itemIcons;
  const colors = typeof col === 'string' ? { [col]: col } : DB.itemIcons.colors;
  const cv = document.createElement('canvas'); cv.width = cv.height = C;
  const g = cv.getContext('2d');
  const sx = (ic % cols) * C, sy = Math.floor(ic / cols) * C;
  g.drawImage(ATLAS, sx, sy, C, C, 0, 0, C, C);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = colors[col] || '#ffffff'; g.fillRect(0, 0, C, C);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(ATLAS, sx, sy, C, C, 0, 0, C, C);
  const url = cv.toDataURL();
  ICON_CACHE.set(key, url);
  return url;
}
function paintIcons(root = document) {
  root.querySelectorAll('img[data-ic]').forEach(img => { const [a, b] = img.dataset.ic.split(':'); const u = iconURL(+a, b.startsWith('#') ? b : +b); if (u) { img.src = u; img.removeAttribute('data-ic'); } });
}
// equipment icons (cells of the same atlas) tinted with the MHGU Database rarity colors rare_1..rare_11
const EQ_CELL = { GS: 82, LS: 83, SnS: 81, Hammer: 85, Lance: 84, SwAxe: 89, Frame: 97, Barrel: 98, Stock: 99, Helm: 90, Body: 91, Arm: 92, Waist: 93, Leg: 94, talisman: 80 };
const RARE = ['#757575', '#757575', '#B53BC6', '#FBD646', '#F287A2', '#57D284', '#90b0f8', '#FF3E56', '#9ACCFF', '#FF9A53', '#FF33FF', '#5834b8'];
const eqIcon = (kind, rar, cls = 'ic') => {
  if (!DB.itemIcons || EQ_CELL[kind] == null) return svg(KIND_ICON[kind] || 'shield', cls);
  const col = rar ? RARE[Math.min(11, rar)] : '#c8c8c8', u = iconURL(EQ_CELL[kind], col);
  return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${EQ_CELL[kind]}:${col}" alt="">`;
};
if (ATLAS) ATLAS.onload = () => paintIcons();
const itemIcon = (id, cls = 'ic') => {
  const it = DB.items[id];
  if (!it || it.ic == null) return `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path fill="#a0a0a0" d="${P.bag}"/></svg>`;
  const u = iconURL(it.ic, it.col);
  return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${it.ic}:${it.col}" alt="">`;
};
const KIND_ICON = { GS: 'sword', LS: 'sword', SnS: 'sword', Hammer: 'sword', Lance: 'sword', SwAxe: 'sword', Frame: 'gun', Barrel: 'gun', Stock: 'gun' };
const kindName = k => (DB.kinds[lang] || DB.kinds.it)[k];
const elName = i => DB.el[lang][i - 1];
const elIcon = i => `<img class="el-ic" src="${DB.elicon[2 + i]}" alt="">`; // elicon 3..7 = fire..dragon
const AILK = [null, 'poison', 'para', 'sleep'];

// ---------------------------------------------------------------- indexes
const MON = Object.fromEntries(DB.monsters.map(m => [m.id, m]));
const WEP = Object.fromEntries(DB.weapons.map(w => [w.id, w]));
const ARM = Object.fromEntries(DB.armor.map(a => [a.id, a]));
const SER = Object.fromEntries(DB.series.map(s => [s.id, s]));
const DEC = Object.fromEntries(DB.decos.map(d => [d.id, d]));
const ELDERS = [20, 24, 25];
// "used in": item id -> [{type, id, qty, how}]
const USED = {};
const addUse = (cr, type, id, how) => { if (cr) for (const [it, q] of Object.entries(cr)) (USED[it] = USED[it] || []).push({ type, id, q, how }); };
for (const w of DB.weapons) { addUse(w.cr, 'w', w.id, 'create'); addUse(w.up, 'w', w.id, 'upgrade'); }
for (const a of DB.armor) addUse(a.cr, 'a', a.id, 'create');
for (const d of DB.decos) addUse(d.cr, 'd', d.id, 'create');
const ARMOR_SER = {}; for (const s of DB.series) for (const p of s.p) ARMOR_SER[p] = s.id;

// ---------------------------------------------------------------- chrome: toolbar, drawer, tabs
const NAV = [
  ['monsters', 'mon'], ['weapons', 'sword'], ['armor', 'shield'], ...(DB.quests ? [['quests', 'quest']] : []), ['items', 'bag'], ...(DB.combos ? [['combos', 'combo']] : []), ...(DB.gathering ? [['locations', 'map']] : []), ['decos', 'gem'], ['skills', 'star'], ['asb', 'build'], ['wishlists', 'bookmark'],
  '-', ['settings', 'tune'], ['about', 'info'],
];
function drawerIcon(k) {
  if (k === 'mon') return `<img src="${MON[1].icon}" alt="">`;
  return svg(k);
}
function buildDrawer(active) {
  const lag = MON[15];
  $('#drawer-head').innerHTML = `${lag && lag.img ? `<img src="${lag.img}" alt="">` : ''}<div class="t"><b>${T.app}</b><span>Monster Hunter Tri · Wii</span></div>`;
  $('#drawer-items').innerHTML = NAV.map(x => x === '-' ? '<li class="sep"></li>' :
    `<li><a href="#/${x[0]}" class="${x[0] === active ? 'on' : ''}"><span class="di">${drawerIcon(x[1])}</span>${T[x[0]]}</a></li>`).join('');
}
function openDrawer(open) {
  $('#drawer').classList.toggle('open', open);
  $('#drawer').setAttribute('aria-hidden', String(!open));
  $('#scrim').hidden = !open;
}
$('#scrim').onclick = () => openDrawer(false);
$('#drawer-items').addEventListener('click', e => { if (e.target.closest('a')) openDrawer(false); });
$('#search-btn').innerHTML = svg('search');
$('#search-close').innerHTML = svg('back');
let isTop = true;
$('#nav-btn').onclick = () => isTop ? openDrawer(true) : history.back();
$('#search-btn').onclick = () => { location.hash = '#/search'; };
$('#search-close').onclick = () => history.back();
let searchTimer;
$('#search-input').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => renderSearch($('#search-input').value), 120); });

function chrome({ title, top = false, tabs = null, tab = null, base = '', active = '', action = null, fab = null }) {
  isTop = top;
  const ab = $('#act-btn');
  ab.hidden = !action;
  if (action) { ab.innerHTML = svg(action.icon); ab.setAttribute('aria-label', action.label || ''); ab.onclick = action.run; }
  const fb = $('#fab');
  fb.hidden = !fab;
  if (fab) { fb.innerHTML = svg(fab.icon); fb.onclick = fab.run; }
  $('#nav-btn').innerHTML = svg(top ? 'menu' : 'back');
  $('#tb-title').textContent = title;
  document.title = title === T.app ? T.app : `${title} · ${T.app}`;
  const tb = $('#tabs');
  if (tabs) {
    tb.hidden = false;
    tb.innerHTML = tabs.map(([k, label]) => `<button data-k="${k}" class="${k === tab ? 'on' : ''}">${esc(label)}</button>`).join('');
    tb.onclick = e => { const b = e.target.closest('button'); if (b) location.replace(base + '/' + b.dataset.k); };
    const on = tb.querySelector('.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  } else tb.hidden = true;
  $('#toolbar').classList.toggle('has-tabs', !!tabs);
  buildDrawer(active);
}

// ---------------------------------------------------------------- list cell builders
const row = ({ h, icon = '', nm, sub = '', val = '', large = false, cls = '', style = '' }) =>
  `<a class="li${large ? ' large' : ''}${cls ? ' ' + cls : ''}" ${h ? `href="${h}"` : ''} ${style ? `style="${style}"` : ''}>${icon}<div class="tx"><div class="nm">${nm}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${val ? `<div class="val">${val}</div>` : ''}</a>`;
const secH = (t, r = '', icon = '') => `<div class="sec">${icon}${esc(t)}${r ? `<span class="r">${r}</span>` : ''}</div>`;
const prop = (k, v) => `<div class="prop"><div class="k">${esc(k)}</div><div class="v">${v}</div></div>`;
const monIcon = m => `<img class="ic" src="${m.icon}" alt="">`;
const rarCol = r => `var(--r${Math.min(11, Math.max(1, r || 1))})`;
const slotsTxt = n => n ? '◯'.repeat(n) + '—'.repeat(3 - n) : '———';
function matRows(cr) {
  if (!cr) return '';
  return Object.entries(cr).map(([id, q]) => {
    const it = DB.items[id];
    return row({ h: href('item', id), icon: itemIcon(id), nm: esc(it ? N(it.n) : '#' + id), val: '×' + q });
  }).join('');
}
function sharpBar(sh, up) {
  // only the top color is stored: draw red..top as equal blocks, with the +1 color as a thin extension
  let h = '<span class="sharp">';
  for (let i = 0; i <= sh; i++) h += `<i style="width:${100 / 6}%;background:var(--sh${i})"></i>`;
  if (up > sh) h += `<i style="width:${100 / 12}%;background:var(--sh${up});opacity:.55"></i>`;
  return h + '</span>';
}
// real bar from the disc: segment lengths (red..white) out of 450 hits
function sharpSeg(seg) {
  return '<span class="sharp">' + seg.map((v, i) => v ? `<i style="width:${(v / 450 * 100).toFixed(2)}%;background:var(--sh${i})"></i>` : '').join('') + '</span>';
}
const wSharp = w => w.d && w.d.sharp ? sharpSeg(w.d.sharp) : w.s ? sharpBar(w.s.sh, w.s.sh1) : '';
function weaponSpecial(s, short = false) {
  if (!s) return '';
  const out = [];
  if (s.el) out.push(`${elIcon(s.el)}${short ? '' : esc(elName(s.el)) + ' '}${s.ehid ? '(' + s.ev + ')' : s.ev}`);
  if (s.st) out.push(`<img class="el-ic" src="${DB.ailicon[AILK[s.st]]}" alt="">${short ? '' : esc(T.st[s.st]) + ' '}${s.shid ? '(' + s.sv + ')' : s.sv}`);
  return out.join(' ');
}

// ---------------------------------------------------------------- views
const V = $('#view');
function render(html) { V.innerHTML = html; paintIcons(V); }

// ----- monsters
function viewMonsters(tab) {
  const hasSmall = DB.monsters.some(m => m.small);
  const tabs = hasSmall ? [['large', T.large], ['small', T.small]] : null;
  if (tab !== 'small') tab = 'large';
  chrome({ title: T.monsters, top: true, active: 'monsters', tabs, tab, base: '#/monsters' });
  const list = DB.monsters.filter(m => !!m.small === (tab === 'small'));
  render(`<div class="list">${list.map(m => row({ h: href('monster', m.id), icon: monIcon(m), nm: esc(N(m.n)), large: true })).join('')}</div>`);
}

function hpBlock(m) {
  const r = m.rankhp;
  const cells = [prop(T.hpBase, fmt(m.hp))];
  if (r) {
    const rng = a => a ? (a[0] === a[1] ? fmt(a[0]) : `${fmt(a[0])} – ${fmt(a[1])}`) : '';
    if (r.v) cells.push(prop(`${T.hp} ${T.hpVillage}`, rng(r.v)));
    if (r.lr) cells.push(prop(`${T.hp} ${T.lr}`, rng(r.lr)));
    if (r.hr) cells.push(prop(`${T.hp} ${T.hr}`, rng(r.hr)));
  }
  return `<div class="props">${cells.join('')}</div>`;
}
function ailBlock(m) {
  const names = { poison: DB.ailn[lang][0], sleep: DB.ailn[lang][1], para: DB.ailn[lang][2], stun: T.stun, exhaust: T.exhaust };
  if (!m.ail || !Object.keys(m.ail).length) return secH(T.status) + `<div class="empty">${T.immune}</div>`;
  let h = `<div class="tbl"><table class="dmg"><thead><tr><th></th><th>${T.initial}</th><th>${T.increase}</th><th>${T.max}</th><th>${T.duration}</th><th>${T.decay}</th></tr></thead><tbody>`;
  for (const k of ['poison', 'sleep', 'para', 'stun', 'exhaust']) {
    const a = m.ail[k];
    const ic = `<img class="ic" src="${DB.ailicon[k]}" alt="">`;
    if (!a) { h += `<tr><td>${ic}${esc(names[k])}</td><td colspan="5" class="lo">${T.immune}</td></tr>`; continue; }
    let dur = k === 'exhaust' ? '–' : sec(a.dur);
    if (k === 'poison' && a.per) { const ticks = Math.floor((a.dur - 1) / a.per) + 1; dur += `<br><small>${a.dmg * ticks} ${T.poisonDmg}</small>`; }
    h += `<tr><td>${ic}${esc(names[k])}</td><td>${a.lim}</td><td>+${a.step}</td><td>${a.max}</td><td>${dur}</td><td>−${a.dec_a}/${sec(a.dec_f)}</td></tr>`;
  }
  return secH(T.status) + h + '</tbody></table></div>';
}
function trapBlock(m) {
  const TR = m.traps;
  if (!TR || (!TR.pit && !TR.shock)) return '';
  const spec = { pit: { step: 300, floor: 240 }, shock: { step: 150, floor: 150 } };
  let h = `<div class="tbl"><table class="dmg"><thead><tr><th></th><th>${T.normal}</th><th>${T.enraged}</th><th>${T.tired}</th></tr></thead><tbody>`;
  for (const k of ['shock', 'pit']) {
    const r = TR[k]; if (!r) continue;
    const S = spec[k];
    const at = (b, n) => Math.max(S.floor, b - S.step * (n - 1));
    let n = 1; while (n < 6 && r.some(b => at(b, n) > S.floor)) n++;
    for (let i = 1; i <= n; i++) {
      h += `<tr><td>${i === 1 ? `<img class="ic" src="${DB.trapicon[k]}" alt="">${esc(T[k])}` : `<span style="padding-left:26px"></span>`} <small>${T.attempt} ${i}${i === n ? '+' : ''}</small></td>${r.map(b => `<td>${sec(at(b, i))}</td>`).join('')}</tr>`;
    }
  }
  return secH(T.traps) + h + '</tbody></table></div>';
}
function breakBlock(m) {
  if (!m.breaks.length) return '';
  return secH(T.breaks) + '<div class="list">' + m.breaks.map(b =>
    row({ nm: esc(N(b.n)), val: `<small>${b.k === 'c' || b.k === 's' ? '✂ ' + T.sev : '✦ ' + T.brk}</small>`, cls: 'dense' })).join('') + '</div>';
}
function dmgBlock(m) {
  const head = `<tr><th>${T.part}</th>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<th title="${esc(i < 3 ? [T.cut, T.impact, T.shot][i] : DB.el[lang][i - 3])}"><img src="${DB.elicon[i]}" alt=""></th>`).join('')}<th title="${T.ko}"><img src="${DB.ailicon.stun}" alt=""></th></tr>`;
  const cls = (v, i) => i < 3 ? (v >= 45 ? 'hi' : v >= 30 ? 'mid' : v < 20 ? 'lo' : '') : (v >= 25 ? 'hi' : v >= 15 ? 'mid' : v < 5 ? 'lo' : '');
  let body = '';
  for (const z of m.zones) {
    const bk = m.breaks.find(b => N(b.n) === N(z.n));
    body += `<tr><td>${esc(N(z.n))}${bk ? `<span class="mark">${bk.k === 'c' || bk.k === 's' ? '✂' : '✦'}</span>` : ''}</td>${z.v.map((v, i) => `<td class="${i < 8 ? cls(v, i) : ''}">${v}</td>`).join('')}</tr>`;
    if (z.alt) body += `<tr class="alt"><td>↳ ${esc(N(m.altn))}</td>${z.alt.map(v => `<td>${v}</td>`).join('')}</tr>`;
  }
  let h = `<div class="tbl"><table class="dmg"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  if (m.altn) h += `<div class="note">↳ <b>${esc(N(m.altn))}</b>: ${esc(N(m.altd))}</div>`;
  // elemental weakness summary (best zone per element), like the GHS "weakness" strip
  const best = [3, 4, 5, 6, 7].map(i => [i, Math.max(...m.zones.map(z => Math.max(z.v[i], z.alt ? z.alt[i] : 0)))]).sort((a, b) => b[1] - a[1]);
  h = secH(T.element) + `<div class="props">${best.map(([i, v]) => prop(DB.el[lang][i - 3], `<img src="${DB.elicon[i]}" alt="">${v ? '★'.repeat(v >= 25 ? 3 : v >= 15 ? 2 : 1) : '✕'}`)).join('')}</div>` + secH(T.damage) + h;
  return h;
}
// GHS-style rank tab: one section per way of getting items, rows = item, ×count, chance
function lotRows(lot) {
  return lot.map(([id, n, ch]) => {
    const it = DB.items[id];
    return row({ h: href('item', id), icon: itemIcon(id), nm: esc(it ? N(it.n) : '#' + id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), val: ch + '%', cls: 'dense' });
  }).join('');
}
function monRewards(m, rank) {
  const R = m.rew[rank];
  let h = '';
  R.carve.forEach((c, i) => {
    const label = c.k === 0 ? T.carveBody : (c.k === 1 && R.tail) ? T.carveTail : T.carveOther;
    h += secH(label, c.n > 1 ? `${c.n} ${T.carves}` : `1 ${T.carve1}`) + lotRows(c.lot);
  });
  if (R.shiny) h += secH(T.shiny) + lotRows(R.shiny);
  if (R.capture) h += secH(T.capture) + lotRows(R.capture);
  R.breaks.forEach((b, i) => { h += secH(`${T.breakOf} ${b.zn ? N(b.zn) : T.part + ' ' + b.part}`) + lotRows(b.lot); });
  if (R.reward) h += secH(T.questReward) + lotRows(R.reward);
  return `<div class="list">${h}</div>`;
}
function monMaterials(m, rank) {
  const ids = Object.entries(DB.items).filter(([, it]) => it.r === rank && (it.mon.includes(m.id))).sort((a, b) => (b[1].p ?? 0) - (a[1].p ?? 0));
  if (!ids.length) return `<div class="empty">${T.noData}</div>`;
  return `<div class="note">${T.chanceNote}</div><div class="list">${ids.map(([id, it]) => row({ h: href('item', id), icon: itemIcon(id), nm: esc(N(it.n)), val: it.p != null ? pct(it.p) : '' })).join('')}</div>`;
}
function viewMonster(id, tab) {
  const m = MON[id]; if (!m) return notFound();
  const hasLR = m.rew ? !!m.rew.lr : Object.values(DB.items).some(it => it.r === 'LR' && it.mon.includes(m.id));
  const hasHR = m.rew ? !!m.rew.hr : Object.values(DB.items).some(it => it.r === 'HR' && it.mon.includes(m.id));
  const tabs = m.small ? [['summary', T.summary]] : [['summary', T.summary], ['damage', T.damage]];
  if (hasLR) tabs.push(['lr', T.lr]);
  if (hasHR) tabs.push(['hr', T.hr]);
  const mq = (DB.quests || []).filter(q => q.mons.some(x => x.em === m.id));
  if (mq.length) tabs.push(['quests', T.quests]);
  if (!tabs.some(t => t[0] === tab)) tab = 'summary';
  if (tab === 'quests') {
    chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
    let h = '';
    for (const reg of ['v', 'c', 'a']) {
      const qs = mq.filter(q => q.reg === reg).sort((a, b) => a.rank - b.rank || a.star - b.star);
      if (!qs.length) continue;
      h += secH(qRegion(qs[0]), qs.length) + qs.map(q => { const s = q.mons.find(x => x.em === m.id);
        return row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRank(q))} ${stars(q.star)} · ${esc(mapName(q.map))}`, val: hpRange(m.id, s.lv, s.roll) + `<small>${T.hp}</small>` }); }).join('');
    }
    return render('<div class="list">' + h + '</div>');
  }
  chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
  if (tab === 'summary') render(`<div class="titlebar"><img class="ic" src="${m.icon}" alt=""><div><div class="nm">${esc(N(m.n))}</div></div></div>`
    + (m.img ? `<div class="hero"><img src="${m.img}" alt=""></div>` : '') + (m.eco ? `<div class="desc">${esc(N(m.eco))}</div>` : '') + (m.small ? '' : hpBlock(m) + ailBlock(m)) + trapBlock(m) + breakBlock(m));
  else if (tab === 'damage') render(dmgBlock(m));
  else render(m.rew ? monRewards(m, tab) : monMaterials(m, tab === 'lr' ? 'LR' : 'HR'));
}

// ----- weapons
const W_KINDS = ['GS', 'LS', 'SnS', 'Hammer', 'Lance', 'SwAxe', 'Frame', 'Barrel', 'Stock'];
function viewWeapons() {
  chrome({ title: T.weapons, top: true, active: 'weapons' });
  render(`<div class="grid">${W_KINDS.map(k => `<a href="${href('weapons', k)}">${eqIcon(k, 6, 'gi')}<span>${esc(kindName(k))}</span><small>${DB.weapons.filter(w => w.k === k).length}</small></a>`).join('')}</div>`);
}
function weaponRowInfo(w) {
  const sl = w.d && w.d.slots != null ? ` <span class="slots">${slotsTxt(w.d.slots)}</span>` : '';
  if (w.s) return `<span class="atk">${w.s.atk}</span> ${weaponSpecial(w.s, true)} ${wSharp(w)}${sl}`;
  if (w.d && w.d.wt != null) return `${w.d.atk ? `<span class="atk">${w.d.atk}</span> · ` : ''}${T.weight} ${w.d.wt}${w.cap != null ? ` · ${T.capacity} ${w.cap}` : ''}`;
  if (w.cap != null) return `${T.capacity} ${w.cap}`;
  return '';
}
const wIcon = w => eqIcon(w.k, w.d && w.d.rar);
function viewWeaponTree(kind) {
  if (!W_KINDS.includes(kind)) return notFound();
  chrome({ title: kindName(kind), active: 'weapons' });
  const list = DB.weapons.filter(w => w.k === kind);
  const seen = new Set(); let h = '';
  const walk = (w, d) => {
    if (seen.has(w.id)) return; seen.add(w.id);
    h += row({ h: href('weapon', w.id), icon: wIcon(w), nm: esc(N(w.n)), sub: weaponRowInfo(w), style: `--d:${d}` });
    // a straight upgrade line stays at the same depth; only branches indent
    const kids = (w.c || []).filter(c => WEP[c]);
    for (const c of kids) walk(WEP[c], kids.length > 1 ? d + 1 : d);
  };
  for (const w of list.filter(w => !w.p || !w.p.length)) walk(w, 0);
  for (const w of list) walk(w, 0); // anything not reachable from a root
  render(`<div class="list tree">${h}</div>`);
}
function viewWeapon(id) {
  const w = WEP[id]; if (!w) return notFound();
  chrome({ title: N(w.n), active: 'weapons', action: wlAction('w', w.id) });
  let h = `<div class="titlebar">${wIcon(w)}<div><div class="nm">${esc(N(w.n))}</div><div class="sub">${esc(kindName(w.k))}</div></div></div>`;
  const s = w.s;
  if (s) {
    h += `<div class="props">${prop(T.attack, s.atk)}${prop(T.affinity, (s.aff > 0 ? '+' : '') + s.aff + '%')}`
      + (s.el ? prop(T.element, `${elIcon(s.el)}${esc(elName(s.el))} ${s.ev}${s.ehid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (s.st ? prop(T.status, `<img src="${DB.ailicon[AILK[s.st]]}" alt="">${esc(T.st[s.st])} ${s.sv}${s.shid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (!s.el && !s.st ? prop(T.element, T.none) : '')
      + (w.k === 'SwAxe' && s.ph ? prop(T.phial, esc(T.ph[s.ph])) : '')
      + (w.d && w.d.sharp ? '' : prop(T.sharpness, `${sharpBar(s.sh, s.sh1)} <small>${esc(T.sh[s.sh])}${s.sh1 > s.sh ? ` → ${esc(T.sh[s.sh1])} ${T.sharpUp}` : ''}</small>`))
      + '</div>';
  }
  const d = w.d;
  if (d) {
    h += '<div class="props">' + prop(T.rarity, d.rar ?? '–')
      + (d.slots != null ? prop(T.slots, `<span class="slots">${slotsTxt(d.slots)}</span>`) : '')
      + (d.wt != null ? (d.atk ? prop(T.attack, d.atk) : '') + prop(T.weight, d.wt) + (d.rel ? prop(T.reload, d.rel) : '') + (d.rng ? prop(T.range, d.rng.toFixed(1)) : '')
        + (d.rec != null ? prop(T.recoil, d.rec) : '') + (d.aff ? prop(T.affinity, (d.aff > 0 ? '+' : '') + d.aff + '%') : '')
        + (d.dev != null ? prop(T.deviation, d.dev ? `${T.devDir[Math.ceil(d.dev / 2)]} (${T.devLv[(d.dev + 1) % 2]})` : T.none) : '')
        + (d.devRed ? prop(T.deviation, '−' + d.devRed) : '') : '')
      + (d.price ? prop(T.buy, fmt(d.price) + 'z') : '') + '</div>';
    if (d.sharp) h += secH(T.sharpness) + `<div class="sharpbox"><div>${sharpSeg(d.sharp)}</div><div>${sharpSeg(d.sharpUp)} <small>${T.sharpUp}</small></div></div>`;
  }
  if (w.cap != null) h += `<div class="props">${prop(T.capacity, w.cap)}</div>`;
  if (w.p && w.p.length) h += secH(T.upgradesFrom) + '<div class="list">' + w.p.map(p => WEP[p] ? row({ h: href('weapon', p), icon: wIcon(WEP[p]), nm: esc(N(WEP[p].n)), sub: weaponRowInfo(WEP[p]) }) : '').join('') + '</div>';
  if (w.cr) h += secH(T.create) + '<div class="list">' + matRows(w.cr) + '</div>';
  if (w.up) h += secH(T.upgrade) + '<div class="list">' + matRows(w.up) + '</div>';
  if (w.lv) w.lv.forEach((cr, i) => { if (i > 0) h += secH(`${T.level} ${i + 1}`) + '<div class="list">' + matRows(cr) + '</div>'; });
  if (w.c && w.c.length) h += secH(T.upgradesTo) + '<div class="list">' + w.c.map(c => WEP[c] ? row({ h: href('weapon', c), icon: wIcon(WEP[c]), nm: esc(N(WEP[c].n)), sub: weaponRowInfo(WEP[c]) }) : '').join('') + '</div>';
  render(h);
}

// ----- armor
const ARMOR_PARTS = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'];
const clsName = c => c === 'b' ? T.blade : c === 'g' ? T.gun : T.bothCls;
function viewArmor(tab) {
  const tabs = [['b', T.blade], ['g', T.gun]];
  if (!tabs.some(t => t[0] === tab)) tab = 'b';
  chrome({ title: T.armor, top: true, tabs, tab, base: '#/armor', active: 'armor' });
  const sets = DB.series.filter(s => s.cl === tab || s.cl === 'bg');
  let h = '';
  for (const rank of [false, true]) {
    const rs = sets.filter(s => s.p.some(p => ARM[p] && ARM[p].hr === rank));
    if (!rs.length) continue;
    h += secH(rank ? T.hr : T.lr, rs.length);
    h += rs.map(s => {
      const ps = s.p.map(p => ARM[p]).filter(Boolean);
      const rar = Math.max(...ps.map(p => p.rar));
      const def = ps.reduce((a, p) => a + p.df, 0);
      return `<div class="grp"><a class="li" data-exp>${eqIcon('Body', rar)}<div class="tx"><div class="nm" style="color:${rar > 1 ? 'inherit' : 'inherit'}">${esc(N(s.n))}</div><div class="sub">${T.rarity} ${rar} · ${T.defense} ${def} · ${ps.length} ${T.pieces}</div></div>${svg('expand', 'exp')}</a><div class="kids">`
        + ps.map(p => row({ h: href('armor-piece', p.id), icon: eqIcon(p.k, p.rar), nm: esc(N(p.n)), sub: esc(N(DB.terms[p.k])), val: `${p.df}<small class="slots">${slotsTxt(p.sl)}</small>` })).join('') + '</div></div>';
    }).join('');
  }
  render(h);
  V.querySelectorAll('[data-exp]').forEach(a => a.onclick = () => a.parentNode.classList.toggle('open'));
}
function skillList(sk) {
  return sk.map(([t, p]) => row({ h: href('skill', t), nm: esc(DB.skills[lang][t]), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>`, cls: 'dense' })).join('');
}
function viewArmorPiece(id) {
  const a = ARM[id]; if (!a) return notFound();
  chrome({ title: N(a.n), active: 'armor', action: wlAction('a', a.id) });
  const s = SER[ARMOR_SER[id]];
  let h = `<div class="titlebar">${eqIcon(a.k, a.rar)}<div><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(N(DB.terms[a.k]))}${a.hr ? '<span class="badge hr">HR</span>' : '<span class="badge lr">LR</span>'}</div></div></div>`;
  h += `<div class="props">${prop(T.defense, a.df)}${prop(T.slots, `<span class="slots">${slotsTxt(a.sl)}</span>`)}${prop(T.rarity, a.rar)}`
    + prop(T.class, esc(clsName(a.cl === 'bg' ? '' : a.cl))) + prop(T.gender, a.sx === 'm' ? T.male : a.sx === 'f' ? T.female : T.both) + '</div>';
  if (a.sk && a.sk.length) h += secH(T.skills) + '<div class="list">' + skillList(a.sk) + '</div>';
  if (a.cr) h += secH(T.create) + '<div class="list">' + matRows(a.cr) + '</div>';
  if (s) h += secH(`${T.set}: ${N(s.n)}`) + '<div class="list">' + s.p.filter(p => p !== id && ARM[p]).map(p => row({ h: href('armor-piece', p), icon: eqIcon(ARM[p].k, ARM[p].rar), nm: esc(N(ARM[p].n)), sub: esc(N(DB.terms[ARM[p].k])), val: ARM[p].df })).join('') + '</div>';
  render(h);
}

// ----- decorations
const decoIcon = (d, cls = 'ic') => DB.items[d.it] ? itemIcon(d.it, cls) : svg('gem', cls);
function viewDecos() {
  chrome({ title: T.decos, top: true, active: 'decos' });
  const ds = [...DB.decos].sort((a, b) => N(a.n).localeCompare(N(b.n), lang));
  render('<div class="list">' + ds.map(d => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)),
    sub: d.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', '), val: `<span class="slots">${slotsTxt(d.sz)}</span>` })).join('') + '</div>');
}
function viewDeco(id) {
  const d = DEC[id]; if (!d) return notFound();
  chrome({ title: N(d.n), active: 'decos', action: wlAction('d', d.id) });
  let h = `<div class="titlebar">${decoIcon(d)}<div><div class="nm">${esc(N(d.n))}</div></div></div>`;
  h += `<div class="props">${prop(T.slots, `<span class="slots">${slotsTxt(d.sz)}</span>`)}</div>`;
  h += secH(T.skills) + '<div class="list">' + skillList(d.sk) + '</div>';
  if (d.cr) h += secH(T.create) + '<div class="list">' + matRows(d.cr) + '</div>';
  render(h);
}

// ----- skills
const treeName = t => DB.skills[lang][t];
function viewSkills() {
  chrome({ title: T.skills, top: true, active: 'skills' });
  const ids = DB.skills[lang].map((n, i) => i).filter(i => i > 0 && DB.acts.some(a => a[0] === i)).sort((a, b) => treeName(a).localeCompare(treeName(b), lang));
  render('<div class="list">' + ids.map(t => row({ h: href('skill', t), icon: svg('star', 'ic'), nm: esc(treeName(t)),
    sub: DB.acts.filter(a => a[0] === t && a[1] > 0).map(a => esc(DB.actn[lang][a[2]])).join(', ') })).join('') + '</div>');
}
function viewSkill(t) {
  t = +t; if (!treeName(t)) return notFound();
  const tabs = [['act', T.activations], ['armor', T.armorPieces], ['decos', T.decos]];
  chrome({ title: treeName(t), active: 'skills', tabs, tab: route.tab || 'act', base: href('skill', t) });
  const tab = tabs.some(x => x[0] === route.tab) ? route.tab : 'act';
  if (tab === 'act') {
    const acts = DB.acts.filter(a => a[0] === t).sort((a, b) => b[1] - a[1]);
    render('<div class="list">' + acts.map(a => row({ nm: esc(DB.actn[lang][a[2]]), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>` })).join('') + '</div>');
  } else if (tab === 'armor') {
    const ps = DB.armor.map(a => [a, (a.sk.find(s => s[0] === t) || [])[1]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    render(ps.length ? '<div class="list">' + ps.map(([a, p]) => row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: esc(N(DB.terms[a.k])) + ' · ' + (a.hr ? 'HR' : 'LR'), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>` })).join('') + '</div>' : `<div class="empty">${T.noData}</div>`);
  } else {
    const ds = DB.decos.map(d => [d, (d.sk.find(s => s[0] === t) || [])[1]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    render(ds.length ? '<div class="list">' + ds.map(([d, p]) => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)), sub: `<span class="slots">${slotsTxt(d.sz)}</span>`, val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>` })).join('') + '</div>' : `<div class="empty">${T.noData}</div>`);
  }
}

// ----- items
const I_GROUPS = ['m', 'gen', 'oth', 'ammo', 'coin'];
function viewItems(tab) {
  if (!I_GROUPS.includes(tab)) tab = 'm';
  chrome({ title: T.items, top: true, tabs: I_GROUPS.map(g => [g, T['g_' + g]]), tab, base: '#/items', active: 'items' });
  const list = Object.entries(DB.items).filter(([, it]) => it.g === tab);
  let h = '';
  if (tab === 'm') {
    // grouped by monster like the in-game material lists
    for (const m of DB.monsters) {
      const own = list.filter(([, it]) => it.mon.length === 1 && it.mon[0] === m.id);
      if (!own.length) continue;
      h += secH(N(m.n), '', `<img class="ic" src="${m.icon}" alt="">`) + own.sort((a, b) => (a[1].r === 'HR') - (b[1].r === 'HR') || (a[1].rar || 0) - (b[1].rar || 0)).map(([id, it]) => itemRow(id, it)).join('');
    }
    const shared = list.filter(([, it]) => it.mon.length !== 1);
    if (shared.length) h += secH(T.other) + shared.map(([id, it]) => itemRow(id, it)).join('');
  } else h = list.sort((a, b) => N(a[1].n).localeCompare(N(b[1].n), lang)).map(([id, it]) => itemRow(id, it)).join('');
  render('<div class="list">' + h + '</div>');
}
const itemRow = (id, it) => row({ h: href('item', id), icon: itemIcon(id), nm: esc(N(it.n)) + (it.r ? `<span class="badge ${it.r.toLowerCase()}">${it.r}</span>` : '') });
function viewItem(id) {
  const it = DB.items[id]; if (!it) return notFound();
  chrome({ title: N(it.n), active: 'items' });
  let h = `<div class="titlebar">${itemIcon(id)}<div><div class="nm">${esc(N(it.n))}</div><div class="sub">${esc(T['g_' + it.g] || '')}${it.r ? `<span class="badge ${it.r.toLowerCase()}">${it.r}</span>` : ''}</div></div></div>`;
  if (it.d && N(it.d)) h += `<div class="desc">${esc(N(it.d))}</div>`;
  if (it.rar != null) h += `<div class="props">${prop(T.rarity, it.rar)}${prop(T.carry, it.max)}${prop(T.buy, it.buy ? fmt(it.buy) + 'z' : '–')}${prop(T.sell, fmt(it.sell) + 'z')}</div>`;
  if (it.src && it.src.length) {
    // monster sources like the GHS item "Monster" tab: monster, rank, method, chance
    const how = s => s === 'carve0' ? T.carveBody : s === 'carve1' ? T.carveTail : s.startsWith('carve') ? T.carveOther : T[{ shiny: 'shiny', capture: 'capture', break: 'breakOf', reward: 'questReward' }[s]];
    const best = {};
    for (const [mid, rk, s, ch] of it.src) { const k = mid + rk + s; if (!best[k] || best[k][3] < ch) best[k] = [mid, rk, s, ch]; }
    const rows = Object.values(best).sort((a, b) => (a[1] > b[1]) - (a[1] < b[1]) || b[3] - a[3]);
    h += secH(T.source) + '<div class="list">' + rows.map(([mid, rk, s, ch]) => row({ h: href('monster', mid, rk), icon: monIcon(MON[mid]), nm: esc(N(MON[mid].n)),
      sub: `<span class="badge ${rk}">${rk.toUpperCase()}</span> ${esc(how(s))}`, val: ch + '%' })).join('') + '</div>';
  } else if (it.mon.length || it.p != null) {
    h += secH(T.source) + '<div class="list">' + it.mon.map(mid => row({ h: href('monster', mid, it.r === 'HR' ? 'hr' : 'lr'), icon: monIcon(MON[mid]), nm: esc(N(MON[mid].n)), val: it.p != null ? pct(it.p) : '' })).join('') + '</div>';
    if (it.p != null) h += `<div class="note">${T.chanceNote}</div>`;
  }
  const cmb = (DB.combos || []).filter(c => c.r === +id || c.a === +id || c.b === +id);
  if (cmb.length) h += secH(T.combos, cmb.length) + '<div class="list">' + cmb.map(comboRow).join('') + '</div>';
  if (it.gsrc && it.gsrc.length) {
    h += secH(T.gathering) + '<div class="list">' + it.gsrc.sort((a, b) => b[2] - a[2]).map(([map, t, w, n]) =>
      row({ h: href('location', map, t), icon: svg('map', 'ic'), nm: esc(mapName(map)), sub: `${T.table} ${t + 1} · ${n} ${T.points}`, val: w + '%' })).join('') + '</div>';
  }
  if (it.qsrc && it.qsrc.length) {
    const qs = it.qsrc.filter(([qid]) => QST[qid]).sort((a, b) => b[2] - a[2]);
    h += secH(T.questReward, qs.length) + '<div class="list">' + qs.slice(0, 60).map(([qid, r, ch]) => { const q = QST[qid];
      return row({ h: href('quest', qid), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRegion(q))} · ${esc(qRank(q))} ${stars(q.star)}${r ? ' · ' + T.subquest : ''}`, val: ch + '%' }); }).join('') + '</div>';
  }
  const uses = USED[id] || [];
  if (uses.length) {
    const groups = { w: T.weapons, a: T.armor, d: T.decos };
    for (const g of ['w', 'a', 'd']) {
      const us = uses.filter(u => u.type === g);
      if (!us.length) continue;
      h += secH(`${T.usedIn}: ${groups[g]}`, us.length) + '<div class="list">' + us.map(u => {
        const o = g === 'w' ? WEP[u.id] : g === 'a' ? ARM[u.id] : DEC[u.id];
        const sub = g === 'w' ? `${esc(kindName(o.k))} · ${u.how === 'create' ? T.create : T.upgrade}` : g === 'a' ? esc(N(DB.terms[o.k])) + ' · ' + (o.hr ? 'HR' : 'LR') : '';
        return row({ h: href(g === 'w' ? 'weapon' : g === 'a' ? 'armor-piece' : 'deco', u.id), icon: g === 'w' ? wIcon(o) : g === 'a' ? eqIcon(o.k, o.rar) : decoIcon(o), nm: esc(N(o.n)), sub, val: '×' + u.q });
      }).join('') + '</div>';
    }
  }
  render(h);
}

// ----- quests
const QST = Object.fromEntries((DB.quests || []).map(q => [q.id, q]));
const mapName = i => DB.maps ? N(DB.maps[i]) : '';
const stars = n => '★'.repeat(n);
const qRank = q => q.reg === 'a' ? T.arena : q.rank === 1 ? T.hr : T.lr;
const qRegion = q => q.reg === 'v' ? T.village : q.reg === 'c' ? T.city : T.arena;
const questIcon = q => q.mons.length && MON[q.mons[0].em] ? monIcon(MON[q.mons[0].em]) : svg('quest', 'ic');
function hpRange(em, lv, roll) {
  const m = MON[em], sc = DB.hpScale && DB.hpScale[em];
  if (!m || !sc) return '';
  const d = roll === 1 ? [-2, -1, 0, 1, 2] : roll === 2 ? [-1, 0, 1] : [0];
  const hp = d.map(x => Math.floor(Math.fround(m.hp * sc[Math.min(60, Math.max(0, lv + x))])));
  const lo = Math.min(...hp), hi = Math.max(...hp);
  return lo === hi ? fmt(lo) : `${fmt(lo)} – ${fmt(hi)}`;
}
const questRow = (q, extra = '') => row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(mapName(q.map))} · ${esc(N(q.goal))}${extra}` });
function viewQuests(tab) {
  const tabs = [['v', T.village], ['c', T.city], ['a', T.arena]];
  if (!tabs.some(t => t[0] === tab)) tab = 'v';
  chrome({ title: T.quests, top: true, tabs, tab, base: '#/quests', active: 'quests' });
  const qs = DB.quests.filter(q => q.reg === tab).sort((a, b) => a.rank - b.rank || a.star - b.star || a.id - b.id);
  let h = '', last = '';
  for (const q of qs) {
    const key = `${q.rank}:${q.star}`;
    if (key !== last) { h += secH(`${tab === 'v' ? '' : qRank(q) + ' '}${stars(q.star)}`); last = key; }
    h += questRow(q);
  }
  render('<div class="list">' + h + '</div>');
}
function viewQuest(id) {
  const q = QST[id]; if (!q) return notFound();
  chrome({ title: N(q.n), active: 'quests' });
  let h = `<div class="titlebar">${questIcon(q)}<div><div class="nm">${esc(N(q.n))}</div><div class="sub">${esc(qRegion(q))} · ${esc(qRank(q))} <span class="stars">${stars(q.star)}</span></div></div></div>`;
  h += secH(T.goal) + `<div class="desc">${esc(N(q.goal))}</div>`;
  h += `<div class="props">${prop(T.rewardZ, fmt(q.reward) + 'z')}${prop(T.fee, fmt(q.fee) + 'z')}${prop(T.time, q.time + ' ' + T.minutes)}${prop(T.location, esc(mapName(q.map)))}`
    + (q.hrp ? prop(T.hrp, fmt(q.hrp)) : '') + (q.ko ? prop(T.faint, '−' + fmt(q.ko) + 'z') : '') + prop(T.client, esc(N(q.client))) + '</div>';
  if (N(q.fail)) h += `<div class="note">${T.failCond}: ${esc(N(q.fail))}</div>`;
  if (N(q.desc)) h += `<div class="desc">${esc(N(q.desc))}</div>`;
  if (q.mons.length) h += secH(T.monsters) + '<div class="list">' + q.mons.map(m => MON[m.em] ? row({ h: href('monster', m.em), icon: monIcon(MON[m.em]), nm: esc(N(MON[m.em].n)) + (m.n > 1 ? ` <small class="cnt">×${m.n}</small>` : ''),
    sub: `${T.level} ${m.lv}${m.roll === 1 ? ' ±2' : m.roll === 2 ? ' ±1' : ''}`, val: hpRange(m.em, m.lv, m.roll) + `<small>${T.hp}</small>` }) : '').join('') + '</div>';
  if (q.rows[0].length) h += secH(T.mainRewards) + '<div class="list">' + lotRows(q.rows[0]) + '</div>';
  [['subA', 1, 0], ['subB', 2, 1]].forEach(([k, r, i]) => {
    if (!q[k]) return;
    h += secH(`${T.subquest}: ${N(q[k])}`, q.subRw[i] ? fmt(q.subRw[i]) + 'z' : '') + (q.rows[r].length ? '<div class="list">' + lotRows(q.rows[r]) + '</div>' : '');
  });
  render(h);
}

// ----- combining
const comboQty = c => c.min === c.max ? '×' + c.min : '×' + c.min + '–' + c.max;
const iName = id => esc(DB.items[id] ? N(DB.items[id].n) : '#' + id);
const comboRow = c => row({ h: href('item', c.r), icon: itemIcon(c.r), nm: iName(c.r) + ` <small class="cnt">${comboQty(c)}</small>`,
  sub: `${iName(c.a)} + ${iName(c.b)}`, val: c.rate + '%' });
function viewCombos() {
  chrome({ title: T.combos, top: true, active: 'combos' });
  const cs = [...DB.combos].sort((a, b) => (DB.items[a.r] ? N(DB.items[a.r].n) : '').localeCompare(DB.items[b.r] ? N(DB.items[b.r].n) : '', lang));
  render(`<div class="note">${T.comboNote}</div><div class="list">` + cs.map(comboRow).join('') + '</div>');
}

// ----- locations (gathering points per map)
function viewLocations() {
  chrome({ title: T.locations, top: true, active: 'locations' });
  render('<div class="list">' + DB.gathering.map(g => row({ h: href('location', g.map), icon: svg('map', 'ic'), nm: esc(mapName(g.map)),
    sub: `${g.tables.reduce((a, t) => a + t.length, 0)} ${T.points}` })).join('') + '</div>');
}
function viewLocation(map, tab) {
  const g = DB.gathering.find(x => x.map === +map); if (!g) return notFound();
  const tabs = g.tables.length > 1 ? g.tables.map((_, i) => [String(i), `${T.table} ${i + 1}`]) : null;
  const t = g.tables[+tab] ? +tab : 0;
  chrome({ title: mapName(g.map), tabs, tab: String(t), base: href('location', map), active: 'locations' });
  render(`<div class="note">${T.gatherNote}</div><div class="list">` + g.tables[t].map((lot, i) =>
    secH(`${T.point} ${i + 1}`, '', itemIcon(lot.slice().sort((a, b) => b[2] - a[2])[0][0])) + lotRows(lot)).join('') + '</div>');
}

// ----- armor set builder (GHS "Armor Set Builder")
const ASB_KEY = 'mhtri-db-asb';
const asbLoad = () => { try { return JSON.parse(localStorage.getItem(ASB_KEY)) || []; } catch { return []; } };
const asbSave = l => localStorage.setItem(ASB_KEY, JSON.stringify(l));
const asbGet = id => asbLoad().find(x => x.id === +id);
const asbPut = s => { const l = asbLoad(); l[l.findIndex(x => x.id === s.id)] = s; asbSave(l); };
const ASB_KEYS = ['wpn', 'Helm', 'Body', 'Arm', 'Waist', 'Leg', 'tal'];
const asbSlots = (s, k) => k === 'wpn' ? s.wslots : k === 'tal' ? s.tal.slots : (s.parts[k] && ARM[s.parts[k]] ? ARM[s.parts[k]].sl : 0);
const asbUsed = (s, k) => (s.decos[k] || []).reduce((a, d) => a + (DEC[d] ? DEC[d].sz : 0), 0);
// skill points: armor + decorations + talisman; Torso Up (tree 1) pieces repeat the chest's points (with its decorations)
function asbPoints(s) {
  const pts = {}, add = (t, p) => { pts[t] = (pts[t] || 0) + p; };
  const keyPts = k => {
    const out = [];
    if (ARM[s.parts[k]]) out.push(...ARM[s.parts[k]].sk);
    for (const d of s.decos[k] || []) if (DEC[d]) out.push(...DEC[d].sk);
    return out;
  };
  let torso = 0;
  for (const k of ASB_KEYS) {
    if (k === 'Body') continue;
    for (const [t, p] of keyPts(k)) { if (t === 1) torso++; else add(t, p); }
  }
  for (const [t, p] of s.tal.sk) if (t) { if (t === 1) torso++; else add(t, p); }
  for (const [t, p] of keyPts('Body')) if (t !== 1) add(t, p * (1 + torso));
  return pts;
}
function asbActive(t, p) {
  const acts = DB.acts.filter(a => a[0] === t);
  const pos = acts.filter(a => a[1] > 0 && p >= a[1]).sort((a, b) => b[1] - a[1])[0];
  const neg = acts.filter(a => a[1] < 0 && p <= a[1]).sort((a, b) => a[1] - b[1])[0];
  return pos || neg || null;
}
function asbNew() {
  dialog(T.newSet, `<input id="asb-name" value="${esc(T.set)} ${asbLoad().length + 1}"><div class="list" style="margin-top:12px">`
    + [['b', T.blade], ['g', T.gun]].map(([c, l], i) => `<label class="li"><input type="radio" name="asb-cls" value="${c}" ${i ? '' : 'checked'} style="margin-right:16px">${esc(l)}</label>`).join('') + '</div>',
  [[T.cancel, () => {}], ['OK', () => {
    const l = asbLoad();
    const s = { id: Date.now(), name: $('#asb-name').value.trim() || T.set, cls: document.querySelector('input[name=asb-cls]:checked').value,
      parts: {}, wslots: 0, decos: {}, tal: { sk: [[0, 0], [0, 0]], slots: 0 } };
    l.push(s); asbSave(l); location.hash = href('asb', s.id);
  }]]);
}
function viewAsbList() {
  chrome({ title: T.asb, top: true, active: 'asb', fab: { icon: 'add', run: asbNew } });
  const l = asbLoad();
  render(l.length ? '<div class="list">' + l.map(s => {
    const df = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].reduce((a, k) => a + (ARM[s.parts[k]] ? ARM[s.parts[k]].df : 0), 0);
    return row({ h: href('asb', s.id), icon: eqIcon('Body', Math.max(1, ...Object.values(s.parts).map(p => ARM[p] ? ARM[p].rar : 1))), nm: esc(s.name), sub: `${s.cls === 'g' ? T.gun : T.blade} · ${T.defense} ${df}` });
  }).join('') + '</div>' : `<div class="empty">${T.asbEmpty}</div>`);
}
function viewAsb(id, tab) {
  const s = asbGet(id); if (!s) return notFound();
  const tabs = [['equip', T.equipment], ['summary', T.summary]];
  if (!tabs.some(x => x[0] === tab)) tab = 'equip';
  chrome({ title: s.name, tabs, tab, base: href('asb', id), active: 'asb',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(s.name), [[T.cancel, () => {}], ['OK', () => { asbSave(asbLoad().filter(x => x.id !== s.id)); location.replace('#/asb'); }]]) } });
  if (tab === 'summary') {
    const pts = asbPoints(s);
    const df = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].reduce((a, k) => a + (ARM[s.parts[k]] ? ARM[s.parts[k]].df : 0), 0);
    const trees = Object.entries(pts).filter(([, p]) => p).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const active = trees.map(([t, p]) => [t, asbActive(+t, p)]).filter(x => x[1]);
    let h = `<div class="props">${prop(T.defense, df)}${prop(T.skills, active.length)}</div>`;
    h += secH(T.activations) + '<div class="list">' + (active.length ? active.map(([t, a]) => row({ h: href('skill', t), icon: svg('star', 'ic'), nm: esc(DB.actn[lang][a[2]]), sub: esc(DB.skills[lang][t]), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>`, cls: 'dense' })).join('') : `<div class="empty">${T.none}</div>`) + '</div>';
    h += secH(T.points.charAt(0).toUpperCase() + T.points.slice(1)) + '<div class="list">' + trees.map(([t, p]) => row({ h: href('skill', t), nm: esc(DB.skills[lang][t]), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>`, cls: 'dense' })).join('') + '</div>';
    h += `<div class="note">${T.torsoNote}</div>`;
    return render(h);
  }
  let h = '';
  const decoRows = k => {
    const free = asbSlots(s, k) - asbUsed(s, k);
    let r = (s.decos[k] || []).map((d, i) => DEC[d] ? `<div class="li dense sub-li">${decoIcon(DEC[d])}<div class="tx"><div class="nm">${esc(N(DEC[d].n))}</div><div class="sub">${DEC[d].sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><button class="xbtn" data-rm="${k}:${i}">${svg('close')}</button></div>` : '').join('');
    if (free > 0) r += `<a class="li dense sub-li add" href="${href('asb-deco', s.id, k)}">${svg('add', 'ic')}<div class="tx"><div class="nm">${T.addDeco}</div><div class="sub">${T.freeSlots}: ${slotsTxt(free).replace(/—/g, '')}</div></div></a>`;
    return r;
  };
  // weapon slots
  h += secH(T.weapon) + `<div class="li"><span class="ic">${svg('sword')}</span><div class="tx"><div class="nm">${T.slots}</div><div class="sub slots">${slotsTxt(s.wslots)}</div></div><div class="qty"><button data-ws="-1">−</button><b>${s.wslots}</b><button data-ws="1">+</button></div></div>` + decoRows('wpn');
  h += secH(T.armor);
  for (const k of ['Helm', 'Body', 'Arm', 'Waist', 'Leg']) {
    const a = ARM[s.parts[k]];
    h += a ? `<div class="li"><a href="${href('asb-pick', s.id, k)}" style="display:contents">${eqIcon(a.k, a.rar)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${T.defense} ${a.df} · <span class="slots">${slotsTxt(a.sl)}</span> · ${a.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div></a><button class="xbtn" data-rp="${k}">${svg('close')}</button></div>`
      : `<a class="li" href="${href('asb-pick', s.id, k)}">${eqIcon(k, 1)}<div class="tx"><div class="nm" style="color:var(--text2)">${esc(N(DB.terms[k]))}</div><div class="sub">${T.choose}</div></div></a>`;
    if (a) h += decoRows(k);
  }
  // talisman
  const ts = s.tal;
  h += secH(T.talisman) + `<a class="li" id="tal-edit">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talisman}</div><div class="sub">${ts.sk.filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ') || T.none} · <span class="slots">${slotsTxt(ts.slots)}</span></div></div></a>` + decoRows('tal');
  render('<div class="list asb">' + h + '</div>');
  const redo = () => { asbPut(s); const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { s.wslots = Math.max(0, Math.min(3, s.wslots + +b.dataset.ws)); trimDecos(s, 'wpn'); redo(); });
  V.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.rm.split(':'); s.decos[k].splice(+i, 1); redo(); });
  V.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { delete s.parts[b.dataset.rp]; delete s.decos[b.dataset.rp]; redo(); });
  $('#tal-edit').onclick = () => {
    const trees = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 1 && DB.acts.some(a => a[0] === i)).sort((a, b) => a[1].localeCompare(b[1], lang));
    const sel = (i) => `<div style="display:flex;gap:8px;margin:8px 0"><select id="ts${i}" style="flex:1;font:inherit"><option value="0">—</option>${trees.map(([t, n]) => `<option value="${t}" ${ts.sk[i][0] === t ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><input id="tp${i}" type="number" min="-10" max="14" value="${ts.sk[i][1]}" style="width:64px"></div>`;
    dialog(T.talisman, sel(0) + sel(1) + `<div style="display:flex;align-items:center;gap:8px;margin-top:8px">${T.slots}<input id="tsl" type="number" min="0" max="3" value="${ts.slots}" style="width:64px"></div>`, [[T.cancel, () => {}], ['OK', () => {
      ts.sk = [0, 1].map(i => [+$('#ts' + i).value, +$('#tp' + i).value || 0]);
      ts.slots = Math.max(0, Math.min(3, +$('#tsl').value || 0)); trimDecos(s, 'tal'); redo();
    }]]);
  };
}
function trimDecos(s, k) { const d = s.decos[k] || []; while (d.length && asbUsed(s, k) > asbSlots(s, k)) d.pop(); }
function viewAsbPick(id, part) {
  const s = asbGet(id); if (!s || !ARMOR_PARTS.includes(part)) return notFound();
  chrome({ title: N(DB.terms[part]), active: 'asb' });
  const ok = a => a.k === part && (a.cl === 'bg' || a.cl === s.cls);
  let h = '';
  for (const hr of [false, true]) {
    const l = DB.armor.filter(a => ok(a) && a.hr === hr).sort((a, b) => a.rar - b.rar || a.df - b.df);
    if (!l.length) continue;
    h += secH(hr ? T.hr : T.lr, l.length) + l.map(a => `<a class="li" data-pick="${a.id}">${eqIcon(a.k, a.rar)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${a.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><div class="val">${a.df}<small class="slots">${slotsTxt(a.sl)}</small></div></a>`).join('');
  }
  render('<div class="list">' + h + '</div>');
  V.querySelectorAll('[data-pick]').forEach(a => a.onclick = () => { s.parts[part] = a.dataset.pick; trimDecos(s, part); asbPut(s); history.back(); });
}
function viewAsbDeco(id, key) {
  const s = asbGet(id); if (!s || !ASB_KEYS.includes(key)) return notFound();
  const free = asbSlots(s, key) - asbUsed(s, key);
  chrome({ title: T.addDeco, active: 'asb' });
  const l = DB.decos.filter(d => d.sz <= free).sort((a, b) => N(a.n).localeCompare(N(b.n), lang));
  render('<div class="list">' + l.map(d => `<a class="li" data-deco="${d.id}">${decoIcon(d)}<div class="tx"><div class="nm">${esc(N(d.n))}</div><div class="sub">${d.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><div class="val"><span class="slots">${slotsTxt(d.sz)}</span></div></a>`).join('') + '</div>');
  V.querySelectorAll('[data-deco]').forEach(a => a.onclick = () => { (s.decos[key] = s.decos[key] || []).push(a.dataset.deco); asbPut(s); history.back(); });
}

// ----- wishlists (GHS feature): named lists of equipment with the total materials and owned counts
const WL_KEY = 'mhtri-db-wishlists';
const wlLoad = () => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || []; } catch { return []; } };
const wlSave = l => localStorage.setItem(WL_KEY, JSON.stringify(l));
const wlObj = e => e.t === 'w' ? WEP[e.id] : e.t === 'a' ? ARM[e.id] : DEC[e.id];
const wlCost = e => { const o = wlObj(e); return o ? (o.cr || o.up || {}) : {}; };
function snack(msg) { const s = $('#snack'); s.textContent = msg; s.hidden = false; clearTimeout(snack.t); snack.t = setTimeout(() => { s.hidden = true; }, 2200); }
function dialog(title, body, actions) {
  const d = $('#dialog');
  d.querySelector('.dlg-t').textContent = title;
  d.querySelector('.dlg-b').innerHTML = body;
  const a = d.querySelector('.dlg-a'); a.innerHTML = '';
  for (const [label, fn] of actions) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { if (fn() !== false) d.hidden = true; }; a.append(b); }
  d.hidden = false; d.onclick = e => { if (e.target === d) d.hidden = true; };
  paintIcons(d);
  const inp = d.querySelector('input'); if (inp) inp.focus();
  return d;
}
function wlNew(then) {
  dialog(T.newWishlist, `<input id="wl-name" value="${esc(T.wishlist)} ${wlLoad().length + 1}">`, [[T.cancel, () => {}], ['OK', () => {
    const name = $('#wl-name').value.trim() || T.wishlist; const l = wlLoad();
    const w = { id: Date.now(), name, entries: [], owned: {} }; l.push(w); wlSave(l); if (then) then(w); else route();
  }]]);
}
function wlAddTo(t, id) {
  const add = wid => { const l = wlLoad(), w = l.find(x => x.id === wid); const e = w.entries.find(x => x.t === t && x.id === id);
    if (e) e.q++; else w.entries.push({ t, id, q: 1 }); wlSave(l); snack(`${T.addedTo} ${w.name}`); };
  const l = wlLoad();
  if (!l.length) return wlNew(w => add(w.id));
  if (l.length === 1) return add(l[0].id);
  const d = dialog(T.addToWishlist, '<div class="list">' + l.map(w => `<a class="li" data-w="${w.id}">${svg('bookmark', 'ic')}<div class="tx"><div class="nm">${esc(w.name)}</div></div></a>`).join('') + '</div>', [[T.cancel, () => {}]]);
  d.querySelectorAll('[data-w]').forEach(a => a.onclick = () => { add(+a.dataset.w); d.hidden = true; });
}
const wlAction = (t, id) => ({ icon: 'bookmarkAdd', label: T.addToWishlist, run: () => wlAddTo(t, id) });
function viewWishlists() {
  chrome({ title: T.wishlists, top: true, active: 'wishlists', fab: { icon: 'add', run: () => wlNew() } });
  const l = wlLoad();
  render(l.length ? '<div class="list">' + l.map(w => row({ h: href('wishlist', w.id), icon: svg('bookmark', 'ic'), nm: esc(w.name), sub: `${w.entries.reduce((a, e) => a + e.q, 0)} ${T.pieces}` })).join('') + '</div>'
    : `<div class="empty">${T.wishEmpty}</div>`);
}
function viewWishlist(id, tab) {
  const l = wlLoad(), w = l.find(x => x.id === +id); if (!w) return notFound();
  const tabs = [['items', T.wlItems], ['mats', T.materials]];
  if (!tabs.some(x => x[0] === tab)) tab = 'items';
  chrome({ title: w.name, tabs, tab, base: href('wishlist', id), active: 'wishlists',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(w.name), [[T.cancel, () => {}], ['OK', () => { wlSave(wlLoad().filter(x => x.id !== w.id)); location.replace('#/wishlists'); }]]) } });
  const save = () => { const all = wlLoad(); all[all.findIndex(x => x.id === w.id)] = w; wlSave(all); };
  if (tab === 'items') {
    if (!w.entries.length) return render(`<div class="empty">${T.wishHint}</div>`);
    render('<div class="list">' + w.entries.map((e, i) => { const o = wlObj(e); if (!o) return '';
      const icon = e.t === 'w' ? wIcon(o) : e.t === 'a' ? eqIcon(o.k, o.rar) : decoIcon(o);
      const h = href(e.t === 'w' ? 'weapon' : e.t === 'a' ? 'armor-piece' : 'deco', e.id);
      return `<div class="li"><a href="${h}" style="display:contents">${icon}<div class="tx"><div class="nm">${esc(N(o.n))}</div><div class="sub">${esc(e.t === 'w' ? kindName(o.k) : e.t === 'a' ? N(DB.terms[o.k]) : T.decos)}</div></div></a>`
        + `<div class="qty"><button data-i="${i}" data-d="-1">−</button><b>${e.q}</b><button data-i="${i}" data-d="1">+</button></div></div>`; }).join('') + '</div>');
    V.querySelectorAll('.qty button').forEach(b => b.onclick = () => { const e = w.entries[+b.dataset.i]; e.q += +b.dataset.d; if (e.q <= 0) w.entries.splice(+b.dataset.i, 1); save(); route(); });
  } else {
    const tot = {};
    for (const e of w.entries) for (const [it, q] of Object.entries(wlCost(e))) tot[it] = (tot[it] || 0) + q * e.q;
    const ids = Object.keys(tot).sort((a, b) => N(DB.items[a] ? DB.items[a].n : a).localeCompare(N(DB.items[b] ? DB.items[b].n : b), lang));
    if (!ids.length) return render(`<div class="empty">${T.wishHint}</div>`);
    render(`<div class="note">${T.ownedNote}</div><div class="list">` + ids.map(it => { const own = w.owned[it] || 0, need = tot[it];
      return `<div class="li${own >= need ? ' done' : ''}"><a href="${href('item', it)}" style="display:contents">${itemIcon(it)}<div class="tx"><div class="nm">${esc(DB.items[it] ? N(DB.items[it].n) : '#' + it)}</div><div class="sub">${own} / ${need}</div></div></a>`
        + `<div class="qty"><button data-it="${it}" data-d="-1">−</button><b>${own}</b><button data-it="${it}" data-d="1">+</button></div></div>`; }).join('') + '</div>');
    V.querySelectorAll('.qty button').forEach(b => b.onclick = () => { const it = b.dataset.it; w.owned[it] = Math.max(0, (w.owned[it] || 0) + +b.dataset.d); save(); const y = window.scrollY; route(); window.scrollTo(0, y); });
  }
}

// ----- search
function renderSearch(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) { render(''); return; }
  const hit = o => Object.values(o).some(n => String(n).toLowerCase().includes(q));
  const res = [];
  const mons = DB.monsters.filter(m => hit(m.n));
  if (mons.length) res.push(secH(T.monsters) + mons.map(m => row({ h: href('monster', m.id), icon: monIcon(m), nm: esc(N(m.n)) })).join(''));
  const qs = (DB.quests || []).filter(q => hit(q.n)).slice(0, 40);
  if (qs.length) res.push(secH(T.quests) + qs.map(q => questRow(q)).join(''));
  const ws = DB.weapons.filter(w => hit(w.n)).slice(0, 40);
  if (ws.length) res.push(secH(T.weapons) + ws.map(w => row({ h: href('weapon', w.id), icon: wIcon(w), nm: esc(N(w.n)), sub: esc(kindName(w.k)) })).join(''));
  const as = DB.armor.filter(a => hit(a.n)).slice(0, 40);
  if (as.length) res.push(secH(T.armor) + as.map(a => row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: esc(N(DB.terms[a.k])) })).join(''));
  const is = Object.entries(DB.items).filter(([, it]) => hit(it.n)).slice(0, 40);
  if (is.length) res.push(secH(T.items) + is.map(([id, it]) => itemRow(id, it)).join(''));
  const ds = DB.decos.filter(d => hit(d.n)).slice(0, 40);
  if (ds.length) res.push(secH(T.decos) + ds.map(d => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)) })).join(''));
  const sk = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 0 && LANGS.some(l => (DB.skills[l][i] || '').toLowerCase().includes(q)));
  if (sk.length) res.push(secH(T.skills) + sk.map(([i, n]) => row({ h: href('skill', i), icon: svg('star', 'ic'), nm: esc(n) })).join(''));
  render(res.length ? '<div class="list">' + res.join('') + '</div>' : `<div class="empty">${T.noResults}</div>`);
}
function viewSearch() {
  chrome({ title: T.search });
  $('#searchbar').hidden = false;
  $('#search-input').placeholder = T.search;
  $('#search-input').focus();
  renderSearch($('#search-input').value);
}

// ----- settings & about
function viewSettings() {
  chrome({ title: T.settings, top: true, active: 'settings' });
  render(secH(T.language) + '<div class="list">' + LANGS.map(l => `<a class="li" data-lang="${l}"><span class="radio${l === lang ? ' on' : ''}"></span><div class="tx"><div class="nm">${DB.langs[l]}</div></div></a>`).join('') + '</div>');
  V.querySelectorAll('[data-lang]').forEach(a => a.onclick = () => { setLang(a.dataset.lang); });
}
function viewAbout() {
  chrome({ title: T.about, top: true, active: 'about' });
  render(`<div class="titlebar"><img class="ic" src="icon.svg" alt=""><div><div class="nm">${T.app}</div><div class="sub">Monster Hunter Tri · RMHP08</div></div></div>`
    + `<div class="desc">${esc(T.aboutText)}</div><div class="desc">${esc(T.styleText)}</div><div class="desc">${esc(T.legal)}</div>`
    + `<div class="note">${T.dataVer} ${DB.v}</div>`);
}
function setLang(l) {
  lang = l; T = UI[l]; localStorage.setItem('mhtri-db-lang', l);
  document.documentElement.lang = l;
  route();
}
function notFound() { chrome({ title: T.app }); render(`<div class="empty">${T.noData}</div>`); }

// ---------------------------------------------------------------- router
const scrollPos = {};
let lastHash = '';
function route() {
  const hash = location.hash || '#/monsters';
  if (lastHash) scrollPos[lastHash] = window.scrollY;
  const parts = hash.slice(2).split('/').map(decodeURIComponent);
  const [page, a, b] = parts;
  route.tab = b;
  $('#searchbar').hidden = true;
  switch (page) {
    case 'monsters': viewMonsters(a); break;
    case 'monster': viewMonster(a, b); break;
    case 'weapons': a ? viewWeaponTree(a) : viewWeapons(); break;
    case 'weapon': viewWeapon(a); break;
    case 'armor': viewArmor(a); break;
    case 'armor-piece': viewArmorPiece(a); break;
    case 'decos': viewDecos(); break;
    case 'deco': viewDeco(a); break;
    case 'skills': viewSkills(); break;
    case 'skill': viewSkill(a); break;
    case 'quests': viewQuests(a); break;
    case 'quest': viewQuest(+a); break;
    case 'items': viewItems(a); break;
    case 'item': viewItem(a); break;
    case 'combos': viewCombos(); break;
    case 'locations': viewLocations(); break;
    case 'location': viewLocation(a, b); break;
    case 'asb': a ? viewAsb(a, b) : viewAsbList(); break;
    case 'asb-pick': viewAsbPick(a, b); break;
    case 'asb-deco': viewAsbDeco(a, b); break;
    case 'wishlists': viewWishlists(); break;
    case 'wishlist': viewWishlist(a, b); break;
    case 'search': viewSearch(); break;
    case 'settings': viewSettings(); break;
    case 'about': viewAbout(); break;
    default: viewMonsters();
  }
  window.scrollTo(0, scrollPos[hash] || 0);
  lastHash = hash;
}
window.addEventListener('hashchange', route);
document.documentElement.lang = lang;
route();

// offline cache when served over http(s) (file:// already works offline)
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
