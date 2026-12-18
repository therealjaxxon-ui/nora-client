import type { ReactNode } from "react";
import {
  ChevronDown, CircleHelp, Crosshair, Gamepad2, LayoutDashboard, Palette, Settings2, ShieldCheck, UserRound, Users
} from "lucide-react";
import type { Page } from "../types";

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "launcher", label: "Game Library", icon: LayoutDashboard },
  { id: "bloxd", label: "Game Session", icon: Gamepad2 },
  { id: "accounts", label: "Accounts", icon: Users },
  { id: "crosshair", label: "Crosshair Studio", icon: Crosshair },
  { id: "hud", label: "HUD Studio", icon: Gamepad2 },
  { id: "cosmetics", label: "Cosmetics", icon: Palette },
  { id: "profiles", label: "Profiles", icon: UserRound }
];

export function Shell({
  page, setPage, children, activeAccountName
}: { page: Page; setPage: (page: Page) => void; children: ReactNode; activeAccountName: string }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <div><div className="brand-name">NORA</div><div className="brand-sub">PVP CLIENT</div></div>
        </div>
        <div className="nav-label">PLAY</div>
        <nav>
          {navItems.slice(0, 3).map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
              <Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>
              {page === item.id && <span className="active-dot" />}
            </button>;
          })}
        </nav>
        <div className="nav-label">NORA TOOLS</div>
        <nav>
          {navItems.slice(3).map(item => {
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
            <div><strong>Official game session</strong><small>Bloxd website · unmodified</small></div>
          </div>
          <button className="user-row account-switch-shortcut" onClick={() => setPage("accounts")} title="Manage Bloxd accounts">
            <div className="avatar">{activeAccountName.slice(0, 1).toUpperCase() || "B"}</div>
            <div className="user-meta"><strong>{activeAccountName}</strong><small>Selected Bloxd account</small></div>
            <ChevronDown size={15} className="muted"/>
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>NORA CLIENT</span><span className="crumb-slash">/</span><strong>{navItems.find(n => n.id === page)?.label ?? (page === "settings" ? "Settings" : "Workspace")}</strong></div>
          <div className="topbar-right"><span className="status-dot"/><span>DESKTOP MODE</span><div className="topbar-divider"/><button className="icon-button" title="About NORA"><CircleHelp size={17}/></button></div>
        </header>
        <div className="page-content">{children}</div>
        <footer className="footer"><span>NORA CLIENT <b>0.1.8</b></span><span>Independent Bloxd PvP client <i>•</i> Official game session</span></footer>
      </main>
    </div>
  );
}
