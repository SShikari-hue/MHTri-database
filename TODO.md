# Roadmap

Done
- [x] App shell in MHGU Database style (drawer, toolbar, tabs, lists, section headers, title bar)
- [x] Monsters: summary, damage, LR/HR materials
- [x] Weapons (types, upgrade tree, detail), armor (sets, pieces), decorations, skills, items, search, 5 languages
- [x] PWA manifest + service worker

Next (straight from the disc, `tools/disc/`)
- [x] Full item list (716 items) with rarity, price, carry limit, in-game icon shape and color, description (tools/disc/items.js)
- [x] Monster rewards per rank: carves, shiny drops, capture, breaks, quest rewards (tools/disc/rewards.js)
- [x] Quests: 162 village / city / arena quests with goals, subquests, monsters with level and HP, rewards (tools/disc/quests.js)
- [x] Monster ecology text
- [x] Small monsters: names, ecology, icons, carves (tools/disc/smallmon.js)
- [x] Locations: gathering points per map, two disc tables each (tools/disc/gathering.js)
- [ ] Locations: area of each point and which table each quest uses
- [x] Full sharpness bars, slots, rarity and price for weapons; bowgun part attack/weight/reload/range/price (tools/disc/weapons.js)
- [x] Bowgun part rarity, slots, recoil, affinity, deviation (checked against mh3-data)
- [ ] Bowgun ammo capacities (bit field at +0x1C of frame rows, combined from the three parts)
- [x] Combining list: 131 recipes with success rate and quantity (tools/disc/combos.js)
- [x] In-game item icons (atlas tinted with item_kind_color_tbl)
- [x] Weapon / armor / decoration icons tinted by rarity
- [ ] Name the remaining break parts (Barroth, Uragaan tail, Lagiacrus chest, Agnaktor, Ceadeus)
- [x] Wishlists: named lists of weapons/armor/decorations, total materials, owned counts (localStorage)
- [x] Armor set builder: pieces, weapon slots, talisman, decorations, skill summary with Torso Up
