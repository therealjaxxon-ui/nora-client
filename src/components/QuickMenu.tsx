import { useEffect, useMemo, useState } from "react";
import { Activity, Blocks, Crosshair, Gamepad2, Layers3, Palette, Search, Settings2, UserRound, Users, X } from "lucide-react";
import type { ModuleId, ModuleState } from "../lib/moduleRegistry";
import type { Page, QuickMenuShortcut } from "../types";
import "./QuickMenu.css";

const entries: { id: Page; label: string; description: string; icon: typeof Gamepad2; moduleId?: ModuleId }[] = [
  { id: "launcher", label: "Play", description: "Return to the NORA game launcher", icon: Gamepad2 },
  { id: "bloxd", label: "Active session", description: "Open the current Bloxd session", icon: Activity },
  { id: "accounts", label: "Accounts", description: "Switch or manage local sessions", icon: Users },
  { id: "modules", label: "Module Center", description: "Manage NORA's local modules", icon: Blocks },
  { id: "crosshair", label: "Crosshair Studio", description: "Tune your crosshair preview", icon: Crosshair, moduleId: "crosshair-studio" },
  { id: "hud", label: "HUD Studio", description: "Arrange your local HUD layout", icon: Layers3, moduleId: "hud-studio" },
  { id: "cosmetics", label: "Cosmetics Preview", description: "Preview a local character look", icon: Palette, moduleId: "cosmetics-preview" },
  { id: "profiles", label: "Profiles", description: "Manage saved NORA loadouts", icon: UserRound, moduleId: "local-profiles" },
  { id: "settings", label: "Settings", description: "Configure the NORA desktop app", icon: Settings2 }
];

const shortcutLabel: Record<QuickMenuShortcut, string> = { ShiftRight: "RIGHT SHIFT", F8: "F8", F9: "F9" };

export function QuickMenu({ open, onClose, onNavigate, moduleState, shortcut, overlayMode = false }: {
  open: boolean; onClose: () => void; onNavigate: (page: Page) => void;
  moduleState: ModuleState; shortcut: QuickMenuShortcut; overlayMode?: boolean;
}) {
  const [query, setQuery] = useState("");
  const visibleEntries = useMemo(() => entries.filter(entry => {
    if (entry.moduleId && !moduleState[entry.moduleId].enabled) return false;
    return (entry.label + " " + entry.description).toLowerCase().includes(query.trim().toLowerCase());
  }), [moduleState, query]);

  useEffect(() => { if (!open) setQuery(""); }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onClose(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return <div className="nora-quick-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="nora-quick-menu" role="dialog" aria-modal="true" aria-label="NORA quick menu">
      <header className="nora-quick-header"><div className="nora-quick-brand"><span className="nora-quick-mark">N</span><span><strong>NORA QUICK MENU</strong><small>YOUR NEXT MOVE, ONE KEY AWAY</small></span></div><button className="nora-quick-close" onClick={onClose} aria-label="Close quick menu"><X size={17}/></button></header>
      <label className="nora-quick-search"><Search size={17}/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tools and pages..." /><kbd>ESC</kbd></label>
      <div className="nora-quick-section-label">QUICK NAVIGATION</div>
      <div className="nora-quick-list">{visibleEntries.map(entry => { const Icon = entry.icon; return <button className="nora-quick-entry" key={entry.id} onClick={() => { onNavigate(entry.id); onClose(); }}><span className="nora-quick-entry-icon"><Icon size={17}/></span><span className="nora-quick-entry-copy"><strong>{entry.label}</strong><small>{entry.description}</small></span><span className="nora-quick-arrow">↗</span></button>; })}{visibleEntries.length === 0 && <div className="nora-quick-empty">No matching NORA pages.</div>}</div>
      <footer className="nora-quick-footer"><span><i/> {overlayMode ? "NATIVE OVERLAY CONTROLS" : "LOCAL NORA CONTROLS"}</span><span>OPEN: <b>{shortcutLabel[shortcut]}</b></span></footer>
      <p className="nora-quick-disclaimer">{overlayMode ? "NORA overlay window · Bloxd game code remains unmodified." : "This menu belongs to the NORA desktop window. It is not an in-game overlay and does not modify Bloxd."}</p>
    </section>
  </div>;
}
