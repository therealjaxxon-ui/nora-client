import { useMemo, useState } from "react";
import { Blocks, Crosshair, Layers3, Palette, Search, ShieldCheck, SlidersHorizontal, Users, Zap } from "lucide-react";
import { moduleDefinitions, type ModuleCategory, type ModuleId, type ModuleState } from "../lib/moduleRegistry";
import "./Modules.css";

const categoryFilters: Array<"All" | ModuleCategory> = ["All", "PvP", "Interface", "Identity", "Organization"];
const moduleIcons = { "crosshair-studio": Crosshair, "hud-studio": Layers3, "cosmetics-preview": Palette, "local-profiles": Users };

export function Modules({ state, onChange, loaded }: { state: ModuleState; onChange: (next: ModuleState) => void; loaded: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ModuleCategory>("All");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return moduleDefinitions.filter(module =>
      (category === "All" || module.category === category) &&
      (!normalized || [module.name, module.description, module.category].some(value => value.toLowerCase().includes(normalized)))
    );
  }, [query, category]);
  const enabledCount = moduleDefinitions.filter(module => state[module.id].enabled).length;

  const toggleModule = (id: ModuleId) => onChange({ ...state, [id]: { ...state[id], enabled: !state[id].enabled } });
  const toggleSetting = (moduleId: ModuleId, settingId: string) => onChange({
    ...state,
    [moduleId]: { ...state[moduleId], settings: { ...state[moduleId].settings, [settingId]: !state[moduleId].settings[settingId] } }
  });

  if (!loaded) return <div className="page-stack modules-page"><div className="page-heading"><div className="eyebrow">NORA CORE</div><h1>Module <span>Center</span></h1><p>Loading your saved module configuration…</p></div></div>;

  return <div className="page-stack modules-page">
    <div className="page-heading modules-heading"><div className="eyebrow"><span className="modules-eyebrow-dot"/> NORA CORE</div><h1>Module <span>Center</span></h1><p>Manage the tools that make NORA yours. Every module here runs locally in the desktop app.</p></div>
    <section className="module-overview">
      <div className="module-overview-icon"><Blocks size={21}/></div>
      <div className="module-overview-copy"><strong>NORA module system</strong><span>{enabledCount} of {moduleDefinitions.length} modules enabled</span></div>
      <div className="module-overview-meter" aria-label={`${enabledCount} of ${moduleDefinitions.length} modules enabled`}><span style={{ width: `${(enabledCount / moduleDefinitions.length) * 100}%` }}/></div>
      <span className="module-overview-version">CORE 0.3</span>
    </section>
    <div className="module-toolbar">
      <label className="module-search"><Search size={16}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search modules…" aria-label="Search modules"/>{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}</label>
      <div className="module-filters" aria-label="Filter modules by category">{categoryFilters.map(filter => <button key={filter} className={category === filter ? "active" : ""} onClick={() => setCategory(filter)}>{filter}</button>)}</div>
    </div>
    {filtered.length === 0 ? <div className="module-empty"><Search size={22}/><strong>No modules found</strong><span>Try another name or category.</span></div> : <div className="module-grid">
      {filtered.map(module => {
        const Icon = moduleIcons[module.id];
        const preference = state[module.id];
        return <article className={`module-card ${preference.enabled ? "is-enabled" : "is-disabled"}`} key={module.id}>
          <div className="module-card-top"><div className="module-icon"><Icon size={19}/></div><span className={`module-status ${preference.enabled ? "on" : "off"}`}><i/>{preference.enabled ? "ENABLED" : "DISABLED"}</span></div>
          <div className="module-card-meta"><span>{module.category.toUpperCase()}</span><span>v{module.version}</span></div>
          <h2>{module.name}</h2><p className="module-description">{module.description}</p>
          <div className="module-card-footer"><span>{preference.enabled ? "Ready to use" : "Not available in navigation"}</span><button className={`module-toggle ${preference.enabled ? "on" : ""}`} role="switch" aria-checked={preference.enabled} aria-label={`${preference.enabled ? "Disable" : "Enable"} ${module.name}`} onClick={() => toggleModule(module.id)}><i/></button></div>
          {module.settings.length > 0 && <div className="module-settings"><div className="module-settings-title"><SlidersHorizontal size={13}/> MODULE SETTINGS</div>
            {module.settings.map(setting => <div className="module-setting-row" key={setting.id}><span><strong>{setting.label}</strong><small>{setting.description}</small></span><button className={`module-toggle small ${preference.settings[setting.id] ? "on" : ""}`} role="switch" aria-checked={Boolean(preference.settings[setting.id])} aria-label={setting.label} disabled={!preference.enabled} onClick={() => toggleSetting(module.id, setting.id)}><i/></button></div>)}
          </div>}
        </article>;
      })}
    </div>}
    <div className="module-boundary-note"><ShieldCheck size={17}/><span><strong>Local modules only</strong> These modules control NORA's own desktop tools and previews. They do not inject code into Bloxd, alter gameplay, or modify the official game website.</span><Zap size={15}/></div>
  </div>;
}
