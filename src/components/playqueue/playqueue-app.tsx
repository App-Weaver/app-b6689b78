"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  BarChart3,
  Cloud,
  CloudOff,
  Gamepad2,
  Home,
  Library,
  LogIn,
  Plus,
  Search,
  Sliders,
  UploadCloud,
  User,
} from "lucide-react";
import { SignOutButton } from "@/components/sign-out-button";
import {
  createSampleLibrary,
  getDefaultPlatforms,
  loadCachedGames,
  loadCachedNotInterested,
  loadCachedPlatforms,
  precacheCoverImages,
  saveCachedGames,
  saveCachedNotInterested,
  saveCachedPlatforms,
} from "@/lib/offline-cache";
import type {
  ActiveTab,
  CatalogGame,
  CreateGameInput,
  GameEntry,
  UpdateGameInput,
} from "@/lib/types";
import { AddGameModal } from "./add-game-modal";
import { EditGameSheet } from "./edit-game-sheet";
import { HomeView } from "./home-view";
import { LibraryView } from "./library-view";
import { PlatformsView } from "./platforms-view";
import { StatsView } from "./stats-view";

export type InitialSessionUser = {
  id: string;
  name: string;
  email: string;
} | null;

type PlayQueueAppProps = {
  initialUser: InitialSessionUser;
  initialGames?: GameEntry[];
  initialPlatforms?: string[];
  initialNotInterestedSlugs?: string[];
};

function subscribeNetwork(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOfflineSnapshot() {
  return typeof window !== "undefined" ? !window.navigator.onLine : false;
}

function getOfflineServerSnapshot() {
  return false;
}

export function PlayQueueApp({
  initialUser,
  initialGames,
  initialPlatforms,
  initialNotInterestedSlugs,
}: PlayQueueAppProps) {
  const scope = initialUser ? `user:${initialUser.id}` : "guest";

  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [games, setGames] = useState<GameEntry[]>(() => initialGames ?? []);
  const [activePlatforms, setActivePlatforms] = useState<string[]>(
    () => initialPlatforms ?? getDefaultPlatforms(),
  );
  const [notInterestedSlugs, setNotInterestedSlugs] = useState<string[]>(
    () => initialNotInterestedSlugs ?? [],
  );
  const [hydrated, setHydrated] = useState(Boolean(initialUser && initialGames));
  const isOffline = useSyncExternalStore(
    subscribeNetwork,
    getOfflineSnapshot,
    getOfflineServerSnapshot,
  );
  const [addOpen, setAddOpen] = useState(false);
  const [prefilledCatalog, setPrefilledCatalog] = useState<{
    game: CatalogGame;
    platform: string;
  } | null>(null);
  const [editingGame, setEditingGame] = useState<GameEntry | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    undoAction?: () => void;
  } | null>(null);
  const [guestCountToSync, setGuestCountToSync] = useState(0);
  const [syncingGuest, setSyncingGuest] = useState(false);

  const showToast = useCallback((message: string, undoAction?: () => void) => {
    setToast({ message, undoAction });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), toast.undoAction ? 4500 : 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Hydrate from localStorage cache (guest mode or offline fallback) and detect unsynced guest games
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      if (!initialUser) {
        const cachedGames = loadCachedGames("guest");
        const cachedPlatforms = loadCachedPlatforms("guest");
        const cachedNotInterested = loadCachedNotInterested("guest");
        if (cachedGames) setGames(cachedGames);
        if (cachedPlatforms && cachedPlatforms.length > 0) setActivePlatforms(cachedPlatforms);
        if (cachedNotInterested) setNotInterestedSlugs(cachedNotInterested);
        setHydrated(true);
        return;
      }

      if (initialGames) {
        saveCachedGames(scope, initialGames);
      } else {
        const cached = loadCachedGames(scope);
        if (cached) setGames(cached);
      }

      if (initialPlatforms && initialPlatforms.length > 0) {
        saveCachedPlatforms(scope, initialPlatforms);
      } else {
        const cachedP = loadCachedPlatforms(scope);
        if (cachedP && cachedP.length > 0) setActivePlatforms(cachedP);
      }

      if (initialNotInterestedSlugs) {
        saveCachedNotInterested(scope, initialNotInterestedSlugs);
      } else {
        const cachedNI = loadCachedNotInterested(scope);
        if (cachedNI) setNotInterestedSlugs(cachedNI);
      }

      const guestGames = loadCachedGames("guest");
      if (guestGames && guestGames.length > 0) {
        setGuestCountToSync(guestGames.length);
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, [initialUser, initialGames, initialPlatforms, initialNotInterestedSlugs, scope]);

  const persistNotInterested = useCallback(
    (next: string[]) => {
      saveCachedNotInterested(scope, next);
      if (initialUser && !isOffline) {
        void fetch("/api/not-interested", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notInterestedSlugs: next }),
        });
      }
    },
    [initialUser, isOffline, scope],
  );

  const handleRestoreNotInterested = useCallback(
    (slug: string, title?: string) => {
      const normalized = slug.trim().toLowerCase();
      setNotInterestedSlugs((prev) => {
        if (!prev.includes(normalized)) return prev;
        const next = prev.filter((s) => s !== normalized);
        persistNotInterested(next);
        return next;
      });
      if (title) {
        showToast(`Restored "${title}" to suggestions`);
      }
    },
    [persistNotInterested, showToast],
  );

  const handleMarkNotInterested = useCallback(
    (game: CatalogGame) => {
      const normalized = game.slug.trim().toLowerCase();
      setNotInterestedSlugs((prev) => {
        if (prev.includes(normalized)) return prev;
        const next = [normalized, ...prev];
        persistNotInterested(next);
        return next;
      });
      showToast(`Hidden "${game.title}" from suggestions`, () => {
        handleRestoreNotInterested(normalized, game.title);
      });
    },
    [handleRestoreNotInterested, persistNotInterested, showToast],
  );

  const handleClearNotInterested = useCallback(() => {
    setNotInterestedSlugs([]);
    persistNotInterested([]);
    showToast("Restored all hidden games to suggestions");
  }, [persistNotInterested, showToast]);

  // Cache cover art in Cache Storage so box art renders even on spotty connections
  useEffect(() => {
    if (!hydrated || games.length === 0) return;
    void precacheCoverImages(games.map((g) => g.coverUrl));
  }, [hydrated, games]);

  // Global keyboard shortcuts: '/' opens search/add, 'Esc' closes modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (addOpen) {
          setAddOpen(false);
          setPrefilledCatalog(null);
        } else if (editingGame) setEditingGame(null);
        return;
      }

      if (e.key === "/" && !addOpen && !editingGame) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
          return;
        }
        e.preventDefault();
        setAddOpen(true);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [addOpen, editingGame]);

  const handleAddGame = useCallback(
    async (input: CreateGameInput) => {
      if (input.catalogSlug) {
        const normalizedSlug = input.catalogSlug.trim().toLowerCase();
        setNotInterestedSlugs((prev) => {
          if (!prev.includes(normalizedSlug)) return prev;
          const next = prev.filter((s) => s !== normalizedSlug);
          persistNotInterested(next);
          return next;
        });
      }

      if (initialUser && !isOffline) {
        const res = await fetch("/api/games", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as { game?: GameEntry; error?: string };
        if (!res.ok || !data.game) {
          throw new Error(data.error || "Could not save game.");
        }
        setGames((prev) => {
          const next = [data.game!, ...prev];
          saveCachedGames(scope, next);
          return next;
        });
        showToast(`Added "${data.game.title}" to your library`);
        return;
      }

      // Guest or offline local creation
      const nowIso = new Date().toISOString();
      const localEntry: GameEntry = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `local-${Date.now()}`,
        title: input.title,
        catalogSlug: input.catalogSlug ?? null,
        coverUrl: input.coverUrl ?? null,
        genres: input.genres,
        platform: input.platform,
        source: input.source,
        sourceNote: input.sourceNote ?? null,
        dueDate: input.source === "Local Library" ? input.dueDate ?? null : null,
        status: input.status,
        dateAdded: nowIso,
        rating: input.rating ?? null,
        completionDate: input.completionDate ?? null,
        notes: input.notes ?? null,
        dlcs: input.dlcs ?? [],
        updatedAt: nowIso,
      };

      setGames((prev) => {
        const next = [localEntry, ...prev];
        saveCachedGames(scope, next);
        return next;
      });
      showToast(`Added "${localEntry.title}"`);
    },
    [initialUser, isOffline, persistNotInterested, scope, showToast],
  );

  const handleUpdateGame = useCallback(
    async (id: string, updates: UpdateGameInput, toastMsg?: string) => {
      // Optimistic local update
      setGames((prev) => {
        const next = prev.map((g) => {
          if (g.id !== id) return g;
          const nextSource = updates.source ?? g.source;
          return {
            ...g,
            ...updates,
            source: nextSource,
            dueDate:
              nextSource === "Local Library"
                ? "dueDate" in updates
                  ? updates.dueDate ?? null
                  : g.dueDate
                : null,
            updatedAt: new Date().toISOString(),
          };
        });
        saveCachedGames(scope, next);
        return next;
      });

      if (initialUser && !isOffline) {
        const res = await fetch(`/api/games/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
        if (res.ok) {
          const data = (await res.json()) as { game?: GameEntry };
          if (data.game) {
            setGames((prev) => {
              const next = prev.map((g) => (g.id === id ? data.game! : g));
              saveCachedGames(scope, next);
              return next;
            });
          }
        }
      }

      if (toastMsg) showToast(toastMsg);
    },
    [initialUser, isOffline, scope, showToast],
  );

  const handleDeleteGame = useCallback(
    async (id: string) => {
      const target = games.find((g) => g.id === id);
      setGames((prev) => {
        const next = prev.filter((g) => g.id !== id);
        saveCachedGames(scope, next);
        return next;
      });

      if (initialUser && !isOffline) {
        await fetch(`/api/games/${id}`, { method: "DELETE" });
      }

      if (target) showToast(`Removed "${target.title}"`);
    },
    [games, initialUser, isOffline, scope, showToast],
  );

  const handleTogglePlatform = useCallback(
    (platformName: string) => {
      setActivePlatforms((prev) => {
        const exists = prev.includes(platformName);
        if (exists && prev.length === 1) {
          showToast("Keep at least one active platform.");
          return prev;
        }
        const next = exists
          ? prev.filter((p) => p !== platformName)
          : [...prev, platformName];
        saveCachedPlatforms(scope, next);

        if (initialUser && !isOffline) {
          void fetch("/api/platforms", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ activePlatforms: next }),
          });
        }
        return next;
      });
    },
    [initialUser, isOffline, scope, showToast],
  );

  const handleLoadSamples = useCallback(async () => {
    const samples = createSampleLibrary();
    if (initialUser && !isOffline) {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: samples }),
      });
      if (res.ok) {
        const data = (await res.json()) as { games?: GameEntry[] };
        if (Array.isArray(data.games)) {
          setGames((prev) => {
            const next = [...data.games!, ...prev];
            saveCachedGames(scope, next);
            return next;
          });
          showToast(`Loaded ${data.games.length} sample games`);
          return;
        }
      }
    }
    setGames(samples);
    saveCachedGames(scope, samples);
    showToast(`Loaded ${samples.length} sample games`);
  }, [initialUser, isOffline, scope, showToast]);

  const handleSyncGuestGames = useCallback(async () => {
    if (!initialUser || isOffline) return;
    const guestGames = loadCachedGames("guest");
    if (!guestGames || guestGames.length === 0) {
      setGuestCountToSync(0);
      return;
    }
    setSyncingGuest(true);
    try {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: guestGames }),
      });
      if (res.ok) {
        const data = (await res.json()) as { games?: GameEntry[] };
        if (Array.isArray(data.games)) {
          setGames((prev) => {
            const next = [...data.games!, ...prev];
            saveCachedGames(scope, next);
            return next;
          });
          saveCachedGames("guest", []);
          setGuestCountToSync(0);
          showToast(`Synced ${data.games.length} local games to your account`);
        }
      }
    } finally {
      setSyncingGuest(false);
    }
  }, [initialUser, isOffline, scope, showToast]);

  const navItems: Array<{ id: ActiveTab; label: string; icon: typeof Home }> = [
    { id: "home", label: "Home", icon: Home },
    { id: "library", label: "Library", icon: Library },
    { id: "stats", label: "Stats", icon: BarChart3 },
    { id: "platforms", label: "Platforms", icon: Sliders },
  ];

  return (
    <div className="flex min-h-dvh flex-1 bg-[#0B0D14] text-slate-100">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/8 bg-[#0F1320] p-4 md:flex">
        <div className="flex items-center gap-2.5 px-2 py-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/30">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white">PlayQueue</h1>
            <p className="text-[11px] text-slate-400">Multi-platform tracker</p>
          </div>
        </div>

        {/* Quick Search / Add Trigger */}
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="mt-5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#171D30] px-3 py-2 text-xs text-slate-300 transition hover:border-violet-500/40 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4 text-violet-400" />
            Search &amp; add game…
          </span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
            /
          </kbd>
        </button>

        {/* Primary Nav */}
        <nav aria-label="Main navigation" className="mt-5 flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-violet-600/20 text-white ring-1 ring-violet-500/40"
                    : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-violet-400" : ""}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Account & Sync Footer */}
        <div className="mt-auto space-y-2.5 border-t border-white/8 pt-4">
          {isOffline && (
            <div className="flex items-center gap-2 rounded-xl bg-amber-500/15 px-3 py-2 text-xs text-amber-200 ring-1 ring-amber-500/30">
              <CloudOff className="h-4 w-4 shrink-0" />
              Offline — using cached data
            </div>
          )}

          {initialUser ? (
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
              <Link
                href="/account"
                className="flex items-center gap-2.5 text-left hover:opacity-90"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600/30 text-xs font-bold text-violet-200">
                  {(initialUser.name || initialUser.email).slice(0, 1).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {initialUser.name || "Player"}
                  </p>
                  <p className="flex items-center gap-1 truncate text-[11px] text-emerald-400">
                    <Cloud className="h-3 w-3" />
                    Cloud synced
                  </p>
                </div>
              </Link>
              <SignOutButton className="mt-2.5 w-full rounded-lg border border-white/10 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white" />
            </div>
          ) : (
            <Link
              href="/auth"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25"
            >
              <LogIn className="h-4 w-4" />
              Sign in to cloud sync
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/8 bg-[#0B0D14]/90 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
              <Gamepad2 className="h-4 w-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-white">PlayQueue</span>
            {isOffline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                <CloudOff className="h-3 w-3" />
                Offline
              </span>
            )}
          </div>

          {initialUser ? (
            <Link
              href="/account"
              aria-label="Account"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200"
            >
              <User className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/auth"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign in
            </Link>
          )}
        </header>

        {/* Sync local guest games banner */}
        {initialUser && guestCountToSync > 0 && !isOffline && (
          <div className="border-b border-violet-500/30 bg-violet-600/15 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs text-violet-100">
              <span className="flex items-center gap-2">
                <UploadCloud className="h-4 w-4 text-violet-300" />
                You have {guestCountToSync} game{guestCountToSync === 1 ? "" : "s"} saved locally on this device.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={syncingGuest}
                  onClick={() => void handleSyncGuestGames()}
                  className="rounded-lg bg-violet-600 px-3 py-1.5 font-semibold text-white transition hover:bg-violet-500 disabled:opacity-60"
                >
                  {syncingGuest ? "Syncing…" : "Sync to Account"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveCachedGames("guest", []);
                    setGuestCountToSync(0);
                  }}
                  className="text-slate-300 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active View */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-5 pb-24 sm:px-6 md:pb-8 lg:px-8">
          {!hydrated ? (
            <div className="space-y-4 py-8">
              <div className="h-7 w-44 animate-pulse rounded-lg bg-white/10" />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-white/[0.06]" />
                ))}
              </div>
            </div>
          ) : activeTab === "home" ? (
            <HomeView
              games={games}
              activePlatforms={activePlatforms}
              notInterestedSlugs={notInterestedSlugs}
              isSignedIn={Boolean(initialUser)}
              onQuickUpdate={handleUpdateGame}
              onQuickAdd={handleAddGame}
              onMarkNotInterested={handleMarkNotInterested}
              onRestoreNotInterested={handleRestoreNotInterested}
              onClearNotInterested={handleClearNotInterested}
              onInspectCatalogGame={(game, platform) => {
                setPrefilledCatalog({ game, platform });
                setAddOpen(true);
              }}
              onEditGame={setEditingGame}
              onOpenAdd={() => {
                setPrefilledCatalog(null);
                setAddOpen(true);
              }}
              onLoadSamples={handleLoadSamples}
            />
          ) : activeTab === "library" ? (
            <LibraryView
              games={games}
              activePlatforms={activePlatforms}
              onEditGame={setEditingGame}
              onDeleteGame={handleDeleteGame}
              onOpenAdd={() => setAddOpen(true)}
            />
          ) : activeTab === "stats" ? (
            <StatsView games={games} activePlatforms={activePlatforms} />
          ) : (
            <PlatformsView
              activePlatforms={activePlatforms}
              games={games}
              onTogglePlatform={handleTogglePlatform}
            />
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0F1320]/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition ${
              activeTab === "home" ? "text-violet-400" : "text-slate-400"
            }`}
          >
            <Home className="h-5 w-5" />
            Home
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("library")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition ${
              activeTab === "library" ? "text-violet-400" : "text-slate-400"
            }`}
          >
            <Library className="h-5 w-5" />
            Library
          </button>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            aria-label="Search and add game"
            className="flex min-h-[48px] flex-col items-center justify-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/35 transition active:scale-95">
              <Plus className="h-6 w-6" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("stats")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition ${
              activeTab === "stats" ? "text-violet-400" : "text-slate-400"
            }`}
          >
            <BarChart3 className="h-5 w-5" />
            Stats
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("platforms")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium transition ${
              activeTab === "platforms" ? "text-violet-400" : "text-slate-400"
            }`}
          >
            <Sliders className="h-5 w-5" />
            Platforms
          </button>
        </div>
      </nav>

      {/* Add Game Modal / Sheet */}
      <AddGameModal
        open={addOpen}
        activePlatforms={activePlatforms}
        initialGame={prefilledCatalog?.game ?? null}
        initialPlatform={prefilledCatalog?.platform ?? null}
        onClose={() => {
          setAddOpen(false);
          setPrefilledCatalog(null);
        }}
        onAdd={handleAddGame}
      />

      {/* Edit Game Modal / Mobile Bottom Sheet */}
      <EditGameSheet
        game={editingGame}
        activePlatforms={activePlatforms}
        onClose={() => setEditingGame(null)}
        onSave={handleUpdateGame}
        onDelete={handleDeleteGame}
      />

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          className="animate-notice-in fixed right-4 bottom-24 z-50 flex items-center gap-3 rounded-xl border border-violet-500/35 bg-[#171C2E] px-4 py-2.5 text-xs font-medium text-white shadow-2xl md:bottom-6"
        >
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              onClick={() => {
                const fn = toast.undoAction;
                setToast(null);
                fn?.();
              }}
              className="rounded-lg bg-violet-500/20 px-2.5 py-1 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/35"
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  );
}
