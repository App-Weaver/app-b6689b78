import type { CatalogGame } from "./types";

function steamCover(appId: number): string {
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`;
}

export const ALL_GENRE_TAGS = [
  "Action",
  "Adventure",
  "Co-op",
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
  "Rhythm",
  "Roguelike",
  "RPG",
  "Shooter",
  "Simulation",
  "Soulslike",
  "Sports",
  "Stealth",
  "Strategy",
  "Survival",
  "Tactics",
  "Visual Novel",
] as const;

export const GAME_CATALOG: CatalogGame[] = [
  // 2024-2026 Modern Releases & Standouts
  { slug: "clair-obscur-expedition-33", title: "Clair Obscur: Expedition 33", year: 2025, coverUrl: steamCover(1903340), genres: ["RPG", "JRPG", "Tactics"] },
  { slug: "split-fiction", title: "Split Fiction", year: 2025, coverUrl: steamCover(2001120), genres: ["Co-op", "Action", "Adventure", "Platformer"] },
  { slug: "monster-hunter-wilds", title: "Monster Hunter Wilds", year: 2025, coverUrl: steamCover(2246340), genres: ["Action", "RPG", "Co-op"] },
  { slug: "blue-prince", title: "Blue Prince", year: 2025, coverUrl: steamCover(1569580), genres: ["Puzzle", "Roguelike", "Indie"] },
  { slug: "kingdom-come-deliverance-ii", title: "Kingdom Come: Deliverance II", year: 2025, coverUrl: steamCover(1771300), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "hollow-knight-silksong", title: "Hollow Knight: Silksong", year: 2025, coverUrl: steamCover(1030300), genres: ["Metroidvania", "Platformer", "Indie"] },
  { slug: "hades-ii", title: "Hades II", year: 2025, coverUrl: steamCover(1145350), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "elden-ring-nightreign", title: "Elden Ring Nightreign", year: 2025, coverUrl: steamCover(2622380), genres: ["Soulslike", "Co-op", "Roguelike", "Action"] },
  { slug: "doom-the-dark-ages", title: "DOOM: The Dark Ages", year: 2025, coverUrl: steamCover(3017860), genres: ["Shooter", "Action"] },
  { slug: "civilization-vii", title: "Sid Meier's Civilization VII", year: 2025, coverUrl: steamCover(1295660), genres: ["Strategy", "Tactics"] },
  { slug: "avowed", title: "Avowed", year: 2025, coverUrl: steamCover(2457220), genres: ["RPG", "Adventure", "Action"] },
  { slug: "south-of-midnight", title: "South of Midnight", year: 2025, coverUrl: steamCover(1934570), genres: ["Action", "Adventure"] },
  { slug: "oblivion-remastered", title: "The Elder Scrolls IV: Oblivion Remastered", year: 2025, coverUrl: steamCover(2623190), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "citizen-sleeper-2", title: "Citizen Sleeper 2: Starward Vector", year: 2025, coverUrl: steamCover(2442460), genres: ["RPG", "Indie", "Visual Novel"] },
  { slug: "metal-gear-solid-delta", title: "METAL GEAR SOLID Δ: SNAKE EATER", year: 2025, coverUrl: steamCover(2417610), genres: ["Stealth", "Action", "Adventure"] },
  { slug: "slay-the-spire-2", title: "Slay the Spire 2", year: 2025, coverUrl: steamCover(2868840), genres: ["Roguelike", "Deckbuilder", "Strategy"] },
  { slug: "balatro", title: "Balatro", year: 2024, coverUrl: steamCover(2379780), genres: ["Roguelike", "Deckbuilder", "Indie"] },
  { slug: "metaphor-refantazio", title: "Metaphor: ReFantazio", year: 2024, coverUrl: steamCover(2679460), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "final-fantasy-vii-rebirth", title: "Final Fantasy VII Rebirth", year: 2024, coverUrl: steamCover(2909400), genres: ["JRPG", "Open World", "Action"] },
  { slug: "persona-3-reload", title: "Persona 3 Reload", year: 2024, coverUrl: steamCover(2161700), genres: ["JRPG", "RPG"] },
  { slug: "like-a-dragon-infinite-wealth", title: "Like a Dragon: Infinite Wealth", year: 2024, coverUrl: steamCover(2072450), genres: ["JRPG", "RPG", "Open World"] },
  { slug: "indiana-jones-great-circle", title: "Indiana Jones and the Great Circle", year: 2024, coverUrl: steamCover(2677660), genres: ["Adventure", "Action", "Stealth"] },
  { slug: "silent-hill-2", title: "Silent Hill 2", year: 2024, coverUrl: steamCover(2124490), genres: ["Horror", "Adventure"] },
  { slug: "helldivers-2", title: "HELLDIVERS 2", year: 2024, coverUrl: steamCover(553850), genres: ["Shooter", "Co-op", "Action"] },
  { slug: "animal-well", title: "Animal Well", year: 2024, coverUrl: steamCover(813230), genres: ["Metroidvania", "Puzzle", "Indie"] },
  { slug: "nine-sols", title: "Nine Sols", year: 2024, coverUrl: steamCover(1809540), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "prince-of-persia-the-lost-crown", title: "Prince of Persia: The Lost Crown", year: 2024, coverUrl: steamCover(2751000), genres: ["Metroidvania", "Action", "Platformer"] },
  { slug: "ufo-50", title: "UFO 50", year: 2024, coverUrl: steamCover(1147860), genres: ["Indie", "Platformer", "Strategy"] },
  { slug: "lorelei-and-the-laser-eyes", title: "Lorelei and the Laser Eyes", year: 2024, coverUrl: steamCover(2008920), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "tactical-breach-wizards", title: "Tactical Breach Wizards", year: 2024, coverUrl: steamCover(1043810), genres: ["Tactics", "Strategy", "Indie"] },
  { slug: "thank-goodness-youre-here", title: "Thank Goodness You're Here!", year: 2024, coverUrl: steamCover(2366980), genres: ["Adventure", "Indie", "Cozy"] },
  { slug: "pacific-drive", title: "Pacific Drive", year: 2024, coverUrl: steamCover(1458140), genres: ["Survival", "Adventure", "Indie"] },
  { slug: "black-myth-wukong", title: "Black Myth: Wukong", year: 2024, coverUrl: steamCover(2358720), genres: ["Action", "RPG", "Soulslike"] },
  { slug: "warhammer-40k-space-marine-2", title: "Warhammer 40,000: Space Marine 2", year: 2024, coverUrl: steamCover(2183900), genres: ["Action", "Shooter", "Co-op"] },
  { slug: "dragon-quest-iii-hd-2d", title: "DRAGON QUEST III HD-2D Remake", year: 2024, coverUrl: steamCover(2701660), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "satisfactory", title: "Satisfactory", year: 2024, coverUrl: steamCover(526870), genres: ["Simulation", "Open World", "Co-op"] },
  { slug: "path-of-exile-2", title: "Path of Exile 2", year: 2024, coverUrl: steamCover(2694490), genres: ["RPG", "Action", "Co-op"] },
  { slug: "caves-of-qud", title: "Caves of Qud", year: 2024, coverUrl: steamCover(333640), genres: ["Roguelike", "RPG", "Indie"] },
  { slug: "mouthwashing", title: "Mouthwashing", year: 2024, coverUrl: steamCover(2475490), genres: ["Horror", "Adventure", "Indie"] },
  { slug: "tiny-glade", title: "Tiny Glade", year: 2024, coverUrl: steamCover(2198150), genres: ["Cozy", "Simulation", "Indie"] },
  { slug: "fields-of-mistria", title: "Fields of Mistria", year: 2024, coverUrl: steamCover(2142790), genres: ["Cozy", "RPG", "Simulation", "Indie"] },
  { slug: "neva", title: "Neva", year: 2024, coverUrl: steamCover(2420660), genres: ["Platformer", "Adventure", "Indie"] },
  { slug: "1000xresist", title: "1000xRESIST", year: 2024, coverUrl: steamCover(1675830), genres: ["Adventure", "Indie", "Visual Novel"] },
  { slug: "manor-lords", title: "Manor Lords", year: 2024, coverUrl: steamCover(1363080), genres: ["Strategy", "Simulation"] },
  { slug: "frostpunk-2", title: "Frostpunk 2", year: 2024, coverUrl: steamCover(1601580), genres: ["Strategy", "Survival", "Simulation"] },
  { slug: "tekken-8", title: "TEKKEN 8", year: 2024, coverUrl: steamCover(1778820), genres: ["Fighting", "Action"] },
  { slug: "palworld", title: "Palworld", year: 2024, coverUrl: steamCover(1623730), genres: ["Survival", "Open World", "Co-op"] },
  { slug: "enshrouded", title: "Enshrouded", year: 2024, coverUrl: steamCover(1203620), genres: ["Survival", "RPG", "Co-op"] },
  { slug: "lethal-company", title: "Lethal Company", year: 2023, coverUrl: steamCover(1966720), genres: ["Horror", "Co-op", "Indie"] },

  // Modern RPGs, Open World & Action-Adventure
  { slug: "elden-ring", title: "Elden Ring", year: 2022, coverUrl: steamCover(1245620), genres: ["RPG", "Open World", "Soulslike"] },
  { slug: "baldurs-gate-3", title: "Baldur's Gate 3", year: 2023, coverUrl: steamCover(1086940), genres: ["RPG", "Strategy", "Tactics", "Co-op"] },
  { slug: "cyberpunk-2077", title: "Cyberpunk 2077", year: 2020, coverUrl: steamCover(1091500), genres: ["RPG", "Open World", "Action"] },
  { slug: "the-witcher-3", title: "The Witcher 3: Wild Hunt", year: 2015, coverUrl: steamCover(292030), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "red-dead-redemption-2", title: "Red Dead Redemption 2", year: 2018, coverUrl: steamCover(1174180), genres: ["Action", "Open World", "Adventure"] },
  { slug: "grand-theft-auto-v", title: "Grand Theft Auto V", year: 2015, coverUrl: steamCover(271590), genres: ["Action", "Open World", "Adventure"] },
  { slug: "skyrim", title: "The Elder Scrolls V: Skyrim Special Edition", year: 2011, coverUrl: steamCover(489830), genres: ["RPG", "Open World", "Adventure"] },
  { slug: "fallout-new-vegas", title: "Fallout: New Vegas", year: 2010, coverUrl: steamCover(22380), genres: ["RPG", "Open World", "Shooter"] },
  { slug: "fallout-4", title: "Fallout 4", year: 2015, coverUrl: steamCover(377160), genres: ["RPG", "Open World", "Shooter"] },
  { slug: "starfield", title: "Starfield", year: 2023, coverUrl: steamCover(1716740), genres: ["RPG", "Open World", "Shooter"] },
  { slug: "mass-effect-legendary", title: "Mass Effect Legendary Edition", year: 2021, coverUrl: steamCover(1328670), genres: ["RPG", "Shooter", "Adventure"] },
  { slug: "dragon-age-origins", title: "Dragon Age: Origins - Ultimate Edition", year: 2009, coverUrl: steamCover(47810), genres: ["RPG", "Tactics", "Adventure"] },
  { slug: "divinity-original-sin-2", title: "Divinity: Original Sin 2", year: 2017, coverUrl: steamCover(435150), genres: ["RPG", "Tactics", "Co-op"] },
  { slug: "disco-elysium", title: "Disco Elysium - The Final Cut", year: 2019, coverUrl: steamCover(632470), genres: ["RPG", "Adventure", "Indie"] },
  { slug: "pillars-of-eternity-ii", title: "Pillars of Eternity II: Deadfire", year: 2018, coverUrl: steamCover(560130), genres: ["RPG", "Strategy"] },
  { slug: "pathfinder-wrath-of-the-righteous", title: "Pathfinder: Wrath of the Righteous", year: 2021, coverUrl: steamCover(1184370), genres: ["RPG", "Tactics"] },
  { slug: "warhammer-40k-rogue-trader", title: "Warhammer 40,000: Rogue Trader", year: 2023, coverUrl: steamCover(2186680), genres: ["RPG", "Tactics"] },
  { slug: "dragons-dogma-2", title: "Dragon's Dogma 2", year: 2024, coverUrl: steamCover(2054970), genres: ["RPG", "Action", "Open World"] },
  { slug: "monster-hunter-world", title: "Monster Hunter: World", year: 2018, coverUrl: steamCover(582010), genres: ["Action", "RPG", "Co-op"] },
  { slug: "monster-hunter-rise", title: "Monster Hunter Rise", year: 2021, coverUrl: steamCover(1446780), genres: ["Action", "RPG", "Co-op"] },
  { slug: "diablo-iv", title: "Diablo IV", year: 2023, coverUrl: steamCover(2344520), genres: ["RPG", "Action", "Co-op"] },
  { slug: "grim-dawn", title: "Grim Dawn", year: 2016, coverUrl: steamCover(219990), genres: ["RPG", "Action"] },
  { slug: "god-of-war", title: "God of War", year: 2018, coverUrl: steamCover(1593500), genres: ["Action", "Adventure"] },
  { slug: "god-of-war-ragnarok", title: "God of War Ragnarök", year: 2022, coverUrl: steamCover(2322010), genres: ["Action", "Adventure"] },
  { slug: "ghost-of-tsushima", title: "Ghost of Tsushima Director's Cut", year: 2020, coverUrl: steamCover(2215430), genres: ["Action", "Open World", "Stealth"] },
  { slug: "marvels-spider-man-remastered", title: "Marvel's Spider-Man Remastered", year: 2022, coverUrl: steamCover(1817070), genres: ["Action", "Open World", "Adventure"] },
  { slug: "marvels-spider-man-miles-morales", title: "Marvel's Spider-Man: Miles Morales", year: 2020, coverUrl: steamCover(1817190), genres: ["Action", "Open World", "Adventure"] },
  { slug: "marvels-spider-man-2", title: "Marvel's Spider-Man 2", year: 2023, coverUrl: steamCover(2651280), genres: ["Action", "Open World", "Adventure"] },
  { slug: "horizon-zero-dawn", title: "Horizon Zero Dawn Remastered", year: 2017, coverUrl: steamCover(2561580), genres: ["Action", "Open World", "RPG"] },
  { slug: "horizon-forbidden-west", title: "Horizon Forbidden West", year: 2022, coverUrl: steamCover(2420110), genres: ["Action", "Open World", "RPG"] },
  { slug: "the-last-of-us-part-i", title: "The Last of Us Part I", year: 2022, coverUrl: steamCover(1888930), genres: ["Action", "Adventure", "Survival"] },
  { slug: "the-last-of-us-part-ii", title: "The Last of Us Part II Remastered", year: 2024, coverUrl: steamCover(2531310), genres: ["Action", "Adventure", "Stealth"] },
  { slug: "uncharted-legacy-of-thieves", title: "Uncharted: Legacy of Thieves Collection", year: 2022, coverUrl: steamCover(1659420), genres: ["Action", "Adventure"] },
  { slug: "ratchet-and-clank-rift-apart", title: "Ratchet & Clank: Rift Apart", year: 2021, coverUrl: steamCover(1895880), genres: ["Action", "Platformer", "Adventure"] },
  { slug: "death-stranding", title: "Death Stranding Director's Cut", year: 2019, coverUrl: steamCover(1850570), genres: ["Adventure", "Open World", "Action"] },
  { slug: "days-gone", title: "Days Gone", year: 2019, coverUrl: steamCover(1259420), genres: ["Action", "Open World", "Survival"] },
  { slug: "star-wars-jedi-fallen-order", title: "Star Wars Jedi: Fallen Order", year: 2019, coverUrl: steamCover(1172380), genres: ["Action", "Adventure", "Soulslike"] },
  { slug: "star-wars-jedi-survivor", title: "Star Wars Jedi: Survivor", year: 2023, coverUrl: steamCover(1774580), genres: ["Action", "Adventure", "Metroidvania"] },
  { slug: "batman-arkham-asylum", title: "Batman: Arkham Asylum", year: 2009, coverUrl: steamCover(35140), genres: ["Action", "Adventure", "Stealth"] },
  { slug: "batman-arkham-city", title: "Batman: Arkham City", year: 2011, coverUrl: steamCover(200260), genres: ["Action", "Open World", "Stealth"] },
  { slug: "batman-arkham-knight", title: "Batman: Arkham Knight", year: 2015, coverUrl: steamCover(208650), genres: ["Action", "Open World", "Adventure"] },
  { slug: "control", title: "Control Ultimate Edition", year: 2019, coverUrl: steamCover(870780), genres: ["Action", "Adventure", "Shooter"] },
  { slug: "a-plague-tale-innocence", title: "A Plague Tale: Innocence", year: 2019, coverUrl: steamCover(752590), genres: ["Adventure", "Stealth"] },
  { slug: "a-plague-tale-requiem", title: "A Plague Tale: Requiem", year: 2022, coverUrl: steamCover(1182900), genres: ["Adventure", "Stealth"] },
  { slug: "assassins-creed-odyssey", title: "Assassin's Creed Odyssey", year: 2018, coverUrl: steamCover(812140), genres: ["Action", "Open World", "RPG"] },
  { slug: "assassins-creed-black-flag", title: "Assassin's Creed IV: Black Flag", year: 2013, coverUrl: steamCover(242050), genres: ["Action", "Open World", "Stealth"] },
  { slug: "tomb-raider-2013", title: "Tomb Raider", year: 2013, coverUrl: steamCover(203160), genres: ["Action", "Adventure"] },
  { slug: "rise-of-the-tomb-raider", title: "Rise of the Tomb Raider", year: 2015, coverUrl: steamCover(391220), genres: ["Action", "Adventure"] },
  { slug: "sleeping-dogs", title: "Sleeping Dogs: Definitive Edition", year: 2014, coverUrl: steamCover(307690), genres: ["Action", "Open World"] },
  { slug: "yakuza-0", title: "Yakuza 0", year: 2015, coverUrl: steamCover(638970), genres: ["Action", "Adventure", "RPG"] },
  { slug: "devil-may-cry-5", title: "Devil May Cry 5", year: 2019, coverUrl: steamCover(601150), genres: ["Action"] },
  { slug: "bayonetta", title: "Bayonetta", year: 2009, coverUrl: steamCover(460790), genres: ["Action"] },
  { slug: "okami-hd", title: "ŌKAMI HD", year: 2006, coverUrl: steamCover(587620), genres: ["Adventure", "Action"] },
  { slug: "psychonauts-2", title: "Psychonauts 2", year: 2021, coverUrl: steamCover(607080), genres: ["Platformer", "Adventure"] },
  { slug: "hi-fi-rush", title: "Hi-Fi RUSH", year: 2023, coverUrl: steamCover(1817230), genres: ["Action", "Rhythm", "Platformer"] },
  { slug: "guardians-of-the-galaxy", title: "Marvel's Guardians of the Galaxy", year: 2021, coverUrl: steamCover(1088850), genres: ["Action", "Adventure"] },
  { slug: "middle-earth-shadow-of-mordor", title: "Middle-earth: Shadow of Mordor", year: 2014, coverUrl: steamCover(241930), genres: ["Action", "Open World"] },
  { slug: "mad-max", title: "Mad Max", year: 2015, coverUrl: steamCover(234140), genres: ["Action", "Open World"] },
  { slug: "kunitsu-gami", title: "Kunitsu-Gami: Path of the Goddess", year: 2024, coverUrl: steamCover(2510710), genres: ["Action", "Strategy"] },

  // Soulslike & Challenging Action
  { slug: "dark-souls-remastered", title: "DARK SOULS: REMASTERED", year: 2018, coverUrl: steamCover(570940), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "dark-souls-ii", title: "DARK SOULS II: Scholar of the First Sin", year: 2015, coverUrl: steamCover(335300), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "dark-souls-iii", title: "Dark Souls III", year: 2016, coverUrl: steamCover(374320), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "sekiro", title: "Sekiro: Shadows Die Twice", year: 2019, coverUrl: steamCover(814380), genres: ["Soulslike", "Action", "Stealth"] },
  { slug: "armored-core-vi", title: "Armored Core VI: Fires of Rubicon", year: 2023, coverUrl: steamCover(1888160), genres: ["Action", "Shooter"] },
  { slug: "lies-of-p", title: "Lies of P", year: 2023, coverUrl: steamCover(1627720), genres: ["Soulslike", "RPG", "Action"] },
  { slug: "nioh-2", title: "Nioh 2 - The Complete Edition", year: 2020, coverUrl: steamCover(1325200), genres: ["Soulslike", "Action", "RPG"] },
  { slug: "remnant-ii", title: "REMNANT II", year: 2023, coverUrl: steamCover(1282100), genres: ["Soulslike", "Shooter", "Co-op"] },
  { slug: "another-crabs-treasure", title: "Another Crab's Treasure", year: 2024, coverUrl: steamCover(1887840), genres: ["Soulslike", "Adventure", "Indie"] },
  { slug: "sifu", title: "Sifu", year: 2022, coverUrl: steamCover(2138710), genres: ["Action", "Fighting", "Indie"] },
  { slug: "furi", title: "Furi", year: 2016, coverUrl: steamCover(423230), genres: ["Action", "Indie"] },

  // JRPGs
  { slug: "persona-5-royal", title: "Persona 5 Royal", year: 2019, coverUrl: steamCover(1687950), genres: ["JRPG", "RPG", "Simulation"] },
  { slug: "persona-4-golden", title: "Persona 4 Golden", year: 2012, coverUrl: steamCover(1113000), genres: ["JRPG", "RPG"] },
  { slug: "shin-megami-tensei-v-vengeance", title: "Shin Megami Tensei V: Vengeance", year: 2024, coverUrl: steamCover(1875830), genres: ["JRPG", "RPG"] },
  { slug: "final-fantasy-vii-remake", title: "Final Fantasy VII Remake Intergrade", year: 2020, coverUrl: steamCover(1462040), genres: ["JRPG", "Action", "RPG"] },
  { slug: "final-fantasy-x-hd", title: "FINAL FANTASY X/X-2 HD Remaster", year: 2001, coverUrl: steamCover(359870), genres: ["JRPG", "RPG"] },
  { slug: "final-fantasy-vi-pixel", title: "FINAL FANTASY VI Pixel Remaster", year: 1994, coverUrl: steamCover(1173820), genres: ["JRPG", "RPG"] },
  { slug: "final-fantasy-ix", title: "FINAL FANTASY IX", year: 2000, coverUrl: steamCover(377840), genres: ["JRPG", "RPG"] },
  { slug: "final-fantasy-xvi", title: "FINAL FANTASY XVI", year: 2023, coverUrl: steamCover(2515020), genres: ["JRPG", "Action", "RPG"] },
  { slug: "final-fantasy-xiv", title: "FINAL FANTASY XIV Online", year: 2013, coverUrl: steamCover(39210), genres: ["JRPG", "RPG", "Co-op"] },
  { slug: "yakuza-like-a-dragon", title: "Yakuza: Like a Dragon", year: 2020, coverUrl: steamCover(1235140), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "dragon-quest-xi", title: "Dragon Quest XI S: Echoes of an Elusive Age", year: 2017, coverUrl: steamCover(1295510), genres: ["JRPG", "RPG", "Adventure"] },
  { slug: "octopath-traveler", title: "OCTOPATH TRAVELER", year: 2018, coverUrl: steamCover(921570), genres: ["JRPG", "RPG"] },
  { slug: "octopath-traveler-ii", title: "Octopath Traveler II", year: 2023, coverUrl: steamCover(1971650), genres: ["JRPG", "RPG"] },
  { slug: "triangle-strategy", title: "Triangle Strategy", year: 2022, coverUrl: steamCover(1850510), genres: ["Tactics", "JRPG", "Strategy"] },
  { slug: "tactics-ogre-reborn", title: "Tactics Ogre: Reborn", year: 2022, coverUrl: steamCover(1451090), genres: ["Tactics", "JRPG", "Strategy"] },
  { slug: "live-a-live", title: "LIVE A LIVE", year: 2022, coverUrl: steamCover(2014380), genres: ["JRPG", "RPG"] },
  { slug: "chrono-trigger", title: "Chrono Trigger", year: 1995, coverUrl: steamCover(613830), genres: ["JRPG", "RPG"] },
  { slug: "nier-automata", title: "NieR:Automata", year: 2017, coverUrl: steamCover(524220), genres: ["Action", "RPG", "JRPG"] },
  { slug: "nier-replicant", title: "NieR Replicant ver.1.22474487139...", year: 2021, coverUrl: steamCover(1113560), genres: ["Action", "RPG", "JRPG"] },
  { slug: "sea-of-stars", title: "Sea of Stars", year: 2023, coverUrl: steamCover(1244090), genres: ["JRPG", "RPG", "Indie"] },
  { slug: "chained-echoes", title: "Chained Echoes", year: 2022, coverUrl: steamCover(1229240), genres: ["JRPG", "RPG", "Indie"] },
  { slug: "tales-of-arise", title: "Tales of Arise", year: 2021, coverUrl: steamCover(740130), genres: ["JRPG", "Action", "RPG"] },
  { slug: "trails-in-the-sky", title: "The Legend of Heroes: Trails in the Sky", year: 2004, coverUrl: steamCover(251150), genres: ["JRPG", "RPG"] },
  { slug: "ys-viii", title: "Ys VIII: Lacrimosa of DANA", year: 2016, coverUrl: steamCover(579180), genres: ["JRPG", "Action", "Adventure"] },
  { slug: "ni-no-kuni", title: "Ni no Kuni Wrath of the White Witch Remastered", year: 2011, coverUrl: steamCover(798460), genres: ["JRPG", "Adventure"] },
  { slug: "omori", title: "OMORI", year: 2020, coverUrl: steamCover(1150690), genres: ["RPG", "Indie", "Horror"] },
  { slug: "undertale", title: "Undertale", year: 2015, coverUrl: steamCover(391540), genres: ["RPG", "Indie"] },
  { slug: "deltarune", title: "DELTARUNE", year: 2025, coverUrl: steamCover(1671210), genres: ["RPG", "Indie"] },
  { slug: "crosscode", title: "CrossCode", year: 2018, coverUrl: steamCover(368340), genres: ["RPG", "Action", "Puzzle", "Indie"] },

  // Roguelikes & Deckbuilders
  { slug: "hades", title: "Hades", year: 2020, coverUrl: steamCover(1145360), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "slay-the-spire", title: "Slay the Spire", year: 2019, coverUrl: steamCover(646570), genres: ["Roguelike", "Deckbuilder", "Strategy"] },
  { slug: "dead-cells", title: "Dead Cells", year: 2018, coverUrl: steamCover(588650), genres: ["Roguelike", "Metroidvania", "Action"] },
  { slug: "returnal", title: "Returnal", year: 2021, coverUrl: steamCover(1649240), genres: ["Roguelike", "Shooter", "Action"] },
  { slug: "risk-of-rain-2", title: "Risk of Rain 2", year: 2020, coverUrl: steamCover(632360), genres: ["Roguelike", "Shooter", "Co-op"] },
  { slug: "the-binding-of-isaac-rebirth", title: "The Binding of Isaac: Rebirth", year: 2014, coverUrl: steamCover(250900), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "enter-the-gungeon", title: "Enter the Gungeon", year: 2016, coverUrl: steamCover(311690), genres: ["Roguelike", "Shooter", "Indie"] },
  { slug: "vampire-survivors", title: "Vampire Survivors", year: 2022, coverUrl: steamCover(1794680), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "brotato", title: "Brotato", year: 2023, coverUrl: steamCover(1942280), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "inscryption", title: "Inscryption", year: 2021, coverUrl: steamCover(1092790), genres: ["Deckbuilder", "Horror", "Indie"] },
  { slug: "monster-train", title: "Monster Train", year: 2020, coverUrl: steamCover(1102190), genres: ["Roguelike", "Deckbuilder", "Strategy"] },
  { slug: "wildfrost", title: "Wildfrost", year: 2023, coverUrl: steamCover(1811990), genres: ["Roguelike", "Deckbuilder", "Indie"] },
  { slug: "cobalt-core", title: "Cobalt Core", year: 2023, coverUrl: steamCover(2179850), genres: ["Roguelike", "Deckbuilder", "Indie"] },
  { slug: "shogun-showdown", title: "Shogun Showdown", year: 2024, coverUrl: steamCover(2084000), genres: ["Roguelike", "Tactics", "Deckbuilder", "Indie"] },
  { slug: "into-the-breach", title: "Into the Breach", year: 2018, coverUrl: steamCover(590380), genres: ["Tactics", "Roguelike", "Indie"] },
  { slug: "ftl-faster-than-light", title: "FTL: Faster Than Light", year: 2012, coverUrl: steamCover(212680), genres: ["Roguelike", "Strategy", "Indie"] },
  { slug: "darkest-dungeon", title: "Darkest Dungeon", year: 2016, coverUrl: steamCover(262060), genres: ["Roguelike", "RPG", "Tactics"] },
  { slug: "spelunky-2", title: "Spelunky 2", year: 2020, coverUrl: steamCover(418530), genres: ["Roguelike", "Platformer", "Indie"] },
  { slug: "noita", title: "Noita", year: 2020, coverUrl: steamCover(881100), genres: ["Roguelike", "Action", "Indie"] },
  { slug: "cult-of-the-lamb", title: "Cult of the Lamb", year: 2022, coverUrl: steamCover(1313140), genres: ["Roguelike", "Simulation", "Indie"] },
  { slug: "rogue-legacy-2", title: "Rogue Legacy 2", year: 2022, coverUrl: steamCover(1253920), genres: ["Roguelike", "Platformer", "Indie"] },
  { slug: "loop-hero", title: "Loop Hero", year: 2021, coverUrl: steamCover(1282730), genres: ["Roguelike", "Strategy", "Indie"] },
  { slug: "slice-and-dice", title: "Slice & Dice", year: 2024, coverUrl: steamCover(1775490), genres: ["Roguelike", "Tactics", "Indie"] },
  { slug: "against-the-storm", title: "Against the Storm", year: 2023, coverUrl: steamCover(1336490), genres: ["Strategy", "Roguelike", "Simulation"] },

  // Metroidvania & Platformers
  { slug: "hollow-knight", title: "Hollow Knight", year: 2017, coverUrl: steamCover(367520), genres: ["Metroidvania", "Platformer", "Indie"] },
  { slug: "ori-and-the-blind-forest", title: "Ori and the Blind Forest: Definitive Edition", year: 2015, coverUrl: steamCover(387290), genres: ["Metroidvania", "Platformer"] },
  { slug: "ori-and-the-will-of-the-wisps", title: "Ori and the Will of the Wisps", year: 2020, coverUrl: steamCover(1057090), genres: ["Metroidvania", "Platformer", "Adventure"] },
  { slug: "blasphemous", title: "Blasphemous", year: 2019, coverUrl: steamCover(774361), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "blasphemous-2", title: "Blasphemous 2", year: 2023, coverUrl: steamCover(2114740), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "bloodstained-ritual-of-the-night", title: "Bloodstained: Ritual of the Night", year: 2019, coverUrl: steamCover(692850), genres: ["Metroidvania", "RPG", "Action"] },
  { slug: "guacamelee-2", title: "Guacamelee! 2", year: 2018, coverUrl: steamCover(534550), genres: ["Metroidvania", "Platformer", "Co-op"] },
  { slug: "axiom-verge", title: "Axiom Verge", year: 2015, coverUrl: steamCover(332200), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "steamworld-dig-2", title: "SteamWorld Dig 2", year: 2017, coverUrl: steamCover(571310), genres: ["Metroidvania", "Platformer", "Indie"] },
  { slug: "yokus-island-express", title: "Yoku's Island Express", year: 2018, coverUrl: steamCover(334940), genres: ["Metroidvania", "Platformer", "Cozy"] },
  { slug: "ender-lilies", title: "ENDER LILIES: Quietus of the Knights", year: 2021, coverUrl: steamCover(1369630), genres: ["Metroidvania", "Action", "Indie"] },
  { slug: "celeste", title: "Celeste", year: 2018, coverUrl: steamCover(504230), genres: ["Platformer", "Indie"] },
  { slug: "cuphead", title: "Cuphead", year: 2017, coverUrl: steamCover(268910), genres: ["Platformer", "Action", "Co-op", "Indie"] },
  { slug: "shovel-knight", title: "Shovel Knight: Treasure Trove", year: 2014, coverUrl: steamCover(250760), genres: ["Platformer", "Action", "Indie"] },
  { slug: "pizza-tower", title: "Pizza Tower", year: 2023, coverUrl: steamCover(2231450), genres: ["Platformer", "Indie"] },
  { slug: "a-hat-in-time", title: "A Hat in Time", year: 2017, coverUrl: steamCover(253230), genres: ["Platformer", "Adventure", "Indie"] },
  { slug: "rayman-legends", title: "Rayman Legends", year: 2013, coverUrl: steamCover(242550), genres: ["Platformer", "Co-op"] },
  { slug: "crash-bandicoot-n-sane", title: "Crash Bandicoot N. Sane Trilogy", year: 2017, coverUrl: steamCover(731490), genres: ["Platformer", "Action"] },
  { slug: "spyro-reignited", title: "Spyro Reignited Trilogy", year: 2018, coverUrl: steamCover(996580), genres: ["Platformer", "Adventure"] },
  { slug: "sonic-mania", title: "Sonic Mania", year: 2017, coverUrl: steamCover(584400), genres: ["Platformer", "Action"] },
  { slug: "neon-white", title: "Neon White", year: 2022, coverUrl: steamCover(1533420), genres: ["Action", "Platformer", "Indie"] },
  { slug: "katana-zero", title: "Katana ZERO", year: 2019, coverUrl: steamCover(460950), genres: ["Action", "Platformer", "Indie"] },
  { slug: "the-messenger", title: "The Messenger", year: 2018, coverUrl: steamCover(764790), genres: ["Platformer", "Metroidvania", "Indie"] },
  { slug: "super-meat-boy", title: "Super Meat Boy", year: 2010, coverUrl: steamCover(40800), genres: ["Platformer", "Indie"] },
  { slug: "inside", title: "INSIDE", year: 2016, coverUrl: steamCover(304430), genres: ["Platformer", "Puzzle", "Indie"] },
  { slug: "limbo", title: "LIMBO", year: 2010, coverUrl: steamCover(48000), genres: ["Platformer", "Puzzle", "Indie"] },
  { slug: "gris", title: "GRIS", year: 2018, coverUrl: steamCover(683320), genres: ["Platformer", "Adventure", "Indie"] },
  { slug: "little-nightmares", title: "Little Nightmares", year: 2017, coverUrl: steamCover(424840), genres: ["Horror", "Platformer", "Puzzle"] },
  { slug: "little-nightmares-ii", title: "Little Nightmares II", year: 2021, coverUrl: steamCover(860510), genres: ["Horror", "Platformer", "Puzzle"] },

  // Cozy, Simulation & Farming
  { slug: "stardew-valley", title: "Stardew Valley", year: 2016, coverUrl: steamCover(413150), genres: ["Cozy", "Simulation", "RPG", "Co-op"] },
  { slug: "dave-the-diver", title: "Dave the Diver", year: 2023, coverUrl: steamCover(1868140), genres: ["Adventure", "Simulation", "Cozy"] },
  { slug: "dredge", title: "DREDGE", year: 2023, coverUrl: steamCover(1562430), genres: ["Adventure", "Indie", "Horror"] },
  { slug: "a-short-hike", title: "A Short Hike", year: 2019, coverUrl: steamCover(1055540), genres: ["Cozy", "Adventure", "Indie"] },
  { slug: "spiritfarer", title: "Spiritfarer", year: 2020, coverUrl: steamCover(972660), genres: ["Cozy", "Simulation", "Indie"] },
  { slug: "unpacking", title: "Unpacking", year: 2021, coverUrl: steamCover(1135690), genres: ["Cozy", "Puzzle", "Indie"] },
  { slug: "slime-rancher", title: "Slime Rancher", year: 2017, coverUrl: steamCover(433340), genres: ["Cozy", "Simulation", "Adventure"] },
  { slug: "coral-island", title: "Coral Island", year: 2023, coverUrl: steamCover(1158160), genres: ["Cozy", "Simulation", "RPG"] },
  { slug: "powerwash-simulator", title: "PowerWash Simulator", year: 2022, coverUrl: steamCover(1290000), genres: ["Cozy", "Simulation", "Co-op"] },
  { slug: "dorfromantik", title: "Dorfromantik", year: 2022, coverUrl: steamCover(1455840), genres: ["Cozy", "Puzzle", "Strategy", "Indie"] },
  { slug: "mini-motorways", title: "Mini Motorways", year: 2021, coverUrl: steamCover(1127500), genres: ["Puzzle", "Strategy", "Cozy"] },
  { slug: "untitled-goose-game", title: "Untitled Goose Game", year: 2019, coverUrl: steamCover(837470), genres: ["Cozy", "Puzzle", "Stealth", "Indie"] },
  { slug: "lil-gator-game", title: "Lil Gator Game", year: 2022, coverUrl: steamCover(1586800), genres: ["Cozy", "Adventure", "Platformer"] },
  { slug: "coffee-talk", title: "Coffee Talk", year: 2020, coverUrl: steamCover(914800), genres: ["Cozy", "Visual Novel", "Indie"] },
  { slug: "va-11-hall-a", title: "VA-11 Hall-A: Cyberpunk Bartender Action", year: 2016, coverUrl: steamCover(447530), genres: ["Visual Novel", "Indie", "Cozy"] },
  { slug: "potion-craft", title: "Potion Craft: Alchemist Simulator", year: 2022, coverUrl: steamCover(1210320), genres: ["Cozy", "Simulation", "Indie"] },
  { slug: "strange-horticulture", title: "Strange Horticulture", year: 2022, coverUrl: steamCover(1574580), genres: ["Puzzle", "Cozy", "Indie"] },
  { slug: "webbed", title: "Webbed", year: 2021, coverUrl: steamCover(1390350), genres: ["Platformer", "Cozy", "Indie"] },
  { slug: "cities-skylines", title: "Cities: Skylines", year: 2015, coverUrl: steamCover(255710), genres: ["Simulation", "Strategy"] },
  { slug: "planet-zoo", title: "Planet Zoo", year: 2019, coverUrl: steamCover(703080), genres: ["Simulation", "Strategy"] },
  { slug: "two-point-hospital", title: "Two Point Hospital", year: 2018, coverUrl: steamCover(535930), genres: ["Simulation", "Strategy"] },
  { slug: "euro-truck-simulator-2", title: "Euro Truck Simulator 2", year: 2012, coverUrl: steamCover(227300), genres: ["Simulation", "Cozy"] },
  { slug: "farming-simulator-22", title: "Farming Simulator 22", year: 2021, coverUrl: steamCover(1248130), genres: ["Simulation", "Co-op"] },
  { slug: "the-sims-4", title: "The Sims 4", year: 2014, coverUrl: steamCover(1222670), genres: ["Simulation", "Cozy"] },

  // Puzzle, Narrative & Mystery
  { slug: "outer-wilds", title: "Outer Wilds", year: 2019, coverUrl: steamCover(753640), genres: ["Adventure", "Puzzle", "Indie"] },
  { slug: "return-of-the-obra-dinn", title: "Return of the Obra Dinn", year: 2018, coverUrl: steamCover(653530), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "portal", title: "Portal", year: 2007, coverUrl: steamCover(400), genres: ["Puzzle", "Adventure"] },
  { slug: "portal-2", title: "Portal 2", year: 2011, coverUrl: steamCover(620), genres: ["Puzzle", "Adventure", "Co-op"] },
  { slug: "the-witness", title: "The Witness", year: 2016, coverUrl: steamCover(210970), genres: ["Puzzle", "Open World", "Indie"] },
  { slug: "the-talos-principle", title: "The Talos Principle", year: 2014, coverUrl: steamCover(257510), genres: ["Puzzle", "Adventure"] },
  { slug: "the-talos-principle-2", title: "The Talos Principle 2", year: 2023, coverUrl: steamCover(835960), genres: ["Puzzle", "Adventure"] },
  { slug: "baba-is-you", title: "Baba Is You", year: 2019, coverUrl: steamCover(736260), genres: ["Puzzle", "Indie"] },
  { slug: "cocoon", title: "COCOON", year: 2023, coverUrl: steamCover(1497440), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "chants-of-sennaar", title: "Chants of Sennaar", year: 2023, coverUrl: steamCover(1931770), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "the-case-of-the-golden-idol", title: "The Case of the Golden Idol", year: 2022, coverUrl: steamCover(1677770), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "rise-of-the-golden-idol", title: "The Rise of the Golden Idol", year: 2024, coverUrl: steamCover(2716400), genres: ["Puzzle", "Adventure", "Indie"] },
  { slug: "tunic", title: "TUNIC", year: 2022, coverUrl: steamCover(553420), genres: ["Adventure", "Puzzle", "Indie"] },
  { slug: "deaths-door", title: "Death's Door", year: 2021, coverUrl: steamCover(894020), genres: ["Adventure", "Action", "Indie"] },
  { slug: "hyper-light-drifter", title: "Hyper Light Drifter", year: 2016, coverUrl: steamCover(257850), genres: ["Action", "Adventure", "Indie"] },
  { slug: "fez", title: "FEZ", year: 2012, coverUrl: steamCover(224760), genres: ["Puzzle", "Platformer", "Indie"] },
  { slug: "firewatch", title: "Firewatch", year: 2016, coverUrl: steamCover(383870), genres: ["Adventure", "Indie"] },
  { slug: "what-remains-of-edith-finch", title: "What Remains of Edith Finch", year: 2017, coverUrl: steamCover(501300), genres: ["Adventure", "Indie"] },
  { slug: "night-in-the-woods", title: "Night in the Woods", year: 2017, coverUrl: steamCover(481510), genres: ["Adventure", "Indie"] },
  { slug: "oxenfree", title: "OXENFREE", year: 2016, coverUrl: steamCover(388880), genres: ["Adventure", "Indie"] },
  { slug: "pentiment", title: "Pentiment", year: 2022, coverUrl: steamCover(1205520), genres: ["Adventure", "RPG"] },
  { slug: "kentucky-route-zero", title: "Kentucky Route Zero: PC Edition", year: 2020, coverUrl: steamCover(231200), genres: ["Adventure", "Indie"] },
  { slug: "papers-please", title: "Papers, Please", year: 2013, coverUrl: steamCover(239030), genres: ["Puzzle", "Simulation", "Indie"] },
  { slug: "norco", title: "NORCO", year: 2022, coverUrl: steamCover(1221250), genres: ["Adventure", "Indie"] },
  { slug: "slay-the-princess", title: "Slay the Princess", year: 2023, coverUrl: steamCover(1989270), genres: ["Visual Novel", "Horror", "Indie"] },
  { slug: "phoenix-wright-trilogy", title: "Phoenix Wright: Ace Attorney Trilogy", year: 2019, coverUrl: steamCover(787480), genres: ["Visual Novel", "Puzzle", "Adventure"] },
  { slug: "danganronpa-trigger-happy-havoc", title: "Danganronpa: Trigger Happy Havoc", year: 2010, coverUrl: steamCover(413410), genres: ["Visual Novel", "Puzzle"] },
  { slug: "steins-gate", title: "STEINS;GATE", year: 2009, coverUrl: steamCover(412830), genres: ["Visual Novel", "Adventure"] },
  { slug: "life-is-strange", title: "Life is Strange", year: 2015, coverUrl: steamCover(319630), genres: ["Adventure"] },
  { slug: "detroit-become-human", title: "Detroit: Become Human", year: 2018, coverUrl: steamCover(1222140), genres: ["Adventure"] },
  { slug: "the-walking-dead-telltale", title: "The Walking Dead: The Telltale Definitive Series", year: 2019, coverUrl: steamCover(1449690), genres: ["Adventure"] },
  { slug: "journey", title: "Journey", year: 2012, coverUrl: steamCover(638230), genres: ["Adventure", "Indie"] },
  { slug: "abzu", title: "ABZÛ", year: 2016, coverUrl: steamCover(384190), genres: ["Adventure", "Cozy", "Indie"] },
  { slug: "viewfinder", title: "Viewfinder", year: 2023, coverUrl: steamCover(1382070), genres: ["Puzzle", "Indie"] },
  { slug: "superliminal", title: "Superliminal", year: 2019, coverUrl: steamCover(1049410), genres: ["Puzzle", "Indie"] },
  { slug: "the-stanley-parable-ultra", title: "The Stanley Parable: Ultra Deluxe", year: 2022, coverUrl: steamCover(1703340), genres: ["Adventure", "Indie"] },

  // Shooters, Stealth & Action Classics
  { slug: "half-life-2", title: "Half-Life 2", year: 2004, coverUrl: steamCover(220), genres: ["Shooter", "Action", "Adventure"] },
  { slug: "black-mesa", title: "Black Mesa", year: 2020, coverUrl: steamCover(362890), genres: ["Shooter", "Action"] },
  { slug: "doom-2016", title: "DOOM (2016)", year: 2016, coverUrl: steamCover(379720), genres: ["Shooter", "Action"] },
  { slug: "doom-eternal", title: "DOOM Eternal", year: 2020, coverUrl: steamCover(782330), genres: ["Shooter", "Action"] },
  { slug: "ultrakill", title: "ULTRAKILL", year: 2020, coverUrl: steamCover(1229490), genres: ["Shooter", "Action", "Indie"] },
  { slug: "titanfall-2", title: "Titanfall 2", year: 2016, coverUrl: steamCover(1237970), genres: ["Shooter", "Action"] },
  { slug: "halo-master-chief-collection", title: "Halo: The Master Chief Collection", year: 2019, coverUrl: steamCover(976730), genres: ["Shooter", "Action", "Co-op"] },
  { slug: "halo-infinite", title: "Halo Infinite", year: 2021, coverUrl: steamCover(1240440), genres: ["Shooter", "Action", "Open World"] },
  { slug: "bioshock-remastered", title: "BioShock Remastered", year: 2007, coverUrl: steamCover(409710), genres: ["Shooter", "Adventure", "Horror"] },
  { slug: "bioshock-infinite", title: "BioShock Infinite", year: 2013, coverUrl: steamCover(8870), genres: ["Shooter", "Adventure"] },
  { slug: "prey-2017", title: "Prey", year: 2017, coverUrl: steamCover(480490), genres: ["Shooter", "RPG", "Horror"] },
  { slug: "dishonored", title: "Dishonored", year: 2012, coverUrl: steamCover(205100), genres: ["Stealth", "Action", "Adventure"] },
  { slug: "dishonored-2", title: "Dishonored 2", year: 2016, coverUrl: steamCover(403640), genres: ["Stealth", "Action", "Adventure"] },
  { slug: "deathloop", title: "DEATHLOOP", year: 2021, coverUrl: steamCover(1252330), genres: ["Shooter", "Stealth", "Action"] },
  { slug: "hitman-world-of-assassination", title: "HITMAN World of Assassination", year: 2021, coverUrl: steamCover(1659040), genres: ["Stealth", "Strategy", "Action"] },
  { slug: "metal-gear-solid-v", title: "Metal Gear Solid V: The Phantom Pain", year: 2015, coverUrl: steamCover(287700), genres: ["Stealth", "Action", "Open World"] },
  { slug: "deus-ex-human-revolution", title: "Deus Ex: Human Revolution", year: 2011, coverUrl: steamCover(238010), genres: ["RPG", "Stealth", "Shooter"] },
  { slug: "metro-exodus", title: "Metro Exodus", year: 2019, coverUrl: steamCover(412020), genres: ["Shooter", "Survival", "Adventure"] },
  { slug: "wolfenstein-the-new-order", title: "Wolfenstein: The New Order", year: 2014, coverUrl: steamCover(201810), genres: ["Shooter", "Action"] },
  { slug: "borderlands-2", title: "Borderlands 2", year: 2012, coverUrl: steamCover(49520), genres: ["Shooter", "RPG", "Co-op"] },
  { slug: "deep-rock-galactic", title: "Deep Rock Galactic", year: 2020, coverUrl: steamCover(548430), genres: ["Shooter", "Co-op", "Indie"] },
  { slug: "left-4-dead-2", title: "Left 4 Dead 2", year: 2009, coverUrl: steamCover(550), genres: ["Shooter", "Co-op", "Horror"] },
  { slug: "destiny-2", title: "Destiny 2", year: 2017, coverUrl: steamCover(1085660), genres: ["Shooter", "RPG", "Co-op"] },
  { slug: "counter-strike-2", title: "Counter-Strike 2", year: 2023, coverUrl: steamCover(730), genres: ["Shooter", "Tactics"] },
  { slug: "apex-legends", title: "Apex Legends", year: 2019, coverUrl: steamCover(1172470), genres: ["Shooter", "Action"] },
  { slug: "marvel-rivals", title: "Marvel Rivals", year: 2024, coverUrl: steamCover(2767030), genres: ["Shooter", "Action", "Co-op"] },
  { slug: "max-payne-3", title: "Max Payne 3", year: 2012, coverUrl: steamCover(204100), genres: ["Shooter", "Action"] },
  { slug: "spec-ops-the-line", title: "Spec Ops: The Line", year: 2012, coverUrl: steamCover(50300), genres: ["Shooter", "Action"] },
  { slug: "superhot", title: "SUPERHOT", year: 2016, coverUrl: steamCover(322500), genres: ["Shooter", "Puzzle", "Indie"] },
  { slug: "hotline-miami", title: "Hotline Miami", year: 2012, coverUrl: steamCover(219150), genres: ["Action", "Indie"] },
  { slug: "mark-of-the-ninja", title: "Mark of the Ninja: Remastered", year: 2018, coverUrl: steamCover(860950), genres: ["Stealth", "Platformer", "Indie"] },

  // Horror & Survival
  { slug: "resident-evil-4", title: "Resident Evil 4", year: 2023, coverUrl: steamCover(2050650), genres: ["Horror", "Action", "Survival"] },
  { slug: "resident-evil-2", title: "Resident Evil 2", year: 2019, coverUrl: steamCover(883710), genres: ["Horror", "Survival", "Action"] },
  { slug: "resident-evil-7", title: "Resident Evil 7 Biohazard", year: 2017, coverUrl: steamCover(418370), genres: ["Horror", "Survival"] },
  { slug: "resident-evil-village", title: "Resident Evil Village", year: 2021, coverUrl: steamCover(1196590), genres: ["Horror", "Action", "Survival"] },
  { slug: "dead-space", title: "Dead Space (2023)", year: 2023, coverUrl: steamCover(1693980), genres: ["Horror", "Survival", "Shooter"] },
  { slug: "alien-isolation", title: "Alien: Isolation", year: 2014, coverUrl: steamCover(214490), genres: ["Horror", "Survival", "Stealth"] },
  { slug: "signalis", title: "SIGNALIS", year: 2022, coverUrl: steamCover(1262350), genres: ["Horror", "Survival", "Indie"] },
  { slug: "amnesia-the-bunker", title: "Amnesia: The Bunker", year: 2023, coverUrl: steamCover(1944430), genres: ["Horror", "Survival"] },
  { slug: "soma", title: "SOMA", year: 2015, coverUrl: steamCover(282140), genres: ["Horror", "Adventure"] },
  { slug: "outlast", title: "Outlast", year: 2013, coverUrl: steamCover(238320), genres: ["Horror", "Survival"] },
  { slug: "phasmophobia", title: "Phasmophobia", year: 2020, coverUrl: steamCover(739630), genres: ["Horror", "Co-op", "Indie"] },
  { slug: "subnautica", title: "Subnautica", year: 2018, coverUrl: steamCover(264710), genres: ["Survival", "Open World", "Adventure"] },
  { slug: "terraria", title: "Terraria", year: 2011, coverUrl: steamCover(105600), genres: ["Survival", "Adventure", "Co-op", "Indie"] },
  { slug: "valheim", title: "Valheim", year: 2021, coverUrl: steamCover(892970), genres: ["Survival", "Open World", "Co-op"] },
  { slug: "no-mans-sky", title: "No Man's Sky", year: 2016, coverUrl: steamCover(275850), genres: ["Open World", "Survival", "Adventure"] },
  { slug: "project-zomboid", title: "Project Zomboid", year: 2013, coverUrl: steamCover(108600), genres: ["Survival", "Simulation", "Indie"] },
  { slug: "dont-starve-together", title: "Don't Starve Together", year: 2016, coverUrl: steamCover(322330), genres: ["Survival", "Co-op", "Indie"] },
  { slug: "the-long-dark", title: "The Long Dark", year: 2017, coverUrl: steamCover(305620), genres: ["Survival", "Adventure", "Indie"] },
  { slug: "grounded", title: "Grounded", year: 2022, coverUrl: steamCover(962130), genres: ["Survival", "Co-op", "Adventure"] },
  { slug: "sons-of-the-forest", title: "Sons Of The Forest", year: 2024, coverUrl: steamCover(1326470), genres: ["Survival", "Horror", "Co-op"] },
  { slug: "v-rising", title: "V Rising", year: 2024, coverUrl: steamCover(1604030), genres: ["Survival", "Action", "Co-op"] },
  { slug: "core-keeper", title: "Core Keeper", year: 2024, coverUrl: steamCover(1621690), genres: ["Survival", "Adventure", "Co-op", "Indie"] },

  // Strategy, Tactics & Management
  { slug: "factorio", title: "Factorio", year: 2020, coverUrl: steamCover(427520), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "rimworld", title: "RimWorld", year: 2018, coverUrl: steamCover(294100), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "dwarf-fortress", title: "Dwarf Fortress", year: 2022, coverUrl: steamCover(975370), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "civilization-vi", title: "Sid Meier's Civilization VI", year: 2016, coverUrl: steamCover(289070), genres: ["Strategy", "Tactics"] },
  { slug: "civilization-v", title: "Sid Meier's Civilization V", year: 2010, coverUrl: steamCover(8930), genres: ["Strategy", "Tactics"] },
  { slug: "xcom-2", title: "XCOM 2", year: 2016, coverUrl: steamCover(268500), genres: ["Strategy", "Tactics"] },
  { slug: "xcom-enemy-unknown", title: "XCOM: Enemy Unknown", year: 2012, coverUrl: steamCover(200510), genres: ["Strategy", "Tactics"] },
  { slug: "marvels-midnight-suns", title: "Marvel's Midnight Suns", year: 2022, coverUrl: steamCover(368260), genres: ["Tactics", "Deckbuilder", "RPG"] },
  { slug: "crusader-kings-iii", title: "Crusader Kings III", year: 2020, coverUrl: steamCover(1158310), genres: ["Strategy", "RPG", "Simulation"] },
  { slug: "stellaris", title: "Stellaris", year: 2016, coverUrl: steamCover(281990), genres: ["Strategy", "Simulation"] },
  { slug: "age-of-empires-ii-de", title: "Age of Empires II: Definitive Edition", year: 2019, coverUrl: steamCover(813780), genres: ["Strategy"] },
  { slug: "age-of-empires-iv", title: "Age of Empires IV", year: 2021, coverUrl: steamCover(1466860), genres: ["Strategy"] },
  { slug: "total-war-warhammer-iii", title: "Total War: WARHAMMER III", year: 2022, coverUrl: steamCover(1142710), genres: ["Strategy", "Tactics"] },
  { slug: "frostpunk", title: "Frostpunk", year: 2018, coverUrl: steamCover(323190), genres: ["Strategy", "Survival", "Simulation"] },
  { slug: "oxygen-not-included", title: "Oxygen Not Included", year: 2019, coverUrl: steamCover(457140), genres: ["Simulation", "Survival", "Indie"] },
  { slug: "dyson-sphere-program", title: "Dyson Sphere Program", year: 2021, coverUrl: steamCover(1366540), genres: ["Simulation", "Strategy", "Indie"] },
  { slug: "anno-1800", title: "Anno 1800", year: 2019, coverUrl: steamCover(916440), genres: ["Strategy", "Simulation"] },
  { slug: "wildermyth", title: "Wildermyth", year: 2021, coverUrl: steamCover(763890), genres: ["RPG", "Tactics", "Indie"] },
  { slug: "battle-brothers", title: "Battle Brothers", year: 2017, coverUrl: steamCover(365360), genres: ["Tactics", "RPG", "Strategy"] },
  { slug: "bloons-td-6", title: "Bloons TD 6", year: 2018, coverUrl: steamCover(960090), genres: ["Strategy", "Co-op"] },

  // Co-op, Racing, Sports, Fighting & Rhythm
  { slug: "it-takes-two", title: "It Takes Two", year: 2021, coverUrl: steamCover(1426210), genres: ["Co-op", "Adventure", "Platformer"] },
  { slug: "a-way-out", title: "A Way Out", year: 2018, coverUrl: steamCover(1222700), genres: ["Co-op", "Adventure", "Action"] },
  { slug: "overcooked-all-you-can-eat", title: "Overcooked! All You Can Eat", year: 2021, coverUrl: steamCover(1243830), genres: ["Co-op", "Simulation"] },
  { slug: "sea-of-thieves", title: "Sea of Thieves", year: 2018, coverUrl: steamCover(1172620), genres: ["Co-op", "Adventure", "Open World"] },
  { slug: "forza-horizon-5", title: "Forza Horizon 5", year: 2021, coverUrl: steamCover(1551360), genres: ["Racing", "Open World"] },
  { slug: "forza-horizon-4", title: "Forza Horizon 4", year: 2018, coverUrl: steamCover(1293830), genres: ["Racing", "Open World"] },
  { slug: "burnout-paradise-remastered", title: "Burnout Paradise Remastered", year: 2018, coverUrl: steamCover(1238080), genres: ["Racing", "Open World"] },
  { slug: "art-of-rally", title: "art of rally", year: 2020, coverUrl: steamCover(550320), genres: ["Racing", "Indie"] },
  { slug: "dirt-rally-2", title: "DiRT Rally 2.0", year: 2019, coverUrl: steamCover(690790), genres: ["Racing", "Simulation"] },
  { slug: "rocket-league", title: "Rocket League", year: 2015, coverUrl: steamCover(252950), genres: ["Sports", "Racing", "Co-op"] },
  { slug: "tony-hawks-pro-skater-1-2", title: "Tony Hawk's Pro Skater 1 + 2", year: 2020, coverUrl: steamCover(2395210), genres: ["Sports", "Action"] },
  { slug: "olliolli-world", title: "OlliOlli World", year: 2022, coverUrl: steamCover(1190170), genres: ["Sports", "Platformer", "Indie"] },
  { slug: "street-fighter-6", title: "Street Fighter 6", year: 2023, coverUrl: steamCover(1364780), genres: ["Fighting", "Action"] },
  { slug: "guilty-gear-strive", title: "Guilty Gear -Strive-", year: 2021, coverUrl: steamCover(1384160), genres: ["Fighting", "Action"] },
  { slug: "dragon-ball-fighterz", title: "DRAGON BALL FighterZ", year: 2018, coverUrl: steamCover(678950), genres: ["Fighting", "Action"] },
  { slug: "mortal-kombat-1", title: "Mortal Kombat 1", year: 2023, coverUrl: steamCover(1971870), genres: ["Fighting", "Action"] },
  { slug: "beat-saber", title: "Beat Saber", year: 2019, coverUrl: steamCover(620980), genres: ["Rhythm", "Indie"] },
  { slug: "crypt-of-the-necrodancer", title: "Crypt of the NecroDancer", year: 2015, coverUrl: steamCover(247080), genres: ["Rhythm", "Roguelike", "Indie"] },
  { slug: "rift-of-the-necrodancer", title: "Rift of the NecroDancer", year: 2025, coverUrl: steamCover(2073250), genres: ["Rhythm", "Indie"] },
  { slug: "sayonara-wild-hearts", title: "Sayonara Wild Hearts", year: 2019, coverUrl: steamCover(1122720), genres: ["Rhythm", "Action", "Indie"] },
  { slug: "trombone-champ", title: "Trombone Champ", year: 2022, coverUrl: steamCover(1059990), genres: ["Rhythm", "Indie"] },
  { slug: "tetris-effect-connected", title: "Tetris Effect: Connected", year: 2018, coverUrl: steamCover(1003590), genres: ["Puzzle", "Rhythm"] },

  // Nintendo Switch 2 & Upcoming Console Flagships (2025–2026+)
  { slug: "pokemon-pokopia", title: "Pokémon Pokopia", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6a/Pok%C3%A9mon_Pokopia_box_art.png", genres: ["Cozy", "Simulation", "Adventure"], accent: "#10B981", platforms: ["Nintendo Switch 2"], aliases: ["Pokopia", "Pokemon Pokopia"] },
  { slug: "grand-theft-auto-vi", title: "Grand Theft Auto VI", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/46/Grand_Theft_Auto_VI.png", genres: ["Open World", "Action", "Adventure"], accent: "#EC4899", platforms: ["PlayStation 5", "Xbox Series X|S"], aliases: ["GTA 6", "GTA VI", "Grand Theft Auto 6"] },
  { slug: "mario-kart-world", title: "Mario Kart World", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/65/Mario_Kart_World_Cover_Artwork.png", genres: ["Racing", "Open World", "Co-op"], accent: "#EF4444", platforms: ["Nintendo Switch 2"], aliases: ["MKW", "Mario Kart 9"] },
  { slug: "donkey-kong-bananza", title: "Donkey Kong Bananza", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/01/Donkey_Kong_Bananza_updated_box_art.png", genres: ["Platformer", "Action", "Adventure"], accent: "#D97706", platforms: ["Nintendo Switch 2"], aliases: ["DK Bananza"] },
  { slug: "kirby-air-riders", title: "Kirby Air Riders", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/bc/AirRidersKey.jpg", genres: ["Racing", "Action", "Co-op"], accent: "#F472B6", platforms: ["Nintendo Switch 2"] },
  { slug: "hyrule-warriors-age-of-imprisonment", title: "Hyrule Warriors: Age of Imprisonment", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/82/HyruleWarriors-AgeOfImprisonment-KeyArt.png", genres: ["Action", "Adventure"], accent: "#059669", platforms: ["Nintendo Switch 2"], aliases: ["Zelda Hyrule Warriors"] },
  { slug: "the-duskbloods", title: "The Duskbloods", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b4/The_Duskbloods_logo.png", genres: ["Soulslike", "Action", "RPG"], accent: "#991B1B", platforms: ["Nintendo Switch 2"] },
  { slug: "splatoon-raiders", title: "Splatoon Raiders", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/ba/SplatoonRaidersCoverArt.jpg", genres: ["Shooter", "Action", "Adventure"], accent: "#CA8A04", platforms: ["Nintendo Switch 2"] },
  { slug: "drag-x-drive", title: "Drag x Drive", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/62/Drag_x_Drive_Icon.png", genres: ["Sports", "Action"], accent: "#0284C7", platforms: ["Nintendo Switch 2"] },
  { slug: "nintendo-switch-2-welcome-tour", title: "Nintendo Switch 2 Welcome Tour", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/91/Nintendo_Switch_2_Welcome_Tour.jpg", genres: ["Simulation", "Cozy"], accent: "#E11D48", platforms: ["Nintendo Switch 2"] },
  { slug: "tomodachi-life-living-the-dream", title: "Tomodachi Life: Living the Dream", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/d7/Tomodachi_Life_-_Living_The_Dream.jpeg", genres: ["Cozy", "Simulation"], accent: "#F59E0B", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "rhythm-heaven-groove", title: "Rhythm Heaven Groove", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/90/Rhythm_Heaven_Groove.jpg", genres: ["Rhythm", "Cozy"], accent: "#EC4899", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "professor-layton-new-world-of-steam", title: "Professor Layton and the New World of Steam", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6c/LaytonWorldofSteam.jpg", genres: ["Puzzle", "Adventure"], accent: "#92400E", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "fire-emblem-fortunes-weave", title: "Fire Emblem: Fortune's Weave", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/af/Fire_Emblem_Fortune%27s_Weave_cover.jpg", genres: ["Tactics", "JRPG", "Strategy"], accent: "#7C3AED", platforms: ["Nintendo Switch 2"] },
  { slug: "intergalactic-the-heretic-prophet", title: "Intergalactic: The Heretic Prophet", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/53/Intergalactic_The_Heretic_Prophet_poster.png", genres: ["Action", "Adventure"], accent: "#DC2626", platforms: ["PlayStation 5"] },
  { slug: "saros", title: "Saros", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/95/Saros_cover_art.jpg", genres: ["Shooter", "Roguelike", "Action"], accent: "#EA580C", platforms: ["PlayStation 5"] },
  { slug: "marvels-wolverine", title: "Marvel's Wolverine", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/3d/Marvel%27s_Wolverine_cover_art.jpg", genres: ["Action", "Adventure"], accent: "#EAB308", platforms: ["PlayStation 5"], aliases: ["Wolverine"] },
  { slug: "fable-reboot", title: "Fable", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/3c/Fable_cover_art.png", genres: ["RPG", "Open World", "Adventure"], accent: "#16A34A", platforms: ["Xbox Series X|S", "PC"] },
  { slug: "gears-of-war-e-day", title: "Gears of War: E-Day", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9e/Gears_of_War_E-Day_cover_art.png", genres: ["Shooter", "Action", "Co-op"], accent: "#991B1B", platforms: ["Xbox Series X|S", "PC"] },
  { slug: "clockwork-revolution", title: "Clockwork Revolution", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/44/Clockwork_Revolution_cover_artwork.jpg", genres: ["RPG", "Shooter", "Adventure"], accent: "#B45309", platforms: ["Xbox Series X|S", "PC"] },
  { slug: "state-of-decay-3", title: "State of Decay 3", year: 2026, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b2/State_of_Decay_3_cover_art.jpg", genres: ["Survival", "Horror", "Co-op"], accent: "#475569", platforms: ["Xbox Series X|S", "PC"] },

  // Nintendo Switch Exclusives & Flagships
  { slug: "metroid-prime-4-beyond", title: "Metroid Prime 4: Beyond", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/48/Metroid_Prime_4_Beyond_cover_art.png", genres: ["Metroidvania", "Adventure", "Shooter"], accent: "#7C3AED", platforms: ["Nintendo Switch", "Nintendo Switch 2"], aliases: ["MP4"] },
  { slug: "pokemon-legends-za", title: "Pokémon Legends: Z-A", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/2d/Pokemon_Legends_Z-A_Key_Art_Logo.png", genres: ["RPG", "JRPG", "Adventure"], accent: "#10B981", platforms: ["Nintendo Switch", "Nintendo Switch 2"], aliases: ["Pokemon Legends ZA", "PLZA"] },
  { slug: "zelda-tears-of-the-kingdom", title: "The Legend of Zelda: Tears of the Kingdom", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg", genres: ["Adventure", "Open World", "Puzzle"], accent: "#059669", platforms: ["Nintendo Switch", "Nintendo Switch 2"], aliases: ["TOTK", "Zelda TOTK"] },
  { slug: "zelda-breath-of-the-wild", title: "The Legend of Zelda: Breath of the Wild", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg", genres: ["Adventure", "Open World", "Action"], accent: "#0EA5E9", platforms: ["Nintendo Switch", "Nintendo Switch 2", "Wii U"], aliases: ["BOTW", "Zelda BOTW"] },
  { slug: "zelda-echoes-of-wisdom", title: "The Legend of Zelda: Echoes of Wisdom", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1e/The_Legend_of_Zelda_%E2%80%93_Echoes_of_Wisdom.jpg", genres: ["Adventure", "Puzzle"], accent: "#8B5CF6", platforms: ["Nintendo Switch"] },
  { slug: "zelda-links-awakening-switch", title: "The Legend of Zelda: Link's Awakening", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c1/Link%27s_Awakening.png", genres: ["Adventure", "Puzzle"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "zelda-skyward-sword-hd", title: "The Legend of Zelda: Skyward Sword HD", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/99/Legend_of_Zelda_Skyward_Sword_boxart.png", genres: ["Adventure", "Action"], accent: "#0284C7", platforms: ["Nintendo Switch"] },
  { slug: "hyrule-warriors-age-of-calamity", title: "Hyrule Warriors: Age of Calamity", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e1/Hyrule_Warriors_Age_Of_Calamity.jpg", genres: ["Action", "Adventure"], accent: "#0369A1", platforms: ["Nintendo Switch"] },
  { slug: "super-mario-odyssey", title: "Super Mario Odyssey", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey.jpg", genres: ["Platformer", "Adventure"], accent: "#DC2626", platforms: ["Nintendo Switch"] },
  { slug: "super-mario-bros-wonder", title: "Super Mario Bros. Wonder", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a3/Mariowonder.png", genres: ["Platformer", "Co-op"], accent: "#EF4444", platforms: ["Nintendo Switch"] },
  { slug: "super-mario-3d-world", title: "Super Mario 3D World + Bowser's Fury", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/5e/Super_Mario_3D_World_box_art.jpg", genres: ["Platformer", "Co-op"], accent: "#EA580C", platforms: ["Nintendo Switch"] },
  { slug: "super-mario-maker-2", title: "Super Mario Maker 2", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c7/Super_Mario_Maker_2.jpg", genres: ["Platformer", "Simulation"], accent: "#EAB308", platforms: ["Nintendo Switch"] },
  { slug: "super-mario-rpg-remake", title: "Super Mario RPG", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/89/SuperMarioRPGSNESCoverArtUS.jpg", genres: ["RPG", "JRPG", "Adventure"], accent: "#CA8A04", platforms: ["Nintendo Switch"] },
  { slug: "mario-and-luigi-brothership", title: "Mario & Luigi: Brothership", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/0f/Mario_%26_Luigi_-_Brothership_%28cover_art%29.jpg", genres: ["RPG", "JRPG", "Adventure"], accent: "#2563EB", platforms: ["Nintendo Switch"] },
  { slug: "mario-kart-8-deluxe", title: "Mario Kart 8 Deluxe", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b5/MarioKart8Boxart.jpg", genres: ["Racing", "Co-op"], accent: "#2563EB", platforms: ["Nintendo Switch"], aliases: ["MK8", "MK8D"] },
  { slug: "mario-party-jamboree", title: "Super Mario Party Jamboree", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/3a/Super_Mario_Party_Jamboree_cover_art.jpg", genres: ["Co-op", "Sports"], accent: "#F59E0B", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "mario-party-superstars", title: "Mario Party Superstars", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1a/Mario_Party_Superstars_cover_art.jpg", genres: ["Co-op", "Sports"], accent: "#DC2626", platforms: ["Nintendo Switch"] },
  { slug: "mario-tennis-aces", title: "Mario Tennis Aces", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/13/Mario_Tennis_Aces.jpg", genres: ["Sports", "Action"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "mario-golf-super-rush", title: "Mario Golf: Super Rush", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/03/Mario_Golf_Super_Rush_Pre-Release_Logo.jpeg", genres: ["Sports", "Cozy"], accent: "#059669", platforms: ["Nintendo Switch"] },
  { slug: "princess-peach-showtime", title: "Princess Peach: Showtime!", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/86/Peachshowtime.png", genres: ["Action", "Adventure", "Platformer"], accent: "#EC4899", platforms: ["Nintendo Switch"] },
  { slug: "new-super-mario-bros-u-deluxe", title: "New Super Mario Bros. U Deluxe", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/03/New_Super_Mario_Bros._U_box_art.png", genres: ["Platformer", "Co-op"], accent: "#2563EB", platforms: ["Nintendo Switch"] },
  { slug: "metroid-dread", title: "Metroid Dread", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f7/Metroid_Dread_Banner.png", genres: ["Metroidvania", "Action"], accent: "#0284C7", platforms: ["Nintendo Switch"] },
  { slug: "metroid-prime-remastered", title: "Metroid Prime Remastered", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/ba/MetroidPrimebox.jpg", genres: ["Metroidvania", "Adventure", "Shooter"], accent: "#EA580C", platforms: ["Nintendo Switch"] },
  { slug: "animal-crossing-new-horizons", title: "Animal Crossing: New Horizons", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1f/Animal_Crossing_New_Horizons.jpg", genres: ["Cozy", "Simulation"], accent: "#10B981", platforms: ["Nintendo Switch"], aliases: ["ACNH"] },
  { slug: "pikmin-4", title: "Pikmin 4", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4d/Pikmin_icon_4.jpg", genres: ["Strategy", "Adventure", "Cozy"], accent: "#65A30D", platforms: ["Nintendo Switch"] },
  { slug: "pikmin-3-deluxe", title: "Pikmin 3 Deluxe", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/53/Pikmin_3_box_artwork.png", genres: ["Strategy", "Adventure", "Co-op"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "fire-emblem-three-houses", title: "Fire Emblem: Three Houses", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/16/Fire_Emblem_Three_Houses.jpg", genres: ["Tactics", "JRPG", "Strategy"], accent: "#9333EA", platforms: ["Nintendo Switch"] },
  { slug: "fire-emblem-engage", title: "Fire Emblem Engage", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f6/Fire_Emblem_Engage.jpg", genres: ["Tactics", "JRPG", "Strategy"], accent: "#2563EB", platforms: ["Nintendo Switch"] },
  { slug: "fire-emblem-warriors-three-hopes", title: "Fire Emblem Warriors: Three Hopes", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/ad/Fire_Emblem_Warriors_Three_Hopes.jpg", genres: ["Action", "Tactics", "JRPG"], accent: "#7E22CE", platforms: ["Nintendo Switch"] },
  { slug: "xenoblade-chronicles-de", title: "Xenoblade Chronicles: Definitive Edition", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/d9/Xenoblade_box_artwork.png", genres: ["JRPG", "RPG", "Open World"], accent: "#DC2626", platforms: ["Nintendo Switch"] },
  { slug: "xenoblade-chronicles-2", title: "Xenoblade Chronicles 2", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4a/Xenoblade_Chronicles_2.jpg", genres: ["JRPG", "RPG", "Adventure"], accent: "#0EA5E9", platforms: ["Nintendo Switch"] },
  { slug: "xenoblade-chronicles-3", title: "Xenoblade Chronicles 3", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/76/Xenoblade_3.png", genres: ["JRPG", "RPG", "Open World"], accent: "#E11D48", platforms: ["Nintendo Switch"] },
  { slug: "xenoblade-chronicles-x-de", title: "Xenoblade Chronicles X: Definitive Edition", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/7f/Xenoblade_Chronicles_X_-_Boxart.jpg", genres: ["JRPG", "RPG", "Open World"], accent: "#0284C7", platforms: ["Nintendo Switch"] },
  { slug: "splatoon-3", title: "Splatoon 3", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4f/Splatoon.3.jpg", genres: ["Shooter", "Action", "Co-op"], accent: "#CA8A04", platforms: ["Nintendo Switch"] },
  { slug: "splatoon-2", title: "Splatoon 2", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/49/Splatoon_2.jpg", genres: ["Shooter", "Action", "Co-op"], accent: "#EC4899", platforms: ["Nintendo Switch"] },
  { slug: "super-smash-bros-ultimate", title: "Super Smash Bros. Ultimate", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/50/Super_Smash_Bros._Ultimate.jpg", genres: ["Fighting", "Action"], accent: "#DC2626", platforms: ["Nintendo Switch"], aliases: ["SSBU", "Smash Ultimate"] },
  { slug: "paper-mario-ttyd", title: "Paper Mario: The Thousand-Year Door", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/18/Paper_Mario_The_Thousand-Year_Door_%28artwork%29.jpg", genres: ["RPG", "Adventure"], accent: "#EA580C", platforms: ["Nintendo Switch", "GameCube"], aliases: ["TTYD"] },
  { slug: "paper-mario-origami-king", title: "Paper Mario: The Origami King", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/59/Paper_Mario_The_Origami_King.jpg", genres: ["Adventure", "Puzzle", "RPG"], accent: "#E11D48", platforms: ["Nintendo Switch"] },
  { slug: "luigis-mansion-3", title: "Luigi's Mansion 3", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/38/Luigi%27s_Mansion_3.jpg", genres: ["Adventure", "Puzzle", "Co-op"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "luigis-mansion-2-hd", title: "Luigi's Mansion 2 HD", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a4/Luigi%27s_Mansion_Dark_Moon_%28Boxart%29.png", genres: ["Adventure", "Puzzle"], accent: "#15803D", platforms: ["Nintendo Switch"] },
  { slug: "kirby-and-the-forgotten-land", title: "Kirby and the Forgotten Land", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e7/Kirby_and_The_Forgotten_Land_Icon.jpg", genres: ["Platformer", "Adventure", "Cozy"], accent: "#EC4899", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "kirbys-return-to-dream-land-deluxe", title: "Kirby's Return to Dream Land Deluxe", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/d4/Kirbys_return_to_dreamland_boxart.jpg", genres: ["Platformer", "Co-op", "Cozy"], accent: "#F472B6", platforms: ["Nintendo Switch"] },
  { slug: "donkey-kong-country-tropical-freeze", title: "Donkey Kong Country: Tropical Freeze", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/fb/DKC5_box_art.jpg", genres: ["Platformer", "Action"], accent: "#0284C7", platforms: ["Nintendo Switch", "Wii U"] },
  { slug: "donkey-kong-country-returns-hd", title: "Donkey Kong Country Returns HD", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1f/Donkeykongcountryreturns.jpg", genres: ["Platformer", "Action"], accent: "#B45309", platforms: ["Nintendo Switch"] },
  { slug: "yoshis-crafted-world", title: "Yoshi's Crafted World", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/38/Yoshi%27s_Crafted_World.jpg", genres: ["Platformer", "Cozy", "Co-op"], accent: "#65A30D", platforms: ["Nintendo Switch"] },
  { slug: "captain-toad", title: "Captain Toad: Treasure Tracker", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/90/CaptainToadtreasuretracker.png", genres: ["Puzzle", "Adventure", "Cozy"], accent: "#EF4444", platforms: ["Nintendo Switch", "Wii U"] },
  { slug: "pokemon-legends-arceus", title: "Pokémon Legends: Arceus", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9c/Pokemon_Legends_Arceus_cover.jpg", genres: ["RPG", "JRPG", "Adventure"], accent: "#4F46E5", platforms: ["Nintendo Switch"], aliases: ["PLA"] },
  { slug: "pokemon-scarlet-violet", title: "Pokémon Scarlet & Violet", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/00/Pok%C3%A9mon_Scarlet_and_Violet_banner.png", genres: ["RPG", "JRPG", "Open World"], accent: "#7C3AED", platforms: ["Nintendo Switch", "Nintendo Switch 2"] },
  { slug: "pokemon-sword-shield", title: "Pokémon Sword & Shield", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/fa/Pok%C3%A9mon_Sword_and_Shield.jpg", genres: ["RPG", "JRPG", "Adventure"], accent: "#0284C7", platforms: ["Nintendo Switch"] },
  { slug: "pokemon-lets-go", title: "Pokémon: Let's Go, Pikachu! & Let's Go, Eevee!", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/47/Pok%C3%A9mon_Let%27s_Go%2C_Pikachu%21_and_Let%27s_Go%2C_Eevee%21.jpg", genres: ["RPG", "JRPG", "Cozy"], accent: "#EAB308", platforms: ["Nintendo Switch"] },
  { slug: "pokemon-bdsp", title: "Pokémon Brilliant Diamond & Shining Pearl", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/3e/Pokemon_Brilliant_Diamond_Shining_Pearl.png", genres: ["RPG", "JRPG"], accent: "#3B82F6", platforms: ["Nintendo Switch"] },
  { slug: "new-pokemon-snap", title: "New Pokémon Snap", year: 2021, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f1/Newpokemonsnap.png", genres: ["Cozy", "Simulation", "Adventure"], accent: "#10B981", platforms: ["Nintendo Switch"] },
  { slug: "pokemon-mystery-dungeon-dx", title: "Pokémon Mystery Dungeon: Rescue Team DX", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9e/Pok%C3%A9mon_Mystery_Dungeon_Rescue_Team_DX.jpg", genres: ["Roguelike", "JRPG", "Cozy"], accent: "#F59E0B", platforms: ["Nintendo Switch"] },
  { slug: "astral-chain", title: "ASTRAL CHAIN", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/67/Astral_Chain.jpg", genres: ["Action", "Adventure"], accent: "#2563EB", platforms: ["Nintendo Switch"] },
  { slug: "bayonetta-3", title: "Bayonetta 3", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/fe/Bayonetta_3_cover.webp", genres: ["Action"], accent: "#9333EA", platforms: ["Nintendo Switch"] },
  { slug: "bayonetta-origins", title: "Bayonetta Origins: Cereza and the Lost Demon", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b5/Bayonetta_Origins_Cereza_and_the_Lost_Demon_cover_art.jpg", genres: ["Adventure", "Puzzle", "Action"], accent: "#7C3AED", platforms: ["Nintendo Switch"] },
  { slug: "mario-rabbids-kingdom-battle", title: "Mario + Rabbids Kingdom Battle", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f5/Mario_%2B_Rabbids_Kingdom_Battle.jpg", genres: ["Tactics", "Strategy"], accent: "#2563EB", platforms: ["Nintendo Switch"] },
  { slug: "mario-rabbids-sparks-of-hope", title: "Mario + Rabbids Sparks of Hope", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/66/Mario_%2B_Rabbids_Sparks_of_Hope_cover_art.jpg", genres: ["Tactics", "Strategy", "Adventure"], accent: "#4F46E5", platforms: ["Nintendo Switch"] },
  { slug: "emio-the-smiling-man", title: "Emio – The Smiling Man: Famicom Detective Club", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9c/Emio_The_Smiling_Man.jpg", genres: ["Visual Novel", "Horror", "Adventure"], accent: "#475569", platforms: ["Nintendo Switch"] },
  { slug: "another-code-recollection", title: "Another Code: Recollection", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/63/Another_Code_Recollection_Icon.jpg", genres: ["Adventure", "Puzzle", "Visual Novel"], accent: "#0EA5E9", platforms: ["Nintendo Switch"] },
  { slug: "nintendo-switch-sports", title: "Nintendo Switch Sports", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/29/Nintendo_Switch_Sports_cover_art.jpg", genres: ["Sports", "Co-op"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "clubhouse-games-51", title: "Clubhouse Games: 51 Worldwide Classics", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/72/Clubhouse_Games_51_Worldwide_Classics.jpg", genres: ["Puzzle", "Cozy", "Co-op"], accent: "#DC2626", platforms: ["Nintendo Switch"] },
  { slug: "warioware-move-it", title: "WarioWare: Move It!", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/75/WarioWare_Move_It%21_cover_artwork.webp", genres: ["Action", "Co-op", "Rhythm"], accent: "#EAB308", platforms: ["Nintendo Switch"] },
  { slug: "golf-story", title: "Golf Story", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/70/Golf_Story.jpg", genres: ["Sports", "RPG", "Cozy", "Indie"], accent: "#16A34A", platforms: ["Nintendo Switch"] },
  { slug: "ring-fit-adventure", title: "Ring Fit Adventure", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/0e/Ringfitadventure.jpg", genres: ["RPG", "Sports"], accent: "#E11D48", platforms: ["Nintendo Switch"] },

  // PlayStation Exclusives, Console Sports & Classics
  { slug: "astro-bot", title: "Astro Bot", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a9/Astro_Bot_cover_art.jpg", genres: ["Platformer", "Adventure"], accent: "#2563EB", platforms: ["PlayStation 5"] },
  { slug: "astros-playroom", title: "ASTRO's PLAYROOM", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c6/Astro%27s_Playroom.jpg", genres: ["Platformer", "Adventure"], accent: "#0284C7", platforms: ["PlayStation 5"] },
  { slug: "ghost-of-yotei", title: "Ghost of Yōtei", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/18/Ghost_of_Y%C5%8Dtei_cover_art.png", genres: ["Action", "Open World", "Stealth"], accent: "#D97706", platforms: ["PlayStation 5"], aliases: ["Ghost of Yotei"] },
  { slug: "death-stranding-2", title: "Death Stranding 2: On The Beach", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e0/Death_Stranding_2_Icon.jpg", genres: ["Adventure", "Open World", "Action"], accent: "#0284C7", platforms: ["PlayStation 5"], aliases: ["DS2"] },
  { slug: "stellar-blade", title: "Stellar Blade", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/63/Stellar_Blade_Pre_Order_Box.png", genres: ["Action", "Adventure", "RPG"], accent: "#0EA5E9", platforms: ["PlayStation 5", "PC"] },
  { slug: "rise-of-the-ronin", title: "Rise of the Rōnin", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/bf/Rise_of_the_Ronin_Key_Art.jpg", genres: ["Action", "Open World", "RPG"], accent: "#DC2626", platforms: ["PlayStation 5", "PC"], aliases: ["Rise of the Ronin"] },
  { slug: "bloodborne", title: "Bloodborne", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/68/Bloodborne_Cover_Wallpaper.jpg", genres: ["Soulslike", "Action", "Horror"], accent: "#991B1B", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "demons-souls", title: "Demon's Souls", year: 2020, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/91/Demon%27s_Souls_Cover.jpg", genres: ["Soulslike", "RPG", "Action"], accent: "#334155", platforms: ["PlayStation 5"] },
  { slug: "gran-turismo-7", title: "Gran Turismo 7", year: 2022, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/14/Gran_Turismo_7_cover_art.jpg", genres: ["Racing", "Simulation"], accent: "#1E40AF", platforms: ["PlayStation 5", "PlayStation 4"], aliases: ["GT7"] },
  { slug: "shadow-of-the-colossus", title: "Shadow of the Colossus", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f8/Shadow_of_the_Colossus_%282005%29_cover.jpg", genres: ["Adventure", "Action"], accent: "#475569", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "the-last-guardian", title: "The Last Guardian", year: 2016, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/25/The_Last_Guardian_cover_art.jpg", genres: ["Adventure", "Puzzle"], accent: "#0F766E", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "infamous-second-son", title: "inFAMOUS Second Son", year: 2014, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/34/Infamous_second_son_boxart.jpg", genres: ["Action", "Open World"], accent: "#E11D48", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "uncharted-nathan-drake-collection", title: "Uncharted: The Nathan Drake Collection", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c9/Nathan_Drake_Collection_cover_art.png", genres: ["Action", "Adventure", "Shooter"], accent: "#D97706", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "god-of-war-iii-remastered", title: "God of War III Remastered", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/8b/God_of_War_III_cover_art.jpg", genres: ["Action", "Adventure"], accent: "#B91C1C", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "ratchet-and-clank-2016", title: "Ratchet & Clank", year: 2016, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e4/Logo_of_the_Ratchet_%26_Clank_franchise.png", genres: ["Platformer", "Shooter", "Adventure"], accent: "#2563EB", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "the-order-1886", title: "The Order: 1886", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/00/The_Order_1886_Cover_Art.png", genres: ["Shooter", "Action", "Adventure"], accent: "#475569", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "driveclub", title: "DRIVECLUB", year: 2014, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6f/Driveclub_box_art.jpg", genres: ["Racing", "Simulation"], accent: "#DC2626", platforms: ["PlayStation 4"] },
  { slug: "tearaway-unfolded", title: "Tearaway Unfolded", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a3/Tearaway_Unfolded_Crafted_Edition_Box_Art_N.A.jpg", genres: ["Platformer", "Adventure", "Cozy"], accent: "#F59E0B", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "13-sentinels-aegis-rim", title: "13 Sentinels: Aegis Rim", year: 2019, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/3f/13_Sentinels_Aegis_Rim_cover_art.jpg", genres: ["Visual Novel", "Tactics", "Strategy"], accent: "#4F46E5", platforms: ["PlayStation 4", "Nintendo Switch"] },
  { slug: "unicorn-overlord", title: "Unicorn Overlord", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a1/Unicorn_Overlord_cover.jpg", genres: ["Tactics", "JRPG", "Strategy"], accent: "#1D4ED8", platforms: ["PlayStation 5", "Nintendo Switch", "Xbox Series X|S"] },
  { slug: "ea-sports-college-football-25", title: "EA Sports College Football 25", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c4/EA_Sports_College_Football_Cover.jpeg", genres: ["Sports", "Simulation"], accent: "#1D4ED8", platforms: ["PlayStation 5", "Xbox Series X|S"], aliases: ["CFB 25", "NCAA 25"] },
  { slug: "ea-sports-college-football-26", title: "EA Sports College Football 26", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6a/EA_Sports_College_Football_26_Cover.jpg", genres: ["Sports", "Simulation"], accent: "#2563EB", platforms: ["PlayStation 5", "Xbox Series X|S"], aliases: ["CFB 26", "NCAA 26"] },
  { slug: "mlb-the-show-25", title: "MLB The Show 25", year: 2025, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f7/MLB_The_Show_25_cover_art.jpg", genres: ["Sports", "Simulation"], accent: "#DC2626", platforms: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch"] },
  { slug: "nhl-25", title: "EA Sports NHL 25", year: 2024, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a4/NHL_25_cover_art.jpg", genres: ["Sports", "Simulation"], accent: "#0284C7", platforms: ["PlayStation 5", "Xbox Series X|S"] },
  { slug: "ufc-5", title: "EA Sports UFC 5", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/cc/EA_Sports_UFC_5_cover_art.jpeg", genres: ["Sports", "Fighting"], accent: "#991B1B", platforms: ["PlayStation 5", "Xbox Series X|S"] },
  { slug: "alan-wake-2", title: "Alan Wake 2", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/ed/Alan_Wake_2_box_art.jpg", genres: ["Horror", "Survival", "Adventure"], accent: "#475569", platforms: ["PlayStation 5", "Xbox Series X|S", "PC"] },
  { slug: "metal-gear-solid", title: "Metal Gear Solid", year: 1998, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/33/Metal_Gear_Solid_cover_art.png", genres: ["Stealth", "Action", "Adventure"], accent: "#0F766E", platforms: ["PlayStation 1", "PlayStation 5", "Nintendo Switch"] },
  { slug: "metal-gear-solid-2", title: "Metal Gear Solid 2: Sons of Liberty", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6a/Metalgear2boxart.jpg", genres: ["Stealth", "Action"], accent: "#0369A1", platforms: ["PlayStation 2", "PlayStation 5", "Nintendo Switch"] },
  { slug: "metal-gear-solid-3", title: "Metal Gear Solid 3: Snake Eater", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b3/Mgs3box.jpg", genres: ["Stealth", "Action", "Survival"], accent: "#15803D", platforms: ["PlayStation 2", "PlayStation 5", "Nintendo Switch"] },
  { slug: "metal-gear-solid-4", title: "Metal Gear Solid 4: Guns of the Patriots", year: 2008, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4b/Mgs4us_cover_small.jpg", genres: ["Stealth", "Action", "Shooter"], accent: "#64748B", platforms: ["PlayStation 3"], aliases: ["MGS4"] },
  { slug: "final-fantasy-tactics", title: "Final Fantasy Tactics", year: 1997, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4b/Fftbox.jpg", genres: ["Tactics", "JRPG", "Strategy"], accent: "#B45309", platforms: ["PlayStation 1", "PSP"] },
  { slug: "xenogears", title: "Xenogears", year: 1998, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6f/Xenogears_box.jpg", genres: ["JRPG", "RPG"], accent: "#1E40AF", platforms: ["PlayStation 1"] },
  { slug: "vagrant-story", title: "Vagrant Story", year: 2000, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a3/Vagrantstorybox.jpg", genres: ["RPG", "Action", "Adventure"], accent: "#92400E", platforms: ["PlayStation 1"] },
  { slug: "silent-hill-1999", title: "Silent Hill", year: 1999, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/96/Silent_Hill_video_game_cover.png", genres: ["Horror", "Survival"], accent: "#475569", platforms: ["PlayStation 1"] },
  { slug: "silent-hill-3", title: "Silent Hill 3", year: 2003, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/ca/Sh3_boxart.jpg", genres: ["Horror", "Survival"], accent: "#991B1B", platforms: ["PlayStation 2"] },
  { slug: "castlevania-symphony-of-the-night", title: "Castlevania: Symphony of the Night", year: 1997, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/cf/Castlevania_SOTN_PAL.jpg", genres: ["Metroidvania", "Action", "RPG"], accent: "#7E22CE", platforms: ["PlayStation 1", "PlayStation 4"], aliases: ["SOTN"] },
  { slug: "ape-escape", title: "Ape Escape", year: 1999, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/13/Ape_Escape_Logo.png", genres: ["Platformer", "Adventure"], accent: "#EAB308", platforms: ["PlayStation 1", "PlayStation 5"] },
  { slug: "sly-cooper", title: "Sly Cooper and the Thievius Raccoonus", year: 2002, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/8e/SlyCooper2002cover.jpg", genres: ["Platformer", "Stealth"], accent: "#1D4ED8", platforms: ["PlayStation 2", "PlayStation 5"] },
  { slug: "sly-2-band-of-thieves", title: "Sly 2: Band of Thieves", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b8/Sly_2_-_Band_of_Thieves_Coverart.png", genres: ["Platformer", "Stealth", "Action"], accent: "#2563EB", platforms: ["PlayStation 2", "PlayStation 5"] },
  { slug: "jak-and-daxter", title: "Jak and Daxter: The Precursor Legacy", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/b6/Jak_and_Daxter_-_The_Precursor_Legacy_Coverart.png", genres: ["Platformer", "Adventure"], accent: "#059669", platforms: ["PlayStation 2", "PlayStation 5"] },
  { slug: "ico", title: "ICO", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/40/Ico_cover_-_EU%2BJP.jpg", genres: ["Adventure", "Puzzle"], accent: "#64748B", platforms: ["PlayStation 2", "PlayStation 3"] },
  { slug: "burnout-3-takedown", title: "Burnout 3: Takedown", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/93/Burnout_3_-_Takedown_Coverart.jpg", genres: ["Racing", "Action"], accent: "#EA580C", platforms: ["PlayStation 2", "Xbox"] },
  { slug: "ssx-tricky", title: "SSX Tricky", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/6a/SSX_Tricky.jpg", genres: ["Sports", "Racing"], accent: "#0EA5E9", platforms: ["PlayStation 2", "GameCube"] },
  { slug: "gravity-rush-2", title: "Gravity Rush 2", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/94/Gravity_Rush_2.jpg", genres: ["Action", "Open World", "Adventure"], accent: "#D97706", platforms: ["PlayStation 4", "PlayStation 5"] },
  { slug: "kingdom-hearts-ii", title: "Kingdom Hearts II", year: 2005, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/ed/Kingdom_Hearts_II_%28PS2%29.jpg", genres: ["Action", "JRPG", "RPG"], accent: "#2563EB", platforms: ["PlayStation 2", "PlayStation 4"] },
  { slug: "patapon", title: "Patapon", year: 2007, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/aa/Patapon.jpg", genres: ["Rhythm", "Strategy"], accent: "#EA580C", platforms: ["PSP", "PlayStation 4"] },

  // Retro Nintendo, Sega & Handheld Classics
  { slug: "zelda-ocarina-of-time", title: "The Legend of Zelda: Ocarina of Time", year: 1998, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg", genres: ["Adventure", "Action", "Puzzle"], accent: "#16A34A", platforms: ["Nintendo 64", "Nintendo 3DS"], aliases: ["OOT"] },
  { slug: "zelda-majoras-mask", title: "The Legend of Zelda: Majora's Mask", year: 2000, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/60/The_Legend_of_Zelda_-_Majora%27s_Mask_Box_Art.jpg", genres: ["Adventure", "Puzzle"], accent: "#7C3AED", platforms: ["Nintendo 64", "Nintendo 3DS"] },
  { slug: "zelda-wind-waker", title: "The Legend of Zelda: The Wind Waker", year: 2002, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg", genres: ["Adventure", "Open World"], accent: "#0284C7", platforms: ["GameCube", "Wii U", "Nintendo Switch 2"] },
  { slug: "zelda-twilight-princess", title: "The Legend of Zelda: Twilight Princess", year: 2006, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/0e/The_Legend_of_Zelda_Twilight_Princess_Game_Cover.jpg", genres: ["Adventure", "Action"], accent: "#475569", platforms: ["GameCube", "Wii", "Wii U"] },
  { slug: "zelda-a-link-to-the-past", title: "The Legend of Zelda: A Link to the Past", year: 1991, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg", genres: ["Adventure", "Action"], accent: "#D97706", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "zelda-a-link-between-worlds", title: "The Legend of Zelda: A Link Between Worlds", year: 2013, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1b/The_Legend_of_Zelda_A_Link_Between_Worlds_NA_cover.jpg", genres: ["Adventure", "Puzzle"], accent: "#CA8A04", platforms: ["Nintendo 3DS"] },
  { slug: "zelda-minish-cap", title: "The Legend of Zelda: The Minish Cap", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/0a/TLOZ-_Minish_Cap_NA_Box_art.png", genres: ["Adventure", "Puzzle"], accent: "#16A34A", platforms: ["Game Boy Advance", "Nintendo Switch"] },
  { slug: "super-mario-64", title: "Super Mario 64", year: 1996, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e9/Super_Mario_64.png", genres: ["Platformer", "Adventure"], accent: "#EF4444", platforms: ["Nintendo 64", "Nintendo Switch"], aliases: ["SM64"] },
  { slug: "super-mario-world", title: "Super Mario World", year: 1990, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/32/Super_Mario_World_Coverart.png", genres: ["Platformer", "Action"], accent: "#16A34A", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "super-mario-bros-3", title: "Super Mario Bros. 3", year: 1988, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a5/Super_Mario_Bros._3_coverart.png", genres: ["Platformer"], accent: "#EA580C", platforms: ["NES", "Nintendo Switch"] },
  { slug: "super-mario-galaxy", title: "Super Mario Galaxy", year: 2007, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/76/SuperMarioGalaxy.jpg", genres: ["Platformer", "Adventure"], accent: "#2563EB", platforms: ["Wii", "Nintendo Switch"] },
  { slug: "super-mario-galaxy-2", title: "Super Mario Galaxy 2", year: 2010, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/65/Super_Mario_Galaxy_2_Box_Art.jpg", genres: ["Platformer", "Adventure"], accent: "#0284C7", platforms: ["Wii"] },
  { slug: "super-mario-sunshine", title: "Super Mario Sunshine", year: 2002, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/05/Super_Mario_Sunshine_Box_Art.png", genres: ["Platformer", "Adventure"], accent: "#0EA5E9", platforms: ["GameCube", "Nintendo Switch"] },
  { slug: "super-mario-3d-land", title: "Super Mario 3D Land", year: 2011, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/42/Super-Mario-3D-Land-Logo.jpg", genres: ["Platformer", "Adventure"], accent: "#DC2626", platforms: ["Nintendo 3DS"] },
  { slug: "mario-kart-double-dash", title: "Mario Kart: Double Dash!!", year: 2003, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/78/Mario_Kart_Double_Dash.jpg", genres: ["Racing", "Co-op"], accent: "#EF4444", platforms: ["GameCube"] },
  { slug: "mario-kart-wii", title: "Mario Kart Wii", year: 2008, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/d6/Mario_Kart_Wii.png", genres: ["Racing", "Co-op"], accent: "#0284C7", platforms: ["Wii"] },
  { slug: "luigis-mansion-gc", title: "Luigi's Mansion", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/5e/Lmbox.jpg", genres: ["Adventure", "Puzzle"], accent: "#15803D", platforms: ["GameCube", "Nintendo 3DS"] },
  { slug: "yoshis-island", title: "Super Mario World 2: Yoshi's Island", year: 1995, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9a/Yoshi%27s_Island_%28Super_Mario_World_2%29_box_art.jpg", genres: ["Platformer", "Adventure"], accent: "#65A30D", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "super-metroid", title: "Super Metroid", year: 1994, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e4/Smetroidbox.jpg", genres: ["Metroidvania", "Action"], accent: "#B91C1C", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "metroid-fusion", title: "Metroid Fusion", year: 2002, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/45/Metroid_Fusion_box.jpg", genres: ["Metroidvania", "Action"], accent: "#2563EB", platforms: ["Game Boy Advance", "Nintendo Switch"] },
  { slug: "metroid-zero-mission", title: "Metroid: Zero Mission", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/7d/Metroid_--_Zero_Mission_%28box_art%29.jpg", genres: ["Metroidvania", "Action"], accent: "#EA580C", platforms: ["Game Boy Advance", "Nintendo Switch"] },
  { slug: "earthbound", title: "EarthBound", year: 1994, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1f/EarthBound_Box.jpg", genres: ["JRPG", "RPG", "Adventure"], accent: "#DC2626", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "mother-3", title: "Mother 3", year: 2006, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/ee/Deluxe_package.jpg", genres: ["JRPG", "RPG"], accent: "#B91C1C", platforms: ["Game Boy Advance"] },
  { slug: "golden-sun", title: "Golden Sun", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f8/Golden_Sun_video_game_box_art.jpg", genres: ["JRPG", "RPG", "Puzzle"], accent: "#D97706", platforms: ["Game Boy Advance", "Nintendo Switch"] },
  { slug: "advance-wars", title: "Advance Wars 1+2: Re-Boot Camp", year: 2023, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/71/Advance_Wars_1-2_Re-Boot_Camp.jpg", genres: ["Tactics", "Strategy"], accent: "#EF4444", platforms: ["Nintendo Switch"] },
  { slug: "pokemon-red-blue", title: "Pokémon Red & Blue", year: 1996, coverUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/a/af/Pok%C3%A9mon_Red_and_Blue_cover_art.webp/500px-Pok%C3%A9mon_Red_and_Blue_cover_art.webp", genres: ["JRPG", "RPG"], accent: "#DC2626", platforms: ["Game Boy"] },
  { slug: "pokemon-gold-silver", title: "Pokémon Gold & Silver", year: 1999, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4c/Pok%C3%A9mon_box_art_-_Gold_Version.png", genres: ["JRPG", "RPG"], accent: "#D97706", platforms: ["Game Boy Color"] },
  { slug: "pokemon-emerald", title: "Pokémon Emerald", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f7/PokemonEmeraldBox.jpg", genres: ["JRPG", "RPG"], accent: "#059669", platforms: ["Game Boy Advance"] },
  { slug: "pokemon-firered-leafgreen", title: "Pokémon FireRed & LeafGreen", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a7/Pokemon_LeafGreen_box.jpg", genres: ["JRPG", "RPG"], accent: "#EA580C", platforms: ["Game Boy Advance"] },
  { slug: "pokemon-heartgold-soulsilver", title: "Pokémon HeartGold & SoulSilver", year: 2009, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/cb/PokemonHGSSBox.jpg", genres: ["JRPG", "RPG"], accent: "#D97706", platforms: ["Nintendo DS"], aliases: ["HGSS"] },
  { slug: "pokemon-platinum", title: "Pokémon Platinum", year: 2008, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/ca/Pokemon_Platinum.png", genres: ["JRPG", "RPG"], accent: "#64748B", platforms: ["Nintendo DS"] },
  { slug: "pokemon-black-2-white-2", title: "Pokémon Black 2 & White 2", year: 2012, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/dd/Pokemon_White_2.png", genres: ["JRPG", "RPG"], accent: "#334155", platforms: ["Nintendo DS"], aliases: ["B2W2"] },
  { slug: "pokemon-x-y", title: "Pokémon X & Y", year: 2013, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/dc/Pokemon_X_and_Y_box_art.jpg", genres: ["JRPG", "RPG"], accent: "#2563EB", platforms: ["Nintendo 3DS"] },
  { slug: "pokemon-sun-moon", title: "Pokémon Sun & Moon", year: 2016, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/ba/Pokemon_Sun_Boxart.jpg", genres: ["JRPG", "RPG"], accent: "#F59E0B", platforms: ["Nintendo 3DS"] },
  { slug: "fire-emblem-awakening", title: "Fire Emblem Awakening", year: 2012, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/44/Fire_Emblem_Awakening_box_art.png", genres: ["Tactics", "JRPG", "Strategy"], accent: "#2563EB", platforms: ["Nintendo 3DS"] },
  { slug: "kid-icarus-uprising", title: "Kid Icarus: Uprising", year: 2012, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/97/Kid_Icarus-Uprising_logo.jpg", genres: ["Action", "Shooter", "Adventure"], accent: "#0EA5E9", platforms: ["Nintendo 3DS"] },
  { slug: "kirby-planet-robobot", title: "Kirby: Planet Robobot", year: 2016, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/d6/Robobotboxart.png", genres: ["Platformer", "Action"], accent: "#EC4899", platforms: ["Nintendo 3DS"] },
  { slug: "shin-megami-tensei-iv", title: "Shin Megami Tensei IV", year: 2013, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f0/Shin_Megami_Tensei_IV.jpg", genres: ["JRPG", "RPG"], accent: "#475569", platforms: ["Nintendo 3DS"], aliases: ["SMT 4", "SMT IV"] },
  { slug: "bravely-default", title: "Bravely Default", year: 2012, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/be/BDFF_Logo.jpg", genres: ["JRPG", "RPG"], accent: "#B45309", platforms: ["Nintendo 3DS", "Nintendo Switch 2"] },
  { slug: "animal-crossing-new-leaf", title: "Animal Crossing: New Leaf", year: 2012, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/04/AnimalCrossingNewLeafNABoxart.jpg", genres: ["Cozy", "Simulation"], accent: "#10B981", platforms: ["Nintendo 3DS"] },
  { slug: "monster-hunter-4-ultimate", title: "Monster Hunter 4 Ultimate", year: 2014, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/39/Monster-Hunter_4Boxart.png", genres: ["Action", "RPG", "Co-op"], accent: "#B45309", platforms: ["Nintendo 3DS"] },
  { slug: "monster-hunter-generations-ultimate", title: "Monster Hunter Generations Ultimate", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/23/Monster_hunter_generations_cover_art.jpg", genres: ["Action", "RPG", "Co-op"], accent: "#DC2626", platforms: ["Nintendo Switch"] },
  { slug: "chrono-cross", title: "Chrono Cross: The Radical Dreamers Edition", year: 1999, coverUrl: steamCover(1133760), genres: ["JRPG", "RPG"] },
  { slug: "donkey-kong-country-2", title: "Donkey Kong Country 2: Diddy's Kong Quest", year: 1995, coverUrl: "https://upload.wikimedia.org/wikipedia/en/c/c3/DK_Country_2.jpg", genres: ["Platformer", "Action"], accent: "#B45309", platforms: ["SNES", "Nintendo Switch"] },
  { slug: "star-fox-64", title: "Star Fox 64", year: 1997, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/63/StarFox64_N64_Game_Box.jpg", genres: ["Shooter", "Action"], accent: "#0284C7", platforms: ["Nintendo 64", "Nintendo 3DS"] },
  { slug: "goldeneye-007", title: "GoldenEye 007", year: 1997, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/13/GoldenEye_007_N64_cover.jpg", genres: ["Shooter", "Stealth"], accent: "#CA8A04", platforms: ["Nintendo 64", "Nintendo Switch", "Xbox Series X|S"] },
  { slug: "banjo-kazooie", title: "Banjo-Kazooie", year: 1998, coverUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Banjo_Kazooie_logo.png/500px-Banjo_Kazooie_logo.png", genres: ["Platformer", "Adventure"], accent: "#D97706", platforms: ["Nintendo 64", "Xbox Series X|S", "Nintendo Switch"] },
  { slug: "conkers-bad-fur-day", title: "Conker's Bad Fur Day", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/99/Conkersbfdbox.jpg", genres: ["Platformer", "Action", "Adventure"], accent: "#EA580C", platforms: ["Nintendo 64", "Xbox Series X|S"] },
  { slug: "f-zero-gx", title: "F-Zero GX", year: 2003, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/66/F-Zero_GX_box_artwork.png", genres: ["Racing", "Action"], accent: "#1D4ED8", platforms: ["GameCube", "Nintendo Switch 2"] },
  { slug: "eternal-darkness", title: "Eternal Darkness: Sanity's Requiem", year: 2002, coverUrl: "https://upload.wikimedia.org/wikipedia/en/8/8d/Eternal_Darkness_box.jpg", genres: ["Horror", "Adventure"], accent: "#334155", platforms: ["GameCube"] },
  { slug: "super-smash-bros-melee", title: "Super Smash Bros. Melee", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/75/Super_Smash_Bros_Melee_box_art.png", genres: ["Fighting", "Action"], accent: "#DC2626", platforms: ["GameCube"] },
  { slug: "sonic-the-hedgehog-2", title: "Sonic the Hedgehog 2", year: 1992, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/0c/Sonic_2_US_Cover.jpg", genres: ["Platformer", "Action"], accent: "#2563EB", platforms: ["Sega Genesis"] },
  { slug: "sonic-adventure-2", title: "Sonic Adventure 2", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/99/Sonic_Adventure_2_cover.png", genres: ["Platformer", "Action"], accent: "#1D4ED8", platforms: ["Dreamcast", "GameCube"] },
  { slug: "streets-of-rage-4", title: "Streets of Rage 4", year: 2020, coverUrl: steamCover(985890), genres: ["Action", "Fighting", "Co-op"] },
  { slug: "jet-set-radio", title: "Jet Set Radio", year: 2000, coverUrl: "https://upload.wikimedia.org/wikipedia/en/7/7b/Jetsetradiopalboxart.jpg", genres: ["Action", "Sports", "Rhythm"], accent: "#65A30D", platforms: ["Dreamcast"] },
  { slug: "shenmue", title: "Shenmue I & II", year: 1999, coverUrl: steamCover(758330), genres: ["Adventure", "Open World"] },
  { slug: "crazy-taxi", title: "Crazy Taxi", year: 1999, coverUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/1/1d/Crazy_Taxi_logo.png/500px-Crazy_Taxi_logo.png", genres: ["Racing", "Action"], accent: "#EAB308", platforms: ["Dreamcast"] },
  { slug: "skies-of-arcadia", title: "Skies of Arcadia Legends", year: 2000, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/65/ArcadiaDC.png", genres: ["JRPG", "RPG", "Adventure"], accent: "#0EA5E9", platforms: ["Dreamcast", "GameCube"] },
  { slug: "castlevania-aria-of-sorrow", title: "Castlevania: Aria of Sorrow", year: 2003, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/ab/AriaofSorrowCover.jpg", genres: ["Metroidvania", "Action", "RPG"], accent: "#4F46E5", platforms: ["Game Boy Advance"] },
  { slug: "mario-and-luigi-superstar-saga", title: "Mario & Luigi: Superstar Saga", year: 2003, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/63/MarioAndLuigiSuperstarSagaGBACoverArtUS.jpg", genres: ["JRPG", "RPG", "Adventure"], accent: "#EF4444", platforms: ["Game Boy Advance", "Nintendo Switch"] },
  { slug: "wario-land-4", title: "Wario Land 4", year: 2001, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/9a/Wario_Land_4_NA_Box_Art.png", genres: ["Platformer", "Action"], accent: "#CA8A04", platforms: ["Game Boy Advance"] },
  { slug: "the-world-ends-with-you", title: "The World Ends with You", year: 2007, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/fb/The_World_Ends_With_You.jpg", genres: ["JRPG", "Action", "RPG"], accent: "#9333EA", platforms: ["Nintendo DS", "Nintendo Switch"], aliases: ["TWEWY"] },
  { slug: "professor-layton-curious-village", title: "Professor Layton and the Curious Village", year: 2007, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1b/Professor_Layton_and_the_Curious_Village_NA_Boxart.JPG", genres: ["Puzzle", "Adventure"], accent: "#92400E", platforms: ["Nintendo DS", "Mobile"] },
  { slug: "rhythm-heaven-fever", title: "Rhythm Heaven Fever", year: 2011, coverUrl: "https://upload.wikimedia.org/wikipedia/en/b/bb/Rhythm-heaven-fever.jpg", genres: ["Rhythm", "Cozy"], accent: "#EC4899", platforms: ["Wii"] },

  // Xbox, Sandbox & Mobile Classics
  { slug: "minecraft", title: "Minecraft", year: 2011, coverUrl: null, genres: ["Survival", "Open World", "Simulation", "Co-op"], accent: "#16A34A", platforms: ["PC", "Nintendo Switch", "PlayStation 5", "Xbox Series X|S", "Mobile"] },
  { slug: "halo-5-guardians", title: "Halo 5: Guardians", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/68/Halo_Guardians.png", genres: ["Shooter", "Action", "Co-op"], accent: "#0284C7", platforms: ["Xbox One", "Xbox Series X|S"] },
  { slug: "rare-replay", title: "Rare Replay", year: 2015, coverUrl: "https://upload.wikimedia.org/wikipedia/en/5/51/Rare_replay.jpg", genres: ["Platformer", "Adventure", "Action"], accent: "#CA8A04", platforms: ["Xbox One", "Xbox Series X|S"] },
  { slug: "fable-ii", title: "Fable II", year: 2008, coverUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Fable_II_cover_%28cropped%29.png", genres: ["RPG", "Adventure", "Open World"], accent: "#16A34A", platforms: ["Xbox 360", "Xbox Series X|S"] },
  { slug: "gears-of-war-2", title: "Gears of War 2", year: 2008, coverUrl: "https://upload.wikimedia.org/wikipedia/en/e/e0/Gears_of_War_2_Game_Cover.jpg", genres: ["Shooter", "Action", "Co-op"], accent: "#991B1B", platforms: ["Xbox 360", "Xbox Series X|S"] },
  { slug: "gears-of-war-3", title: "Gears of War 3", year: 2011, coverUrl: "https://upload.wikimedia.org/wikipedia/en/d/dc/Gears_of_War_3_box_artwork.png", genres: ["Shooter", "Action", "Co-op"], accent: "#B91C1C", platforms: ["Xbox 360", "Xbox Series X|S"] },
  { slug: "blue-dragon", title: "Blue Dragon", year: 2006, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f7/Blue_Dragon_Box_Art.jpeg", genres: ["JRPG", "RPG"], accent: "#2563EB", platforms: ["Xbox 360", "Xbox Series X|S"] },
  { slug: "viva-pinata", title: "Viva Piñata", year: 2006, coverUrl: "https://upload.wikimedia.org/wikipedia/en/a/a6/Viva_Pi%C3%B1ata_logo.gif", genres: ["Cozy", "Simulation"], accent: "#EC4899", platforms: ["Xbox 360", "Xbox Series X|S"], aliases: ["Viva Pinata"] },
  { slug: "gears-5", title: "Gears 5", year: 2019, coverUrl: steamCover(1097840), genres: ["Shooter", "Action", "Co-op"] },
  { slug: "sunset-overdrive", title: "Sunset Overdrive", year: 2014, coverUrl: steamCover(847370), genres: ["Action", "Open World", "Shooter"] },
  { slug: "fable-anniversary", title: "Fable Anniversary", year: 2014, coverUrl: steamCover(288470), genres: ["RPG", "Adventure"] },
  { slug: "lost-odyssey", title: "Lost Odyssey", year: 2007, coverUrl: "https://upload.wikimedia.org/wikipedia/en/0/09/Lost_Odyssey_cover.jpg", genres: ["JRPG", "RPG"], accent: "#1E40AF", platforms: ["Xbox 360", "Xbox Series X|S"] },
  { slug: "monument-valley", title: "Monument Valley", year: 2014, coverUrl: "https://upload.wikimedia.org/wikipedia/en/1/1a/Monument_Valley_icon_unrounded.jpg", genres: ["Puzzle", "Cozy", "Indie"], accent: "#0D9488", platforms: ["Mobile"] },
  { slug: "monument-valley-2", title: "Monument Valley 2", year: 2017, coverUrl: "https://upload.wikimedia.org/wikipedia/en/3/34/Monument_valley_2_icon.jpg", genres: ["Puzzle", "Cozy", "Indie"], accent: "#E11D48", platforms: ["Mobile"] },
  { slug: "monument-valley-3", title: "Monument Valley 3", year: 2024, coverUrl: null, genres: ["Puzzle", "Cozy", "Indie"], accent: "#0EA5E9", platforms: ["Mobile"] },
  { slug: "genshin-impact", title: "Genshin Impact", year: 2020, coverUrl: null, genres: ["RPG", "Open World", "Action"], accent: "#0EA5E9", platforms: ["PlayStation 5", "Xbox Series X|S", "Mobile", "PC"] },
  { slug: "honkai-star-rail", title: "Honkai: Star Rail", year: 2023, coverUrl: null, genres: ["JRPG", "RPG", "Strategy"], accent: "#6366F1", platforms: ["PlayStation 5", "Mobile", "PC"] },
  { slug: "zenless-zone-zero", title: "Zenless Zone Zero", year: 2024, coverUrl: null, genres: ["Action", "RPG"], accent: "#F59E0B", platforms: ["PlayStation 5", "Mobile", "PC"], aliases: ["ZZZ"] },
  { slug: "pokemon-tcg-pocket", title: "Pokémon TCG Pocket", year: 2024, coverUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Pokemon_TCG_Pocket_logo.png/500px-Pokemon_TCG_Pocket_logo.png", genres: ["Deckbuilder", "Cozy"], accent: "#2563EB", platforms: ["Mobile"] },
  { slug: "florence", title: "Florence", year: 2018, coverUrl: steamCover(1102130), genres: ["Adventure", "Cozy", "Indie"] },
  { slug: "threes", title: "Threes!", year: 2014, coverUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Threes%21_app_icon.png/500px-Threes%21_app_icon.png", genres: ["Puzzle", "Indie"], accent: "#EC4899", platforms: ["Mobile"] },
  { slug: "altos-odyssey", title: "Alto's Odyssey", year: 2018, coverUrl: "https://upload.wikimedia.org/wikipedia/en/4/4c/Alto%27s_Odyssey_cover.png", genres: ["Cozy", "Sports", "Indie"], accent: "#EA580C", platforms: ["Mobile"] },
  { slug: "fantasian-neo-dimension", title: "FANTASIAN Neo Dimension", year: 2024, coverUrl: steamCover(2844850), genres: ["JRPG", "RPG"] },
  { slug: "fortnite", title: "Fortnite", year: 2017, coverUrl: null, genres: ["Shooter", "Action", "Co-op"], accent: "#7C3AED", platforms: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch", "PC", "Mobile"] },
  { slug: "world-of-warcraft", title: "World of Warcraft", year: 2004, coverUrl: "https://upload.wikimedia.org/wikipedia/en/6/65/World_of_Warcraft.png", genres: ["RPG", "Open World", "Co-op"], accent: "#1D4ED8", platforms: ["PC"] },
  { slug: "overwatch-2", title: "Overwatch 2", year: 2022, coverUrl: steamCover(2357570), genres: ["Shooter", "Action", "Co-op"] },
  { slug: "valorant", title: "VALORANT", year: 2020, coverUrl: null, genres: ["Shooter", "Tactics"], accent: "#E11D48", platforms: ["PC", "PlayStation 5", "Xbox Series X|S"] },
  { slug: "league-of-legends", title: "League of Legends", year: 2009, coverUrl: null, genres: ["Strategy", "Action", "Co-op"], accent: "#0369A1", platforms: ["PC"] },
  { slug: "hearthstone", title: "Hearthstone", year: 2014, coverUrl: "https://upload.wikimedia.org/wikipedia/en/f/f2/Hearthstone_2016_logo.png", genres: ["Deckbuilder", "Strategy"], accent: "#D97706", platforms: ["PC", "Mobile"] },
  { slug: "starcraft-ii", title: "StarCraft II", year: 2010, coverUrl: "https://upload.wikimedia.org/wikipedia/en/9/90/StarCraft_II_Logo.webp", genres: ["Strategy"], accent: "#0284C7", platforms: ["PC"] },
];

export const CATALOG_COUNT = GAME_CATALOG.length;

function foldDiacritics(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function normalizeCoverLookupKey(value: string): string {
  return foldDiacritics(value).replace(/[^a-z0-9]+/g, "");
}

const COVER_BY_SLUG = new Map<string, string>();
const COVER_BY_TITLE = new Map<string, string>();

for (const game of GAME_CATALOG) {
  if (game.coverUrl) {
    COVER_BY_SLUG.set(game.slug, game.coverUrl);
    COVER_BY_TITLE.set(normalizeCoverLookupKey(game.title), game.coverUrl);
  }
}

export function resolveCatalogCover(
  coverUrl: string | null | undefined,
  title: string,
  catalogSlug?: string | null,
): string | null {
  if (coverUrl && coverUrl.trim().length > 0) return coverUrl;
  if (catalogSlug) {
    const bySlug = COVER_BY_SLUG.get(catalogSlug.trim().toLowerCase());
    if (bySlug) return bySlug;
  }
  const byTitle = COVER_BY_TITLE.get(normalizeCoverLookupKey(title));
  return byTitle ?? null;
}

const CATALOG_PLATFORM_MAP: Record<string, string[]> = {
  "Nintendo Switch 2": ["Nintendo Switch 2"],
  "Nintendo Switch": ["Nintendo Switch", "Nintendo Switch 2"],
  "PlayStation 5": ["PlayStation 5"],
  "PlayStation 4": ["PlayStation 4", "PlayStation 5"],
  "PlayStation 3": ["PlayStation 3"],
  "PlayStation 2": ["PlayStation 2"],
  "PlayStation 1": ["PS1 / PSP / Vita"],
  PSP: ["PS1 / PSP / Vita"],
  "Xbox Series X|S": ["Xbox Series X|S"],
  "Xbox One": ["Xbox One", "Xbox Series X|S"],
  "Xbox 360": ["Xbox 360"],
  Xbox: ["Xbox 360", "Xbox Series X|S"],
  PC: ["PC", "Steam Deck", "ROG Ally / Handheld PC"],
  "Steam Deck": ["Steam Deck", "PC", "ROG Ally / Handheld PC"],
  "ROG Ally / Handheld PC": ["ROG Ally / Handheld PC", "PC", "Steam Deck"],
  Mobile: ["Mobile"],
  "Nintendo 3DS": ["Nintendo 3DS"],
  "Nintendo DS": ["Nintendo DS", "Nintendo 3DS"],
  "Game Boy Advance": ["Game Boy Advance"],
  "Game Boy Color": ["Game Boy Advance"],
  "Game Boy": ["Game Boy Advance"],
  GameCube: ["GameCube"],
  "Nintendo 64": ["Nintendo 64"],
  Wii: ["Wii / Wii U"],
  "Wii U": ["Wii / Wii U"],
  SNES: ["SNES / NES"],
  NES: ["SNES / NES"],
  "Sega Genesis": ["Sega Genesis / Dreamcast"],
  Dreamcast: ["Sega Genesis / Dreamcast"],
};

const PC_HANDHELD_PLATFORMS = ["PC", "Steam Deck", "ROG Ally / Handheld PC"];

const PC_ONLY_SLUGS = new Set([
  "half-life-2",
  "half-life-alyx",
  "dota-2",
  "counter-strike-2",
  "team-fortress-2",
  "factorio",
  "rimworld",
  "dwarf-fortress",
  "caves-of-qud",
  "manor-lords",
  "frostpunk-2",
  "tactical-breach-wizards",
  "ufo-50",
  "satisfactory",
  "lethal-company",
  "enshrouded",
  "project-zomboid",
  "valheim",
  "kenshi",
  "barotrauma",
  "ftl-faster-than-light",
  "kerbal-space-program",
  "oxygen-not-included",
  "against-the-storm",
  "europa-universalis-iv",
  "crusader-kings-iii",
  "hearts-of-iron-iv",
  "total-war-warhammer-iii",
  "age-of-empires-ii-definitive",
  "age-of-empires-iv",
  "mount-and-blade-ii-bannerlord",
  "tiny-glade",
  "fields-of-mistria",
  "mouthwashing",
  "black-mesa",
  "ultrakill",
  "cruelty-squad",
  "fear-and-hunger",
  "starsector",
  "grim-dawn",
  "pillars-of-eternity-ii",
]);

const PLAYSTATION_PC_SLUGS = new Set([
  "god-of-war",
  "god-of-war-ragnarok",
  "ghost-of-tsushima",
  "marvels-spider-man-remastered",
  "marvels-spider-man-miles-morales",
  "marvels-spider-man-2",
  "horizon-zero-dawn",
  "horizon-forbidden-west",
  "the-last-of-us-part-i",
  "the-last-of-us-part-ii",
  "helldivers-2",
  "returnal",
  "ratchet-and-clank-rift-apart",
  "uncharted-legacy-of-thieves",
  "days-gone",
  "sackboy-a-big-adventure",
  "final-fantasy-vii-rebirth",
  "silent-hill-2",
]);

const XBOX_PC_SLUGS = new Set([
  "avowed",
  "south-of-midnight",
  "starfield",
  "halo-master-chief-collection",
  "halo-infinite",
  "forza-horizon-5",
  "gears-5",
  "sunset-overdrive",
  "fable-anniversary",
  "senua-saga-hellblade-ii",
  "quantum-break",
  "grounded",
  "pentiment",
  "sea-of-thieves",
]);

const SWITCH_FRIENDLY_GENRES = new Set([
  "Indie",
  "Cozy",
  "Puzzle",
  "Platformer",
  "Metroidvania",
  "Roguelike",
  "JRPG",
  "Visual Novel",
  "Deckbuilder",
  "Rhythm",
  "Tactics",
]);

/**
 * Returns canonical PlayQueue platform names that can play the given catalog game.
 * Native platforms appear first, followed by backward-compatible / handheld-PC equivalents.
 */
export function getCatalogGamePlatforms(game: CatalogGame): string[] {
  if (game.platforms && game.platforms.length > 0) {
    const primary: string[] = [];
    const secondary: string[] = [];
    const seen = new Set<string>();

    for (const raw of game.platforms) {
      const mapped = CATALOG_PLATFORM_MAP[raw] ?? [raw];
      mapped.forEach((platformName, idx) => {
        if (seen.has(platformName)) return;
        seen.add(platformName);
        if (idx === 0) primary.push(platformName);
        else secondary.push(platformName);
      });
    }
    return [...primary, ...secondary];
  }

  // Steam-sourced multiplatform entries without explicit platform metadata
  if (PC_ONLY_SLUGS.has(game.slug)) {
    return [...PC_HANDHELD_PLATFORMS];
  }
  if (PLAYSTATION_PC_SLUGS.has(game.slug)) {
    return ["PlayStation 5", "PlayStation 4", ...PC_HANDHELD_PLATFORMS];
  }
  if (XBOX_PC_SLUGS.has(game.slug)) {
    return ["Xbox Series X|S", "Xbox One", ...PC_HANDHELD_PLATFORMS];
  }

  const platforms = [
    ...PC_HANDHELD_PLATFORMS,
    "PlayStation 5",
    "PlayStation 4",
    "Xbox Series X|S",
    "Xbox One",
  ];
  if (game.genres.some((g) => SWITCH_FRIENDLY_GENRES.has(g))) {
    platforms.push("Nintendo Switch", "Nintendo Switch 2");
  }
  return platforms;
}

/**
 * Returns the subset of the user's active platforms that can play the catalog game,
 * ordered with native/exact platform matches first.
 */
export function getMatchingActivePlatforms(
  game: CatalogGame,
  activePlatforms: string[],
): string[] {
  if (activePlatforms.length === 0) return [];
  const activeSet = new Set(activePlatforms);
  const supported = getCatalogGamePlatforms(game);
  return supported.filter((p) => activeSet.has(p));
}

export type DiscoverySuggestion = {
  game: CatalogGame;
  matchingPlatforms: string[];
  recommendedPlatform: string;
  tasteScore: number;
};

type MinimalLibraryEntry = {
  title: string;
  catalogSlug?: string | null;
  status: string;
  rating?: number | null;
  genres: string[];
};

const GAME_BY_SLUG = new Map<string, CatalogGame>();
for (const game of GAME_CATALOG) {
  GAME_BY_SLUG.set(game.slug.toLowerCase(), game);
}

export function getCatalogGameBySlug(slug: string): CatalogGame | undefined {
  return GAME_BY_SLUG.get(slug.trim().toLowerCase());
}

export function getDiscoveryCatalogPool(params: {
  libraryGames: MinimalLibraryEntry[];
  activePlatforms: string[];
  notInterestedSlugs?: string[];
  filterPlatform?: string;
  filterGenre?: string;
}): DiscoverySuggestion[] {
  const {
    libraryGames,
    activePlatforms,
    notInterestedSlugs = [],
    filterPlatform = "All",
    filterGenre = "All",
  } = params;

  const ownedSlugs = new Set<string>();
  const ownedTitleKeys = new Set<string>();
  const dismissedSlugs = new Set<string>(
    notInterestedSlugs.map((slug) => slug.trim().toLowerCase()),
  );
  const genreWeights = new Map<string, number>();

  for (const entry of libraryGames) {
    if (entry.catalogSlug) {
      ownedSlugs.add(entry.catalogSlug.trim().toLowerCase());
    }
    ownedTitleKeys.add(normalizeCoverLookupKey(entry.title));

    const weight =
      entry.rating && entry.rating >= 4
        ? 3
        : entry.status === "Completed" || entry.status === "Currently Playing"
          ? 1.5
          : 0.5;
    for (const genre of entry.genres) {
      genreWeights.set(genre, (genreWeights.get(genre) ?? 0) + weight);
    }
  }

  const targetPlatforms =
    filterPlatform !== "All" ? [filterPlatform] : activePlatforms;

  if (targetPlatforms.length === 0) return [];

  const results: DiscoverySuggestion[] = [];

  for (const game of GAME_CATALOG) {
    const slugLower = game.slug.toLowerCase();
    // Exclude any game marked Not Interested or already tracked in the user's library
    if (dismissedSlugs.has(slugLower)) continue;
    if (ownedSlugs.has(slugLower)) continue;
    if (ownedTitleKeys.has(normalizeCoverLookupKey(game.title))) continue;
    if (
      game.aliases &&
      game.aliases.some((alias) => ownedTitleKeys.has(normalizeCoverLookupKey(alias)))
    ) {
      continue;
    }

    if (filterGenre !== "All" && !game.genres.includes(filterGenre)) {
      continue;
    }

    const matchingPlatforms = getMatchingActivePlatforms(game, targetPlatforms);
    if (matchingPlatforms.length === 0) continue;

    // Prefer native/explicit platform matches and taste-aligned genres
    let tasteScore = 0;
    for (const genre of game.genres) {
      tasteScore += genreWeights.get(genre) ?? 0;
    }
    if (game.coverUrl) tasteScore += 1;

    results.push({
      game,
      matchingPlatforms,
      recommendedPlatform: matchingPlatforms[0],
      tasteScore,
    });
  }

  return results;
}

const PLATFORM_SEARCH_ALIASES: Record<string, string> = {
  "nintendo switch 2": "switch 2 ns2",
  "nintendo switch": "switch ns",
  "playstation 5": "ps5",
  "playstation 4": "ps4",
  "playstation 3": "ps3",
  "playstation 2": "ps2",
  "playstation 1": "ps1 psx",
  "xbox series x|s": "xbox series xsx xss",
  "xbox one": "xbone xb1",
  "xbox 360": "x360",
  "nintendo 3ds": "3ds",
  "nintendo ds": "ds nds",
  "game boy advance": "gba",
  "game boy color": "gbc",
  "game boy": "gb",
  gamecube: "gc gcn",
  "nintendo 64": "n64",
};

function buildPlatformSearchText(platforms?: string[]): string {
  if (!platforms || platforms.length === 0) return "";
  return platforms
    .map((p) => {
      const lower = foldDiacritics(p);
      const alias = PLATFORM_SEARCH_ALIASES[lower];
      return alias ? `${lower} ${alias}` : lower;
    })
    .join(" ");
}

export function searchLocalCatalog(
  query: string,
  limit = 28,
  genreFilter?: string,
): CatalogGame[] {
  const trimmed = foldDiacritics(query.trim());
  const activeGenre = genreFilter && genreFilter !== "All" ? genreFilter.toLowerCase() : null;

  const pool = activeGenre
    ? GAME_CATALOG.filter((g) =>
        g.genres.some((genre) => genre.toLowerCase() === activeGenre),
      )
    : GAME_CATALOG;

  if (!trimmed) {
    return pool.slice(0, limit);
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const scored: Array<{ game: CatalogGame; score: number }> = [];
  for (const game of pool) {
    const titleLower = foldDiacritics(game.title);
    const aliasList = (game.aliases ?? []).map(foldDiacritics);
    const platformStr = buildPlatformSearchText(game.platforms);
    const genreStr = foldDiacritics(game.genres.join(" "));
    const yearStr = String(game.year);
    let score = 0;

    if (titleLower === trimmed || aliasList.includes(trimmed)) score += 110;
    else if (
      titleLower.startsWith(trimmed) ||
      aliasList.some((a) => a.startsWith(trimmed))
    ) {
      score += 65;
    } else if (
      titleLower.includes(trimmed) ||
      aliasList.some((a) => a.includes(trimmed))
    ) {
      score += 45;
    }

    if (platformStr && platformStr.includes(trimmed)) {
      score += 30;
    }

    let allTokensMatched = true;
    for (const token of tokens) {
      if (titleLower.includes(token) || aliasList.some((a) => a.includes(token))) {
        score += 15;
      } else if (platformStr.includes(token)) {
        score += 10;
      } else if (genreStr.includes(token)) {
        score += 8;
      } else if (yearStr === token) {
        score += 10;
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

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.game.year - a.game.year ||
      a.game.title.localeCompare(b.game.title),
  );
  return scored.slice(0, limit).map((item) => item.game);
}
