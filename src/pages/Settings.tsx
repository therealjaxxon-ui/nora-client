import type { Preferences, QuickMenuShortcut } from "../types";
import { Check, Keyboard, Monitor, Moon, Palette, SlidersHorizontal } from "lucide-react";

export function Settings({ preferences, update }: { preferences: Preferences; update: (next: Preferences) => void }) {
  const set = <K extends keyof Preferences>(key: K, value: Preferences[K]) => update({ ...preferences, [key]: value });
  return <div className="page-stack">
    <div className="page-heading"><div className="eyebrow">MAKE YOURSELF AT HOME</div><h1>Settings</h1><p>Fine-tune the NORA desktop experience.</p></div>
    <section className="settings-panel">
      <div className="panel-heading"><div className="panel-icon"><Palette size={18}/></div><div><h3>Appearance</h3><p>Choose the look and feel of NORA.</p></div></div>
      <div className="setting-row"><div><strong>Accent colour</strong><small>Set the highlight colour used throughout the interface.</small></div><div className="swatch-group">
        {(["purple", "violet", "blue"] as const).map(c => <button key={c} className={"swatch " + c + (preferences.accent === c ? " selected" : "")} onClick={() => set("accent", c)} aria-label={c + " accent"}>{preferences.accent === c && <Check size={14}/>}</button>)}
      </div></div>
      <div className="setting-row"><div><strong>Compact mode</strong><small>Reduce spacing across panels and navigation.</small></div><Toggle checked={preferences.compactMode} onChange={v => set("compactMode", v)}/></div>
      <div className="setting-row"><div><strong>Interface animations</strong><small>Enable subtle transitions and motion effects.</small></div><Toggle checked={preferences.animations} onChange={v => set("animations", v)}/></div>
    </section>
    <section className="settings-panel">
      <div className="panel-heading"><div className="panel-icon"><SlidersHorizontal size={18}/></div><div><h3>Experience</h3><p>Control what appears when NORA starts.</p></div></div>
      <div className="setting-row"><div><strong>Show welcome panel</strong><small>Display the introduction on the Overview page.</small></div><Toggle checked={preferences.showWelcome} onChange={v => set("showWelcome", v)}/></div>
    </section>
    <section className="settings-panel">
      <div className="panel-heading"><div className="panel-icon"><Keyboard size={18}/></div><div><h3>Keyboard shortcuts</h3><p>Open NORA's native overlay while the game is running.</p></div></div>
      <div className="setting-row"><div><strong>Quick menu shortcut</strong><small>Press Escape to close the overlay. Press the shortcut again to hide it.</small></div><select className="nora-shortcut-select" value={preferences.quickMenuShortcut} onChange={event => set("quickMenuShortcut", event.target.value as QuickMenuShortcut)}><option value="ShiftRight">Right Shift</option><option value="F8">F8</option><option value="F9">F9</option></select></div>
      <div className="nora-shortcut-note">NORA registers this as a system-wide shortcut and opens a separate always-on-top overlay above the game window. Bloxd's website and game code remain unmodified. Another application or the desktop environment may already reserve a shortcut; native runtime testing is still required.</div>
    </section>
    <section className="settings-panel disabled-panel"><div className="panel-heading"><div className="panel-icon"><Monitor size={18}/></div><div><h3>Game integration</h3><p>Not available in this build.</p></div></div><div className="locked-note"><Moon size={16}/><span>Bloxd integration is deliberately disabled pending written permission. This build does not connect to or modify the game.</span><b>DISABLED</b></div></section>
  </div>;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return <button className={"toggle " + (checked ? "on" : "")} role="switch" aria-checked={checked} onClick={() => onChange(!checked)}><span/></button>;
}
