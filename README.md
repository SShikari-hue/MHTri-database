# MHTri Database

Offline database app for **Monster Hunter Tri** (Wii, European release RMHP08), laid out like the
Gathering Hall Studios apps ([MHGU Database](https://github.com/gatheringhallstudios/MHGenDatabase),
[MHWorld Database](https://github.com/gatheringhallstudios/MHWorldDatabase)): navigation drawer,
blue toolbar with orange tab indicator, lavender section headers, 48/64 dp list rows, title bar cells
and damage tables. Colors, sizes and text styles come from the MHGU Database resources
(`color.xml`, `dimens.xml`, `styles.xml`).

Open `app/index.html` in a browser (works from `file://`, no server, no network). On a phone, serve
the `app/` folder over http(s) once and "Add to home screen": the service worker keeps it offline.

## Screens

| Drawer | Content |
|---|---|
| Monsters | Large / Small tabs: 18 large and 17 small monsters with in-game icons and ecology. Tabs: Summary (HP by rank, ailments, traps, breakable parts, model render), Damage (hitzones, elemental weakness), Low Rank / High Rank materials with the estimated chance per hunt |
| Weapons | Weapon types → upgrade tree with attack, element/status (hidden in brackets), sharpness. Detail: stats, create/upgrade materials, upgrade path. Bowgun frames, barrels and stocks with their levels |
| Armor | Blademaster / Gunner, Low Rank / High Rank sets (expandable). Detail: defense, slots, rarity, skills, materials, rest of the set |
| Quests | Village, City and Arena by rank and stars. Detail: goal, reward, fee, time, map, client, description, monsters with level and HP, main and subquest rewards |
| Items | Monster materials (by monster), ores and gathering, other items, coins. Detail: source monsters and everything the item is used for |
| Combining | 131 recipes with result, ingredients, success rate and quantity; also on each item page |
| Locations | Gathering points of each map with the chance of every item (two tables per map on the disc) |
| Decorations | Slots, skills and recipe |
| Skills | Skill trees: activations, armor pieces and decorations with points |
| Armor Set Builder | Sets of five armor pieces, weapon slots and a talisman with decorations; summary with defense, skill points and active skills (Torso Up included), saved in the browser |
| Wishlists | Named lists of weapons, armor and decorations (bookmark button on their page) with the total materials and an owned counter, saved in the browser |
| Search | Every name in all five languages |
| Settings | Language: Italiano, English, Français, Español, Deutsch (official names from the PAL disc) |

## Data

`tools/build.js` writes `app/data.js` from data already extracted from the PAL disc in the sibling projects:

- [MHTri-matscalculator](https://github.com/SShikari-hue/MHTri-matscalculator): weapons, armor, decorations, skills, recipes, item names, drop rarity (`lobby_data.rso`, `com_data.rso`, `em_data.rso`, `quest_data.rso`, `main.dol`, `data*_*.bin`)
- [MHTri-weakness](https://github.com/SShikari-hue/MHTri-weakness): hitzones, ailments, traps, HP by rank, breakable parts, blademaster weapon stats, in-game icons and model renders

```
node tools/build.js [--mats <MHTri-matscalculator/docs>] [--weak <MHTri-weakness/docs/index.html>]
```

Data read straight from the extracted PAL disc (`DolphinTool extract`) goes to `data/*.json` and is merged by the build:

```
node tools/disc/items.js   --disc <disc>/DATA   # 716 items: names/descriptions (data00_*.bin), rarity, prices, carry limit, icon (com_data.rso Item_data, icon_ita.brres, main.dol colors)
node tools/disc/rewards.js --disc <disc>/DATA   # per monster and rank: carves, shiny drops, capture, breaks (em_data.rso), quest rewards (quest_data.rso)
node tools/disc/weapons.js --disc <disc>/DATA   # weapon rarity, price, slots, sharpness bars (com_data.rso + main.dol pl_sharpness_tbl), bowgun parts
node tools/disc/smallmon.js --disc <disc>/DATA  # small monsters: names, ecology, icon_m icons
node tools/disc/gathering.js --disc <disc>/DATA # gathering points per map (quest_data.rso stNNN_item_tbl / stNNN_rnd_item_tbl)
node tools/disc/combos.js  --disc <disc>/DATA   # combination list (main.dol lb_combo_recipe_tbl / index / yield odds / base rates)
node tools/disc/quests.js  --disc <disc>/DATA   # 162 quests (05/quest00/01/03_*.bin), map and monster names, ecology, HP scale per level
```

Formats and offsets are documented at the top of each extractor; structure names follow the community decompilation [InusualZ/mhtri-decomp](https://github.com/InusualZ/mhtri-decomp).

`tools/shot.ps1` takes phone-size screenshots with headless Edge.

## License

Code: MIT. Unofficial fan project, not affiliated with Capcom. Monster Hunter and the monster names,
icons, models and textures are © CAPCOM. The repository contains no game files, only values, names and icons read from them.
