// Animated number counter
function Counter({ to, duration = 1500, suffix = '', prefix = '', decimals = 0 }) {
  const [val, setVal] = React.useState(0);
  const ref = React.useRef();
  const started = React.useRef(false);
  React.useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const animate = (t) => {
            const p = Math.min((t - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(to * eased);
            if (p < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      });
    }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);
  const display = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// Nav
function Nav({ theme, toggleTheme, toggleTweaks }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-row">
        <a href="#" className="brand">
          <div className="brand-mark"><span>D</span></div>
          Desicinomics
        </a>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#services">Platform</a>
          <a href="#partners">Customers</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-right">
          <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Icon.Sun/> : <Icon.Moon/>}
          </button>
          <a href="#" className="btn btn-ghost" style={{padding: '8px 14px', fontSize: 14}}>Sign in</a>
          <a href="#cta" className="btn btn-primary" style={{padding: '8px 14px', fontSize: 14}}>
            Book demo <Icon.Arrow size={14}/>
          </a>
        </div>
      </div>
    </header>
  );
}

// Hero
function Hero({ variant }) {
  const dashRef = React.useRef();
  React.useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('pinned'); });
    }, { threshold: 0.1 });
    if (dashRef.current) io.observe(dashRef.current);
    return () => io.disconnect();
  }, []);

  const title = variant === 'centered' ? (
    <h1 className="display hero-title">
      Every signal.<br/>One <span className="accent">source</span> of truth.
    </h1>
  ) : variant === 'split' ? (
    <h1 className="display hero-title" style={{textAlign: 'left', fontSize: 'clamp(44px, 6.5vw, 88px)'}}>
      The analytics layer for <span className="accent">social-first</span> marketing ops.
    </h1>
  ) : (
    <h1 className="display hero-title">
      Turn social noise<br/>into <span className="accent">revenue signal.</span>
    </h1>
  );

  return (
    <section className="hero">
      <div className="hero-grid"/>
      <div className="hero-glow"/>
      <div className="container hero-inner">
        <span className="eyebrow hero-tag">
          <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)'}}/>
          New · Cross-channel attribution v3
        </span>
        {title}
        <p className="lede hero-sub" style={{margin: '32px auto 40px'}}>
          Desicinomics unifies engagement data across every social channel your campaigns touch —
          then surfaces the insight your enterprise marketing ops team can actually act on.
        </p>
        <div className="hero-ctas">
          <a href="#cta" className="btn btn-accent">Start free trial <Icon.Arrow size={14}/></a>
          <a href="#features" className="btn btn-ghost">See the platform</a>
        </div>
        <div className="hero-meta">
          <span className="hero-meta-item"><span className="check"><Icon.Check size={8}/></span>14-day trial</span>
          <span className="hero-meta-item"><span className="check"><Icon.Check size={8}/></span>No credit card</span>
          <span className="hero-meta-item"><span className="check"><Icon.Check size={8}/></span>SOC 2 Type II</span>
        </div>
      </div>
      <div className="container">
        <div className="dashboard-wrap" ref={dashRef}>
          <DashboardMockup/>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Counter, Nav, Hero });
