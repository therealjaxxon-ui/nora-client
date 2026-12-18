import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Activity, Blocks, ChevronDown, Crosshair, Gamepad2, Layers3, Palette, Settings2, ShieldCheck, UserRound, Users, Zap } from "lucide-react";
import type { ModuleId, ModuleState } from "../lib/moduleRegistry";
import type { Page, QuickMenuShortcut } from "../types";
import { QuickMenu } from "./QuickMenu";

const playItems: { id: Page; label: string; icon: typeof Gamepad2 }[] = [
  { id: "launcher", label: "Play", icon: Gamepad2 },
  { id: "bloxd", label: "Active session", icon: Activity },
  { id: "accounts", label: "Accounts", icon: Users }
];
const toolItems: { id: Page; label: string; icon: typeof Crosshair; moduleId: ModuleId }[] = [
  { id: "crosshair", label: "Crosshair Studio", icon: Crosshair, moduleId: "crosshair-studio" },
  { id: "hud", label: "HUD Studio", icon: Layers3, moduleId: "hud-studio" },
  { id: "cosmetics", label: "Cosmetics", icon: Palette, moduleId: "cosmetics-preview" },
  { id: "profiles", label: "Profiles", icon: UserRound, moduleId: "local-profiles" }
];
const pageLabels: Partial<Record<Page, string>> = {
  launcher: "Play", bloxd: "Active session", accounts: "Accounts", overview: "Overview",
  crosshair: "Crosshair Studio", hud: "HUD Studio", cosmetics: "Cosmetics",
  profiles: "Profiles", settings: "Settings", modules: "Module Center"
};

export function Shell({ page, setPage, children, activeAccountName, moduleState, quickMenuShortcut }: {
  page: Page; setPage: (page: Page) => void; children: ReactNode;
  activeAccountName: string; moduleState: ModuleState; quickMenuShortcut: QuickMenuShortcut;
}) {
  const [quickMenuOpen, setQuickMenuOpen] = useState(false);
  const closeQuickMenu = useCallback(() => setQuickMenuOpen(false), []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = !!target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName));
      if (event.key === "Escape" && quickMenuOpen) { event.preventDefault(); closeQuickMenu(); return; }
      if (typing || event.repeat) return;
      const matches = quickMenuShortcut === "ShiftRight" ? event.code === "ShiftRight" : event.code === quickMenuShortcut;
      if (matches) { event.preventDefault(); setQuickMenuOpen(open => !open); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickMenuOpen, quickMenuShortcut, closeQuickMenu]);
  return <div className="app-shell nora20-shell">
    <aside className="sidebar nora20-sidebar">
      <button className="nora20-brand" onClick={() => setPage("launcher")} aria-label="NORA home">
        <span className="nora20-brand-mark"><span>N</span><i/></span>
        <span className="nora20-brand-copy"><strong>NORA</strong><small>COMPETITIVE CLIENT</small></span>
        <span className="nora20-brand-version">03</span>
      </button>
      <div className="nora20-sidebar-caption">WORKSPACE</div>
      <nav className="nora20-nav">{playItems.map(item => {
        const Icon = item.icon; const active = page === item.id;
        return <button key={item.id} className={`nora20-nav-item ${active ? "is-active" : ""}`} onClick={() => setPage(item.id)} aria-current={active ? "page" : undefined}>
          <Icon size={17} strokeWidth={1.9}/><span>{item.label}</span>{active && <span className="nora20-nav-indicator"/>}
        </button>;
      })}</nav>
      <div className="nora20-sidebar-caption nora20-tools-caption">NORA CORE</div>
      <nav className="nora20-nav"><button className={`nora20-nav-item ${page === "modules" ? "is-active" : ""}`} onClick={() => setPage("modules")} aria-current={page === "modules" ? "page" : undefined}>
        <Blocks size={17} strokeWidth={1.9}/><span>Module Center</span>{page === "modules" && <span className="nora20-nav-indicator"/>}
      </button></nav>
      <div className="nora20-sidebar-caption nora20-tools-caption">LOADOUT TOOLS</div>
      <nav className="nora20-nav">{toolItems.map(item => {
        const Icon = item.icon; const active = page === item.id; const enabled = moduleState[item.moduleId].enabled;
        return <button key={item.id} className={`nora20-nav-item ${active ? "is-active" : ""} ${!enabled ? "module-nav-disabled" : ""}`} onClick={() => setPage(item.id)} disabled={!enabled} title={!enabled ? "Enable this module in Module Center" : item.label} aria-current={active ? "page" : undefined}>
          <Icon size={17} strokeWidth={1.9}/><span>{item.label}</span>{!enabled && <span className="module-nav-off">OFF</span>}{active && <span className="nora20-nav-indicator"/>}
        </button>;
      })}</nav>
      <div className="nora20-sidebar-spacer"/>
      <div className="nora20-integrity"><div className="nora20-integrity-icon"><ShieldCheck size={16}/></div><div><strong>Official game client</strong><small>Bloxd runs unmodified</small></div><span className="nora20-integrity-dot"/></div>
      <button className={`nora20-settings-link ${page === "settings" ? "is-active" : ""}`} onClick={() => setPage("settings")}><Settings2 size={17}/><span>Settings</span></button>
      <button className="nora20-account-switch" onClick={() => setPage("accounts")} title="Manage Bloxd accounts">
        <span className="nora20-account-avatar">{activeAccountName.slice(0, 1).toUpperCase() || "B"}</span>
        <span className="nora20-account-copy"><strong>{activeAccountName}</strong><small>Selected account</small></span><ChevronDown size={15}/>
      </button>
    </aside>
    <main className="main-area nora20-main">
      <header className="nora20-topbar"><div className="nora20-breadcrumb"><span className="nora20-breadcrumb-root">NORA</span><span className="nora20-breadcrumb-slash">/</span><strong>{pageLabels[page] ?? "Workspace"}</strong></div>
        <div className="nora20-topbar-meta"><span className="nora20-topbar-mark"><Zap size={12} fill="currentColor"/></span><span>BUILT FOR THE NEXT MATCH</span><span className="nora20-topbar-divider"/><span className="nora20-build-label">0.3.0</span></div>
      </header>
      <div className="page-content nora20-page-content">{children}</div>
      <footer className="footer nora20-footer"><span><b>NORA CLIENT</b> <i>0.3.0</i></span><span>Independent PvP desktop client <i>·</i> Official Bloxd session</span></footer>
    </main>
    <QuickMenu open={quickMenuOpen} onClose={closeQuickMenu} onNavigate={setPage} moduleState={moduleState} shortcut={quickMenuShortcut}/>
  </div>;
}
