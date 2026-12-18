import { ImagePlus, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";

const colours = ["#9B75E8", "#E69ABF", "#78A9D8", "#80B9A1", "#D8B36D", "#E6E0EE"];

export function Cosmetics({ previewGlow = true }: { previewGlow?: boolean }) {
  const [colour, setColour] = useState(colours[0]);
  const [label, setLabel] = useState("NORA Explorer");
  return <div className="page-stack">
    <div className="page-heading"><div className="eyebrow">YOUR LOOK, YOUR WAY</div><h1>Cosmetics</h1><p>Explore appearance concepts and local previews.</p></div>
    <div className="cosmetics-layout">
      <section className="skin-preview-card"><div className="skin-preview-top"><span>LOCAL PREVIEW</span><span className="local-pill"><ShieldCheck size={12}/> OFFLINE</span></div>
        <div className="avatar-stage">{previewGlow && <div className="avatar-glow"/>}<div className="pixel-character"><div className="pixel-head" style={{ background: colour }}><div className="pixel-hair"/></div><div className="pixel-body" style={{ background: colour }}/><div className="pixel-arm left"/><div className="pixel-arm right"/><div className="pixel-leg left"/><div className="pixel-leg right"/></div></div>
        <div className="skin-caption"><strong>{label || "Untitled appearance"}</strong><small>Concept preview · Not exported to Bloxd</small></div>
      </section>
      <section className="settings-panel cosmetic-editor"><div className="panel-heading"><div className="panel-icon"><Palette size={18}/></div><div><h3>Appearance concept</h3><p>Customize this local placeholder.</p></div></div>
        <label className="field-label" htmlFor="skin-name">PRESET NAME</label><input id="skin-name" className="text-input" value={label} onChange={e => setLabel(e.target.value)} maxLength={28}/>
        <label className="field-label">PRIMARY COLOUR</label><div className="colour-picker">{colours.map(c => <button key={c} className={`colour-choice ${colour === c ? "chosen" : ""}`} style={{ background: c }} onClick={() => setColour(c)} aria-label={`Choose ${c}`}/>)}</div>
        <div className="locked-note"><ImagePlus size={16}/><span>Image import and game skin application are not implemented. This is a standalone visual concept.</span></div>
      </section>
    </div>
    <div className="integrity-card"><div className="integrity-icon"><ShieldCheck size={20}/></div><div className="integrity-copy"><strong>Local-only cosmetics</strong><p>These previews are stored in the app interface only. They are not uploaded, shared or applied to any game.</p></div><div className="integrity-status"><Sparkles size={13}/> PREVIEW</div></div>
  </div>;
}
