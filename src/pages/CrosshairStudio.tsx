import { useEffect, useMemo, useState } from "react";
import { load } from "@tauri-apps/plugin-store";
import { Check, Copy, Crosshair, RotateCcw, Save, Trash2 } from "lucide-react";
import "./CrosshairStudio.css";

type CrosshairStyle = "plus" | "cross" | "dot" | "circle" | "classic";
type CrosshairConfig = {
  name: string;
  style: CrosshairStyle;
  colour: string;
  size: number;
  thickness: number;
  gap: number;
  opacity: number;
  outline: boolean;
  background: "forest" | "stone" | "night";
};
type SavedPreset = CrosshairConfig & { id: string };

const defaults: CrosshairConfig = {
  name: "My Crosshair",
  style: "cross",
  colour: "#ffffff",
  size: 24,
  thickness: 3,
  gap: 6,
  opacity: 100,
  outline: true,
  background: "forest"
};
const presetKey = "crosshair-presets";
const currentKey = "crosshair-current";
const colours = ["#ffffff", "#ff4545", "#ffcc33", "#64e68b", "#55baff", "#c58cff", "#ff75bd"];

async function readSaved(): Promise<{ presets: SavedPreset[]; current: CrosshairConfig }> {
  try {
    const store = await load("nora-settings.json", { autoSave: 500 });
    const presets = await store.get<SavedPreset[]>(presetKey);
    const current = await store.get<CrosshairConfig>(currentKey);
    return { presets: Array.isArray(presets) ? presets : [], current: current ? { ...defaults, ...current } : defaults };
  } catch {
    return { presets: [], current: defaults };
  }
}

async function persist(presets: SavedPreset[], current: CrosshairConfig) {
  try {
    const store = await load("nora-settings.json", { autoSave: 500 });
    await store.set(presetKey, presets);
    await store.set(currentKey, current);
    await store.save();
  } catch (error) {
    console.warn("Crosshair settings could not be saved.", error);
  }
}

function CrosshairMark({ config }: { config: CrosshairConfig }) {
  const lineStyle = {
    backgroundColor: config.colour,
    opacity: config.opacity / 100,
    boxShadow: config.outline ? "0 0 0 1px #000, 0 1px 3px #000" : "none"
  };
  const common = { position: "absolute" as const, borderRadius: config.style === "dot" ? "50%" : "1px", ...lineStyle };
  const length = config.size;
  const width = config.thickness;
  if (config.style === "dot") return <div className="crosshair-mark"><span style={{ ...common, width: width + 2, height: width + 2, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/></div>;
  if (config.style === "circle") return <div className="crosshair-mark"><span style={{ position: "absolute", width: length, height: length, border: `${width}px solid ${config.colour}`, borderRadius: "50%", opacity: config.opacity / 100, left: "50%", top: "50%", transform: "translate(-50%,-50%)", boxShadow: config.outline ? "0 0 0 1px #000" : "none" }}/></div>;
  const isPlus = config.style === "plus";
  const gap = config.gap;
  const segment = (vertical: boolean, sign: number) => {
    const half = gap / 2 + (isPlus ? 0 : 1);
    return <span key={`${vertical}-${sign}`} style={{ ...common, width: vertical ? width : length / 2, height: vertical ? length / 2 : width, left: vertical ? "50%" : sign < 0 ? `calc(50% - ${half}px - ${length / 2}px)` : `calc(50% + ${half}px)`, top: vertical ? sign < 0 ? `calc(50% - ${half}px - ${length / 2}px)` : `calc(50% + ${half}px)` : "50%", transform: vertical ? "translateX(-50%)" : "translateY(-50%)" }}/>;
  };
  if (config.style === "classic") return <div className="crosshair-mark"><span style={{ ...common, width: width, height: length, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/><span style={{ ...common, width: length, height: width, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}/></div>;
  return <div className="crosshair-mark">{segment(true, -1)}{segment(true, 1)}{segment(false, -1)}{segment(false, 1)}</div>;
}

export function CrosshairStudio({ showGrid = false }: { showGrid?: boolean }) {
  const [config, setConfig] = useState<CrosshairConfig>(defaults);
  const [presets, setPresets] = useState<SavedPreset[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    readSaved().then(saved => {
      setPresets(saved.presets);
      setConfig(saved.current);
      setLoaded(true);
    });
  }, []);
  useEffect(() => {
    if (loaded) void persist(presets, config);
  }, [presets, config, loaded]);
  const update = <K extends keyof CrosshairConfig>(key: K, value: CrosshairConfig[K]) => setConfig(old => ({ ...old, [key]: value }));
  const selectedPreset = useMemo(() => presets.find(p => p.style === config.style && p.colour === config.colour && p.size === config.size && p.thickness === config.thickness && p.gap === config.gap && p.opacity === config.opacity && p.outline === config.outline), [presets, config]);
  const savePreset = () => {
    const name = config.name.trim() || "Untitled crosshair";
    const entry: SavedPreset = { ...config, name, id: crypto.randomUUID() };
    setPresets(old => [...old, entry]);
    setNotice(`Saved “${name}”`);
  };
  const applyPreset = (preset: SavedPreset) => {
    setConfig({ ...preset });
    setNotice(`Loaded “${preset.name}”`);
  };
  const deletePreset = (id: string) => {
    setPresets(old => old.filter(p => p.id !== id));
    setNotice("Preset deleted");
  };
  const copyConfig = async () => {
    const text = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Configuration copied");
    } catch {
      setNotice("Clipboard unavailable in this environment");
    }
  };
  const bgClass = `crosshair-scene scene-${config.background}`;
  return <div className="page-stack crosshair-page">
    <div className="page-heading"><div className="eyebrow">PRECISION PERSONALIZATION</div><h1>Crosshair <span>Studio</span></h1><p>Design, preview and save crosshair presets locally.</p></div>
    <div className="crosshair-workspace">
      <section className="crosshair-preview-panel">
        <div className="crosshair-panel-top"><div><span className="crosshair-kicker">LIVE PREVIEW</span><strong>{config.name || "Untitled crosshair"}</strong></div><span className="local-tag"><span/> LOCAL ONLY</span></div>
        <div className={`${bgClass} ${showGrid ? "crosshair-grid-enabled" : ""}`} ><div className="scene-horizon"/><div className="scene-block block-a"/><div className="scene-block block-b"/><CrosshairMark config={config}/><span className="scene-caption">NORA · CROSSHAIR PREVIEW</span></div>
        <div className="preview-backgrounds"><span>BACKGROUND</span>{(["forest", "stone", "night"] as const).map(bg => <button key={bg} className={config.background === bg ? "selected" : ""} onClick={() => update("background", bg)}>{bg}</button>)}</div>
      </section>
      <section className="crosshair-editor settings-panel">
        <div className="panel-heading"><div className="panel-icon"><Crosshair size={18}/></div><div><h3>Crosshair editor</h3><p>Changes update the preview instantly.</p></div></div>
        <label className="field-label" htmlFor="crosshair-name">PRESET NAME</label>
        <input id="crosshair-name" className="text-input" value={config.name} maxLength={32} onChange={e => update("name", e.target.value)}/>
        <label className="field-label">STYLE</label>
        <div className="crosshair-styles">{(["plus", "cross", "dot", "circle", "classic"] as const).map(style => <button key={style} className={config.style === style ? "active" : ""} onClick={() => update("style", style)}><span className={`style-glyph glyph-${style}`}>{style === "dot" ? "•" : style === "circle" ? "○" : style === "classic" ? "✚" : "+"}</span><small>{style}</small></button>)}</div>
        <label className="field-label">COLOUR</label>
        <div className="crosshair-colours">{colours.map(colour => <button key={colour} aria-label={`Select ${colour}`} className={config.colour === colour ? "chosen" : ""} style={{ background: colour }} onClick={() => update("colour", colour)}>{config.colour === colour && <Check size={13}/>}</button>)}</div>
        <div className="crosshair-range"><label htmlFor="crosshair-size">SIZE <b>{config.size}px</b></label><input id="crosshair-size" type="range" min="8" max="48" value={config.size} onChange={e => update("size", Number(e.target.value))}/></div>
        <div className="crosshair-range"><label htmlFor="crosshair-thickness">THICKNESS <b>{config.thickness}px</b></label><input id="crosshair-thickness" type="range" min="1" max="8" value={config.thickness} onChange={e => update("thickness", Number(e.target.value))}/></div>
        <div className="crosshair-range"><label htmlFor="crosshair-gap">GAP <b>{config.gap}px</b></label><input id="crosshair-gap" type="range" min="0" max="24" value={config.gap} onChange={e => update("gap", Number(e.target.value))}/></div>
        <div className="crosshair-range"><label htmlFor="crosshair-opacity">OPACITY <b>{config.opacity}%</b></label><input id="crosshair-opacity" type="range" min="20" max="100" step="5" value={config.opacity} onChange={e => update("opacity", Number(e.target.value))}/></div>
        <div className="crosshair-option"><div><strong>Black outline</strong><small>Improves visibility on bright backgrounds.</small></div><button role="switch" aria-checked={config.outline} className={`toggle ${config.outline ? "on" : ""}`} onClick={() => update("outline", !config.outline)}><span/></button></div>
        <div className="crosshair-actions"><button className="button button-primary" onClick={savePreset}><Save size={14}/> Save preset</button><button className="button crosshair-secondary" onClick={() => { setConfig(defaults); setNotice("Defaults restored"); }}><RotateCcw size={14}/> Reset</button><button className="button crosshair-secondary" onClick={copyConfig}><Copy size={14}/> Copy config</button></div>
        {notice && <p className="crosshair-notice" role="status">{notice}</p>}
      </section>
    </div>
    <section className="settings-panel saved-crosshairs">
      <div className="saved-heading"><div><h3>Saved presets</h3><p>{presets.length} saved locally on this device</p></div><span>{selectedPreset ? "MATCHING PRESET" : "CUSTOM CONFIGURATION"}</span></div>
      {presets.length === 0 ? <div className="empty-presets"><Crosshair size={22}/><strong>No saved presets yet</strong><small>Configure a crosshair and select “Save preset” to keep it here.</small></div> : <div className="saved-preset-list">{presets.map(preset => <div className="saved-preset" key={preset.id}><button className="saved-preset-main" onClick={() => applyPreset(preset)}><span className="preset-swatch" style={{ color: preset.colour }}>+</span><span><strong>{preset.name}</strong><small>{preset.style} · {preset.size}px · {preset.colour}</small></span></button><button className="icon-button small" title="Delete preset" onClick={() => deletePreset(preset.id)}><Trash2 size={14}/></button></div>)}</div>}
    </section>
    <div className="integrity-card"><div className="integrity-icon"><Crosshair size={19}/></div><div className="integrity-copy"><strong>Standalone editor</strong><p>This studio edits and saves a local preview configuration. It does not change Bloxd's crosshair or access the game.</p></div><div className="integrity-status">OFFLINE</div></div>
  </div>;
}
