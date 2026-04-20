// Partners + cases
function Partners() {
  const logos = ['Nimbus', 'Paralax', 'Vortex', 'Cohere Labs', 'Helix', 'Outpost', 'Atlas Ops', 'Meridian', 'Quanta', 'Brightline'];
  return (
    <section id="partners" className="partners">
      <div className="container">
        <div className="partners-label">Trusted by 400+ marketing ops teams worldwide</div>
        <div className="marquee">
          <div className="marquee-track">
            {[...logos, ...logos].map((l, i) => (
              <div key={i} className="logo">
                <span style={{width: 20, height: 20, borderRadius: 5, background: 'currentColor', opacity: 0.5}}/>
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  const cases = [
    { logo: 'Nimbus', quote: "We consolidated 7 dashboards into one. Our weekly reporting went from 6 hours to 20 minutes.", num: '18x', lbl: 'faster reporting' },
    { logo: 'Paralax', quote: "Attribution finally feels honest. We killed 3 underperforming channels in the first month.", num: '$2.4M', lbl: 'saved in Q1' },
    { logo: 'Cohere Labs', quote: "The signal detection alone pays for itself. It surfaces what I'd have missed for weeks.", num: '+312%', lbl: 'engagement lift' },
  ];
  return (
    <section className="section-pad" style={{paddingTop: 96}}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Case studies</span>
          <h2 className="h2" style={{marginTop: 16}}>Results our partners<br/>publish themselves.</h2>
        </div>
        <div className="case-grid">
          {cases.map((c, i) => (
            <div key={i} className="case reveal">
              <div className="case-logo">
                <span style={{width: 24, height: 24, borderRadius: 6, background: 'var(--accent)', opacity: 0.9}}/>
                {c.logo}
              </div>
              <p className="case-quote">“{c.quote}”</p>
              <div className="case-metric">
                <span className="num">{c.num}</span>
                <span className="lbl">{c.lbl}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Features — 4 big cards with different visuals
function Features() {
  return (
    <section id="features" className="section-pad" style={{paddingTop: 40}}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our best features</span>
          <h2 className="h2" style={{marginTop: 16}}>Built for teams that move<br/>on the data, not around it.</h2>
          <p className="lede">Four capabilities that replace a stack of dashboards, spreadsheets, and late-night reporting calls.</p>
        </div>
        <div className="features-grid">
          <Feature
            tag="Unified analytics"
            title="One schema across every channel"
            desc="We normalize engagement, reach, and conversion events from 30+ sources into a single query-able model. No more reconciling platform exports."
            visual={<FeatVisualUnified/>}
          />
          <Feature
            tag="Real-time signals"
            title="Anomaly detection that actually triggers"
            desc="Our models learn your baseline per-campaign, per-channel — so a 40% engagement spike on an AMA pings your team the same minute."
            visual={<FeatVisualSignals/>}
          />
          <Feature
            tag="Attribution v3"
            title="Multi-touch that enterprise ops can defend"
            desc="Markov + data-driven models with full audit trails. Share a report and the finance team can trace every dollar of credit."
            visual={<FeatVisualAttribution/>}
          />
          <Feature
            tag="Cohort intelligence"
            title="See who engaged, then who converted"
            desc="Follow audiences from first impression through to revenue. Cohort-level retention, LTV, and creative performance built in."
            visual={<FeatVisualCohorts/>}
          />
        </div>
      </div>
    </section>
  );
}

function Feature({ tag, title, desc, visual }) {
  return (
    <div className="feat reveal">
      <div className="feat-visual">{visual}</div>
      <div className="feat-body">
        <div className="feat-tag">{tag}</div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function FeatVisualUnified() {
  const sources = ['LinkedIn', 'X', 'Reddit', 'TikTok', 'YouTube', 'Meta'];
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%'}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
        {sources.map((s, i) => (
          <div key={s} style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--ink-2)', padding: '5px 9px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 6}}>
            <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', opacity: 1 - i * 0.12}}/>
            {s}
          </div>
        ))}
      </div>
      <svg width="80" height="140" viewBox="0 0 80 140" fill="none">
        {[0,1,2,3,4,5].map(i => (
          <path key={i} d={`M 0 ${12 + i * 22} Q 40 ${12 + i * 22} 80 70`} stroke="var(--accent)" strokeWidth="1.2" opacity={0.3 + i * 0.1} fill="none"/>
        ))}
        <circle cx="80" cy="70" r="6" fill="var(--accent)"/>
      </svg>
      <div style={{padding: '10px 12px', background: 'var(--ink)', color: 'var(--bg)', borderRadius: 6, fontSize: 11, fontFamily: 'JetBrains Mono, monospace'}}>
        events.<br/>unified()
      </div>
    </div>
  );
}

function FeatVisualSignals() {
  const [pulse, setPulse] = React.useState(false);
  React.useEffect(() => {
    const id = setInterval(() => setPulse(p => !p), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10}}>
      <svg viewBox="0 0 280 80" style={{width: '100%'}}>
        <path d="M 0 50 L 40 48 L 80 52 L 120 45 L 160 50 L 180 20 L 200 48 L 240 46 L 280 44" stroke="var(--accent)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
        <circle cx="180" cy="20" r={pulse ? 7 : 4} fill="var(--accent)" opacity="0.25" style={{transition: 'all 0.4s'}}/>
        <circle cx="180" cy="20" r="3" fill="var(--accent)"/>
        <line x1="180" x2="180" y1="0" y2="80" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.5"/>
      </svg>
      <div style={{padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8, fontSize: 11, display: 'flex', alignItems: 'center', gap: 8}}>
        <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', boxShadow: pulse ? '0 0 0 4px color-mix(in oklch, var(--accent) 20%, transparent)' : 'none', transition: 'all 0.4s'}}/>
        <span style={{color: 'var(--ink)'}}>Anomaly · Spring Launch V2 · <b>+247% vs baseline</b></span>
      </div>
    </div>
  );
}

function FeatVisualAttribution() {
  return (
    <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10}}>
      <svg viewBox="0 0 280 140" style={{width: '100%', height: '100%'}}>
        {/* Flow diagram */}
        {['LinkedIn', 'X', 'Email'].map((s, i) => (
          <g key={s}>
            <rect x="10" y={20 + i * 38} width="70" height="24" rx="5" fill="var(--surface)" stroke="var(--line)"/>
            <text x="45" y={35 + i * 38} textAnchor="middle" fontSize="10" fill="var(--ink-2)" fontFamily="Space Grotesk">{s}</text>
            <path d={`M 80 ${32 + i * 38} C 130 ${32 + i * 38}, 140 70, 190 70`} stroke="var(--accent)" strokeWidth={1 + i * 0.4} fill="none" opacity={0.7 - i * 0.15}/>
          </g>
        ))}
        <rect x="190" y="54" width="80" height="32" rx="6" fill="var(--accent)" opacity="0.12" stroke="var(--accent)"/>
        <text x="230" y="70" textAnchor="middle" fontSize="11" fill="var(--accent-2)" fontFamily="Space Grotesk" fontWeight="600">Revenue</text>
        <text x="230" y="82" textAnchor="middle" fontSize="9" fill="var(--accent-2)" fontFamily="JetBrains Mono">$184,320</text>
      </svg>
    </div>
  );
}

function FeatVisualCohorts() {
  return (
    <div style={{height: '100%', padding: 8, display: 'flex', flexDirection: 'column', gap: 4}}>
      {[0.9, 0.76, 0.68, 0.58, 0.48].map((_, row) => (
        <div key={row} style={{display: 'flex', gap: 4, alignItems: 'center'}}>
          <span style={{fontSize: 9, color: 'var(--ink-3)', width: 32, fontFamily: 'JetBrains Mono'}}>W{row+1}</span>
          {[0,1,2,3,4,5,6,7].map(col => {
            const v = Math.max(0.1, 1 - (col * 0.09) - (row * 0.08) + Math.sin(col + row) * 0.05);
            return <div key={col} style={{flex: 1, height: 18, borderRadius: 3, background: `color-mix(in oklch, var(--accent) ${Math.round(v * 100)}%, var(--surface-3))`}}/>;
          })}
        </div>
      ))}
    </div>
  );
}

// Services — 4 cards
function Services() {
  const services = [
    { icon: <Icon.Chart size={22}/>, title: 'Campaign analytics', desc: 'Performance dashboards built per channel, per campaign, per creative — all linked.', },
    { icon: <Icon.Target size={22}/>, title: 'Attribution modeling', desc: 'Run Markov, last-click, and custom rules side-by-side. Pick the truth you trust.' },
    { icon: <Icon.Users size={22}/>, title: 'Audience insights', desc: 'Segment and follow cohorts from impression to conversion to retention.' },
    { icon: <Icon.Bell size={22}/>, title: 'Real-time alerts', desc: 'Slack, email, or webhook pings the minute a campaign swings out of baseline.' },
  ];
  return (
    <section id="services" className="section-pad" style={{paddingTop: 40, background: 'var(--surface-2)'}}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Services we provide</span>
          <h2 className="h2" style={{marginTop: 16}}>A platform for every layer<br/>of your marketing stack.</h2>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="service reveal">
              <div className="service-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <span className="service-link">Learn more <Icon.Arrow size={12}/></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About
function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="about-grid">
          <div>
            <span className="eyebrow">About Desicinomics</span>
            <h2 className="h2" style={{marginTop: 16, marginBottom: 24}}>We build the measurement<br/>layer modern marketing ops<br/>actually needs.</h2>
            <p className="lede">
              Founded in 2022 by a team from the analytics orgs of three Fortune 500 brands, Desicinomics exists because enterprise marketing ops got stuck between spreadsheet hell and black-box BI. We give engagement and valuable insight to the partners we register on our platform — and we instrument the work so every decision is defensible.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <div className="num"><Counter to={412} suffix="+"/></div>
                <div className="lbl">Enterprise customers</div>
              </div>
              <div className="about-stat">
                <div className="num"><Counter to={2.8} decimals={1} suffix="B"/></div>
                <div className="lbl">Events ingested / day</div>
              </div>
              <div className="about-stat">
                <div className="num"><Counter to={99.98} decimals={2} suffix="%"/></div>
                <div className="lbl">Uptime, rolling 12mo</div>
              </div>
              <div className="about-stat">
                <div className="num"><Counter to={18} suffix="x"/></div>
                <div className="lbl">Avg reporting speedup</div>
              </div>
            </div>
          </div>
          <AboutVisual/>
        </div>
      </div>
    </section>
  );
}

function AboutVisual() {
  return (
    <div className="about-visual">
      <div style={{position: 'absolute', inset: 32, display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{padding: '14px 16px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, boxShadow: 'var(--shadow-sm)'}}>
          <div style={{fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.06em'}}>Team</div>
          <div style={{fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 4}}>Built by measurement people.</div>
        </div>
        <div style={{flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10}}>
          {['SF', 'NYC', 'LDN', 'BER', 'TYO', 'SYD'].map((c, i) => (
            <div key={c} style={{background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, padding: '10px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 70}}>
              <div style={{fontSize: 10, color: 'var(--ink-3)', fontFamily: 'JetBrains Mono'}}>OFFICE·{i+1}</div>
              <div style={{fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em'}}>{c}</div>
            </div>
          ))}
        </div>
        <div style={{padding: '14px 16px', background: 'var(--ink)', color: 'var(--bg)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 13}}>Series B · Mar 2025</div>
          <div style={{fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em'}}>$48M</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Partners, CaseStudies, Features, Services, About });
