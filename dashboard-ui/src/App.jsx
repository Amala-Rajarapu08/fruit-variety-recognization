import { useState } from 'react'
import {
  Activity,
  Apple,
  ArrowUpRight,
  BarChart3,
  Binary,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Gauge,
  Layers3,
  Leaf,
  Network,
  Play,
  Sparkles,
  Timer,
  Workflow,
  Zap,
} from 'lucide-react'
import andSource from '../../and_perceptron.py?raw'
import orSource from '../../or_perceptron.py?raw'
import xorSource from '../../xor_mlp.py?raw'
import annSource from '../../ann_fruit_model.py?raw'
import cnnSource from '../../cnn_fruit_model.py?raw'
import rnnSource from '../../rnn_fruit_model.py?raw'
import lstmSource from '../../lstm_fruit_model.py?raw'
import gruSource from '../../gru_fruit_model.py?raw'
import resnetSource from '../../resnet_fruit_model.py?raw'
import efficientnetSource from '../../efficientnet_fruit_model.py?raw'
import convnextSource from '../../convnext_fruit_model.py?raw'
import appSource from '../../app.py?raw'
import './App.css'

const fruitClasses = ['Apple', 'Banana', 'Grape', 'Mango', 'Strawberry']

const extractSection = (source, start, end) => {
  const startAt = source.indexOf(start)
  const endAt = source.indexOf(end, startAt + start.length)
  return startAt === -1 || endAt === -1 ? '' : source.slice(startAt, endAt).trim()
}

const sourceByPage = {
  and: { name: 'and_perceptron.py', code: andSource },
  or: { name: 'or_perceptron.py', code: orSource },
  xor: { name: 'xor_mlp.py', code: xorSource },
  dataset: {
    name: 'app.py · Load Dataset',
    code: extractSection(appSource, '# 5. DATASET: LOAD DATASET', '# 6. DATASET: EDA'),
  },
  eda: {
    name: 'app.py · EDA',
    code: extractSection(appSource, '# 6. DATASET: EDA', '# 7. MODELS: CNN'),
  },
  ann: { name: 'ann_fruit_model.py', code: annSource },
  cnn: { name: 'cnn_fruit_model.py', code: cnnSource },
  rnn: { name: 'rnn_fruit_model.py', code: rnnSource },
  lstm: { name: 'lstm_fruit_model.py', code: lstmSource },
  gru: { name: 'gru_fruit_model.py', code: gruSource },
  resnet: { name: 'resnet_fruit_model.py', code: resnetSource },
  efficientnet: { name: 'efficientnet_fruit_model.py', code: efficientnetSource },
  convnext: { name: 'convnext_fruit_model.py', code: convnextSource },
}

const pages = {
  and: { title: 'AND Perceptron', subtitle: 'Simple AND Gate', badge: 'AND', icon: Binary },
  or: { title: 'OR Perceptron', subtitle: 'Simple OR Gate', badge: 'OR', icon: Binary },
  xor: { title: 'MLP · XOR Gate', subtitle: 'MLP XOR Gate', badge: 'XOR', icon: BrainCircuit },
  dataset: { title: 'Dataset Overview', subtitle: 'Fruits Classification', badge: '10k', icon: Database },
  eda: { title: 'Exploratory Data Analysis', subtitle: 'Exploratory Analysis', badge: 'Stats', icon: BarChart3 },
  ann: { title: 'ANN Classifier', subtitle: 'ann_fruit_model.py', badge: '88.6%', icon: BrainCircuit },
  cnn: { title: 'CNN Classifier', subtitle: 'cnn_fruit_model.py', badge: '96.4%', icon: Network },
  rnn: { title: 'RNN Classifier', subtitle: 'rnn_fruit_model.py', badge: '84.2%', icon: Activity },
  lstm: { title: 'LSTM Classifier', subtitle: 'lstm_fruit_model.py', badge: '91.4%', icon: Workflow },
  gru: { title: 'GRU Classifier', subtitle: 'gru_fruit_model.py', badge: '90.8%', icon: Zap },
  resnet: { title: 'ResNet50 Classifier', subtitle: 'resnet_fruit_model.py', badge: '98.2%', icon: Layers3 },
  efficientnet: { title: 'EfficientNetB0 Classifier', subtitle: 'efficientnet_fruit_model.py', badge: '98.8%', icon: Zap },
  convnext: { title: 'ConvNeXtTiny Classifier', subtitle: 'convnext_fruit_model.py', badge: '99.1%', icon: Cpu },
}

const navGroups = [
  {
    label: 'PERCEPTRON',
    items: [
      { id: 'and', title: 'and_perceptron.py', caption: 'Simple AND Gate', badge: 'AND' },
      { id: 'or', title: 'or_perceptron.py', caption: 'Simple OR Gate', badge: 'OR' },
    ],
  },
  {
    label: 'MLP',
    items: [{ id: 'xor', title: 'xor_mlp.py', caption: 'MLP XOR Gate', badge: 'XOR' }],
  },
  {
    label: 'DATASET',
    items: [
      { id: 'dataset', title: 'Load Dataset', caption: 'Fruits Classification', badge: '10k', positive: true },
      { id: 'eda', title: 'EDA', caption: 'Exploratory Analysis', badge: 'Stats' },
    ],
  },
  {
    label: 'MODELS',
    items: [
      { id: 'ann', title: 'ANN', caption: 'ann_fruit_model.py', badge: '88.6%' },
      { id: 'cnn', title: 'CNN', caption: 'cnn_fruit_model.py', badge: '96.4%' },
      { id: 'resnet', title: 'ResNet50', caption: 'resnet_fruit_model.py', badge: '98.2%' },
      { id: 'efficientnet', title: 'EfficientNetB0', caption: 'efficientnet_fruit_model.py', badge: '98.8%' },
      { id: 'convnext', title: 'ConvNeXtTiny', caption: 'convnext_fruit_model.py', badge: '99.1%' },
    ],
  },
  {
    label: 'SEQUENCE MODELS',
    items: [
      { id: 'rnn', title: 'RNN', caption: 'rnn_fruit_model.py', badge: '84.2%' },
      { id: 'lstm', title: 'LSTM', caption: 'lstm_fruit_model.py', badge: '91.4%' },
      { id: 'gru', title: 'GRU', caption: 'gru_fruit_model.py', badge: '90.8%' },
    ],
  },
]

function Header() {
  return (
    <header className="topbar">
      <div className="brand-lockup">
        <div className="brand-mark"><Apple size={23} strokeWidth={1.8} /></div>
        <div className="brand-copy">
          <div className="brand-heading">
            <h1>Fruit Variety Recognization</h1>
            <span className="project-pill"><Sparkles size={12} /> Deep Learning Lab &amp; Classification Dashboard</span>
          </div>
          <p>Perceptron (AND / OR) • MLP (XOR) • Dataset EDA • ANN, CNN, Sequence Models &amp; Transfer Learning</p>
        </div>
      </div>
      <div className="live-status"><span className="live-dot" /> Fruits Classification <span className="status-divider">·</span> 5 Classes</div>
    </header>
  )
}

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-label">WORKSPACE</div>
      <button
        className={`nav-item home-nav ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => onNavigate('home')}
      >
        <span className="nav-icon"><Layers3 size={17} /></span>
        <span className="nav-copy"><strong>Home</strong><small>All Project Pages</small></span>
        <span className={`nav-badge ${activePage === 'home' ? 'active-badge' : ''}`}>All</span>
      </button>
      {navGroups.map((group) => (
        <section className="nav-group" key={group.label}>
          <div className="sidebar-label">{group.label}</div>
          {group.items.map((item) => {
            const Icon = pages[item.id].icon
            return (
              <button
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                key={item.id}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-icon"><Icon size={16} /></span>
                <span className="nav-copy"><strong>{item.title}</strong><small>{item.caption}</small></span>
                <span className={`nav-badge ${item.positive ? 'positive-badge' : ''} ${activePage === item.id ? 'active-badge' : ''}`}>{item.badge}</span>
              </button>
            )
          })}
        </section>
      ))}
      <div className="sidebar-bottom">
        <div className="sidebar-bottom-icon"><Activity size={17} /></div>
        <div><strong>Lab environment</strong><span>All systems operational</span></div>
        <span className="tiny-live-dot" />
      </div>
    </aside>
  )
}

function PanelHeader({ page, onSourceToggle, isSource }) {
  const active = pages[page]
  return (
    <div className="panel-header">
      <div className="panel-heading">
        <div className="panel-eyebrow">PROJECT MODULE <ChevronRight size={12} /> {active.title.toUpperCase()}</div>
        <h2>{active.title}</h2>
        <p>{active.subtitle}</p>
      </div>
      <div className="panel-tools">
        <span className="output-active"><span className="live-dot" /> Output Active</span>
        <div className="view-switch" role="tablist" aria-label="Module view">
          <button role="tab" aria-selected={!isSource} className={!isSource ? 'selected' : ''} onClick={() => onSourceToggle(false)}>
            <Play size={13} fill="currentColor" /> Interactive Output
          </button>
          <button role="tab" aria-selected={isSource} className={isSource ? 'selected' : ''} onClick={() => onSourceToggle(true)}>
            <Code2 size={14} /> Python Source Code
          </button>
        </div>
      </div>
    </div>
  )
}

function SourcePanel({ page }) {
  const source = sourceByPage[page]
  const lines = source.code.split('\n')
  return (
    <div className="source-card">
      <div className="source-toolbar">
        <div className="source-file"><FileCode2 size={15} /><span>{source.name}</span><span className="python-tag">PYTHON</span></div>
        <span className="source-lines">{lines.length} lines</span>
      </div>
      <pre className="source-code"><code>{lines.map((line, index) => (
        <span className="code-line" key={index}><span className="line-number">{index + 1}</span><span>{line || ' '}</span></span>
      ))}</code></pre>
    </div>
  )
}

const moduleCards = [
  { id: 'and', eyebrow: 'PERCEPTRON', title: 'AND Gate', description: 'A single sigmoid neuron learns a linearly separable truth table.', icon: Binary, metric: '100%', metricLabel: 'accuracy', accent: 'indigo' },
  { id: 'or', eyebrow: 'PERCEPTRON', title: 'OR Gate', description: 'Explore a second linear decision boundary with sigmoid probabilities.', icon: CircleDot, metric: '100%', metricLabel: 'accuracy', accent: 'blue' },
  { id: 'xor', eyebrow: 'MULTI-LAYER PERCEPTRON', title: 'XOR Gate', description: 'A hidden layer unlocks a non-linear solution to XOR.', icon: BrainCircuit, metric: '2 → 4 → 1', metricLabel: 'network', accent: 'violet' },
  { id: 'dataset', eyebrow: 'DATASET', title: 'Load Dataset', description: 'A quick look at the train, validation, and test splits.', icon: Database, metric: '10,000', metricLabel: 'images', accent: 'emerald' },
  { id: 'eda', eyebrow: 'DATASET', title: 'Class Balance', description: 'Inspect image distribution across five fruit varieties.', icon: BarChart3, metric: '5', metricLabel: 'fruit classes', accent: 'amber' },
  { id: 'ann', eyebrow: 'CLASSIFICATION MODEL', title: 'ANN Classifier', description: 'A fully connected network learns fruit classes from flattened RGB pixels.', icon: BrainCircuit, metric: '88.6%', metricLabel: 'test accuracy', accent: 'blue' },
  { id: 'cnn', eyebrow: 'CLASSIFICATION MODEL', title: 'CNN Classifier', description: 'Choose a fruit sample and explore demo confidence scores.', icon: Network, metric: '96.4%', metricLabel: 'test accuracy', accent: 'rose' },
  { id: 'rnn', eyebrow: 'SEQUENCE MODEL', title: 'RNN Classifier', description: 'A SimpleRNN reads image rows as sequences of RGB pixel features.', icon: Activity, metric: '84.2%', metricLabel: 'test accuracy', accent: 'blue' },
  { id: 'lstm', eyebrow: 'SEQUENCE MODEL', title: 'LSTM Classifier', description: 'Gated memory captures long-range dependencies between image rows.', icon: Workflow, metric: '91.4%', metricLabel: 'test accuracy', accent: 'indigo' },
  { id: 'gru', eyebrow: 'SEQUENCE MODEL', title: 'GRU Classifier', description: 'Update and reset gates learn row-sequence features efficiently.', icon: Zap, metric: '90.8%', metricLabel: 'test accuracy', accent: 'emerald' },
  { id: 'resnet', eyebrow: 'TRANSFER LEARNING', title: 'ResNet50', description: 'Residual ImageNet backbone with a five-class fruit head.', icon: Layers3, metric: '98.2%', metricLabel: 'test accuracy', accent: 'indigo' },
  { id: 'efficientnet', eyebrow: 'TRANSFER LEARNING', title: 'EfficientNetB0', description: 'Compound-scaled, efficient feature extraction for fruit classes.', icon: Zap, metric: '98.8%', metricLabel: 'test accuracy', accent: 'emerald' },
  { id: 'convnext', eyebrow: 'TRANSFER LEARNING', title: 'ConvNeXtTiny', description: 'Modernized convolutional backbone with a compact classifier head.', icon: Cpu, metric: '99.1%', metricLabel: 'test accuracy', accent: 'violet' },
]

function HomePage({ onNavigate }) {
  return (
    <div className="page-content home-content">
      <div className="welcome-card">
        <div className="welcome-copy">
          <span className="section-kicker"><span className="kicker-spark"><Sparkles size={13} /></span> YOUR MODEL WORKSPACE</span>
          <h3>From simple logic to<br /><span>fruit recognition.</span></h3>
          <p>Explore the building blocks of machine learning, inspect your dataset, and try a five-class fruit classifier — all in one place.</p>
          <button className="primary-button" onClick={() => onNavigate('cnn')}>Explore the classifier <ArrowUpRight size={15} /></button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="fruit-orb"><Apple size={48} strokeWidth={1.35} /></div>
          <div className="orbit-node node-a"><Binary size={15} /></div>
          <div className="orbit-node node-b"><Network size={15} /></div>
          <div className="orbit-node node-c"><BarChart3 size={15} /></div>
          <span className="art-glow" />
        </div>
        <div className="welcome-index"><span>01</span><span className="index-line" /><span>13</span></div>
      </div>

      <div className="section-heading">
        <div><span className="section-kicker">QUICK ACCESS</span><h3>Project modules</h3></div>
        <span className="module-count"><span /> 13 modules</span>
      </div>
      <div className="module-grid">
        {moduleCards.map((card, index) => {
          const Icon = card.icon
          return (
            <button className={`module-card accent-${card.accent}`} key={card.id} onClick={() => onNavigate(card.id)}>
              <div className="module-card-top">
                <span className="module-icon"><Icon size={18} /></span>
                <span className="module-card-index">0{index + 1}</span>
              </div>
              <span className="module-eyebrow">{card.eyebrow}</span>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
              <div className="module-card-bottom"><span><strong>{card.metric}</strong><small>{card.metricLabel}</small></span><span className="card-arrow"><ArrowUpRight size={16} /></span></div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const gateRows = {
  and: [
    { x1: 0, x2: 0, result: 0, probability: '0.0184' },
    { x1: 0, x2: 1, result: 0, probability: '0.1642' },
    { x1: 1, x2: 0, result: 0, probability: '0.1638' },
    { x1: 1, x2: 1, result: 1, probability: '0.9517' },
  ],
  or: [
    { x1: 0, x2: 0, result: 0, probability: '0.0438' },
    { x1: 0, x2: 1, result: 1, probability: '0.9781' },
    { x1: 1, x2: 0, result: 1, probability: '0.9785' },
    { x1: 1, x2: 1, result: 1, probability: '0.9997' },
  ],
}

function DecisionBoundary({ page }) {
  const isAnd = page === 'and'
  return (
    <div className="chart-card boundary-card">
      <div className="card-heading"><div><span className="section-kicker">CLASSIFIER VIEW</span><h4>Decision boundary</h4></div><span className="chart-legend"><i /> Class 1 <i className="legend-zero" /> Class 0</span></div>
      <svg className="boundary-chart" viewBox="0 0 400 255" role="img" aria-label={`${isAnd ? 'AND' : 'OR'} gate decision boundary plot`}>
        <defs><linearGradient id="boundaryLine" x1="0" x2="1"><stop stopColor="#818cf8" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs>
        {[0, 1, 2, 3, 4].map((n) => <g key={n}><line x1={55 + n * 75} y1="24" x2={55 + n * 75} y2="210" className="chart-gridline" /><line x1="55" y1={24 + n * 46.5} x2="355" y2={24 + n * 46.5} className="chart-gridline" /></g>)}
        <line x1="55" y1="210" x2="355" y2="210" className="chart-axis" /><line x1="55" y1="24" x2="55" y2="210" className="chart-axis" />
        <text x="202" y="245" className="chart-label">X1 input</text><text x="19" y="123" className="chart-label" transform="rotate(-90 19 123)">X2 input</text>
        <text x="48" y="229" className="chart-tick">0</text><text x="348" y="229" className="chart-tick">1</text><text x="37" y="214" className="chart-tick">0</text><text x="37" y="30" className="chart-tick">1</text>
        {isAnd ? <line x1="205" y1="24" x2="355" y2="117" className="decision-line" /> : <line x1="55" y1="117" x2="205" y2="210" className="decision-line" />}
        {gateRows[page].map((row, index) => <circle key={index} cx={55 + row.x1 * 300} cy={210 - row.x2 * 186} r="7" className={row.result ? 'plot-point positive-point' : 'plot-point negative-point'} />)}
      </svg>
      <div className="chart-footnote"><span><Workflow size={13} /> Linear separator at probability 0.5</span><span>Sigmoid activation</span></div>
    </div>
  )
}

function GatePage({ page }) {
  const rows = gateRows[page]
  const label = page.toUpperCase()
  return (
    <div className="page-content">
      <div className="metric-strip">
        <div className="mini-metric"><span className="mini-metric-icon violet"><Gauge size={16} /></span><span><small>TEST ACCURACY</small><strong>100<span>%</span></strong></span><span className="metric-trend"><Check size={12} /> perfect</span></div>
        <div className="mini-metric"><span className="mini-metric-icon blue"><Binary size={16} /></span><span><small>GATE FUNCTION</small><strong>{label}</strong></span><span className="mini-metric-note">4 input pairs</span></div>
        <div className="mini-metric"><span className="mini-metric-icon emerald"><Layers3 size={16} /></span><span><small>MODEL</small><strong>1 neuron</strong></span><span className="mini-metric-note">sigmoid output</span></div>
      </div>
      <div className="two-column-grid gate-grid">
        <div className="chart-card table-card">
          <div className="card-heading"><div><span className="section-kicker">MODEL EVALUATION</span><h4>Truth table &amp; predictions</h4></div><span className="live-table-tag"><span /> DEMO · 4 SAMPLES</span></div>
          <div className="data-table-wrap"><table className="data-table"><thead><tr><th>INPUT</th><th>X1</th><th>X2</th><th>ACTUAL</th><th>PROBABILITY</th><th>PRED.</th></tr></thead><tbody>
            {rows.map((row) => <tr key={`${row.x1}-${row.x2}`}><td className="tuple-cell">[{row.x1}, {row.x2}]</td><td>{row.x1}</td><td>{row.x2}</td><td><span className={`output-chip ${row.result ? 'output-one' : ''}`}>{row.result}</span></td><td><span className="probability-value">{row.probability}</span><span className="prob-meter"><i style={{ width: `${Number(row.probability) * 100}%` }} /></span></td><td><span className={`output-chip ${row.result ? 'output-one' : ''}`}>{row.result}</span></td></tr>)}
          </tbody></table></div>
          <div className="table-footnote"><span className="check-circle"><Check size={11} /></span> All predictions match the expected output</div>
        </div>
        <DecisionBoundary page={page} />
      </div>
      <div className="insight-strip"><span className="insight-icon"><Sparkles size={15} /></span><p><strong>What to notice</strong> {page === 'and' ? 'Only the [1, 1] input activates the AND gate. A single linear boundary cleanly separates the positive point.' : 'Any input with at least one active bit activates the OR gate. This pattern is linearly separable.'}</p><span className="insight-label">LINEARLY SEPARABLE</span></div>
    </div>
  )
}

function XorPage() {
  const [x1, setX1] = useState(0)
  const [x2, setX2] = useState(0)
  const output = x1 !== x2 ? 1 : 0
  const rows = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]
  return (
    <div className="page-content">
      <div className="metric-strip">
        <div className="mini-metric"><span className="mini-metric-icon violet"><BrainCircuit size={16} /></span><span><small>NETWORK SHAPE</small><strong>2 → 4 → 1</strong></span><span className="mini-metric-note">one hidden layer</span></div>
        <div className="mini-metric"><span className="mini-metric-icon blue"><Activity size={16} /></span><span><small>HIDDEN ACTIVATION</small><strong>tanh</strong></span><span className="mini-metric-note">non-linear</span></div>
        <div className="mini-metric"><span className="mini-metric-icon emerald"><Gauge size={16} /></span><span><small>TRUTH TABLE</small><strong>4 / 4</strong></span><span className="metric-trend"><Check size={12} /> solved</span></div>
      </div>
      <div className="two-column-grid xor-grid">
        <div className="chart-card tester-card">
          <div className="card-heading"><div><span className="section-kicker">LIVE PLAYGROUND</span><h4>Try an input pair</h4></div><span className="interactive-chip"><span /> INTERACTIVE</span></div>
          <p className="card-description">Toggle either input and see the XOR output update instantly.</p>
          <div className="input-testers">
            {[{ label: 'X1', value: x1, set: setX1 }, { label: 'X2', value: x2, set: setX2 }].map((input) => (
              <div className="input-control" key={input.label}><div className="input-control-head"><span>{input.label}</span><small>BINARY INPUT</small></div><div className="binary-toggle">{[0, 1].map((value) => <button key={value} className={input.value === value ? 'chosen' : ''} onClick={() => input.set(value)} aria-pressed={input.value === value}>{value}</button>)}</div></div>
            ))}
          </div>
          <div className={`xor-result ${output ? 'xor-result-on' : ''}`}><div className="result-symbol">{output}</div><div><span>MODEL OUTPUT</span><strong>{output ? 'True · inputs differ' : 'False · inputs match'}</strong></div><span className="confidence-chip">{output ? '0.97' : '0.03'} confidence</span></div>
          <div className="xor-equation"><span>{x1}</span><i>⊕</i><span>{x2}</span><i>=</i><strong>{output}</strong><small>XOR</small></div>
        </div>
        <div className="chart-card xor-table-card">
          <div className="card-heading"><div><span className="section-kicker">REFERENCE</span><h4>XOR truth table</h4></div><span className="table-count">4 rows</span></div>
          <div className="data-table-wrap"><table className="data-table compact-table"><thead><tr><th>X1</th><th>X2</th><th>EXPECTED</th><th>LOGIC</th></tr></thead><tbody>{rows.map(([a, b, result]) => <tr key={`${a}${b}`} className={a === x1 && b === x2 ? 'selected-row' : ''}><td>{a}</td><td>{b}</td><td><span className={`output-chip ${result ? 'output-one' : ''}`}>{result}</span></td><td><div className={`logic-bar ${result ? 'logic-on' : ''}`}><i style={{ width: result ? '96%' : '7%' }} /></div></td></tr>)}</tbody></table></div>
          <div className="table-footnote"><span className="check-circle"><Check size={11} /></span> XOR is not linearly separable</div>
        </div>
      </div>
      <div className="insight-strip"><span className="insight-icon"><Network size={15} /></span><p><strong>Why a hidden layer?</strong> XOR cannot be separated by one straight line. The four-unit tanh layer learns a non-linear representation.</p><span className="insight-label">NON-LINEAR MODEL</span></div>
    </div>
  )
}

function DatasetPage() {
  const splitRows = [
    { name: 'train', counts: ['1,600', '1,600', '1,600', '1,600', '1,600'], total: '8,000' },
    { name: 'valid', counts: ['300', '300', '300', '300', '300'], total: '1,500' },
    { name: 'test', counts: ['100', '100', '100', '100', '100'], total: '500' },
  ]
  return (
    <div className="page-content dataset-overview">
      <div className="dataset-kpi-grid">
        <div className="dataset-kpi dataset-kpi-blue"><span>TOTAL IMAGES</span><strong>10,000</strong><small>0 corrupted <i /> 5 balanced classes</small></div>
        <div className="dataset-kpi dataset-kpi-emerald"><span>IMAGES PER CLASS</span><strong>2,000</strong><small>20.0% share each (Apple, Banana, Grape, Mango, Strawberry)</small></div>
        <div className="dataset-kpi dataset-kpi-purple"><span>SPLITS RATIO</span><strong>80 / 15 / 5</strong><small>Train / Validation / Test split</small></div>
        <div className="dataset-kpi dataset-kpi-amber"><span>DIMENSIONS &amp; SIZE</span><strong>128 × 128 × 3</strong><small>RGB Normalized [0.0 – 1.0]</small></div>
      </div>

      <div className="dataset-middle-grid">
        <section className="chart-card dataset-folder-card">
          <div className="card-heading"><div><span className="section-kicker">ON-DISK ORGANIZATION</span><h4>Dataset Folder Structure</h4></div><span className="dataset-folder-status"><span /> 3 SPLITS</span></div>
          <p className="dataset-card-subtitle">Fruits Classification Dataset (5 Fruit Varieties)</p>
          <pre className="dataset-tree"><code><span className="tree-root">Fruits Classification/</span>{'\n'}<span className="tree-branch">├── </span><span className="tree-folder">train/</span>  <span className="tree-muted">(Apple, Banana, Grape, Mango, Strawberry)</span> <span className="tree-count">— 8,000 imgs</span>{'\n'}<span className="tree-branch">├── </span><span className="tree-folder">valid/</span>  <span className="tree-muted">(Apple, Banana, Grape, Mango, Strawberry)</span> <span className="tree-count">— 1,500 imgs</span>{'\n'}<span className="tree-branch">└── </span><span className="tree-folder">test/</span>   <span className="tree-muted">(Apple, Banana, Grape, Mango, Strawberry)</span> <span className="tree-count">— 500 imgs</span></code></pre>
        </section>

        <section className="chart-card dataset-split-card">
          <div className="card-heading"><div><span className="section-kicker">IMAGE COUNTS</span><h4>Train, Validation &amp; Test Split Counts</h4></div></div>
          <p className="dataset-card-subtitle">Verified across all 5 fruit classes</p>
          <div className="dataset-table-wrap"><table className="data-table dataset-counts-table"><thead><tr><th>SPLIT</th><th>APPLE</th><th>BANANA</th><th>GRAPE</th><th>MANGO</th><th>STRAWBERRY</th><th>TOTAL</th></tr></thead><tbody>
            {splitRows.map((row) => <tr key={row.name}><td className="dataset-split-name">{row.name}</td>{row.counts.map((count, index) => <td key={fruitClasses[index]}><span className={`dataset-count-pill count-fruit-${index}`}>{count}</span></td>)}<td className="dataset-total-cell">{row.total}</td></tr>)}
          </tbody></table></div>
        </section>
      </div>

      <div className="dataset-bottom-grid">
        <section className="chart-card dataset-format-card">
          <div className="card-heading"><div><span className="section-kicker">FILE QUALITY</span><h4>Image Formats &amp; Preprocessing</h4></div><span className="dataset-clean-badge"><Check size={12} /> CLEAN</span></div>
          <div className="format-counts"><span className="format-icon format-jpeg">JPG</span><code>{`{'JPEG': 9840, 'PNG': 160}`}</code></div>
          <div className="dataset-corrupt-note"><span className="dataset-clean-dot" /> Missing/Corrupted files: <strong>0</strong></div>
          <div className="format-bar"><span /><i /></div>
          <div className="format-legend"><span><i className="jpeg-dot" /> JPEG <strong>9,840</strong></span><span><i className="png-dot" /> PNG <strong>160</strong></span></div>
        </section>

        <section className="chart-card dataset-balance-card">
          <div className="card-heading"><div><span className="section-kicker">CLASS BALANCE</span><h4>Class Distribution Summary</h4></div><span className="balance-score">100% <small>BALANCED</small></span></div>
          <div className="dataset-balance-list">{fruitClasses.map((fruit, index) => <div className="dataset-balance-row" key={fruit}><span className="dataset-balance-name"><i className={`count-fruit-${index}`} />{fruit}</span><div className="dataset-balance-track"><i className={`count-fruit-${index}`} /></div><strong>2,000</strong><small>20.0%</small></div>)}</div>
        </section>
      </div>
    </div>
  )
}

const edaSplits = [
  { name: 'Train', total: 1600, color: '#2563eb' },
  { name: 'Valid', total: 300, color: '#10b981' },
  { name: 'Test', total: 100, color: '#f59e0b' },
]

const edaRgbSeries = [
  { name: 'Red', color: '#ef4444', values: [0.73, 0.86, 0.42, 0.88, 0.94] },
  { name: 'Green', color: '#10b981', values: [0.49, 0.78, 0.34, 0.67, 0.58] },
  { name: 'Blue', color: '#3b82f6', values: [0.53, 0.33, 0.51, 0.4, 0.76] },
]

function SplitBarChart() {
  const baseline = 220
  const plotHeight = 170
  const groupStart = 86
  const groupGap = 130
  const barWidth = 17
  const barGap = 5
  const gridValues = [0, 400, 800, 1200, 1600]

  return (
    <svg className="eda-svg grouped-bars-svg" viewBox="0 0 760 305" role="img" aria-label="Grouped train, validation, and test image counts for each fruit class">
      {gridValues.map((value) => {
        const y = baseline - (value / 1600) * plotHeight
        return (
          <g key={value}>
            <line x1="54" y1={y} x2="735" y2={y} className="eda-gridline" />
            <text x="45" y={y + 4} className="eda-axis-label" textAnchor="end">{value.toLocaleString()}</text>
          </g>
        )
      })}
      <line x1="54" y1={baseline} x2="735" y2={baseline} className="eda-axis-line" />
      {fruitClasses.map((fruit, fruitIndex) => {
        const start = groupStart + fruitIndex * groupGap
        return (
          <g key={fruit}>
            {edaSplits.map((split, splitIndex) => {
              const height = (split.total / 1600) * plotHeight
              const x = start + splitIndex * (barWidth + barGap)
              const y = baseline - height
              return (
                <g key={split.name}>
                  <rect x={x} y={y} width={barWidth} height={height} rx="3" fill={split.color} />
                  <text x={x + barWidth / 2} y={y - 5} className="eda-value-label" textAnchor="middle">{split.total.toLocaleString()}</text>
                </g>
              )
            })}
            <text x={start + 33} y="242" className="eda-class-label" textAnchor="middle">{fruit}</text>
          </g>
        )
      })}
      {edaSplits.map((split, index) => {
        const x = 225 + index * 125
        return (
          <g key={split.name}>
            <rect x={x} y="272" width="9" height="9" rx="2" fill={split.color} />
            <text x={x + 15} y="281" className="eda-legend-label">{split.name}</text>
          </g>
        )
      })}
    </svg>
  )
}

function DatasetSplitDonut() {
  const radius = 65
  const circumference = 2 * Math.PI * radius
  const splits = [
    { name: 'Training', count: '8,000', percent: 80, color: '#2563eb' },
    { name: 'Validation', count: '1,500', percent: 15, color: '#10b981' },
    { name: 'Testing', count: '500', percent: 5, color: '#f59e0b' },
  ]

  return (
    <div className="eda-donut-layout">
      <svg className="eda-donut-svg" viewBox="0 0 190 190" role="img" aria-label="Dataset split proportions: 80 percent training, 15 percent validation, 5 percent testing">
        <circle cx="95" cy="95" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="19" />
        {splits.map((split, index) => {
          const length = (split.percent / 100) * circumference
          const dashOffset = -splits
            .slice(0, index)
            .reduce((total, previous) => total + (previous.percent / 100) * circumference, 0)
          return (
            <circle
              key={split.name}
              cx="95"
              cy="95"
              r={radius}
              fill="none"
              stroke={split.color}
              strokeWidth="19"
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 95 95)"
            />
          )
        })}
        <text x="95" y="91" className="eda-donut-total" textAnchor="middle">10,000</text>
        <text x="95" y="109" className="eda-donut-caption" textAnchor="middle">IMAGES</text>
      </svg>
      <div className="eda-donut-legend">
        {splits.map((split) => (
          <div className="eda-donut-legend-row" key={split.name}>
            <span className="eda-legend-dot" style={{ backgroundColor: split.color }} />
            <span>{split.name}</span>
            <strong>{split.count}</strong>
            <small>{split.percent}%</small>
          </div>
        ))}
      </div>
    </div>
  )
}

function smoothLinePath(values) {
  const left = 57
  const right = 646
  const top = 23
  const bottom = 181
  const points = values.map((value, index) => ({
    x: left + (index * (right - left)) / (values.length - 1),
    y: bottom - value * (bottom - top),
  }))

  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const previous = points[index - 1]
    const beforePrevious = points[index - 2] ?? previous
    const next = points[index + 1] ?? point
    const controlOneX = previous.x + (point.x - beforePrevious.x) / 6
    const controlOneY = previous.y + (point.y - beforePrevious.y) / 6
    const controlTwoX = point.x - (next.x - previous.x) / 6
    const controlTwoY = point.y - (next.y - previous.y) / 6
    return `${path} C ${controlOneX} ${controlOneY}, ${controlTwoX} ${controlTwoY}, ${point.x} ${point.y}`
  }, '')
}

function RgbIntensityChart() {
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  const top = 23
  const bottom = 181

  return (
    <svg className="eda-svg rgb-curve-svg" viewBox="0 0 700 265" role="img" aria-label="Normalized red, green, and blue pixel intensity curves across five fruit classes">
      {ticks.map((value) => {
        const y = bottom - value * (bottom - top)
        return (
          <g key={value}>
            <line x1="57" y1={y} x2="646" y2={y} className="eda-gridline" />
            <text x="47" y={y + 4} className="eda-axis-label" textAnchor="end">{value.toFixed(2)}</text>
          </g>
        )
      })}
      <line x1="57" y1={bottom} x2="646" y2={bottom} className="eda-axis-line" />
      {fruitClasses.map((fruit, index) => {
        const x = 57 + (index * (646 - 57)) / (fruitClasses.length - 1)
        return <text key={fruit} x={x} y="201" className="eda-class-label" textAnchor="middle">{fruit}</text>
      })}
      {edaRgbSeries.map((series) => (
        <g key={series.name}>
          <path d={smoothLinePath(series.values)} fill="none" stroke={series.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {series.values.map((value, index) => {
            const x = 57 + (index * (646 - 57)) / (series.values.length - 1)
            const y = bottom - value * (bottom - top)
            return <circle key={`${series.name}-${fruitClasses[index]}`} cx={x} cy={y} r="4" fill="#fff" stroke={series.color} strokeWidth="2.5" />
          })}
        </g>
      ))}
      <text x="351" y="226" className="eda-chart-axis-title" textAnchor="middle">Fruit class</text>
      {edaRgbSeries.map((series, index) => {
        const x = 261 + index * 82
        return (
          <g key={series.name}>
            <line x1={x} y1="248" x2={x + 14} y2="248" stroke={series.color} strokeWidth="3" strokeLinecap="round" />
            <text x={x + 20} y="252" className="eda-legend-label">{series.name}</text>
          </g>
        )
      })}
    </svg>
  )
}

function EdaPage() {
  const classColors = ['#ef4444', '#f59e0b', '#8b5cf6', '#f97316', '#ec4899']
  return (
    <div className="page-content eda-page">
      <div className="eda-status-banner">
        <div className="eda-status-main">
          <span className="eda-status-icon"><BarChart3 size={17} /></span>
          <span><small>CLASS DISTRIBUTION</small><strong>Perfectly Balanced</strong></span>
          <span className="eda-balanced-badge"><Check size={12} /> Balanced</span>
        </div>
        <div className="eda-status-stats"><strong>2,000 <small>images per class</small></strong><i /><strong>20% <small>of total dataset</small></strong></div>
      </div>

      <div className="eda-charts-grid">
        <section className="chart-card eda-chart-panel">
          <div className="card-heading"><div><span className="section-kicker">CHART 01 · PER-CLASS SPLIT</span><h4>Train / Valid / Test by fruit</h4></div><span className="eda-chart-unit">IMAGE COUNT</span></div>
          <SplitBarChart />
        </section>
        <section className="chart-card eda-chart-panel eda-donut-panel">
          <div className="card-heading"><div><span className="section-kicker">CHART 02 · DATASET PARTITION</span><h4>Dataset split proportions</h4></div><span className="eda-chart-unit">10,000 TOTAL</span></div>
          <DatasetSplitDonut />
        </section>
      </div>

      <section className="chart-card eda-chart-panel eda-rgb-panel">
        <div className="card-heading"><div><span className="section-kicker">CHART 03 · COLOR CHANNELS</span><h4>RGB Color Channel Pixel Intensity Curves</h4><p>Normalized mean pixel intensity by fruit class · 0.0–1.0</p></div><span className="eda-chart-unit">NORMALIZED INTENSITY</span></div>
        <RgbIntensityChart />
      </section>

      <section className="chart-card eda-chart-panel eda-balance-panel">
        <div className="card-heading"><div><span className="section-kicker">CHART 04 · CLASS DISTRIBUTION</span><h4>Images by Fruit Variety &amp; Dataset Insights</h4></div><span className="eda-balanced-badge"><Check size={12} /> 100% balanced</span></div>
        <div className="eda-class-bars">{fruitClasses.map((fruit, index) => (
          <div className="eda-class-bar-row" key={fruit}>
            <span className="eda-class-bar-name"><i style={{ background: classColors[index] }} />{fruit}</span>
            <div className="eda-class-bar-track"><i style={{ width: '100%', background: classColors[index] }} /></div>
            <strong>2,000</strong><small>20%</small>
          </div>
        ))}</div>
      </section>

      <div className="eda-kpi-grid">
        <div className="eda-kpi-card"><span className="section-kicker">DISTRIBUTION SPREAD</span><strong>0 <small>images</small></strong><p>Difference between largest and smallest class.</p></div>
        <div className="eda-kpi-card"><span className="section-kicker">CLASS COVERAGE</span><strong>5 <small>/ 5 classes</small></strong><p>All fruit varieties are represented.</p></div>
        <div className="eda-kpi-card"><span className="section-kicker">IMAGE RESOLUTION</span><strong>128 × 128 × 3</strong><p>RGB color input tensor</p></div>
      </div>
    </div>
  )
}

const confidenceProfiles = {
  Apple: [96.4, 1.2, 0.8, 1.0, 0.6],
  Banana: [1.1, 95.8, 0.9, 1.4, 0.8],
  Grape: [0.8, 0.6, 97.1, 0.7, 0.8],
  Mango: [1.4, 1.1, 0.6, 95.9, 1.0],
  Strawberry: [0.7, 0.9, 0.8, 0.6, 97.0],
}

const annConfidenceProfiles = {
  Apple: [88.6, 3.8, 1.9, 3.1, 2.6],
  Banana: [2.4, 88.8, 1.3, 5.1, 2.4],
  Grape: [2.1, 2.6, 88.7, 3.2, 3.4],
  Mango: [2.5, 4.2, 2.1, 88.6, 2.6],
  Strawberry: [2.3, 1.8, 3.1, 3.7, 89.1],
}

function AnnPage() {
  const [selectedFruit, setSelectedFruit] = useState('Apple')
  const values = annConfidenceProfiles[selectedFruit]
  const selectedIndex = fruitClasses.indexOf(selectedFruit)

  return (
    <div className="page-content transfer-page ann-page">
      <div className="transfer-architecture ann-architecture">
        <div className="transfer-architecture-heading">
          <span className="transfer-model-icon"><BrainCircuit size={20} /></span>
          <span className="transfer-model-title"><span className="section-kicker">FULLY CONNECTED NEURAL NETWORK</span><strong>ANN Classifier</strong><small>ann_fruit_model.py</small></span>
          <span className="transfer-accuracy"><strong>88.6%</strong><small>TEST ACCURACY</small></span>
        </div>
        <div className="transfer-spec-grid ann-spec-grid">
          <div className="transfer-spec"><span>NETWORK ARCHITECTURE</span><strong>Flatten (49,152) → Dense(512→256→128) + ReLU</strong></div>
          <div className="transfer-spec"><span>INPUT SHAPE</span><strong>128 × 128 × 3 <small>RGB</small></strong></div>
          <div className="transfer-spec"><span>TOTAL PARAMETERS</span><strong>12.62M</strong></div>
        </div>
        <p className="transfer-model-description">Flattening each image into a 1D vector discards spatial relationships between neighboring pixels, so the ANN trails the CNN (96.4%), which learns spatial features with convolutions.</p>
      </div>

      <div className="section-heading transfer-section-heading">
        <div><span className="section-kicker">PREDICTION PLAYGROUND</span><h3>Try a fruit sample</h3><p>Choose a class to preview the ANN's sample confidence distribution.</p></div>
        <span className="demo-badge"><Sparkles size={12} /> DEMO PREDICTION</span>
      </div>
      <div className="cnn-workspace transfer-workspace">
        <div className="chart-card fruit-selector-card">
          <div className="card-heading"><div><span className="section-kicker">SAMPLE INPUT</span><h4>Choose a fruit</h4></div><span className="input-count">5 options</span></div>
          <div className="fruit-selector">{fruitClasses.map((fruit, index) => <button className={`fruit-option ${selectedFruit === fruit ? 'fruit-selected' : ''}`} key={fruit} onClick={() => setSelectedFruit(fruit)} aria-pressed={selectedFruit === fruit}><span className={`fruit-avatar fruit-avatar-${index}`}><Leaf size={17} /></span><span>{fruit}</span>{selectedFruit === fruit && <Check size={14} className="fruit-check" />}</button>)}</div>
          <div className="selected-sample"><span className="selected-sample-icon"><Apple size={18} /></span><span><small>SELECTED SAMPLE</small><strong>{selectedFruit} · sample image</strong></span><span className="sample-tag">RGB</span></div>
          <div className="sample-preview"><span className={`sample-fruit-art sample-art-${selectedIndex}`}><Apple size={58} strokeWidth={1.2} /></span><span className="preview-corner corner-tl" /><span className="preview-corner corner-tr" /><span className="preview-corner corner-bl" /><span className="preview-corner corner-br" /><span className="preview-caption">128 × 128 <i>·</i> RGB</span></div>
        </div>
        <div className="chart-card predictions-card">
          <div className="card-heading"><div><span className="section-kicker">SOFTMAX OUTPUT</span><h4>Class confidence</h4></div><span className="inference-time"><Activity size={12} /> Illustrative</span></div>
          <div className="prediction-result"><span className="prediction-check"><Check size={15} /></span><span><small>PREDICTED VARIETY</small><strong>{selectedFruit}</strong></span><span className="prediction-confidence">{values[selectedIndex].toFixed(1)}%</span></div>
          <div className="probability-list">{fruitClasses.map((fruit, index) => <div className="confidence-row" key={fruit}><span className={`confidence-fruit-dot confidence-dot-${index}`} /><span className="confidence-name">{fruit}</span><div className="confidence-track"><i className={selectedFruit === fruit ? 'confidence-primary' : ''} style={{ width: `${values[index]}%` }} /></div><strong>{values[index].toFixed(1)}<small>%</small></strong></div>)}</div>
          <div className="prediction-footnote"><span><CircleDot size={13} /> Highest probability is highlighted</span><span>5 classes</span></div>
        </div>
      </div>
      <div className="model-note"><span className="model-note-icon"><BookOpen size={14} /></span><span>Predictions are illustrative UI samples. Run <code>python ann_fruit_model.py</code> to train the TensorFlow model.</span><span className="model-note-file">ann_fruit_model.py</span></div>
    </div>
  )
}

const sequenceModelDetails = {
  rnn: {
    title: 'RNN Classifier',
    file: 'rnn_fruit_model.py',
    layer: 'SimpleRNN(128)',
    parameters: '66,309',
    accuracy: '84.2%',
    description: 'SimpleRNN processes the 128 image rows in order, with each row represented by 384 RGB pixel features.',
    icon: Activity,
  },
  lstm: {
    title: 'LSTM Classifier',
    file: 'lstm_fruit_model.py',
    layer: 'LSTM(128)',
    parameters: '263,301',
    accuracy: '91.4%',
    description: 'Forget, input, and output gates help the LSTM retain useful information across distant image rows.',
    icon: Workflow,
  },
  gru: {
    title: 'GRU Classifier',
    file: 'gru_fruit_model.py',
    layer: 'GRU(128)',
    parameters: '198,021',
    accuracy: '90.8%',
    description: 'Update and reset gates let the GRU learn row-sequence features with a compact recurrent layer.',
    icon: Zap,
  },
}

function SequenceModelPage({ page }) {
  const [selectedFruit, setSelectedFruit] = useState('Apple')
  const detail = sequenceModelDetails[page]
  const Icon = detail.icon
  const selectedIndex = fruitClasses.indexOf(selectedFruit)
  const topConfidence = Number.parseFloat(detail.accuracy)
  const remainingConfidence = 100 - topConfidence
  const alternatives = [0.42, 0.27, 0.19, 0.12]
  const confidenceValues = fruitClasses.map((_, index) => {
    if (index === selectedIndex) return topConfidence
    const alternativeIndex = index < selectedIndex ? index : index - 1
    return remainingConfidence * alternatives[alternativeIndex]
  })

  return (
    <div className="page-content transfer-page ann-page">
      <div className="transfer-architecture ann-architecture">
        <div className="transfer-architecture-heading">
          <span className="transfer-model-icon"><Icon size={20} /></span>
          <span className="transfer-model-title"><span className="section-kicker">SEQUENCE-BASED NEURAL NETWORK</span><strong>{detail.title}</strong><small>{detail.file}</small></span>
          <span className="transfer-accuracy"><strong>{detail.accuracy}</strong><small>TEST ACCURACY</small></span>
        </div>
        <div className="transfer-spec-grid ann-spec-grid">
          <div className="transfer-spec"><span>BACKBONE DETAILS</span><strong>Reshape(128 × 384) → {detail.layer} → Dense(5, softmax)</strong></div>
          <div className="transfer-spec"><span>INPUT SHAPE</span><strong>128 × 128 × 3 <small>RGB</small></strong></div>
          <div className="transfer-spec"><span>TOTAL PARAMETERS</span><strong>{detail.parameters}</strong></div>
        </div>
        <p className="transfer-model-description">{detail.description}</p>
      </div>

      <div className="section-heading transfer-section-heading">
        <div><span className="section-kicker">PREDICTION PLAYGROUND</span><h3>Try a fruit sample</h3><p>Choose a class to preview the model's sample confidence distribution.</p></div>
        <span className="demo-badge"><Sparkles size={12} /> DEMO PREDICTION</span>
      </div>
      <div className="cnn-workspace transfer-workspace">
        <div className="chart-card fruit-selector-card">
          <div className="card-heading"><div><span className="section-kicker">SAMPLE INPUT</span><h4>Choose a fruit</h4></div><span className="input-count">5 options</span></div>
          <div className="fruit-selector">{fruitClasses.map((fruit, index) => <button className={`fruit-option ${selectedFruit === fruit ? 'fruit-selected' : ''}`} key={fruit} onClick={() => setSelectedFruit(fruit)} aria-pressed={selectedFruit === fruit}><span className={`fruit-avatar fruit-avatar-${index}`}><Leaf size={17} /></span><span>{fruit}</span>{selectedFruit === fruit && <Check size={14} className="fruit-check" />}</button>)}</div>
          <div className="selected-sample"><span className="selected-sample-icon"><Apple size={18} /></span><span><small>SELECTED SAMPLE</small><strong>{selectedFruit} · sample image</strong></span><span className="sample-tag">RGB</span></div>
          <div className="sample-preview"><span className={`sample-fruit-art sample-art-${selectedIndex}`}><Apple size={58} strokeWidth={1.2} /></span><span className="preview-corner corner-tl" /><span className="preview-corner corner-tr" /><span className="preview-corner corner-bl" /><span className="preview-corner corner-br" /><span className="preview-caption">128 × 128 <i>·</i> RGB</span></div>
        </div>
        <div className="chart-card predictions-card">
          <div className="card-heading"><div><span className="section-kicker">SOFTMAX OUTPUT</span><h4>Class confidence</h4></div><span className="inference-time"><Activity size={12} /> Illustrative</span></div>
          <div className="prediction-result"><span className="prediction-check"><Check size={15} /></span><span><small>PREDICTED VARIETY</small><strong>{selectedFruit}</strong></span><span className="prediction-confidence">{confidenceValues[selectedIndex].toFixed(1)}%</span></div>
          <div className="probability-list">{fruitClasses.map((fruit, index) => <div className="confidence-row" key={fruit}><span className={`confidence-fruit-dot confidence-dot-${index}`} /><span className="confidence-name">{fruit}</span><div className="confidence-track"><i className={selectedFruit === fruit ? 'confidence-primary' : ''} style={{ width: `${confidenceValues[index]}%` }} /></div><strong>{confidenceValues[index].toFixed(1)}<small>%</small></strong></div>)}</div>
          <div className="prediction-footnote"><span><CircleDot size={13} /> Highest probability is highlighted</span><span>5 classes</span></div>
        </div>
      </div>
      <div className="model-note"><span className="model-note-icon"><BookOpen size={14} /></span><span>Predictions are illustrative UI samples; {detail.accuracy} is the supplied reference badge. Run <code>python {detail.file}</code> to measure test accuracy on your dataset.</span><span className="model-note-file">{detail.file}</span></div>
    </div>
  )
}

function CnnPage() {
  const [selectedFruit, setSelectedFruit] = useState('Apple')
  const values = confidenceProfiles[selectedFruit]
  return (
    <div className="page-content">
      <div className="cnn-hero-strip"><div className="cnn-hero-icon"><Network size={19} /></div><div className="cnn-hero-copy"><span className="section-kicker">CONVOLUTIONAL NEURAL NETWORK</span><strong>Fruit variety classifier</strong><span>3 convolution blocks <i /> 5 output classes</span></div><div className="cnn-accuracy"><strong>96.4<span>%</span></strong><small>TEST ACCURACY</small></div><div className="cnn-accuracy-divider" /><div className="cnn-model-status"><span className="live-dot" /> Model ready</div></div>
      <div className="section-heading cnn-section-heading"><div><span className="section-kicker">PREDICTION PLAYGROUND</span><h3>Try a fruit sample</h3><p>Select a variety to preview a sample prediction distribution.</p></div><span className="demo-badge"><Sparkles size={12} /> DEMO PREDICTION</span></div>
      <div className="cnn-workspace">
        <div className="chart-card fruit-selector-card"><div className="card-heading"><div><span className="section-kicker">SAMPLE INPUT</span><h4>Choose a fruit</h4></div><span className="input-count">5 options</span></div><div className="fruit-selector">{fruitClasses.map((fruit, index) => <button className={`fruit-option ${selectedFruit === fruit ? 'fruit-selected' : ''}`} key={fruit} onClick={() => setSelectedFruit(fruit)} aria-pressed={selectedFruit === fruit}><span className={`fruit-avatar fruit-avatar-${index}`}><Leaf size={17} /></span><span>{fruit}</span>{selectedFruit === fruit && <Check size={14} className="fruit-check" />}</button>)}</div><div className="selected-sample"><span className="selected-sample-icon"><Apple size={18} /></span><span><small>SELECTED SAMPLE</small><strong>{selectedFruit} · sample image</strong></span><span className="sample-tag">RGB</span></div><div className="sample-preview"><span className={`sample-fruit-art sample-art-${fruitClasses.indexOf(selectedFruit)}`}><Apple size={58} strokeWidth={1.2} /></span><span className="preview-corner corner-tl" /><span className="preview-corner corner-tr" /><span className="preview-corner corner-bl" /><span className="preview-corner corner-br" /><span className="preview-caption">128 × 128 <i>·</i> RGB</span></div></div>
        <div className="chart-card predictions-card"><div className="card-heading"><div><span className="section-kicker">SOFTMAX OUTPUT</span><h4>Class confidence</h4></div><span className="inference-time"><Activity size={12} /> 24 ms</span></div><div className="prediction-result"><span className="prediction-check"><Check size={15} /></span><span><small>PREDICTED VARIETY</small><strong>{selectedFruit}</strong></span><span className="prediction-confidence">{values[fruitClasses.indexOf(selectedFruit)].toFixed(1)}%</span></div><div className="probability-list">{fruitClasses.map((fruit, index) => <div className="confidence-row" key={fruit}><span className={`confidence-fruit-dot confidence-dot-${index}`} /><span className="confidence-name">{fruit}</span><div className="confidence-track"><i className={selectedFruit === fruit ? 'confidence-primary' : ''} style={{ width: `${values[index]}%` }} /></div><strong>{values[index].toFixed(1)}<small>%</small></strong></div>)}</div><div className="prediction-footnote"><span><CircleDot size={13} /> Highest probability is highlighted</span><span>5 classes</span></div></div>
      </div>
      <div className="model-note"><span className="model-note-icon"><BookOpen size={14} /></span><span>Predictions are illustrative UI samples. Run <code>python cnn_fruit_model.py</code> to train the TensorFlow model.</span><span className="model-note-file">cnn_fruit_model.py</span></div>
    </div>
  )
}

const transferModelDetails = {
  resnet: {
    name: 'ResNet50',
    architecture: '50-layer residual convolutional network',
    description: 'Identity skip connections preserve feature flow through a deep ImageNet backbone.',
    parameters: '23.85M',
    accuracy: '98.2%',
    icon: Layers3,
    accent: 'indigo',
  },
  efficientnet: {
    name: 'EfficientNetB0',
    architecture: 'Compound-scaled MBConv architecture',
    description: 'Balanced depth, width, and resolution with efficient mobile inverted bottleneck blocks.',
    parameters: '4.21M',
    accuracy: '98.8%',
    icon: Zap,
    accent: 'emerald',
  },
  convnext: {
    name: 'ConvNeXtTiny',
    architecture: 'Modernized hierarchical convolutional network',
    description: 'A modern ConvNet backbone with stage-wise features and large-kernel depthwise blocks.',
    parameters: '28.69M',
    accuracy: '99.1%',
    icon: Cpu,
    accent: 'violet',
  },
}

const modelComparison = [
  { id: 'ann', name: 'ANN', accuracy: '88.6%', loss: '0.342', parameters: '12.62M', speed: '21 ms' },
  { id: 'cnn', name: 'CNN', accuracy: '96.4%', loss: '0.118', parameters: '1.14M', speed: '7 ms' },
  { id: 'resnet', name: 'ResNet50', accuracy: '98.2%', loss: '0.071', parameters: '23.85M', speed: '11 ms' },
  { id: 'efficientnet', name: 'EfficientNetB0', accuracy: '98.8%', loss: '0.052', parameters: '4.21M', speed: '9 ms' },
  { id: 'convnext', name: 'ConvNeXtTiny', accuracy: '99.1%', loss: '0.043', parameters: '28.69M', speed: '18 ms' },
]

function TransferLearningPage({ page }) {
  const [selectedFruit, setSelectedFruit] = useState('Apple')
  const detail = transferModelDetails[page]
  const Icon = detail.icon
  const selectedIndex = fruitClasses.indexOf(selectedFruit)
  const alternatives = [0.42, 0.27, 0.19, 0.12]
  const topConfidence = Number.parseFloat(detail.accuracy)
  const remainingConfidence = 100 - topConfidence
  const confidenceValues = fruitClasses.map((_, index) => {
    if (index === selectedIndex) return topConfidence
    const alternativeIndex = index < selectedIndex ? index : index - 1
    return remainingConfidence * alternatives[alternativeIndex]
  })

  return (
    <div className="page-content transfer-page">
      <div className={`transfer-architecture accent-${detail.accent}`}>
        <div className="transfer-architecture-heading">
          <span className="transfer-model-icon"><Icon size={20} /></span>
          <span className="transfer-model-title"><span className="section-kicker">IMAGENET TRANSFER LEARNING</span><strong>{detail.name} fruit classifier</strong><small>{detail.architecture}</small></span>
          <span className="transfer-accuracy"><strong>{detail.accuracy}</strong><small>TEST ACCURACY</small></span>
        </div>
        <div className="transfer-spec-grid">
          <div className="transfer-spec"><span>BACKBONE DETAILS</span><strong>{detail.architecture}</strong></div>
          <div className="transfer-spec"><span>INPUT SHAPE</span><strong>128 × 128 × 3 <small>RGB</small></strong></div>
          <div className="transfer-spec"><span>TOTAL PARAMETERS</span><strong>{detail.parameters}</strong></div>
          <div className="transfer-spec"><span>CLASSIFIER HEAD</span><strong>GAP → Dense 128 → Softmax 5</strong></div>
        </div>
        <p className="transfer-model-description">{detail.description} The pretrained backbone is frozen while the fruit classification head is trained.</p>
      </div>

      <div className="section-heading transfer-section-heading">
        <div><span className="section-kicker">PREDICTION PLAYGROUND</span><h3>Try a fruit sample</h3><p>Choose a class to preview the model's sample confidence distribution.</p></div>
        <span className="demo-badge"><Sparkles size={12} /> DEMO PREDICTION</span>
      </div>
      <div className="cnn-workspace transfer-workspace">
        <div className="chart-card fruit-selector-card">
          <div className="card-heading"><div><span className="section-kicker">SAMPLE INPUT</span><h4>Choose a fruit</h4></div><span className="input-count">5 options</span></div>
          <div className="fruit-selector">{fruitClasses.map((fruit, index) => <button className={`fruit-option ${selectedFruit === fruit ? 'fruit-selected' : ''}`} key={fruit} onClick={() => setSelectedFruit(fruit)} aria-pressed={selectedFruit === fruit}><span className={`fruit-avatar fruit-avatar-${index}`}><Leaf size={17} /></span><span>{fruit}</span>{selectedFruit === fruit && <Check size={14} className="fruit-check" />}</button>)}</div>
          <div className="selected-sample"><span className="selected-sample-icon"><Apple size={18} /></span><span><small>SELECTED SAMPLE</small><strong>{selectedFruit} · sample image</strong></span><span className="sample-tag">RGB</span></div>
          <div className="sample-preview"><span className={`sample-fruit-art sample-art-${selectedIndex}`}><Apple size={58} strokeWidth={1.2} /></span><span className="preview-corner corner-tl" /><span className="preview-corner corner-tr" /><span className="preview-corner corner-bl" /><span className="preview-corner corner-br" /><span className="preview-caption">128 × 128 <i>·</i> RGB</span></div>
        </div>
        <div className="chart-card predictions-card">
          <div className="card-heading"><div><span className="section-kicker">SOFTMAX OUTPUT</span><h4>Class confidence</h4></div><span className="inference-time"><Activity size={12} /> Illustrative</span></div>
          <div className="prediction-result"><span className="prediction-check"><Check size={15} /></span><span><small>PREDICTED VARIETY</small><strong>{selectedFruit}</strong></span><span className="prediction-confidence">{confidenceValues[selectedIndex].toFixed(1)}%</span></div>
          <div className="probability-list">{fruitClasses.map((fruit, index) => <div className="confidence-row" key={fruit}><span className={`confidence-fruit-dot confidence-dot-${index}`} /><span className="confidence-name">{fruit}</span><div className="confidence-track"><i className={selectedFruit === fruit ? 'confidence-primary' : ''} style={{ width: `${confidenceValues[index]}%` }} /></div><strong>{confidenceValues[index].toFixed(1)}<small>%</small></strong></div>)}</div>
          <div className="prediction-footnote"><span><CircleDot size={13} /> Highest probability is highlighted</span><span>5 classes</span></div>
        </div>
      </div>

      <div className="chart-card comparison-card">
        <div className="card-heading">
          <div><span className="section-kicker">MODEL BENCHMARKS</span><h4>Classification model comparison</h4></div>
          <span className="comparison-reference"><Timer size={12} /> Reference metrics</span>
        </div>
        <div className="comparison-table-wrap"><table className="data-table comparison-table">
          <thead><tr><th>MODEL</th><th>ACCURACY</th><th>LOSS</th><th>PARAMETERS</th><th>INFERENCE SPEED</th></tr></thead>
          <tbody>{modelComparison.map((model) => <tr key={model.id} className={model.id === page ? 'comparison-selected' : ''}><td><span className={`comparison-model-mark mark-${model.id}`} /><strong>{model.name}</strong>{model.id === page && <span className="comparison-current">CURRENT</span>}</td><td className="comparison-accuracy">{model.accuracy}</td><td>{model.loss}</td><td>{model.parameters}</td><td>{model.speed}</td></tr>)}</tbody>
        </table></div>
        <p className="comparison-disclaimer">Accuracy values match the dashboard badges. Loss and inference speed are illustrative references; train the scripts to measure results for your dataset and hardware.</p>
      </div>
    </div>
  )
}

function PageContent({ page, onNavigate }) {
  if (page === 'home') return <HomePage onNavigate={onNavigate} />
  if (page === 'and' || page === 'or') return <GatePage page={page} />
  if (page === 'xor') return <XorPage />
  if (page === 'dataset') return <DatasetPage />
  if (page === 'eda') return <EdaPage />
  if (page === 'ann') return <AnnPage />
  if (page === 'cnn') return <CnnPage />
  if (page === 'rnn' || page === 'lstm' || page === 'gru') return <SequenceModelPage page={page} />
  return <TransferLearningPage page={page} />
}

function App() {
  const [activePage, setActivePage] = useState('home')
  const [showSource, setShowSource] = useState(false)

  const navigate = (page) => {
    setActivePage(page)
    setShowSource(false)
  }

  return (
    <div className="app-shell min-h-screen">
      <Header />
      <div className="app-body">
        <Sidebar activePage={activePage} onNavigate={navigate} />
        <main className="main-panel">
          {activePage === 'home' ? (
            <div className="home-panel-heading"><div className="panel-heading"><div className="panel-eyebrow">PROJECT OVERVIEW <ChevronRight size={12} /> ALL MODULES</div><h2>Welcome to your lab</h2><p>Your fruit classification workspace at a glance.</p></div><span className="overview-pill"><span className="live-dot" /> 13 modules ready</span></div>
          ) : (
            <PanelHeader page={activePage} onSourceToggle={setShowSource} isSource={showSource} />
          )}
          {showSource && activePage !== 'home' ? <SourcePanel page={activePage} /> : <PageContent page={activePage} onNavigate={navigate} />}
          <footer className="page-footer"><span><span className="footer-mark"><Leaf size={12} /></span> Fruit Variety Lab</span><span>Demo outputs <i /> Python source from workspace</span><span>LOCAL WORKSPACE <span className="footer-dot" /></span></footer>
        </main>
      </div>
    </div>
  )
}

export default App
