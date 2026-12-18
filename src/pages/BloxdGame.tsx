import { useEffect, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { LogicalPosition, LogicalSize } from "@tauri-apps/api/dpi";
import { Webview } from "@tauri-apps/api/webview";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { ExternalLink, Gamepad2, ShieldCheck, Wifi } from "lucide-react";
import "./BloxdGame.css";

type SessionState = "starting" | "ready" | "error" | "browser";

export function BloxdGame() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<SessionState>("starting");
  const [error, setError] = useState("");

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
          url: "https://bloxd.io",
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height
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
  }, []);

  return (
    <section className="bloxd-page">
      <div className="bloxd-heading">
        <div>
          <div className="eyebrow"><Gamepad2 size={13} /> NORA PLAY</div>
          <h1>Bloxd<span>.io</span></h1>
          <p>The real game, running inside the NORA desktop window.</p>
        </div>
        <div className="bloxd-session-status">
          <span className={`bloxd-state-dot ${state}`} />
          {state === "ready" ? "SESSION READY" : state === "starting" ? "STARTING SESSION" : state === "browser" ? "DESKTOP APP REQUIRED" : "SESSION ERROR"}
        </div>
      </div>

      <div className="bloxd-toolbar">
        <div className="bloxd-origin"><span className="bloxd-origin-lock">●</span><span>bloxd.io</span><span className="bloxd-origin-note">OFFICIAL WEBSITE</span></div>
        <div className="bloxd-toolbar-note"><Wifi size={13} /> Your Bloxd account stays with Bloxd</div>
      </div>

      <div className="bloxd-webview-frame">
        <div ref={hostRef} className="bloxd-webview-host">
          {state !== "ready" && (
            <div className="bloxd-placeholder">
              {state === "starting" && <><div className="bloxd-loader" /><strong>Connecting to Bloxd.io</strong><p>Loading the official website in its own desktop webview…</p></>}
              {state === "browser" && <><ExternalLink size={25} /><strong>Run NORA as a desktop app</strong><p>The embedded game uses Tauri's native child webview and is not available in a normal browser preview.</p><a href="https://bloxd.io" target="_blank" rel="noreferrer">Open Bloxd.io in this browser <ExternalLink size={13}/></a></>}
              {state === "error" && <><ShieldCheck size={25} /><strong>Bloxd could not be loaded</strong><p>{error || "The embedded session failed to start."}</p><button className="bloxd-retry" onClick={() => window.location.reload()}>Restart NORA</button></>}
            </div>
          )}
        </div>
      </div>

      <div className="bloxd-footnote">
        <ShieldCheck size={14} />
        <span>NORA loads the public Bloxd website without modifying its game code. Sign-in, verification, purchases and gameplay remain entirely under Bloxd's control.</span>
      </div>
    </section>
  );
}
