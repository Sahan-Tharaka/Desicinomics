// Pricing, Testimonials, FAQ, CTA, Footer
function Pricing() {
  const [yearly, setYearly] = React.useState(true);
  const plans = [
    {
      name: 'Starter', desc: 'For single-brand teams getting measurement right.',
      monthly: 79, yearly: 63,
      features: ['Up to 3 brands', '10 connected channels', 'Core dashboards', 'Weekly anomaly reports', 'Email support'],
    },
    {
      name: 'Growth', desc: 'Multi-brand orgs running always-on social.', featured: true,
      monthly: 249, yearly: 199,
      features: ['Up to 15 brands', 'Unlimited channels', 'Attribution v3 + custom models', 'Real-time signal alerts', 'Slack & webhook integrations', 'Priority support'],
    },
    {
      name: 'Enterprise', desc: 'Fortune 500 marketing ops with governance needs.',
      monthly: null, yearly: null,
      features: ['Unlimited brands', 'SSO, SCIM, audit logs', 'Dedicated data residency', 'Solution architect', 'Custom SLA', 'SOC 2 + HIPAA'],
    },
  ];
  return (
    <section id="pricing" className="section-pad">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Pricing</span>
          <h2 className="h2" style={{marginTop: 16}}>Priced on the clarity<br/>it unlocks — not the seats.</h2>
          <div style={{display: 'flex', justifyContent: 'center', marginTop: 32}}>
            <div className="pricing-toggle">
              <button className={!yearly ? 'active' : ''} onClick={() => setYearly(false)}>Monthly</button>
              <button className={yearly ? 'active' : ''} onClick={() => setYearly(true)}>Yearly <span className="save">-20%</span></button>
            </div>
          </div>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div key={i} className={`plan reveal ${p.featured ? 'featured' : ''}`}>
              {p.featured && <div className="plan-badge">Most popular</div>}
              <div className="plan-name">{p.name}</div>
              <div className="plan-desc">{p.desc}</div>
              <div className="plan-price-row">
                {p.monthly === null ? (
                  <span className="plan-price">Custom</span>
                ) : (
                  <>
                    <span className="plan-price">${yearly ? p.yearly : p.monthly}</span>
                    <span className="plan-period">/ user / mo</span>
                  </>
                )}
              </div>
              <hr/>
              <ul className="plan-features">
                {p.features.map((f, j) => (
                  <li key={j} className="plan-feat"><Icon.Check size={16}/>{f}</li>
                ))}
              </ul>
              <button className={`plan-cta ${!p.featured ? 'ghost' : ''}`}>
                {p.monthly === null ? 'Talk to sales' : 'Start trial'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials carousel
function Testimonials() {
  const ref = React.useRef();
  const [active, setActive] = React.useState(0);
  const items = [
    { quote: "Desicinomics is the first tool my CFO and CMO both open. We stopped debating which dashboard was right and started acting on the one that was.", name: 'Amara Okafor', role: 'VP Marketing Ops, Paralax', init: 'AO' },
    { quote: "The signal detection replaced four analysts worth of pattern spotting. My team now ships experiments instead of formatting slides.", name: 'Jonas Weber', role: 'Head of Growth Analytics, Nimbus', init: 'JW' },
    { quote: "Enterprise-grade without the enterprise-grade pain. Governance people love the audit trail; marketers love that it isn't Looker.", name: 'Priya Natarajan', role: 'Director of Marketing Tech, Helix', init: 'PN' },
    { quote: "We cut our creative approval cycle in half because everyone finally sees the same performance numbers — same definitions, same window.", name: 'Miles Donovan', role: 'Global Social Lead, Cohere Labs', init: 'MD' },
  ];
  const scroll = (dir) => {
    if (!ref.current) return;
    const w = ref.current.clientWidth;
    ref.current.scrollBy({ left: dir * (w / 2 + 16), behavior: 'smooth' });
  };
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth / 2 + 16;
      setActive(Math.round(el.scrollLeft / w));
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section className="section-pad" style={{background: 'var(--surface-2)'}}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Testimonials</span>
          <h2 className="h2" style={{marginTop: 16}}>The people we measure for<br/>say it better than we could.</h2>
        </div>
        <div className="testi-wrap">
          <div className="testi-track" ref={ref}>
            {items.map((t, i) => (
              <div key={i} className="testi">
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.init}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testi-nav">
            <div className="testi-dots">
              {items.slice(0, -1).map((_, i) => (
                <span key={i} className={`testi-dot ${active === i ? 'active' : ''}`} onClick={() => {
                  const el = ref.current; if (!el) return;
                  el.scrollTo({ left: i * (el.clientWidth / 2 + 16), behavior: 'smooth' });
                }}/>
              ))}
            </div>
            <div className="testi-arrows">
              <button className="testi-arrow" onClick={() => scroll(-1)}><Icon.Left/></button>
              <button className="testi-arrow" onClick={() => scroll(1)}><Icon.Right/></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ
function FAQ() {
  const [open, setOpen] = React.useState(0);
  const items = [
    { q: 'How long does implementation take?', a: 'Most teams are live on the first 5–8 channels within 2 weeks. Our solution architects handle ingestion and model setup, and we\'ll usually have your first defensible attribution report within the first month.' },
    { q: 'Which channels and tools do you connect to?', a: 'LinkedIn, X, Meta, TikTok, YouTube, Reddit, Pinterest, Snap, plus CRM, ad platforms, analytics tools, and warehouses via native connectors. Anything else — we support reverse-ETL from Snowflake, BigQuery, Redshift, and Databricks.' },
    { q: 'How does Desicinomics compare to our existing BI stack?', a: 'We complement it. Your BI tool does exploration; we do measurement. Most of our customers keep Looker/Tableau for ad-hoc and use Desicinomics as the system of record for marketing performance and attribution.' },
    { q: 'Is our data isolated?', a: 'Yes. Every workspace runs in a dedicated tenant. Enterprise plans can opt into single-tenant VPC deployment and a choice of data residency regions (US, EU, APAC).' },
    { q: 'What certifications do you carry?', a: 'SOC 2 Type II, ISO 27001, and HIPAA. GDPR and CCPA compliant. Our full trust center is available on request under NDA.' },
    { q: 'Can we export our data?', a: 'Always. Your normalized event stream is available over SQL, a streaming API, and as scheduled warehouse loads. No vendor lock-in.' },
  ];
  return (
    <section id="faq" className="section-pad">
      <div className="container">
        <div className="faq-grid">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="h2" style={{marginTop: 16, marginBottom: 20}}>Questions we get<br/>from serious buyers.</h2>
            <p className="lede">Didn't answer what you were wondering? Our sales engineers respond within one business day.</p>
            <a href="#" className="btn btn-ghost" style={{marginTop: 20}}>Contact sales <Icon.Arrow size={14}/></a>
          </div>
          <div className="faq-list">
            {items.map((item, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{item.q}</span>
                  <span className="faq-q-icon"><Icon.Plus size={14}/></span>
                </button>
                <div className="faq-a"><div className="faq-a-inner">{item.a}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA
function CTA() {
  return (
    <section id="cta" className="section-pad" style={{paddingTop: 40}}>
      <div className="container">
        <div className="cta-block">
          <div className="cta-inner">
            <span className="eyebrow">Get started</span>
            <h2>Stop reporting on the past.<br/>Start steering the present.</h2>
            <p className="lede" style={{color: 'rgb(5, 8, 15)'}}>Spin up a workspace, connect your first channel, and see your first cross-platform engagement model in under an hour.</p>
            <form className="cta-form" onSubmit={e => e.preventDefault()} style={{backgroundColor: 'rgb(213, 231, 246)', borderColor: 'rgb(122, 135, 153)'}}>
              <input type="email" placeholder="name@company.com"/>
              <button>Start free trial</button>
            </form>
            <div className="cta-footer">14-day trial · no credit card · cancel anytime</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  const cols = [
    { title: 'Product', items: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Roadmap'] },
    { title: 'Company', items: ['About', 'Customers', 'Careers', 'Press', 'Contact'] },
    { title: 'Resources', items: ['Docs', 'Guides', 'Benchmarks', 'Help center', 'Status'] },
    { title: 'Legal', items: ['Privacy', 'Terms', 'Security', 'DPA', 'Cookies'] },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand" style={{marginBottom: 0}}>
              <div className="brand-mark"><span>D</span></div>
              Desicinomics
            </div>
            <p>The measurement layer for enterprise marketing ops. Built in public, priced on the clarity it unlocks.</p>
            <div className="footer-social">
              <a href="#"><Icon.Twitter/></a>
              <a href="#"><Icon.Linkedin/></a>
              <a href="#"><Icon.Github/></a>
            </div>
          </div>
          {cols.map(col => (
            <div key={col.title} className="footer-col">
              <h5>{col.title}</h5>
              <ul>{col.items.map(i => <li key={i} style={{color: 'rgb(5, 8, 15)'}}><a href="#">{i}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div style={{color: 'rgb(11, 18, 32)'}}>© 2026 Desicinomics, Inc. All rights reserved.</div>
          <div style={{display: 'flex', gap: 16}}>
            <span style={{color: 'rgb(11, 18, 32)'}}>SOC 2 Type II</span>
            <span>ISO 27001</span>
            <span>GDPR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Pricing, Testimonials, FAQ, CTA, Footer });
