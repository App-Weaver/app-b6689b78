import type { CatalogGame } from "./types";

function steamCover(appId: number): string {
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`;
}

export const ALL_GENRE_TAGS = [
  "Action",
  "Adventure",
  "Cozy",
  "Deckbuilder",
  "Fighting",
  "Horror",
  "Indie",
  "JRPG",
  "Metroidvania",
  "Open World",
  "Platformer",
  "Puzzle",
  "Racing",
  "Roguelike",
  "RPG",
  "Shooter",
  "Simulation",
  "Soulslike",
  "Stealth",
  "Strategy",
  "Survival",
  "Tactics",
] as const;

export const GAME_CATALOG: CatalogGame[] = [
  // Multi-platform & Steam hits with official 600x900 box art
  { slug: "elden-ring", title: "Elden Ring", year: 2022, coverUrl: steamCover(1245620), genres: ["RPG", "Open World", "Soulslike"] },
  { slug: "baldurs-gate-3", title: "Baldur's Gate 3", year: 2023, coverUrl: steamCover(1086940), genres: ["RPG", "Strategy", "Tactics"] },
  { slug: "hades", title: "Hades", year: 2020, coverUrl: steamCover(1145360), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "hades-ii", title: "Hades II", year: 2024, coverUrl: steamCover(1145350), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "hollow-knight", title: "Hollow Knight", year: 2017, coverUrl: steamCover(367520), genres: ["Metroidvania", "Platformer", "Indie"] },
  { slug: "hollow-knight-silksong", title: "Hollow Knight: Silksong", year: 2025, coverUrl: steamCover(1030300), genres: ["Metroidvania", "Platformer", "Indie"] },
  { slug: "stardew-valley", title: "Stardew Valley", year: 2016, coverUrl: steamCover(413150), genres: ["Cozy", "Simulation", "RPG", "Indie"] },
  { slug: "balatro", title: "Balatro", year: 2024, coverUrl: steamCover(2379780), genres: ["Roguelike", "Deckbuilder", "Indie"] },
  { slug: "slay-the-spire", title: "Slay the Spire", year: 2019, coverUrl: steamCover(646570), genres: ["Roguelike", "Deckbuilder", "Strategy"] },
  { slug: "celeste", title: "Celeste", year: 2018, coverUrl: steamCover(504230), genres: ["Platformer", "Indie"] },
  { slug: "disco-elysium", title: "Disco Elysium - The Final Cut", year: 2019, coverUrl: steamCover(632470), genres: ["RPG", "Adventure", "Indie"] },
  { slug: "outer-wilds", title: "Outer Wilds", year: 2019, coverUrl: steamCover(753640), genres: ["Adventure", "Puzzle", "Indie"] },
  { slug: "return-of-the-obra-dinn", title: "Return of the Obra Dinn", year: 2018, coverUrl: steamCover(653530), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "blue-prince", title: "Blue Prince", year: 2025, coverUrl: steamCover(1569580), genres: ["Puzzle", "Roguelike", "Indie"] },
  { slug: "clair-obscur-expedition-33", title: "Clair Obscur: Expedition 33", year: 2025, coverUrl: steamCover(1903340), genres: ["RPG", "JRPG", "Tactics"] },
  { slug: "split-fiction", title: "Split Fiction", year: 2025, coverUrl: steamCover(2001120), genres: ["Action", "Adventure", "Platformer"] },
  { slug: "monster-hunter-wilds", title: "Monster Hunter Wilds", year: 2025, coverUrl: steamCover(2246340), genres: ["Action", "RPG"] },
  { slug: "cyberpunk-2077", title: "Cyberpunk 2077", year: 2020, coverUrl: steamCover(1091500), genres: ["RPG", "Open World", "Action"] },
  { slug: "the-witcher-3", title: "The Witcher 3: Wild Hunt", year: 2015, coverUrl: steamCover(292030), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "red-dead-redemption-2", title: "Red Dead Redemption 2", year: 2018, coverUrl: steamCover(1174180), genres: ["Action", "Open World", "Adventure"] },
  { slug: "persona-5-royal", title: "Persona 5 Royal", year: 2019, coverUrl: steamCover(1687950), genres: ["JRPG", "RPG", "Simulation"] },
  { slug: "persona-3-reload", title: "Persona 3 Reload", year: 2024, coverUrl: steamCover(2161700), genres: ["JRPG", "RPG"] },
  { slug: "metaphor-refantazio", title: "Metaphor: ReFantazio", year: 2024, coverUrl: steamCover(2679460), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "final-fantasy-vii-remake", title: "Final Fantasy VII Remake Intergrade", year: 2020, coverUrl: steamCover(1462040), genres: ["JRPG", "Action", "RPG"] },
  { slug: "final-fantasy-vii-rebirth", title: "Final Fantasy VII Rebirth", year: 2024, coverUrl: steamCover(2909400), genres: ["JRPG", "Open World", "Action"] },
  { slug: "god-of-war", title: "God of War", year: 2018, coverUrl: steamCover(1593500), genres: ["Action", "Adventure"] },
  { slug: "god-of-war-ragnarok", title: "God of War Ragnarök", year: 2022, coverUrl: steamCover(2322010), genres: ["Action", "Adventure"] },
  { slug: "ghost-of-tsushima", title: "Ghost of Tsushima Director's Cut", year: 2020, coverUrl: steamCover(2215430), genres: ["Action", "Open World", "Stealth"] },
  { slug: "marvels-spider-man-remastered", title: "Marvel's Spider-Man Remastered", year: 2022, coverUrl: steamCover(1817070), genres: ["Action", "Open World", "Adventure"] },
  { slug: "marvels-spider-man-2", title: "Marvel's Spider-Man 2", year: 2023, coverUrl: steamCover(2651280), genres: ["Action", "Open World", "Adventure"] },
  { slug: "horizon-zero-dawn", title: "Horizon Zero Dawn Remastered", year: 2017, coverUrl: steamCover(2561580), genres: ["Action", "Open World", "RPG"] },
  { slug: "horizon-forbidden-west", title: "Horizon Forbidden West", year: 2022, coverUrl: steamCover(2420110), genres: ["Action", "Open World", "RPG"] },
  { slug: "the-last-of-us-part-i", title: "The Last of Us Part I", year: 2022, coverUrl: steamCover(1888930), genres: ["Action", "Adventure", "Survival"] },
  { slug: "the-last-of-us-part-ii", title: "The Last of Us Part II Remastered", year: 2024, coverUrl: steamCover(2531310), genres: ["Action", "Adventure", "Stealth"] },
  { slug: "returnal", title: "Returnal", year: 2021, coverUrl: steamCover(1649240), genres: ["Roguelike", "Shooter", "Action"] },
  { slug: "ratchet-and-clank-rift-apart", title: "Ratchet & Clank: Rift Apart", year: 2021, coverUrl: steamCover(1895880), genres: ["Action", "Platformer", "Adventure"] },
  { slug: "uncharted-legacy-of-thieves", title: "Uncharted: Legacy of Thieves Collection", year: 2022, coverUrl: steamCover(1659420), genres: ["Action", "Adventure"] },
  { slug: "dead-cells", title: "Dead Cells", year: 2018, coverUrl: steamCover(588650), genres: ["Roguelike", "Metroidvania", "Action"] },
  { slug: "animal-well", title: "Animal Well", year: 2024, coverUrl: steamCover(813230), genres: ["Metroidvania", "Puzzle", "Indie"] },
  { slug: "tunic", title: "TUNIC", year: 2022, coverUrl: steamCover(553420), genres: ["Adventure", "Puzzle", "Indie"] },
  { slug: "dave-the-diver", title: "Dave the Diver", year: 2023, coverUrl: steamCover(1868140), genres: ["Adventure", "Simulation", "Cozy"] },
  { slug: "dredge", title: "DREDGE", year: 2023, coverUrl: steamCover(1562430), genres: ["Adventure", "Indie", "Horror"] },
  { slug: "vampire-survivors", title: "Vampire Survivors", year: 2022, coverUrl: steamCover(1794680), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "inscryption", title: "Inscryption", year: 2021, coverUrl: steamCover(1092790), genres: ["Deckbuilder", "Horror", "Indie"] },
  { slug: "cuphead", title: "Cuphead", year: 2017, coverUrl: steamCover(268910), genres: ["Platformer", "Action", "Indie"] },
  { slug: "undertale", title: "Undertale", year: 2015, coverUrl: steamCover(391540), genres: ["RPG", "Indie"] },
  { slug: "shovel-knight", title: "Shovel Knight: Treasure Trove", year: 2014, coverUrl: steamCover(250760), genres: ["Platformer", "Action", "Indie"] },
  { slug: "ori-and-the-will-of-the-wisps", title: "Ori and the Will of the Wisps", year: 2020, coverUrl: steamCover(1057090), genres: ["Metroidvania", "Platformer", "Adventure"] },
  { slug: "subnautica", title: "Subnautica", year: 2018, coverUrl: steamCover(264710), genres: ["Survival", "Open World", "Adventure"] },
  { slug: "factorio", title: "Factorio", year: 2020, coverUrl: steamCover(427520), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "rimworld", title: "RimWorld", year: 2018, coverUrl: steamCover(294100), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "civilization-vi", title: "Sid Meier's Civilization VI", year: 2016, coverUrl: steamCover(289070), genres: ["Strategy", "Tactics"] },
  { slug: "xcom-2", title: "XCOM 2", year: 2016, coverUrl: steamCover(268500), genres: ["Strategy", "Tactics"] },
  { slug: "into-the-breach", title: "Into the Breach", year: 2018, coverUrl: steamCover(590380), genres: ["Tactics", "Roguelike", "Indie"] },
  { slug: "ftl-faster-than-light", title: "FTL: Faster Than Light", year: 2012, coverUrl: steamCover(212680), genres: ["Roguelike", "Strategy", "Indie"] },
  { slug: "portal-2", title: "Portal 2", year: 2011, coverUrl: steamCover(620), genres: ["Puzzle", "Adventure"] },
  { slug: "half-life-2", title: "Half-Life 2", year: 2004, coverUrl: steamCover(220), genres: ["Shooter", "Action", "Adventure"] },
  { slug: "mass-effect-legendary", title: "Mass Effect Legendary Edition", year: 2021, coverUrl: steamCover(1328670), genres: ["RPG", "Shooter", "Adventure"] },
  { slug: "dark-souls-iii", title: "Dark Souls III", year: 2016, coverUrl: steamCover(374320), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "sekiro", title: "Sekiro: Shadows Die Twice", year: 2019, coverUrl: steamCover(814380), genres: ["Soulslike", "Action", "Stealth"] },
  { slug: "armored-core-vi", title: "Armored Core VI: Fires of Rubicon", year: 2023, coverUrl: steamCover(1888160), genres: ["Action", "Shooter"] },
  { slug: "lies-of-p", title: "Lies of P", year: 2023, coverUrl: steamCover(1627720), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "resident-evil-4", title: "Resident Evil 4", year: 2023, coverUrl: steamCover(2050650), genres: ["Horror", "Action", "Survival"] },
  { slug: "resident-evil-2", title: "Resident Evil 2", year: 2019, coverUrl: steamCover(883710), genres: ["Horror", "Survival", "Action"] },
  { slug: "silent-hill-2", title: "Silent Hill 2", year: 2024, coverUrl: steamCover(2124490), genres: ["Horror", "Adventure"] },
  { slug: "control", title: "Control Ultimate Edition", year: 2019, coverUrl: steamCover(870780), genres: ["Action", "Adventure", "Shooter"] },
  { slug: "doom-eternal", title: "DOOM Eternal", year: 2020, coverUrl: steamCover(782330), genres: ["Shooter", "Action"] },
  { slug: "titanfall-2", title: "Titanfall 2", year: 2016, coverUrl: steamCover(1237970), genres: ["Shooter", "Action"] },
  { slug: "it-takes-two", title: "It Takes Two", year: 2021, coverUrl: steamCover(1426210), genres: ["Adventure", "Platformer", "Puzzle"] },
  { slug: "hi-fi-rush", title: "Hi-Fi RUSH", year: 2023, coverUrl: steamCover(1817230), genres: ["Action", "Platformer"] },
  { slug: "pentiment", title: "Pentiment", year: 2022, coverUrl: steamCover(1205520), genres: ["Adventure", "RPG"] },
  { slug: "forza-horizon-5", title: "Forza Horizon 5", year: 2021, coverUrl: steamCover(1551360), genres: ["Racing", "Open World"] },
  { slug: "halo-infinite", title: "Halo Infinite", year: 2021, coverUrl: steamCover(1240440), genres: ["Shooter", "Action", "Open World"] },
  { slug: "yakuza-like-a-dragon", title: "Yakuza: Like a Dragon", year: 2020, coverUrl: steamCover(1235140), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "like-a-dragon-infinite-wealth", title: "Like a Dragon: Infinite Wealth", year: 2024, coverUrl: steamCover(2072450), genres: ["JRPG", "RPG", "Open World"] },
  { slug: "octopath-traveler-ii", title: "Octopath Traveler II", year: 2023, coverUrl: steamCover(1971650), genres: ["JRPG", "RPG"] },
  { slug: "triangle-strategy", title: "Triangle Strategy", year: 2022, coverUrl: steamCover(1850510), genres: ["Tactics", "JRPG", "Strategy"] },
  { slug: "sea-of-stars", title: "Sea of Stars", year: 2023, coverUrl: steamCover(1244090), genres: ["JRPG", "RPG", "Indie"] },
  { slug: "chained-echoes", title: "Chained Echoes", year: 2022, coverUrl: steamCover(1229240), genres: ["JRPG", "RPG", "Indie"] },
  { slug: "chrono-trigger", title: "Chrono Trigger", year: 1995, coverUrl: steamCover(613830), genres: ["JRPG", "RPG"] },
  { slug: "nier-automata", title: "NieR:Automata", year: 2017, coverUrl: steamCover(524220), genres: ["Action", "RPG", "JRPG"] },
  { slug: "dragon-quest-xi", title: "Dragon Quest XI S: Echoes of an Elusive Age", year: 2017, coverUrl: steamCover(1295510), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "street-fighter-6", title: "Street Fighter 6", year: 2023, coverUrl: steamCover(1364780), genres: ["Fighting", "Action"] },
  { slug: "tekken-8", title: "TEKKEN 8", year: 2024, coverUrl: steamCover(1778820), genres: ["Fighting", "Action"] },
  { slug: "a-short-hike", title: "A Short Hike", year: 2019, coverUrl: steamCover(1055540), genres: ["Cozy", "Adventure", "Indie"] },
  { slug: "spiritfarer", title: "Spiritfarer", year: 2020, coverUrl: steamCover(972660), genres: ["Cozy", "Simulation", "Indie"] },
  { slug: "unpacking", title: "Unpacking", year: 2021, coverUrl: steamCover(1135690), genres: ["Cozy", "Puzzle", "Indie"] },
  { slug: "firewatch", title: "Firewatch", year: 2016, coverUrl: steamCover(383870), genres: ["Adventure", "Indie"] },
  { slug: "what-remains-of-edith-finch", title: "What Remains of Edith Finch", year: 2017, coverUrl: steamCover(501300), genres: ["Adventure", "Indie"] },
  { slug: "inside", title: "INSIDE", year: 2016, coverUrl: steamCover(304430), genres: ["Platformer", "Puzzle", "Indie"] },
  { slug: "cocoon", title: "COCOON", year: 2023, coverUrl: steamCover(1497440), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "the-case-of-the-golden-idol", title: "The Case of the Golden Idol", year: 2022, coverUrl: steamCover(1677770), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "signalis", title: "SIGNALIS", year: 2022, coverUrl: steamCover(1262350), genres: ["Horror", "Survival", "Indie"] },
  { slug: "neon-white", title: "Neon White", year: 2022, coverUrl: steamCover(1533420), genres: ["Action", "Platformer", "Indie"] },
  { slug: "pizza-tower", title: "Pizza Tower", year: 2023, coverUrl: steamCover(2231450), genres: ["Platformer", "Indie"] },
  { slug: "nine-sols", title: "Nine Sols", year: 2024, coverUrl: steamCover(1809540), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "prince-of-persia-the-lost-crown", title: "Prince of Persia: The Lost Crown", year: 2024, coverUrl: steamCover(2751000), genres: ["Metroidvania", "Action", "Platformer"] },
  { slug: "helldivers-2", title: "HELLDIVERS 2", year: 2024, coverUrl: steamCover(553850), genres: ["Shooter", "Action"] },
  { slug: "deep-rock-galactic", title: "Deep Rock Galactic", year: 2020, coverUrl: steamCover(548430), genres: ["Shooter", "Action", "Indie"] },
  { slug: "terraria", title: "Terraria", year: 2011, coverUrl: steamCover(105600), genres: ["Survival", "Adventure", "Indie"] },
  { slug: "valheim", title: "Valheim", year: 2021, coverUrl: steamCover(892970), genres: ["Survival", "Open World", "Adventure"] },
  { slug: "no-mans-sky", title: "No Man's Sky", year: 2016, coverUrl: steamCover(275850), genres: ["Open World", "Survival", "Adventure"] },
  { slug: "skyrim", title: "The Elder Scrolls V: Skyrim Special Edition", year: 2011, coverUrl: steamCover(489830), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "fallout-new-vegas", title: "Fallout: New Vegas", year: 2010, coverUrl: steamCover(22380), genres: ["RPG", "Open World", "Shooter"] },
  { slug: "bioshock-remastered", title: "BioShock Remastered", year: 2007, coverUrl: steamCover(409710), genres: ["Shooter", "Adventure", "Horror"] },
  { slug: "dishonored", title: "Dishonored", year: 2012, coverUrl: steamCover(205100), genres: ["Stealth", "Action", "Adventure"] },
  { slug: "hitman-world-of-assassination", title: "HITMAN World of Assassination", year: 2021, coverUrl: steamCover(1659040), genres: ["Stealth", "Strategy", "Action"] },
  { slug: "metal-gear-solid-v", title: "Metal Gear Solid V: The Phantom Pain", year: 2015, coverUrl: steamCover(287700), genres: ["Stealth", "Action", "Open World"] },
  { slug: "divinity-original-sin-2", title: "Divinity: Original Sin 2", year: 2017, coverUrl: steamCover(435150), genres: ["RPG", "Tactics", "Strategy"] },
  { slug: "caves-of-qud", title: "Caves of Qud", year: 2024, coverUrl: steamCover(333640), genres: ["Roguelike", "RPG", "Indie"] },
  { slug: "ufo-50", title: "UFO 50", year: 2024, coverUrl: steamCover(1147860), genres: ["Indie", "Platformer", "Strategy"] },
  { slug: "lorerei-and-the-laser-eyes", title: "Lorelei and the Laser Eyes", year: 2024, coverUrl: steamCover(2008920), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "kingdom-come-deliverance-ii", title: "Kingdom Come: Deliverance II", year: 2025, coverUrl: steamCover(1771300), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "indiana-jones-great-circle", title: "Indiana Jones and the Great Circle", year: 2024, coverUrl: steamCover(2677660), genres: ["Adventure", "Action", "Stealth"] },
  { slug: "dead-space", title: "Dead Space (2023)", year: 2023, coverUrl: steamCover(1693980), genres: ["Horror", "Survival", "Shooter"] },
  { slug: "star-wars-jedi-survivor", title: "Star Wars Jedi: Survivor", year: 2023, coverUrl: steamCover(1774580), genres: ["Action", "Adventure", "Metroidvania"] },
  { slug: "diablo-iv", title: "Diablo IV", year: 2023, coverUrl: steamCover(2344520), genres: ["RPG", "Action"] },
  { slug: "path-of-exile-2", title: "Path of Exile 2", year: 2024, coverUrl: steamCover(2694490), genres: ["RPG", "Action"] },
  { slug: "satisfactory", title: "Satisfactory", year: 2024, coverUrl: steamCover(526870), genres: ["Simulation", "Open World", "Strategy"] },
  { slug: "cities-skylines", title: "Cities: Skylines", year: 2015, coverUrl: steamCover(255710), genres: ["Simulation", "Strategy"] },
  { slug: "katana-zero", title: "Katana ZERO", year: 2019, coverUrl: steamCover(460950), genres: ["Action", "Platformer", "Indie"] },
  { slug: "hyper-light-drifter", title: "Hyper Light Drifter", year: 2016, coverUrl: steamCover(257850), genres: ["Action", "Adventure", "Indie"] },
  { slug: "death-stranding", title: "Death Stranding Director's Cut", year: 2019, coverUrl: steamCover(1850570), genres: ["Adventure", "Open World", "Action"] },

  // Console Exclusives & Classics (clean stylized cover fallback + accent palette)
  { slug: "zelda-tears-of-the-kingdom", title: "The Legend of Zelda: Tears of the Kingdom", year: 2023, coverUrl: null, genres: ["Adventure", "Open World", "Puzzle"], accent: "#059669" },
  { slug: "zelda-breath-of-the-wild", title: "The Legend of Zelda: Breath of the Wild", year: 2017, coverUrl: null, genres: ["Adventure", "Open World", "Action"], accent: "#0EA5E9" },
  { slug: "zelda-echoes-of-wisdom", title: "The Legend of Zelda: Echoes of Wisdom", year: 2024, coverUrl: null, genres: ["Adventure", "Puzzle"], accent: "#8B5CF6" },
  { slug: "zelda-ocarina-of-time", title: "The Legend of Zelda: Ocarina of Time", year: 1998, coverUrl: null, genres: ["Adventure", "Action", "Puzzle"], accent: "#16A34A" },
  { slug: "zelda-a-link-to-the-past", title: "The Legend of Zelda: A Link to the Past", year: 1991, coverUrl: null, genres: ["Adventure", "Action"], accent: "#D97706" },
  { slug: "super-mario-odyssey", title: "Super Mario Odyssey", year: 2017, coverUrl: null, genres: ["Platformer", "Adventure"], accent: "#DC2626" },
  { slug: "super-mario-bros-wonder", title: "Super Mario Bros. Wonder", year: 2023, coverUrl: null, genres: ["Platformer", "Action"], accent: "#EF4444" },
  { slug: "mario-kart-8-deluxe", title: "Mario Kart 8 Deluxe", year: 2017, coverUrl: null, genres: ["Racing", "Action"], accent: "#2563EB" },
  { slug: "mario-kart-world", title: "Mario Kart World", year: 2025, coverUrl: null, genres: ["Racing", "Open World"], accent: "#E11D48" },
  { slug: "metroid-dread", title: "Metroid Dread", year: 2021, coverUrl: null, genres: ["Metroidvania", "Action"], accent: "#0284C7" },
  { slug: "metroid-prime-remastered", title: "Metroid Prime Remastered", year: 2023, coverUrl: null, genres: ["Metroidvania", "Adventure", "Shooter"], accent: "#EA580C" },
  { slug: "super-metroid", title: "Super Metroid", year: 1994, coverUrl: null, genres: ["Metroidvania", "Action"], accent: "#B91C1C" },
  { slug: "animal-crossing-new-horizons", title: "Animal Crossing: New Horizons", year: 2020, coverUrl: null, genres: ["Cozy", "Simulation"], accent: "#10B981" },
  { slug: "pikmin-4", title: "Pikmin 4", year: 2023, coverUrl: null, genres: ["Strategy", "Adventure", "Cozy"], accent: "#65A30D" },
  { slug: "fire-emblem-three-houses", title: "Fire Emblem: Three Houses", year: 2019, coverUrl: null, genres: ["Tactics", "JRPG", "Strategy"], accent: "#9333EA" },
  { slug: "xenoblade-chronicles-3", title: "Xenoblade Chronicles 3", year: 2022, coverUrl: null, genres: ["JRPG", "RPG", "Open World"], accent: "#E11D48" },
  { slug: "splatoon-3", title: "Splatoon 3", year: 2022, coverUrl: null, genres: ["Shooter", "Action"], accent: "#CA8A04" },
  { slug: "super-smash-bros-ultimate", title: "Super Smash Bros. Ultimate", year: 2018, coverUrl: null, genres: ["Fighting", "Action"], accent: "#DC2626" },
  { slug: "paper-mario-ttyd", title: "Paper Mario: The Thousand-Year Door", year: 2024, coverUrl: null, genres: ["RPG", "Adventure"], accent: "#EA580C" },
  { slug: "luigis-mansion-3", title: "Luigi's Mansion 3", year: 2019, coverUrl: null, genres: ["Adventure", "Puzzle"], accent: "#16A34A" },
  { slug: "kirby-and-the-forgotten-land", title: "Kirby and the Forgotten Land", year: 2022, coverUrl: null, genres: ["Platformer", "Adventure", "Cozy"], accent: "#EC4899" },
  { slug: "donkey-kong-country-tropical-freeze", title: "Donkey Kong Country: Tropical Freeze", year: 2018, coverUrl: null, genres: ["Platformer", "Action"], accent: "#0284C7" },
  { slug: "pokemon-legends-arceus", title: "Pokémon Legends: Arceus", year: 2022, coverUrl: null, genres: ["RPG", "JRPG", "Adventure"], accent: "#4F46E5" },
  { slug: "pokemon-scarlet-violet", title: "Pokémon Scarlet & Violet", year: 2022, coverUrl: null, genres: ["RPG", "JRPG", "Open World"], accent: "#7C3AED" },
  { slug: "astro-bot", title: "Astro Bot", year: 2024, coverUrl: null, genres: ["Platformer", "Adventure"], accent: "#2563EB" },
  { slug: "bloodborne", title: "Bloodborne", year: 2015, coverUrl: null, genres: ["Soulslike", "Action", "Horror"], accent: "#991B1B" },
  { slug: "demons-souls", title: "Demon's Souls", year: 2020, coverUrl: null, genres: ["Soulslike", "RPG", "Action"], accent: "#334155" },
  { slug: "alan-wake-2", title: "Alan Wake 2", year: 2023, coverUrl: null, genres: ["Horror", "Survival", "Adventure"], accent: "#475569" },
  { slug: "unicorn-overlord", title: "Unicorn Overlord", year: 2024, coverUrl: null, genres: ["Tactics", "JRPG", "Strategy"], accent: "#1D4ED8" },
  { slug: "castlevania-symphony-of-the-night", title: "Castlevania: Symphony of the Night", year: 1997, coverUrl: null, genres: ["Metroidvania", "Action", "RPG"], accent: "#7E22CE" },
  { slug: "earthbound", title: "EarthBound", year: 1994, coverUrl: null, genres: ["JRPG", "RPG", "Adventure"], accent: "#DC2626" },
  { slug: "super-mario-64", title: "Super Mario 64", year: 1996, coverUrl: null, genres: ["Platformer", "Adventure"], accent: "#EF4444" },
  { slug: "super-mario-world", title: "Super Mario World", year: 1990, coverUrl: null, genres: ["Platformer", "Action"], accent: "#16A34A" },
  { slug: "metal-gear-solid", title: "Metal Gear Solid", year: 1998, coverUrl: null, genres: ["Stealth", "Action", "Adventure"], accent: "#0F766E" },
  { slug: "gran-turismo-7", title: "Gran Turismo 7", year: 2022, coverUrl: null, genres: ["Racing", "Simulation"], accent: "#1E40AF" },
  { slug: "minecraft", title: "Minecraft", year: 2011, coverUrl: null, genres: ["Survival", "Open World", "Simulation"], accent: "#16A34A" },
  { slug: "balatro-mobile", title: "Monument Valley", year: 2014, coverUrl: null, genres: ["Puzzle", "Cozy", "Indie"], accent: "#0D9488" },
];

export function searchLocalCatalog(query: string, limit = 18): CatalogGame[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return GAME_CATALOG.slice(0, limit);
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const scored: Array<{ game: CatalogGame; score: number }> = [];
  for (const game of GAME_CATALOG) {
    const titleLower = game.title.toLowerCase();
    const genreStr = game.genres.join(" ").toLowerCase();
    let score = 0;

    if (titleLower === trimmed) score += 100;
    else if (titleLower.startsWith(trimmed)) score += 60;
    else if (titleLower.includes(trimmed)) score += 40;

    let allTokensMatched = true;
    for (const token of tokens) {
      if (titleLower.includes(token)) {
        score += 15;
      } else if (genreStr.includes(token)) {
        score += 8;
      } else {
        allTokensMatched = false;
      }
    }

    if (allTokensMatched && score > 0) {
      score += 20;
    }

    if (score > 0) {
      scored.push({ game, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || b.game.year - a.game.year || a.game.title.localeCompare(b.game.title));
  return scored.slice(0, limit).map((item) => item.game);
}
