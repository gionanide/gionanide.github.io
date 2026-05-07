/* App: routing + nav + footer */
const { useState: aS, useEffect: aE } = React;

const ROUTES = [
  { hash: '',           id: 'home',     label: 'Home',         comp: 'HomePage' },
  { hash: '#about',     id: 'about',    label: 'About',        comp: 'AboutPage' },
  { hash: '#projects',  id: 'projects', label: 'Projects',     comp: 'ProjectsPage' },
  { hash: '#publications', id: 'publications', label: 'Publications', comp: 'PubsPage' },
  { hash: '#now',       id: 'now',      label: '/ Now',        comp: 'NowPage' },
  { hash: '#contact',   id: 'contact',  label: 'Contact',      comp: 'ContactPage' },
];

function useHashRoute() {
  const [hash, setHash] = aS(window.location.hash || '');
  aE(() => {
    const onHash = () => {
      setHash(window.location.hash || '');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash;
}

function Topbar({ hash }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#" className="brand">
          <span className="brand-mark"></span>
          <span>Gionanide</span>
        </a>
        <nav className="nav">
          {ROUTES.map(r => (
            <a key={r.id} href={r.hash || '#'} className={hash === r.hash ? 'active' : (hash === '' && r.hash === '' ? 'active' : '')}>
              <span className="dot"></span>{r.label}
            </a>
          ))}
        </nav>
        <div className="topbar-right">
          <span className="status-pill">
            <span className="status-dot"></span>
            Available
          </span>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-inner">
          <div>
            <div className="footer-big"><em>Let's build</em><br/>something useful.</div>
          </div>
          <div className="footer-links">
            <a href="#contact">Email →</a>
            <a href="#">GitHub ↗</a>
            <a href="#">Scholar ↗</a>
            <a href="#">LinkedIn ↗</a>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 80, paddingTop: 24, borderTop: '1px solid var(--rule)', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span>© 2026 — Gionanide</span>
          <span>Designed in Athens · Built with care</span>
          <span>v 2026.01</span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const hash = useHashRoute();
  const route = ROUTES.find(r => r.hash === hash) || ROUTES[0];
  const Page = window[route.comp];

  return (
    <>
      <Topbar hash={hash} />
      <main>
        <div className="page active" key={route.id} data-screen-label={route.label}>
          {Page ? <Page /> : null}
        </div>
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
