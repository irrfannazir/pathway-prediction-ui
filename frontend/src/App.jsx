import { useState, useCallback } from "react";
import loadReaction from "./loadReaction";

// ─── Embedded styles ──────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
  --bg-base:    #ffffff;
  --bg-panel:   #f7f8fa;
  --bg-card:    #ffffff;
  --bg-hover:   #f0f2f5;
  --bg-active:  #e6e9ef;

  --border:     #e2e6ec;
  --border-mid: #d0d6df;
  --border-hi:  #b8c2cf;

  --text-pri:   #0d0f12;
  --text-sec:   #4a5565;
  --text-dim:   #7a8594;

  --accent:     #1a1a1a;
  --accent-dim: #d6d6d6;
  --accent-glow:#00000010;

  --green:      #1f7a5a;
  --green-dim:  #d9f2e8;

  --amber:      #9a6400;
  --amber-dim:  #fff4d6;

  --red:        #b42323;
  --red-dim:    #ffe3e3;

  --mono:       'IBM Plex Mono', monospace;
  --sans:       'IBM Plex Sans', sans-serif;

  --r:          4px;
  --r-lg:       6px;
  --tr:         140ms ease;
}

  // :root {
  //   --bg-base:    #0d0f12;
  //   --bg-panel:   #111418;
  //   --bg-card:    #161a1f;
  //   --bg-hover:   #1c2028;
  //   --bg-active:  #1e2530;
  //   --border:     #252b35;
  //   --border-mid: #2e3540;
  //   --border-hi:  #3d4857;
  //   --text-pri:   #e8ecf0;
  //   --text-sec:   #8a95a3;
  //   --text-dim:   #505a68;
  //   --accent:     #4b8cf7;
  //   --accent-dim: #1e3a6e;
  //   --accent-glow:#4b8cf720;
  //   --green:      #3ec98e;
  //   --green-dim:  #133d2c;
  //   --amber:      #e8a444;
  //   --amber-dim:  #3d2a0e;
  //   --red:        #e05a5a;
  //   --red-dim:    #3d1515;
  //   --mono:       'IBM Plex Mono', monospace;
  //   --sans:       'IBM Plex Sans', sans-serif;
  //   --r:          4px;
  //   --r-lg:       6px;
  //   --tr:         140ms ease;
  // }

  body { background: var(--bg-base); color: var(--text-pri); font-family: var(--sans); }

  /* ── Layout ── */
  .app { display: flex; height: 100vh; overflow: hidden; font-size: 13px; }

  .col-left  { width: 280px; flex-shrink: 0; border-right: 1px solid var(--border); display: flex; flex-direction: column; background: var(--bg-panel); }
  .col-mid   { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .col-right { width: 300px; flex-shrink: 0; border-left: 1px solid var(--border); display: flex; flex-direction: column; background: var(--bg-panel); }

  /* ── Panel headers ── */
  .panel-header {
    padding: 14px 16px 13px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 8px;
    background: var(--bg-base);
  }
  .panel-header-label {
    font-family: var(--mono); font-size: 10px; font-weight: 600;
    letter-spacing: .12em; text-transform: uppercase; color: var(--text-dim);
  }
  .panel-header-dot {
    width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
  }
  .dot-blue   { background: var(--accent); }
  .dot-green  { background: var(--green); }
  .dot-amber  { background: var(--amber); }

  /* ── Scrollable body ── */
  .panel-body { flex: 1; overflow-y: auto; padding: 14px; }
  .panel-body::-webkit-scrollbar { width: 4px; }
  .panel-body::-webkit-scrollbar-track { background: transparent; }
  .panel-body::-webkit-scrollbar-thumb { background: var(--border-mid); border-radius: 2px; }

  /* ── Field label ── */
  .field { margin-bottom: 18px; }
  .field-label {
    font-family: var(--mono); font-size: 9.5px; font-weight: 600;
    letter-spacing: .14em; text-transform: uppercase;
    color: var(--text-dim); margin-bottom: 7px; display: flex;
    align-items: center; gap: 6px;
  }
  .field-label-bar {
    height: 1px; flex: 1; background: var(--border);
  }

  /* ── Chip container ── */
  .chip-box {
    min-height: 44px; border: 1px solid var(--border-mid);
    border-radius: var(--r); padding: 6px;
    display: flex; flex-wrap: wrap; gap: 5px;
    background: var(--bg-card); cursor: text;
    transition: border-color var(--tr);
  }
  .chip-box:focus-within { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-glow); }

  .chip {
    display: flex; align-items: center; gap: 5px;
    background: var(--bg-hover); border: 1px solid var(--border-mid);
    border-radius: 3px; padding: 3px 7px; font-family: var(--mono);
    font-size: 11px; color: var(--text-pri);
    transition: border-color var(--tr), background var(--tr);
  }
  .chip.reactant { border-color: var(--accent-dim); color: var(--accent); background: var(--accent-glow); }
  .chip.product  { border-color: var(--green-dim);  color: var(--green);  background: #3ec98e12; }
  .chip-rm {
    background: none; border: none; cursor: pointer;
    color: var(--text-dim); font-size: 14px; line-height: 1;
    padding: 0 1px; transition: color var(--tr);
    display: flex; align-items: center;
  }
  .chip-rm:hover { color: var(--red); }

  /* ── Dropdown ── */
  .dropdown-wrap { position: relative; margin-top: 4px; }
  .dropdown-input {
    width: 100%; background: var(--bg-card); border: 1px solid var(--border-mid);
    border-radius: var(--r); padding: 8px 10px; font-family: var(--sans);
    font-size: 12px; color: var(--text-pri); outline: none;
    transition: border-color var(--tr), box-shadow var(--tr);
  }
  .dropdown-input:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-glow); }
  .dropdown-input::placeholder { color: var(--text-dim); }
  .dropdown-list {
    position: absolute; top: calc(100% + 3px); left: 0; right: 0; z-index: 100;
    background: var(--bg-panel); border: 1px solid var(--border-mid);
    border-radius: var(--r); overflow: hidden;
    box-shadow: 0 8px 24px rgba(0,0,0,.5);
    max-height: 180px; overflow-y: auto;
  }
  .dropdown-item {
    padding: 8px 10px; cursor: pointer; font-size: 12px;
    font-family: var(--mono); color: var(--text-sec);
    transition: background var(--tr), color var(--tr);
    border-bottom: 1px solid var(--border);
  }
  .dropdown-item:last-child { border-bottom: none; }
  .dropdown-item:hover { background: var(--bg-hover); color: var(--text-pri); }

  /* ── Run button ── */
  .run-btn {
    width: 100%; padding: 10px 0; border: 1px solid var(--accent);
    border-radius: var(--r); background: var(--accent-glow);
    color: var(--accent); font-family: var(--mono); font-size: 11px;
    font-weight: 600; letter-spacing: .1em; text-transform: uppercase;
    cursor: pointer; transition: background var(--tr), box-shadow var(--tr);
    display: flex; align-items: center; justify-content: center; gap: 8px;
    margin-top: 4px;
  }
  .run-btn:hover { background: #4b8cf730; box-shadow: 0 0 0 1px var(--accent); }
  .run-btn:disabled { opacity: .4; cursor: not-allowed; }
  .run-btn-arrow { font-size: 16px; }

  /* ── Center toolbar ── */
  .center-toolbar {
    padding: 10px 16px; border-bottom: 1px solid var(--border);
    background: var(--bg-base); display: flex; align-items: center;
    gap: 10px; flex-shrink: 0;
  }
  .toolbar-title { font-family: var(--mono); font-size: 11px; color: var(--text-sec); }
  .toolbar-badge {
    font-family: var(--mono); font-size: 10px; padding: 2px 8px;
    border-radius: 2px; border: 1px solid var(--border-mid); color: var(--text-dim);
  }
  .toolbar-badge.active { border-color: var(--accent-dim); color: var(--accent); background: var(--accent-glow); }
  .spacer { flex: 1; }

  /* ── Pathway tabs ── */
  .pathway-tabs {
    display: flex; gap: 0; overflow-x: auto; padding: 0 16px;
    border-bottom: 1px solid var(--border); background: var(--bg-panel);
    flex-shrink: 0;
  }
  .pathway-tabs::-webkit-scrollbar { height: 3px; }
  .pathway-tabs::-webkit-scrollbar-thumb { background: var(--border-mid); }
  .pathway-tab {
    padding: 9px 16px; font-family: var(--mono); font-size: 10.5px;
    color: var(--text-dim); cursor: pointer; border-bottom: 2px solid transparent;
    white-space: nowrap; transition: color var(--tr), border-color var(--tr);
    background: none; border-left: none; border-right: none; border-top: none;
    letter-spacing: .06em;
  }
  .pathway-tab:hover { color: var(--text-sec); }
  .pathway-tab.active { color: var(--accent); border-bottom-color: var(--accent); }

  /* ── Pathway scroll area ── */
  .pathway-scroll { flex: 1; overflow-y: auto; padding: 20px 16px; }
  .pathway-scroll::-webkit-scrollbar { width: 4px; }
  .pathway-scroll::-webkit-scrollbar-thumb { background: var(--border-mid); border-radius: 2px; }

  /* ── Empty state ── */
  .empty-state {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; height: 100%; gap: 12px;
    color: var(--text-dim); text-align: center;
  }
  .empty-icon { font-size: 32px; opacity: .3; }
  .empty-title { font-family: var(--mono); font-size: 12px; letter-spacing: .1em; }
  .empty-sub { font-size: 11px; max-width: 200px; line-height: 1.6; }

  /* ── Step card ── */
  .step-wrap { display: flex; flex-direction: column; align-items: stretch; margin-bottom: 2px; }

  .step-connector {
    display: flex; align-items: center; justify-content: center;
    height: 28px; position: relative;
  }
  .step-connector::before {
    content: ''; position: absolute; left: 50%; top: 0; bottom: 0;
    width: 1px; background: var(--border-mid);
    transform: translateX(-50%);
  }
  .step-connector-arrow {
    position: relative; z-index: 1; background: var(--bg-base);
    padding: 2px 6px; border: 1px solid var(--border-mid);
    border-radius: 2px; font-size: 9px; color: var(--text-dim);
    font-family: var(--mono); letter-spacing: .05em;
  }

  .step-card {
    border: 1px solid var(--border); border-radius: var(--r-lg);
    background: var(--bg-card); cursor: pointer; overflow: hidden;
    transition: border-color var(--tr), box-shadow var(--tr);
  }
  .step-card:hover { border-color: var(--border-hi); box-shadow: 0 2px 12px rgba(0,0,0,.3); }
  .step-card.selected { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent-dim), 0 2px 16px rgba(75,140,247,.12); }

  .step-card-header {
    padding: 10px 14px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 8px;
    background: var(--bg-base);
  }
  .step-index {
    font-family: var(--mono); font-size: 10px; color: var(--text-dim);
    background: var(--bg-hover); border: 1px solid var(--border-mid);
    border-radius: 2px; padding: 2px 6px; flex-shrink: 0;
  }
  .step-rxn-type {
    font-family: var(--mono); font-size: 11px; font-weight: 600;
    color: var(--amber); letter-spacing: .04em;
  }
  .step-enzyme {
    font-family: var(--mono); font-size: 10px; color: var(--text-dim);
    margin-left: auto; max-width: 140px; overflow: hidden;
    text-overflow: ellipsis; white-space: nowrap;
  }

  .step-card-body { padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; }

  .mol-row { display: flex; align-items: flex-start; gap: 10px; }
  .mol-label {
    font-family: var(--mono); font-size: 9px; font-weight: 600;
    letter-spacing: .12em; text-transform: uppercase;
    width: 56px; flex-shrink: 0; padding-top: 3px;
  }
  .mol-label.r { color: var(--accent); }
  .mol-label.p { color: var(--green); }
  .mol-smiles {
    font-family: var(--mono); font-size: 11px; color: var(--text-sec);
    background: var(--bg-hover); border: 1px solid var(--border);
    border-radius: 3px; padding: 4px 8px; word-break: break-all;
    line-height: 1.5; flex: 1;
  }
  .mol-smiles.r { border-left: 2px solid var(--accent-dim); }
  .mol-smiles.p { border-left: 2px solid var(--green-dim); }

  .rule-tag {
    display: inline-flex; align-items: center; gap: 5px;
    font-family: var(--mono); font-size: 9.5px;
    color: var(--text-dim); background: var(--bg-hover);
    border: 1px solid var(--border); border-radius: 2px;
    padding: 2px 7px; align-self: flex-start;
  }
  .rule-tag-key { color: var(--text-dim); }
  .rule-tag-val { color: var(--text-pri); }

  /* ── Right panel detail ── */
  .detail-empty {
    padding: 20px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; height: 100%;
    gap: 8px; color: var(--text-dim); text-align: center;
  }
  .detail-empty-icon { font-size: 24px; opacity: .2; }
  .detail-empty-txt { font-family: var(--mono); font-size: 10px; letter-spacing: .1em; }

  .detail-body { padding: 14px; display: flex; flex-direction: column; gap: 14px; }

  .detail-section { display: flex; flex-direction: column; gap: 6px; }
  .detail-section-label {
    font-family: var(--mono); font-size: 9px; font-weight: 600;
    letter-spacing: .14em; text-transform: uppercase; color: var(--text-dim);
    display: flex; align-items: center; gap: 6px;
  }
  .detail-section-label::after { content: ''; flex: 1; height: 1px; background: var(--border); }

  .detail-kv { display: flex; flex-direction: column; gap: 3px; }
  .detail-key { font-family: var(--mono); font-size: 9px; color: var(--text-dim); text-transform: uppercase; letter-spacing: .1em; }
  .detail-val { font-family: var(--mono); font-size: 11px; color: var(--text-pri); }

  .detail-smiles-block {
    font-family: var(--mono); font-size: 10.5px; color: var(--text-sec);
    background: var(--bg-card); border: 1px solid var(--border);
    border-radius: var(--r); padding: 10px; word-break: break-all;
    line-height: 1.6;
  }
  .detail-smiles-block.r { border-left: 3px solid var(--accent); }
  .detail-smiles-block.p { border-left: 3px solid var(--green); }

  .copy-btn {
    background: none; border: 1px solid var(--border); border-radius: 3px;
    color: var(--text-dim); font-family: var(--mono); font-size: 9px;
    padding: 3px 8px; cursor: pointer; transition: border-color var(--tr), color var(--tr);
    letter-spacing: .08em; align-self: flex-end;
  }
  .copy-btn:hover { border-color: var(--accent); color: var(--accent); }

  /* ── Loading ── */
  .loading-wrap { display: flex; align-items: center; justify-content: center; height: 100%; flex-direction: column; gap: 12px; }
  .loading-bar { width: 160px; height: 2px; background: var(--border); border-radius: 1px; overflow: hidden; }
  .loading-fill { height: 100%; background: var(--accent); border-radius: 1px; animation: loadanim 1.2s ease-in-out infinite; }
  @keyframes loadanim { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
  .loading-txt { font-family: var(--mono); font-size: 10px; color: var(--text-dim); letter-spacing: .1em; }

  /* ── Pathway progress indicator ── */
  .pathway-meta {
    padding: 8px 16px; background: var(--bg-panel); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px; flex-shrink: 0;
  }
  .pathway-meta-item { font-family: var(--mono); font-size: 10px; color: var(--text-dim); display: flex; align-items: center; gap: 5px; }
  .pathway-meta-val { color: var(--text-sec); }

  .step-count-pill {
    font-family: var(--mono); font-size: 9px; background: var(--bg-hover);
    border: 1px solid var(--border); border-radius: 2px; padding: 1px 6px;
    color: var(--text-dim);
  }

  /* fade-in for cards */
  @keyframes fadein { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }
  .step-wrap { animation: fadein .18s ease both; }
  .step-wrap:nth-child(1) { animation-delay: .02s; }
  .step-wrap:nth-child(2) { animation-delay: .05s; }
  .step-wrap:nth-child(3) { animation-delay: .08s; }
  .step-wrap:nth-child(4) { animation-delay: .11s; }
  .step-wrap:nth-child(5) { animation-delay: .14s; }
  .step-wrap:nth-child(6) { animation-delay: .17s; }
  .step-wrap:nth-child(7) { animation-delay: .20s; }
  .step-wrap:nth-child(8) { animation-delay: .23s; }
`;

// ─── Mock data ──────────────────────────────────────────────────────────────
const COMPOUND_LIST = [
  "Glucose", "Fructose", "Pyruvate", "Acetyl-CoA", "ATP",
  "NADH", "Citrate", "Succinate", "Fumarate", "Malate",
  "Oxaloacetate", "Ethanol", "Lactate", "Acetaldehyde", "Glycerol",
];

// ─── Components ─────────────────────────────────────────────────────────────
function Dropdown({ placeholder, selected, onSelect, exclude }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const filtered = COMPOUND_LIST.filter(
    c => !exclude.includes(c) && c.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div className="dropdown-wrap">
      <input
        className="dropdown-input"
        placeholder={placeholder}
        value={query}
        onChange={e => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />
      {open && filtered.length > 0 && (
        <div className="dropdown-list">
          {filtered.map(c => (
            <div key={c} className="dropdown-item" onMouseDown={() => { onSelect(c); setQuery(""); setOpen(false); }}>{c}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function StepCard({ step, index, isSelected, onClick }) {
  return (
    <div className="step-wrap">
      {index > 0 && (
        <div className="step-connector">
          <span className="step-connector-arrow">↓ next</span>
        </div>
      )}
      <div className={`step-card${isSelected ? " selected" : ""}`} onClick={onClick}>
        <div className="step-card-header">
          <span className="step-index">S{String(index + 1).padStart(2, "0")}</span>
          <span className="step-rxn-type">{step.type}</span>
          <span className="step-enzyme">{step.enzyme}</span>
        </div>
        <div className="step-card-body">
          <div className="rule-tag">
            <span className="rule-tag-key">rule</span>
            <span className="rule-tag-val">{step.ruleId}</span>
          </div>
          <div className="mol-row">
            <span className="mol-label r">REACTANT</span>
            <span className="mol-smiles r">{step.reactant}</span>
          </div>
          <div className="mol-row">
            <span className="mol-label p">PRODUCT</span>
            <span className="mol-smiles p">{step.product}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailPanel({ step, stepIndex }) {
  const [copied, setCopied] = useState(null);
  const copy = (val, key) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };
  if (!step) return (
    <div className="detail-empty">
      <span className="detail-empty-icon">◈</span>
      <span className="detail-empty-txt">NO STEP SELECTED</span>
      <span style={{fontSize:10,color:"var(--text-dim)",lineHeight:1.6}}>Click a reaction step to inspect details</span>
    </div>
  );
  return (
    <div className="detail-body">
      <div className="detail-section">
        <span className="detail-section-label">Step {String(stepIndex + 1).padStart(2, "0")}</span>
        <div className="detail-kv">
          <span className="detail-key">Reaction Type</span>
          <span className="detail-val" style={{color:"var(--amber)"}}>{step.type}</span>
        </div>
        <div className="detail-kv">
          <span className="detail-key">Enzyme</span>
          <span className="detail-val">{step.enzyme}</span>
        </div>
        <div className="detail-kv">
          <span className="detail-key">Rule ID</span>
          <span className="detail-val" style={{color:"var(--text-dim)"}}>{step.ruleId}</span>
        </div>
      </div>
      <div className="detail-section">
        <span className="detail-section-label">Reactant SMILES</span>
        <div className="detail-smiles-block r">{step.reactant}</div>
        <button className="copy-btn" onClick={() => copy(step.reactant, "r")}>
          {copied === "r" ? "✓ copied" : "copy"}
        </button>
      </div>
      <div className="detail-section">
        <span className="detail-section-label">Product SMILES</span>
        <div className="detail-smiles-block p">{step.product}</div>
        <button className="copy-btn" onClick={() => copy(step.product, "p")}>
          {copied === "p" ? "✓ copied" : "copy"}
        </button>
      </div>
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [reactants, setReactants] = useState([]);
  const [products, setProducts] = useState([]);
  const [pathways, setPathways] = useState(null);
  const [activePathway, setActivePathway] = useState(0);
  const [selectedStep, setSelectedStep] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeReactant, setActiveReactant] = useState(null);

  const addReactant = r => { if (!reactants.includes(r)) setReactants(p => [...p, r]); };
  const addProduct  = p => { if (!products.includes(p))  setProducts(pr => [...pr, p]); };

  const runAnalysis = useCallback(() => {
    if (!reactants.length) return;
    setLoading(true);
    setSelectedStep(null);
    setActivePathway(0);
    setActiveReactant(reactants.join(", "));
    setTimeout(() => {
      setPathways(loadReaction(reactants, products));
      setLoading(false);
    }, 700);
    // const r = reactants[0];
    // setActiveReactant(r);
    // setTimeout(() => {
    //   setPathways(loadReaction(r));
    //   setLoading(false);
    // }, 700);
  }, [reactants]);

  const currentPathway = pathways?.[activePathway] ?? [];

  return (
    <>
      <style>{CSS}</style>
      <div className="app">

        {/* ── LEFT: Input Panel ── */}
        <div className="col-left">
          <div className="panel-header">
            <span className="panel-header-dot dot-blue" />
            <span className="panel-header-label">Reaction Inputs</span>
          </div>
          <div className="panel-body">
            <div className="field">
              <div className="field-label">Reactants <span className="field-label-bar" /></div>
              <div className="chip-box">
                {reactants.map(r => (
                  <span key={r} className="chip reactant">
                    {r}
                    <button className="chip-rm" onClick={() => setReactants(p => p.filter(x => x !== r))}>×</button>
                  </span>
                ))}
              </div>
              <Dropdown placeholder="Add reactant…" selected={reactants} onSelect={addReactant} exclude={reactants} />
            </div>

            <div className="field">
              <div className="field-label">Products <span className="field-label-bar" /></div>
              <div className="chip-box">
                {products.map(p => (
                  <span key={p} className="chip product">
                    {p}
                    <button className="chip-rm" onClick={() => setProducts(pr => pr.filter(x => x !== p))}>×</button>
                  </span>
                ))}
              </div>
              <Dropdown placeholder="Add product…" selected={products} onSelect={addProduct} exclude={products} />
            </div>

            <button className="run-btn" disabled={!reactants.length || loading} onClick={runAnalysis}>
              <span className="run-btn-arrow">→</span>
              {loading ? "Resolving…" : "Run Analysis"}
            </button>

            {pathways && (
              <div style={{marginTop:18}}>
                <div className="field-label">Active Query <span className="field-label-bar" /></div>
                <div style={{fontFamily:"var(--mono)",fontSize:11,color:"var(--text-sec)",marginTop:6}}>
                  {activeReactant}
                </div>
                <div style={{fontFamily:"var(--mono)",fontSize:10,color:"var(--text-dim)",marginTop:4}}>
                  {pathways.length} pathway{pathways.length !== 1 ? "s" : ""} found
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── CENTER: Visualization ── */}
        <div className="col-mid">
          <div className="center-toolbar">
            <span className="toolbar-title">REACTION PATHWAYS</span>
            {pathways && (
              <span className={`toolbar-badge active`}>{currentPathway.length} steps</span>
            )}
            <span className="spacer" />
            {selectedStep !== null && (
              <span className="step-count-pill">
                S{String(selectedStep + 1).padStart(2, "0")} selected
              </span>
            )}
          </div>

          {pathways && pathways.length > 1 && (
            <div className="pathway-tabs">
              {pathways.map((_, i) => (
                <button
                  key={i}
                  className={`pathway-tab${activePathway === i ? " active" : ""}`}
                  onClick={() => { setActivePathway(i); setSelectedStep(null); }}
                >
                  Pathway {i + 1}
                </button>
              ))}
            </div>
          )}

          {pathways && (
            <div className="pathway-meta">
              <span className="pathway-meta-item">
                Source: <span className="pathway-meta-val">{activeReactant}</span>
              </span>
              <span className="pathway-meta-item">
                Steps: <span className="pathway-meta-val">{currentPathway.length}</span>
              </span>
              <span className="pathway-meta-item">
                Pathway: <span className="pathway-meta-val">{activePathway + 1}/{pathways.length}</span>
              </span>
            </div>
          )}

          <div className="pathway-scroll">
            {loading ? (
              <div className="loading-wrap">
                <div className="loading-bar"><div className="loading-fill" /></div>
                <span className="loading-txt">RESOLVING PATHWAYS…</span>
              </div>
            ) : !pathways ? (
              <div className="empty-state">
                <span className="empty-icon">⬡</span>
                <span className="empty-title">NO PATHWAY LOADED</span>
                <span className="empty-sub">Select reactants in the input panel and run the analysis</span>
              </div>
            ) : (
              currentPathway.map((step, i) => (
                <StepCard
                  key={i}
                  step={step}
                  index={i}
                  isSelected={selectedStep === i}
                  onClick={() => setSelectedStep(selectedStep === i ? null : i)}
                />
              ))
            )}
          </div>
        </div>

        {/* ── RIGHT: Detail Panel ── */}
        <div className="col-right">
          <div className="panel-header">
            <span className="panel-header-dot dot-amber" />
            <span className="panel-header-label">Step Detail</span>
          </div>
          <div className="panel-body" style={{padding:0}}>
            <DetailPanel
              step={selectedStep !== null ? currentPathway[selectedStep] : null}
              stepIndex={selectedStep}
            />
          </div>
        </div>

      </div>
    </>
  );
}