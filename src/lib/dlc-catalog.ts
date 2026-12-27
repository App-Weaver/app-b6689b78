export type CatalogDlc = {
  slug: string;
  title: string;
  baseGameSlug: string;
  baseGameTitle: string;
  year: number;
  type: "Expansion" | "Story DLC" | "Season Pass" | "Content Pack";
};

export const DLC_CATALOG: CatalogDlc[] = [
  // FromSoftware & Soulslikes
  { slug: "elden-ring-shadow-of-the-erdtree", title: "Shadow of the Erdtree", baseGameSlug: "elden-ring", baseGameTitle: "Elden Ring", year: 2024, type: "Expansion" },
  { slug: "dark-souls-iii-ashes-of-ariandel", title: "Ashes of Ariandel", baseGameSlug: "dark-souls-iii", baseGameTitle: "Dark Souls III", year: 2016, type: "Story DLC" },
  { slug: "dark-souls-iii-the-ringed-city", title: "The Ringed City", baseGameSlug: "dark-souls-iii", baseGameTitle: "Dark Souls III", year: 2017, type: "Expansion" },
  { slug: "dark-souls-artorias-of-the-abyss", title: "Artorias of the Abyss", baseGameSlug: "dark-souls-remastered", baseGameTitle: "Dark Souls: Remastered", year: 2012, type: "Expansion" },
  { slug: "bloodborne-the-old-hunters", title: "The Old Hunters", baseGameSlug: "bloodborne", baseGameTitle: "Bloodborne", year: 2015, type: "Expansion" },
  { slug: "lies-of-p-overture", title: "Overture", baseGameSlug: "lies-of-p", baseGameTitle: "Lies of P", year: 2025, type: "Expansion" },
  { slug: "remnant-ii-the-awakened-king", title: "The Awakened King", baseGameSlug: "remnant-ii", baseGameTitle: "Remnant II", year: 2023, type: "Story DLC" },
  { slug: "remnant-ii-the-forgotten-kingdom", title: "The Forgotten Kingdom", baseGameSlug: "remnant-ii", baseGameTitle: "Remnant II", year: 2024, type: "Story DLC" },
  { slug: "remnant-ii-the-dark-horizon", title: "The Dark Horizon", baseGameSlug: "remnant-ii", baseGameTitle: "Remnant II", year: 2024, type: "Story DLC" },
  { slug: "blasphemous-2-mea-culpa", title: "Mea Culpa", baseGameSlug: "blasphemous-2", baseGameTitle: "Blasphemous 2", year: 2024, type: "Expansion" },

  // Major Open World & Action RPG Expansions
  { slug: "cyberpunk-2077-phantom-liberty", title: "Phantom Liberty", baseGameSlug: "cyberpunk-2077", baseGameTitle: "Cyberpunk 2077", year: 2023, type: "Expansion" },
  { slug: "witcher-3-hearts-of-stone", title: "Hearts of Stone", baseGameSlug: "the-witcher-3", baseGameTitle: "The Witcher 3: Wild Hunt", year: 2015, type: "Expansion" },
  { slug: "witcher-3-blood-and-wine", title: "Blood and Wine", baseGameSlug: "the-witcher-3", baseGameTitle: "The Witcher 3: Wild Hunt", year: 2016, type: "Expansion" },
  { slug: "horizon-zero-dawn-the-frozen-wilds", title: "The Frozen Wilds", baseGameSlug: "horizon-zero-dawn", baseGameTitle: "Horizon Zero Dawn", year: 2017, type: "Expansion" },
  { slug: "horizon-forbidden-west-burning-shores", title: "Burning Shores", baseGameSlug: "horizon-forbidden-west", baseGameTitle: "Horizon Forbidden West", year: 2023, type: "Expansion" },
  { slug: "ghost-of-tsushima-iki-island", title: "Iki Island Expansion", baseGameSlug: "ghost-of-tsushima", baseGameTitle: "Ghost of Tsushima", year: 2021, type: "Expansion" },
  { slug: "god-of-war-ragnarok-valhalla", title: "Valhalla", baseGameSlug: "god-of-war-ragnarok", baseGameTitle: "God of War Ragnarök", year: 2023, type: "Story DLC" },
  { slug: "spider-man-the-city-that-never-sleeps", title: "The City That Never Sleeps", baseGameSlug: "spider-man-remastered", baseGameTitle: "Marvel's Spider-Man Remastered", year: 2018, type: "Story DLC" },
  { slug: "starfield-shattered-space", title: "Shattered Space", baseGameSlug: "starfield", baseGameTitle: "Starfield", year: 2024, type: "Expansion" },
  { slug: "skyrim-dawnguard", title: "Dawnguard", baseGameSlug: "skyrim", baseGameTitle: "The Elder Scrolls V: Skyrim", year: 2012, type: "Expansion" },
  { slug: "skyrim-dragonborn", title: "Dragonborn", baseGameSlug: "skyrim", baseGameTitle: "The Elder Scrolls V: Skyrim", year: 2012, type: "Expansion" },
  { slug: "skyrim-hearthfire", title: "Hearthfire", baseGameSlug: "skyrim", baseGameTitle: "The Elder Scrolls V: Skyrim", year: 2012, type: "Content Pack" },
  { slug: "oblivion-shivering-isles", title: "The Shivering Isles", baseGameSlug: "oblivion-remastered", baseGameTitle: "The Elder Scrolls IV: Oblivion Remastered", year: 2007, type: "Expansion" },
  { slug: "oblivion-knights-of-the-nine", title: "Knights of the Nine", baseGameSlug: "oblivion-remastered", baseGameTitle: "The Elder Scrolls IV: Oblivion Remastered", year: 2006, type: "Story DLC" },
  { slug: "fallout-4-far-harbor", title: "Far Harbor", baseGameSlug: "fallout-4", baseGameTitle: "Fallout 4", year: 2016, type: "Expansion" },
  { slug: "fallout-4-nuka-world", title: "Nuka-World", baseGameSlug: "fallout-4", baseGameTitle: "Fallout 4", year: 2016, type: "Expansion" },
  { slug: "fallout-4-automatron", title: "Automatron", baseGameSlug: "fallout-4", baseGameTitle: "Fallout 4", year: 2016, type: "Story DLC" },
  { slug: "fallout-new-vegas-dead-money", title: "Dead Money", baseGameSlug: "fallout-new-vegas", baseGameTitle: "Fallout: New Vegas", year: 2010, type: "Story DLC" },
  { slug: "fallout-new-vegas-honest-hearts", title: "Honest Hearts", baseGameSlug: "fallout-new-vegas", baseGameTitle: "Fallout: New Vegas", year: 2011, type: "Story DLC" },
  { slug: "fallout-new-vegas-old-world-blues", title: "Old World Blues", baseGameSlug: "fallout-new-vegas", baseGameTitle: "Fallout: New Vegas", year: 2011, type: "Story DLC" },
  { slug: "fallout-new-vegas-lonesome-road", title: "Lonesome Road", baseGameSlug: "fallout-new-vegas", baseGameTitle: "Fallout: New Vegas", year: 2011, type: "Story DLC" },
  { slug: "monster-hunter-world-iceborne", title: "Iceborne", baseGameSlug: "monster-hunter-world", baseGameTitle: "Monster Hunter: World", year: 2019, type: "Expansion" },
  { slug: "monster-hunter-rise-sunbreak", title: "Sunbreak", baseGameSlug: "monster-hunter-rise", baseGameTitle: "Monster Hunter Rise", year: 2022, type: "Expansion" },
  { slug: "diablo-iv-vessel-of-hatred", title: "Vessel of Hatred", baseGameSlug: "diablo-iv", baseGameTitle: "Diablo IV", year: 2024, type: "Expansion" },
  { slug: "ac-valhalla-wrath-of-the-druids", title: "Wrath of the Druids", baseGameSlug: "assassins-creed-valhalla", baseGameTitle: "Assassin's Creed Valhalla", year: 2021, type: "Expansion" },
  { slug: "ac-valhalla-dawn-of-ragnarok", title: "Dawn of Ragnarök", baseGameSlug: "assassins-creed-valhalla", baseGameTitle: "Assassin's Creed Valhalla", year: 2022, type: "Expansion" },
  { slug: "ac-odyssey-fate-of-atlantis", title: "The Fate of Atlantis", baseGameSlug: "assassins-creed-odyssey", baseGameTitle: "Assassin's Creed Odyssey", year: 2019, type: "Expansion" },
  { slug: "ac-odyssey-legacy-of-the-first-blade", title: "Legacy of the First Blade", baseGameSlug: "assassins-creed-odyssey", baseGameTitle: "Assassin's Creed Odyssey", year: 2018, type: "Story DLC" },
  { slug: "kingdom-come-deliverance-a-womans-lot", title: "A Woman's Lot", baseGameSlug: "kingdom-come-deliverance", baseGameTitle: "Kingdom Come: Deliverance", year: 2019, type: "Story DLC" },
  { slug: "dying-light-the-following", title: "The Following", baseGameSlug: "dying-light", baseGameTitle: "Dying Light", year: 2016, type: "Expansion" },
  { slug: "dragon-age-inquisition-trespasser", title: "Trespasser", baseGameSlug: "dragon-age-inquisition", baseGameTitle: "Dragon Age: Inquisition", year: 2015, type: "Story DLC" },
  { slug: "mass-effect-2-lair-of-the-shadow-broker", title: "Lair of the Shadow Broker", baseGameSlug: "mass-effect-legendary", baseGameTitle: "Mass Effect Legendary Edition", year: 2010, type: "Story DLC" },
  { slug: "mass-effect-3-citadel", title: "Citadel", baseGameSlug: "mass-effect-legendary", baseGameTitle: "Mass Effect Legendary Edition", year: 2013, type: "Story DLC" },
  { slug: "outer-worlds-peril-on-gorgon", title: "Peril on Gorgon", baseGameSlug: "the-outer-worlds", baseGameTitle: "The Outer Worlds", year: 2020, type: "Story DLC" },
  { slug: "outer-worlds-murder-on-eridanos", title: "Murder on Eridanos", baseGameSlug: "the-outer-worlds", baseGameTitle: "The Outer Worlds", year: 2021, type: "Story DLC" },

  // JRPGs
  { slug: "ffxvi-echoes-of-the-fallen", title: "Echoes of the Fallen", baseGameSlug: "final-fantasy-xvi", baseGameTitle: "Final Fantasy XVI", year: 2023, type: "Story DLC" },
  { slug: "ffxvi-the-rising-tide", title: "The Rising Tide", baseGameSlug: "final-fantasy-xvi", baseGameTitle: "Final Fantasy XVI", year: 2024, type: "Expansion" },
  { slug: "ff7-remake-episode-intermission", title: "Episode INTERmission", baseGameSlug: "final-fantasy-vii-remake", baseGameTitle: "Final Fantasy VII Remake", year: 2021, type: "Story DLC" },
  { slug: "persona-3-reload-episode-aigis", title: "Episode Aigis -The Answer-", baseGameSlug: "persona-3-reload", baseGameTitle: "Persona 3 Reload", year: 2024, type: "Expansion" },
  { slug: "xenoblade-3-future-redeemed", title: "Future Redeemed", baseGameSlug: "xenoblade-chronicles-3", baseGameTitle: "Xenoblade Chronicles 3", year: 2023, type: "Expansion" },
  { slug: "xenoblade-2-torna", title: "Torna - The Golden Country", baseGameSlug: "xenoblade-chronicles-2", baseGameTitle: "Xenoblade Chronicles 2", year: 2018, type: "Expansion" },
  { slug: "fire-emblem-three-houses-cindered-shadows", title: "Cindered Shadows", baseGameSlug: "fire-emblem-three-houses", baseGameTitle: "Fire Emblem: Three Houses", year: 2020, type: "Story DLC" },
  { slug: "fire-emblem-engage-fell-xenologue", title: "Fell Xenologue", baseGameSlug: "fire-emblem-engage", baseGameTitle: "Fire Emblem Engage", year: 2023, type: "Story DLC" },
  { slug: "kingdom-hearts-iii-re-mind", title: "Re Mind", baseGameSlug: "kingdom-hearts-iii", baseGameTitle: "Kingdom Hearts III", year: 2020, type: "Story DLC" },
  { slug: "tales-of-arise-beyond-the-dawn", title: "Beyond the Dawn", baseGameSlug: "tales-of-arise", baseGameTitle: "Tales of Arise", year: 2023, type: "Expansion" },
  { slug: "sea-of-stars-throes-of-the-watchmaker", title: "Throes of the Watchmaker", baseGameSlug: "sea-of-stars", baseGameTitle: "Sea of Stars", year: 2025, type: "Story DLC" },
  { slug: "ffxiv-heavensward", title: "Heavensward", baseGameSlug: "final-fantasy-xiv", baseGameTitle: "Final Fantasy XIV", year: 2015, type: "Expansion" },
  { slug: "ffxiv-shadowbringers", title: "Shadowbringers", baseGameSlug: "final-fantasy-xiv", baseGameTitle: "Final Fantasy XIV", year: 2019, type: "Expansion" },
  { slug: "ffxiv-endwalker", title: "Endwalker", baseGameSlug: "final-fantasy-xiv", baseGameTitle: "Final Fantasy XIV", year: 2021, type: "Expansion" },
  { slug: "ffxiv-dawntrail", title: "Dawntrail", baseGameSlug: "final-fantasy-xiv", baseGameTitle: "Final Fantasy XIV", year: 2024, type: "Expansion" },

  // Nintendo Switch 2, Switch & Console Classics
  { slug: "pokemon-pokopia-bubbly-basin", title: "Bubbly Basin", baseGameSlug: "pokemon-pokopia", baseGameTitle: "Pokémon Pokopia", year: 2026, type: "Expansion" },
  { slug: "pokemon-pokopia-dazzling-decorations", title: "Dazzling Decorations", baseGameSlug: "pokemon-pokopia", baseGameTitle: "Pokémon Pokopia", year: 2026, type: "Expansion" },
  { slug: "pokemon-pokopia-expansion-pass", title: "Expansion Pass", baseGameSlug: "pokemon-pokopia", baseGameTitle: "Pokémon Pokopia", year: 2026, type: "Season Pass" },
  { slug: "donkey-kong-bananza-dk-island-emerald-rush", title: "DK Island & Emerald Rush", baseGameSlug: "donkey-kong-bananza", baseGameTitle: "Donkey Kong Bananza", year: 2025, type: "Expansion" },
  { slug: "pokemon-legends-za-mega-dimension", title: "Mega Dimension", baseGameSlug: "pokemon-legends-za", baseGameTitle: "Pokémon Legends: Z-A", year: 2025, type: "Expansion" },
  { slug: "kirby-forgotten-land-star-crossed-world", title: "Star-Crossed World", baseGameSlug: "kirby-and-the-forgotten-land", baseGameTitle: "Kirby and the Forgotten Land", year: 2025, type: "Expansion" },
  { slug: "mario-party-jamboree-tv", title: "Jamboree TV", baseGameSlug: "mario-party-jamboree", baseGameTitle: "Super Mario Party Jamboree", year: 2025, type: "Expansion" },
  { slug: "zelda-botw-master-trials", title: "The Master Trials", baseGameSlug: "zelda-breath-of-the-wild", baseGameTitle: "The Legend of Zelda: Breath of the Wild", year: 2017, type: "Content Pack" },
  { slug: "zelda-botw-champions-ballad", title: "The Champions' Ballad", baseGameSlug: "zelda-breath-of-the-wild", baseGameTitle: "The Legend of Zelda: Breath of the Wild", year: 2017, type: "Story DLC" },
  { slug: "hyrule-warriors-aoc-pulse-of-the-ancients", title: "Pulse of the Ancients", baseGameSlug: "hyrule-warriors-age-of-calamity", baseGameTitle: "Hyrule Warriors: Age of Calamity", year: 2021, type: "Expansion" },
  { slug: "hyrule-warriors-aoc-guardian-of-remembrance", title: "Guardian of Remembrance", baseGameSlug: "hyrule-warriors-age-of-calamity", baseGameTitle: "Hyrule Warriors: Age of Calamity", year: 2021, type: "Story DLC" },
  { slug: "mario-kart-8-booster-course-pass", title: "Booster Course Pass", baseGameSlug: "mario-kart-8-deluxe", baseGameTitle: "Mario Kart 8 Deluxe", year: 2022, type: "Season Pass" },
  { slug: "smash-ultimate-fighters-pass-1", title: "Fighters Pass Vol. 1", baseGameSlug: "super-smash-bros-ultimate", baseGameTitle: "Super Smash Bros. Ultimate", year: 2019, type: "Season Pass" },
  { slug: "smash-ultimate-fighters-pass-2", title: "Fighters Pass Vol. 2", baseGameSlug: "super-smash-bros-ultimate", baseGameTitle: "Super Smash Bros. Ultimate", year: 2020, type: "Season Pass" },
  { slug: "animal-crossing-happy-home-paradise", title: "Happy Home Paradise", baseGameSlug: "animal-crossing-new-horizons", baseGameTitle: "Animal Crossing: New Horizons", year: 2021, type: "Expansion" },
  { slug: "splatoon-3-inkopolis", title: "Inkopolis", baseGameSlug: "splatoon-3", baseGameTitle: "Splatoon 3", year: 2023, type: "Content Pack" },
  { slug: "splatoon-3-side-order", title: "Side Order", baseGameSlug: "splatoon-3", baseGameTitle: "Splatoon 3", year: 2024, type: "Story DLC" },
  { slug: "splatoon-2-octo-expansion", title: "Octo Expansion", baseGameSlug: "splatoon-2", baseGameTitle: "Splatoon 2", year: 2018, type: "Expansion" },
  { slug: "pokemon-sv-the-teal-mask", title: "The Teal Mask", baseGameSlug: "pokemon-scarlet-violet", baseGameTitle: "Pokémon Scarlet & Violet", year: 2023, type: "Expansion" },
  { slug: "pokemon-sv-the-indigo-disk", title: "The Indigo Disk", baseGameSlug: "pokemon-scarlet-violet", baseGameTitle: "Pokémon Scarlet & Violet", year: 2023, type: "Expansion" },
  { slug: "pokemon-swsh-isle-of-armor", title: "The Isle of Armor", baseGameSlug: "pokemon-sword-shield", baseGameTitle: "Pokémon Sword & Shield", year: 2020, type: "Expansion" },
  { slug: "pokemon-swsh-crown-tundra", title: "The Crown Tundra", baseGameSlug: "pokemon-sword-shield", baseGameTitle: "Pokémon Sword & Shield", year: 2020, type: "Expansion" },
  { slug: "mario-rabbids-kb-donkey-kong-adventure", title: "Donkey Kong Adventure", baseGameSlug: "mario-rabbids-kingdom-battle", baseGameTitle: "Mario + Rabbids Kingdom Battle", year: 2018, type: "Expansion" },
  { slug: "mario-rabbids-sparks-tower-of-doooom", title: "The Tower of Doooom", baseGameSlug: "mario-rabbids-sparks-of-hope", baseGameTitle: "Mario + Rabbids Sparks of Hope", year: 2023, type: "Content Pack" },
  { slug: "mario-rabbids-sparks-last-spark-hunter", title: "The Last Spark Hunter", baseGameSlug: "mario-rabbids-sparks-of-hope", baseGameTitle: "Mario + Rabbids Sparks of Hope", year: 2023, type: "Story DLC" },
  { slug: "mario-rabbids-sparks-rayman", title: "Rayman in the Phantom Show", baseGameSlug: "mario-rabbids-sparks-of-hope", baseGameTitle: "Mario + Rabbids Sparks of Hope", year: 2023, type: "Story DLC" },
  { slug: "super-mario-3d-world-bowsers-fury", title: "Bowser's Fury", baseGameSlug: "super-mario-3d-world", baseGameTitle: "Super Mario 3D World + Bowser's Fury", year: 2021, type: "Expansion" },
  { slug: "nsmbu-new-super-luigi-u", title: "New Super Luigi U", baseGameSlug: "new-super-mario-bros-u-deluxe", baseGameTitle: "New Super Mario Bros. U Deluxe", year: 2013, type: "Expansion" },
  { slug: "xenoblade-de-future-connected", title: "Future Connected", baseGameSlug: "xenoblade-chronicles-de", baseGameTitle: "Xenoblade Chronicles: Definitive Edition", year: 2020, type: "Expansion" },
  { slug: "pikmin-3-side-stories", title: "Side Stories", baseGameSlug: "pikmin-3-deluxe", baseGameTitle: "Pikmin 3 Deluxe", year: 2020, type: "Story DLC" },
  { slug: "luigis-mansion-3-multiplayer-pack", title: "Multiplayer Pack", baseGameSlug: "luigis-mansion-3", baseGameTitle: "Luigi's Mansion 3", year: 2020, type: "Content Pack" },
  { slug: "captain-toad-special-episode", title: "Special Episode", baseGameSlug: "captain-toad", baseGameTitle: "Captain Toad: Treasure Tracker", year: 2019, type: "Content Pack" },
  { slug: "fire-emblem-awakening-future-past", title: "The Future Past", baseGameSlug: "fire-emblem-awakening", baseGameTitle: "Fire Emblem Awakening", year: 2013, type: "Story DLC" },

  // PlayStation & Xbox Console Exclusives
  { slug: "astro-bot-stellar-speedway", title: "Stellar Speedway", baseGameSlug: "astro-bot", baseGameTitle: "Astro Bot", year: 2024, type: "Content Pack" },
  { slug: "astro-bot-winter-wonder", title: "Winter Wonder", baseGameSlug: "astro-bot", baseGameTitle: "Astro Bot", year: 2024, type: "Content Pack" },
  { slug: "astro-bot-vicious-void", title: "Vicious Void Galaxy", baseGameSlug: "astro-bot", baseGameTitle: "Astro Bot", year: 2025, type: "Content Pack" },
  { slug: "gran-turismo-7-spec-ii", title: "Spec II", baseGameSlug: "gran-turismo-7", baseGameTitle: "Gran Turismo 7", year: 2023, type: "Content Pack" },
  { slug: "gran-turismo-7-spec-iii", title: "Spec III", baseGameSlug: "gran-turismo-7", baseGameTitle: "Gran Turismo 7", year: 2025, type: "Content Pack" },
  { slug: "gran-turismo-7-spec-iv", title: "Spec IV", baseGameSlug: "gran-turismo-7", baseGameTitle: "Gran Turismo 7", year: 2026, type: "Content Pack" },
  { slug: "stellar-blade-nier-automata", title: "NieR:Automata DLC", baseGameSlug: "stellar-blade", baseGameTitle: "Stellar Blade", year: 2024, type: "Content Pack" },
  { slug: "stellar-blade-nikke", title: "GODDESS OF VICTORY: NIKKE DLC", baseGameSlug: "stellar-blade", baseGameTitle: "Stellar Blade", year: 2025, type: "Content Pack" },
  { slug: "gravity-rush-2-ravens-choice", title: "The Ark of Time: Raven's Choice", baseGameSlug: "gravity-rush-2", baseGameTitle: "Gravity Rush 2", year: 2017, type: "Story DLC" },
  { slug: "infamous-second-son-first-light", title: "First Light", baseGameSlug: "infamous-second-son", baseGameTitle: "inFAMOUS Second Son", year: 2014, type: "Expansion" },
  { slug: "tlou-left-behind", title: "Left Behind", baseGameSlug: "the-last-of-us-part-i", baseGameTitle: "The Last of Us Part I", year: 2014, type: "Story DLC" },
  { slug: "tlou2-no-return", title: "No Return", baseGameSlug: "the-last-of-us-part-ii", baseGameTitle: "The Last of Us Part II Remastered", year: 2024, type: "Content Pack" },
  { slug: "fable-ii-knothole-island", title: "Knothole Island", baseGameSlug: "fable-ii", baseGameTitle: "Fable II", year: 2009, type: "Story DLC" },
  { slug: "fable-ii-see-the-future", title: "See the Future", baseGameSlug: "fable-ii", baseGameTitle: "Fable II", year: 2009, type: "Story DLC" },
  { slug: "gears-of-war-2-dark-corners", title: "Dark Corners", baseGameSlug: "gears-of-war-2", baseGameTitle: "Gears of War 2", year: 2009, type: "Story DLC" },
  { slug: "gears-of-war-3-raams-shadow", title: "RAAM's Shadow", baseGameSlug: "gears-of-war-3", baseGameTitle: "Gears of War 3", year: 2011, type: "Story DLC" },
  { slug: "gears-5-hivebusters", title: "Hivebusters", baseGameSlug: "gears-5", baseGameTitle: "Gears 5", year: 2020, type: "Story DLC" },

  // Indies, Roguelikes, Metroidvanias & Puzzle
  { slug: "outer-wilds-echoes-of-the-eye", title: "Echoes of the Eye", baseGameSlug: "outer-wilds", baseGameTitle: "Outer Wilds", year: 2021, type: "Expansion" },
  { slug: "cuphead-the-delicious-last-course", title: "The Delicious Last Course", baseGameSlug: "cuphead", baseGameTitle: "Cuphead", year: 2022, type: "Expansion" },
  { slug: "hollow-knight-the-grimm-troupe", title: "The Grimm Troupe", baseGameSlug: "hollow-knight", baseGameTitle: "Hollow Knight", year: 2017, type: "Content Pack" },
  { slug: "hollow-knight-godmaster", title: "Godmaster", baseGameSlug: "hollow-knight", baseGameTitle: "Hollow Knight", year: 2018, type: "Content Pack" },
  { slug: "celeste-farewell", title: "Farewell (Chapter 9)", baseGameSlug: "celeste", baseGameTitle: "Celeste", year: 2019, type: "Story DLC" },
  { slug: "dead-cells-the-bad-seed", title: "The Bad Seed", baseGameSlug: "dead-cells", baseGameTitle: "Dead Cells", year: 2020, type: "Content Pack" },
  { slug: "dead-cells-fatal-falls", title: "Fatal Falls", baseGameSlug: "dead-cells", baseGameTitle: "Dead Cells", year: 2021, type: "Content Pack" },
  { slug: "dead-cells-queen-and-the-sea", title: "The Queen and the Sea", baseGameSlug: "dead-cells", baseGameTitle: "Dead Cells", year: 2022, type: "Content Pack" },
  { slug: "dead-cells-return-to-castlevania", title: "Return to Castlevania", baseGameSlug: "dead-cells", baseGameTitle: "Dead Cells", year: 2023, type: "Expansion" },
  { slug: "vampire-survivors-legacy-of-the-moonspell", title: "Legacy of the Moonspell", baseGameSlug: "vampire-survivors", baseGameTitle: "Vampire Survivors", year: 2022, type: "Content Pack" },
  { slug: "vampire-survivors-tides-of-the-foscari", title: "Tides of the Foscari", baseGameSlug: "vampire-survivors", baseGameTitle: "Vampire Survivors", year: 2023, type: "Content Pack" },
  { slug: "vampire-survivors-operation-guns", title: "Operation Guns", baseGameSlug: "vampire-survivors", baseGameTitle: "Vampire Survivors", year: 2024, type: "Content Pack" },
  { slug: "vampire-survivors-ode-to-castlevania", title: "Ode to Castlevania", baseGameSlug: "vampire-survivors", baseGameTitle: "Vampire Survivors", year: 2024, type: "Expansion" },
  { slug: "risk-of-rain-2-survivors-of-the-void", title: "Survivors of the Void", baseGameSlug: "risk-of-rain-2", baseGameTitle: "Risk of Rain 2", year: 2022, type: "Expansion" },
  { slug: "risk-of-rain-2-seekers-of-the-storm", title: "Seekers of the Storm", baseGameSlug: "risk-of-rain-2", baseGameTitle: "Risk of Rain 2", year: 2024, type: "Expansion" },
  { slug: "binding-of-isaac-repentance", title: "Repentance", baseGameSlug: "binding-of-isaac-rebirth", baseGameTitle: "The Binding of Isaac: Rebirth", year: 2021, type: "Expansion" },
  { slug: "dredge-the-pale-reach", title: "The Pale Reach", baseGameSlug: "dredge", baseGameTitle: "DREDGE", year: 2023, type: "Story DLC" },
  { slug: "dredge-the-iron-rig", title: "The Iron Rig", baseGameSlug: "dredge", baseGameTitle: "DREDGE", year: 2024, type: "Expansion" },
  { slug: "dave-the-diver-godzilla", title: "Godzilla Content Pack", baseGameSlug: "dave-the-diver", baseGameTitle: "DAVE THE DIVER", year: 2024, type: "Content Pack" },
  { slug: "dave-the-diver-ichibans-holiday", title: "Ichiban's Holiday", baseGameSlug: "dave-the-diver", baseGameTitle: "DAVE THE DIVER", year: 2025, type: "Content Pack" },
  { slug: "cult-of-the-lamb-sins-of-the-flesh", title: "Sins of the Flesh", baseGameSlug: "cult-of-the-lamb", baseGameTitle: "Cult of the Lamb", year: 2024, type: "Content Pack" },
  { slug: "cult-of-the-lamb-unholy-alliance", title: "Unholy Alliance", baseGameSlug: "cult-of-the-lamb", baseGameTitle: "Cult of the Lamb", year: 2024, type: "Content Pack" },
  { slug: "shovel-knight-specter-of-torment", title: "Specter of Torment", baseGameSlug: "shovel-knight", baseGameTitle: "Shovel Knight: Treasure Trove", year: 2017, type: "Expansion" },
  { slug: "shovel-knight-king-of-cards", title: "King of Cards", baseGameSlug: "shovel-knight", baseGameTitle: "Shovel Knight: Treasure Trove", year: 2019, type: "Expansion" },
  { slug: "darkest-dungeon-crimson-court", title: "The Crimson Court", baseGameSlug: "darkest-dungeon", baseGameTitle: "Darkest Dungeon", year: 2017, type: "Expansion" },
  { slug: "sifu-arenas", title: "Arenas Expansion", baseGameSlug: "sifu", baseGameTitle: "Sifu", year: 2023, type: "Content Pack" },
  { slug: "returnal-ascension", title: "Ascension (Tower of Sisyphus)", baseGameSlug: "returnal", baseGameTitle: "Returnal", year: 2022, type: "Content Pack" },

  // Horror, Shooters & Action-Adventure
  { slug: "resident-evil-4-separate-ways", title: "Separate Ways", baseGameSlug: "resident-evil-4-remake", baseGameTitle: "Resident Evil 4", year: 2023, type: "Story DLC" },
  { slug: "resident-evil-village-shadows-of-rose", title: "Shadows of Rose", baseGameSlug: "resident-evil-village", baseGameTitle: "Resident Evil Village", year: 2022, type: "Story DLC" },
  { slug: "alan-wake-2-night-springs", title: "Night Springs", baseGameSlug: "alan-wake-2", baseGameTitle: "Alan Wake 2", year: 2024, type: "Story DLC" },
  { slug: "alan-wake-2-the-lake-house", title: "The Lake House", baseGameSlug: "alan-wake-2", baseGameTitle: "Alan Wake 2", year: 2024, type: "Story DLC" },
  { slug: "control-the-foundation", title: "The Foundation", baseGameSlug: "control", baseGameTitle: "Control", year: 2020, type: "Story DLC" },
  { slug: "control-awe", title: "AWE", baseGameSlug: "control", baseGameTitle: "Control", year: 2020, type: "Story DLC" },
  { slug: "doom-eternal-ancient-gods-1", title: "The Ancient Gods - Part One", baseGameSlug: "doom-eternal", baseGameTitle: "DOOM Eternal", year: 2020, type: "Expansion" },
  { slug: "doom-eternal-ancient-gods-2", title: "The Ancient Gods - Part Two", baseGameSlug: "doom-eternal", baseGameTitle: "DOOM Eternal", year: 2021, type: "Expansion" },
  { slug: "bioshock-infinite-burial-at-sea", title: "Burial at Sea (Episodes 1 & 2)", baseGameSlug: "bioshock-infinite", baseGameTitle: "BioShock Infinite", year: 2013, type: "Story DLC" },
  { slug: "dishonored-knife-of-dunwall", title: "The Knife of Dunwall", baseGameSlug: "dishonored", baseGameTitle: "Dishonored", year: 2013, type: "Story DLC" },
  { slug: "dishonored-brigmore-witches", title: "The Brigmore Witches", baseGameSlug: "dishonored", baseGameTitle: "Dishonored", year: 2013, type: "Story DLC" },
  { slug: "prey-mooncrash", title: "Mooncrash", baseGameSlug: "prey-2017", baseGameTitle: "Prey", year: 2018, type: "Expansion" },
  { slug: "borderlands-2-tiny-tina", title: "Tiny Tina's Assault on Dragon Keep", baseGameSlug: "borderlands-2", baseGameTitle: "Borderlands 2", year: 2013, type: "Expansion" },
  { slug: "borderlands-3-handsome-jackpot", title: "Moxxi's Heist of The Handsome Jackpot", baseGameSlug: "borderlands-3", baseGameTitle: "Borderlands 3", year: 2019, type: "Story DLC" },
  { slug: "destiny-2-the-witch-queen", title: "The Witch Queen", baseGameSlug: "destiny-2", baseGameTitle: "Destiny 2", year: 2022, type: "Expansion" },
  { slug: "destiny-2-the-final-shape", title: "The Final Shape", baseGameSlug: "destiny-2", baseGameTitle: "Destiny 2", year: 2024, type: "Expansion" },
  { slug: "little-nightmares-secrets-of-the-maw", title: "Secrets of the Maw", baseGameSlug: "little-nightmares", baseGameTitle: "Little Nightmares", year: 2017, type: "Story DLC" },
  { slug: "red-dead-redemption-undead-nightmare", title: "Undead Nightmare", baseGameSlug: "red-dead-redemption", baseGameTitle: "Red Dead Redemption", year: 2010, type: "Expansion" },
  { slug: "gta-iv-ballad-of-gay-tony", title: "The Ballad of Gay Tony", baseGameSlug: "gta-iv", baseGameTitle: "Grand Theft Auto IV", year: 2009, type: "Expansion" },
  { slug: "hitman-woa-seven-deadly-sins", title: "Seven Deadly Sins Collection", baseGameSlug: "hitman-woa", baseGameTitle: "HITMAN World of Assassination", year: 2021, type: "Content Pack" },

  // Strategy, Simulation, Racing & Fighting
  { slug: "factorio-space-age", title: "Space Age", baseGameSlug: "factorio", baseGameTitle: "Factorio", year: 2024, type: "Expansion" },
  { slug: "rimworld-biotech", title: "Biotech", baseGameSlug: "rimworld", baseGameTitle: "RimWorld", year: 2022, type: "Expansion" },
  { slug: "rimworld-ideology", title: "Ideology", baseGameSlug: "rimworld", baseGameTitle: "RimWorld", year: 2021, type: "Expansion" },
  { slug: "rimworld-anomaly", title: "Anomaly", baseGameSlug: "rimworld", baseGameTitle: "RimWorld", year: 2024, type: "Expansion" },
  { slug: "civ-vi-gathering-storm", title: "Gathering Storm", baseGameSlug: "civilization-vi", baseGameTitle: "Sid Meier's Civilization VI", year: 2019, type: "Expansion" },
  { slug: "civ-vi-rise-and-fall", title: "Rise and Fall", baseGameSlug: "civilization-vi", baseGameTitle: "Sid Meier's Civilization VI", year: 2018, type: "Expansion" },
  { slug: "xcom-2-war-of-the-chosen", title: "War of the Chosen", baseGameSlug: "xcom-2", baseGameTitle: "XCOM 2", year: 2017, type: "Expansion" },
  { slug: "stellaris-utopia", title: "Utopia", baseGameSlug: "stellaris", baseGameTitle: "Stellaris", year: 2017, type: "Expansion" },
  { slug: "into-the-breach-advanced-edition", title: "Advanced Edition", baseGameSlug: "into-the-breach", baseGameTitle: "Into the Breach", year: 2022, type: "Content Pack" },
  { slug: "forza-horizon-5-hot-wheels", title: "Hot Wheels", baseGameSlug: "forza-horizon-5", baseGameTitle: "Forza Horizon 5", year: 2022, type: "Expansion" },
  { slug: "forza-horizon-5-rally-adventure", title: "Rally Adventure", baseGameSlug: "forza-horizon-5", baseGameTitle: "Forza Horizon 5", year: 2023, type: "Expansion" },
  { slug: "street-fighter-6-year-1-pass", title: "Year 1 Character Pass", baseGameSlug: "street-fighter-6", baseGameTitle: "Street Fighter 6", year: 2023, type: "Season Pass" },
  { slug: "street-fighter-6-year-2-pass", title: "Year 2 Character Pass", baseGameSlug: "street-fighter-6", baseGameTitle: "Street Fighter 6", year: 2024, type: "Season Pass" },
  { slug: "tekken-8-year-1-pass", title: "Playable Character Year 1 Pass", baseGameSlug: "tekken-8", baseGameTitle: "TEKKEN 8", year: 2024, type: "Season Pass" },
  { slug: "guilty-gear-strive-season-pass-4", title: "Season Pass 4", baseGameSlug: "guilty-gear-strive", baseGameTitle: "Guilty Gear -Strive-", year: 2024, type: "Season Pass" },
];

export const DLC_CATALOG_COUNT = DLC_CATALOG.length;

function normalizeKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

const EDITION_SUFFIX_PATTERN =
  /^(?:remastered|remake|definitiveedition|completeedition|gameoftheyearedition|gotyedition|goty|directorscut|deluxeedition|deluxe|specialedition|anniversaryedition|enhancededition|royal|golden|hd|switch2edition|nintendoswitch2edition)$/;

function matchesBaseGameTitle(normGameTitle: string, normBaseTitle: string): boolean {
  if (!normGameTitle || !normBaseTitle) return false;
  if (normGameTitle === normBaseTitle) return true;
  if (normGameTitle.startsWith(normBaseTitle)) {
    const remainder = normGameTitle.slice(normBaseTitle.length);
    return EDITION_SUFFIX_PATTERN.test(remainder);
  }
  return false;
}

export function getDlcsForGame(
  catalogSlug: string | null | undefined,
  gameTitle: string,
): CatalogDlc[] {
  const normSlug = catalogSlug ? catalogSlug.toLowerCase().trim() : "";
  const normTitle = normalizeKey(gameTitle);

  return DLC_CATALOG.filter((dlc) => {
    if (normSlug && dlc.baseGameSlug === normSlug) return true;
    return matchesBaseGameTitle(normTitle, normalizeKey(dlc.baseGameTitle));
  });
}

export function searchDlcsForGame(
  query: string,
  catalogSlug: string | null | undefined,
  gameTitle: string,
): CatalogDlc[] {
  const gameDlcs = getDlcsForGame(catalogSlug, gameTitle);
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return gameDlcs;

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return gameDlcs.filter((dlc) => {
    const hay = `${dlc.title} ${dlc.type} ${dlc.year}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });
}
