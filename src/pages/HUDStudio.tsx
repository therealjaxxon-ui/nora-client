import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { load } from "@tauri-apps/plugin-store";
import { Eye, EyeOff, Grip, Info, MousePointer2, RotateCcw, Save } from "lucide-react";

type HudItem = { id: string; name: string; x: number; y: number; visible: boolean };
const initial: HudItem[] = [
  { id: "crosshair", name: "Crosshair", x: 50, y: 50, visible: true },
  { id: "keystrokes", name: "Keystrokes", x: 14, y: 76, visible: true },
  { id: "cps", name: "CPS counter", x: 85, y: 76, visible: true }
];
const STORE_FILE = "nora-settings.json";
const HUD_KEY = "hud-layout-v1";

async function readLayout(): Promise<HudItem[]> {
  try {
    const store = await load(STORE_FILE, { autoSave: 500 });
    const saved = await store.get<HudItem[]>(HUD_KEY);
    if (!Array.isArray(saved)) return initial;
    return initial.map(item => {
      const found = saved.find(entry => entry.id === item.id);
      return found ? { ...item, x: clamp(found.x), y: clamp(found.y), visible: Boolean(found.visible) } : item;
    });
  } catch {
    return initial;
  }
}
async function saveLayout(items: HudItem[]) {
  try {
    const store = await load(STORE_FILE, { autoSave: 500 });
    await store.set(HUD_KEY, items);
    await store.save();
  } catch (error) {
    console.warn("HUD layout could not be saved.", error);
  }
}
function clamp(value: number) {
  return Math.max(5, Math.min(95, Number.isFinite(value) ? value : 50));
}

export function HUDStudio({ snapToGrid = true }: { snapToGrid?: boolean }) {
  const [items, setItems] = useState<HudItem[]>(initial);
  const [selected, setSelected] = useState("crosshair");
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");
  const canvasRef = useRef<HTMLDivElement>(null);
  const draggingId = useRef<string | null>(null);
  const current = items.find(item => item.id === selected) ?? items[0];

  useEffect(() => {
    readLayout().then(saved => {
      setItems(saved);
      setLoaded(true);
    });
  }, []);
  useEffect(() => {
    if (loaded) void saveLayout(items);
  }, [items, loaded]);

  const position = (value: number) => { const bounded = clamp(value); return snapToGrid ? clamp(Math.round(bounded / 5) * 5) : bounded; };
  const move = (axis: "x" | "y", value: number) => setItems(old => old.map(item => item.id === selected ? { ...item, [axis]: position(value) } : item));
  const toggle = (id: string) => setItems(old => old.map(item => item.id === id ? { ...item, visible: !item.visible } : item));
  const updateFromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingId.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = position(((event.clientX - rect.left) / rect.width) * 100);
    const y = position(((event.clientY - rect.top) / rect.height) * 100);
    const id = draggingId.current;
    setItems(old => old.map(item => item.id === id ? { ...item, x, y } : item));
  };
  const stopDragging = () => { draggingId.current = null; };

  return <div className="page-stack">
    <div className="page-heading"><div className="eyebrow">PERSONALIZATION WORKSPACE</div><h1>HUD Studio</h1><p>Arrange and save a sample interface. This is a design preview, not an in-game overlay.</p></div>
    <div className="hud-layout">
      <section className="hud-preview-panel"><div className="preview-top"><span>PREVIEW CANVAS</span><span className="preview-resolution">16:9 · MOCKUP</span></div>
        <div ref={canvasRef} className="game-preview" onPointerMove={updateFromPointer} onPointerUp={stopDragging} onPointerCancel={stopDragging} onPointerLeave={stopDragging}>
          <div className="preview-sky"/><div className="preview-horizon"/><div className="preview-ground"/>
          {items.map(item => item.visible && <div key={item.id} className={`hud-widget ${item.id} ${selected === item.id ? "hud-widget-selected" : ""}`} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => setSelected(item.id)} onPointerDown={event => { event.preventDefault(); event.stopPropagation(); setSelected(item.id); draggingId.current = item.id; event.currentTarget.setPointerCapture(event.pointerId); }}><Grip size={10}/>{item.id === "crosshair" ? "+" : item.id === "cps" ? "CPS  0 | 0" : "W\nA S D"}</div>)}
          <div className="preview-watermark">NORA PREVIEW</div>
        </div>
        <div className="preview-disclaimer"><Info size={14}/> Drag elements directly on the canvas, or use the sliders. Layout saves locally.</div>
      </section>
      <section className="hud-controls">
        <div className="controls-heading"><div><h3>Elements</h3><p>Select, drag or toggle an element.</p></div><button className="icon-button" onClick={() => { setItems(initial); setSelected("crosshair"); setNotice("Layout reset to defaults."); }} title="Reset layout"><RotateCcw size={15}/></button></div>
        <div className="element-list">{items.map(item => <div key={item.id} className={`element-row ${selected === item.id ? "chosen" : ""}`}><button className="element-select" onClick={() => setSelected(item.id)}><Grip size={14}/><span>{item.name}</span></button><button className="icon-button small" onClick={() => toggle(item.id)} aria-label={`${item.visible ? "Hide" : "Show"} ${item.name}`}>{item.visible ? <Eye size={15}/> : <EyeOff size={15}/>}</button></div>)}</div>
        <div className="editor-divider"/>
        <div className="controls-heading"><div><h3>{current.name}</h3><p>Position on preview canvas.</p></div></div>
        <label className="range-label" htmlFor="hud-x">HORIZONTAL <b>{Math.round(current.x)}%</b></label><input id="hud-x" type="range" min="5" max="95" step={snapToGrid ? 5 : 1} value={current.x} onChange={event => move("x", Number(event.target.value))}/>
        <label className="range-label" htmlFor="hud-y">VERTICAL <b>{Math.round(current.y)}%</b></label><input id="hud-y" type="range" min="5" max="95" step={snapToGrid ? 5 : 1} value={current.y} onChange={event => move("y", Number(event.target.value))}/>
        <div className="editor-footnote"><MousePointer2 size={14}/> Drag an element on the preview, or fine-tune its position with the sliders. {snapToGrid ? "Grid snapping is on." : "Free positioning is on."}</div>
        <div className="editor-footnote"><Save size={14}/> {loaded ? "Your layout is saved locally." : "Loading saved layout…"}</div>
        {notice && <p className="crosshair-notice" role="status">{notice}</p>}
      </section>
    </div>
  </div>;
}
