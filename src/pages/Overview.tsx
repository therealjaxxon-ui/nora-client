import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  Clock3,
  Crosshair,
  Gamepad2,
  Layers3,
  Palette,
  Settings2,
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
    description: "A home for separate setups and saved preferences.",
    status: "In development",
    statusKind: "planned",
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
          <div className="eyebrow"><Sparkles size={13} /> NORA WORKSPACE</div>
          <h1>Your setup.<br /><span>Your way.</span></h1>
          <p>Everything you need to shape your NORA experience, in one place.</p>
          <div className="menu-welcome-actions">
            <button className="button button-primary" onClick={() => onNavigate("crosshair")}>
              Open Crosshair Studio <ArrowUpRight size={16} />
            </button>
            <button className="menu-secondary-button" onClick={() => onNavigate("settings")}>
              Preferences <Settings2 size={15} />
            </button>
          </div>
        </div>
        <div className="menu-brand-art" aria-hidden="true">
          <div className="menu-brand-orbit orbit-a" />
          <div className="menu-brand-orbit orbit-b" />
          <div className="menu-brand-core">N</div>
          <span className="menu-brand-caption">DESIGNED<br />AROUND YOU</span>
        </div>
        <div className="menu-version">NORA CLIENT <b>0.1 FOUNDATION</b></div>
      </section>

      <section className="menu-section">
        <div className="menu-section-heading">
          <div><div className="eyebrow">YOUR TOOLKIT</div><h2>Jump back in</h2></div>
          <span className="menu-section-meta">4 WORKSPACES</span>
        </div>
        <div className="menu-tool-grid">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button className="menu-tool-card" key={tool.id} onClick={() => onNavigate(tool.id)}>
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
            <div><h3>Project status</h3><p>The foundation is taking shape.</p></div>
          </div>
          <div className="menu-progress-line">
            <div><span>Foundation milestone</span><strong>In progress</strong></div>
            <div className="menu-progress-track"><span /></div>
          </div>
          <div className="menu-progress-items">
            <div><CircleCheck size={15} /><span>Desktop shell and navigation</span><b>DONE</b></div>
            <div><CircleCheck size={15} /><span>Crosshair Studio first build</span><b>BUILT</b></div>
            <div><Clock3 size={15} /><span>Profiles and deeper tools</span><b>NEXT</b></div>
          </div>
          <button className="menu-text-link" onClick={() => onNavigate("profiles")}>Explore the next tool <ArrowRight size={14} /></button>
        </div>

        <div className="menu-panel menu-safety-panel">
          <div className="menu-panel-heading">
            <div className="menu-panel-icon safety"><ShieldCheck size={17} /></div>
            <div><h3>Independent by design</h3><p>NORA runs locally on your device.</p></div>
          </div>
          <div className="menu-safety-state"><span className="menu-safety-dot" /> GAME INTEGRATION DISABLED</div>
          <p className="menu-safety-copy">NORA does not inject into, automate, modify or communicate with Bloxd.io. The tools here are standalone previews and local preferences.</p>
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
