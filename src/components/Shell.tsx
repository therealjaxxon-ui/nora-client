import type { ReactNode } from "react";
import {
  Activity, ChevronDown, Crosshair, Gamepad2, Layers3, Palette, Settings2, ShieldCheck, UserRound, Users, Zap
} from "lucide-react";
import type { Page } from "../types";
import "../nora020.css";

const playItems: { id: Page; label: string; icon: typeof Gamepad2 }[] = [
  { id: "launcher", label: "Play", icon: Gamepad2 },
  { id: "bloxd", label: "Active session", icon: Activity },
  { id: "accounts", label: "Accounts", icon: Users }
];

const toolItems: { id: Page; label: string; icon: typeof Crosshair }[] = [
  { id: "crosshair", label: "Crosshair Studio", icon: Crosshair },
  { id: "hud", label: "HUD Studio", icon: Layers3 },
  { id: "cosmetics", label: "Cosmetics", icon: Palette },
  { id: "profiles", label: "Profiles", icon: UserRound }
];

const pageLabels: Partial<Record<Page, string>> = {
  launcher: "Play",
  bloxd: "Active session",
  accounts: "Accounts",
  overview: "Overview",
  crosshair: "Crosshair Studio",
  hud: "HUD Studio",
  cosmetics: "Cosmetics",
  profiles: "Profiles",
  settings: "Settings"
};

export function Shell({
  page, setPage, children, activeAccountName
}: {
  page: Page;
  setPage: (page: Page) => void;
  children: ReactNode;
  activeAccountName: string;
}) {
  const renderNav = (items: typeof playItems) => items.map(item => {
    const Icon = item.icon;
    const active = page === item.id;
    return (
      <button key={item.id} className={`nora20-nav-item ${active ? "is-active" : ""}`} onClick={() => setPage(item.id)} aria-current={active ? "page" : undefined}>
        <Icon size={17} strokeWidth={1.9}/>
        <span>{item.label}</span>
        {active && <span className="nora20-nav-indicator"/>}
      </button>
    );
  });

  return (
    <div className="app-shell nora20-shell">
      <aside className="nora20-sidebar">
        <button className="nora20-brand" onClick={() => setPage("launcher")} aria-label="NORA home">
          <span className="nora20-brand-mark"><span>N</span><i/></span>
          <span className="nora20-brand-copy"><strong>NORA</strong><small>COMPETITIVE CLIENT</small></span>
          <span className="nora20-brand-version">02</span>
        </button>

        <div className="nora20-sidebar-caption">WORKSPACE</div>
        <nav className="nora20-nav">{renderNav(playItems)}</nav>

        <div className="nora20-sidebar-caption nora20-tools-caption">LOADOUT TOOLS</div>
        <nav className="nora20-nav">
          {toolItems.map(item => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button key={item.id} className={`nora20-nav-item ${active ? "is-active" : ""}`} onClick={() => setPage(item.id)} aria-current={active ? "page" : undefined}>
                <Icon size={17} strokeWidth={1.9}/>
                <span>{item.label}</span>
                {active && <span className="nora20-nav-indicator"/>}
              </button>
            );
          })}
        </nav>

        <div className="nora20-sidebar-spacer"/>
        <div className="nora20-integrity">
          <div className="nora20-integrity-icon"><ShieldCheck size={16}/></div>
          <div><strong>Official game client</strong><small>Bloxd runs unmodified</small></div>
          <span className="nora20-integrity-dot"/>
        </div>
        <button className={`nora20-settings-link ${page === "settings" ? "is-active" : ""}`} onClick={() => setPage("settings")}>
          <Settings2 size={17}/><span>Settings</span>
        </button>
        <button className="nora20-account-switch" onClick={() => setPage("accounts")} title="Manage Bloxd accounts">
          <span className="nora20-account-avatar">{activeAccountName.slice(0, 1).toUpperCase() || "B"}</span>
          <span className="nora20-account-copy"><strong>{activeAccountName}</strong><small>Selected account</small></span>
          <ChevronDown size={15}/>
        </button>
      </aside>

      <main className="main-area nora20-main">
        <header className="nora20-topbar">
          <div className="nora20-breadcrumb"><span className="nora20-breadcrumb-root">NORA</span><span className="nora20-breadcrumb-slash">/</span><strong>{pageLabels[page] ?? "Workspace"}</strong></div>
          <div className="nora20-topbar-meta"><span className="nora20-topbar-mark"><Zap size={12} fill="currentColor"/></span><span>BUILT FOR THE NEXT MATCH</span><span className="nora20-topbar-divider"/><span className="nora20-build-label">0.2.0</span></div>
        </header>
        <div className="page-content nora20-page-content">{children}</div>
        <footer className="footer nora20-footer"><span><b>NORA CLIENT</b> <i>0.2.0</i></span><span>Independent PvP desktop client <i>·</i> Official Bloxd session</span></footer>
      </main>
    </div>
  );
}
