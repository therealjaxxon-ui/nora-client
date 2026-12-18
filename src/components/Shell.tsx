import type { ReactNode } from "react";
import {
  ChevronDown, CircleHelp, Crosshair, Gamepad2, LayoutDashboard, Palette, Settings2, ShieldCheck, UserRound
} from "lucide-react";
import type { Page } from "../types";

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "bloxd", label: "Play Bloxd", icon: Gamepad2 },
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "crosshair", label: "Crosshair Studio", icon: Crosshair },
  { id: "hud", label: "HUD Studio", icon: Gamepad2 },
  { id: "cosmetics", label: "Cosmetics", icon: Palette },
  { id: "profiles", label: "Profiles", icon: UserRound }
];

export function Shell({
  page, setPage, children
}: { page: Page; setPage: (page: Page) => void; children: ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <div><div className="brand-name">NORA</div><div className="brand-sub">CLIENT</div></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
              <Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>
              {page === item.id && <span className="active-dot" />}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-label">PREFERENCES</div>
          <button className={`nav-item ${page === "settings" ? "active" : ""}`} onClick={() => setPage("settings")}>
            <Settings2 size={17} /><span>Settings</span>
          </button>
          <div className="sidebar-card">
            <div className="sidebar-card-icon"><ShieldCheck size={17}/></div>
            <div><strong>Official website</strong><small>Unmodified game session</small></div>
          </div>
          <div className="user-row">
            <div className="avatar">N</div>
            <div className="user-meta"><strong>Local profile</strong><small>Not signed in to NORA</small></div>
            <ChevronDown size={15} className="muted"/>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>NORA CLIENT</span><span className="crumb-slash">/</span><strong>{navItems.find(n => n.id === page)?.label ?? "Settings"}</strong></div>
          <div className="topbar-right"><span className="status-dot"/><span>DESKTOP MODE</span><div className="topbar-divider"/><button className="icon-button" title="About NORA"><CircleHelp size={17}/></button></div>
        </header>
        <div className="page-content">{children}</div>
        <footer className="footer"><span>NORA CLIENT <b>0.1.6</b></span><span>Independent Bloxd webview client <i>•</i> No game modifications</span></footer>
      </main>
    </div>
  );
}
