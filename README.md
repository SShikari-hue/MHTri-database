# MHTri Database

Offline database app for **Monster Hunter Tri** (Wii, European release RMHP08), laid out like the
Gathering Hall Studios apps ([MHGU Database](https://github.com/gatheringhallstudios/MHGenDatabase),
[MHWorld Database](https://github.com/gatheringhallstudios/MHWorldDatabase)): navigation drawer,
blue toolbar with orange tab indicator, lavender section headers, 48/64 dp list rows, title bar cells
and damage tables. Colors, sizes and text styles come from the MHGU Database resources
(`color.xml`, `dimens.xml`, `styles.xml`).

**Online:** https://sshikari-hue.github.io/MHTri-database/ (on a phone, "Add to home screen" or "Install app"; on iPhone, Safari > Share > Add to Home Screen).
Installed, it behaves like a native app: full screen with its own icon and splash, works offline, Back closes the
drawer and dialogs first, pages slide, the drawer and the tabs follow swipes, and it reopens on the last page.

Locally, open `app/index.html` in a browser (works from `file://`, no server, no network). The
`app/` folder is published to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

## Screens

| Drawer | Content |
|---|---|
| Monsters | Large / Small tabs: 18 large and 17 small monsters with in-game icons and ecology. Tabs: Summary (HP by rank, ailments, traps, breakable parts, model render), Damage (hitzones, elemental weakness; tap a part of the render or a row of the table to light that part up), Best weapons (every blademaster weapon of a type ranked by the damage of one hit of a chosen move on a chosen part, with the defense of the chosen quest's level, the enraged rate, sharpness, affinity, skills and items), Low Rank / High Rank materials with the estimated chance per hunt, Moga Woods (the Resources the hunt pays and what each kill drops into the hunt's reward box) |
| Weapons | Weapon types → upgrade tree with attack, element/status (hidden in brackets), sharpness. Detail: stats, create/upgrade materials, upgrade path. Bowgun frames, barrels and stocks with their levels. Filter button (only in this section): blademaster weapons by type, element or status (hidden ones optional), phial, minimum attack, affinity, slots, sharpness (with or without Sharpness +1) and rarity, sorted by attack, affinity, element value, slots, sharpness or rarity |
| Armor | Blademaster / Gunner, Low Rank / High Rank sets (expandable). Detail: defense, slots, rarity, skills, materials, rest of the set |
| Quests | Village, City, Arena and Events (event quests and online Arena quests, rebuilt by the MH3SP project) by rank and stars. Detail: goal, reward, fee, time, map, client, description, monsters with level and HP, main and subquest rewards, supply box and supply drops |
| Items | Monster materials (by monster), ores and gathering, other items, coins. Detail: every way to get the item (monsters, gathering, combining, shops, Argosy, Moga Woods drops, quest rewards and supply boxes, Farm, Fishing Fleet, the Smithy for decorations) and everything it is used for |
| Combining | 131 recipes with result, ingredients, success rate and quantity; also on each item page |
| Locations | Gathering points of each map and arena by area, for Low Rank quests, High Rank quests and Moga Woods: type (gather, mining, bugs, underwater, fishing with each special bait), gathers per point, random and rare points, chance of every item. Item pages list every area where the item can be gathered |
| Decorations | Slots, skills and recipe |
| Skills | Skill trees: activations, armor pieces and decorations with points |
| Armor Set Builder | Sets of five armor pieces, weapon slots and a talisman with decorations; summary with defense, skill points and active skills (Torso Up included), saved in the browser. The talisman can be picked from My talismans; under it, the charms that can give it with their chance |
| Bowgun Builder | Saved bowguns: pick frame, barrel and stock and the frame level; combined attack, affinity, weight (light / medium / heavy), reload and recoil in the game's words, range, deviation, slots, price and rounds per load of every ammo, with the formulas from the decompilation. Skills (Attack, Expert, Reload Speed, Recoil, Steadiness, ammo Up skills, Load Up, shot and element skills, Felyne skills) change the totals as in the game. Damage estimate of each loaded ammo against the parts of a monster |
| Armor Set Search | Pick up to five skills and get armor + decoration sets (Torso Up, weapon and talisman slots included), sorted by defense; open any of them in the Armor Set Builder. Talisman: one entered by hand, each of My talismans, or any talisman the game can give (from the charm tables of MHTri-charms, so only the ones that can really come out), plus no talisman. Only talismans that add slots or points to the wanted skills are tried, and one beaten by another in every wanted skill and in slots is skipped. Each result shows its talisman and, for a game talisman, the charms that give it with their chance; results can be sorted by defense or by easiest talisman. Decorations are placed by a depth-first search with a memo shared by every armor combination and every talisman of the search, so even a search over all the game's talismans usually ends within a second or a few; it stops only past 20 s or 20,000 sets |
| Talismans | Mystery / Shining / Timeworn Charm: how many different talismans can come out, slot odds, best points per skill and, per skill, every talisman with its chance; Rustshard and Ancient Shard weapons with their chance. My talismans: the talismans you own (saved in the browser), each with the charms that can give it and their chance, or a warning when no charm can |
| Decor Center | The furnishings of each genre and the goods its research can ask for, with points |
| Fishing Fleet | Fishing, treasure and hunting voyages: days, Resources, description and what each can bring back, with the chance per draw; which table the Voyage Aids draw from (also on level 3 voyages); the fishermen's daily forecasts with their chances (by fleet size) and effects |
| Farm | Fields, Shrooms, Honey, Insects: what each grows with its cost in Resources, and the items that boost it |
| Shops | Village and city shops, items and equipment, grouped by the quest or hunter rank that unlocks them; the Resources the village pays for the monsters hunted and captured in Moga Woods |
| Argosy | The trader's three lands (Farmer Realm, Hunter Realm, Wyverian Hub) with the offers of Trade and Rare Trade and the progress that opens them, the once-only unlocks (fleet boats, pig costumes, Smithy codices, Cha-Cha tomes, dances, a mask), what every good is worth as payment, the price rates and the voyage times |
| Awards | The 24 Guild Card awards with their in-game icons: description, the condition the game checks (from its code) and what it counts: quests, monsters, items, equipment; tick the ones earned (saved in the browser). Item, weapon and armor pages list the awards they count for |
| Wishlists | Named lists of weapons, armor and decorations (bookmark button on their page) with the total materials and an owned counter, saved in the browser |
| Search | Every game name, in all five languages |
| Settings | Game data language: Italiano, English, Français, Español, Deutsch |

## Languages

The interface is in English. Game data (monster, item, weapon, armor, skill, quest and place names, descriptions and in-game terms such as sharpness colors or phial types) can be shown in the five languages of the PAL release and of the sibling sites: Italian, English, French, Spanish and German, with the official names read from the disc. Pick one under Settings; search always matches all five.

## Data

`tools/build.js` writes `app/data.js` from data already extracted from the PAL disc in the sibling projects:

- [MHTri-matscalculator](https://github.com/SShikari-hue/MHTri-matscalculator): weapons, armor, decorations, skills, recipes, item names, drop rarity (`lobby_data.rso`, `com_data.rso`, `em_data.rso`, `quest_data.rso`, `main.dol`, `data*_*.bin`)
- [MHTri-weakness](https://github.com/SShikari-hue/MHTri-weakness): hitzones, ailments, traps, HP by rank, breakable parts, blademaster weapon stats, in-game icons and model renders
- [MHTri-furnishings](https://github.com/SShikari-hue/MHTri-furnishings): Decor Center genres, furnishings and goods (`data/furnishings.json`)
- [MHTri-charms](https://github.com/SShikari-hue/MHTri-charms): charm and shard tables (`data/charms.json`); `tools/charms.js` ports its roll and runs it over the generator's 5400 values

```
node tools/build.js [--mats <MHTri-matscalculator/docs>] [--weak <MHTri-weakness/docs/index.html>]
```

Data read straight from the extracted PAL disc (`DolphinTool extract`) goes to `data/*.json` and is merged by the build. The extractors look for the disc in `--disc`, then `MHTRI_DISC`, then `../../mhtri-work/disc/DATA` (a folder next to the one holding this repository). `node tools/extract-all.js` runs them all, then the build and the checks:

```
node tools/disc/items.js   --disc <disc>/DATA   # 716 items: names/descriptions (data00_*.bin), rarity, prices, carry limit, icon (com_data.rso Item_data, icon_ita.brres, main.dol colors)
node tools/disc/rewards.js --disc <disc>/DATA   # per monster and rank: carves, shiny drops, capture, breaks (em_data.rso), quest rewards (quest_data.rso)
node tools/disc/weapons.js --disc <disc>/DATA   # weapon rarity, price, slots, sharpness bars (com_data.rso + main.dol pl_sharpness_tbl), bowgun parts, shots 0-41 with blasts, bomblets and bands (quest_data.rso)
node tools/disc/smallmon.js --disc <disc>/DATA  # small monsters: names, ecology, icon_m icons
node tools/disc/gathering.js --disc <disc>/DATA # gathering points per map, area and rank (06/m*_f_pop.dat, m*_r_pop.dat + quest_data.rso item tables)
node tools/disc/fishing.js --disc <disc>/DATA  # fishing spots, fish and special baits (main.dol eft050 roll tables)
node tools/disc/mapnames.js --disc <disc>/DATA # full map names, checked against each language's game text
node tools/disc/talismans.js --disc <disc>/DATA # talisman names (data00 block 3 table 5)
node tools/disc/fleet.js --disc <disc>/DATA     # fishing fleet voyages, catch tables, Voyage Aids (main.dol)
node tools/disc/farm.js --disc <disc>/DATA      # farm sections, goods and their Resources cost, boost items (main.dol)
node tools/disc/shops.js --disc <disc>/DATA     # shop stock and equipment shops with their unlock conditions, Moga Woods hunt pay (main.dol)
node tools/disc/argosy.js --disc <disc>/DATA    # the Argosy's offers, goods, rates and unlocks (main.dol, lobby_data.rso, data10) and the Moga Woods drops
node tools/disc/awards.js  --disc <disc>/DATA   # Guild Card awards: names, descriptions, icons (icon01 atlas), the quest / item / monster / equipment lists their checks use (main.dol)
node tools/disc/menuicons.js --disc <disc>/DATA   # game marks: element and status icons of the status sheet, decoration slots (empty / jewel / none), quest parchment (icon01), Fleet boat, Farm tree, red star
node tools/disc/combos.js  --disc <disc>/DATA   # combination list (main.dol lb_combo_recipe_tbl / index / yield odds / base rates)
node tools/disc/quests.js  --disc <disc>/DATA   # 162 quests (05/quest00/01/03_*.bin), map and monster names, ecology, HP scale per level, supply boxes (main.dol)
node tools/events.js --mh3sp <MH3SP clone, branch dev> --disc <disc>/DATA   # 23 event quests and 13 online Arena quests (not on the disc)
```

Formats and offsets are documented at the top of each extractor; structure names follow the community decompilation [InusualZ/mhtri-decomp](https://github.com/InusualZ/mhtri-decomp).

`tools/shot.ps1` takes phone-size screenshots with headless Edge.

## Roadmap

Done
- [x] App shell in the MHGU Database style (drawer, toolbar, tabs, lists, section headers, title bar)
- [x] Monsters: summary, damage, Low / High Rank materials, ecology
- [x] Small monsters: names, ecology, icons, carves (`tools/disc/smallmon.js`)
- [x] Monster rewards per rank: carves, shiny drops, capture, breaks, quest rewards (`tools/disc/rewards.js`)
- [x] Weapons: types, upgrade tree, detail, sharpness bars, slots, rarity, price (`tools/disc/weapons.js`)
- [x] Bowgun parts: attack, weight, reload, range, recoil, affinity, deviation, slots, rarity, price (checked against mh3-data)
- [x] Bowgun ammo: rounds per load for every frame, barrel and stock (`main.dol` pl_gun_clip_table, frame ammo mask)
- [x] Bowgun Builder: frame (with its level), barrel and stock combined as the game does: attack, affinity, weight class, reload and recoil ratings, range, deviation, slots, price and ammo, with the skills that change them
- [x] Armor (sets, pieces), decorations, skills
- [x] Breakable parts named for every monster (part numbers matched to the MHTri-weakness zones)
- [x] Full item list: 716 items with rarity, prices, carry limit, description and in-game icon (`tools/disc/items.js`)
- [x] Equipment and decoration icons tinted by rarity
- [x] Quests: 162 village / city / arena quests with goals, subquests, monsters with level and HP, rewards (`tools/disc/quests.js`)
- [x] Combining list: 131 recipes with success rate and quantity, in the order of the in-game list and numbered by it (`lb_combo_pair_tbl`, `tools/disc/combos.js`)
- [x] Locations: gathering points per map, area and rank from the point files, with fixed, random and rare points (`tools/disc/gathering.js`)
- [x] Arena supply points: Land Arena (both stages) and Water Arena, by rank and area
- [x] Fishing: the fish of every fishing spot in quests and Moga Woods, and what each special bait changes (`tools/disc/fishing.js`)
- [x] Wishlists and Armor Set Builder (saved in the browser); Torso Up repeats the chest's skill and decoration points (confirmed in game)
- [x] Search, English interface, game data in five languages
- [x] PWA manifest and service worker
- [x] Native feel when installed: PNG / maskable / Apple icons, safe areas, Back closes overlays, page transitions, drawer and tab swipes, touch ripple, resume on the last page (`tools/icons/render.ps1` draws the icons)
- [x] Weapon tree drawn with guide lines; a weapon with two parents (the (M)/(V) upgrades) appears under both
- [x] Awards: the 24 Guild Card awards with their conditions from `lb_award_check_all` the lists from the PAL `main.dol` and the icons of the Guild Card award grid (`tools/disc/awards.js`)
- [x] Game icons everywhere: quests without a large monster show their goal target (item to deliver or small monster), sections and links use game art (Map, Book of Combos, the Rathalos Ruby gem in white for the Skills section, the quest parchment, village menu glyphs) instead of generic symbols
- [x] Collapsible section headers: a tap folds a section; the folded ones are remembered per kind of page

- [x] Full map names, taken from the game's own quest titles and dialogue and checked per language (`tools/disc/mapnames.js`); Underwater Ruin, and the Land Arena in Italian, French and Spanish, never appear in full and keep the short names

Next
1. Checks
   - [x] `tools/check.js`: 4,233 values compared with mh3-data (bowgun parts, rounds per load, melee weapons) and the MHTri-weakness attack values checked against the disc raw values; the 24 known differences are listed with the reason the disc value is kept. It found and fixed: barrels and stocks swapped in the matscalculator lists, 7 parts missing, frames reaching level 7 (or 4), not 5
   - [x] Bowgun slots: the sum of the three parts is capped at 3, no bowgun has more (confirmed in game)
   - [ ] In-game checks for the values that come from code only: "All Up" ammo skills and level 1 shots, the underwater point in Land Arena (9) High Rank, Uragaan's tail break, frame levels up to 7, award details whose save fields are named by guess (combinations counted for the Scroll of the Sage and the Tome of Legend, Fishing Fleet grade 3)
2. Quests
   - [x] Key and urgent quests: badges in the lists; each urgent quest lists the key quests it needs ("any 2 of" where the game counts), the HR for the city ones and the village story scenes; each key quest links its urgent quest. From the progression code in the decompilation (the quest records hold no such flag)
3. Ammo
   - [x] Shot values for kinds 0-29 (Normal to Paint S): damage per hit, element and status with their value, health for Recovery S, from the shell's attack records in `quest_data.rso` (`_HIT_DATA`, indexed by the shot kind; the bits read in `Pl/pl_hit.cpp`). Shown on each ammo item and in the Bowgun Builder. Pellet S carries a water value on the disc (5/4/4), and the code uses it: the shot set-up scales it with the distance band and `hit_damage_em` adds it through the water hitzone (attack flag 0x20)
   - [x] Hits of the piercing shots (Pierce S 3/4/5, Water/Thunder/Freeze S 3, Dragon S 5) and pellets of Pellet S (3/4/5), from the shot parameter rows (0x28 bytes per shot kind, read by the shell at set-up)
   - [x] Shots 30-41 and the parts the shot's code builds, read from the PPC disassembly of `quest_data.rso` (`tools/disc/weapons.js`): `shell006_set_ovl` maps the ammo to a shell kind (Demon / Armor S → buff shells, Sub S → one shell on land and another underwater, Exhaust, Slicing, Wyvernfire 1-3); Crag S calls the bomb shell (`shell001`) after a 50-frame fuse with bomb kind 10-12 (fixed 20/30/40 damage, fire 30/45/60, stun 6/8/10); Clust S splits into 3/4/5 bomblets that each blow up as bomb kind 9 (fixed 25, fire 2); Slicing S cuts 50 frames after the hit (value 8); Pellet and Sub S distance bands; which shells go through the Shot hitzone and which deal fixed damage (Exhaust, Wyvernfire, the blasts)
   - [x] Damage estimate in the Bowgun Builder: pick a monster and a loaded ammo, damage per hit and per shot on every part, with the affinity, the ammo skills (Normal / Pierce / Pellet S Up, Element Atk, Status Atk) and the Felyne skills the shot code reads (Temper, Sharpshooter, Specialist, Bombardier, Slugger). Note: the ×1.05 on every shot is Felyne Temper (`Pl_cat_skill_ck` 0x1E), not Bombardier; the player's Bombardier skill does not change bowgun shots
4. Armor set search
   - [x] Armor Set Search (`app/setsearch.js`): up to five skills, class, gender, High Rank on/off, weapon slots, talisman, "no negative skills"; armor and decoration combinations sorted by defense, Torso Up included, each one opens in the Armor Set Builder. Every result is re-checked with the Armor Set Builder's own point count
5. Monsters
   - [x] Damage tab: the model render with its per-pixel zone map (from MHTri-weakness); tapping a part lights it up and marks its hitzone rows, tapping a row lights up the part
   - [x] Best weapons tab (`tools/disc/motions.js`, `tools/disc/quests.js`): motion values, KO values and blunt-only moves from the attack records of the PAL `main.dol` (`pl_weapon0/1/2/3_hit_table`, `pl_class7_hit_table` for the Long Sword, `pl_frame_hit_table` for the Switch Axe); each class's cut / impact rates (`pl_shell_id_tbl`: Sword and Shield cut 106, Lance cut 100 or impact 72, the larger product of rate and hitzone counts), the Great Sword charge cut rates (100/110/120/130), sharpness tables red to purple and the attack constants of `Pl_attack_set_sub` / `fn_80270018`. The quest's defense is the level record's damage rate (`EmRankRecord` +0x08, 1.00 down to 0.75), times the anger table's rate when enraged (Rathalos ×1.1, Uragaan ×0.9). Formula of `hit_damage_em` and `em_damage_bonus_apply`
6. Talismans
   - [x] Talismans: for each charm every talisman that can really come out (rolled over the 5400 values of the game's generator, as in MHTri-charms) with its chance, the best points per skill, the shard weapons; the Armor Set Builder warns when no charm can give the talisman entered
7. Village
   - [x] Decor Center: the six furnishings of each genre and the 39 goods the offers are drawn from, with base points and range (from MHTri-furnishings)
   - [x] Fishing Fleet: the eleven voyages (fishing, treasure, hunting) with days, Resources, description and catch table, the Voyage Aids, and on each item the voyages that bring it (`tools/disc/fleet.js`; the decomp calls these tables `lb_farm_*`)
   - [x] Farm: the goods of Fields, Shrooms, Honey and Insects with their cost in Resources and the items that boost each section; on each item, the farm section that sells it (`tools/disc/farm.js`; the decomp calls these tables `lb_ship_*`)
   - [x] Resource items: the Resources the village delivery counter gives for relics, monster rarities and fish (`lb_trade_price_rows`, shown under "Resource Items"), on each item page. The counter credits the save field the place info shows as "Res" (`+0x3F04`), so these are Resources, not zenny (corrected 2026-12-16)
   - [x] Shops by progress (`tools/disc/shops.js`): the four item shops (Gal with the Goods in the village; Guild Store Clerk, Pint-sized Peddler and Captain Tool in the city, with the online-only extras) and the equipment shops (Outfitter offline, Armory Clerk online), every row with its unlock condition; a condition is a list of progress flags (`lb_unlock_cond_tbl0/1`) and the quests or hunter rank that raise them come from the progression code (`lb_progress_rewards_check`, `fn_801FBF78`, `hunter_rank_progress_flags_set`). Item, weapon and armor pages say where they are sold and from when
   - [x] The other two trade lists are the Moga Woods hunt pay: the monsters hunted and captured in a free hunt are counted (`lb_fq_result_items_take`) and paid in Resources when reported (`lb_goods_sale_all`): six large monsters with a price per hunt and per capture, ten small monsters per kill
   - [x] Argosy (`tools/disc/argosy.js`): Trade and Rare Trade offers of the three lands with their unlock conditions (`lb_barter_src_a/b`), the payment goods and their values (`lb_barter_goods_a/b`), the price rates rolled at each visit (80/100/120 %, `lb_barter_rate_pct` and its weights), the wanted goods at 150 %, the stay and absence days (`lb_kujira_stay_ranges`) and the Voyage Aids that shorten them; the once-only rows are progress unlocks (`lb_progress_unlock`), named from the `_tr_flag` table of `lobby_data.rso` and data10. Item pages list where the Argosy gives the item and what it is worth as payment
   - [x] Moga Woods drops: each kill in the free hunt rolls the monster's row of `em_set_reward_tbl` into the hunt's reward box (`em_set_kill_record`): large monsters 2 rolls when hunted, 4 on the capture row when captured; small monsters 1 roll, on a second row for the rare variants of Aptonoth, Kelbi and Bnahabra. On the monster's Moga Woods tab and on each item page
   - [x] Supply boxes (`tools/disc/quests.js`): the supply list of every quest (`q_item_pair_tbl_low/high`, quest record +0x372) with the items that arrive by supply drop; on the quest and on each item page. Decoration items link to their Smithy recipe. Items still without a source are event / download items (tickets, coins, tags). The Great Jaggi Head is an event quest reward (below). Furnishings link to the Decor Center genre that gives them
   - [x] Special cases from the code, under "Other ways to get it": steaks cooked from Raw Meat on a spit by stage, BBQ Expert turning a rare steak well done (`Pl/pl_act_step.cpp`); Garbage from a failed combination (`menu/menu_combo.cpp`); Normal S Lv1 never runs out; the Farm's filler item for a missed harvest per section (`lb_ship_filler_items`) and the Saturnians of the Saturnian Trap: 20 % per harvest, at grade 3 16 % Saturnian and 4 % Eldest Saturnian (`lb_ship_holds_fill`), also on the Farm page
   - [x] Event quests and online Arena quests (`tools/events.js`): downloaded from Capcom's servers and not on the disc, so they come from the MH3SP fan server project (github.com/sepalani/MH3SP, branch dev, `event/`), which rebuilt them from videos of the original events. 23 event quests and 13 Grudge Match quests under Quests → Events, with goal, monsters with level and HP, rewards, subquests, requirements and the supply box (from the disc's lists, which these quests point to). Reward chances are not known (estimates in the source), so none is shown; English only; the server's own quests and a fan variant are left out. Jump Four Jaggi is where the Great Jaggi Head comes from
   - [x] Felyne skills (`tools/disc/kitchen.js`): the 50 kitchen skills with their effect, read from the code that checks each one (`Pl_cat_skill_ck` in `main.dol` and in `quest_data.rso`: carves, heals, stamina, bombs, thrown items, ballistae, rewards, quest money and points, recoil, KO, sharpening...), since the game has no text for them; how a meal picks them (`lb_kitchen_courses_roll`: one skill from each of four course lists and one extra, with the save's kitchen seed; `lb_kitchen_meal_serve`: up to three course rolls and the extra roll, chances by rare ingredients or voucher) and the skills that are offline or online only or need an unlock (`lb_kitchen_course_ck`). Fraidy Cat and Felyne Explorer are read from the meal slots instead (`lb_param_w`): weaker monster level rolls (`em_stat_level_pick`) and a fixed start area in random-start quests (`quest_bonus_pick` → `stage_bonus_pick`). Felyne Temper also moves the deviation in the Bowgun Builder
8. Technical
   - [x] Lighter data: the monster renders and icons are files in `app/img` (loaded when shown), `data.js` is down from 3.9 to 1.7 MB
   - [x] "New version available" notice: the build writes the service worker's file list and a cache name derived from the content, and the app offers to reload when it changes
   - [x] Keep the extracted disc in a stable folder (not a temp directory); `tools/extract-all.js` reruns everything
## License

Code: MIT. Unofficial fan project, not affiliated with Capcom. Monster Hunter and the monster names,
icons, models and textures are © CAPCOM. The repository contains no game files, only values, names and icons read from them.
The event and online Arena quests (`data/events.json`) are taken from the reconstructions of the MH3SP project (https://github.com/sepalani/MH3SP, AGPL-3.0-or-later), credited on every page that shows them.
