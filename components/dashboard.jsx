// Hero dashboard visualization — realistic charts, KPIs, table
function DashboardMockup() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(id);
  }, []);

  // Live-updating line chart data
  const lineData = React.useMemo(() => {
    const base = [42, 48, 55, 62, 58, 71, 79, 74, 88, 94, 102, 118];
    const base2 = [28, 32, 38, 42, 48, 52, 58, 65, 68, 74, 79, 86];
    const jitter = (arr, seed) => arr.map((v, i) => v + Math.sin((tick + i + seed) * 0.6) * 3);
    return { a: jitter(base, 0), b: jitter(base2, 2) };
  }, [tick]);

  const linePath = (data, max, w, h) => {
    const step = w / (data.length - 1);
    return data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - (v / max) * h}`).join(' ');
  };
  const areaPath = (data, max, w, h) => `${linePath(data, max, w, h)} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div className="browser">
      <div className="browser-bar">
        <div className="browser-dots"><span/><span/><span/></div>
        <div className="browser-url">app.desicinomics.com / analytics / campaigns</div>
        <div style={{width: 50}}/>
      </div>
      <div className="dash">
        <aside className="dash-side">
          <div className="dash-side-brand">
            <div className="brand-mark"><span>D</span></div>
            Desicinomics
          </div>
          <div className="dash-nav-group">
            <div className="dash-nav-label">Workspace</div>
            <div className="dash-nav-item"><Icon.Home size={14}/> Overview</div>
            <div className="dash-nav-item active"><Icon.Chart size={14}/> Campaigns</div>
            <div className="dash-nav-item"><Icon.Users size={14}/> Audiences</div>
            <div className="dash-nav-item"><Icon.Target size={14}/> Attribution</div>
            <div className="dash-nav-item"><Icon.Inbox size={14}/> Inbox</div>
          </div>
          <div className="dash-nav-group">
            <div className="dash-nav-label">Insights</div>
            <div className="dash-nav-item"><Icon.Zap size={14}/> Signals</div>
            <div className="dash-nav-item"><Icon.Layers size={14}/> Cohorts</div>
            <div className="dash-nav-item"><Icon.Box size={14}/> Reports</div>
          </div>
        </aside>
        <div className="dash-main">
          <div className="dash-head">
            <div>
              <h4>Q2 Performance</h4>
              <div className="sub">Apr 1 – Apr 18, 2026 · 6 active campaigns</div>
            </div>
            <div className="dash-pills">
              <div className="dash-pill">7d</div>
              <div className="dash-pill active">30d</div>
              <div className="dash-pill">90d</div>
              <div className="dash-pill">All</div>
            </div>
          </div>

          <div className="kpi-row">
            <Kpi label="Engagement" value={lineData.a[11] * 1000 + 2840} fmt="int" delta="+18.2%" />
            <Kpi label="Impressions" value={lineData.a[11] * 34000 + 120000} fmt="short" delta="+12.4%" />
            <Kpi label="CTR" value={(lineData.b[11] / 100 * 4.2).toFixed(2)} fmt="pct" delta="+0.31pp" />
            <Kpi label="CPA" value={28.40 - lineData.b[11] * 0.02} fmt="dollar" delta="-8.1%" down />
          </div>

          <div className="dash-chart">
            <div className="dash-chart-head">
              <div>
                <div className="dash-chart-title">Engagement by platform</div>
              </div>
              <div className="dash-chart-legend">
                <span className="legend-dot"><span style={{background: 'var(--accent)'}}/>Paid social</span>
                <span className="legend-dot"><span style={{background: 'color-mix(in oklch, var(--accent) 40%, transparent)'}}/>Organic</span>
              </div>
            </div>
            <svg viewBox="0 0 600 160" style={{width: '100%', height: 160}} preserveAspectRatio="none">
              <defs>
                <linearGradient id="grad-a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28"/>
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="grad-b" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.12"/>
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {[0, 1, 2, 3].map(i => (
                <line key={i} x1="0" x2="600" y1={40 * i + 20} y2={40 * i + 20} stroke="var(--line)" strokeDasharray="2 4"/>
              ))}
              <path d={areaPath(lineData.a, 130, 600, 160)} fill="url(#grad-a)"/>
              <path d={linePath(lineData.a, 130, 600, 160)} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d={areaPath(lineData.b, 130, 600, 160)} fill="url(#grad-b)"/>
              <path d={linePath(lineData.b, 130, 600, 160)} fill="none" stroke="color-mix(in oklch, var(--accent) 50%, var(--ink-3))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0"/>
              {/* Last point marker */}
              {(() => {
                const v = lineData.a[11]; const x = 600; const y = 160 - (v / 130) * 160;
                return <g><circle cx={x - 2} cy={y} r="5" fill="var(--accent)" opacity="0.2"/><circle cx={x - 2} cy={y} r="3" fill="var(--accent)"/></g>;
              })()}
            </svg>
          </div>

          <div className="dash-two">
            <div className="dash-table">
              <h5>Top campaigns</h5>
              <table>
                <thead><tr><th>Campaign</th><th>Platform</th><th>Reach</th><th>Eng. rate</th></tr></thead>
                <tbody>
                  <tr><td>Spring Launch — V2</td><td><Chip color="#0ea5e9" label="LinkedIn"/></td><td>1.24M</td><td>8.4%</td></tr>
                  <tr><td>Dev Tools AMA</td><td><Chip color="#22c55e" label="X"/></td><td>842K</td><td>6.9%</td></tr>
                  <tr><td>Case Study Series</td><td><Chip color="#a855f7" label="Reddit"/></td><td>412K</td><td>11.2%</td></tr>
                  <tr><td>Webinar: RevOps</td><td><Chip color="#0ea5e9" label="LinkedIn"/></td><td>298K</td><td>5.7%</td></tr>
                </tbody>
              </table>
            </div>
            <div className="dash-donut">
              <h5>Channel split</h5>
              <div className="donut-inner">
                <Donut segments={[
                  { v: 42, c: 'var(--accent)' },
                  { v: 28, c: 'color-mix(in oklch, var(--accent) 55%, var(--ink-3))' },
                  { v: 18, c: 'color-mix(in oklch, var(--accent) 25%, var(--ink-3))' },
                  { v: 12, c: 'var(--line-2)' },
                ]}/>
                <div className="donut-legend">
                  <DonutRow c="var(--accent)" l="LinkedIn" v="42%"/>
                  <DonutRow c="color-mix(in oklch, var(--accent) 55%, var(--ink-3))" l="X / Twitter" v="28%"/>
                  <DonutRow c="color-mix(in oklch, var(--accent) 25%, var(--ink-3))" l="Reddit" v="18%"/>
                  <DonutRow c="var(--line-2)" l="Other" v="12%"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpi({ label, value, fmt, delta, down }) {
  const fmtVal = (v) => {
    if (fmt === 'int') return Math.round(v).toLocaleString();
    if (fmt === 'short') return v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : (v / 1e3).toFixed(0) + 'K';
    if (fmt === 'pct') return v + '%';
    if (fmt === 'dollar') return '$' + (+v).toFixed(2);
    return v;
  };
  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{fmtVal(value)}</div>
      <span className={`kpi-delta ${down ? 'up' : 'up'}`}>{delta}</span>
    </div>
  );
}

function Chip({ color, label }) {
  return <span className="platform-chip"><span className="dot" style={{background: color}}/>{label}</span>;
}

function DonutRow({ c, l, v }) {
  return (
    <div className="donut-legend-row">
      <span className="left"><span style={{background: c}}/>{l}</span>
      <span className="val">{v}</span>
    </div>
  );
}

function Donut({ segments }) {
  const total = segments.reduce((a, b) => a + b.v, 0);
  const R = 42, C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <svg width="110" height="110" viewBox="0 0 110 110">
      <circle cx="55" cy="55" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="14"/>
      {segments.map((s, i) => {
        const frac = s.v / total;
        const dash = frac * C;
        const el = (
          <circle key={i} cx="55" cy="55" r={R} fill="none" stroke={s.c} strokeWidth="14"
            strokeDasharray={`${dash} ${C - dash}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 55 55)"
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
    </svg>
  );
}

Object.assign(window, { DashboardMockup });
