export type PlatformCategory = "Modern Consoles" | "PC & Handhelds" | "Retro Classics";

export type PlatformOption = {
  id: string;
  name: string;
  shortLabel: string;
  category: PlatformCategory;
  accent: string;
};

export const PLATFORM_CATALOG: PlatformOption[] = [
  // Modern Consoles
  { id: "switch-2", name: "Nintendo Switch 2", shortLabel: "Switch 2", category: "Modern Consoles", accent: "#E60012" },
  { id: "switch", name: "Nintendo Switch", shortLabel: "Switch", category: "Modern Consoles", accent: "#EF4444" },
  { id: "ps5", name: "PlayStation 5", shortLabel: "PS5", category: "Modern Consoles", accent: "#2563EB" },
  { id: "ps4", name: "PlayStation 4", shortLabel: "PS4", category: "Modern Consoles", accent: "#3B82F6" },
  { id: "xbox-series", name: "Xbox Series X|S", shortLabel: "Xbox X|S", category: "Modern Consoles", accent: "#16A34A" },
  { id: "xbox-one", name: "Xbox One", shortLabel: "Xbox One", category: "Modern Consoles", accent: "#22C55E" },

  // PC & Handhelds
  { id: "pc", name: "PC", shortLabel: "PC", category: "PC & Handhelds", accent: "#8B5CF6" },
  { id: "steam-deck", name: "Steam Deck", shortLabel: "Steam Deck", category: "PC & Handhelds", accent: "#0EA5E9" },
  { id: "mobile", name: "Mobile", shortLabel: "Mobile", category: "PC & Handhelds", accent: "#EC4899" },
  { id: "rog-ally", name: "ROG Ally / Handheld PC", shortLabel: "Handheld PC", category: "PC & Handhelds", accent: "#F97316" },

  // Retro Classics
  { id: "3ds", name: "Nintendo 3DS", shortLabel: "3DS", category: "Retro Classics", accent: "#DC2626" },
  { id: "ds", name: "Nintendo DS", shortLabel: "DS", category: "Retro Classics", accent: "#64748B" },
  { id: "gba", name: "Game Boy Advance", shortLabel: "GBA", category: "Retro Classics", accent: "#6366F1" },
  { id: "wii-u", name: "Wii / Wii U", shortLabel: "Wii / U", category: "Retro Classics", accent: "#06B6D4" },
  { id: "gamecube", name: "GameCube", shortLabel: "GameCube", category: "Retro Classics", accent: "#7C3AED" },
  { id: "n64", name: "Nintendo 64", shortLabel: "N64", category: "Retro Classics", accent: "#EAB308" },
  { id: "snes-nes", name: "SNES / NES", shortLabel: "SNES/NES", category: "Retro Classics", accent: "#A855F7" },
  { id: "ps3", name: "PlayStation 3", shortLabel: "PS3", category: "Retro Classics", accent: "#475569" },
  { id: "ps2", name: "PlayStation 2", shortLabel: "PS2", category: "Retro Classics", accent: "#1D4ED8" },
  { id: "ps1-psp-vita", name: "PS1 / PSP / Vita", shortLabel: "PS Classic", category: "Retro Classics", accent: "#0284C7" },
  { id: "xbox-360", name: "Xbox 360", shortLabel: "Xbox 360", category: "Retro Classics", accent: "#15803D" },
  { id: "sega", name: "Sega Genesis / Dreamcast", shortLabel: "Sega", category: "Retro Classics", accent: "#2563EB" },
];

export const DEFAULT_ACTIVE_PLATFORMS: string[] = [
  "Nintendo Switch",
  "PlayStation 5",
  "PC",
  "Steam Deck",
];

export function getPlatformOption(name: string): PlatformOption | undefined {
  return PLATFORM_CATALOG.find((p) => p.name === name);
}

export function getPlatformShortLabel(name: string): string {
  return getPlatformOption(name)?.shortLabel ?? name;
}

export function getPlatformAccent(name: string): string {
  return getPlatformOption(name)?.accent ?? "#7C3AED";
}
