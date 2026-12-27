"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PlayQueueApp } from "@/components/playqueue/playqueue-app";
import {
  createHubBridge,
  isEmbeddedInHub,
  setHubAuthToken,
  type HubAuthSession,
} from "@/lib/hub-bridge";
import { HubNavigationProvider } from "./navigation";

export function HubApp() {
  const [pathname, setPathname] = useState("/");
  const [hubSession, setHubSession] = useState<HubAuthSession | null>(null);
  const embedded = useMemo(() => isEmbeddedInHub(), []);
  const bridgeRef = useRef<ReturnType<typeof createHubBridge> | null>(null);

  useEffect(() => {
    let active = true;
    const bridge = createHubBridge({
      onAuthChange(session) {
        if (!active) return;
        setHubAuthToken(session?.accessToken ?? null);
        setHubSession(session);
      },
    });
    bridgeRef.current = bridge;

    void bridge.getAuthSession().then((session) => {
      if (!active) return;
      setHubAuthToken(session?.accessToken ?? null);
      setHubSession(session);
    });

    return () => {
      active = false;
      bridge.destroy();
      bridgeRef.current = null;
    };
  }, []);

  const navigate = useCallback((href: string) => {
    const [rawPath = "/"] = href.split("?");
    setPathname(rawPath || "/");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0 });
    }
  }, []);

  const hubUser = hubSession
    ? {
        id: hubSession.user.id,
        name: hubSession.user.name || hubSession.user.email || "Player",
        email: hubSession.user.email || "",
      }
    : null;

  return (
    <HubNavigationProvider value={navigate}>
      {pathname === "/auth" || pathname === "/account" ? (
        <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-[#0B0D14] p-8 text-center text-slate-200">
          <p className="max-w-sm text-sm text-slate-300">
            {hubSession
              ? `Signed in via Game Hub as ${hubSession.user.name || hubSession.user.email}. Manage your account from the Game Hub lobby.`
              : "Sign in from the Game Hub lobby to sync your library across devices."}
          </p>
          <div className="flex items-center gap-2">
            {embedded && (
              <button
                type="button"
                onClick={() => bridgeRef.current?.exitToHub()}
                className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
              >
                Open Game Hub Lobby
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
            >
              Back to PlayQueue
            </button>
          </div>
        </main>
      ) : (
        <PlayQueueApp initialUser={hubUser} />
      )}
    </HubNavigationProvider>
  );
}
