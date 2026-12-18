import {
  ArrowUpRight,
  Blocks,
  Castle,
  Compass,
  Crosshair,
  Gamepad2,
  Gem,
  Layers3,
  Swords,
  Trophy,
  Zap
} from "lucide-react";
import "./GameLauncher.css";

export type GameMode = "bedwars" | "luckyBedwars" | "skywars" | "survival" | "oneBlock" | "creative" | "skyblock" | "smp";

type ModeInfo = {
  id: GameMode;
  name: string;
  subtitle: string;
  tag: string;
  icon: typeof Swords;
  tone: string;
  route: string;
};

const modes: ModeInfo[] = [
  { id: "bedwars", name: "Bedwars", subtitle: "Protect your bed. Break theirs.", tag: "PVP FAVOURITE", icon: Swords, tone: "bedwars", route: "/game/bedwars" },
  { id: "luckyBedwars", name: "Lucky Bedwars", subtitle: "Bedwars, with a little chaos.", tag: "PARTY MODE", icon: Gem, tone: "lucky", route: "/game/luckyBedwars" },
  { id: "skywars", name: "Skywars", subtitle: "Loot up and own the islands.", tag: "PVP", icon: Zap, tone: "skywars", route: "/game/skywars" },
  { id: "survival", name: "Survival", subtitle: "Build, explore and survive.", tag: "CLASSIC", icon: Compass, tone: "survival", route: "/game/survival" },
  { id: "oneBlock", name: "One Block", subtitle: "Start with one block. Go big.", tag: "PROGRESSION", icon: Blocks, tone: "oneblock", route: "/game/oneBlock" },
  { id: "skyblock", name: "Skyblock", subtitle: "Make an island your own.", tag: "SANDBOX", icon: Layers3, tone: "skyblock", route: "/game/skyblock" },
  { id: "creative", name: "Creative", subtitle: "Build without limits.", tag: "BUILD", icon: Castle, tone: "creative", route: "/game/creative" },
  { id: "smp", name: "Bloxd SMP", subtitle: "A shared survival world.", tag: "MULTIPLAYER", icon: Gamepad2, tone: "smp", route: "/game/smp" }
];

export function GameLauncher({ onLaunch, onTool }: {
  onLaunch: (mode: GameMode, route: string) => void;
  onTool: (tool: "crosshair" | "hud" | "profiles") => void;
}) {
  return (
    <main className="launcher-page">
      <section className="launcher-hero">
        <div className="launcher-hero-copy">
          <div className="launcher-kicker"><span className="launcher-live-dot" /> NORA GAME HUB <span className="launcher-version">0.1.7</span></div>
          <h1>Queue up.<br/><span>Lock in.</span></h1>
          <p>Your Bloxd worlds, one clean launchpad. Pick a mode and jump straight in.</p>
          <div className="launcher-hero-actions">
            <button className="launcher-primary-action" onClick={() => onLaunch("bedwars", "/game/bedwars")}><Swords size={17}/> PLAY BEDWARS <ArrowUpRight size={15}/></button>
            <span className="launcher-trust"><span/> OFFICIAL BLOXD SESSION</span>
          </div>
        </div>
        <div className="launcher-hero-visual" aria-hidden="true">
          <div className="launcher-ring ring-one"/><div className="launcher-ring ring-two"/>
          <div className="launcher-cube cube-back"/><div className="launcher-cube cube-front"/>
          <div className="launcher-visual-label">NORA<br/><b>PVP</b></div>
          <div className="launcher-visual-chip">BEDWARS / 01</div>
        </div>
        <div className="launcher-hero-bottom"><span>01 / GAME LIBRARY</span><span>BUILT FOR YOUR NEXT MATCH <Zap size={12}/></span></div>
      </section>

      <section className="launcher-modes-section">
        <div className="launcher-section-head">
          <div><span className="launcher-section-kicker">CHOOSE YOUR WORLD</span><h2>Game library</h2></div>
          <span className="launcher-mode-count">08 MODES</span>
        </div>
        <div className="launcher-mode-grid">
          {modes.map((mode, index) => {
            const Icon = mode.icon;
            return <button className={`launcher-mode-card mode-${mode.tone}`} key={mode.id} onClick={() => onLaunch(mode.id, mode.route)}>
              <div className="launcher-mode-art"><div className="launcher-art-glow"/><Icon size={34}/><span className="launcher-art-number">{String(index + 1).padStart(2, "0")}</span></div>
              <div className="launcher-mode-info"><span className="launcher-mode-tag">{mode.tag}</span><h3>{mode.name}</h3><p>{mode.subtitle}</p><span className="launcher-mode-play">LAUNCH MODE <ArrowUpRight size={13}/></span></div>
            </button>;
          })}
        </div>
      </section>

      <section className="launcher-tools-row">
        <div><span className="launcher-section-kicker">YOUR LOADOUT</span><h2>Before you drop in</h2></div>
        <button onClick={() => onTool("crosshair")}><Crosshair size={18}/><span><b>Crosshair</b><small>Build your reticle</small></span><ArrowUpRight size={14}/></button>
        <button onClick={() => onTool("hud")}><Layers3 size={18}/><span><b>HUD Studio</b><small>Arrange your layout</small></span><ArrowUpRight size={14}/></button>
        <button onClick={() => onTool("profiles")}><Trophy size={18}/><span><b>Profiles</b><small>Switch your setup</small></span><ArrowUpRight size={14}/></button>
      </section>
      <p className="launcher-disclaimer">NORA opens the official Bloxd website at the selected game route. Game account, matchmaking and gameplay remain controlled by Bloxd.</p>
    </main>
  );
}
