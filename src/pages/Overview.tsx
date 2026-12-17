import { ArrowUpRight, Check, ChevronRight, CircleGauge, Crosshair, Gamepad2, Palette, ShieldCheck, Sparkles } from "lucide-react";
import type { Page } from "../types";

export function Overview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <div className="page-stack">
    <section className="welcome-row">
      <div><div className="eyebrow"><Sparkles size={13}/> YOUR SPACE, YOUR RULES</div><h1>Make it <span>yours.</span></h1><p className="lead">A cleaner, more personal way to organize your Bloxd experience.</p></div>
      <div className="welcome-orb"><div className="orb-inner">N</div></div>
    </section>
    <section className="hero-card">
      <div className="hero-glow"/>
      <div className="hero-content">
        <div className="hero-kicker"><span className="live-dot"/> NORA FOUNDATION</div>
        <h2>Your client.<br/><span>Your experience.</span></h2>
        <p>Build your setup, shape your interface and keep everything in one place. NORA is currently running independently, with game integration intentionally turned off.</p>
        <button className="button button-primary" onClick={() => onNavigate("settings")}>Explore settings <ArrowUpRight size={16}/></button>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="hero-ring ring-one"/><div className="hero-ring ring-two"/><div className="hero-glyph">N</div><div className="hero-caption">PERSONAL<br/>BY DESIGN</div></div>
    </section>
    <div className="section-heading"><div><div className="eyebrow">GET STARTED</div><h2>Make NORA yours</h2></div><span className="section-note">FOUNDATION BUILD</span></div>
    <div className="feature-grid">
      <button className="feature-card" onClick={() => onNavigate("crosshair")}><div className="feature-icon lavender"><Crosshair size={20}/></div><div className="feature-title">Crosshair Studio <ChevronRight size={16}/></div><p>Design, preview and save custom crosshair presets.</p><span className="feature-tag">WORKING · LOCAL</span></button>
      <button className="feature-card" onClick={() => onNavigate("hud")}><div className="feature-icon lavender"><Gamepad2 size={20}/></div><div className="feature-title">HUD Studio <ChevronRight size={16}/></div><p>Explore a visual HUD layout and preview.</p><span className="feature-tag">DESIGN PREVIEW</span></button>
      <button className="feature-card" onClick={() => onNavigate("cosmetics")}><div className="feature-icon pink"><Palette size={20}/></div><div className="feature-title">Cosmetics <ChevronRight size={16}/></div><p>Preview local skin artwork and appearance ideas.</p><span className="feature-tag">LOCAL ONLY</span></button>
      <button className="feature-card" onClick={() => onNavigate("profiles")}><div className="feature-icon blue"><CircleGauge size={20}/></div><div className="feature-title">Profiles <ChevronRight size={16}/></div><p>Keep separate preference presets organized.</p><span className="feature-tag">COMING NEXT</span></button>
    </div>
    <section className="integrity-card"><div className="integrity-icon"><ShieldCheck size={20}/></div><div className="integrity-copy"><strong>Independent by design</strong><p>NORA does not modify, inject into, automate or communicate with Bloxd.io. Integration remains disabled until written authorization is obtained.</p></div><div className="integrity-status"><Check size={13}/> DISABLED</div></section>
  </div>;
}
