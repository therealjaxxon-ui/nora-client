import { useEffect, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { LogicalPosition, LogicalSize } from "@tauri-apps/api/dpi";
import { Webview } from "@tauri-apps/api/webview";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { ArrowLeft, ExternalLink, Gamepad2, ShieldCheck, Wifi } from "lucide-react";
import type { GameMode } from "./GameLauncher";
import "./BloxdGame.css";

type SessionState = "starting" | "ready" | "error" | "browser";

const approvedRoutes: Record<GameMode, string> = {
  bedwars: "/game/bedwars",
  luckyBedwars: "/game/luckyBedwars",
  skywars: "/game/skywars",
  survival: "/game/survival",
  oneBlock: "/game/oneBlock",
  creative: "/game/creative",
  skyblock: "/game/skyblock",
  smp: "/game/smp"
};

const modeNames: Record<GameMode, string> = {
  bedwars: "Bedwars",
  luckyBedwars: "Lucky Bedwars",
  skywars: "Skywars",
  survival: "Survival",
  oneBlock: "One Block",
  creative: "Creative",
  skyblock: "Skyblock",
  smp: "Bloxd SMP"
};

export function BloxdGame({ path, mode, accountId, accountName, onBack }: {
  path: string;
  mode: GameMode;
  accountId: string;
  accountName: string;
  onBack: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<SessionState>("starting");
  const [error, setError] = useState("");
  const safePath = approvedRoutes[mode] === path ? path : approvedRoutes.bedwars;
  const safeAccountId = /^[a-z0-9-]{1,64}$/.test(accountId) ? accountId : "default";
  const accountDataDirectory = safeAccountId === "default" ? undefined : `bloxd-accounts/${safeAccountId}`;

  useEffect(() => {
    if (!isTauri()) {
      setState("browser");
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    let child: Webview | null = null;
    let disposed = false;
    let resizeObserver: ResizeObserver | null = null;

    const placeWebview = async () => {
      if (!child || disposed || !host.isConnected) return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;

      try {
        await Promise.all([
          child.setPosition(new LogicalPosition(rect.left, rect.top)),
          child.setSize(new LogicalSize(rect.width, rect.height))
        ]);
      } catch (reason) {
        if (!disposed) {
          setError(reason instanceof Error ? reason.message : String(reason));
          setState("error");
        }
      }
    };

    const createWebview = () => {
      if (disposed || child) return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) {
        requestAnimationFrame(createWebview);
        return;
      }

      try {
        child = new Webview(getCurrentWindow(), "bloxd-session", {
          url: `https://bloxd.io${safePath}`,
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          ...(accountDataDirectory ? { dataDirectory: accountDataDirectory } : {})
        });

        child.once("tauri://created", () => {
          if (!disposed) setState("ready");
        });

        child.once("tauri://error", () => {
          if (!disposed) {
            setError("The Bloxd webview could not be created. Check the desktop webview runtime and network connection.");
            setState("error");
          }
        });
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : String(reason));
        setState("error");
      }
    };

    createWebview();
    resizeObserver = new ResizeObserver(() => void placeWebview());
    resizeObserver.observe(host);
    window.addEventListener("resize", placeWebview);

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", placeWebview);
      if (child) void child.close().catch(() => undefined);
    };
  }, [safePath, accountDataDirectory]);

  return (
    <section className="bloxd-page">
      <div className="bloxd-heading">
        <div>
          <button className="bloxd-back-button" onClick={onBack}><ArrowLeft size={14}/> GAME LIBRARY</button>
          <div className="eyebrow"><Gamepad2 size={13} /> NORA GAME SESSION</div>
          <h1>{modeNames[mode]}<span> / BLOXD</span></h1>
          <p>Playing as <strong>{accountName}</strong> · this account has its own browser session.</p>
        </div>
        <div className="bloxd-session-status">
          <span className={`bloxd-state-dot ${state}`} />
          {state === "ready" ? "SESSION READY" : state === "starting" ? "STARTING SESSION" : state === "browser" ? "DESKTOP APP REQUIRED" : "SESSION ERROR"}
        </div>
      </div>

      <div className="bloxd-toolbar">
        <div className="bloxd-origin"><span className="bloxd-origin-lock">●</span><span>bloxd.io</span><span className="bloxd-origin-note">OFFICIAL WEBSITE</span></div>
        <div className="bloxd-toolbar-note"><Wifi size={13} /> Account: {accountName}</div>
      </div>

      <div className="bloxd-webview-frame">
        <div ref={hostRef} className="bloxd-webview-host">
          {state !== "ready" && (
            <div className="bloxd-placeholder">
              {state === "starting" && <><div className="bloxd-loader" /><strong>Launching {modeNames[mode]}</strong><p>Opening Bloxd with the saved browser session for {accountName}…</p></>}
              {state === "browser" && <><ExternalLink size={25} /><strong>Run NORA as a desktop app</strong><p>The embedded game uses Tauri's native child webview and is not available in a normal browser preview.</p><a href={`https://bloxd.io${safePath}`} target="_blank" rel="noreferrer">Open {modeNames[mode]} in this browser <ExternalLink size={13}/></a></>}
              {state === "error" && <><ShieldCheck size={25} /><strong>Bloxd could not be loaded</strong><p>{error || "The embedded session failed to start."}</p><button className="bloxd-retry" onClick={() => window.location.reload()}>Restart NORA</button></>}
            </div>
          )}
        </div>
      </div>

      <div className="bloxd-footnote">
        <ShieldCheck size={14} />
        <span>Bloxd handles authentication and gameplay. Each NORA account uses its own browser data directory; passwords are never stored by NORA.</span>
      </div>
    </section>
  );
}
