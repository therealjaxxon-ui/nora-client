import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Clock3,
  Crosshair,
  Gamepad2,
  Layers3,
  Palette,
  ShieldCheck,
  Sparkles,
  UserRound
} from "lucide-react";
import type { Page } from "../types";

type MenuCard = {
  id: Page;
  title: string;
  description: string;
  status: string;
  statusKind: "ready" | "preview" | "planned";
  icon: typeof Crosshair;
  iconTone: string;
};

const tools: MenuCard[] = [
  {
    id: "bloxd",
    title: "Play Bloxd",
    description: "Open the official Bloxd website in NORA's desktop game view.",
    status: "Embedded website",
    statusKind: "ready",
    icon: Gamepad2,
    iconTone: "menu-icon-green"
  },
  {
    id: "crosshair",
    title: "Crosshair Studio",
    description: "Build a crosshair, tune its details and save local presets.",
    status: "Ready · local",
    statusKind: "ready",
    icon: Crosshair,
    iconTone: "menu-icon-purple"
  },
  {
    id: "hud",
    title: "HUD Studio",
    description: "Arrange a sample interface and explore a HUD layout.",
    status: "Preview",
    statusKind: "preview",
    icon: Gamepad2,
    iconTone: "menu-icon-blue"
  },
  {
    id: "profiles",
    title: "Profiles",
    description: "Save separate local setups and preferences.",
    status: "Early preview",
    statusKind: "preview",
    icon: UserRound,
    iconTone: "menu-icon-green"
  },
  {
    id: "cosmetics",
    title: "Cosmetics",
    description: "Explore local character and skin appearance concepts.",
    status: "Local preview",
    statusKind: "preview",
    icon: Palette,
    iconTone: "menu-icon-pink"
  }
];

export function Overview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="main-menu">
      <section className="menu-welcome">
        <div className="menu-welcome-copy">
          <div className="eyebrow"><Sparkles size={13} /> NORA CLIENT 0.1.6</div>
          <h1>Bloxd, meet<br /><span>NORA.</span></h1>
          <p>Your Bloxd session and local PvP companion tools, together in one desktop workspace.</p>
          <div className="menu-welcome-actions">
            <button className="button button-primary" onClick={() => onNavigate("bloxd")}>
              Play Bloxd <ArrowUpRight size={16} />
            </button>
            <button className="menu-secondary-button" onClick={() => onNavigate("crosshair")}>
              Crosshair Studio <Crosshair size={15} />
            </button>
          </div>
        </div>
        <div className="menu-brand-art" aria-hidden="true">
          <div className="menu-brand-orbit orbit-a" />
          <div className="menu-brand-orbit orbit-b" />
          <div className="menu-brand-core">N</div>
          <span className="menu-brand-caption">PLAY<br />YOUR WAY</span>
        </div>
        <div className="menu-version">NORA CLIENT <b>0.1.6</b></div>
      </section>

      <section className="menu-section">
        <div className="menu-section-heading">
          <div><div className="eyebrow">YOUR TOOLKIT</div><h2>Jump back in</h2></div>
          <span className="menu-section-meta">5 WORKSPACES</span>
        </div>
        <div className="menu-tool-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button className={`menu-tool-card ${tool.id === "bloxd" ? "menu-tool-card-primary" : ""}`} key={tool.id} onClick={() => onNavigate(tool.id)}>
                <div className={`menu-tool-icon ${tool.iconTone}`}><Icon size={19} /></div>
                <div className="menu-tool-card-arrow"><ArrowUpRight size={16} /></div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <span className={`menu-tool-status status-${tool.statusKind}`}>
                  <span />{tool.status}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="menu-bottom-grid">
        <div className="menu-panel menu-progress-panel">
          <div className="menu-panel-heading">
            <div className="menu-panel-icon"><Activity size={17} /></div>
            <div><h3>Project status</h3><p>The first real game integration is here.</p></div>
          </div>
          <div className="menu-progress-items">
            <div><CircleCheck size={15} /><span>Official Bloxd website embedded</span><b>BUILT</b></div>
            <div><CircleCheck size={15} /><span>Local Crosshair Studio</span><b>BUILT</b></div>
            <div><Clock3 size={15} /><span>PvP menu and deeper tools</span><b>NEXT</b></div>
          </div>
          <button className="menu-text-link" onClick={() => onNavigate("profiles")}>Explore local profiles <ArrowRight size={14} /></button>
        </div>

        <div className="menu-panel menu-safety-panel">
          <div className="menu-panel-heading">
            <div className="menu-panel-icon safety"><ShieldCheck size={17} /></div>
            <div><h3>Independent by design</h3><p>NORA and Bloxd remain separate products.</p></div>
          </div>
          <div className="menu-safety-state"><span className="menu-safety-dot" /> UNMODIFIED BLOXD WEBSITE</div>
          <p className="menu-safety-copy">NORA loads the public Bloxd website in a native webview. It does not alter game code, automate play or read Bloxd account data.</p>
          <button className="menu-text-link" onClick={() => onNavigate("settings")}>Review preferences <ArrowRight size={14} /></button>
        </div>
      </section>

      <div className="menu-footer-note">
        <Layers3 size={14} />
        <span>One workspace, steadily getting better.</span>
        <button onClick={() => onNavigate("settings")}>App settings <ArrowRight size={13} /></button>
      </div>
    </div>
  );
}
