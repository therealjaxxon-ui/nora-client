import { Eye, EyeOff, Grip, Info, MousePointer2, RotateCcw } from "lucide-react";
import { useState } from "react";

const initial = [
  { id: "crosshair", name: "Crosshair", x: 50, y: 50, visible: true },
  { id: "keystrokes", name: "Keystrokes", x: 14, y: 76, visible: true },
  { id: "cps", name: "CPS counter", x: 85, y: 76, visible: true }
];

export function HUDStudio() {
  const [items, setItems] = useState(initial);
  const [selected, setSelected] = useState("crosshair");
  const current = items.find(i => i.id === selected)!;
  const move = (axis: "x" | "y", value: number) => setItems(old => old.map(i => i.id === selected ? { ...i, [axis]: value } : i));
  const toggle = (id: string) => setItems(old => old.map(i => i.id === id ? { ...i, visible: !i.visible } : i));
  return <div className="page-stack">
    <div className="page-heading"><div className="eyebrow">PERSONALIZATION WORKSPACE</div><h1>HUD Studio</h1><p>Arrange a sample interface. This is a design preview, not an in-game overlay.</p></div>
    <div className="hud-layout">
      <section className="hud-preview-panel"><div className="preview-top"><span>PREVIEW CANVAS</span><span className="preview-resolution">16:9 · MOCKUP</span></div>
        <div className="game-preview"><div className="preview-sky"/><div className="preview-horizon"/><div className="preview-ground"/><div className="preview-crosshair">+</div>
          {items.map(item => item.visible && <div key={item.id} className={`hud-widget ${item.id}`} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => setSelected(item.id)}><Grip size={10}/>{item.id === "crosshair" ? "+" : item.id === "cps" ? "CPS  0 | 0" : "W\nA S D"}</div>)}
          <div className="preview-watermark">NORA PREVIEW</div>
        </div>
        <div className="preview-disclaimer"><Info size={14}/> Mock interface only. No game process or game data is accessed.</div>
      </section>
      <section className="hud-controls">
        <div className="controls-heading"><div><h3>Elements</h3><p>Select an element to edit.</p></div><button className="icon-button" onClick={() => { setItems(initial); setSelected("crosshair"); }} title="Reset"><RotateCcw size={15}/></button></div>
        <div className="element-list">{items.map(item => <div key={item.id} className={`element-row ${selected === item.id ? "chosen" : ""}`}><button className="element-select" onClick={() => setSelected(item.id)}><Grip size={14}/><span>{item.name}</span></button><button className="icon-button small" onClick={() => toggle(item.id)}>{item.visible ? <Eye size={15}/> : <EyeOff size={15}/>}</button></div>)}</div>
        <div className="editor-divider"/>
        <div className="controls-heading"><div><h3>{current.name}</h3><p>Position on preview canvas.</p></div></div>
        <label className="range-label">HORIZONTAL <b>{current.x}%</b></label><input type="range" min="5" max="95" value={current.x} onChange={e => move("x", Number(e.target.value))}/>
        <label className="range-label">VERTICAL <b>{current.y}%</b></label><input type="range" min="5" max="95" value={current.y} onChange={e => move("y", Number(e.target.value))}/>
        <div className="editor-footnote"><MousePointer2 size={14}/> Select an element, then adjust its position.</div>
      </section>
    </div>
  </div>;
}
