import React, { useState, useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList
} from 'recharts'

// ---------------------------------------------------------------------------
// REAL DATA — from actual Perplexity and Grok responses, scored against the
// project rubric (Source Reliability, Completeness, Hallucination-Free,
// Recency, Response Depth). Weighted totals computed 0-5. Risk = 5 - best
// weighted total across the two tools. Contract values are illustrative
// assumptions, proportional to each vendor's real reported revenue scale,
// not actual quoted prices.
// ---------------------------------------------------------------------------
const VENDORS = [
  {
    id: 'divis',
    tab: 'I',
    name: "Divi's Laboratories Ltd.",
    location: 'Hyderabad, IN',
    perplexity: 4.88,
    grok: 3.65,
    cost: 900000,
    note: 'Strongest financial profile of the five, but the most expensive contract, and carries legacy 2017 FDA data-integrity history.',
  },
  {
    id: 'aurobindo',
    tab: 'II',
    name: 'Aurobindo Pharma Ltd.',
    location: 'Hyderabad, IN',
    perplexity: 5.00,
    grok: 3.90,
    cost: 750000,
    note: 'Highest-scoring AI research of the set. Large export-oriented API base with active FDA inspection history at Unit-VII.',
  },
  {
    id: 'sunpharma',
    tab: 'III',
    name: 'Sun Pharmaceutical Industries Ltd.',
    location: 'Mumbai, IN',
    perplexity: 4.83,
    grok: 3.90,
    cost: 850000,
    note: 'India\u2019s largest pharma company by revenue, but Halol facility remains under active FDA Import Alert.',
  },
  {
    id: 'laurus',
    tab: 'IV',
    name: 'Laurus Labs Ltd.',
    location: 'Hyderabad, IN',
    perplexity: 4.70,
    grok: 4.03,
    cost: 600000,
    note: 'Sharp FY26 turnaround and deleveraging, offset by an FDA untitled letter at its Synthesis API unit.',
  },
  {
    id: 'neuland',
    tab: 'V',
    name: 'Neuland Laboratories Ltd.',
    location: 'Hyderabad, IN',
    perplexity: 4.95,
    grok: 4.03,
    cost: 500000,
    note: 'Smallest, cheapest vendor of the set, but strong CRISIL rating and a clean regulatory record bar one open Form 483.',
  },
]

const risk = (v) => Math.round((5 - Math.max(v.perplexity, v.grok)) * 100) / 100
const fmtUSD = (n) => `$${n.toLocaleString('en-US')}`

// Brute-force optimizer: 5 vendors = 32 combinations, trivial to check all.
// Mirrors the Excel Solver formulation: minimize total risk, subject to
// total cost <= budget and vendor count >= minimum required.
function optimize(vendors, budget, minCount) {
  const n = vendors.length
  let best = null
  for (let mask = 0; mask < (1 << n); mask++) {
    const chosen = vendors.filter((_, i) => mask & (1 << i))
    if (chosen.length < minCount) continue
    const cost = chosen.reduce((s, v) => s + v.cost, 0)
    if (cost > budget) continue
    const totalRisk = chosen.reduce((s, v) => s + risk(v), 0)
    if (!best || totalRisk < best.totalRisk) {
      best = { chosen, cost, totalRisk }
    }
  }
  return best
}

export default function App() {
  const [activeTab, setActiveTab] = useState(VENDORS[0].id)
  const [budget, setBudget] = useState(2000000)
  const [minCount, setMinCount] = useState(3)

  const active = VENDORS.find((v) => v.id === activeTab)

  const result = useMemo(() => optimize(VENDORS, budget, minCount), [budget, minCount])
  const selectedIds = useMemo(
    () => new Set(result ? result.chosen.map((v) => v.id) : []),
    [result]
  )

  const chartData = VENDORS.map((v) => ({
    name: v.name.split(' ')[0],
    Perplexity: v.perplexity,
    Grok: v.grok,
  }))

  return (
    <div className="dossier">
      <header className="dossier-header">
        <div className="stamp">CONFIDENTIAL</div>
        <div>
          <p className="eyebrow">Working with AI &mdash; Operations Project</p>
          <h1>Vendor Risk Dossier</h1>
          <p className="subhead">
            AI-assisted due-diligence screening of five Active Pharmaceutical
            Ingredient suppliers, scored across Perplexity and Grok, resolved
            through a live budget-constrained risk optimizer.
          </p>
        </div>
      </header>

      <section className="panel">
        <h2><span className="panel-index">01</span> Tool Comparison</h2>
        <p className="panel-sub">Weighted rubric score (0&ndash;5) per vendor, by AI tool.</p>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DAD5C8" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#5B564C', fontFamily: 'Inter', fontSize: 12 }} axisLine={{ stroke: '#C9C2AF' }} tickLine={false} />
              <YAxis domain={[0, 5]} tick={{ fill: '#5B564C', fontFamily: 'IBM Plex Mono', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1E2A32', border: 'none', borderRadius: 4, fontFamily: 'Inter', fontSize: 13 }}
                labelStyle={{ color: '#EFEDE6' }}
                itemStyle={{ color: '#EFEDE6' }}
              />
              <Bar dataKey="Perplexity" fill="#2C6E63" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Grok" fill="#B08D45" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="legend-row">
          <span><i className="dot" style={{ background: '#2C6E63' }} /> Perplexity &mdash; cites sources on every claim</span>
          <span><i className="dot" style={{ background: '#B08D45' }} /> Grok &mdash; no citations across any of the five responses</span>
        </div>
      </section>

      <section className="panel">
        <h2><span className="panel-index">02</span> Vendor Files</h2>
        <p className="panel-sub">Select a tab to open the underlying dossier entry.</p>
        <div className="tab-body">
          <div className="tab-rail">
            {VENDORS.map((v) => (
              <button
                key={v.id}
                className={`tab-btn ${v.id === activeTab ? 'active' : ''} ${selectedIds.has(v.id) ? 'chosen' : ''}`}
                onClick={() => setActiveTab(v.id)}
              >
                <span className="tab-roman">{v.tab}</span>
                <span className="tab-name">{v.name.replace(' Ltd.', '')}</span>
                {selectedIds.has(v.id) && <span className="tab-check">&#10003;</span>}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {selectedIds.has(active.id) && (
              <div className="ink-stamp">SELECTED&nbsp;FOR&nbsp;CONTRACT</div>
            )}
            <h3>{active.name}</h3>
            <p className="location">{active.location}</p>
            <div className="stat-grid">
              <div className="stat">
                <span className="stat-label">Perplexity score</span>
                <span className="stat-value mono">{active.perplexity.toFixed(2)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Grok score</span>
                <span className="stat-value mono">{active.grok.toFixed(2)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Risk index</span>
                <span className="stat-value mono risk">{risk(active).toFixed(2)}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Est. contract</span>
                <span className="stat-value mono">{fmtUSD(active.cost)}</span>
              </div>
            </div>
            <p className="note">{active.note}</p>
          </div>
        </div>
      </section>

      <section className="panel optimizer">
        <h2><span className="panel-index">03</span> Live Optimizer</h2>
        <p className="panel-sub">
          Adjust the budget and minimum vendor count. The selection below
          recomputes instantly, minimizing total risk under your constraints,
          the same formulation run in Excel Solver.
        </p>

        <div className="controls">
          <label className="control">
            <span>Budget &mdash; {fmtUSD(budget)}</span>
            <input
              type="range"
              min={500000}
              max={4000000}
              step={50000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </label>
          <label className="control">
            <span>Minimum vendors &mdash; {minCount}</span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={minCount}
              onChange={(e) => setMinCount(Number(e.target.value))}
            />
          </label>
        </div>

        {result ? (
          <div className="result">
            <div className="result-summary">
              <div>
                <span className="stat-label">Vendors selected</span>
                <span className="stat-value mono">{result.chosen.length}</span>
              </div>
              <div>
                <span className="stat-label">Total cost</span>
                <span className="stat-value mono">{fmtUSD(result.cost)}</span>
              </div>
              <div>
                <span className="stat-label">Total risk</span>
                <span className="stat-value mono risk">{result.totalRisk.toFixed(2)}</span>
              </div>
            </div>
            <ul className="result-list">
              {result.chosen
                .slice()
                .sort((a, b) => risk(a) - risk(b))
                .map((v) => (
                  <li key={v.id}>
                    <span>{v.name}</span>
                    <span className="mono">{fmtUSD(v.cost)}</span>
                    <span className="mono risk">risk {risk(v).toFixed(2)}</span>
                  </li>
                ))}
            </ul>
          </div>
        ) : (
          <div className="result infeasible">
            No combination of vendors satisfies this budget and minimum count.
            Raise the budget or lower the minimum vendor count.
          </div>
        )}
      </section>

      <footer className="dossier-footer">
        Data source: Perplexity and Grok due-diligence responses, scored
        against a five-criterion rubric, August 2026. Contract values are
        illustrative planning assumptions, not vendor quotations.
      </footer>
    </div>
  )
}
