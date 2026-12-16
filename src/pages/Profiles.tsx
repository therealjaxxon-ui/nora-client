import { Check, CirclePlus, SlidersHorizontal, UserRound } from "lucide-react";
import { useState } from "react";

export function Profiles() {
  const [active, setActive] = useState("Default");
  const profiles = ["Default", "Bedwars concept", "Survival concept"];
  return <div className="page-stack">
    <div className="page-heading"><div className="eyebrow">YOUR CONFIGURATIONS</div><h1>Profiles</h1><p>Organize your preferred NORA settings into separate presets.</p></div>
    <section className="settings-panel"><div className="panel-heading"><div className="panel-icon"><UserRound size={18}/></div><div><h3>Local profiles</h3><p>Prototype selection only. Profile persistence is coming next.</p></div></div>
      <div className="profile-list">{profiles.map((p, i) => <button key={p} className={`profile-row ${active === p ? "selected" : ""}`} onClick={() => setActive(p)}><div className="profile-symbol">{i === 0 ? <SlidersHorizontal size={17}/> : <UserRound size={17}/>}</div><div className="profile-info"><strong>{p}</strong><small>{i === 0 ? "General preferences" : "Example preset"}</small></div>{active === p && <span className="profile-active"><Check size={14}/> ACTIVE</span>}</button>)}</div>
    </section>
    <div className="notice-card"><CirclePlus size={18}/><div><strong>Profile management is a foundation feature.</strong><p>Creating, deleting, importing and exporting profiles will be added in a later build.</p></div></div>
  </div>;
}
