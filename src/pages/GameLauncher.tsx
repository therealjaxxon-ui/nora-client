import {
  ArrowRight, ArrowUpRight, Blocks, Castle, Check, ChevronRight, Compass, Crosshair, Gamepad2, Gem, Layers3, Shield, Swords, Trophy, Zap
} from "lucide-react";
import "./GameLauncher.css";

export type GameMode = "bedwars" | "luckyBedwars" | "skywars" | "survival" | "oneBlock" | "creative" | "skyblock" | "smp";

type ModeInfo = {
  id: GameMode;
  name: string;
  description: string;
  category: string;
  icon: typeof Swords;
  tone: string;
  route: string;
};

const modes: ModeInfo[] = [
  { id: "bedwars", name: "Bedwars", description: "Protect your bed. Break theirs.", category: "COMPETITIVE", icon: Swords, tone: "bedwars", route: "/game/bedwars" },
  { id: "luckyBedwars", name: "Lucky Bedwars", description: "A little chaos changes everything.", category: "PARTY PVP", icon: Gem, tone: "lucky", route: "/game/luckyBedwars" },
  { id: "skywars", name: "Skywars", description: "Loot fast. Own the islands.", category: "PVP", icon: Zap, tone: "skywars", route: "/game/skywars" },
  { id: "survival", name: "Survival", description: "Build, explore and stay alive.", category: "SURVIVAL", icon: Compass, tone: "survival", route: "/game/survival" },
  { id: "oneBlock", name: "One Block", description: "One block. A whole new world.", category: "PROGRESSION", icon: Blocks, tone: "oneblock", route: "/game/oneBlock" },
  { id: "skyblock", name: "Skyblock", description: "Turn a tiny island into an empire.", category: "SANDBOX", icon: Layers3, tone: "skyblock", route: "/game/skyblock" },
  { id: "creative", name: "Creative", description: "Your build. Your rules.", category: "BUILDING", icon: Castle, tone: "creative", route: "/game/creative" },
  { id: "smp", name: "Bloxd SMP", description: "A shared world to make your own.", category: "MULTIPLAYER", icon: Gamepad2, tone: "smp", route: "/game/smp" }
];

export function GameLauncher({ onLaunch, onTool, accountName }: {
  onLaunch: (mode: GameMode, route: string) => void;
  onTool: (tool: "crosshair" | "hud" | "profiles" | "accounts") => void;
  accountName: string;
}) {
  return (
    <main className="nora20-launcher">
      <section className="nora20-welcome-row">
        <div>
          <div className="nora20-overline"><span className="nora20-overline-line"/> YOUR NEXT MATCH STARTS HERE</div>
          <h1>Make your<br/><span>move.</span></h1>
          <p className="nora20-intro">A focused launchpad for the modes you play. No clutter. Just get in and play.</p>
        </div>
        <div className="nora20-welcome-stamp" aria-hidden="true"><span>N</span><small>PLAY<br/>YOUR WAY</small></div>
      </section>

      <section className="nora20-featured">
        <div className="nora20-featured-art" aria-hidden="true">
          <div className="nora20-art-grid"/>
          <div className="nora20-art-orbit nora20-art-orbit-one"/>
          <div className="nora20-art-orbit nora20-art-orbit-two"/>
          <div className="nora20-art-emblem"><Swords size={62} strokeWidth={1.35}/></div>
          <span className="nora20-art-index">N / 001</span>
          <span className="nora20-art-coordinate">BEDWARS DIVISION</span>
        </div>
        <div className="nora20-featured-content">
          <div className="nora20-featured-kicker"><span className="nora20-featured-dot"/> FEATURED MODE <span className="nora20-featured-number">01 / 08</span></div>
          <h2>Bedwars</h2>
          <p>Defend your bed. Take theirs. The NORA launchpad puts your main mode one click away.</p>
          <div className="nora20-featured-tags"><span><Shield size={13}/> TEAM PVP</span><span><Zap size={13}/> FAST-PACED</span></div>
          <button className="nora20-launch-button" onClick={() => onLaunch("bedwars", "/game/bedwars")}><Swords size={17}/> LAUNCH BEDWARS <ArrowRight size={16}/></button>
          <div className="nora20-featured-footnote">OPENS THE OFFICIAL BLOXD GAME SESSION</div>
        </div>
      </section>

      <section className="nora20-mode-section">
        <div className="nora20-section-heading">
          <div><div className="nora20-overline"><span className="nora20-overline-line"/> PICK YOUR MODE</div><h2>Game library <span>08</span></h2></div>
          <div className="nora20-section-side">ALL MODES <ChevronRight size={14}/></div>
        </div>
        <div className="nora20-mode-grid">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <button className={`nora20-mode-card nora20-mode-${mode.tone}`} key={mode.id} onClick={() => onLaunch(mode.id, mode.route)}>
                <div className="nora20-mode-card-top"><span>{String(index + 1).padStart(2, "0")}</span><ArrowUpRight size={15}/></div>
                <div className="nora20-mode-symbol"><Icon size={25} strokeWidth={1.7}/></div>
                <div className="nora20-mode-category">{mode.category}</div>
                <h3>{mode.name}</h3>
                <p>{mode.description}</p>
                <div className="nora20-mode-bottom"><span>OPEN MODE</span><span className="nora20-mode-arrow"><ArrowRight size={14}/></span></div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="nora20-prep-section">
        <div className="nora20-prep-heading"><div className="nora20-overline"><span className="nora20-overline-line"/> YOUR SETUP</div><h2>Dial in before you drop.</h2></div>
        <button className="nora20-prep-card" onClick={() => onTool("crosshair")}><span className="nora20-prep-icon"><Crosshair size={18}/></span><span><strong>Crosshair Studio</strong><small>Shape your reticle</small></span><ArrowUpRight size={15}/></button>
        <button className="nora20-prep-card" onClick={() => onTool("hud")}><span className="nora20-prep-icon"><Layers3 size={18}/></span><span><strong>HUD Studio</strong><small>Arrange your layout</small></span><ArrowUpRight size={15}/></button>
        <button className="nora20-prep-card" onClick={() => onTool("profiles")}><span className="nora20-prep-icon"><Trophy size={18}/></span><span><strong>Profiles</strong><small>Save your setup</small></span><ArrowUpRight size={15}/></button>
      </section>

      <div className="nora20-session-strip">
        <span className="nora20-session-icon"><Check size={14}/></span>
        <span><strong>{accountName}</strong><small>Selected local account</small></span>
        <button onClick={() => onTool("accounts")}>SWITCH ACCOUNT <ArrowUpRight size={13}/></button>
        <span className="nora20-session-note">GAMEPLAY & SIGN-IN REMAIN ON BLOXD</span>
      </div>
      <p className="nora20-disclaimer">NORA is an independent desktop client. Game modes open on the official Bloxd website, which remains unmodified.</p>
    </main>
  );
}
