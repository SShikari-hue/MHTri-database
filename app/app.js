/* MHTri Database - offline Monster Hunter Tri (PAL, RMHP08) database with the look of the
   Gathering Hall Studios apps (MHGU Database). Plain JS, no dependencies, works from file://. */
'use strict';
const DB = window.DB;
const LANGS = Object.keys(DB.langs);

// ---------------------------------------------------------------- UI strings (English)
const T = {
  app: 'MHTri Database',
  monsters: 'Monsters',
  weapons: 'Weapons',
  armor: 'Armor',
  items: 'Items',
  decos: 'Decorations',
  skills: 'Skills',
  settings: 'Settings',
  install: 'App', installApp: 'Install the app', installSub: 'Home screen icon, full screen, works offline', installed: 'App installed',
  installIOS: 'To use it as an app on iPhone or iPad: in Safari tap Share, then Add to Home Screen. It opens full screen and works offline.',
  installOther: 'To use it as an app: in the browser menu choose Install app or Add to Home screen. It opens full screen and works offline.',
  about: 'About',
  other: 'Other',
  search: 'Search',
  noResults: 'No results',
  summary: 'Summary',
  damage: 'Damage',
  tapPart: 'Tap a part of the monster or a row of the table',
  hidParts: l => `Striped when selected: ${l}, hidden by other parts in the drawing (where their hitboxes lie).`,
  lr: 'Low Rank',
  hr: 'High Rank',
  status: 'Status',
  traps: 'Traps', capAt: 'Capturable at Health', weakAt: 'Limps at Health', weakNote: 'Share of the monster\'s maximum Health, the same in every quest: at or below the first value it can be captured in a trap or while paralysed, and Capture Guru makes its map icon flash (em_motion_window_ck); at or below the second it turns weak, limps, loses stamina half as fast and heads off to rest (em_mot_finished_ck, em_area_break_ck). The game sets them by the monster\'s class (emXXX_data +0x0D): 30 % / 40 %, 20 % / 25 %, 18 % / 23 % or 15 % / 20 %.',
  breaks: 'Breakable parts',
  hp: 'HP',
  hpBase: 'Base HP',
  hpVillage: 'Village',
  hpCity: 'City',
  part: 'Part',
  cut: 'Cut',
  impact: 'Impact',
  shot: 'Shot',
  ko: 'KO',
  immune: 'Immune',
  initial: 'Initial',
  increase: 'Increase',
  max: 'Max',
  duration: 'Duration',
  decay: 'Decay',
  normal: 'Normal',
  enraged: 'Enraged',
  tired: 'Exhausted',
  attempt: 'Capture',
  brk: 'breakable',
  sev: 'severable',
  noData: 'No data',
  poisonDmg: 'total damage',
  materials: 'Materials',
  chance: 'Est. chance',
  chanceNote: 'Estimated chance to get the material from one hunt (carves, capture, breaks and rewards), from the disc data.',
  attack: 'Attack',
  affinity: 'Affinity',
  element: 'Element',
  sharpness: 'Sharpness',
  sharpUp: 'with Sharpness +1',
  slots: 'Slots',
  rarity: 'Rarity',
  phial: 'Phial',
  defense: 'Defense',
  gender: 'Gender',
  male: 'Male',
  female: 'Female',
  both: 'Both',
  class: 'Class',
  blade: 'Blademaster',
  gun: 'Gunner',
  bothCls: 'Both',
  create: 'Create',
  upgrade: 'Upgrade',
  upgradesFrom: 'Upgrades from', alsoFrom: 'Also upgrades from',
  upgradesTo: 'Upgrades into',
  capacity: 'Capacity',
  levels: 'Levels',
  level: 'Level',
  usedIn: 'Used in',
  source: 'Obtained from',
  activations: 'Activations',
  armorPieces: 'Armor pieces',
  points: 'points',
  hidden: 'hidden (needs Awaken)',
  none: 'None',
  language: 'Game data language',
  all: 'All',
  set: 'Set',
  pieces: 'pieces',
  g_m: 'Monster materials',
  g_gen: 'Ores and gathering',
  g_oth: 'Other items',
  g_coin: 'Coins and tickets',
  sec: 's',
  every: 'every',
  aboutText: 'Unofficial offline database for Monster Hunter Tri (Wii, European release RMHP08). Every value comes from the PAL disc files, read with help from the community decompilation.',
  repoText: 'Source code, data extraction tools and notes on how every value was found:', repoUrl: 'https://github.com/SShikari-hue/MHTri-database',
  styleText: 'Look and screen layout follow the Gathering Hall Studios apps (MHGU Database, MHWorld Database), open source projects under the MIT license.',
  legal: 'Fan project, not affiliated with Capcom. Monster Hunter and the monster names, icons and images are © CAPCOM.',
  dataVer: 'Data built on',
  recoil: 'Recoil',
  deviation: 'Deviation',
  devDir: ['','Left','Right','Both'],
  devLv: ['slight','strong'],
  asb: 'Armor Set Builder',
  newVersion: 'A new version of the database is available.', reload: 'Reload',
  awards: 'Awards', awardsNote: 'The 24 Guild Card awards with the condition the game checks for each (from its code). Tick the ones you have: they are saved in this browser.',
  awCondition: 'How to earn it', awEarned: 'Earned', awGot: 'Marked as earned', awNotGot: 'Marked as not earned',
  awQuest1: 'Clear this quest', awQuests: 'Clear all these %n quests', awArena: 'Clear every Arena quest',
  awCombos: 'Combine %n different recipes', awFarm: 'Raise all four Farm sections to level 3', awItems: 'Have %k of these %n items in the item box at once',
  awFleet: 'Raise the Fishing Fleet to its top grade for fishing, treasure and hunting voyages', awChacha: 'Collect every mask and dance of Cha-Cha',
  awChachaLv: 'Raise Cha-Cha to level %n', awCrown: 'A large crown (silver or gold) for every monster below', awArenaRank: 'Earn Rank A in the Arena',
  awCapture: 'Capture every monster below', awNotes: 'Combine %n different recipes and fill the Hunter\'s Notes of all %m monsters',
  awEquip: 'Own %k of these %n pieces of equipment', awGold: 'The gold large crown for every monster below', awMini: 'The gold miniature crown for every monster below',
  awSource: 'Conditions from lb_award_check_all in the decompilation (InusualZ/mhtri-decomp), lists from the PAL main.dol; the Arena Trophy is given by the arena grading.',
  shops: 'Shops', shopVillage: 'Village', shopCity: 'City', shopHunt: 'Moga Woods', online: 'online', onlineExtra: 'Online only',
  condStart: 'From the start', condCityStart: 'From the first visit', condCityEarly: 'Early in the city', condStory: 'Village story', condStoryEarly: n => `Village story, opening (stage ${n} of 6)`, condAfter: 'After', condAnyOf: (n, l) => `Any ${n} of: ${l}`,
  shopsNote: 'What each shop sells and when: the unlock condition of every row, from the game\'s shop tables. A condition is a set of progress flags; the quests that raise them come from the game\'s progression code (village: clearing key and urgent quests and some story scenes, city: the key quests of each band, its urgent quest and the hunter rank). In the city the weapons and armor are those of the Armory Clerk (online), in the village those of the Outfitter.',
  huntNote: 'After a free hunt in Moga Woods the monsters hunted and captured there are counted, and when you report the village pays Resources for them (the counts stop at 99). Large monsters pay one amount when hunted and another when captured; small monsters pay per kill. Tap a monster for what it drops there.',
  argosy: 'Argosy', argGoods: 'Goods', argPayTrade: 'Trade value', argPayRare: 'Rare Trade value', argWantable: 'can be wanted (×1.5)', argUnlock: 'Unlocks once', argUnlocks: 'Unlocks', moga: 'Moga Woods', mogaNote: 'Moga Woods free hunt: what the village pays in Resources for each monster hunted there (large monsters one amount when hunted, another when captured; small monsters per kill, the counts stopping at 99) and what each kill rolls there, sent to the village with the hunt\'s spoils. Small monsters marked with a condition join the pay list only from that point of the story (the shops\' progress flags, named here by the quests that raise them). Hunt pay: lb_goods_sale_list_build; drops: em_set_kill_record (tools/disc/shops.js, argosy.js).', argUnlocksNote: 'Everything the Rare Trade unlocks once instead of selling an item: each one is bought a single time, then it leaves the list. With the land that offers it, its price in Rare Trade commodities, when it appears and the unlock it needs first.', argNeeds: 'needs',
  argNote: 'The Argosy stays in the village 4 days, then sails for 4–5, 5–7 or 6–9 days when it stops in one, two or three lands; a Voyage Aid handed over shortens the absence (%a). Request Stopovers picks the lands; each one opens with the progress shown under its name. Each land has its own offers in both trades.',
  argTradeNote: 'Trade: pay with the goods of the Goods tab. An offer costs its base price (shown) at a rate rolled for every offer at each visit: 80 %, 100 % or 120 % (usually 10, 80 and 10 in a hundred; in three visits out of ten 30, 60 and 10). One to four goods are wanted at each visit and count 150 %.',
  argRareNote: 'Rare Trade: fixed prices, paid with the rare goods of the Goods tab. The rows marked “%u” are not items: the trade unlocks them once (fleet boats, pig costumes, Smithy codices, Cha-Cha tomes, dances, a mask).',
  argGoodsNote: 'What each good is worth when you pay with it. From the Argosy tables in the PAL main.dol (lb_barter_* in the decompilation).',
  mw: 'Moga Woods', mwHunted: 'Hunted', mwCaptured: 'Captured', mwKilled: 'Killed', mwVariant: 'Rare variant', mwPay: 'Hunt pay', mwDrops: 'Sent to the village', rolls: n => n === 1 ? '1 roll' : `${n} rolls`,
  mwNote: 'Each kill in a Moga Woods free hunt rolls the monster\'s table into the hunt\'s reward box, which you take in the village: a large monster 2 times when hunted and 4 times, on its capture table, when captured; a small monster once, on a second table for its rare variant (rolled when it appears). The chance is per roll; the rest of the table gives nothing, and nothing is rolled once the monster\'s count passes 99. From em_set_kill_record in the decompilation and the PAL main.dol.',
  resUnit: 'Res', events: 'Events', eventQ: 'Event quest', onlineArena: 'Online Arena', mainRewards2: 'Main rewards, second row', evRestr: 'Requirement', evNoChance: 'event',
  evNote: 'Event quests and the online Arena quests (Grudge Match) were downloaded from Capcom\'s servers and are not on the disc. These are the reconstructions of the MH3SP fan server project, rebuilt from videos of the original events: names, texts, monsters, maps and reward items are what the videos show, but the reward chances are not known (the game never shows them), so none is given here, and some requirements may differ from the originals. In English only. The supply box comes from the disc\'s supply lists.',
  evQuestNote: (f, u) => `Reconstruction by the MH3SP project (file “${esc(f)}” in <a href="${u}" target="_blank" rel="noopener">its event folder</a>), from videos of the original event: reward chances unknown, details may differ.`, decorSrc: 'The furnishing this genre gives when its research reaches 100 points',
  noSource: { 47: 'No source on the disc: none of the supply boxes on the disc holds it (its description calls it a supply item), and no other table or code that hands items over names it.' },
  otherWays: 'Other ways to get it', or: ' or ', tpost: 'Trading Post · Loc Lac City (online)', tpostSub: c => `Only during the sandstorm (offers 11–15 of the list). Price, one of: ${c}`, tpostNote: 'The Trading Post offers come from the online server, not the disc (the game reads them from the server notice; trades 11–15 show only during the sandstorm event, and you pay one of the listed prices). This trade is the one the MH3SP project rebuilt from the <a href="https://monsterhunter.fandom.com/wiki/Loc_Lac_City" target="_blank" rel="noopener">wiki list</a> and two videos of the original servers (<a href="https://youtu.be/Ie_9lRIZF20?t=478" target="_blank" rel="noopener">1</a>, <a href="https://youtu.be/lPFQW3B1Kt0?t=84" target="_blank" rel="noopener">2</a>), where it is the 13th offer both times.', comboFail: 'A failed combination', unlimited: 'Never runs out: loading it uses none (Unlimited shots)',
  spitCook: m => `Cook ${m} on a spit`, spitStage: { 1: 'Take it off at the first stage (well done instead with BBQ Expert)', 2: 'Take it off at the right moment', 4: 'Leave it on too long' },
  farmExtra: 'Also from this section', farmFiller: 'A missed harvest gives this instead of the goods', farmTrap: t => `With ${t} as the boost, per harvest`, farmTrapSub: 'Per harvest with this boost item',
  grade3: n => ` (${n}% at grade 3)`, grade3only: ' at grade 3 only', supply: 'Supply box', supDrop: 'Supply drop during the quest', supplyIn: 'In the supply box', supMany: n => `In the supply box of ${n} quests.`, forged: 'Forged at the Smithy',
  supNote: 'From the quest\'s supply list in the PAL main.dol (quest_entry_setup in the decompilation). In the city the box holds a share for every hunter, summed here; the supply drops arrive during the quest (timed, or late in it).',
  hunted: 'Hunted', captured: 'Captured', perKill: 'per kill', shopSold: 'Sold in shops',
  vbuy: 'Resource value', breakSrc: 'Part break', farm: 'Farm', farmGoods: 'Goods', farmBoost: 'Boost items', farmNote: 'The goods of each farm section with their cost in Resources, once the section is open, and the items that boost it.',
  chacha: 'Cha-Cha', ccInfo: 'Overview', ccMasks: 'Masks', ccAbilities: 'Abilities', ccDances: 'Dances',
  ccNote: 'Cha-Cha, the Shakalaka who follows you on village quests: how he joins, grows, eats, and how his Masks, Abilities and Dances work. Every number comes from the game’s tables and from the code that uses them (durations at the game’s 30 frames per second).',
  ccHowJoin: 'How he joins', ccJoin: 'After this urgent quest Cha-Cha becomes your companion; talk to him in the village to take him on a quest or leave him at home.',
  ccGame: 'The game’s own help', ccGrow: 'Level, Valor and Mastery',
  ccGrowNote: 'After every quest he took part in and that you did not fail, Cha-Cha gains experience (his Level: attack, defense and new Abilities) and Valor (his stamina, and less fear of monsters), and the Mask he wore gains Mastery. Experience comes from the monsters slain or captured on the quest, whoever dealt the last blow; Valor from the time the quest lasted. Feeding him during the quest adds a bonus to both.',
  ccLevels: 'Levels', ccLevel: 'Level', ccExp: 'Exp', ccAtk: 'Attack', ccDef: 'Defense', ccLearns: 'Learns',
  ccValor: 'Valor', ccValorLv: 'Valor level', ccStamina: 'Stamina', ccValorNote: 'Stamina is what his Dances use; it comes back with time. Feeding can raise it past the table, up to 150.',
  ccValorTime: 'Valor per quest', ccMinutes: 'Quest length (minutes)', ccValorGain: 'Valor',
  ccExpMon: 'Experience per monster', ccExpNote: 'Each monster slain or captured on the quest adds this much experience (every one of a kind counts). Monsters not listed give none.',
  ccFeed: 'Feeding him', ccFeedNote: 'Hand him food during a quest: it heals him and adds an experience and Valor bonus to the quest’s result, at most +100 experience and +10 Valor per quest. Max health and max stamina stop at 150.',
  ccMaxHp: 'Max health', ccHp: 'Health', ccMaxSta: 'Max stamina', ccFull: 'full',
  ccBadMeat: l => `${l}: he eats them too, angrily (anger +50, experience +10, Valor +1), and the poison, paralysis or sleep works on him (Antidotal stops the poison). Any other item you hand him goes into his pouch.`,
  ccBehave: 'How he behaves',
  ccBehaveNote: 'When his health runs out he goes down and gets back up after 2 minutes (1 with Speedy Recovery; never with Last Stand). Damage fills his anger gauge (twice as fast with Rage); when it is full he gets angry and stops listening. The worn Mask decides how often he gathers, how he fights and when he runs, and gives its special power when you send him the signal. With your weapon sheathed he does not attack.',
  ccMasksNote: 'Cha-Cha wears one Mask at a time: it changes his stats and behaviour, has a special power, and holds the Abilities (sigils) you draw on it. Each Mask has its own Mastery, which rises while he wears it and gives more Ability slots and stronger effects.',
  ccMastery: 'Mastery', ccMasteryLv: 'Mastery', ccMasteryPts: 'Points', ccMasteryNote: 'After each quest the worn Mask gains Mastery points equal to the Valor the quest gave, times the Mask’s rate (shown on its page).',
  ccHowGet: 'How to get it', ccWhat: 'What it does', ccByMastery: 'By Mastery level', ccSlots: 'Ability slots',
  ccGather: 'Chance to gather when near a gathering point', ccGain: 'Mastery rate',
  ccMod: ['Attack', 'Defense', 'Stamina recovery', 'Max health'],
  ccLampTime: 'Fire', ccAirOn: 'Air', ccMarkOn: 'Monster marks', ccRest: 'Rest before next use', ccGrillWait: 'Wait before the next roast', ccPotStage: 'Highest list reached',
  ccStart: 'from the start', ccStory: 'story', ccRequest: 'Villager Request',
  ccStartMask: 'Cha-Cha wears it when he joins.',
  ccStoryMask: 'Story: after Cha-Cha tells you about the giant sea dragon, the Village Chief has the Wyverian Artisan restore the mask of the old statue, and Cha-Cha gets it. You need it underwater for the last part of the story.',
  ccArgosyMask: 'A one-time unlock of the Argosy’s Rare Trade.',
  ccReq: 'A Villager Request: talk to the Chief’s Son, then deliver these with Villager Requests.',
  ccPotReq: 'Deliver this Villager Request for the farm (talk to the Chief’s Son first); the Head Farmer then gives Cha-Cha the Mask when you talk to him.',
  ccAfterReq: 'It appears only after this earlier request:', ccAvail: 'Available',
  ccSpecialShort: ['No special power', 'Lights a fire', 'Air underwater', 'Transforms items', 'Roasts meat', 'Marks large monsters', 'Attacks with bombs'],
  ccSpecial: [
    'No special power. He gathers a lot (half the times he passes a gathering point) and fights in melee.',
    'Give the signal and he lights a fire (the time grows with Mastery), which also scares monsters; then a new signal lights it again. With this Mask he keeps attacking small monsters. Gathers rarely.',
    'Give the signal underwater and he releases a stream of air: stay near him and your Oxygen fills up. The air lasts and rests as shown; it gets longer, and the rest shorter, with Mastery.',
    'Hand him an item of the first list: every 30 seconds it turns into an item of the next list, in one of five kinds chosen at random (a kind just chosen is less likely to come again), one of the two items of that kind. Give the signal to take the item out. Mastery decides how far up the lists the pot can go. He fights from a distance.',
    'Hand him Raw Meat and he roasts it for you: the result depends on the chances below; after a roast he waits before the next. He stays at the back and throws his boomerang.',
    'Give the signal and he marks the large monsters on your map for a few seconds, then rests. He never attacks with this Mask, except when he gets angry: then he throws Dung Bombs.',
    'Every attack of his becomes a bomb, like a Felyne’s (stronger with Bombardier).',
  ],
  ccPotChain: 'Item lists', ccPotIn: 'List 1 (what you can hand him)', ccPotStageN: n => `List ${n}`, ccPotCat: n => `Kind ${n}`,
  ccPotNote: 'Each step takes an item of a list to the next list, in the kind rolled for that step; items of list 2 and later can go on, as far as the Mastery allows (table above). An item in none of the lists stays as it is.',
  ccAbilNote: 'Abilities are the sigils drawn on a Mask: each Mask has 0 to 3 slots by its Mastery. Cha-Cha learns them by levelling up, by being on quests where certain monsters are slain or captured, and from the Argosy’s tomes; the four element sigils he knows from the start.',
  ccAbilRules: 'Slot rules', ccRules: 'Only one element or status sigil (Fire, Water, Ice, Thunder, Dragon, Poison, Paralysis, Sleep) per Mask. Element Atk Up needs an element sigil on the same Mask, Ailment Atk Up a status one. Hunter and Gatherer exclude each other, and so do Seven Lives and Last Stand.',
  ccLearn: 'Learned', ccSlay: m => `${m} slain or captured`,
  ccEff: {
    1: 'Sets a Shock Trap, once per quest. The chance he does it when he can depends on the time left: 100 % with more than 25 minutes, 75 % over 20, 50 % over 15, 25 % over 10, 5 % below.',
    2: 'His hits deal fire. Any element or status sigil halves his normal attack and adds element or status worth a quarter of his attack.', 3: 'His hits deal water (attack halved, see Fire Attack).', 4: 'His hits deal ice (attack halved, see Fire Attack).', 5: 'His hits deal thunder (attack halved, see Fire Attack).', 6: 'His hits deal dragon (attack halved, see Fire Attack).',
    7: 'Element damage ×1.3.', 8: 'One hit in three poisons (attack halved, see Fire Attack).', 9: 'One hit in three paralyses (attack halved).', 10: 'One hit in three puts to sleep (attack halved).', 11: 'Status ×1.3.',
    12: 'Stun (KO) value of his hits ×1.2.', 13: '20 % of his hits are critical: damage ×1.25.', 14: 'Attack +20 %.', 15: 'Defense +20 %.', 16: 'Chance to block an attack 40 % instead of 10 %.',
    17: 'Runs 20 % faster (on land).', 18: 'Gets back up after 1 minute instead of 2.', 19: 'Never gathers; attack and defense +20 %, stamina ×1.2.', 20: 'Notices gathering points from 1.5× farther and gathers 20 points more often.',
    21: 'Each time he gets back up, attack and defense ×1.06, up to 7 times.', 22: 'Does not get back up once down; attack and defense +50 %, stamina ×1.5.', 23: 'Anger builds twice as fast.',
    24: 'Roars do not stop him.', 25: 'Wind pressure and tremors do not stop him.', 26: 'Never poisoned.', 27: 'Stronger bombs when he attacks like a Felyne (False Felyne Mask).',
  },
  ccDanceNote: 'Cha-Cha dances when you do a Gesture near him, and on his own. He keeps two Dances (chosen in his menu once he knows three); every dance is a sequence of two of them, and each of the four sequences has its own effect, for the hunters in his area and often for himself. Each effect uses stamina.',
  ccCombos: 'Dance combinations', ccCombosNote: 'Row: first dance, column: second dance. With Dances A and B he can perform A+A, A+B, B+B and B+A.', ccFirst: '1st', ccSecond: '2nd', ccSta: 'stamina', ccEffects: 'Effects',
  ccDanceEff: [
    'Draws the monsters’ attention to Cha-Cha for 30 s.', 'Attack +3 for 3 min (Cha-Cha +3 %).', 'Attack +5 for 3 min (Cha-Cha +5 %).', 'Defense +10 for 3 min (Cha-Cha too).', 'Defense +20 for 3 min (Cha-Cha too).',
    'Cures poison (Cha-Cha too).', 'Health +20 (Cha-Cha too).', 'Health +50 (Cha-Cha too).', 'In a hot or cold area: the matching drink effect for 5 min.', 'Weatherbreaker for 3 min (Cha-Cha too).',
    'Stamina does not drop for 3 min.', 'A flash, like a Flash Bomb.', 'A sonic blast, like a Sonic Bomb.', 'Cures every status and blocks them for 3 min.',
  ],
  kitchen: 'Felyne Skills', ksCourse: n => `Course ${n}`, ksExtra: 'Extra course', ksRolls: 'How a meal gives them', ksMeal: 'Meal',
  ksRoll: n => `Skill ${n}`, ksRare: n => n ? `${n} rare ingredient${n > 1 ? 's' : ''}` : 'No rare ingredient', ksOffline: 'Offline', ksOnline: 'Online', ksNever: 'never',
  ksAlt: n => `if no extra: ${n}% for one more course`,
  ksWhat: 'What it does', ksWhen: 'When it can be drawn', ksHowGet: 'How a meal gives it', ksIfMenu: 'If on today’s menu', ksAny: n => `Over any menu (1 in ${n})`,
  ksMenu: (l, n) => `Before each meal the kitchen draws one skill from each list; this one belongs to the ${l} list of ${n} skills, so it is on the menu about 1 time in ${n} (more often while some skills of the list cannot be drawn yet). The table gives the chance the meal activates it, once it is on the menu and over any menu.`,
  ksDetNote: 'Courses: each successful skill roll takes one of the four courses still left at random, so a course on the menu is activated with the sum of the roll chances divided by 4. Extra course: the extra roll’s chance. Effects from the code that checks the skill.',
  ksNote: 'The skills the Felyne cook adds to a meal, up to four. The game has no text for what they do: each effect below is read from the code that checks the skill. Before each meal the kitchen draws one skill from each of the four course lists and one from the extra list (with the seed kept in the save file, drawn again after every meal); the meal then rolls up to three of the four courses and the extra one, with the chances of the table. Food effects wear off when you faint. Durations are given at the game’s 30 frames per second.',
  ksTblNote: 'Each skill roll takes one of the courses still left; a 0 % roll is skipped. The rare ingredients are those of the pair you pick.',
  ksEff: {
    1: 'Each carve point of a monster has a 50 % chance of one more carve (not added to Carving Master’s own 50 %).',
    2: 'Each carve point of a monster has a 25 % chance of one more carve.',
    3: 'Every heal +10 % (items, healing shots and the heals other hunters give you), with Recovery Up on top. Antidote Herb and Bitterbug eaten raw always cure poison (otherwise only half of the time).',
    4: 'Stamina used ×0.75. With Constitution +1 ×0.5, with Constitution −1 ×0.9 instead of ×1.2, with Constitution −2 ×1.01 instead of ×1.35; nothing more with Constitution +2.',
    5: 'Barrel Bomb S, Barrel Bomb L and Bounce Bomb blow up as their + versions (Barrel Bomb S+, Barrel Bomb L+, Bounce Bomb+).',
    6: 'Status build-up ×1.125, as Status Atk Up: on melee weapons the two do not add up; on Poison, Sleep, Paralysis and Tranq Knives they do. Bowgun status shots ×1.125.',
    7: 'Each hit you take has a 1 in 4 chance to deal ×0.7 damage.',
    8: 'Each hit you take has a 1 in 8 chance to deal ×0.7 damage.',
    9: 'When a horn (Health, Antidote, Demon or Armor Horn) would break, it has a 50 % chance not to.',
    10: 'When a Pickaxe or Bug Net would break, it has a 25 % chance not to.',
    11: 'The Veggie Elder you can talk to on some quests (item swaps and gifts) always keeps talking, up to seven talks; without it, from the third talk the chance he goes on falls to 50, 30, 15 and 5 %.',
    12: 'Combination success +20 % (on top of the Combination skills).',
    13: 'Combination success +10 % (on top of the Combination skills).',
    14: 'Gathering points run dry less often: past their sure gathers, each gather empties the point with a 2/32 chance instead of 5/32 (1/32 with Gathering +1 or +2, 6/32 with Gathering −1).',
    15: 'Normal S damage ×1.1.',
    16: 'Quest rewards: once the second Extra reward comes out, the third is sure (instead of the Luck chance, 22/32 without Luck skills).',
    17: 'Ultra Lucky Cat half of the time (one coin flip per reward roll).',
    18: 'With 10 health or less (10 % of the base 100): attack ×1.35 and defense ×1.5.',
    19: 'Hits that bounce off use half the sharpness (1 point instead of 2).',
    20: 'Sprinting uses half the stamina: 30 per second instead of 60 (Marathon Runner halves it again).',
    21: 'Thrown items fly 1.5 times as fast and deal double damage: Stones, Paintballs, Flash, Sonic and Tranq Bombs and the Throwing Knives (Dung Bombs: double damage only). Dung Bombs always combine.',
    22: 'You no longer flinch in surprise when a monster spots you.',
    23: 'While you carry an egg or a heavy item: sprinting uses half the stamina (a quarter with Marathon Runner), and the light hit reactions no longer make you drop it.',
    24: 'While you carry an egg or a heavy item, the light hit reactions no longer make you drop it.',
    25: 'The large monsters of the quest roll weaker levels (the level sets their health, attack and defense): the roll that is normally −2 to +2 (5, 15, 50, 20, 10 %) becomes −2, −1 or 0 (20, 30, 50 %), and the one of −1 to +1 (25, 50, 25 %) becomes −1 or 0 (50 %). Offline quests only.',
    26: 'In the quests with a random start, you always start in the same area: Deserted Island area 4, Sandy Plains 11, Flooded Forest 8, Tundra 1, Volcano 10.',
    27: 'Quest points ×1.5 (main goal and subquests).',
    28: 'After you get up from a knock-back, a flinch, a fall or paralysis, 0.6 s without being hit instead of 0.2 s.',
    29: 'After you get up from a knock-back, a flinch, a fall or paralysis, 0.4 s without being hit instead of 0.2 s.',
    30: 'Bowgun shots ×1.05 damage (all but Wyvernfire), but deviation one level worse: Steadiness +1 only cancels it, Steadiness +2 works as +1, with Steadiness −1 deviation goes to the worst level.',
    31: 'Kicks deal five times the damage.',
    32: 'The hits of the Shadowbox gesture deal five times the damage.',
    33: 'Climbing: the quick climb uses half the stamina, and the light hit reactions no longer knock you off.',
    34: 'Climbing: the light hit reactions no longer knock you off.',
    35: 'Carving: the light hit reactions no longer stop you (as Carving Pro and Carving Master).',
    36: 'No hard landing after a long fall or jump: you land on your feet.',
    37: 'After 5 seconds in the Kick Back gesture (sitting on the ground): attack +15 for 30 seconds, once per rest.',
    38: 'When one of your hits bounces, the attack you follow up with from the recoil is stronger: each bounce followed up in a row raises the cut and impact rate ×1.05 (×1.05, ×1.1025…), as a sharper edge would. On the Great Sword (charged slash from the recoil) the first follow-up already counts; on the other weapons the rate is set as the move starts, so the bonus begins with the second one in a row. Any other move starts the count again.',
    39: 'The meal’s own bonuses (health, stamina, attack, defense and the others) stay after you faint; without it they stop.',
    40: 'KO (stun) value of your hits ×1.1, Exhaust S included.',
    41: 'Quest reward money ×2 (main goal and subquests).',
    42: 'Felvine Bombs always combine, and their blast value goes from 100 to 150: the Melynxes it hits stay drunk (and stop stealing) for 4 minutes instead of 2.',
    43: 'Crag S blast: damage and fire ×1.5. Ballista and cannon shots ×1.1.',
    44: 'Once per quest, a hit that would make you faint when you have 64 health or more leaves you at 1 health instead.',
    45: 'Dung Bombs always combine, and their dung value becomes 150 (180 with Dung Bomb Expert alone, 200 with both).',
    46: 'Lowered elemental resistance (−30 to one element) lasts 1 minute instead of 2, lowered defense (−20 %) 90 seconds instead of 3 minutes.',
    47: 'Burning ground no longer hurts you (normally 1 health every 8 frames, about 4 per second).',
    48: 'When a large monster pins you down, each step of the struggle to break free needs half the presses: 6 or 8 instead of 12 or 16.',
    49: 'The large monsters show on the map for the first 30 seconds of the quest, as with a Psychoserum.',
    50: 'Sharpening takes 1, 2 or 3 strokes (chances 1/8, 2/8, 5/8) instead of 4; Speed Sharpening still sharpens in one.',
  },
  fleet: 'Fishing Fleet', fleetFish: 'Fishing', fleetTreasure: 'Treasure', fleetHunt: 'Hunting', days: 'days', resources: 'Resources', fleetNote: 'Each voyage brings back four draws from its table (the forecast of the day it sets out can change that: see Forecasts); the chance is per draw. Voyage Aids (%a): the first three add draws from the fishing, treasure or hunting table, three on a voyage of their own kind and one on a voyage of another kind. The table is that of the highest voyage of the aid’s kind, at or below the voyage’s level, that the fleet can pick on the day the boat comes back. The level 3 voyages open only on a “We made a few upgrades” day, so on any other day %{234} on %{v3} draws from %{v2} and %{235} on %{v7} from %{v6}; hunting has no level 3 and also skips the hunting voyages not unlocked yet.',
  fleetForecast: 'Forecasts', fcBoats3: '3 boats', fcBoats12: '1–2 boats', fcRegion: '(destination)', fcSaid: 'Forecast', fcEffectH: 'Effect', fcNote: 'Every day each boat draws one of these forecasts, with the chances of the column for the size of the fleet, and the fishermen say it. The (destination) is drawn too, among the fishing and treasure voyages the fleet can pick. The draws of a voyage depend on the forecast of the day it sets out; the level +1 also counts on the day it comes back (Voyage Aids).',
  fcEffect: ['Always 5 draws instead of 4 on a voyage to that destination', 'On a voyage to that destination: 6 draws or 3, 50% each', 'On a voyage to that destination: 20% chance of 5 draws', 'Boat level +1: the level 3 voyages (%{v3}, %{v7}) can be picked', 'The voyage takes one day less (at least one)', 'Any voyage: 20% chance of 5 draws', 'Nothing special', 'The hunting voyages can be picked'],
  decor: 'Decor Center', offers: 'Offers', decorOther: 'Elsewhere', decorOtherNote: 'Furnishings the Decor Center never gives, with where to get them instead. They do not count toward the furnishings award, which counts only the 24 of the Decor Center.', decorNote: 'The furnishing each genre gives when its research reaches 100 points; the next one is drawn in advance (MHTri-furnishings shows it from your save and helps you get the ones you are missing).', offersNote: 'The goods a genre can ask for: each research offers six of them. Base points on the right; the offer adds or removes up to the range shown (it includes the +5 of the visit bonus), and some offers also give up to %b points to another genre.',
  shardFrom: 'Polished from a shard', noRecipe: 'The game data has no forging or upgrade recipe for this piece.',
  talismans: 'Talismans', shards: 'Shards', outcomes: 'Different results', anySkill: 'Chance of this skill', notObtainable: 'no charm can give this talisman',
  myTalismans: 'My talismans', addTalisman: 'Add talisman', editTalisman: 'Edit talisman', myTalEmpty: 'No saved talismans. Add the ones you own with the + button: the Armor Set Builder can pick them and the Armor Set Search can try each of them.',
  myTalNote: 'The talismans you own, saved in this browser. Under each one: the charms that can give it, with the chance of each.', fromMine: 'From my talismans', talMode: 'Talisman to use', talOne: 'The one below', talMine: n => `Each of my talismans (${n})`, talNoneUseful: 'None of your talismans helps these skills: searched without a talisman.', talAny: 'Any talisman the game can give', talNone: 'No talisman needed', easiestTal: 'Easiest talisman first',
  wFilter: 'Weapon filter', allKinds: 'All types', anyEl: 'Any', noEl: 'No element or status', withHidden: 'Count hidden element / status', minAttack: 'Minimum attack', minAffinity: 'Minimum affinity', minSlots: 'Minimum slots', minSharp: 'Minimum sharpness', withSharpUp: 'With Sharpness +1', minRarity: 'Minimum rarity', sortBy: 'Sort by', elValue: 'Element / status value', reset: 'Reset', anyPhial: 'Any phial',
  charmNote: 'What each charm and shard can really turn into. The game rolls them from a random-number loop of 5400 values, so only about 30% of the combinations its tables allow can come out; the chance is the share of that loop (a press at a random moment). Tables and roll from MHTri-charms, which can also time the press for a wanted result.',
  setsearch: 'Armor Set Search', results: 'Results', setSearch: 'Armor Set Search', addSkill: 'Add skill', options: 'Options', includeHR: 'Include High Rank armor', noNeg: 'No negative skills', searching: 'Searching… sets found:', noSets: 'No set reaches these skills.', saveSet: 'Open in the Armor Set Builder', searchHint: 'Pick up to five skills, then tap the search button. Torso Up and the decorations of every slot (armor, weapon, talisman) are used.', stoppedEarly: 'The search stopped early (20 s or 20,000 sets): more sets may exist; adding a skill narrows it.',
  bowgun: 'Bowgun Builder', bowguns: 'Bowgun Builder', newBowgun: 'New bowgun', bgEmpty: 'No bowguns yet. Tap + to create one.', bgPickFrame: 'Pick a frame to see the combined stats.',
  light: 'Light', medium: 'Medium', heavy: 'Heavy', lvShort: 'Lv',
  bowgunNote: 'Combined as the game does: attack = frame at its level + barrel; reload and recoil = frame + stock; range = frame × barrel; deviation = frame, corrected by the barrel; weight, affinity, slots and ammo = all three parts. Weight up to 29 makes a light bowgun, 71 and over a heavy one. Skills are applied as the game does: ammo skills only add to ammo the bowgun already loads, and Load Up adds 1 to every loadable ammo.',
  newSet: 'New set',
  asbEmpty: 'No sets yet. Tap + to create one.',
  equipment: 'Equipment',
  weapon: 'Weapon',
  talisman: 'Talisman',
  addDeco: 'Add decoration',
  freeSlots: 'Free slots',
  choose: 'Tap to choose',
  torsoNote: 'Each Torso Up piece repeats the points of the chest and its decorations.',
  combos: 'Combining',
  comboNote: 'In the order of the in-game combination list. Success rate without skills or Combo Books; quantity made per combination.',
  locations: 'Locations',
  point: 'Point',
  table: 'Table',
  gathering: 'Gathering',
  gatherNote: 'Gathering points by area, with the chance of each item per gather. Low Rank quests and High Rank quests place different points; Moga Woods has its own. A random point appears at one of several spots in its area. Fishing: the fish caught with any bait, then with each special bait that changes them. In the arenas the points hold the supplies you can pick up.',
  area: 'Area', gathers: 'gathers', rndSpot: 'random, 1 of %d spots', rndOne: 'random', rare: 'rare, not always there',
  gt: { hand: 'Gather', water: 'Underwater', mine: 'Mining', bug: 'Bug catching', fish: 'Fishing' }, withBait: 'with %s', camp: 'Base Camp',
  large: 'Large',
  small: 'Small',
  wishlists: 'Wishlists',
  wishlist: 'Wishlist',
  newWishlist: 'New wishlist',
  addToWishlist: 'Add to wishlist',
  addedTo: 'Added to',
  cancel: 'Cancel',
  del: 'Delete',
  wlItems: 'Items',
  wishEmpty: 'No wishlists yet. Tap + to create one.',
  wishHint: 'Add weapons, armor and decorations with the bookmark button on their page.',
  ownedNote: 'Tap + and − to track how many materials you already have.',
  weight: 'Weight',
  ammo: 'Ammo', shot: 'Shot', heal: 'Heals', shotDmg: 'Damage per hit', hits: 'hits', pellets: 'pellets', shotSt: { poison: 'Poison', para: 'Paralysis', sleep: 'Sleep', tranq: 'Tranquilize' },
  shotNote: 'Values of the shot\'s attack record on the disc (damage per hit before the attack and hitzone multipliers; element and status per hit). Hits of the piercing shots and pellets of Pellet S come from the shot\'s flight parameters; the blasts of Crag and Clust S, the cut of Slicing S and the two forms of Sub S are built by the shot\'s code (read from its disassembly). Pellet S carries a water value: the shot code scales it with the distance band like the damage, and the hit adds it through the water hitzone, so the pellets do deal water damage.',
  shotFixed: 'fixed, no hitzone', blast: 'Blast', bomblets: 'bomblets', stunV: 'Stun', exhaustV: 'Exhaust', cutHit: 'Cut', fuse: 'after', frames: 'frames',
  subLand: 'On land', subWater: 'Underwater', shotBuff: 'Raises the attack (Demon S) or defense (Armor S) of the hunters it hits: no damage', shotBand: 'by distance',
  bestW: 'Best weapons', bwPart: 'Part', bwMove: 'Move', bwQuest: 'Quest', bwNoQuest: 'No quest (defense ×1)', bwRage: 'Enraged', bwAlt: n => `Hitzones: ${n}`,
  bwPhial: 'Sword mode (phial active)', bwSpirit: 'Spirit gauge', bwSpiritN: ['Empty', 'White', 'Yellow', 'Red'], bwAvg: 'Affinity as an average', bwDraw: 'Draw attack',
  bwAtkSkill: 'Attack', bwCrit: 'Critical Eye', bwElSkill: 'Element Atk', bwHealth: 'Low health', bwFort: 'Fortify (faints)', bwDrug: 'Demondrug', bwSeed: 'Might Seed / Pill',
  bwItems: 'Items', bwSkills: 'Skills', bwNone: 'None', bwDef: 'Monster defense', bwRes: 'Damage per hit', bwPhys: 'Raw', bwEl: 'Elem.', bwKo: 'KO',
  bwNote: 'Damage of one hit of the chosen move with every weapon of the type, worked out as the game does (hit_damage_em, Pl_attack_set_sub, em_damage_bonus_apply): (true attack + items and skills) / 100 × motion value × sharpness × the larger of cut hitzone × cut rate and impact hitzone × impact rate, plus element × elemental sharpness × elemental hitzone, then × the quest level\'s defense (× the anger rate when enraged). With the affinity as an average, a critical counts the motion value ×1.25 (×0.75 when negative); blue, white and purple sharpness add 5, 10 and 15 to a positive affinity. Motion values, cut / impact rates, KO values and sharpness tables are read from the PAL main.dol; move names describe the move, they are not official. Not counted: the start and end of a swing at red to yellow sharpness (×0.4 / ×0.5), the sweet spot of some swings (×1.05), sleep (×3), traps (×1.1).',
  dmgCalc: 'Damage estimate', dmgMon: 'Monster', dmgAmmo: 'Ammo', dmgBand: 'Distance', dmgUw: 'Underwater', dmgZone: 'Part', dmgRaw: 'Raw', dmgEl: 'Elem.', dmgHit: 'Per hit', dmgShot: 'Per shot',
  dmgNoAmmo: 'This bowgun loads no ammo that deals damage.', felyne: 'Felyne skills', bandN: n => `band ${n}`,
  dmgNote: 'Per hit = shot value × true attack / 100 (with the skills below), capped at 255, × the part\'s Shot hitzone / 100, plus the element × the part\'s elemental hitzone / 100; the average with the affinity counts a critical shot as ×1.25 (×0.5 when the affinity is negative) on the raw part only. Per shot multiplies by the hits of piercing shots or the pellets of Pellet S, and adds the Crag S blast or the Clust S bomblets, whose damage is fixed. As in the game\'s code (quest_data.rso shot set-up): Normal / Pierce / Pellet S Up ×1.1 / ×1.1 / ×1.3, Felyne Sharpshooter ×1.1 on Normal S, Felyne Temper ×1.05 on every shot but Wyvernfire, Element Atk ×1.2 / ×0.85 on Flaming, Water, Thunder and Freeze S, Felyne Bombardier ×1.5 on the Crag S blast. Rapid fire and the quest\'s damage modifiers are not counted.',
  ammoFrame: 'Rounds per load. A bowgun loads the sum of its frame, barrel and stock: the barrel and stock add rounds and can add ammo this frame lacks. Load Up skills add more.',
  ammoPart: 'Rounds this part adds per load to the frame\'s, including ammo the frame lacks.',
  reload: 'Reload',
  range: 'Range',
  quests: 'Quests',
  // what each skill activation does in game, read from the code that checks it (Pl_Skill_ck call sites of the
  // InusualZ/mhtri-decomp, constants from main.dol .sdata2); keyed by activation id. 30 frames = 1 second.
  skEff: {
    1: 'Poison never takes hold: the poison timer is not started and poison damage is cancelled.',
    2: 'While poisoned you lose 2 Health per tick instead of 1, so poison deals double damage over the same time.',
    3: 'Paralysis never takes hold: the paralysis build-up from hits is ignored.',
    4: 'Paralysis lasts twice as long (150 frames → 300, about 5 s → 10 s).',
    5: 'Sleep never takes hold: sleep build-up from hits is ignored.',
    6: 'Sleep lasts twice as long (240 frames → 480, 8 s → 16 s).',
    7: 'Each time you would be stunned there is a 50 % chance the stun is cancelled.',
    8: 'Stun never takes hold.',
    9: 'Shaking out of a stun takes twice as many stick inputs.',
    10: 'Mud and snow no longer slow you down when you are caught in them.',
    11: 'Monsters build 20 % less hate towards you (×0.8, at least 1 point), so they target you less often.',
    12: 'Monsters build 50 % more hate towards you (×1.5), so they target you more often.',
    13: 'Maximum Health +20.', 14: 'Maximum Health +50.', 15: 'Maximum Health −10.', 16: 'Maximum Health −30.',
    17: 'Red Health comes back 1 point every 30 frames instead of every 60 (twice as fast).',
    18: 'Red Health comes back 1 point every 15 frames instead of every 60 (four times as fast).',
    19: 'Red Health comes back 1 point every 120 frames instead of every 60 (half as fast).',
    20: 'Red Health comes back 1 point every 240 frames instead of every 60 (a quarter as fast).',
    21: 'Sharpness drops at half the rate: each loss is halved (a loss of 1 has a 50 % chance to be skipped).',
    22: 'Sharpness drops twice as fast: each loss is doubled.',
    23: 'One more level of the weapon\'s sharpness bar is opened (+50 sharpness points, up to the bar\'s maximum).',
    24: 'Attacks no longer bounce off hard parts: a hit that would deflect counts as a normal hit. Great Sword charges are not cancelled by it either.',
    25: 'Affinity +10 %.', 26: 'Affinity +20 %.', 27: 'Affinity +30 %.',
    28: 'Affinity −5 %.', 29: 'Affinity −10 %.', 30: 'Affinity −15 %.',
    31: 'Whetstone sharpening finishes after one stroke instead of several.',
    32: 'Whetstone sharpening takes one stroke more.',
    33: 'Blocking: the attack\'s guard level is lowered by 10, so you are pushed back less and lose less Stamina when guarding.',
    34: 'Blocking: the attack\'s guard level is lowered by 20.',
    35: 'Blocking: the attack\'s guard level is raised by 10, so you are pushed back more.',
    37: 'Lets you block attacks that normally cannot be guarded.',
    38: 'With your weapon drawn, attacks that it could block are blocked automatically.',
    39: 'Bowgun reload speed +2 steps.', 40: 'Bowgun reload speed +3 steps.', 41: 'Bowgun reload speed +4 steps.',
    42: 'Bowgun reload speed −1 step.', 43: 'Bowgun reload speed −2 steps.', 44: 'Bowgun reload speed −3 steps.',
    45: 'Bowgun recoil −2 steps.', 46: 'Bowgun recoil −3 steps.', 47: 'Bowgun recoil −4 steps.',
    48: 'Bowgun recoil +1 step.', 49: 'Bowgun recoil +2 steps.', 50: 'Bowgun recoil +3 steps.',
    54: 'Clip of Normal S Lv1-3 +3.',
    55: 'Clip of Pierce S Lv1 +2.', 56: 'Clip of Pierce S Lv2-3 +2 (Lv1 too).',
    57: 'Clip of Pellet S Lv1 +2.', 58: 'Clip of Pellet S Lv2-3 +2 (Lv1 too).',
    59: 'Clip of Crag S Lv1 +1.', 60: 'Clip of Crag S Lv2-3 +1 (Lv1 too).',
    61: 'Clip of Clust S Lv1 +1.', 62: 'Clip of Clust S Lv2-3 +1 (Lv1 too).',
    63: 'Status (poison, paralysis, sleep) of your weapon ×1.125.', 64: 'Status of your weapon ×0.9.',
    65: 'Element of your weapon ×1.2.', 66: 'Element of your weapon ×0.85.',
    68: 'Maximum Stamina wears down at half the usual rate.',
    69: 'Maximum Stamina never wears down over time.',
    70: 'Maximum Stamina wears down faster: one extra point on every other tick.',
    71: 'Maximum Stamina wears down twice as fast.',
    72: 'Food that raises maximum Stamina raises it by 150 more internal points.',
    73: 'Like Gourmand, food raises maximum Stamina by 150 more; drinking a recovery item also has a 1-in-3 chance to give the same bonus.',
    74: 'Attack +10 (true raw).', 75: 'Attack +15.', 76: 'Attack +20.',
    77: 'Attack −5.', 78: 'Attack −10.', 79: 'Attack −15.',
    80: 'Defense +10.', 81: 'Defense ×1.05, then +10.', 82: 'Defense ×1.1, then +10.',
    83: 'Defense −10.', 84: 'Defense ×0.95, then −10.', 85: 'Defense ×0.9, then −10.',
    86: 'Each hit has a 25 % chance to deal only 70 % of its damage (at least 1).',
    87: 'Each hit has a 25 % chance to deal 130 % of its damage.',
    88: 'Blocks the small monster roars (you are not stopped by them).',
    89: 'Blocks every monster roar, small and large.',
    90: 'Melynx cannot steal items from you.',
    91: 'Potions, Herbs and the Might / Adamant Seeds also reach the hunters near you, at reduced strength: a Potion (30 Health for you) heals them 15, a Herb 10, an Adamant Seed gives them 10, a Might Seed 5.',
    92: 'Like Wide-Range +1 at double strength: a Potion heals them 30, a Herb 20, an Adamant Seed gives 20, a Might Seed 10.',
    93: 'Carrying an egg or ore no longer slows you down (as when carrying the light Powderstone).',
    124: 'In hot areas you lose no Health from heat.',
    125: 'Heat never hurts you, not even in volcanic areas, and lava floors deal no damage either.',
    126: 'Heat drains Health faster: every 60 frames instead of 90 in hot areas (40 instead of 60 in volcanic ones).',
    127: 'Heat drains Health even faster: every 45 frames instead of 90 in hot areas (30 instead of 60 in volcanic ones).',
    128: 'Cold no longer drains your maximum Stamina in cold areas.',
    129: 'Cold never drains your maximum Stamina, not even in freezing areas.',
    130: 'Cold drains maximum Stamina faster (step 3 instead of 2 in cold areas, 4 instead of 3 in freezing ones).',
    131: 'Cold drains maximum Stamina much faster (step 4 instead of 2 in cold areas, 6 instead of 3 in freezing ones).',
    132: 'Weak wind pressure no longer stops you.',
    133: 'No wind pressure stops you, and the strongest one only staggers you lightly.',
    134: 'The large monsters are always shown on the map.',
    135: 'The large monsters are never shown on the map, even with a Psychoserum.',
    136: 'Gathering points give more: the chance of one more gather becomes 1 in 3 instead of 1 in 5.',
    137: 'Gathering points give more: one more gather every time (1 in 1 instead of 1 in 5).',
    138: 'Gathering points give less: one more gather only 1 in 9 instead of 1 in 5.',
    140: 'Gathering, mining and bug-catching animations play 1.3-1.4 times faster (instead of 1.1) and the wait before you can gather again is 25 % shorter.',
    141: 'Pickaxes and Bug Nets break 25 % less often (a break roll is skipped 1 time in 4).',
    142: 'Pickaxes and Bug Nets break 50 % less often (a break roll is skipped 1 time in 2).',
    143: 'Pickaxes and Bug Nets break more often: 1 time in 4 their break chance doubles.',
    144: 'Pickaxes and Bug Nets break much more often: 1 time in 2 their break chance doubles.',
    145: 'Quest rewards: each extra reward row is kept with 26 in 32 instead of 22 in 32 (81 % instead of 69 %), so you get more items.',
    146: 'Quest rewards: each extra reward row is kept with 29 in 32 (91 %).',
    147: 'Quest rewards: each extra reward row is kept with 16 in 32 (50 %).',
    148: 'Quest rewards: each extra reward row is kept with 8 in 32 (25 %).',
    149: 'A biting fish pulls the float twice as long (more time to hook it), and each fishing spot gives 3 catches instead of 2.',
    150: 'The large monster is shown on the map for a limited time, as if painted (its timer runs down while shown).',
    151: 'The large monster is always shown on the map, as if it were always painted.',
    152: 'Healing items heal 25 % more.', 153: 'Healing items heal 25 % less.',
    154: 'Combination success rate +15 %.', 155: 'Combination success rate +25 %.', 156: 'Combination success rate +45 %.',
    157: 'Combination success rate −5 %.', 158: 'Combination success rate −10 %.', 159: 'Combination success rate −15 %.',
    160: 'Combinations always succeed.',
    161: 'Invulnerability of a roll: 10 frames instead of 6.', 162: 'Invulnerability of a roll: 12 frames instead of 6.',
    163: 'In the low-Health state, Defense rises by 45 instead of the usual 30.',
    164: 'With low Health, Attack ×1.3 and Defense +45 instead of +30.',
    165: 'With low Health, Attack ×0.7 and Defense only +21.',
    166: 'Items with a lasting effect (drinks, seeds and similar) last 1.5 times longer.',
    167: 'Buff items last two thirds as long.',
    168: 'Stamina drains at half the rate while dashing and during other continuous drains; actions that cost a fixed amount (such as the one charged by this code) cost 16 instead of 30.',
    169: 'Continuous stamina drain counts double every 5th frame; the fixed-cost action costs 36 instead of 30.',
    170: 'Bowgun: one more shot in the clip of every ammo the gun loads.',
    171: 'Bowgun deviation one step smaller.', 172: 'Bowgun deviation one step smaller (two with Felyne Temper).', 173: 'Bowgun deviation one step larger.',
    175: 'Potions and other drinks are drunk 1.8 times faster.', 176: 'Drinks 1.8 times faster and meat eaten 1.7 times faster.',
    177: 'Eating and drinking take longer: the animation plays extra loops.',
    178: 'Carving cannot be interrupted: you are not knocked back while carving.',
    179: 'Like Carving Pro, and each carve has a 50 % chance to give one more carve.',
    180: 'Monster tremors no longer stagger you.',
    181: 'BBQ Spit: stopping at the early (rare) stage already gives a Well-done Steak instead of a Rare Steak, so the good window is much wider.',
    182: 'Your rolls slide further (an extra push during the roll).',
    183: 'Draw attacks (attacking right as you unsheathe) are always critical (affinity 100 %).',
    184: 'Setting traps and placing barrel bombs play at double animation speed.',
    185: 'Stamina spent on evading, guarding and so on ×0.75 (×0.5 with Felyne Black Belt).',
    186: 'Stamina spent on evading, guarding and so on ×0.5.',
    187: 'Stamina spent ×1.2 (×0.9 with Felyne Black Belt).', 188: 'Stamina spent ×1.35 (×1.01 with Felyne Black Belt).',
    189: 'Capture rewards: 3 rows instead of 2 (one more with two monsters).',
    190: 'The monster\'s icon on the map flashes when it can be captured, that is when its Health is at or below its capture share (the Capturable row on the monster pages; em_motion_window_ck).',
    191: 'Gauges fill 20 % faster (Long Sword spirit, Switch Axe phial) and charges take 20 % fewer frames.',
    192: 'Gauges fill 20 % slower and charges take 20 % more frames.',
    193: 'Underwater the oxygen gauge drops every 256 frames instead of every 128 (half as fast).',
    194: 'Underwater the oxygen gauge drops every 103 frames instead of every 128.',
    195: 'Weak water currents no longer push you.', 196: 'No water current pushes you.',
    197: 'Swimming 5-10 % faster.', 198: 'Swimming 10 % slower.',
    199: 'Draw attacks can stun (KO) monsters: a blade draw attack deals impact KO damage.',
    200: 'Fire, water, ice and thunder blights do not affect you.',
    201: 'Lets the weapon\'s hidden element or status work: weapons with a value in brackets get it, without the bracket penalty.',
    202: 'Every time a hunter of the party faints, your Attack rises: ×1.1 after the first faint, ×1.2 after the second.',
    203: 'Bowgun rapid fire shoots one more shot per burst.',
          },
  skHow: 'Skill points add up from the armor, the decorations and the talisman you wear. When the total reaches the points of an activation below (or drops to a negative one), that skill is active; of one tree only the furthest activation reached counts.',
  keyQ: 'Key', urgentQ: 'Urgent', qk_kill: 'Slay / hunt quest', qk_capture: 'Capture quest', qk_gather: 'Gathering / delivery quest', unlockedBy: 'Unlocked by', keyFor: 'Key quest for', hrNeeded: 'Hunter Rank %d or higher', anyOf: 'Any %d of these %n', storyEvent: 'A village story scene also has to play on the way.',
  village: 'Village',
  city: 'City',
  arena: 'Arena',
  goal: 'Goal',
  subquest: 'Subquest',
  fee: 'Fee',
  rewardZ: 'Reward',
  time: 'Time',
  minutes: 'min',
  location: 'Location',
  client: 'Client',
  hrp: 'HRP',
  faint: 'Faint penalty',
  failCond: 'Failure',
  mainRewards: 'Main rewards',
  subRewards: 'Subquest rewards',
  questOf: 'Quest',
  carveBody: 'Body carve',
  carveTail: 'Tail carve',
  carveOther: 'Other carve',
  carves: 'carves',
  carve1: 'carve',
  shiny: 'Shiny drop',
  capture: 'Capture',
  breakOf: 'Break:',
  questReward: 'Quest rewards',
  carry: 'Carry',
  buy: 'Buy',
  sell: 'Sell',
  g_ammo: 'Ammo',
  languageNote: 'Names and descriptions of monsters, items, equipment, skills, quests and places come from the PAL disc in the chosen language.',
};
// in-game vocabulary, shown in the game-data language like every other game name
const GAME_TERMS = {
  it: { ph: ['','Potere','Elemento','Paralisi','Drago'], st: ['','Veleno','Paralisi','Sonno'], sh: ['Rosso','Arancione','Giallo','Verde','Blu','Bianco','Viola'], pit: 'Trappola a fossa', shock: 'Trappola shock', stun: 'Stordimento', exhaust: 'Sfinimento', elders: 'Draghi anziani' },
  en: { ph: ['','Power','Element','Paralysis','Dragon'], st: ['','Poison','Paralysis','Sleep'], sh: ['Red','Orange','Yellow','Green','Blue','White','Purple'], pit: 'Pitfall Trap', shock: 'Shock Trap', stun: 'Stun', exhaust: 'Exhaust', elders: 'Elder Dragons' },
  fr: { ph: ['','Puissance','Élément','Paralysie','Dragon'], st: ['','Poison','Paralysie','Sommeil'], sh: ['Rouge','Orange','Jaune','Vert','Bleu','Blanc','Violet'], pit: 'Piège-trappe', shock: 'Piège électrique', stun: 'Étourdissement', exhaust: 'Épuisement', elders: 'Dragons anciens' },
  es: { ph: ['','Fuerza','Elemento','Parálisis','Dragón'], st: ['','Veneno','Parálisis','Sueño'], sh: ['Rojo','Naranja','Amarillo','Verde','Azul','Blanco','Morado'], pit: 'Trampa de foso', shock: 'Trampa eléctrica', stun: 'Aturdimiento', exhaust: 'Agotamiento', elders: 'Dragones ancianos' },
  de: { ph: ['','Kraft','Element','Lähmung','Drache'], st: ['','Gift','Lähmung','Schlaf'], sh: ['Rot','Orange','Gelb','Grün','Blau','Weiß','Lila'], pit: 'Fallgrube', shock: 'Schockfalle', stun: 'Betäubung', exhaust: 'Erschöpfung', elders: 'Ältere Drachen' },
};

// Best weapons tab: names of the moves (they describe the move, from the act handlers; not official names) and the
// Classic Controller inputs, as on MHTri-weakness
const MOVE_TERMS = {"it":{"mv":{"vslash":"Fendente","combo":"Colpo della combo","follow":"Colpo successivo","charged2":"Colpo caricato (2ª carica)","shield":"Colpo di scudo","second":"Secondo colpo","double":"Doppio colpo (per colpo)","spin":"Colpo rotante","single":"Colpo singolo","finish":"Colpo finale","rising":"Colpo ascendente","charge":"Colpo caricato","super1":"Carica liv. 3 da fermo (1° colpo)","chargem":"Colpo caricato in movimento","spinhit":"Carica liv. 3 in movimento (ogni giro)","spinend":"Carica liv. 3 in movimento (colpo finale)","afterspin":"Colpo dopo la rotazione","mid":"Affondo medio","high":"Affondo alto","sweep":"Spazzata","counter":"Contrattacco","thrust":"Affondo","spirit":"Lama spirito","spirit3":"Lama spirito 3","round":"Taglio rotante spirito","fade":"Taglio in ritirata","spiritx":"Lama spirito (colpo senza consumo)","three":"Colpo in tre fasi","morph":"Colpo con trasformazione","charged":"Colpo caricato"},"seq":{"h":" (tieni)","r":"rilascia","s":" + stick","b":" + stick indietro","m":"muovi lo stick"},"lv":" liv. {n}","hit":[""," (1° colpo)"," (2° colpo)"," (3° colpo)"],"land":"A terra","water":"Sott'acqua","keys":"Tasti del Classic Controller con gli attacchi sui tasti. Su un controller in stile PlayStation: X = △, A = ○, Y = □, B = ✕. Per le cariche, il livello dipende da quanto tieni premuto."},"en":{"mv":{"vslash":"Vertical slash","combo":"Combo hit","follow":"Follow-up strike","charged2":"Charged attack (2nd charge)","shield":"Shield bash","second":"Second strike","double":"Double strike (per hit)","spin":"Spinning slash","single":"Single strike","finish":"Finisher","rising":"Rising strike","charge":"Charged attack","super1":"Lv3 charge standing (1st hit)","chargem":"Charged attack while moving","spinhit":"Lv3 charge moving (per spin)","spinend":"Lv3 charge moving (finisher)","afterspin":"Strike after the spin","mid":"Mid thrust","high":"High thrust","sweep":"Sweep","counter":"Counter","thrust":"Thrust","spirit":"Spirit blade","spirit3":"Spirit blade 3","round":"Spirit roundslash","fade":"Fade slash","spiritx":"Spirit blade (no gauge cost)","three":"Three-stage strike","morph":"Morph strike","charged":"Charged strike"},"seq":{"h":" (hold)","r":"release","s":" + stick","b":" + stick back","m":"move the stick"},"lv":" lv {n}","hit":[""," (hit 1)"," (hit 2)"," (hit 3)"],"land":"On land","water":"Underwater","keys":"Classic Controller buttons, with attacks on the buttons. On a PlayStation-style pad: X = △, A = ○, Y = □, B = ✕. For charges, the level depends on how long you hold."},"fr":{"mv":{"vslash":"Coup vertical","combo":"Coup de combo","follow":"Coup enchaîné","charged2":"Coup chargé (2e charge)","shield":"Coup de bouclier","second":"Deuxième coup","double":"Double coup (par coup)","spin":"Coup tournoyant","single":"Coup simple","finish":"Coup final","rising":"Coup ascendant","charge":"Coup chargé","super1":"Charge niv. 3 à l'arrêt (1er coup)","chargem":"Coup chargé en mouvement","spinhit":"Charge niv. 3 en mouvement (par tour)","spinend":"Charge niv. 3 en mouvement (coup final)","afterspin":"Coup après la rotation","mid":"Estoc moyen","high":"Estoc haut","sweep":"Balayage","counter":"Contre-attaque","thrust":"Estoc","spirit":"Lame spirituelle","spirit3":"Lame spirituelle 3","round":"Coup circulaire spirituel","fade":"Coup en retrait","spiritx":"Lame spirituelle (sans jauge)","three":"Coup en trois temps","morph":"Coup de transformation","charged":"Coup chargé"},"seq":{"h":" (maintenir)","r":"relâcher","s":" + stick","b":" + stick arrière","m":"bouger le stick"},"lv":" niv. {n}","hit":[""," (1er coup)"," (2e coup)"," (3e coup)"],"land":"Sur terre","water":"Sous l'eau","keys":"Boutons de la Manette Classique, attaques sur les boutons. Sur une manette type PlayStation : X = △, A = ○, Y = □, B = ✕. Pour les charges, le niveau dépend de la durée de pression."},"es":{"mv":{"vslash":"Tajo vertical","combo":"Golpe de combo","follow":"Golpe siguiente","charged2":"Ataque cargado (2.ª carga)","shield":"Golpe de escudo","second":"Segundo golpe","double":"Golpe doble (por golpe)","spin":"Golpe giratorio","single":"Golpe simple","finish":"Golpe final","rising":"Golpe ascendente","charge":"Ataque cargado","super1":"Carga nv. 3 parado (1.er golpe)","chargem":"Ataque cargado en movimiento","spinhit":"Carga nv. 3 en movimiento (por giro)","spinend":"Carga nv. 3 en movimiento (golpe final)","afterspin":"Golpe tras el giro","mid":"Estocada media","high":"Estocada alta","sweep":"Barrido","counter":"Contraataque","thrust":"Estocada","spirit":"Hoja espiritual","spirit3":"Hoja espiritual 3","round":"Tajo giratorio espiritual","fade":"Tajo en retirada","spiritx":"Hoja espiritual (sin gasto)","three":"Golpe en tres fases","morph":"Golpe con transformación","charged":"Golpe cargado"},"seq":{"h":" (mantén)","r":"suelta","s":" + stick","b":" + stick atrás","m":"mueve el stick"},"lv":" nv. {n}","hit":[""," (1.º golpe)"," (2.º golpe)"," (3.º golpe)"],"land":"En tierra","water":"Bajo el agua","keys":"Botones del Mando Clásico, con los ataques en los botones. En un mando tipo PlayStation: X = △, A = ○, Y = □, B = ✕. En las cargas, el nivel depende de cuánto mantengas pulsado."},"de":{"mv":{"vslash":"Vertikalhieb","combo":"Kombo-Treffer","follow":"Folgeschlag","charged2":"Aufgeladener Angriff (2. Ladung)","shield":"Schildschlag","second":"Zweiter Schlag","double":"Doppelschlag (pro Treffer)","spin":"Drehhieb","single":"Einzelschlag","finish":"Abschlussschlag","rising":"Aufwärtsschlag","charge":"Aufgeladener Angriff","super1":"Ladung St. 3 im Stand (1. Treffer)","chargem":"Aufgeladener Angriff in Bewegung","spinhit":"Ladung St. 3 in Bewegung (pro Drehung)","spinend":"Ladung St. 3 in Bewegung (Abschluss)","afterspin":"Schlag nach der Drehung","mid":"Mittlerer Stich","high":"Hoher Stich","sweep":"Fegen","counter":"Konter","thrust":"Stich","spirit":"Geistklinge","spirit3":"Geistklinge 3","round":"Geist-Rundumhieb","fade":"Rückzugshieb","spiritx":"Geistklinge (ohne Verbrauch)","three":"Dreistufiger Schlag","morph":"Morph-Schlag","charged":"Aufgeladener Schlag"},"seq":{"h":" (halten)","r":"loslassen","s":" + Stick","b":" + Stick zurück","m":"Stick bewegen"},"lv":" St. {n}","hit":[""," (1. Treffer)"," (2. Treffer)"," (3. Treffer)"],"land":"An Land","water":"Unter Wasser","keys":"Tasten des Classic Controllers, Angriffe auf den Tasten. Auf einem PlayStation-Pad: X = △, A = ○, Y = □, B = ✕. Bei Ladungen hängt die Stufe davon ab, wie lange du hältst."}};

// ---------------------------------------------------------------- state & helpers
let lang = localStorage.getItem('mhtri-db-lang');
if (!LANGS.includes(lang)) lang = (navigator.language || 'en').slice(0, 2);
if (!LANGS.includes(lang)) lang = 'en';
let G = GAME_TERMS[lang];
const N = o => (o && typeof o === 'object') ? (o[lang] ?? o.en ?? Object.values(o)[0]) : (o ?? '');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fmt = n => n.toLocaleString('en-GB');
const sec = f => { const x = f / 30; return (Number.isInteger(x) ? x : +x.toFixed(1)).toLocaleString('en-GB') + ' ' + T.sec; };
const pct = p => (p >= 0.995 ? '≈100' : Math.round(p * 100)) + '%';
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

const P = { // Material Design icon paths (Apache 2.0) + MDI sword
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  reset: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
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
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  check: 'M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  uncheck: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
  award: 'M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z M7 17.5V23l5-2.5 5 2.5v-5.5l-5 2.6z',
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
// the game's own table (decomp hud/layout.cpp equip_kind_icon_tex / weapon_type_icon_tex): atlas cell per equipment kind
const EQ_CELL = { GS: 82, LS: 83, SnS: 81, Hammer: 85, Lance: 84, SwAxe: 89, Frame: 96, Barrel: 97, Stock: 98, Helm: 90, Body: 91, Arm: 92, Waist: 93, Leg: 94, talisman: 40, light: 88, medium: 87, heavy: 86 };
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
// game icons for things that have no item of their own: an item cell standing for them in the game (the Map, the
// Book of Combos, an objet for furnishings, the Rathalos Ruby's gem cell in white for skills), the game's own marks (the quest parchment)
// or a village menu glyph (tools/disc/menuicons.js)
const cellIcon = (ic, col, cls = 'ic') => { const u = iconURL(ic, col); return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${ic}:${col}" alt="">`; };
const MI = DB.menuicons || {};
// the Argosy's one-time unlocks: lb_barter_row_draw draws a once row with lb_item_cell_draw_layout8 and flags 0xC1, and
// flag 1 makes lb_item_cell_draw_layout draw icon 0x22 of the item icon sheet (the "?" cell 34) in the menu colour, white
const unlockIcon = (c = 'ic') => cellIcon(34, '#ffffff', c);
const GI = {
  map: c => itemIcon(42, c), combo: c => itemIcon(575, c), item: c => itemIcon(13, c), quest: c => MI.quest ? `<img class="${c} px" src="${MI.quest}" alt="">` : itemIcon(109, c),
  decor: c => itemIcon(513, c), deco: c => itemIcon(447, c), skill: c => cellIcon(DB.items[174].ic, 0, c),
  weapon: c => eqIcon('GS', 0, c), armor: c => eqIcon('Body', 0, c), asb: c => eqIcon('Helm', 0, c), bowgun: c => eqIcon('Frame', 0, c),
  talisman: c => itemIcon(440, c), award: c => DB.awards && DB.awards[22] ? awIcon(DB.awards[22], c) : svg('award', c),
  fleet: c => MI.fleet ? `<img class="${c} glyph" src="${MI.fleet}" alt="">` : svg('map', c),
  kitchen: c => itemIcon(432, c),
  chacha: c => MI.chacha ? `<img class="${c}" src="${MI.chacha}" alt="">` : DB.maskicons ? `<img class="${c}" src="${DB.maskicons.icon}" alt="">` : itemIcon(438, c),
  farm: c => MI.farm ? `<img class="${c} glyph" src="${MI.farm}" alt="">` : svg('bag', c),
  hr: c => MI.star ? `<img class="${c}" src="${MI.star}" alt="">` : svg('star', c),
};
const gi = (k, cls = 'ic') => GI[k](cls);
// a farm section shows its first good, as the farm menu lists them
const farmIcon = s => s.goods && s.goods.length && DB.items[s.goods[0][0]] ? itemIcon(s.goods[0][0]) : gi('farm');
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
  ['monsters', 'mon'], ['weapons', 'g:weapon'], ['armor', 'g:armor'], ...(DB.quests ? [['quests', 'g:quest']] : []), ['items', 'g:item'], ...(DB.combos ? [['combos', 'g:combo']] : []), ...(DB.gathering ? [['locations', 'g:map']] : []), ['decos', 'g:deco'], ['skills', 'g:skill'], ['asb', 'g:asb'], ['setsearch', 'search'], ...(DB.charms ? [['talismans', 'g:talisman']] : []), ...(DB.decor ? [['decor', 'g:decor']] : []), ...(DB.fleet ? [['fleet', 'g:fleet']] : []), ...(DB.farm ? [['farm', 'g:farm']] : []), ...(DB.kitchen ? [['kitchen', 'g:kitchen']] : []), ...(DB.chacha ? [['chacha', 'g:chacha']] : []), ...(DB.shops ? [['shops', 'g:item']] : []), ...(DB.argosy ? [['argosy', 'g:fleet']] : []), ...(DB.shops && DB.shops.huntPay ? [['moga', 'g:map']] : []), ...(DB.awards ? [['awards', 'g:award']] : []), ['bowgun', 'g:bowgun'], ['wishlists', 'bookmark'],
  '-', ['settings', 'tune'], ['about', 'info'],
];
function drawerIcon(k) {
  if (k === 'mon') return `<img src="${MON[1].icon}" alt="">`;
  if (k.startsWith('g:')) return gi(k.slice(2), '');
  return svg(k);
}
function buildDrawer(active) {
  // the drawer's header: the app's name as a wordmark, as the MH4U Database drawer shows its logo (tools/wordmark.py)
  $('#drawer-head').innerHTML = `<svg role="img" aria-label="${T.app}" xmlns="http://www.w3.org/2000/svg" viewBox="5.0 0.0 504.0 176.7" fill="#fff"><path d="M8.525854513584575 104.70347648261759V0.0H37.54367513876716L79.4250657318142 68.35641250365177H64.16827344434707L104.85305287759275 0.0H133.87087350277534L134.17002629272568 104.70347648261759H102.01110137306456L101.71194858311422 48.46275197195443H106.79754601226993L78.97633654688869 95.280163599182H63.42039146947122L34.40257084428863 48.46275197195443H40.68477943324569V104.70347648261759ZM215.98831434414257 104.70347648261759V0.0H251.2883435582822V104.70347648261759ZM148.0806310254163 104.70347648261759V0.0H183.38066023955594V104.70347648261759ZM180.98743791995327 66.11276657902425V37.09494595384166H218.38153666374524V66.11276657902425ZM287.93456032719837 104.70347648261759V27.372480280455747H257.27139935728894V0.0H353.8977505112474V27.372480280455747H323.234589541338V104.70347648261759ZM359.8808063102542 104.70347648261759V0.0H408.7922874671341Q432.8740870581361 0.0 445.4385042360502 10.619924043236928Q458.0029214139644 21.239848086473856 458.0029214139644 39.488168273444344Q458.0029214139644 51.603856266432956 452.1694420099328 60.35407537248028Q446.3359626059013 69.1042944785276 435.64125036517675 73.74116272275782Q424.9465381244522 78.37803096698802 410.28805141688576 78.37803096698802H379.4753140520012L395.1808355243938 63.86912065439673V104.70347648261759ZM422.55331580484955 104.70347648261759 396.8261758691207 66.56149576394975H434.22027461291265L460.2465673385919 104.70347648261759ZM395.1808355243938 67.7581069237511 379.4753140520012 51.75343266140813H408.04440549225825Q415.3736488460415 51.75343266140813 418.88869412795793 48.46275197195443Q422.4037394098744 45.17207128250073 422.4037394098744 39.488168273444344Q422.4037394098744 33.804265264387965 418.88869412795793 30.51358457493427Q415.3736488460415 27.222903885480576 408.04440549225825 27.222903885480576H379.4753140520012L395.1808355243938 11.218229623137603ZM468.1741162722758 104.70347648261759V0.0H503.4741454864154V104.70347648261759Z"/><path d="M4.985309190297233 175.34988468549287V114.12678936605317H35.1595490263068Q45.392552101127436 114.12678936605317 53.176631363170486 117.84390586759058Q60.96071062521353 121.56102236912798 65.33378886231637 128.3830244190084Q69.7068670994192 135.20502646888883 69.7068670994192 144.738337025773Q69.7068670994192 154.18418601791515 65.33378886231637 161.0499188501666Q60.96071062521353 167.91565168241806 53.176631363170486 171.63276818395548Q45.392552101127436 175.34988468549287 35.1595490263068 175.34988468549287ZM25.626238469422617 159.25695677295442H34.28493337888623Q38.65801161598907 159.25695677295442 41.937820293816195 157.59518704285534Q45.21762897164332 155.93341731275626 47.05432183122652 152.65360863492913Q48.891014690809705 149.37379995710202 48.891014690809705 144.738337025773Q48.891014690809705 140.01541252970196 47.05432183122652 136.77933463424586Q45.21762897164332 133.54325673878975 41.937820293816195 131.88148700869067Q38.65801161598907 130.2197172785916 34.28493337888623 130.2197172785916H25.626238469422617ZM68.74478988725657 175.34988468549287 95.50802869832593 114.12678936605317H115.79911171848309L142.56235052955245 175.34988468549287H121.2217287324906L101.45541510078579 123.92248461716352H109.501879057055L89.73556542535019 175.34988468549287ZM84.6627946703109 164.67957378696195 89.9104885548343 149.8111077808123H118.07311240177657L123.32080628629996 164.67957378696195ZM157.34335497096004 175.34988468549287V130.13225571384953H139.4137341988384V114.12678936605317H195.91390502220702V130.13225571384953H177.9842842500854V175.34988468549287ZM192.765288691493 175.34988468549287 219.52852750256235 114.12678936605317H239.81961052271953L266.5828493337889 175.34988468549287H245.24222753672703L225.47591390502222 123.92248461716352H233.52237786129143L213.75606422958663 175.34988468549287ZM208.68329347454733 164.67957378696195 213.93098735907074 149.8111077808123H242.09361120601298L247.3413050905364 164.67957378696195ZM268.06969593440385 175.34988468549287V114.12678936605317H300.780321147933Q313.4622480355313 114.12678936605317 319.4970960027332 118.63105995026909Q325.5319439699351 123.135330534485 325.5319439699351 130.13225571384953Q325.5319439699351 134.76771864517855 322.95182781004445 138.3973735819739Q320.37171165015377 142.02702851876927 315.4738640245986 144.12610607257864Q310.5760163990434 146.22518362638797 303.40416809019473 146.22518362638797L305.15339938503587 141.50225913031693Q312.32524769388453 141.50225913031693 317.5292107960369 143.51387511938424Q322.7331738981893 145.52549110845152 325.57567475230616 149.330069174731Q328.418175606423 153.13464724101047 328.418175606423 158.4698026902759Q328.418175606423 166.4288050818031 321.8148274683977 170.889344883648Q315.2114793303724 175.34988468549287 302.52955244277416 175.34988468549287ZM288.360778954561 160.9187265030535H300.780321147933Q304.19132217287324 160.9187265030535 305.89682268534335 159.6942645966647Q307.60232319781346 158.4698026902759 307.60232319781346 156.10834044224038Q307.60232319781346 153.74687819420487 305.89682268534335 152.52241628781607Q304.19132217287324 151.29795438142727 300.780321147933 151.29795438142727H286.9613939186881V137.65395028166643H297.98155107618726Q301.4800136658695 137.65395028166643 303.09805261359753 136.47321915764866Q304.7160915613256 135.2924880336309 304.7160915613256 133.10594891507947Q304.7160915613256 130.831948231786 303.09805261359753 129.69494789013925Q301.4800136658695 128.55794754849254 297.98155107618726 128.55794754849254H288.360778954561ZM327.19371370003415 175.34988468549287 353.9569525111035 114.12678936605317H374.24803553126065L401.01127434233 175.34988468549287H379.6706525452682L359.9043389135634 123.92248461716352H367.9508028698326L348.18448923812775 175.34988468549287ZM343.11171848308845 164.67957378696195 348.35941236761187 149.8111077808123H376.52203621455413L381.76973009907755 164.67957378696195ZM425.3255893406218 176.74926972136578Q417.62897164332077 176.74926972136578 410.45712333447216 175.00003842652464Q403.2852750256235 173.2508071316835 398.6498120942945 170.45203705993768L405.2968910146908 155.40864792430392Q409.66996925179365 157.94503330182357 415.0488554834301 159.47561068480957Q420.4277417150666 161.00618806779556 425.5005124701059 161.00618806779556Q428.4742056713358 161.00618806779556 430.17970618380593 160.6126110264563Q431.88520669627604 160.21903398511705 432.67236077895456 159.47561068480957Q433.45951486163307 158.73218738450208 433.45951486163307 157.6826486075974Q433.45951486163307 156.02087887749832 431.6228220020499 155.0588016653357Q429.7861291424667 154.0967244531731 426.7687051588657 153.44076271760767Q423.75128117526475 152.78480098204224 420.1653570208404 152.04137768173476Q416.5794328664161 151.29795438142727 412.9497779296207 150.07349247503848Q409.3201229928254 148.84903056864968 406.30269900922445 146.83741457958237Q403.2852750256235 144.82579859051506 401.4485821660403 141.54598991268796Q399.6118893064571 138.26618123486082 399.6118893064571 133.36833360930564Q399.6118893064571 127.68333190107197 402.8042364195422 123.00413818737192Q405.99658353262726 118.32494447367189 412.3375469764263 115.52617440192608Q418.67851042022545 112.72740433018026 428.1243594123676 112.72740433018026Q434.3341305090536 112.72740433018026 440.3689784762555 114.03932780131112Q446.40382644345743 115.35125127244197 451.21421250427056 118.06255977944572L445.0044414075845 133.0184873503374Q440.45644004099756 130.74448666704393 436.21455415100786 129.6074863253972Q431.9726682610181 128.47048598375048 427.9494362828835 128.47048598375048Q424.97574308165355 128.47048598375048 423.2265117868124 128.9952553722028Q421.47728049197127 129.52002476065513 420.7338571916638 130.3946404080757Q419.9904338913563 131.26925605549627 419.9904338913563 132.31879483240095Q419.9904338913563 133.89310299775798 421.8271267509395 134.81144942754958Q423.6638196105227 135.72979585734117 426.68124359412366 136.34202681053557Q429.6986675777246 136.95425776372997 433.32832251452 137.65395028166643Q436.9579774513153 138.35364279960288 440.5439016057396 139.57810470599168Q444.12982576016395 140.80256661238047 447.1472497437649 142.81418260144778Q450.1646737273659 144.82579859051506 452.0013665869491 148.06187648597117Q453.83805944653227 151.29795438142727 453.83805944653227 156.10834044224038Q453.83805944653227 161.70588058573202 450.6457123334472 166.38507429943206Q447.4533652203621 171.06426801313208 441.156132558934 173.90676886724893Q434.8588998975059 176.74926972136578 425.3255893406218 176.74926972136578ZM458.12367611889306 175.34988468549287V114.12678936605317H507.8893064571233V129.69494789013925H478.4147591390502V159.78172616140677H509.02630679877007V175.34988468549287ZM477.0153741031773 151.73526220513756V136.8667961989879H504.303382302699V151.73526220513756Z"/></svg>`;
  $('#drawer-items').innerHTML = NAV.map(x => x === '-' ? '<li class="sep"></li>' :
    `<li><a href="#/${x[0]}" class="${x[0] === active ? 'on' : ''}"><span class="di">${drawerIcon(x[1])}</span>${T[x[0]]}</a></li>`).join('');
}
function openDrawer(open, fromBack) {
  if (open && PINNED.matches) return;
  const was = $('#drawer').classList.contains('open');
  if (open && !was) overlayPush('drawer');
  if (!open && was && !fromBack) overlayPop();
  $('#drawer').classList.toggle('open', open); $('#drawer').style.transform = ''; $('#scrim').style.opacity = '';
  $('#drawer').setAttribute('aria-hidden', String(!open));
  $('#scrim').hidden = !open;
}
$('#scrim').onclick = () => openDrawer(false);
// a drawer link replaces the drawer's history entry, so Back from the new page returns to the page under the drawer
$('#drawer-items').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault();
  $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true;
  const to = a.getAttribute('href');
  if (history.state && history.state.ov) { if (to === location.hash) history.back(); else { history.replaceState(null, '', to); onNav(); } }
  else location.hash = to;
});
$('#search-btn').innerHTML = svg('search');
$('#search-close').innerHTML = svg('back');
let isTop = true, curActive = '', startN = 0;
// Back with no page of this session behind it (the installed app reopens on the last page it showed, alone in its
// history) would do nothing, and an inner page has no menu button: go up to the page's section instead
function goBack() {
  const canBack = navN > startN || (!STANDALONE && history.length > 1);
  if (canBack) return history.back();
  navKind = 'back'; location.replace('#/' + (curActive || 'monsters'));
}
$('#nav-btn').onclick = () => isTop ? openDrawer(true) : goBack();
// wide screens keep the drawer pinned on the left (style.css): no menu button on top-level pages, no edge drag
const PINNED = matchMedia('(min-width: 960px)');
function syncPinned() {
  $('#nav-btn').hidden = isTop && PINNED.matches;
  if (PINNED.matches && $('#drawer').classList.contains('open')) openDrawer(false);
  $('#drawer').setAttribute('aria-hidden', String(!PINNED.matches && !$('#drawer').classList.contains('open')));
}
PINNED.addEventListener('change', syncPinned);
$('#search-btn').onclick = () => { location.hash = '#/search'; };
$('#search-close').onclick = () => goBack();
let searchTimer;
$('#search-input').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => renderSearch($('#search-input').value), 120); });

function chrome({ title, top = false, tabs = null, tab = null, base = '', active = '', action = null, fab = null }) {
  isTop = top; curActive = active;
  const ab = $('#act-btn');
  ab.hidden = !action;
  if (action) { ab.innerHTML = svg(action.icon); ab.setAttribute('aria-label', action.label || ''); ab.onclick = action.run; }
  const fb = $('#fab');
  fb.hidden = !fab;
  if (fab) { fb.innerHTML = svg(fab.icon); fb.onclick = fab.run; }
  $('#nav-btn').innerHTML = svg(top ? 'menu' : 'back');
  syncPinned();
  $('#tb-title').textContent = title;
  document.title = title === T.app ? T.app : `${title} · ${T.app}`;
  const tb = $('#tabs');
  if (tabs) {
    tb.hidden = false;
    tb.innerHTML = tabs.map(([k, label]) => `<button data-k="${k}" class="${k === tab ? 'on' : ''}">${esc(label)}</button>`).join('');
    tb.onclick = e => { const b = e.target.closest('button'); if (b) { navKind = 'tab'; location.replace(base + '/' + b.dataset.k); } };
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
// decoration slots drawn with the equipment screen's own marks (tools/disc/menuicons.js): `used` slots hold a jewel,
// then the empty ones, then one "no slot" mark per missing slot up to 3 (`none` false leaves those out)
const slotImg = k => `<img class="slot${k === 'slotNone' ? ' none' : ''}" src="${(DB.menuicons || {})[k]}" alt="">`;
const slotsTxt = (n, used = 0, none = true) => {
  if (!(DB.menuicons || {}).slot) return n ? '◯'.repeat(n) + (none ? '—'.repeat(3 - n) : '') : none ? '———' : '';
  return `<span class="slotimgs" title="${n}">` + slotImg('slotFull').repeat(Math.min(used, n)) + slotImg('slot').repeat(Math.max(0, n - used)) + (none ? slotImg('slotNone').repeat(3 - n) : '') + '</span>';
};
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
  if (s.st) out.push(`<img class="el-ic" src="${DB.ailicon[AILK[s.st]]}" alt="">${short ? '' : esc(G.st[s.st]) + ' '}${s.shid ? '(' + s.sv + ')' : s.sv}`);
  return out.join(' ');
}

// ---------------------------------------------------------------- views
const V = $('#view');
function render(html) { V.innerHTML = html; paintIcons(V); secRestore(); }

// collapsible section headers: a tap on a header hides what follows it up to the next header; the closed headers are
// remembered per kind of page (closing "Create" on one weapon closes it on every weapon)
const SEC_KEY = 'mhtri-db-closed';
const secClosed = (() => { try { return new Set(JSON.parse(localStorage.getItem(SEC_KEY)) || []); } catch { return new Set(); } })();
const secId = h => (location.hash.split('/')[1] || '') + '|' + [...h.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
const isSec = el => el.classList.contains('sec') && !el.classList.contains('mini');
function secSet(h, closed) {
  h.classList.toggle('closed', closed);
  for (let n = h.nextElementSibling; n && !isSec(n); n = n.nextElementSibling) n.classList.toggle('sec-hide', closed);
}
function secRestore() { if (secClosed.size) V.querySelectorAll('.sec:not(.mini)').forEach(h => { if (secClosed.has(secId(h))) secSet(h, true); }); }
V.addEventListener('click', e => {
  const h = e.target.closest('.sec');
  if (!h || !isSec(h) || e.target.closest('a, button, input, select, label')) return;
  const closed = !h.classList.contains('closed'), id = secId(h);
  secSet(h, closed);
  if (closed) secClosed.add(id); else secClosed.delete(id);
  localStorage.setItem(SEC_KEY, JSON.stringify([...secClosed]));
});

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
  const names = { poison: DB.ailn[lang][0], sleep: DB.ailn[lang][1], para: DB.ailn[lang][2], stun: G.stun, exhaust: G.exhaust };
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
function weakBlock(m) {
  if (!m.weak) return '';
  return `<div class="props">${prop(T.capAt, m.weak[1] + '%')}${prop(T.weakAt, m.weak[0] + '%')}</div><div class="note">${T.weakNote}</div>`;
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
      h += `<tr><td>${i === 1 ? `${itemIcon(k === 'pit' ? 3 : 4)}${esc(G[k])}` : `<span style="padding-left:26px"></span>`} <small>${T.attempt} ${i}${i === n ? '+' : ''}</small></td>${r.map(b => `<td>${sec(at(b, i))}</td>`).join('')}</tr>`;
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
  for (const [zi, z] of m.zones.entries()) {
    const bk = m.breaks.find(b => N(b.n) === N(z.n));
    body += `<tr data-z="${zi}"><td>${esc(N(z.n))}${bk ? `<span class="mark">${bk.k === 'c' || bk.k === 's' ? '✂' : '✦'}</span>` : ''}</td>${z.v.map((v, i) => `<td class="${i < 8 ? cls(v, i) : ''}">${v}</td>`).join('')}</tr>`;
    if (z.alt) body += `<tr class="alt" data-z="${zi}"><td>↳ ${esc(N(m.altn))}</td>${z.alt.map(v => `<td>${v}</td>`).join('')}</tr>`;
  }
  let h = `<div class="tbl"><table class="dmg"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  if (m.altn) h += `<div class="note">↳ <b>${esc(N(m.altn))}</b>: ${esc(N(m.altd))}</div>`;
  // elemental weakness summary (best zone per element), like the GHS "weakness" strip
  const best = [3, 4, 5, 6, 7].map(i => [i, Math.max(...m.zones.map(z => Math.max(z.v[i], z.alt ? z.alt[i] : 0)))]).sort((a, b) => b[1] - a[1]);
  const fig = m.img && m.zmap ? `<div class="hero zfig"><div class="zwrap"><img src="${m.img}" alt=""><canvas class="zov" width="${m.zmap.w}" height="${m.zmap.h}"></canvas></div><div class="zsel">${T.tapPart}</div>${hiddenZones(m).length ? `<div class="note">${esc(T.hidParts(hiddenZones(m).map(z => N(m.zones[z].n)).join(', ')))}</div>` : ''}</div>` : '';
  h = fig + secH(T.element) + `<div class="props">${best.map(([i, v]) => prop(DB.el[lang][i - 3], `<img src="${DB.elicon[i]}" alt="">${v ? '★'.repeat(v >= 25 ? 3 : v >= 15 ? 2 : 1) : '✕'}`)).join('')}</div>` + secH(T.damage) + h;
  return h;
}
// Damage tab: tap a part on the render or a row of the table to light that part up (as on MHTri-weakness).
// m.zmap is the render's per-pixel zone map: run-length pairs (zone index or 255 for background, count).
function unpackZones(w, h, rle) {
  const b = atob(rle), px = new Uint8Array(w * h);
  for (let i = 0, k = 0; i < b.length; i += 2) { const n = b.charCodeAt(i + 1); px.fill(b.charCodeAt(i), k, k + n); k += n; }
  return px;
}
function zonePixels(m) { return m._zpx || (m._zpx = unpackZones(m.zmap.w, m.zmap.h, m.zmap.rle)); }
// zones hidden in the drawing (m.zmap.under): drawn striped over the part that covers them when selected
function hiddenPixels(m) { return m.zmap.under ? (m._zun || (m._zun = unpackZones(m.zmap.w, m.zmap.h, m.zmap.under))) : null; }
const hiddenZones = m => { const un = hiddenPixels(m); return un ? [...new Set(un)].filter(v => v !== 255) : []; };
function wireZones(m) {
  const cv = V.querySelector('canvas.zov'); if (!cv) return;
  const { w, h } = m.zmap, px = zonePixels(m), un = hiddenPixels(m), ctx = cv.getContext('2d'), lbl = V.querySelector('.zsel');
  const rows = [...V.querySelectorAll('table.dmg tr[data-z]')];
  let cur = null;
  const draw = z => {
    const img = ctx.createImageData(w, h), D = img.data;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const v = px[i]; if (v === 255) continue;
      const o = i * 4, r = x < w - 1 ? px[i + 1] : 255, d = y < h - 1 ? px[i + w] : 255, l = x > 0 ? px[i - 1] : 255, u = y > 0 ? px[i - w] : 255;
      const edge = (r !== 255 && r !== v) || (d !== 255 && d !== v);
      if (z == null) { if (edge) { D[o] = D[o + 1] = D[o + 2] = 0; D[o + 3] = 70; } continue; }
      if (v !== z) {
        if (un && un[i] === z && (x + y) % 6 < 3) { D[o] = 0xff; D[o + 1] = 0x80; D[o + 2] = 0x00; D[o + 3] = 200; continue; }
        D[o] = D[o + 1] = D[o + 2] = 255; D[o + 3] = 185; continue;
      }
      const rim = r !== v || d !== v || l !== v || u !== v;
      if (rim) { D[o] = 0xff; D[o + 1] = 0x6f; D[o + 2] = 0x00; D[o + 3] = 255; } else { D[o] = 0xff; D[o + 1] = 0x98; D[o + 2] = 0x00; D[o + 3] = 70; }
    }
    ctx.putImageData(img, 0, 0);
  };
  const select = z => {
    cur = z === cur ? null : z;
    draw(cur);
    rows.forEach(tr => tr.classList.toggle('on', +tr.dataset.z === cur));
    lbl.textContent = cur == null ? T.tapPart : N(m.zones[cur].n);
    lbl.classList.toggle('on', cur != null);
  };
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left) / r.width * w), y = Math.floor((e.clientY - r.top) / r.height * h);
    let v = px[y * w + x];
    if (v === 255 || v === undefined) { // a near miss on a thin part (tail tip, horn): take the closest zone pixel within a few pixels
      let best = 1e9; v = null;
      for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
        const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const q = px[Y * w + X], dd = dx * dx + dy * dy; if (q !== 255 && dd < best) { best = dd; v = q; }
      }
      if (v == null) { if (cur != null) select(cur); return; }
    }
    select(v);
    const tr = rows.find(t => +t.dataset.z === v); if (tr) tr.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  rows.forEach(tr => tr.addEventListener('click', () => {
    select(+tr.dataset.z);
    if (cur != null) cv.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
  draw(null);
}
// ----- Best weapons tab: one hit of a chosen move with every weapon of a type against one part, ranked
// Formula of hit_damage_em (Pl/pl_hit.cpp), Pl_attack_set_sub and fn_80270018 (Pl/pl_act.cpp), em_damage_bonus_apply
// (enemy): numbers in DB.motions (tools/disc/motions.js) and DB.defScale / DB.angerDef (tools/disc/quests.js).
const BW_KEY = 'mhtri-db-bestw';
const bwDefault = () => ({ k: 'GS', mv: 0, zi: {}, alt: false, q: '', rage: false, up: false, awk: true, avg: true, draw: false, atk: 0, ce: 0, el: 0, hp: 0, fort: 0, charm: false, talon: false, drug: 0, seed: 0, sp: 0, ph: true, dcrit: false, pdraw: false });
const bwLoad = () => { try { return Object.assign(bwDefault(), JSON.parse(localStorage.getItem(BW_KEY)) || {}); } catch { return bwDefault(); } };
// top sharpness colour of a weapon (segments red..purple from the disc, else the stored top colour)
const bwSharp = (w, up) => { const a = w.d && (up ? w.d.sharpUp : w.d.sharp); if (a) { let t = 0; a.forEach((v, i) => { if (v > 0) t = i; }); return t; } return up ? w.s.sh1 : w.s.sh; };
// the levels a quest may spawn the monster at (roll 1: ±2, roll 2: ±1) and their defense rates
function bwQuestDef(em, qs) {
  const D = DB.defScale && DB.defScale[em]; if (!D || !qs) return null;
  const d = qs.roll === 1 ? [-2, -1, 0, 1, 2] : qs.roll === 2 ? [-1, 0, 1] : [0];
  const v = d.map(x => D[Math.min(60, Math.max(0, qs.lv + x))]);
  return { def: D[Math.min(60, Math.max(0, qs.lv))], lo: Math.min(...v), hi: Math.max(...v) };
}
function bwHit(c, w, mvE, hz, def) {
  const M = DB.motions, C = M.classes[w.k], K = M.consts, s = w.s, tr = Math.trunc;
  const [name, lv, mv, , , blunt, ko0, withEl] = mvE;
  const sh = bwSharp(w, c.up);
  // fn_80270018: items and skills on the true attack, cap 700, / 100
  let a = w.d.raw + (c.charm ? 6 : 0) + (c.talon ? 9 : 0) + [0, 3, 5][c.drug] + [0, 10, 25][c.seed] + [0, 10, 15, 20, -5, -10, -15][c.atk];
  if (c.hp === 1) a = tr(a * K.adrenaline); else if (c.hp === 2) a = tr(a * K.worry);
  if (c.fort) a = tr(a * K.fortify[c.fort]);
  const rate = Math.max(1, Math.min(700, a)) / 100;
  // Pl_attack_set_sub: spirit gauge, power phial, then the critical
  let life = mv;
  if (w.k === 'LS' && c.sp) life = tr(life * K.spirit[c.sp]);
  const ph = w.k === 'SwAxe' && c.ph ? s.ph : 0;
  if (ph === 1) life = tr(life * K.phial);
  let eb = tr((s.ev || 0) / 10);
  if (c.el === 1) eb = tr(eb * 1.2); else if (c.el === 2) eb = tr(eb * 0.85);
  if (ph === 2) eb = tr(eb * K.phial);
  const el = ph === 4 ? 5 : s.el, elOn = !!el && (!s.ehid || c.awk || ph === 2 || ph === 4);
  let aff = s.aff + [0, 10, 20, 30, -5, -10, -15][c.ce] + (s.aff > 0 ? M.sharpAff[sh] : 0);
  const draw = c.draw && ko0 < 0; // the draw-attack records carry a negative stun value
  if (draw && c.dcrit) aff = 100;
  aff = Math.max(-100, Math.min(100, aff)); if (sh < 1 || !c.avg) aff = 0;
  // hit_part_rate_get: the larger of cut hitzone × cut rate and impact hitzone × impact rate (blunt-only moves 0 / 100,
  // Great Sword charges their charge rate)
  const cr = blunt ? 0 : (w.k === 'GS' && (name === 'vslash' || name === 'charged2') ? M.charge[lv] : C.cut), br = blunt ? 100 : C.blunt;
  const part = Math.max(cr / 100 * hz[0] / 100, br / 100 * hz[1] / 100);
  const cut = M.sharpRaw[sh] * part, e = elOn && withEl ? M.sharpEl[sh] * eb * hz[2 + el] / 100 : 0;
  const one = L => { const p = rate * L * cut, x = p + e; let t = x > 0 && x < 1 ? 1 : tr(x); if (t > 0) { t = tr(t * def); if (t < 1) t = 1; } return { p: p * def, t }; };
  const n = one(life), k = aff > 0 ? one(tr(life * K.crit)) : aff < 0 ? one(Math.max(1, tr(life * K.critNeg))) : n, pr = Math.abs(aff) / 100;
  const koV = ko0 > 0 ? ko0 : draw && c.pdraw ? -ko0 : 0;
  return { tot: n.t * (1 - pr) + k.t * pr, p: n.p * (1 - pr) + k.p * pr, e: e * def, ko: tr(koV * M.sharpSt[sh]), sh, elOn, el };
}
function viewBestWeapons(m) {
  const c = bwLoad(), M = DB.motions, MT = MOVE_TERMS[lang] || MOVE_TERMS.en;
  if (!M.classes[c.k]) c.k = 'GS';
  const moves = M.classes[c.k].moves; if (!moves[c.mv]) c.mv = 0;
  const zi = Math.min(c.zi[m.id] || 0, m.zones.length - 1), z = m.zones[zi];
  const useAlt = c.alt && m.altn && z.alt, hz = useAlt ? z.alt : z.v;
  // quests with this monster: value "<quest id>:<index in q.mons>"
  const qs = [];
  for (const q of (DB.quests || []).slice().sort((a, b) => 'vcae'.indexOf(a.reg) - 'vcae'.indexOf(b.reg) || a.rank - b.rank || a.star - b.star))
    q.mons.forEach((x, i) => { if (x.em === m.id) qs.push({ v: q.id + ':' + i, q, x }); });
  const qSel = qs.find(o => o.v === c.q), qd = qSel ? bwQuestDef(m.id, qSel.x) : null;
  const anger = (DB.angerDef || {})[m.id] || 1;
  const def = (qd ? qd.def : 1) * (c.rage ? anger : 1);
  const mvName = mvE => { const [n, lv, mv, uw, seq] = mvE; const nm = MT.mv[n] + (lv ? (n === 'spirit3' ? MT.hit[lv] : n === 'spirit' ? ' ' + lv : MT.lv.replace('{n}', lv)) : '');
    return `${seq.replace(/\{(\w)\}/g, (_, k) => MT.seq[k])} — ${nm}${uw ? ' · ' + MT.water : ''} (${mv})`; };
  const f2 = v => v.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const f1 = v => (Math.round(v * 10) / 10).toLocaleString(lang, { maximumFractionDigits: 1 });
  const opt = (v, l, cur) => `<option value="${esc(String(v))}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`;
  const selRow = (key, label, opts, icon = svg('filter')) => `<label class="li dense"><span class="ic">${icon}</span><div class="tx"><div class="nm">${esc(label)}</div></div><select class="bg-sel" data-bw="${key}">${opts.map(([v, l]) => opt(v, l, c[key])).join('')}</select></label>`;
  const chk = (key, label) => `<label class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><input type="checkbox" data-bw="${key}" ${c[key] ? 'checked' : ''}></label>`;
  const A = i => esc(N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[i]]))));
  const I = id => DB.items[id] ? N(DB.items[id].n) : '#' + id;
  const hasDraw = moves[c.mv][6] < 0;
  let h = '<div class="chips">' + m.zones.map((x, i) => `<button data-bwz="${i}" class="${i === zi ? 'on' : ''}">${esc(N(x.n))}</button>`).join('') + '</div>'
    + `<div class="note">${[[T.cut, hz[0]], [T.impact, hz[1]], ...[1, 2, 3, 4, 5].map(i => [elName(i), hz[2 + i]]), [T.ko, hz[8]]].map(([k, v]) => `${esc(k)} <b>${v}</b>`).join(' · ')}</div>`
    + '<div class="list asb">'
    + (m.altn && m.zones.some(x => x.alt) ? chk('alt', T.bwAlt(N(m.altn))) : '')
    + selRow('k', T.weapon, WF_KINDS.map(k => [k, kindName(k)]), eqIcon(c.k, 6))
    + selRow('mv', T.bwMove, moves.map((x, i) => [i, mvName(x)]))
    + (c.k === 'LS' ? selRow('sp', T.bwSpirit, T.bwSpiritN.map((n, i) => [i, n])) : '')
    + (c.k === 'SwAxe' ? chk('ph', T.bwPhial) : '')
    + (hasDraw ? chk('draw', T.bwDraw) : '')
    + `<label class="li dense"><span class="ic">${gi('quest')}</span><div class="tx"><div class="nm">${esc(T.bwQuest)}</div></div><select class="bg-sel" data-bw="q">${opt('', T.bwNoQuest, c.q)}${qs.map(o => opt(o.v, `${qRank(o.q)} ${stars(o.q.star)} ${N(o.q.n)}`, c.q)).join('')}</select></label>`
    + chk('rage', T.bwRage + (anger !== 1 ? ` (×${f2(anger)})` : ''))
    + chk('up', A(23)) + chk('awk', A(201)) + chk('avg', T.bwAvg)
    + '</div>' + secH(T.bwSkills) + '<div class="list asb">'
    + selRow('atk', T.bwAtkSkill, [[0, T.bwNone], ...[74, 75, 76, 77, 78, 79].map((id, i) => [i + 1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[id]])))])])
    + selRow('ce', T.bwCrit, [[0, T.bwNone], ...[25, 26, 27, 28, 29, 30].map((id, i) => [i + 1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[id]])))])])
    + selRow('el', T.bwElSkill, [[0, T.bwNone], [1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[65]])))], [2, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[66]])))]])
    + selRow('hp', T.bwHealth, [[0, T.bwNone], [1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[164]])))], [2, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[165]])))]])
    + selRow('fort', A(202), [[0, T.bwNone], [1, `1 · ×${f2(DB.motions.consts.fortify[1])}`], [2, `2 · ×${f2(DB.motions.consts.fortify[2])}`]])
    + (hasDraw ? chk('dcrit', A(183)) + chk('pdraw', A(199)) : '')
    + '</div>' + secH(T.bwItems) + '<div class="list asb">'
    + chk('charm', I(596) + ' (+6)') + chk('talon', I(597) + ' (+9)')
    + selRow('drug', I(18), [[0, T.bwNone], [1, I(18) + ' (+3)'], [2, I(19) + ' (+5)']], itemIcon(18))
    + selRow('seed', I(134), [[0, T.bwNone], [1, I(134) + ' (+10)'], [2, I(20) + ' (+25)']], itemIcon(134))
    + '</div>';
  const ws = DB.weapons.filter(w => w.k === c.k && w.s && w.d && w.d.raw);
  const res = ws.map(w => ({ w, r: bwHit(c, w, moves[c.mv], hz, def) })).sort((a, b) => b.r.tot - a.r.tot || b.r.p - a.r.p);
  const max = Math.max(1e-9, ...res.map(x => x.r.p + x.r.e));
  const defTxt = qd ? (qd.lo !== qd.hi ? `×${f2(qd.lo)}–${f2(qd.hi)} (${T.level} ${qSel.x.lv}: ×${f2(qd.def)})` : `×${f2(qd.def)}`) : '×' + f2(1);
  h += secH(T.bwRes, `${esc(T.bwDef)} ${defTxt}${c.rage && anger !== 1 ? ' · ' + esc(T.bwRage) + ' ×' + f2(anger) : ''}`)
    + '<div class="list">' + res.map(({ w, r }, i) => {
      const bar = `<span class="dmgbar"><i style="width:${(r.p / max * 100).toFixed(1)}%"></i><i class="e" style="width:${(r.e / max * 100).toFixed(1)}%;background:var(--el${r.el})"></i></span>`;
      const sub = `${sharpSeg(c.up ? w.d.sharpUp : w.d.sharp)} ${bar} <small>${esc(T.bwPhys)} ${f1(r.p)}${r.e ? ` + ${esc(T.bwEl)} ${f1(r.e)}` : ''}${r.ko ? ` · ${esc(T.bwKo)} ${r.ko}` : ''}</small>`;
      return row({ h: href('weapon', w.id), icon: wIcon(w), nm: `<span class="rk">${i + 1}</span>${esc(N(w.n))}`, sub, val: f1(r.tot) });
    }).join('') + '</div>'
    + `<div class="note">${esc(MT.keys)}</div><div class="note">${esc(T.bwNote)}</div>`;
  render(h);
  function redo() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  const save = () => { localStorage.setItem(BW_KEY, JSON.stringify(c)); redo(); };
  V.querySelectorAll('[data-bwz]').forEach(b => b.onclick = () => { c.zi[m.id] = +b.dataset.bwz; save(); });
  V.querySelectorAll('[data-bw]').forEach(el => el.onchange = () => {
    const k = el.dataset.bw;
    c[k] = el.type === 'checkbox' ? el.checked : ['k', 'q'].includes(k) ? el.value : +el.value;
    if (k === 'k') c.mv = 0;
    save();
  });
}
// GHS-style rank tab: one section per way of getting items, rows = item, ×count, chance
// quest rewards (norm): the game draws a number below the sum of the row weights (quest_lot_pick in
// quest/quest_entry.cpp), so a row's chance is its weight over that sum, not the weight, when a table does not add up to 100
function lotRows(lot, norm = false) {
  const sum = norm ? lot.reduce((a, r) => a + r[2], 0) : 100;
  return lot.map(([id, n, w]) => {
    const ch = sum && sum !== 100 ? Math.round(w / sum * 1000) / 10 : w;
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
  const tabs = m.small ? [['summary', T.summary]] : [['summary', T.summary], ['damage', T.damage]].concat(DB.motions ? [['best', T.bestW]] : []);
  if (hasLR) tabs.push(['lr', T.lr]);
  if (hasHR) tabs.push(['hr', T.hr]);
  const mq = (DB.quests || []).filter(q => q.mons.some(x => x.em === m.id));
  if (mq.length) tabs.push(['quests', T.quests]);
  if (mwDrop(m.id) || mwPay(m.id)) tabs.push(['moga', T.mw]);
  if (!tabs.some(t => t[0] === tab)) tab = 'summary';
  if (tab === 'moga') { chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' }); return render(mwBlock(m)); }
  if (tab === 'quests') {
    chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
    let h = '';
    for (const reg of ['v', 'c', 'a', 'e']) {
      const qs = mq.filter(q => q.reg === reg).sort((a, b) => a.rank - b.rank || a.star - b.star);
      if (!qs.length) continue;
      h += secH(qRegion(qs[0]), qs.length) + qs.map(q => { const s = q.mons.find(x => x.em === m.id);
        return row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRank(q))} ${stars(q.star)} · ${esc(mapName(q.map))}`, val: hpRange(m.id, s.lv, s.roll) + `<small>${T.hp}</small>` }); }).join('');
    }
    return render('<div class="list">' + h + '</div>');
  }
  chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
  if (tab === 'summary') render(`<div class="titlebar"><img class="ic" src="${m.icon}" alt=""><div><div class="nm">${esc(N(m.n))}</div></div></div>`
    + (m.img ? `<div class="hero"><img src="${m.img}" alt=""></div>` : '') + (m.eco ? `<div class="desc">${esc(N(m.eco))}</div>` : '') + (m.small ? '' : hpBlock(m) + ailBlock(m)) + trapBlock(m) + weakBlock(m) + breakBlock(m));
  else if (tab === 'damage') { render(dmgBlock(m)); wireZones(m); }
  else if (tab === 'best') viewBestWeapons(m);
  else render(m.rew ? monRewards(m, tab) : monMaterials(m, tab === 'lr' ? 'LR' : 'HR'));
}

// ----- weapons
const W_KINDS = ['GS', 'LS', 'SnS', 'Hammer', 'Lance', 'SwAxe', 'Frame', 'Barrel', 'Stock'];
function viewWeapons() {
  chrome({ title: T.weapons, top: true, active: 'weapons', action: { icon: 'filter', label: T.wFilter, run: () => { location.hash = '#/wfilter'; } } });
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
// Tree rows with guide lines. A single upgrade stays in its parent's column (drawn as a straight line)
// only when nothing else follows at that depth; branches indent. A weapon with two parents is drawn under
// the first and shown again, dimmed, as a link under the second, so every row hangs from its real parent.
const TREE_STEP = 20, treeX = c => 30 + c * TREE_STEP;
const tg = (cls, c, w) => `<i class="tg ${cls}" style="left:${treeX(c)}px${w ? `;width:${w}px` : ''}"></i>`;
function viewWeaponTree(kind) {
  if (!W_KINDS.includes(kind)) return notFound();
  chrome({ title: kindName(kind), active: 'weapons', action: WF_KINDS.includes(kind) ? { icon: 'filter', label: T.wFilter, run: () => { location.hash = href('wfilter', kind); } } : null });
  const list = DB.weapons.filter(w => w.k === kind);
  const seen = new Set(); let h = '';
  const guides = (open, inc, d, kids) => [...open].map(c => tg('v', c)).join('')
    + (inc ? tg(inc.last ? 't' : 'v', inc.col) + (inc.col < d ? tg('e', inc.col, treeX(d) - 14 - treeX(inc.col)) : '') : '')
    + (kids ? tg('b', d) : '');
  const walk = (w, d, open, inc) => {
    seen.add(w.id);
    const kids = (w.c || []).filter(c => WEP[c]);
    h += row({ h: href('weapon', w.id), icon: guides(open, inc, d, kids.length) + wIcon(w), nm: esc(N(w.n)), sub: weaponRowInfo(w), style: `--d:${d}` });
    const straight = kids.length === 1 && !seen.has(kids[0]) && (!inc || inc.last);
    kids.forEach((c, i) => {
      const last = i === kids.length - 1, kd = straight ? d : d + 1, sub = last ? open : new Set([...open, d]);
      if (seen.has(c)) {
        const k = WEP[c], others = k.p.filter(p => p !== w.id && WEP[p]).map(p => esc(N(WEP[p].n))).join(', ');
        h += row({ h: href('weapon', c), icon: guides(open, { col: d, last }, kd, 0) + wIcon(k), nm: esc(N(k.n)), cls: 'ref',
          sub: `${T.alsoFrom} ${others}`, style: `--d:${kd}` });
      } else walk(WEP[c], kd, sub, { col: d, last });
    });
  };
  for (const w of list.filter(w => !w.p || !w.p.length)) walk(w, 0, new Set(), null);
  for (const w of list) if (!seen.has(w.id)) walk(w, 0, new Set(), null); // anything not reachable from a root
  render(`<div class="list tree">${h}</div>`);
}
// weapon filter, reached only from the Weapons section (its toolbar button): blademaster weapons by type, element or
// status (hidden ones optional), phial, attack, affinity, slots, sharpness (with or without Sharpness +1) and rarity
const WF_KEY = 'mhtri-db-wfilter';
const WF_KINDS = ['GS', 'LS', 'SnS', 'Hammer', 'Lance', 'SwAxe'];
const wfDefault = () => ({ k: 'all', el: 'any', hid: true, ph: 0, atk: 0, aff: -100, sl: 0, sh: 0, up: false, rar: 1, sort: 'atk' });
const wfLoad = () => { try { return Object.assign(wfDefault(), JSON.parse(localStorage.getItem(WF_KEY)) || {}); } catch { return wfDefault(); } };
function wfMatch(f, w) {
  const s = w.s, d = w.d || {};
  if (!s || !WF_KINDS.includes(w.k) || (f.k !== 'all' && w.k !== f.k)) return false;
  const el = s.el && (f.hid || !s.ehid) ? s.el : 0, st = s.st && (f.hid || !s.shid) ? s.st : 0;
  if (f.el === 'none' ? el || st : f.el[0] === 'e' ? el !== +f.el.slice(1) : f.el[0] === 's' ? st !== +f.el.slice(1) : false) return false;
  if (f.ph && (w.k !== 'SwAxe' || s.ph !== f.ph)) return false;
  return s.atk >= f.atk && s.aff >= f.aff && (d.slots || 0) >= f.sl && (f.up ? s.sh1 : s.sh) >= f.sh && (d.rar || 1) >= f.rar;
}
const wfVal = (f, w) => { const s = w.s; return f.el[0] === 's' ? s.sv : f.el[0] === 'e' ? s.ev : (s.el ? s.ev : s.st ? s.sv : 0); };
function viewWeaponFilter(kind) {
  const f = wfLoad();
  // opened from a weapon tree: start on that type, then drop it from the address so changing the type sticks
  if (kind) {
    if (WF_KINDS.includes(kind) && kind !== f.k) { f.k = kind; if (kind !== 'SwAxe') f.ph = 0; localStorage.setItem(WF_KEY, JSON.stringify(f)); }
    history.replaceState(history.state, '', '#/wfilter');
  }
  chrome({ title: T.wFilter, active: 'weapons', action: { icon: 'reset', label: T.reset, run: () => { const d = wfDefault(); if (WF_KINDS.includes(f.k)) d.k = f.k; localStorage.setItem(WF_KEY, JSON.stringify(d)); redo(); } } });
  const opt = (v, l, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`;
  const selRow = (key, label, opts, icon = svg('filter')) => `<label class="li dense"><span class="ic">${icon}</span><div class="tx"><div class="nm">${esc(label)}</div></div><select class="bg-sel" data-wf="${key}">${opts.map(([v, l]) => opt(v, l, f[key])).join('')}</select></label>`;
  const numRow = (key, label, step, min, max, show = v => v) => `<div class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><div class="qty"><button data-wn="${key}:${-step}:${min}:${max}">−</button><b>${show(f[key])}</b><button data-wn="${key}:${step}:${min}:${max}">+</button></div></div>`;
  const chk = (key, label) => `<label class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><input type="checkbox" data-wf="${key}" ${f[key] ? 'checked' : ''}></label>`;
  const all = DB.weapons.filter(w => w.s && WF_KINDS.includes(w.k));
  const maxRar = Math.max(1, ...all.map(w => (w.d && w.d.rar) || 1));
  let h = '<div class="list asb">'
    + selRow('k', T.weapon, [['all', T.allKinds], ...WF_KINDS.map(k => [k, kindName(k)])], eqIcon(f.k === 'all' ? 'GS' : f.k, 6))
    + selRow('el', `${T.element} / ${T.status}`, [['any', T.anyEl], ['none', T.noEl], ...[1, 2, 3, 4, 5].map(i => ['e' + i, elName(i)]), ...[1, 2, 3].map(i => ['s' + i, G.st[i]])])
    + chk('hid', T.withHidden)
    + (f.k === 'SwAxe' ? selRow('ph', T.phial, [[0, T.anyPhial], ...[1, 2, 3, 4].map(i => [i, G.ph[i]])]) : '')
    + numRow('atk', T.minAttack, 50, 0, 2000)
    + numRow('aff', T.minAffinity, 5, -100, 100, v => v <= -100 ? T.anyEl : (v > 0 ? '+' : '') + v + '%')
    + numRow('sl', T.minSlots, 1, 0, 3)
    + selRow('sh', T.minSharp, G.sh.map((n, i) => [i, n]))
    + chk('up', T.withSharpUp)
    + numRow('rar', T.minRarity, 1, 1, maxRar)
    + selRow('sort', T.sortBy, [['atk', T.attack], ['aff', T.affinity], ['ev', T.elValue], ['sl', T.slots], ['sh', T.sharpness], ['rar', T.rarity]])
    + '</div>';
  const key = { atk: w => w.s.atk, aff: w => w.s.aff, ev: w => wfVal(f, w), sl: w => (w.d && w.d.slots) || 0, sh: w => f.up ? w.s.sh1 : w.s.sh, rar: w => (w.d && w.d.rar) || 1 }[f.sort] || (w => w.s.atk);
  const res = all.filter(w => wfMatch(f, w)).sort((a, b) => key(b) - key(a) || b.s.atk - a.s.atk || WF_KINDS.indexOf(a.k) - WF_KINDS.indexOf(b.k));
  h += secH(T.results, res.length) + (res.length ? '<div class="list">' + res.map(w => row({ h: href('weapon', w.id), icon: wIcon(w), nm: esc(N(w.n)), sub: (f.k === 'all' ? esc(kindName(w.k)) + ' · ' : '') + weaponRowInfo(w) })).join('') + '</div>' : `<div class="empty">${T.noResults}</div>`);
  render(h);
  function redo() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  const save = () => { localStorage.setItem(WF_KEY, JSON.stringify(f)); redo(); };
  V.querySelectorAll('[data-wf]').forEach(el => el.onchange = () => {
    const k = el.dataset.wf;
    f[k] = el.type === 'checkbox' ? el.checked : ['ph', 'sh'].includes(k) ? +el.value : el.value;
    if (k === 'k' && f.k !== 'SwAxe') f.ph = 0;
    save();
  });
  V.querySelectorAll('[data-wn]').forEach(b => b.onclick = () => { const [k, st, mn, mx] = b.dataset.wn.split(':'); f[k] = Math.max(+mn, Math.min(+mx, f[k] + +st)); save(); });
}
function viewWeapon(id) {
  const w = WEP[id]; if (!w) return notFound();
  chrome({ title: N(w.n), active: 'weapons', action: wlAction('w', w.id) });
  let h = `<div class="titlebar">${wIcon(w)}<div><div class="nm">${esc(N(w.n))}</div><div class="sub">${esc(kindName(w.k))}</div></div></div>`;
  const s = w.s;
  if (s) {
    h += `<div class="props">${prop(T.attack, s.atk)}${prop(T.affinity, (s.aff > 0 ? '+' : '') + s.aff + '%')}`
      + (s.el ? prop(T.element, `${elIcon(s.el)}${esc(elName(s.el))} ${s.ev}${s.ehid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (s.st ? prop(T.status, `<img src="${DB.ailicon[AILK[s.st]]}" alt="">${esc(G.st[s.st])} ${s.sv}${s.shid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (!s.el && !s.st ? prop(T.element, T.none) : '')
      + (w.k === 'SwAxe' && s.ph ? prop(T.phial, esc(G.ph[s.ph])) : '')
      + (w.d && w.d.sharp ? '' : prop(T.sharpness, `${sharpBar(s.sh, s.sh1)} <small>${esc(G.sh[s.sh])}${s.sh1 > s.sh ? ` → ${esc(G.sh[s.sh1])} ${T.sharpUp}` : ''}</small>`))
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
    if (d.ammo) {
      const am = Object.entries(d.ammo).filter(([sk]) => DB.items[53 + +sk]);
      h += secH(T.ammo, am.length) + `<div class="note">${w.k === 'Frame' ? T.ammoFrame : T.ammoPart}</div><div class="list">`
        + am.map(([sk, n]) => row({ h: href('item', 53 + +sk), icon: itemIcon(53 + +sk), nm: esc(N(DB.items[53 + +sk].n)), val: (w.k === 'Frame' ? '' : '+') + n, cls: 'dense' })).join('') + '</div>';
    }
  }
  if (w.cap != null) h += `<div class="props">${prop(T.capacity, w.cap)}</div>`;
  if (w.p && w.p.length) h += secH(T.upgradesFrom) + '<div class="list">' + w.p.map(p => WEP[p] ? row({ h: href('weapon', p), icon: wIcon(WEP[p]), nm: esc(N(WEP[p].n)), sub: weaponRowInfo(WEP[p]) }) : '').join('') + '</div>';
  if (w.cr && Object.keys(w.cr).length) h += secH(T.create) + '<div class="list">' + matRows(w.cr) + '</div>';
  const shard = CH ? Object.entries(CH.shards).flatMap(([it, l]) => l.filter(([k, n]) => `${k}:${n}` === w.id).map(x => [it, x[3]])) : [];
  if (shard.length) h += secH(T.shardFrom) + '<div class="list">' + shard.map(([it, c]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: talPct(c), cls: 'dense' })).join('') + '</div>';
  else if (!(w.cr && Object.keys(w.cr).length) && !(w.p && w.p.length) && !w.lv) h += `<div class="note">${T.noRecipe}</div>`;
  if (w.up) h += secH(T.upgrade) + '<div class="list">' + matRows(w.up) + '</div>';
  if (w.lv) w.lv.forEach((cr, i) => { if (i > 0) h += secH(`${T.level} ${i + 1}`) + '<div class="list">' + matRows(cr) + '</div>'; });
  if (w.shop && SH) h += shopBlockFor([['outfitter', w.shop[0], 0], ['armory', w.shop[1], 1]]);
  h += awBlock(w.id);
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
  if (a.shop && SH) h += shopBlockFor([['outfitter', a.shop[0], 0], ['armory', a.shop[1], 1]]);
  h += awBlock(a.id);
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
// the game's own texts (MH3U Skill_Exp / Skill_Type_Exp, MHTri data00 block 4 tables 394 / 393): what each activation
// does and what the tree is about, shown as a card on the tree's page
const SKT = DB.skilltext || DB;
const actD = i => (SKT.actd && SKT.actd[lang] && SKT.actd[lang][i]) || '';
const treeD = t => (SKT.treed && SKT.treed[lang] && SKT.treed[lang][t]) || '';
const skCard = t => `<div class="sk-card">${treeD(t) ? `<div class="sk-d">${esc(treeD(t))}</div>` : ''}<div class="sk-how">${T.skHow}</div></div>`;
const treeName = t => DB.skills[lang][t];
function viewSkills() {
  chrome({ title: T.skills, top: true, active: 'skills' });
  const ids = DB.skills[lang].map((n, i) => i).filter(i => i > 0 && DB.acts.some(a => a[0] === i)).sort((a, b) => treeName(a).localeCompare(treeName(b), lang));
  render('<div class="list">' + ids.map(t => row({ h: href('skill', t), nm: esc(treeName(t)),
    sub: DB.acts.filter(a => a[0] === t && a[1] > 0).map(a => esc(DB.actn[lang][a[2]])).join(', ') })).join('') + '</div>');
}
function viewSkill(t) {
  t = +t; if (!treeName(t)) return notFound();
  const tabs = [['act', T.activations], ['armor', T.armorPieces], ['decos', T.decos]];
  chrome({ title: treeName(t), active: 'skills', tabs, tab: route.tab || 'act', base: href('skill', t) });
  const tab = tabs.some(x => x[0] === route.tab) ? route.tab : 'act';
  if (tab === 'act') {
    const acts = DB.acts.filter(a => a[0] === t).sort((a, b) => b[1] - a[1]);
    render(skCard(t) + (acts.length ? '<div class="list">' + acts.map(a => row({ nm: esc(DB.actn[lang][a[2]]), sub: esc(actD(a[2])) + (T.skEff && T.skEff[a[2]] ? `<span class="sk-eff">${esc(T.skEff[a[2]])}</span>` : ''), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>` })).join('') + '</div>' : `<div class="empty">${t === 1 ? T.torsoNote : T.noData}</div>`));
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
// the quests whose rewards hold an item, best chance first
function questRewardBlock(it) {
  if (!it.qsrc || !it.qsrc.length) return '';
  const qs = it.qsrc.filter(([qid]) => QST[qid]).sort((a, b) => (b[2] ?? -1) - (a[2] ?? -1));
  return secH(T.questReward, qs.length) + '<div class="list">' + qs.slice(0, 60).map(([qid, r, ch]) => { const q = QST[qid];
      return row({ h: href('quest', qid), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRegion(q))} · ${esc(qRank(q))} ${stars(q.star)}${r === 3 ? ' · ' + T.mainRewards2 : r ? ' · ' + T.subquest : ''}`, val: ch == null ? `<small>${T.evNoChance}</small>` : ch + '%' }); }).join('') + '</div>';
}
function viewItem(id) {
  const it = DB.items[id]; if (!it) return notFound();
  chrome({ title: N(it.n), active: 'items' });
  let h = `<div class="titlebar">${itemIcon(id)}<div><div class="nm">${esc(N(it.n))}</div><div class="sub">${esc(T['g_' + it.g] || '')}${it.r ? `<span class="badge ${it.r.toLowerCase()}">${it.r}</span>` : ''}</div></div></div>`;
  if (it.d && N(it.d)) h += `<div class="desc">${esc(N(it.d))}</div>`;
  if (it.rar != null) h += `<div class="props">${prop(T.rarity, it.rar)}${prop(T.carry, it.max)}${prop(T.buy, it.buy ? fmt(it.buy) + 'z' : '–')}${prop(T.sell, fmt(it.sell) + 'z')}${it.vbuy ? prop(T.vbuy, fmt(it.vbuy) + ' ' + T.resUnit) : ''}</div>`;
  if (+id >= 53 && +id <= 94 && DB.shots && DB.shots[+id - 53]) h += secH(T.shot) + `<div class="desc">${esc(shotText(+id - 53))}</div><div class="note">${T.shotNote}</div>`;
  if (it.src && it.src.length) {
    // monster sources like the GHS item "Monster" tab: monster, rank, method, chance
    const how = s => s === 'carve0' ? T.carveBody : s === 'carve1' ? T.carveTail : s.startsWith('carve') ? T.carveOther : T[{ shiny: 'shiny', capture: 'capture', break: 'breakSrc', reward: 'questReward' }[s]];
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
    const setOf = (map, k) => (DB.gathering.find(x => x.map === map) || { sets: [] }).sets.find(x => x.k === k) || { k };
    h += secH(T.gathering, it.gsrc.length) + '<div class="list">' + it.gsrc.sort((a, b) => b[3] - a[3]).map(([map, k, a, w, n]) =>
      row({ h: href('location', map, k), icon: gi('map'), nm: `${esc(locName(map))} · ${areaName(a, map)}`, sub: `${esc(setName(setOf(map, k)))} · ${n} ${n > 1 ? T.points : T.point.toLowerCase()}`, val: w + '%' })).join('') + '</div>';
  }
  h += awBlock(+id);
  if (it.shop && SH) h += shopBlockFor(it.shop);
  h += argosyBlockFor(it) + mwBlockFor(it) + specialBlockFor(it, id);
  if (it.farmsrc && it.farmsrc.length && DB.farm) h += secH(T.farm) + '<div class="list">' + it.farmsrc.map(([i, p]) => row({ h: href('farm', i), icon: farmIcon(DB.farm.sections[i]), nm: esc(N(DB.farm.sections[i].n)), val: `${fmt(p)}<small>${T.resources}</small>`, cls: 'dense' })).join('') + '</div>';
  if (it.fsrc && it.fsrc.length && DB.fleet) h += secH(T.fleet, it.fsrc.length) + '<div class="list">' + it.fsrc.slice().sort((a, b) => b[1] - a[1]).map(([v, ch]) => { const x = DB.fleet.voyages.find(y => y.id === v); return x ? row({ h: href('fleet', x.kind), icon: gi('fleet'), nm: esc(N(x.n)), sub: `${x.days} ${T.days}`, val: ch + '%', cls: 'dense' }) : ''; }).join('') + '</div>';
  h += questRewardBlock(it);
  if (it.supsrc && it.supsrc.length) {
    const qs = it.supsrc.filter(([qid]) => QST[qid]);
    h += secH(T.supplyIn, qs.length) + (qs.length > 30 ? `<div class="note">${T.supMany(qs.length)}</div>` : '<div class="list">' + qs.map(([qid, n, late]) => { const q = QST[qid];
      return row({ h: href('quest', qid), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRegion(q))} · ${esc(qRank(q))} ${stars(q.star)}${late ? ' · ' + T.supDrop : ''}`, val: '×' + n, cls: 'dense' }); }).join('') + '</div>');
  }
  const deco = DB.decos.find(d => d.it === +id);
  if (deco) h += secH(T.forged) + '<div class="list">' + row({ h: href('deco', deco.id), icon: decoIcon(deco), nm: esc(N(deco.n)),
    sub: Object.entries(deco.cr || {}).map(([m, q]) => `${iName(m)} ×${q}`).join(', '), cls: 'dense' }) + '</div>';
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

// shot values (bowgun shell attack records, kinds 0-29): damage per hit, element / status and their value
const SHOT_EL = { fire: 1, water: 2, thunder: 3, ice: 4, dragon: 5 };
function shotBits(o) {
  const bits = [];
  if (o.heal != null) bits.push(`${T.heal} ${o.heal}`); else if (o.dmg != null) bits.push(`${T.shotDmg} ${o.dmg}` + (o.fixed ? ` (${T.shotFixed})` : ''));
  if (o.hits) bits.push(`${o.hits} ${T.hits}`);
  if (o.pellets) bits.push(`${o.pellets} ${T.pellets}`);
  for (const k of Object.keys(SHOT_EL)) if (o[k] != null) bits.push(`${elName(SHOT_EL[k])} ${o[k]}`);
  for (const k of ['poison', 'para', 'sleep', 'tranq']) if (o[k] != null) bits.push(`${T.shotSt[k]} ${o[k]}`);
  if (o.ko) bits.push(`${o.sh === 40 ? T.exhaustV : T.stunV} ${o.ko}`);
  if (o.band) bits.push(`${T.shotBand} ×${o.band.join(' / ×')}`);
  return bits;
}
function shotText(kind) {
  const o = DB.shots && DB.shots[kind]; if (!o) return '';
  if (o.buff) return T.shotBuff;
  if (o.sub) return `${T.subLand}: ${shotBits(o.sub.land).join(' · ')}. ${T.subWater}: ${shotBits(o.sub.water).join(' · ')}`;
  const bits = shotBits(o);
  const blast = b => [`${b.dmg} (${T.shotFixed})`, ...shotBits({ ...b, dmg: null })].join(', ');
  if (o.bomblets) bits.push(`${o.bomblets} ${T.bomblets}, ${T.blast.toLowerCase()} ${blast(o.blast)}`);
  else if (o.blast) bits.push(`${T.blast} (${T.fuse} ${o.fuse} ${T.frames}): ${blast(o.blast)}`);
  if (o.slice) bits.push(`${T.cutHit} (${T.fuse} ${o.fuse} ${T.frames}): ${o.slice.dmg}`);
  return bits.join(' · ');
}// ----- quests
const QST = Object.fromEntries((DB.quests || []).map(q => [q.id, q]));
const mapName = i => DB.maps ? N(DB.maps[i]) : '';
const stars = n => '★'.repeat(n);
const qRank = q => q.reg === 'a' || q.rank === 2 ? T.arena : q.rank === 1 ? T.hr : T.lr;
const qRegion = q => q.reg === 'v' ? T.village : q.reg === 'c' ? T.city : q.reg === 'e' ? (q.kind === 'arena' ? T.onlineArena : T.eventQ) : T.arena;
// quest kind = the game's quest mark (tools/disc/quests.js q.mark, from menu_quest.cpp quest_board_accept: 1 deliver,
// 2 capture, else slay / hunt), drawn as the game draws it over a hunter who took the quest: the sheet with the dashed
// tear line in red, grey or green (tools/disc/menuicons.js)
const qKind = q => q.mark === 1 ? 'gather' : q.mark === 2 ? 'capture' : 'kill';
const Q_MARK = { kill: 'questKill', capture: 'questCap', gather: 'questGather' };
const qMark = q => MI[Q_MARK[qKind(q)]] ? `<img class="ic px" src="${MI[Q_MARK[qKind(q)]]}" alt="" title="${esc(T['qk_' + qKind(q)])}">` : gi('quest');
// the quest icon: its mark, then the large monsters of the quest side by side (none: the first goal, a small monster
// to slay or the item to deliver; Bnahabra 37-39 are colour variants of 36)
const questIcon = q => {
  let side = q.mons.filter(m => MON[m.em]).map(m => monIcon(MON[m.em]));
  if (!side.length) { const t = q.tgt || {}, em = t.em >= 37 && t.em <= 39 ? 36 : t.em;
    if (em && MON[em]) side = [monIcon(MON[em])]; else if (t.it && DB.items[t.it]) side = [itemIcon(t.it)]; }
  return `<span class="qic">${qMark(q)}${side.join('')}</span>`;
};
function hpRange(em, lv, roll) {
  const m = MON[em], sc = DB.hpScale && DB.hpScale[em];
  if (!m || !sc) return '';
  const d = roll === 1 ? [-2, -1, 0, 1, 2] : roll === 2 ? [-1, 0, 1] : [0];
  const hp = d.map(x => Math.floor(Math.fround(m.hp * sc[Math.min(60, Math.max(0, lv + x))])));
  const lo = Math.min(...hp), hi = Math.max(...hp);
  return lo === hi ? fmt(lo) : `${fmt(lo)} – ${fmt(hi)}`;
}
const qBadge = q => q.urgent ? `<span class="badge urgent">${T.urgentQ}</span>` : q.key ? `<span class="badge key">${T.keyQ}</span>` : '';
const questRow = (q, extra = '') => row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)) + qBadge(q), sub: `${esc(mapName(q.map))} · ${esc(N(q.goal))}${extra}` });
function viewQuests(tab) {
  const tabs = [['v', T.village], ['c', T.city], ['a', T.arena]].concat(DB.quests.some(q => q.reg === 'e') ? [['e', T.events]] : []);
  if (!tabs.some(t => t[0] === tab)) tab = 'v';
  chrome({ title: T.quests, top: true, tabs, tab, base: '#/quests', active: 'quests' });
  const qs = DB.quests.filter(q => q.reg === tab).sort((a, b) => (a.kind === 'arena') - (b.kind === 'arena') || a.rank - b.rank || a.star - b.star || String(a.id).localeCompare(String(b.id), 'en', { numeric: true }));
  let h = tab === 'e' ? `<div class="note">${T.evNote}</div>` : '', last = '';
  for (const q of qs) {
    const key = `${q.kind || ''}:${q.rank}:${q.star}`;
    if (key !== last) { h += secH(`${tab === 'e' ? qRegion(q) + ' · ' : ''}${tab === 'v' ? '' : qRank(q) + ' '}${stars(q.star)}`); last = key; }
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
  if (q.urgent) {
    const u = q.urgent, req = (u.anyOf ? u.keys.filter(k => !u.anyOf.includes(k)) : u.keys);
    h += secH(T.unlockedBy) + '<div class="list">'
      + (u.hr ? row({ icon: gi('hr'), nm: T.hrNeeded.replace('%d', u.hr), cls: 'dense' }) : '')
      + req.map(k => QST[k] ? questRow(QST[k]) : '').join('')
      + (u.anyOf ? `<div class="sec mini">${esc(T.anyOf.replace('%d', u.anyN).replace('%n', u.anyOf.length))}</div>` + u.anyOf.map(k => QST[k] ? questRow(QST[k]) : '').join('') : '')
      + '</div>' + (u.event ? `<div class="note">${T.storyEvent}</div>` : '');
  }
  if (q.key && QST[q.key]) h += secH(T.keyFor) + '<div class="list">' + questRow(QST[q.key]) + '</div>';  if (N(q.fail)) h += `<div class="note">${T.failCond}: ${esc(N(q.fail))}</div>`;
  if (N(q.desc)) h += `<div class="desc">${esc(N(q.desc))}</div>`;
  if (q.mons.length) h += secH(T.monsters) + '<div class="list">' + q.mons.map(m => MON[m.em] ? row({ h: href('monster', m.em), icon: monIcon(MON[m.em]), nm: esc(N(MON[m.em].n)) + (m.n > 1 ? ` <small class="cnt">×${m.n}</small>` : ''),
    sub: `${T.level} ${m.lv}${m.roll === 1 ? ' ±2' : m.roll === 2 ? ' ±1' : ''}`, val: hpRange(m.em, m.lv, m.roll) + `<small>${T.hp}</small>` }) : '').join('') + '</div>';
  const lot = l => q.est ? l.map(([id, n]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), cls: 'dense' })).join('') : lotRows(l, true);
  if (q.restr) h += `<div class="props">${prop(T.evRestr, esc(q.restr))}</div>`;
  if (q.rows[0].length) h += secH(T.mainRewards) + '<div class="list">' + lot(q.rows[0]) + '</div>';
  if (q.rows2 && q.rows2.length) h += secH(T.mainRewards2) + '<div class="list">' + lot(q.rows2) + '</div>';
  [['subA', 1, 0], ['subB', 2, 1]].forEach(([k, r, i]) => {
    if (!q[k]) return;
    h += secH(`${T.subquest}: ${N(q[k])}`, q.subRw[i] ? fmt(q.subRw[i]) + 'z' : '') + (q.rows[r].length ? '<div class="list">' + lot(q.rows[r]) + '</div>' : '');
  });
  if (q.sup) for (const late of [0, 1]) { const l = q.sup.filter(x => x[2] === late); if (!l.length) continue;
    h += secH(late ? T.supDrop : T.supply, l.length) + '<div class="list">' + l.map(([it, n]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), cls: 'dense' })).join('') + '</div>'; }
  if (q.sup) h += `<div class="note">${T.supNote}</div>`;
  if (q.reg === 'e') h += `<div class="note">${T.evQuestNote(q.src, DB.eventSource ? DB.eventSource.url : '')}</div>`;
  render(h);
}

// ----- combining
const comboQty = c => c.min === c.max ? '×' + c.min : '×' + c.min + '–' + c.max;
const iName = id => esc(DB.items[id] ? N(DB.items[id].n) : '#' + id);
const comboNo = c => c.n ? `<span class="cno">No. ${String(c.n).padStart(3, '0')}</span> ` : '';
const comboRow = c => row({ h: href('item', c.r), icon: itemIcon(c.r), nm: comboNo(c) + iName(c.r) + ` <small class="cnt">${comboQty(c)}</small>`,
  sub: `${iName(c.a)} + ${iName(c.b)}`, val: c.rate + '%' });
function viewCombos() {
  chrome({ title: T.combos, top: true, active: 'combos' });
  // DB.combos is in the order of the in-game combination list (lb_combo_pair_tbl)
  render(`<div class="note">${T.comboNote}</div><div class="list">` + DB.combos.map(comboRow).join('') + '</div>');
}

// ----- locations (gathering points per map, area and rank)
const setName = s => s.k === 'lr' ? T.lr : s.k === 'hr' ? T.hr : N(s.n);
const GT_ICON = { mine: 34, bug: 37 }; // Old Pickaxe, Old Bug Net
const ptCount = s => s.areas.reduce((n, a) => n + a.pts.filter(p => !p.bait).length, 0);
const areaName = (a, map) => a === 0 && map <= 7 ? T.camp : `${T.area} ${a}`;
// hunting grounds use the quest map names; arenas carry their own (two Land Arena stages: the stage number tells them apart)
function locName(map) {
  const g = DB.gathering.find(x => x.map === +map);
  if (!g || !g.n) return mapName(map);
  const dup = DB.gathering.some(x => x !== g && x.n && N(x.n) === N(g.n));
  return N(g.n) + (dup ? ` (${map})` : '');
}
function viewLocations() {
  chrome({ title: T.locations, top: true, active: 'locations' });
  render('<div class="list">' + DB.gathering.map(g => row({ h: href('location', g.map), icon: gi('map'), nm: esc(locName(g.map)),
    sub: g.sets.map(s => `${esc(setName(s))} ${ptCount(s)}`).join(' · ') + ` ${T.points}` })).join('') + '</div>');
}
function ptHead(pt) {
  const ic = pt.bait && DB.items[pt.bait] ? pt.bait : GT_ICON[pt.t] != null && DB.items[GT_ICON[pt.t]] ? GT_ICON[pt.t] : pt.lot[0][0];
  const bits = [T.gt[pt.t]];
  if (pt.bait) bits.push(T.withBait.replace('%s', DB.items[pt.bait] ? N(DB.items[pt.bait].n) : '#' + pt.bait));
  if (pt.g) bits.push(`${pt.g} ${T.gathers}`);
  if (pt.rnd) bits.push(pt.rnd > 1 ? T.rndSpot.replace('%d', pt.rnd) : T.rndOne);
  if (pt.rare) bits.push(T.rare);
  return `<div class="sec mini">${itemIcon(ic)}${esc(bits.join(' · '))}</div>`;
}
function viewLocation(map, tab) {
  const g = DB.gathering.find(x => x.map === +map); if (!g) return notFound();
  const s = g.sets.find(x => x.k === tab) || g.sets[0];
  const tabs = g.sets.length > 1 ? g.sets.map(x => [x.k, setName(x)]) : null;
  chrome({ title: locName(g.map), tabs, tab: s.k, base: href('location', map), active: 'locations' });
  render(`<div class="note">${T.gatherNote}</div>` + s.areas.map(({ a, pts }) =>
    `<div id="area-${a}">` + secH(areaName(a, g.map), ((n) => n + ' ' + (n === 1 ? T.point.toLowerCase() : T.points))(pts.filter(p => !p.bait).length)) + '<div class="list">' + pts.map(pt => ptHead(pt) + lotRows(pt.lot)).join('') + '</div></div>').join(''));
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
    l.push(s); asbSave(l); return href('asb', s.id);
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
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(s.name), [[T.cancel, () => {}], ['OK', () => { asbSave(asbLoad().filter(x => x.id !== s.id)); return { replace: '#/asb' }; }]]) } });
  if (tab === 'summary') {
    const pts = asbPoints(s);
    const df = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].reduce((a, k) => a + (ARM[s.parts[k]] ? ARM[s.parts[k]].df : 0), 0);
    const trees = Object.entries(pts).filter(([, p]) => p).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const active = trees.map(([t, p]) => [t, asbActive(+t, p)]).filter(x => x[1]);
    let h = `<div class="props">${prop(T.defense, df)}${prop(T.skills, active.length)}</div>`;
    h += secH(T.activations) + '<div class="list">' + (active.length ? active.map(([t, a]) => row({ h: href('skill', t), nm: esc(DB.actn[lang][a[2]]), sub: esc(DB.skills[lang][t]), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>`, cls: 'dense' })).join('') : `<div class="empty">${T.none}</div>`) + '</div>';
    h += secH(T.points.charAt(0).toUpperCase() + T.points.slice(1)) + '<div class="list">' + trees.map(([t, p]) => row({ h: href('skill', t), nm: esc(DB.skills[lang][t]), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>`, cls: 'dense' })).join('') + '</div>';
    h += `<div class="note">${T.torsoNote}</div>`;
    return render(h);
  }
  let h = '';
  const decoRows = k => {
    const free = asbSlots(s, k) - asbUsed(s, k);
    let r = (s.decos[k] || []).map((d, i) => DEC[d] ? `<div class="li dense sub-li">${decoIcon(DEC[d])}<div class="tx"><div class="nm">${esc(N(DEC[d].n))}</div><div class="sub">${DEC[d].sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><button class="xbtn" data-rm="${k}:${i}">${svg('close')}</button></div>` : '').join('');
    if (free > 0) r += `<a class="li dense sub-li add" href="${href('asb-deco', s.id, k)}">${svg('add', 'ic')}<div class="tx"><div class="nm">${T.addDeco}</div><div class="sub">${T.freeSlots}: ${slotsTxt(free, 0, false)}</div></div></a>`;
    return r;
  };
  // weapon slots
  h += secH(T.weapon) + `<div class="li">${gi('weapon')}<div class="tx"><div class="nm">${T.slots}</div><div class="sub slots">${slotsTxt(s.wslots, asbUsed(s, 'wpn'))}</div></div><div class="qty"><button data-ws="-1">−</button><b>${s.wslots}</b><button data-ws="1">+</button></div></div>` + decoRows('wpn');
  h += secH(T.armor);
  for (const k of ['Helm', 'Body', 'Arm', 'Waist', 'Leg']) {
    const a = ARM[s.parts[k]];
    h += a ? `<div class="li"><a href="${href('asb-pick', s.id, k)}" style="display:contents">${eqIcon(a.k, a.rar)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${T.defense} ${a.df} · <span class="slots">${slotsTxt(a.sl, asbUsed(s, k))}</span> · ${a.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div></a><button class="xbtn" data-rp="${k}">${svg('close')}</button></div>`
      : `<a class="li" href="${href('asb-pick', s.id, k)}">${eqIcon(k, 1)}<div class="tx"><div class="nm" style="color:var(--text2)">${esc(N(DB.terms[k]))}</div><div class="sub">${T.choose}</div></div></a>`;
    if (a) h += decoRows(k);
  }
  // talisman
  const ts = s.tal;
  h += secH(T.talisman) + `<a class="li" id="tal-edit">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talisman}</div><div class="sub">${talText(ts)} · <span class="slots">${slotsTxt(ts.slots)}</span></div>${!ts.sk.some(x => x[0]) && !ts.slots ? '' : talismanPossible(ts) ? (CH ? `<div class="sub">${talOrigins(ts).map(([it, c]) => `${esc(DB.items[it] ? N(DB.items[it].n) : it)} ${talPct(c)}`).join(' · ')}</div>` : '') : `<div class="sub" style="color:var(--accent)">⚠ ${T.notObtainable}</div>`}</div></a>` + decoRows('tal');
  render('<div class="list asb">' + h + '</div>');
  const redo = () => { asbPut(s); const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { s.wslots = Math.max(0, Math.min(3, s.wslots + +b.dataset.ws)); trimDecos(s, 'wpn'); redo(); });
  V.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.rm.split(':'); s.decos[k].splice(+i, 1); redo(); });
  V.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { delete s.parts[b.dataset.rp]; delete s.decos[b.dataset.rp]; redo(); });
  $('#tal-edit').onclick = () => talDialog(T.talisman, ts, t => { Object.assign(ts, t); delete ts.src; trimDecos(s, 'tal'); redo(); }, true);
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

// ----- bowgun builder: frame + barrel + stock combined as the game does (decomp Pl/pl_act.cpp, menu/menu_infomation.cpp)
const BG_KEY = 'mhtri-db-bowguns';
const bgLoad = () => { try { return JSON.parse(localStorage.getItem(BG_KEY)) || []; } catch { return []; } };
const bgSave = l => localStorage.setItem(BG_KEY, JSON.stringify(l));
const bgGet = id => bgLoad().find(x => x.id === +id);
const bgPut = s => { const l = bgLoad(); l[l.findIndex(x => x.id === s.id)] = s; bgSave(l); };
const BG_PARTS = ['Frame', 'Barrel', 'Stock'];
const BG_DEV_RATING = [0, 10, 20, 10, 20, 10, 20, 0], BG_DEV_DIR = [0, 1, 1, 2, 2, 3, 3, 0], BG_BARREL_DEV = [0, 5, 15, -6, -16, 0, 0, 0];
// a frame has one level per non-zero step of its growth row (gun_level_bonus_tbl), plus level 1; the matscalculator
// 'cap' field and mh3-data's max attack agree (7 levels for most frames, 4 for the monster ones)
const bgLevels = w => { const g = w && w.d && w.d.grow; if (!g) return 1; let n = g.length; while (n && !g[n - 1]) n--; return n + 1; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// skills that change bowgun stats (activation ids; effects from the decomp: fn_80270018 attack, fn_80274174 affinity,
// pl_gun_reload_get, pl_gun_recoil_get, gun_recoil_level_get deviation, pl_gun_clip_get rounds per load)
const BG_SKILLS = [[0x4A, 0x4B, 0x4C, 0x4D, 0x4E, 0x4F], [0x19, 0x1A, 0x1B, 0x1C, 0x1D, 0x1E], [0x27, 0x28, 0x29, 0x2A, 0x2B, 0x2C],
  [0x2D, 0x2E, 0x2F, 0x30, 0x31, 0x32], [0xAB, 0xAC, 0xAD], [0x36], [0x37, 0x38], [0x39, 0x3A], [0x3B, 0x3C], [0x3D, 0x3E], [0xAA],
  // shot damage skills (read by the shot set-up in quest_data.rso, RSO 0x253BC): Normal / Pierce / Pellet S Up, Status Atk, Element Atk
  [0x33], [0x34], [0x35], [0x3F, 0x40], [0x41, 0x42]];
const BG_FX = {
  0x4A: { atk: 10 }, 0x4B: { atk: 15 }, 0x4C: { atk: 20 }, 0x4D: { atk: -5 }, 0x4E: { atk: -10 }, 0x4F: { atk: -15 },
  0x19: { aff: 10 }, 0x1A: { aff: 20 }, 0x1B: { aff: 30 }, 0x1C: { aff: -5 }, 0x1D: { aff: -10 }, 0x1E: { aff: -15 },
  0x27: { rel: 2 }, 0x28: { rel: 3 }, 0x29: { rel: 4 }, 0x2A: { rel: -1 }, 0x2B: { rel: -2 }, 0x2C: { rel: -3 },
  0x2D: { rec: 2 }, 0x2E: { rec: 3 }, 0x2F: { rec: 4 }, 0x30: { rec: -1 }, 0x31: { rec: -2 }, 0x32: { rec: -3 },
  0xAB: { dev: -1 }, 0xAC: { dev: -2 }, 0xAD: { dev: 1 },
  0x36: { clip: [[0, 1, 2], 3] }, 0x37: { clip: [[3], 2] }, 0x38: { clip: [[4, 5], 2] }, 0x39: { clip: [[6], 2] }, 0x3A: { clip: [[7, 8], 2] },
  0x3B: { clip: [[9], 1] }, 0x3C: { clip: [[10, 11], 1] }, 0x3D: { clip: [[12], 1] }, 0x3E: { clip: [[13, 14], 1] }, 0xAA: { load: 1 },
};
const actTree = a => (DB.acts.find(x => x[2] === a) || [])[0];
function bgStats(s) {
  const [f, b, k] = BG_PARTS.map(p => WEP[s[p]] && WEP[s[p]].d ? WEP[s[p]].d : null);
  if (!f) return null;
  const fx = Object.values(s.sk || {}).filter(a => BG_FX[a]).map(a => BG_FX[a]);
  const add = key => fx.reduce((a, e) => a + (typeof e[key] === 'number' ? e[key] : 0), 0);
  const lv = clamp(s.lv || 1, 1, bgLevels(WEP[s.Frame]));
  const raw = f.base + f.grow.slice(0, lv - 1).reduce((a, x) => a + x, 0) + (b ? b.base : 0); // equip_gun_level_bonus_get
  const parts = [f, b, k].filter(Boolean);
  const sum = key => parts.reduce((a, d) => a + (d[key] || 0), 0);
  const wt = sum('wt');
  const rating = BG_DEV_RATING[f.dev] - (b ? BG_BARREL_DEV[b.devRed] : 0); // gun_recoil_level_get
  let devLv = rating <= 5 ? 0 : rating < 16 ? 1 : 2;
  const devFx = add('dev'), temper = s.cat && s.cat.temper; // Get_Shell_bure_type: Steadiness +2/+1/-1, Felyne Temper
  if (devFx === -2) devLv = temper ? Math.max(0, devLv - 1) : 0;
  else if (devFx === -1) devLv = temper ? devLv : Math.max(0, devLv - 1);
  else if (devFx === 1) devLv = temper ? 2 : Math.min(2, devLv + 1);
  else if (temper) devLv = Math.min(2, devLv + 1);
  const ammo = {}, base = {};
  for (const d of parts) for (const [sh, n] of Object.entries(d.ammo || {})) ammo[sh] = (ammo[sh] || 0) + n;
  for (const sh in ammo) base[sh] = ammo[sh];
  for (const e of fx) if (e.clip) for (const sh of e.clip[0]) if (ammo[sh]) ammo[sh] += e.clip[1];
  if (add('load')) for (const sh in ammo) if (ammo[sh]) ammo[sh] += 1;
  return {
    lv, atk: Math.round((raw + add('atk')) * 1.2), tatk: raw + add('atk'), aff: sum('aff') + add('aff'), wt, cls: wt >= 71 ? 'heavy' : wt <= 29 ? 'light' : 'medium',
    reload: clamp(f.rel + (k ? k.rel : 0) + add('rel') + 3, 0, 9), recoil: clamp((f.rec || 1) + (k ? k.rec : 0) + add('rec'), 0, 6),
    rng: f.rng * (b ? b.rng : 1), dev: devLv ? [BG_DEV_DIR[f.dev] || 3, devLv] : null,
    slots: Math.min(3, sum('slots')), price: sum('price'), ammo, base,
  };
}
function bgNew() {
  dialog(T.newBowgun, `<input id="bg-name" value="${esc(T.bowgun)} ${bgLoad().length + 1}">`, [[T.cancel, () => {}], ['OK', () => {
    const l = bgLoad(), s = { id: Date.now(), name: $('#bg-name').value.trim() || T.bowgun, lv: 1 };
    l.push(s); bgSave(l); return href('bowgun', s.id);
  }]]);
}
function viewBowgunList() {
  chrome({ title: T.bowguns, top: true, active: 'bowgun', fab: { icon: 'add', run: bgNew } });
  const l = bgLoad();
  render(l.length ? '<div class="list">' + l.map(s => {
    const st = bgStats(s), f = WEP[s.Frame];
    return row({ h: href('bowgun', s.id), icon: eqIcon(st ? st.cls : 'Frame', f && f.d ? f.d.rar : 1), nm: esc(s.name),
      sub: st ? `${T[st.cls]} · ${T.attack} ${st.atk}` : T.choose });
  }).join('') + '</div>' : `<div class="empty">${T.bgEmpty}</div>`);
}
function viewBowgun(id) {
  const s = bgGet(id); if (!s) return notFound();
  chrome({ title: s.name, active: 'bowgun',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(s.name), [[T.cancel, () => {}], ['OK', () => { bgSave(bgLoad().filter(x => x.id !== s.id)); return { replace: '#/bowgun' }; }]]) } });
  let h = '<div class="list asb">';
  for (const p of BG_PARTS) {
    const w = WEP[s[p]];
    if (w) {
      const n = bgLevels(w);
      h += `<div class="li"><a href="${href('bowgun-pick', s.id, p)}" style="display:contents">${wIcon(w)}<div class="tx"><div class="nm">${esc(N(w.n))}</div><div class="sub">${esc(kindName(p))} · ${weaponRowInfo(w)}</div></div></a>`
        + (p === 'Frame' && n > 1 ? `<div class="qty"><button data-lv="-1">−</button><b>${T.lvShort}${clamp(s.lv || 1, 1, n)}</b><button data-lv="1">+</button></div>` : '')
        + `<button class="xbtn" data-rp="${p}">${svg('close')}</button></div>`;
    } else h += `<a class="li" href="${href('bowgun-pick', s.id, p)}">${eqIcon(p, 1)}<div class="tx"><div class="nm" style="color:var(--text2)">${esc(kindName(p))}</div><div class="sub">${T.choose}</div></div></a>`;
  }
  h += '</div>';
  s.sk = s.sk || {};
  h += secH(T.skills) + '<div class="list">' + BG_SKILLS.map(acts => {
    const t = actTree(acts[0]); if (t == null) return '';
    const cur = s.sk[t] || 0;
    return `<label class="li dense"><div class="tx"><div class="nm">${esc(DB.skills[lang][t])}</div></div>`
      + `<select data-sk="${t}" class="bg-sel"><option value="0">—</option>${acts.map(a => `<option value="${a}" ${cur === a ? 'selected' : ''}>${esc(DB.actn[lang][a])}</option>`).join('')}</select></label>`;
  }).join('') + '</div>';
  s.cat = s.cat || {};
  if (DB.felyne) h += secH(T.felyne) + '<div class="list">' + Object.keys(DB.felyne).map(k => `<label class="li dense"><div class="tx"><div class="nm">${esc(N(DB.felyne[k]))}</div></div><input type="checkbox" data-cat="${k}" ${s.cat[k] ? 'checked' : ''}></label>`).join('') + '</div>';
  const st = bgStats(s);
  if (st) {
    h += secH(T.summary) + '<div class="props">' + prop(T.attack, st.atk) + prop(T.affinity, (st.aff > 0 ? '+' : '') + st.aff + '%')
      + prop(T.weight, `${st.wt} <small>${T[st.cls]}</small>`) + prop(T.reload, esc(N(DB.gunText.reload[st.reload]))) + prop(T.recoil, esc(N(DB.gunText.recoil[st.recoil])))
      + prop(T.range, st.rng.toFixed(2)) + prop(T.deviation, st.dev ? `${T.devDir[st.dev[0]]} (${T.devLv[st.dev[1] - 1]})` : T.none)
      + prop(T.slots, `<span class="slots">${slotsTxt(st.slots)}</span>`) + prop(T.buy, fmt(st.price) + 'z') + '</div>';
    const am = Object.entries(st.ammo).filter(([sh, n]) => n > 0 && DB.items[53 + +sh]).sort((a, b) => a[0] - b[0]);
    h += secH(T.ammo, am.length) + '<div class="list">' + am.map(([sh, n]) => row({ h: href('item', 53 + +sh), icon: itemIcon(53 + +sh), nm: esc(N(DB.items[53 + +sh].n)), sub: esc(shotText(+sh)), val: n !== st.base[sh] ? `<b class="up">${n}</b><small>${st.base[sh]} + ${n - st.base[sh]}</small>` : n, cls: 'dense' })).join('') + '</div>';
    h += `<div class="note">${T.bowgunNote}</div>`;
    h += bgDamageBlock(s, st);
  } else h += `<div class="empty">${T.bgPickFrame}</div>`;
  render(h);
  V.querySelectorAll('[data-cat]').forEach(el => el.onchange = () => { if (el.checked) s.cat[el.dataset.cat] = 1; else delete s.cat[el.dataset.cat]; redo(); });
  V.querySelectorAll('[data-calc]').forEach(el => el.onchange = () => { s.calc = s.calc || {}; s.calc[el.dataset.calc] = el.type === 'checkbox' ? +el.checked : +el.value; redo(); });
  const redo = () => { bgPut(s); const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { s.lv = clamp((s.lv || 1) + +b.dataset.lv, 1, bgLevels(WEP[s.Frame])); redo(); });
  V.querySelectorAll('[data-sk]').forEach(el => el.onchange = () => { const v = +el.value; if (v) s.sk[el.dataset.sk] = v; else delete s.sk[el.dataset.sk]; redo(); });
  V.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { delete s[b.dataset.rp]; if (b.dataset.rp === 'Frame') s.lv = 1; redo(); });
}
// ---- shot damage against a monster's hitzones, as the shot set-up (quest_data.rso RSO 0x2559C) and hit_damage_em do
const EL_IDX = { fire: 3, water: 4, thunder: 5, ice: 6, dragon: 7 }; // zone value index of each element
const clamp8 = x => { x = Math.trunc(x); return x < 1 ? 1 : x > 255 ? 255 : x; };
const shotDealer = o => o && !o.buff && o.heal == null && (o.dmg > 0 || o.blast || o.sub);
function shotHit(s, st, k, o, v, band) {
  const has = a => Object.values(s.sk || {}).includes(a), cat = s.cat || {};
  let f = st.tatk / 100;
  const wyv = k >= 39 && k <= 41;
  if (cat.temper && !wyv && !o.isSlice) f *= 1.05;
  if (k <= 2) { if (has(0x33)) f *= 1.1; if (cat.sharp) f *= 1.1; }
  else if (k <= 5) { if (has(0x34)) f *= 1.1; }
  else if (k <= 8 && has(0x35)) f *= 1.3;
  const bf = o.band ? (o.band[Math.min(band, o.band.length - 1)] ?? 0) : 1;
  f *= bf;
  const elk = Object.keys(EL_IDX).find(e => o[e] != null);
  let ev = elk ? o[elk] : 0;
  const es = has(0x41) ? 1.2 : has(0x42) ? 0.85 : 1;
  if (o.band && ev) ev = clamp8(ev * bf);
  else if (k >= 15 && k <= 18) ev = clamp8(ev * f * es);
  else if (k === 19) ev = clamp8(ev * es);
  const el = elk ? ev * v[EL_IDX[elk]] / 100 : 0;
  const hz = o.fixed ? 1 : v[2] / 100;
  const one = m => { const L = o.dmg ? clamp8(o.dmg * f * m) : 0, x = L * hz + el; return { raw: L * hz, hit: x > 0 && x < 1 ? 1 : Math.trunc(x) }; };
  const n = one(1), aff = Math.max(-100, Math.min(100, st.aff)), q = aff > 0 ? one(1.25) : aff < 0 ? one(0.5) : n, p = Math.abs(aff) / 100;
  return { raw: n.raw * (1 - p) + q.raw * p, el, hit: n.hit * (1 - p) + q.hit * p };
}
function shotDamage(s, st, k, v, band, uw) {
  let o = DB.shots[k];
  if (o.sub) o = o.sub[uw ? 'water' : 'land'];
  const a = shotHit(s, st, k, o, v, band);
  let shot = a.hit * (o.hits || o.pellets || 1);
  if (o.blast) { // Crag S blast / Clust S bomblets: fixed damage plus fire through the fire hitzone; Felyne Bombardier x1.5 on Crag only
    const fb = o.bomblets ? 1 : (s.cat || {}).bomb ? 1.5 : 1;
    const fire = o.blast.fire ? Math.min(255, Math.trunc(o.blast.fire * fb)) * v[EL_IDX.fire] / 100 : 0;
    shot += Math.trunc(Math.trunc(o.blast.dmg * fb) + fire) * (o.bomblets || 1);
  }
  if (o.slice) shot += shotHit(s, st, k, { ...o.slice, isSlice: 1 }, v, band).hit;
  return { ...a, shot };
}
function bgDamageBlock(s, st) {
  const am = Object.keys(st.ammo).map(Number).filter(k => st.ammo[k] > 0 && shotDealer(DB.shots[k])).sort((a, b) => a - b);
  if (!am.length) return secH(T.dmgCalc) + `<div class="empty">${T.dmgNoAmmo}</div>`;
  const c = s.calc || {}, mons = DB.monsters.filter(m => !m.small && m.zones.length);
  const mon = MON[c.mon] && !MON[c.mon].small ? MON[c.mon] : mons[0], k = am.includes(c.am) ? c.am : am[0];
  const o = DB.shots[k], bands = (o.sub ? o.sub[c.uw ? 'water' : 'land'] : o).band;
  const band = bands ? Math.min(c.band || 0, bands.length - 1) : 0;
  const sel = (key, opts, cur) => `<select class="bg-sel" data-calc="${key}">${opts.map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  let h = secH(T.dmgCalc) + '<div class="list">'
    + `<label class="li dense"><div class="tx"><div class="nm">${T.dmgMon}</div></div>${sel('mon', mons.map(m => [m.id, N(m.n)]), mon.id)}</label>`
    + `<label class="li dense"><div class="tx"><div class="nm">${T.dmgAmmo}</div></div>${sel('am', am.map(x => [x, N(DB.items[53 + x].n)]), k)}</label>`
    + (bands ? `<label class="li dense"><div class="tx"><div class="nm">${T.dmgBand}</div></div>${sel('band', bands.map((f, i) => [i, `${T.bandN(i + 1)} ×${f}`]), band)}</label>` : '')
    + (o.sub ? `<label class="li dense"><div class="tx"><div class="nm">${T.dmgUw}</div></div><input type="checkbox" data-calc="uw" ${c.uw ? 'checked' : ''}></label>` : '')
    + '</div>';
  const f1 = x => (Math.round(x * 10) / 10).toString();
  let body = '';
  for (const z of mon.zones) {
    const r = shotDamage(s, st, k, z.v, band, c.uw);
    body += `<tr><td>${esc(N(z.n))}</td><td>${f1(r.raw)}</td><td>${f1(r.el)}</td><td><b>${f1(r.hit)}</b></td><td>${f1(r.shot)}</td></tr>`;
    if (z.alt) { const q = shotDamage(s, st, k, z.alt, band, c.uw); body += `<tr class="alt"><td>↳ ${esc(N(mon.altn))}</td><td>${f1(q.raw)}</td><td>${f1(q.el)}</td><td>${f1(q.hit)}</td><td>${f1(q.shot)}</td></tr>`; }
  }
  h += `<div class="tbl"><table class="dmg"><thead><tr><th>${T.dmgZone}</th><th>${T.dmgRaw}</th><th>${T.dmgEl}</th><th>${T.dmgHit}</th><th>${T.dmgShot}</th></tr></thead><tbody>${body}</tbody></table></div>`;
  return h + `<div class="note">${T.dmgNote}</div>`;
}
function viewBowgunPick(id, part) {
  const s = bgGet(id); if (!s || !BG_PARTS.includes(part)) return notFound();
  chrome({ title: kindName(part), active: 'bowgun' });
  const l = DB.weapons.filter(w => w.k === part && w.d).sort((a, b) => (a.d.rar - b.d.rar) || (+a.id.split(':')[1] - +b.id.split(':')[1]));
  render('<div class="list">' + l.map(w => `<a class="li" data-pick="${w.id}">${wIcon(w)}<div class="tx"><div class="nm">${esc(N(w.n))}</div><div class="sub">${weaponRowInfo(w)}</div></div>${w.id === s[part] ? `<div class="val">✓</div>` : ''}</a>`).join('') + '</div>');
  V.querySelectorAll('[data-pick]').forEach(a => a.onclick = () => { s[part] = a.dataset.pick; if (part === 'Frame') s.lv = bgLevels(WEP[s.Frame]); bgPut(s); history.back(); });
}

// ----- talismans (charms and shards, from MHTri-charms): what each one can really turn into
const CH = DB.charms;
const talName = id => CH && CH.names[id] ? N(CH.names[id]) : '#' + id;
const talSkills = r => [[r[2], r[3]], [r[4], r[5]]].filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ');
const talPct = c => { const p = c / CH.loop * 100; return (p >= 1 ? p.toFixed(1) : p.toFixed(2)) + '%'; };
const TAL_RAR = [0, 1, 2, 3, 4, 5, 6, 7];
// a talisman as the Armor Set Builder stores it ({sk: [[t, p], [t, p]], slots}) can come out of some charm?
// a talisman's skills as a key: the order of the two skills does not matter
const talKey = sk => sk.filter(x => x[0] && x[1]).map(x => x.join(':')).sort().join(',');
// the charms that can give this talisman: [[charm item, share of the loop]]
function talOrigins(tal) {
  if (!CH) return [];
  const want = talKey(tal.sk);
  return Object.entries(CH.charms).map(([it, l]) => [it, l.filter(r => r[1] === tal.slots && talKey([[r[2], r[3]], [r[4], r[5]]]) === want).reduce((a, r) => a + r[6], 0)]).filter(x => x[1]);
}
const talismanPossible = tal => !CH || talOrigins(tal).length > 0;
const talText = tal => tal.sk.filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ') || T.none;
// the talismans the player owns (saved in the browser): { id, sk: [[tree, points], [tree, points]], slots }
const MT_KEY = 'mhtri-db-mytal';
const mtLoad = () => { try { return JSON.parse(localStorage.getItem(MT_KEY)) || []; } catch { return []; } };
const mtSave = l => localStorage.setItem(MT_KEY, JSON.stringify(l));
// talisman editor shared by My talismans, the Armor Set Builder and the Armor Set Search; `pick` offers the saved ones.
// Torso Up (tree 1) is left out: no charm can give it.
function talDialog(title, tal, onOk, pick = false) {
  const trees = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 1 && DB.acts.some(a => a[0] === i)).sort((a, b) => a[1].localeCompare(b[1], lang));
  const mine = pick ? mtLoad() : [];
  const sel = i => `<div style="display:flex;gap:8px;margin:8px 0"><select id="tds${i}" style="flex:1;font:inherit"><option value="0">—</option>${trees.map(([t, n]) => `<option value="${t}" ${tal.sk[i][0] === t ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><input id="tdp${i}" type="number" min="-10" max="14" value="${tal.sk[i][1]}" style="width:64px"></div>`;
  const top = mine.length ? `<select id="tdmine" style="width:100%;font:inherit;margin-bottom:4px"><option value="">${esc(T.fromMine)}…</option>${mine.map((m, i) => `<option value="${i}">${talText(m)} · ${esc(T.slots)} ${m.slots}</option>`).join('')}</select>` : '';
  dialog(title, top + sel(0) + sel(1) + `<div style="display:flex;align-items:center;gap:8px;margin-top:8px">${T.slots}<input id="tdsl" type="number" min="0" max="3" value="${tal.slots}" style="width:64px"></div>`, [[T.cancel, () => {}], ['OK', () => onOk({
    sk: [0, 1].map(i => { const t = +$('#tds' + i).value; return t ? [t, Math.max(-10, Math.min(14, Math.trunc(+$('#tdp' + i).value || 0)))] : [0, 0]; }),
    slots: Math.max(0, Math.min(3, Math.trunc(+$('#tdsl').value || 0))) })]]);
  const m = $('#tdmine');
  if (m) m.onchange = () => { const t = mine[+m.value]; if (!t || m.value === '') return; [0, 1].forEach(i => { $('#tds' + i).value = t.sk[i][0]; $('#tdp' + i).value = t.sk[i][1]; }); $('#tdsl').value = t.slots; };
}
function viewMyTalismans(tabs) {
  const add = () => talDialog(T.addTalisman, { sk: [[0, 0], [0, 0]], slots: 0 }, t => { const l = mtLoad(); l.push(Object.assign({ id: Date.now() }, t)); mtSave(l); route(); });
  chrome({ title: T.talismans, top: true, tabs, tab: 'mine', base: '#/talismans', active: 'talismans', fab: { icon: 'add', run: add } });
  const l = mtLoad();
  if (!l.length) return render(`<div class="empty">${T.myTalEmpty}</div>`);
  let h = `<div class="note">${T.myTalNote}</div><div class="list asb">`;
  h += l.map((m, i) => {
    const o = talOrigins(m);
    const from = o.length ? o.map(([it, c]) => `${esc(DB.items[it] ? N(DB.items[it].n) : it)} ${talPct(c)}`).join(' · ') : `<span style="color:var(--accent)">⚠ ${T.notObtainable}</span>`;
    return `<div class="li">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${talText(m)}</div><div class="sub"><span class="slots">${slotsTxt(m.slots)}</span></div><div class="sub">${from}</div></div>`
      + `<button class="xbtn" data-ed="${i}" aria-label="${esc(T.editTalisman)}">${svg('edit')}</button><button class="xbtn" data-del="${i}" aria-label="${esc(T.del)}">${svg('close')}</button></div>`;
  }).join('') + '</div>';
  render(h);
  V.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { const i = +b.dataset.ed; talDialog(T.editTalisman, l[i], t => { Object.assign(l[i], t); mtSave(l); route(); }); });
  V.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const i = +b.dataset.del; dialog(T.del + '?', talText(l[i]), [[T.cancel, () => {}], ['OK', () => { l.splice(i, 1); mtSave(l); route(); }]]); });
}
function viewTalismans(tab, tree) {
  if (!CH) return notFound();
  const items = Object.keys(CH.charms);
  const tabs = [...items.map(i => [i, DB.items[i] ? N(DB.items[i].n) : i]), ['shards', T.shards], ['mine', T.myTalismans]];
  if (!tabs.some(t => t[0] === tab)) tab = items[0];
  if (tab === 'mine') return viewMyTalismans(tabs);
  if (tree != null && tab !== 'shards') return viewTalismanSkill(tab, +tree);
  chrome({ title: T.talismans, top: true, tabs, tab, base: '#/talismans', active: 'talismans' });
  let h = `<div class="note">${T.charmNote}</div>`;
  if (tab === 'shards') {
    for (const [item, l] of Object.entries(CH.shards)) {
      h += secH(DB.items[item] ? N(DB.items[item].n) : item) + '<div class="list">' + l.map(([k, id, w, c]) => {
        const wp = WEP[`${k}:${id}`];
        return wp ? row({ h: href('weapon', wp.id), icon: wIcon(wp), nm: esc(N(wp.n)), sub: esc(kindName(k)), val: talPct(c), cls: 'dense' }) : '';
      }).join('') + '</div>';
    }
    return render(h);
  }
  const l = CH.charms[tab];
  const bySlots = [0, 1, 2, 3].map(s => l.filter(r => r[1] === s).reduce((a, r) => a + r[6], 0));
  h += '<div class="props">' + prop(T.outcomes, fmt(l.length)) + bySlots.map((c, s) => c ? `<div class="prop"><div class="k">${esc(T.slots)} ${slotsTxt(s)}</div><div class="v">${talPct(c)}</div></div>` : '').join('') + '</div>';
  const best = {};
  for (const r of l) for (const [t, p] of [[r[2], r[3]], [r[4], r[5]]]) if (t && p > 0) best[t] = Math.max(best[t] || 0, p);
  const trees = Object.keys(best).map(Number).sort((a, b) => DB.skills[lang][a].localeCompare(DB.skills[lang][b], lang));
  h += secH(T.skills, trees.length) + '<div class="list">' + trees.map(t => row({ h: href('talismans', tab, t), nm: esc(DB.skills[lang][t]), val: '+' + best[t], cls: 'dense' })).join('') + '</div>';
  render(h);
}
function viewTalismanSkill(item, t) {
  const l = CH.charms[item].filter(r => (r[2] === t && r[3] > 0) || (r[4] === t && r[5] > 0));
  const pts = r => r[2] === t ? r[3] : r[5];
  l.sort((a, b) => pts(b) - pts(a) || b[1] - a[1] || b[6] - a[6]);
  chrome({ title: `${DB.skills[lang][t]} · ${DB.items[item] ? N(DB.items[item].n) : item}`, active: 'talismans' });
  const total = l.reduce((a, r) => a + r[6], 0);
  render(`<div class="note">${T.charmNote}</div><div class="props">${prop(T.outcomes, fmt(l.length))}${prop(T.anySkill, talPct(total))}</div><div class="list">`
    + l.slice(0, 300).map(r => row({ icon: eqIcon('talisman', r[0]), nm: esc(talName(r[0])) + ` <span class="slots">${slotsTxt(r[1])}</span>`, sub: talSkills(r), val: talPct(r[6]), cls: 'dense' })).join('') + '</div>');
}

// ----- Decor Center (village research, from MHTri-furnishings)
// furnishings (the furnishing icon, 51) that no genre gives: they come from elsewhere and do not count toward the
// furnishings award (lb_award_check_all case 21 counts items 513-536, the 24 of the Decor Center)
const decorElsewhere = () => { const inD = new Set(DB.decor.furn.flat()); return Object.keys(DB.items).filter(id => DB.items[id].ic === DB.items[513].ic && !inD.has(+id)).map(Number); };
function viewDecor(tab) {
  const D = DB.decor; if (!D) return notFound();
  const tabs = D.genres.map((g, i) => [String(i), N(g)]).concat([['other', T.decorOther], ['offers', T.offers]]);
  if (!tabs.some(t => t[0] === tab)) tab = '0';
  chrome({ title: T.decor, top: true, tabs, tab, base: '#/decor', active: 'decor' });
  if (tab === 'offers') {
    const [lo, hi] = D.delta;
    return render(`<div class="note">${T.offersNote.replace('%b', D.bonus)}</div><div class="list">` + D.goods.map(g => row({
      icon: itemIcon(g.items[0][0]), nm: g.items.map(([id, n]) => `${iName(id)} <small class="cnt">×${n}</small>`).join(' + '),
      sub: `${T.points.charAt(0).toUpperCase() + T.points.slice(1)} ${g.pts + lo} – ${g.pts + hi}`, val: g.pts, cls: 'dense' })).join('') + '</div>');
  }
  // one card per furnishing: the furnishing on top, its sources below under small headers
  if (tab === 'other') return render(`<div class="note">${T.decorOtherNote}</div>` + decorElsewhere().map(id => { const it = DB.items[id];
    return `<div class="mw-card decor-card"><div class="list">` + row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: esc(N(it.d) || '') }) + '</div>'
      + (argosyBlockFor(it) + questRewardBlock(it) + specialBlockFor(it, id)).replace(/<div class="sec">/g, '<div class="sec mini">') + '</div>'; }).join(''));
  render(`<div class="note">${T.decorNote}</div><div class="list">` + D.furn[+tab].map(id => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: '100 ' + T.points })).join('') + '</div>');
}

// ----- fishing fleet (village voyages)
// ----- shops by progress (tools/disc/shops.js)
const SH = DB.shops;
const shopNpc = npc => SH && SH.shops.find(x => x.npc === npc);
function condText(c) {
  if (!SH) return '';
  const o = SH.conds[c];
  if (!c || !o) return T.condStart;
  if (c === 28) return T.condCityStart;
  if (o.city) return T.condCityEarly;
  const qn = ids => ids.map(id => QST[id] ? N(QST[id].n) : '#' + id).join(' + ');
  let t;
  if (o.q) t = o.any ? T.condAnyOf(o.any, o.q.map(id => QST[id] ? N(QST[id].n) : '#' + id).join(', ')) : `${T.condAfter}: ${qn(o.q)}`;
  else { // a story scene: name the last quest condition before it
    let p = c - 1; while (p > 0 && !(SH.conds[p] && SH.conds[p].q)) p--;
    t = p > 0 ? `${T.condStory} (${T.condAfter.toLowerCase()} ${qn(SH.conds[p].q)})` : T.condStoryEarly(c);
  }
  if (o.q && o.story) t += ` + ${T.condStory.toLowerCase()}`;
  if (o.hr) t += ` · HR ${o.hr}`;
  return t;
}
const condRank = c => { const o = SH && SH.conds[c]; if (!o || !o.q) return ''; const q = QST[o.q[o.q.length - 1]]; return q ? `${qRank(q)} ${stars(q.star)}` : ''; };
// rows grouped by condition, in the order the conditions unlock
function condGroups(rows, rowHtml) {
  const by = new Map();
  for (const r of rows) { const c = r.c; if (!by.has(c)) by.set(c, []); by.get(c).push(r); }
  return [...by.keys()].sort((a, b) => a - b).map(c => secH(condText(c), condRank(c)) + '<div class="list">' + by.get(c).map(rowHtml).join('') + '</div>').join('');
}
const shopItemRow = r => row({ h: href('item', r.id), icon: itemIcon(r.id), nm: iName(r.id), val: DB.items[r.id] && DB.items[r.id].buy ? fmt(DB.items[r.id].buy) + 'z' : '', cls: 'dense' });
const eqRow = r => { const x = r.w ? WEP[r.id] : ARM[r.id]; if (!x) return '';
  return row({ h: href(r.w ? 'weapon' : 'armor-piece', r.id), icon: r.w ? wIcon(x) : eqIcon(x.k, x.rar), nm: esc(N(x.n)), sub: esc(r.w ? kindName(x.k) : N(DB.terms[x.k])), cls: 'dense' }); };
function eqShopRows(online) {
  const out = [];
  for (const [k, rows] of Object.entries(SH.eqw)) for (const [id, off, on] of rows) out.push({ id: `${k}:${id}`, w: 1, c: online ? on : off });
  for (const [k, rows] of Object.entries(SH.eqa)) for (const [id, off, on] of rows) out.push({ id: `${k}:${id}`, c: online ? on : off });
  return out;
}
function viewShops(tab) {
  if (!SH) return notFound();
  const tabs = [['village', T.shopVillage], ['city', T.shopCity], ['hunt', T.shopHunt]];
  if (!tabs.some(t => t[0] === tab)) tab = 'village';
  chrome({ title: T.shops, top: true, tabs, tab, base: '#/shops', active: 'shops' });
  if (tab === 'hunt') {
    const H = SH.huntPay, mn = id => MON[id] ? N(MON[id].n) : '#' + id, mi = id => MON[id] && MON[id].icon ? `<img class="ic" src="${MON[id].icon}" alt="">` : '';
    return render(`<div class="note">${T.huntNote}</div>` + secH(T.large) + '<div class="list">'
      + H.large.map(([id, a, b]) => row({ h: href('monster', id, 'moga'), icon: mi(id), nm: esc(mn(id)), sub: `${T.hunted} ${fmt(a)} · ${T.captured} ${fmt(b)}`, val: fmt(b) + `<small>${T.resUnit}</small>` })).join('') + '</div>'
      + secH(T.small) + '<div class="list">' + H.small.map(([id, z, c]) => row({ h: href('monster', id, 'moga'), icon: mi(id), nm: esc(mn(id)), sub: c ? esc(condText(c)) : '', val: `${fmt(z)}<small>${T.resUnit} ${T.perKill}</small>`, cls: 'dense' })).join('') + '</div>');
  }
  const shopBlock = (sh, online) => secH(N(sh.n), String(sh.items.length + (sh.net ? sh.net.length : 0))) + condGroups(sh.items.map(([id, c]) => ({ id, c })), shopItemRow)
    + (sh.net && sh.net.length ? secH(`${N(sh.n)} · ${T.onlineExtra}`) + '<div class="list">' + sh.net.map(([id]) => shopItemRow({ id })).join('') + '</div>' : '');
  let h = `<div class="note">${T.shopsNote}</div>`;
  if (tab === 'village') h += shopBlock(shopNpc(5)) + secH(N(SH.npcNames.outfitter)) + condGroups(eqShopRows(false), eqRow);
  else h += [50, 39, 41].map(n => shopBlock(shopNpc(n))).join('') + secH(N(SH.npcNames.armory)) + condGroups(eqShopRows(true), eqRow);
  render(h);
}
// ----- Moga Woods drops and the Argosy (tools/disc/argosy.js)
const AR = DB.argosy;
const MW_ALIAS = { 37: 36, 38: 36, 39: 36 }; // the four Bnahabra colours share one table and one page
const mwDrop = em => AR && AR.drops.find(d => d.em === em);
const mwPay = em => SH && (SH.huntPay.large.find(r => r[0] === em) || SH.huntPay.small.find(r => r[0] === em));
const mwHow = (large, k) => large ? (k ? `${T.mwCaptured} · ${T.rolls(4)}` : `${T.mwHunted} · ${T.rolls(2)}`) : (k ? `${T.mwVariant} · ${T.rolls(1)}` : `${T.mwKilled} · ${T.rolls(1)}`);
function mwBlock(m) {
  const d = mwDrop(m.id), p = mwPay(m.id);
  let h = `<div class="note">${T.mwNote}</div>`;
  if (p) h += secH(T.mwPay) + '<div class="list">' + (d && d.large
    ? row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.hunted), val: fmt(p[1]) + `<small>${T.resUnit}</small>`, cls: 'dense' }) + row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.captured), val: fmt(p[2]) + `<small>${T.resUnit}</small>`, cls: 'dense' })
    : row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.perKill), sub: p[2] ? esc(condText(p[2])) : '', val: fmt(p[1]) + `<small>${T.resUnit}</small>`, cls: 'dense' })) + '</div>';
  if (d) for (const [k, list] of [[0, d.row], [1, d.alt || []]]) if (list.length)
    h += secH(mwHow(d.large, k)) + '<div class="list">' + list.map(([it, ch]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: ch + '%', cls: 'dense' })).join('') + '</div>';
  return h;
}
// ----- Moga Woods section: hunt pay and kill drops of every target, as the 3U database shows its Moga Woods
function viewMoga(tab) {
  if (!SH || !SH.huntPay) return notFound();
  const tabs = [['large', T.large], ['small', T.small]];
  if (!tabs.some(t => t[0] === tab)) tab = 'large';
  chrome({ title: T.moga, top: true, tabs, tab, base: '#/moga', active: 'moga' });
  // one card per monster: its pay in the header, then one table of what its kills roll, an item per line and one
  // column per way it can end (hunted / captured, killed / variant), so every chance sits under its monster
  const drops = d => {
    if (!d) return '';
    const cols = [[0, d.row], [1, d.alt || []]].filter(([, l]) => l.length), ids = [...new Set(cols.flatMap(([, l]) => l.map(x => x[0])))];
    const pct = (l, it) => { const t = l.filter(x => x[0] === it).reduce((a, x) => a + x[1], 0); return t ? t + '%' : '<small>–</small>'; };
    return '<table class="dmg mw"><tr><th>' + esc(T.mwDrops) + '</th>' + cols.map(([k]) => { const [w, r] = mwHow(d.large, k).split(' · '); return `<th>${esc(w)}<br><small>${esc(r)}</small></th>`; }).join('') + '</tr>'
      + ids.map(it => `<tr><td><a href="${href('item', it)}">${itemIcon(it)}${iName(it)}</a></td>` + cols.map(([, l]) => `<td>${pct(l, it)}</td>`).join('') + '</tr>').join('') + '</table>';
  };
  const card = (id, sub, val) => `<div class="mw-card"><div class="list">` + row({ h: href('monster', id, 'moga'), icon: monIcon(MON[id]), nm: esc(N(MON[id].n)), sub, val }) + '</div>' + drops(mwDrop(id)) + '</div>';
  const H = SH.huntPay;
  const body = tab === 'large'
    ? H.large.map(([id, a, b]) => MON[id] ? card(id, `${T.mwPay}: ${T.hunted} ${fmt(a)} · ${T.captured} ${fmt(b)} ${T.resUnit}`, `${fmt(a)} / ${fmt(b)}<small>${T.resUnit}</small>`) : '').join('')
    : H.small.map(([id, z, c]) => MON[id] ? card(id, c ? esc(condText(c)) : esc(T.condStart || ''), `${fmt(z)}<small>${T.resUnit} ${T.perKill}</small>`) : '').join('');
  render(`<div class="note">${T.mogaNote}</div>${body}`);
}
function mwBlockFor(it) {
  if (!it.mw || !AR) return '';
  const seen = new Set(), rows = [];
  for (const [em0, k, ch] of it.mw) { const em = MW_ALIAS[em0] || em0, key = em + ':' + k; if (seen.has(key) || !MON[em]) continue; seen.add(key); rows.push([em, k, ch]); }
  rows.sort((a, b) => b[2] - a[2]);
  return secH(T.mw, rows.length) + '<div class="list">' + rows.map(([em, k, ch]) => { const d = mwDrop(em);
    return row({ h: href('monster', em, 'moga'), icon: monIcon(MON[em]), nm: esc(N(MON[em].n)), sub: esc(mwHow(d && d.large, k)), val: ch + '%' }); }).join('') + '</div>';
}
const argPrice = (k, p) => fmt(p) + '<small>pt</small>';
function argosyBlockFor(it) {
  if (!AR || !(it.arg || it.argpay || it.argrare)) return '';
  let h = secH(T.argosy);
  if (it.arg) h += '<div class="list">' + it.arg.map(([land, k, price, c, n]) => row({ h: '#/argosy/' + (k ? 'rare' : 'trade'), icon: gi('fleet'),
    nm: `${esc(N(AR.trades[k]))} · ${esc(N(AR.lands[land].n))}` + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), sub: esc(condText(c)), val: argPrice(k, price), cls: 'dense' })).join('') + '</div>';
  if (it.argpay || it.argrare) h += '<div class="props">' + (it.argpay ? prop(T.argPayTrade, it.argpay[0] + (it.argpay[1] ? ` <small>(${T.argWantable})</small>` : '')) : '') + (it.argrare ? prop(T.argPayRare, it.argrare) : '') + '</div>';
  return h;
}
function viewArgosy(tab) {
  if (!AR) return notFound();
  const tabs = [['trade', N(AR.trades[0])], ['rare', N(AR.trades[1])], ['unlocks', T.argUnlocks], ['goods', T.argGoods]];
  if (!tabs.some(t => t[0] === tab)) tab = 'trade';
  chrome({ title: T.argosy, top: true, tabs, tab, base: '#/argosy', active: 'argosy' });
  const aids = AR.aids.map(([id, d]) => `${iName(id)} −${d} ${d > 1 ? T.days : T.days.replace(/s$/, '')}`).join(', ');
  if (tab === 'goods') return render(`<div class="note">${T.argGoodsNote}</div>`
    + secH(`${T.argGoods} · ${N(AR.trades[0])}`) + '<div class="list">' + AR.payTrade.map(([id, v, w]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: w ? esc(T.argWantable) : '', val: v + '<small>pt</small>', cls: 'dense' })).join('') + '</div>'
    + secH(`${T.argGoods} · ${N(AR.trades[1])}`) + '<div class="list">' + AR.payRare.map(([id, v]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), val: argPrice(1, v), cls: 'dense' })).join('') + '</div>');
  if (tab === 'unlocks') { // the "once" rows of the Rare Trade lists, by land
    let u = `<div class="note">${T.argUnlocksNote}</div>`;
    AR.lands.forEach((land, i) => {
      const L = AR.rare[i].filter(r => !Array.isArray(r)); if (!L.length) return;
      u += secH(N(land.n), L.length) + '<div class="list">' + L.map(r => { const x = AR.unlocks[r.u], need = r.need != null && AR.unlocks[r.need];
        return row({ icon: unlockIcon(), nm: esc(N(x.n)), sub: [esc(N(x.d).replace(/\n/g, ' ').replace(/- /g, '')), need ? `${T.argNeeds} ${esc(N(need.n))}` : '', esc(condText(r.c))].filter(Boolean).join(' · '), val: argPrice(1, r.price) }); }).join('') + '</div>';
    });
    return render(u);
  }
  const k = tab === 'rare' ? 1 : 0;
  let h = `<div class="note">${T.argNote.replace('%a', aids)}</div><div class="note">${k ? T.argRareNote.replace('%u', T.argUnlock) : T.argTradeNote}</div>`;
  AR.lands.forEach((land, i) => {
    h += secH(N(land.n), condText(land.c)) + `<div class="desc">${esc(N(land.d).replace(/\n/g, ' '))}</div><div class="list">`;
    for (const r of (k ? AR.rare : AR.trade)[i]) {
      const sub = c => c !== land.c ? esc(condText(c)) : '';
      if (Array.isArray(r)) { const [id, a, b, c] = r, n = k ? a : 1, price = k ? b : a, cond = k ? c : b;
        h += row({ h: href('item', id), icon: itemIcon(id), nm: iName(id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), sub: sub(cond), val: argPrice(k, price), cls: 'dense' }); }
      else { const u = AR.unlocks[r.u], need = r.need != null && AR.unlocks[r.need];
        h += row({ icon: unlockIcon(), nm: `${esc(N(u.n))} <span class="badge">${esc(T.argUnlock)}</span>`,
          sub: [esc(N(u.d).replace(/\n/g, ' ').replace(/- /g, '')), need ? `${T.argNeeds} ${esc(N(need.n))}` : '', sub(r.c)].filter(Boolean).join(' · '), val: argPrice(1, r.price) }); }
    }
    h += '</div>';
  });
  render(h);
}
function shopBlockFor(list) { // [[npc, cond, online]] for an item; [off, on] for equipment
  return secH(T.shopSold) + '<div class="list">' + list.map(([n, c, o]) => row({ h: '#/shops/' + (n === 5 ? 'village' : 'city'), icon: gi('item'), nm: esc(N(typeof n === 'string' ? SH.npcNames[n] : shopNpc(n).n)) + (o ? ` <small>(${T.online})</small>` : ''), sub: esc(condText(c)), cls: 'dense' })).join('') + '</div>';
}
function viewFleet(tab) {
  const F = DB.fleet; if (!F) return notFound();
  const tabs = [['fish', T.fleetFish], ['treasure', T.fleetTreasure], ['hunt', T.fleetHunt], ...(F.forecasts ? [['forecast', T.fleetForecast]] : [])];
  if (!tabs.some(t => t[0] === tab)) tab = 'fish';
  chrome({ title: T.fleet, top: true, tabs, tab, base: '#/fleet', active: 'fleet' });
  const nm = t => t.replace(/%\{(v?)(\d+)\}/g, (m, v, n) => { const x = v ? F.voyages.find(y => y.id === +n) : null; return v ? esc(x ? N(x.n) : '?') : iName(+n); });
  if (tab === 'forecast') { // forecast g of lb_farm_day_pass, sorted by its chance with a full fleet
    const body = F.forecasts.map((f, g) => [f, g]).sort((a, b) => b[0].w[1] - a[0].w[1] || a[1] - b[1]).map(([f, g]) =>
      `<tr><td>${esc(N(f.t).replace('%s', T.fcRegion))}</td><td class="ef">${nm(esc(T.fcEffect[g]))}</td><td>${f.w[1]}%</td><td>${f.w[0]}%</td></tr>`).join('');
    return render(`<div class="note">${T.fcNote}</div><div class="tbl"><table class="dmg fc"><thead><tr><th>${T.fcSaid}</th><th class="ef">${T.fcEffectH}</th><th>${T.fcBoats3}</th><th>${T.fcBoats12}</th></tr></thead><tbody>${body}</tbody></table></div>`);
  }
  const aids = F.aids.filter(i => DB.items[i]).map(i => iName(i)).join(', ');
  render(`<div class="note">${nm(T.fleetNote.replace('%a', aids))}</div>` + F.voyages.filter(v => v.kind === tab).map(v =>
    `<div id="voyage-${v.id}">` + secH(N(v.n), `${v.days} ${T.days} · ${fmt(v.cost)} ${T.resources}`) + `<div class="desc">${esc(N(v.d))}</div><div class="list">` + lotRows(v.lot) + '</div></div>').join(''));
}
// ----- Felyne kitchen skills (tools/disc/kitchen.js; effects from the code that checks each skill, T.ksEff)
function viewKitchen(a) {
  const K = DB.kitchen; if (!K) return notFound();
  if (/^\d+$/.test(a || '')) return viewKitchenSkill(+a);
  chrome({ title: T.kitchen, top: true, active: 'kitchen' });
  const av = (a, on) => a === 1 ? '' : a === 0 ? T.ksNever : condText(a) || '#' + a;
  const avText = s => s.av ? [[T.ksOffline, s.av[0]], [T.ksOnline, s.av[1]]].map(([k, a]) => `${k}: ${a === 1 ? '✓' : esc(av(a))}`).join(' · ') : '';
  const pct = v => v ? v + '%' : '—';
  const rollName = r => typeof r.k === 'number' ? iName(r.k) : esc(T.ksRare(+r.k.slice(4)));
  const tbl = `<div class="tbl"><table class="dmg ks"><thead><tr><th class="ef">${T.ksMeal}</th>${[1, 2, 3].map(n => `<th>${T.ksRoll(n)}</th>`).join('')}<th>${T.ksExtra}</th></tr></thead><tbody>`
    + K.rolls.map(r => `<tr><td class="ef">${rollName(r)}</td>${r.c.map(c => `<td>${pct(c)}</td>`).join('')}<td>${pct(r.x)}${r.alt ? `<small>${esc(T.ksAlt(r.alt))}</small>` : ''}</td></tr>`).join('') + '</tbody></table></div>';
  const groups = [0, 1, 2, 3, 4].map(g => {
    const sk = K.skills.filter(s => s.g === g);
    return `<div id="ks-g${g}">` + secH(g < 4 ? T.ksCourse(g + 1) : T.ksExtra, sk.length) + '<div class="list">' + sk.map(s => {
      const a = avText(s);
      return `<a class="li ks" id="ks-${s.id}" href="#/kitchen/${s.id}"><div class="tx"><div class="nm">${esc(N(s.n))}</div><div class="sub">${esc(T.ksEff[s.id] || '')}</div>${a ? `<div class="sub ks-av">${a}</div>` : ''}</div></a>`;
    }).join('') + '</div></div>';
  }).join('');
  render(`<div class="note">${T.ksNote}</div>` + secH(T.ksRolls) + tbl + `<div class="note">${T.ksTblNote}</div>` + groups);
}
// one Felyne skill: what it does, the list it is drawn from and the chance a meal activates it (lb_kitchen_courses_roll
// draws one available skill of each list; each successful bonus roll takes one of the courses still left, so a course
// on the menu is activated with E[successful rolls] / 4; the extra course with the extra roll's chance)
function viewKitchenSkill(id) {
  const K = DB.kitchen, s = K.skills.find(x => x.id === id); if (!s) return notFound();
  chrome({ title: N(s.n), back: true, active: 'kitchen' });
  const n = K.skills.filter(x => x.g === s.g).length, pct = v => v >= 99.95 ? '100%' : v < 0.05 ? '–' : (Math.round(v * 10) / 10) + '%';
  const rollName = r => typeof r.k === 'number' ? iName(r.k) : esc(T.ksRare(+r.k.slice(4)));
  const act = r => s.g === 4 ? r.x : (r.c.reduce((a, b) => a + b, 0) + (r.alt ? (100 - r.x) * r.alt / 100 : 0)) / 4;
  const av = a => a === 1 ? '✓' : a === 0 ? T.ksNever : condText(a) || '#' + a;
  let h = `<div class="titlebar"><div><div class="nm">${esc(N(s.n))}</div><div class="sub">${esc(s.g < 4 ? T.ksCourse(s.g + 1) : T.ksExtra)}</div></div></div>`
    + secH(T.ksWhat) + `<div class="desc">${esc(T.ksEff[s.id] || '')}</div>`;
  if (s.av) h += secH(T.ksWhen) + '<div class="props">' + prop(T.ksOffline, esc(av(s.av[0]))) + prop(T.ksOnline, esc(av(s.av[1]))) + '</div>';
  h += secH(T.ksHowGet) + `<div class="note">${T.ksMenu(s.g < 4 ? T.ksCourse(s.g + 1) : T.ksExtra, n)}</div>`
    + `<div class="tbl"><table class="dmg ks"><thead><tr><th class="ef">${T.ksMeal}</th><th>${T.ksIfMenu}</th><th>${T.ksAny(n)}</th></tr></thead><tbody>`
    + K.rolls.map(r => `<tr><td class="ef">${rollName(r)}</td><td>${pct(act(r))}</td><td>${pct(act(r) / n)}</td></tr>`).join('') + '</tbody></table></div>'
    + `<div class="note">${T.ksDetNote}</div>`;
  render(h);
}
// ----- Cha-Cha, the Shakalaka companion (tools/disc/chacha.js; effects from the code that checks each Ability, T.ccEff)
function viewChacha(tab, sub) {
  const C = DB.chacha; if (!C) return notFound();
  if (tab === 'mask' && /^\d+$/.test(sub || '')) return viewChachaMask(+sub);
  const tabs = [['info', T.ccInfo], ['masks', T.ccMasks], ['abilities', T.ccAbilities], ['dances', T.ccDances]];
  if (!tabs.some(t => t[0] === tab)) tab = 'info';
  chrome({ title: T.chacha, top: true, tabs, tab, base: '#/chacha', active: 'chacha' });
  const monName = id => MON[id] ? N(MON[id].n) : N(C.monNames[id]) || '#' + id;
  const tbl = (head, rows) => `<div class="tbl"><table class="dmg cc"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
  if (tab === 'masks') return render(`<div class="note">${T.ccMasksNote}</div>` + '<div class="list">' + C.masks.map((m, i) => row({
    h: '#/chacha/mask/' + i, icon: ccIcon(i), nm: esc(N(m.n)), sub: esc(T.ccSpecialShort[i]) + ' · ' + esc(ccUnlockShort(m)), large: true })).join('') + '</div>'
    + secH(T.ccMastery) + `<div class="note">${T.ccMasteryNote}</div>` + tbl([T.ccMasteryLv, T.ccMasteryPts], C.mastery.map((p, i) => [i + 1, fmt(p)])));
  if (tab === 'abilities') {
    const learn = s => s.learn.map(([k, a]) => k === 'start' ? T.ccStart : k === 'lv' ? `${T.ccLevel} ${a}`
      : k === 'mon' ? `<a href="${href('monster', a)}">${esc(T.ccSlay(monName(a)))}</a>`
      : `<a href="#/argosy/unlocks">${esc(DB.argosy && DB.argosy.unlocks[a] ? N(DB.argosy.unlocks[a].n) : '#' + a)}</a> (${esc(T.argosy)})`).join(' · ');
    return render(`<div class="note">${T.ccAbilNote}</div>` + secH(T.ccAbilRules) + `<div class="note">${T.ccRules}</div>`
      + secH(T.ccAbilities, C.sigils.length) + '<div class="list">' + C.sigils.map(s => `<div class="li cc-ab" id="cc-${s.id}"><div class="tx"><div class="nm">${esc(N(s.n))}</div>`
        + `<div class="sub">${esc(T.ccEff[s.id] || '')}</div><div class="sub cc-desc">${esc(N(s.d).replace(/-\n/g, '').replace(/\s*\n\s*/g, ' '))}</div><div class="sub cc-learn">${T.ccLearn}: ${learn(s)}</div></div></div>`).join('') + '</div>');
  }
  if (tab === 'dances') {
    const dn = i => esc(N(C.dances[i])), en = e => esc(N(C.effects[e].n));
    const arg = i => (C.argosyDances.find(d => d[0] === i) || [])[1];
    const how = i => C.startDances.includes(i) ? esc(T.ccStart) : `${esc(T.argosy)} · ${esc(argUnlockWhere(arg(i)))}`;
    const cell = e => `${en(e)}<small>${C.effects[e].cost} ${T.ccSta}</small>`;
    return render(`<div class="note">${T.ccDanceNote}</div>` + '<div class="list">' + C.dances.map((d, i) => row({ h: arg(i) != null ? '#/argosy/unlocks' : '', icon: ccIcon(), nm: dn(i), sub: how(i), cls: 'dense' })).join('') + '</div>'
      + secH(T.ccCombos) + `<div class="note">${T.ccCombosNote}</div>`
      + `<div class="tbl"><table class="dmg cc cc-mx"><thead><tr><th class="ef">${T.ccFirst} \\ ${T.ccSecond}</th>${C.dances.map((d, i) => `<th>${dn(i)}</th>`).join('')}</tr></thead><tbody>`
      + C.dances.map((d, a) => `<tr><td class="ef">${dn(a)}</td>${C.dances.map((e, b) => `<td>${cell(C.combo[a * 4 + b])}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>'
      + secH(T.ccEffects, C.effects.length) + '<div class="list">' + C.effects.map((e, i) => row({ nm: en(i), sub: esc(T.ccDanceEff[i]), val: `${e.cost}<small>${T.ccSta}</small>`, cls: 'dense' })).join('') + '</div>');
  }
  // overview: how he joins, grows and eats
  const lv = C.levels.map((r, i) => [i + 1, fmt(r[0]), r[1], r[2], r[3] ? `<a href="#/chacha/abilities">${esc(N(C.sigils[r[3] - 1].n))}</a>` : '']);
  const exp = C.expW.map((w, id) => [id, w]).filter(([id, w]) => id && w).sort((a, b) => b[1] - a[1]);
  const val = v => v === 'full' ? T.ccFull : v ? '+' + v : '—';
  render(`<div class="note">${T.ccNote}</div>`
    + secH(T.ccHowJoin) + '<div class="list">' + (QST[2001] ? row({ h: href('quest', 2001), icon: gi('quest'), nm: esc(N(QST[2001].n)), sub: esc(T.ccJoin), cls: 'dense' }) : '') + '</div>'
    + secH(T.ccGame) + C.help.map(p => `<div class="desc">${p.map(t => esc(N(t).replace(/\s*\n\s*/g, ' '))).join(' ')}</div>`).join('')
    + secH(T.ccGrow) + `<div class="note">${T.ccGrowNote}</div>`
    + secH(T.ccLevels) + tbl([T.ccLevel, T.ccExp, T.ccAtk, T.ccDef, T.ccLearns], lv)
    + secH(T.ccValor) + `<div class="note">${T.ccValorNote}</div>` + tbl([T.ccValorLv, T.ccValor, T.ccStamina], C.valor.map((r, i) => [i + 1, fmt(r[0]), r[1]]))
    + secH(T.ccValorTime) + tbl([T.ccMinutes, T.ccValorGain], C.valorTime.map(([m, v], i) => [i + 1 < C.valorTime.length ? `${m}–${C.valorTime[i + 1][0] - 1}` : `${m}+`, '+' + v]))
    + secH(T.ccExpMon) + `<div class="note">${T.ccExpNote}</div>` + '<div class="list">' + exp.map(([id, w]) => row({ h: MON[id] ? href('monster', id) : '', icon: MON[id] && MON[id].icon ? `<img class="ic" src="${MON[id].icon}" alt="">` : '', nm: esc(monName(id)), val: fmt(w) + `<small>${T.ccExp}</small>`, cls: 'dense' })).join('') + '</div>'
    + secH(T.ccFeed) + `<div class="note">${T.ccFeedNote}</div>`
    + tbl(['Item', T.ccMaxHp, T.ccHp, T.ccMaxSta, T.ccStamina, T.ccExp, T.ccValor], C.feed.map(([it, ...v]) => [`<a href="${href('item', it)}">${iName(it)}</a>`, ...v.map(val)]))
    + `<div class="note">${T.ccBadMeat(C.badMeat.map(iName).join(', '))}</div>`
    + secH(T.ccBehave) + `<div class="note">${T.ccBehaveNote}</div>`);
}
// each Mask drawn from its own model (tools/disc/maskicons.js); the menu entry shows the game's 2D drawing of Cha-Cha
// (tools/disc/menuicons.js, MI.chacha), the Dances the Acorn Mask, Cha-Cha's own
const ccIcon = (i, c = 'ic') => DB.maskicons && i != null ? `<img class="${c}" src="${DB.maskicons.masks[i]}" alt="">` : gi('chacha', c);
// where the Argosy offers a one-time unlock: land, price, condition
function argUnlockWhere(u) {
  if (!DB.argosy) return '';
  for (let land = 0; land < DB.argosy.rare.length; land++) {
    const r = DB.argosy.rare[land].find(x => !Array.isArray(x) && x.u === u);
    if (r) return [N(DB.argosy.lands[land].n), `${r.price} pt`, condText(r.c)].filter(Boolean).join(' · ');
  }
  return '';
}
function ccUnlockShort(m) {
  const u = m.unlock;
  if (u.start) return T.ccStart;
  if (u.story) return T.ccStory;
  if (u.argosy) return T.argosy;
  return T.ccRequest + ' · ' + condText(u.req.c);
}
function ccUnlock(m) {
  const C = DB.chacha, u = m.unlock;
  if (u.start) return `<div class="note">${T.ccStartMask}</div>`;
  if (u.story) return `<div class="note">${T.ccStoryMask}</div>`;
  if (u.argosy) return `<div class="note">${T.ccArgosyMask}</div><div class="list">` + row({ h: '#/argosy/unlocks', icon: unlockIcon(), nm: esc(DB.argosy && DB.argosy.unlocks[u.argosy] ? N(DB.argosy.unlocks[u.argosy].n) : ''), sub: esc(argUnlockWhere(u.argosy)), cls: 'dense' }) + '</div>';
  const reqRows = r => '<div class="list">' + (r.res ? row({ icon: gi('item'), nm: esc(T.resources), val: fmt(r.res), cls: 'dense' }) : '')
    + r.items.map(([it, n]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: '×' + n, cls: 'dense' })).join('') + '</div>';
  const r = u.req;
  const avail = c => `<div class="list">` + row({ icon: gi('quest'), nm: esc(T.ccAvail), sub: esc(condText(c)), cls: 'dense' }) + '</div>';
  let h = `<div class="note">${u.npc ? T.ccPotReq : T.ccReq}</div>` + avail(r.c) + reqRows(r);
  for (const k of r.after) { const p = C.requests[k]; h += `<div class="note">${T.ccAfterReq}</div>` + avail(p.c) + reqRows(p); }
  return h;
}
function viewChachaMask(i) {
  const C = DB.chacha, m = C.masks[i]; if (!m) return notFound();
  chrome({ title: N(m.n), back: true, active: 'chacha' });
  const lvs = [0, 1, 2, 3, 4, 5], sgn = v => v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0';
  const modRow = ([k, v]) => [T.ccMod[k], ...v.map(x => k === 2 ? sgn(Math.round(x * 5)) + '%' : k === 3 ? sgn(x) : sgn(x) + '%')];
  const rows = [[T.ccMasteryPts, ...C.mastery.map(fmt)], [T.ccSlots, ...m.slots], ...m.mods.map(modRow)];
  if (i === 1) rows.push([T.ccLampTime, ...C.lamp.map(s => s + ' s')]);
  if (i === 2) rows.push([T.ccAirOn, ...C.ancient.map(p => p[0] + ' s')], [T.ccRest, ...C.ancient.map(p => p[1] + ' s')]);
  if (i === 4) rows.push([iName(26), ...C.grill.map(g => g[0] + '%')], [iName(27), ...C.grill.map(g => g[1] + '%')], [iName(28), ...C.grill.map(g => g[2] + '%')], [T.ccGrillWait, ...C.grill.map(g => g[3] + ' min')]);
  if (i === 5) rows.push([T.ccMarkOn, ...C.fluffy.map(p => p[0] + ' s')], [T.ccRest, ...C.fluffy.map(p => p[1] + ' s')]);
  if (i === 3) rows.push([T.ccPotStage, ...lvs.map(l => Math.min(l + 1, 4) + 2)]); // fn_802D89D4: lists 0..min(level+1, 4) go on to the next
  let h = `<div class="titlebar">${ccIcon(i, 'ic cc-mask')}<div><div class="nm">${esc(N(m.n))}</div><div class="sub">${esc(T.ccSpecialShort[i])}</div></div></div>`
    + `<div class="desc">${esc(N(m.d).replace(/-\n/g, '').replace(/\s*\n\s*/g, ' '))}</div>`
    + secH(T.ccHowGet) + ccUnlock(m)
    + secH(T.ccWhat) + `<div class="note">${T.ccSpecial[i]}</div>`
    + '<div class="props">' + prop(T.ccGather, m.gather + '%') + prop(T.ccGain, '×' + m.gain) + '</div>'
    + secH(T.ccByMastery) + `<div class="tbl"><table class="dmg cc"><thead><tr><th class="ef">${T.ccMasteryLv}</th>${lvs.map(l => `<th>${l + 1}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(([k, ...v]) => `<tr><td class="ef">${k}</td>${v.map(x => `<td>${x}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
  if (i === 3) h += secH(T.ccPotChain) + `<div class="note">${T.ccPotNote}</div>` + secH(T.ccPotIn, C.pot[0].length) + '<div class="list">'
    + C.pot[0].map(it => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), cls: 'dense' })).join('') + '</div>'
    + C.pot.slice(1).map((l, k) => secH(T.ccPotStageN(k + 2)) + '<div class="list">' + [0, 1, 2, 3, 4].map(c => row({ icon: itemIcon(l[c * 2]),
      nm: [l[c * 2], l[c * 2 + 1]].map(it => `<a href="${href('item', it)}">${iName(it)}</a>`).join(' / '), sub: esc(T.ccPotCat(c + 1)), cls: 'dense' })).join('') + '</div>').join('');
  render(h);
}
// ----- farm (village)
function viewFarm(tab) {
  const F = DB.farm; if (!F) return notFound();
  const tabs = F.sections.map((s, i) => [String(i), N(s.n)]);
  if (!tabs.some(t => t[0] === tab)) tab = '0';
  chrome({ title: T.farm, top: true, tabs, tab, base: '#/farm', active: 'farm' });
  const s = F.sections[+tab];
  render(`<div class="note">${T.farmNote}</div>` + secH(T.farmGoods, s.goods.length) + '<div class="list">'
    + s.goods.map(([id, p]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), val: `${fmt(p)}<small>${T.resources}</small>`, cls: 'dense' })).join('') + '</div>'
    + (s.boost.length ? secH(T.farmBoost, s.boost.length) + '<div class="list">' + s.boost.map(id => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), cls: 'dense' })).join('') + '</div>' : '')
    + (F.filler ? secH(T.farmExtra) + '<div class="list">' + row({ h: href('item', F.filler[+tab]), icon: itemIcon(F.filler[+tab]), nm: iName(F.filler[+tab]), sub: esc(T.farmFiller), cls: 'dense' })
      + (F.trap ? F.trap.bonus.map(([id, a, b]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: T.farmTrap(iName(F.trap.item)), val: trapPct(a, b), cls: 'dense' })).join('') : '') + '</div>' : ''));
}
const trapPct = (a, b) => a ? `${a}%<small>${T.grade3(b)}</small>` : `${b}%<small>${T.grade3only}</small>`;
// other ways to get an item, from the game's code (tools/build.js `special`)
function specialBlockFor(it, id) {
  const g = DB.decor ? DB.decor.furn.findIndex(l => l.includes(+id)) : -1;
  const sp = (it.special || []).concat(g >= 0 ? [['decor', g]] : []);
  if (!sp.length) return '';
  const r = sp.map(([k, a, b]) => {
    if (k === 'nosource') return `<div class="note">${T.noSource[id]}</div>`;
    if (k === 'decor') return row({ h: '#/decor/' + a, icon: gi('decor'), nm: esc(`${T.decor} · ${N(DB.decor.genres[a].n || DB.decor.genres[a])}`), sub: esc(T.decorSrc), cls: 'dense' });
    if (k === 'spit') return row({ h: href('item', 29), icon: itemIcon(40), nm: T.spitCook(iName(29)), sub: esc(T.spitStage[a]) + ' · ' + [40, 47, 265].map(iName).join(', '), cls: 'dense' });
    if (k === 'filler' && DB.farm) return row({ h: href('farm', a), icon: farmIcon(DB.farm.sections[a]), nm: esc(`${T.farm} · ${N(DB.farm.sections[a].n)}`), sub: esc(T.farmFiller), cls: 'dense' });
    if (k === 'trap' && DB.farm) return row({ h: '#/farm', icon: itemIcon(DB.farm.trapItem), nm: esc(T.farm) + ' · ' + iName(DB.farm.trapItem), sub: esc(T.farmTrapSub), val: trapPct(a, b), cls: 'dense' });
    if (k === 'combofail') return row({ h: '#/combos', icon: gi('combo'), nm: esc(T.comboFail), cls: 'dense' });
    if (k === 'unlimited') return row({ icon: itemIcon(53), nm: esc(T.unlimited), cls: 'dense' });
    if (k === 'tpost') return row({ icon: gi('item'), nm: esc(T.tpost), sub: esc(T.tpostSub(a.map(([c, n]) => `${N(DB.items[c].n)} ×${n}`).join(T.or))), cls: 'dense' }) + `<div class="note">${T.tpostNote}</div>`;
    return '';
  }).join('');
  return r ? secH(T.otherWays) + '<div class="list">' + r + '</div>' : '';
}
// ----- Guild Card awards (tools/disc/awards.js): the condition the game checks for each, with what it counts;
// the earned ones can be ticked (saved in the browser)
const AW_KEY = 'mhtri-db-awards';
const awLoad = () => { try { return new Set(JSON.parse(localStorage.getItem(AW_KEY)) || []); } catch { return new Set(); } };
const awSave = s => localStorage.setItem(AW_KEY, JSON.stringify([...s]));
// the award's own icon from the Guild Card award grid (tools/disc/awards.js)
const awIcon = (a, cls = 'ic') => a.img ? `<img class="${cls} aw-ic" src="${a.img}" alt="">` : `<svg viewBox="0 0 24 24" class="${cls} aw-ic" aria-hidden="true"><path d="${P.award}"/></svg>`;
function awCond(a) {
  const n = (a.quests || a.items || a.mons || a.equip || []).length;
  switch (a.k) {
    case 'quests': return n === 1 ? T.awQuest1 : T.awQuests.replace('%n', n);
    case 'arena': return T.awArena;
    case 'combos': return T.awCombos.replace('%n', a.need);
    case 'farm': return T.awFarm;
    case 'items': return T.awItems.replace('%k', a.need).replace('%n', n);
    case 'fleet': return T.awFleet;
    case 'chacha': return T.awChacha;
    case 'chachaLv': return T.awChachaLv.replace('%n', a.need);
    case 'crown': return T.awCrown;
    case 'arenaRank': return T.awArenaRank;
    case 'capture': return T.awCapture;
    case 'notes': return T.awNotes.replace('%n', a.need).replace('%m', a.notes);
    case 'equip': return T.awEquip.replace('%k', a.need).replace('%n', n);
    case 'gold': return T.awGold;
    case 'mini': return T.awMini;
  }
  return '';
}
// awards that count an item or a piece of equipment, for the 'Awards' section of its page
const AW_OF = {}; for (const a of DB.awards || []) for (const x of [...(a.items || []), ...(a.equip || [])]) (AW_OF[x] = AW_OF[x] || []).push(a.id);
const awBlock = key => (AW_OF[key] || []).length ? secH(T.awards) + '<div class="list">' + AW_OF[key].map(i => { const a = DB.awards[i]; return row({ h: href('award', i), icon: awIcon(a), nm: esc(N(a.n)), sub: esc(awCond(a)) }); }).join('') + '</div>' : '';
function viewAwards() {
  const A = DB.awards; if (!A) return notFound();
  chrome({ title: T.awards, top: true, active: 'awards' });
  const got = awLoad();
  render(`<div class="note">${T.awardsNote}</div>` + secH(T.awards, `${got.size} / ${A.length}`) + '<div class="list">'
    + A.map(a => `<div class="li aw-row${got.has(a.id) ? ' got' : ''}"><a class="aw-main" href="${href('award', a.id)}">${awIcon(a)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(awCond(a))}</div></div></a>`
      + `<button class="aw-chk" data-aw="${a.id}" aria-label="${T.awEarned}"><span class="box"></span></button></div>`).join('') + '</div>');
  V.querySelectorAll('[data-aw]').forEach(b => b.onclick = () => { const s = awLoad(), id = +b.dataset.aw; s.has(id) ? s.delete(id) : s.add(id); awSave(s); b.closest('.aw-row').classList.toggle('got', s.has(id)); V.querySelector('.sec .r').textContent = `${s.size} / ${A.length}`; });
}
function viewAward(id) {
  const a = (DB.awards || [])[+id]; if (!a) return notFound();
  const got = awLoad().has(a.id);
  chrome({ title: N(a.n), active: 'awards', action: { icon: got ? 'check' : 'uncheck', label: T.awEarned, run: () => { const s = awLoad(); s.has(a.id) ? s.delete(a.id) : s.add(a.id); awSave(s); snack(s.has(a.id) ? T.awGot : T.awNotGot); route(); } } });
  let h = `<div class="titlebar">${awIcon(a)}<div><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(T.awards)}${got ? ' · ' + T.awEarned : ''}</div></div></div>`
    + `<div class="desc">${esc(N(a.d))}</div>` + secH(T.awCondition) + `<div class="desc">${esc(awCond(a))}</div>`;
  const list = (title, rows) => rows.length ? secH(title, rows.length) + '<div class="list">' + rows.join('') + '</div>' : '';
  if (a.quests) h += list(T.quests, a.quests.filter(q => QST[q]).map(q => questRow(QST[q])));
  if (a.k === 'arena') h += list(T.quests, (DB.quests || []).filter(q => q.reg === 'a').map(q => questRow(q)));
  if (a.mons) h += list(T.monsters, a.mons.filter(m => MON[m]).map(m => row({ h: href('monster', m), icon: monIcon(MON[m]), nm: esc(N(MON[m].n)) })));
  if (a.items) h += list(T.items, a.items.filter(i => DB.items[i]).map(i => itemRow(i, DB.items[i])));
  if (a.equip) {
    const w = a.equip.filter(e => WEP[e]), ar = a.equip.filter(e => ARM[e]);
    h += list(T.weapons, w.map(e => row({ h: href('weapon', e), icon: wIcon(WEP[e]), nm: esc(N(WEP[e].n)), sub: esc(kindName(WEP[e].k)) })));
    h += list(T.armor, ar.map(e => row({ h: href('armor-piece', e), icon: eqIcon(ARM[e].k, ARM[e].rar), nm: esc(N(ARM[e].n)), sub: esc(N(DB.terms[ARM[e].k])) })));
  }
  if (a.k === 'farm' && DB.farm) h += list(T.farm, DB.farm.sections.map((s, i) => row({ h: href('farm', i), icon: farmIcon(s), nm: esc(N(s.n)) })));
  if (a.k === 'fleet' && DB.fleet) h += list(T.fleet, [row({ h: '#/fleet', icon: gi('fleet'), nm: esc(T.fleet) })]);
  if ((a.k === 'combos' || a.k === 'notes') && DB.combos) h += list(T.combos, [row({ h: '#/combos', icon: gi('combo'), nm: esc(T.combos), sub: `${DB.combos.length}` })]);
  h += `<div class="note">${T.awSource}</div>`;
  render(h);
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
  for (const [label, fn] of actions) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { const r = fn(); if (r !== false) closeDialog(r); }; a.append(b); }
  d.onclick = e => { if (e.target === d) closeDialog(); };
  if (d.hidden) overlayPush('dlg');
  d.hidden = false;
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
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(w.name), [[T.cancel, () => {}], ['OK', () => { wlSave(wlLoad().filter(x => x.id !== w.id)); return { replace: '#/wishlists' }; }]]) } });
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
  const aws = (DB.awards || []).filter(x => hit(x.n));
  if (aws.length) res.push(secH(T.awards) + aws.map(x => row({ h: href('award', x.id), icon: awIcon(x), nm: esc(N(x.n)), sub: esc(awCond(x)) })).join(''));
  const sk = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 0 && LANGS.some(l => (DB.skills[l][i] || '').toLowerCase().includes(q)));
  if (sk.length) res.push(secH(T.skills) + sk.map(([i, n]) => row({ h: href('skill', i), nm: esc(n) })).join(''));
  const ks = DB.kitchen ? DB.kitchen.skills.filter(s => hit(s.n)) : [];
  if (ks.length) res.push(secH(T.kitchen) + ks.map(s => row({ h: '#/kitchen/' + s.id, icon: GI.kitchen('ic'), nm: esc(N(s.n)), sub: esc(T.ksEff[s.id] || '') })).join(''));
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
  render(secH(T.language) + '<div class="list">' + LANGS.map(l => `<a class="li" data-lang="${l}"><span class="radio${l === lang ? ' on' : ''}"></span><div class="tx"><div class="nm">${DB.langs[l]}</div></div></a>`).join('') + `</div><div class="note">${T.languageNote}</div>` + installBlock());
  bindInstall();
  V.querySelectorAll('[data-lang]').forEach(a => a.onclick = () => { setLang(a.dataset.lang); });
}
function viewAbout() {
  chrome({ title: T.about, top: true, active: 'about' });
  render(`<div class="titlebar"><img class="ic" src="icon-v2.svg" alt=""><div><div class="nm">${T.app}</div><div class="sub">Monster Hunter Tri · RMHP08</div></div></div>`
    + `<div class="desc">${esc(T.aboutText)}</div>`
    + `<div class="desc">${esc(T.repoText)} <a href="${T.repoUrl}" target="_blank" rel="noopener">${esc(T.repoUrl.replace('https://', ''))}</a></div>`
    + `<div class="desc">${esc(T.styleText)}</div><div class="desc">${esc(T.legal)}</div>`
    + `<div class="note">${T.dataVer} ${DB.v}</div>`);
}
function setLang(l) {
  lang = l; G = GAME_TERMS[l]; localStorage.setItem('mhtri-db-lang', l);
    route();
}
function notFound() { chrome({ title: T.app }); render(`<div class="empty">${T.noData}</div>`); }

// ---------------------------------------------------------------- installed app (native feel)
// Opened from the home screen the app has no browser UI, so it does what an Android app does: Back closes the
// drawer and dialogs first, pages slide in and out, the drawer follows the finger, tabs follow a swipe, a touch
// ripples, and the app reopens on the page it was left on.
const LAST_KEY = 'mhtri-db-last';
const STANDALONE = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
const IOS = /iP(hone|ad|od)/.test(navigator.platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
document.documentElement.classList.toggle('standalone', STANDALONE);
let navKind = null, navN = +sessionStorage.getItem('mhtri-db-n') || 0, navTop = navN;

// drawer and dialog as history entries (same URL, a state flag): Back pops them before leaving the page
function overlayPush(kind) { history.pushState({ ov: kind, n: navN }, ''); }
function overlayPop() { if (history.state && history.state.ov) history.back(); }
let afterDialog = null;
function closeDialog(r) {
  const d = $('#dialog'); if (d.hidden) return;
  d.hidden = true;
  const go = () => { if (typeof r === 'string') location.hash = r; else if (r && r.replace) { navKind = 'back'; location.replace(r.replace); } };
  if (history.state && history.state.ov === 'dlg') { afterDialog = go; history.back(); } else go();
}
window.addEventListener('popstate', e => {
  const st = e.state;
  if (!$('#dialog').hidden && !(st && st.ov === 'dlg')) $('#dialog').hidden = true;
  if ($('#drawer').classList.contains('open') && !(st && st.ov === 'drawer')) openDrawer(false, true);
  if (afterDialog) { const f = afterDialog; afterDialog = null; setTimeout(f); return; }
  // landed on a leftover overlay entry (its overlay was closed by navigating away): skip it
  if (st && st.ov && $('#dialog').hidden && !$('#drawer').classList.contains('open')) history.back();
});

// navigation: direction from a counter kept in history.state, used for the slide direction
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const GECKO = typeof CSS !== 'undefined' && CSS.supports('-moz-appearance', 'none');
function onNav() {
  const st = history.state;
  let dir = navKind; navKind = null;
  if (st && st.n != null) { if (!dir) dir = st.n < navN ? 'back' : 'fwd'; navN = st.n; }
  else { navN = navTop = Math.max(navTop, navN) + 1; history.replaceState({ n: navN }, ''); dir = dir || 'fwd'; }
  try { sessionStorage.setItem('mhtri-db-n', navTop); } catch { /* ignore */ }
  // Gecko (Firefox, Zen) snapshots the whole page for a view transition, long lists included: every navigation stutters
  // there, so it changes pages without the animation
  if (!document.startViewTransition || reduceMotion.matches || !lastHash || GECKO) return route();
  const h = document.documentElement;
  h.classList.toggle('vt-back', dir === 'back'); h.classList.toggle('vt-tab', dir === 'tab');
  document.startViewTransition(() => route());
}
function startApp() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // the home-screen icon opens the start page: go back to where the app was left instead
  if (STANDALONE && !location.hash) { const last = localStorage.getItem(LAST_KEY); if (last && last !== '#/monsters') history.replaceState(null, '', last); }
  if (!history.state || history.state.n == null) history.replaceState({ n: navN = navTop = navTop + 1 }, '');
  else navN = history.state.n;
  startN = navN;
  route();
}

// touch ripple on list rows, drawer items, tabs, toolbar buttons, grid cells and the FAB
const RIPPLE = '.li, #drawer-items a, #tabs button, .tb-btn, .grid a, #fab, .dlg-a button, .chip, .btn';
document.addEventListener('pointerdown', e => {
  if (e.button) return;
  const el = e.target.closest(RIPPLE); if (!el || el.matches('label.li')) return;
  const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * (el.classList.contains('tb-btn') ? 1 : 2.2);
  const s = document.createElement('span'); s.className = 'rip';
  const round = el.classList.contains('tb-btn') || el.id === 'fab';
  s.style.cssText = `width:${size}px;height:${size}px;left:${round ? (r.width - size) / 2 : e.clientX - r.left - size / 2}px;top:${round ? (r.height - size) / 2 : e.clientY - r.top - size / 2}px`;
  el.classList.add('rip-host'); el.append(s);
  setTimeout(() => s.remove(), 500);
}, { passive: true });

// gestures: drag the drawer from the left edge (top-level pages) and back closed; on iOS, where an installed
// app has no Back, a swipe from the left edge of an inner page goes back; a horizontal swipe changes tab
const DRAWER = $('#drawer');
let tx = null;
const scrollsX = el => { for (; el && el !== V; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'visible') return true; return false; };
document.addEventListener('touchstart', e => {
  if (e.touches.length !== 1 || !$('#dialog').hidden) { tx = null; return; }
  const t = e.touches[0], open = DRAWER.classList.contains('open');
  tx = { x: t.clientX, y: t.clientY, t: Date.now(), mode: null, open,
    edge: t.clientX < 24 && !open, inDrawer: open, tabs: !$('#tabs').hidden && V.contains(e.target) && !scrollsX(e.target) };
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!tx) return;
  const t = e.touches[0], dx = t.clientX - tx.x, dy = t.clientY - tx.y;
  if (!tx.mode) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dy) > Math.abs(dx)) { tx = null; return; }
    tx.mode = tx.inDrawer ? 'close' : tx.edge && isTop && !PINNED.matches ? 'open' : tx.edge && IOS && STANDALONE ? 'back' : tx.tabs ? 'tab' : null;
    if (!tx.mode) { tx = null; return; }
    if (tx.mode !== 'tab' && tx.mode !== 'back') { DRAWER.classList.add('drag'); $('#scrim').hidden = false; }
  }
  const w = DRAWER.offsetWidth;
  if (tx.mode === 'open' || tx.mode === 'close') {
    const x = tx.mode === 'open' ? Math.min(0, dx - w) : Math.min(0, dx);
    DRAWER.style.transform = `translateX(${x}px)`; $('#scrim').style.opacity = String(1 + x / w);
  } else if (tx.mode === 'back') V.style.transform = `translateX(${Math.max(0, dx)}px)`;
  tx.dx = dx;
}, { passive: true });
document.addEventListener('touchend', () => {
  if (!tx || !tx.mode) { tx = null; return; }
  const { mode, dx = 0 } = tx, fast = Math.abs(dx) / (Date.now() - tx.t) > 0.5, w = DRAWER.offsetWidth;
  DRAWER.classList.remove('drag'); tx = null;
  if (mode === 'open' || mode === 'close') {
    const wantOpen = mode === 'open' ? (dx > w / 2 || (fast && dx > 0)) : !(dx < -w / 3 || (fast && dx < 0));
    DRAWER.style.transform = ''; $('#scrim').style.opacity = '';
    if (wantOpen) openDrawer(true); else { if (mode === 'open') $('#scrim').hidden = true; else openDrawer(false); }
  } else if (mode === 'back') {
    V.style.transform = '';
    if (dx > 80 || (fast && dx > 30)) goBack();
  } else if (mode === 'tab' && (Math.abs(dx) > 90 || (fast && Math.abs(dx) > 40))) {
    const bs = [...$('#tabs').querySelectorAll('button')], i = bs.findIndex(b => b.classList.contains('on')), j = i + (dx < 0 ? 1 : -1);
    if (i >= 0 && bs[j]) bs[j].click();
  }
});

// install: Chrome/Edge/Samsung offer a prompt the Settings page can show; iOS needs Share > Add to Home Screen
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (location.hash === '#/settings') route(); });
window.addEventListener('appinstalled', () => { installEvt = null; snack(T.installed); });
function installBlock() {
  if (STANDALONE) return '';
  if (installEvt) return secH(T.install) + `<div class="list"><a class="li" id="install-btn">${svg('download', 'ic')}<div class="tx"><div class="nm">${T.installApp}</div><div class="sub">${T.installSub}</div></div></a></div>`;
  if (IOS) return secH(T.install) + `<div class="note">${T.installIOS}</div>`;
  return secH(T.install) + `<div class="note">${T.installOther}</div>`;
}
function bindInstall() {
  const b = $('#install-btn'); if (!b || !installEvt) return;
  b.onclick = async () => { installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; route(); };
}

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
    case 'wfilter': viewWeaponFilter(a); break;
    case 'armor': viewArmor(a); break;
    case 'armor-piece': viewArmorPiece(a); break;
    case 'decos': viewDecos(); break;
    case 'deco': viewDeco(a); break;
    case 'skills': viewSkills(); break;
    case 'skill': viewSkill(a); break;
    case 'quests': viewQuests(a); break;
    case 'quest': viewQuest(/^\d+$/.test(a) ? +a : a); break;
    case 'items': viewItems(a); break;
    case 'item': viewItem(a); break;
    case 'combos': viewCombos(); break;
    case 'locations': viewLocations(); break;
    case 'location': viewLocation(a, b); break;
    case 'asb': a ? viewAsb(a, b) : viewAsbList(); break;
    case 'asb-pick': viewAsbPick(a, b); break;
    case 'asb-deco': viewAsbDeco(a, b); break;
    case 'bowgun': a ? viewBowgun(a) : viewBowgunList(); break;
    case 'bowgun-pick': viewBowgunPick(a, b); break;
    case 'setsearch': viewSetSearch(a); break;
    case 'talismans': viewTalismans(a, b); break;
    case 'decor': viewDecor(a); break;
    case 'fleet': viewFleet(a); break;
    case 'farm': viewFarm(a); break;
    case 'kitchen': viewKitchen(a); break;
    case 'chacha': viewChacha(a, b); break;
    case 'shops': viewShops(a); break;
    case 'argosy': viewArgosy(a); break;
    case 'moga': viewMoga(a); break;
    case 'awards': viewAwards(); break;
    case 'award': viewAward(a); break;
    case 'wishlists': viewWishlists(); break;
    case 'wishlist': viewWishlist(a, b); break;
    case 'search': viewSearch(); break;
    case 'settings': viewSettings(); break;
    case 'about': viewAbout(); break;
    default: viewMonsters();
  }
  window.scrollTo(0, scrollPos[hash] || 0);
  lastHash = location.hash || hash; // a view may rewrite its address (the weapon filter drops the type it was opened with)
  try { localStorage.setItem(LAST_KEY, lastHash); } catch { /* private mode */ }
}
window.addEventListener('hashchange', onNav);
startApp();

// offline cache when served over http(s) (file:// already works offline)
// a new version is noticed when the service worker's cache name changes (the build derives it from the content):
// the new worker takes over at once, and a snackbar offers to reload into it
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    // an installed app may stay open for days: look for a new version whenever it comes back to the foreground
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (w) w.addEventListener('statechange', () => { if (w.state === 'activated' && hadController) updateSnack(); });
    });
  }).catch(() => {});
}
const hadController = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;
function updateSnack() {
  const s = $('#snack');
  s.innerHTML = `${esc(T.newVersion)} <button id="snack-reload">${esc(T.reload)}</button>`;
  s.hidden = false; clearTimeout(snack.t);
  $('#snack-reload').onclick = () => location.reload();
}
