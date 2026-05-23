// consultant-app.jsx — root composition for the consultant web app.

function App() {
  const [view, setView] = useState('dashboard');
  const user = { name: 'Anna Pemberton', initials: 'AP', firm: 'PEMBERTON & COLE' };

  return (
    <div style={{
      width: '100vw', height: '100vh', background: ink, color: bone,
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      fontFamily: fSans,
    }}>
      <TopBar user={user}/>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar view={view} setView={setView}/>
        <main style={{ flex: 1, background: ink, overflow: 'hidden' }}>
          {view === 'dashboard'   && <DashboardView/>}
          {view === 'claims'      && <DashboardView/>}
          {view === 'wizard'      && <WizardView/>}
          {view === 'evidence'    && <WizardView/>}
          {view === 'chain'       && <WizardView/>}
          {view === 'watch'       && <WatchView/>}
          {view === 'financing'   && <FinancingPlaceholder/>}
        </main>
      </div>
    </div>
  );
}

function FinancingPlaceholder() {
  return (
    <div style={{
      padding: 56, height: '100%', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', gap: 18,
    }}>
      <Diamond size={14}/>
      <MonoLabel size={11} color={bone3}>FINANCING · BETA · FY26/27</MonoLabel>
      <h2 style={{
        fontFamily: fSerif, fontWeight: 300, fontSize: 56, lineHeight: 1.05,
        letterSpacing: '-0.025em', color: bone, margin: 0, maxWidth: 640,
      }}>
        Claim financing arrives <em style={{ color: amber, fontStyle: 'italic' }}>July 1.</em>
      </h2>
      <p style={{
        fontFamily: fSans, fontSize: 17, lineHeight: 1.55, color: bone3,
        maxWidth: 560, margin: 0,
      }}>
        One-click financing against sealed rebates. Origination margin to the consultancy.
        Foundation cohort gets first access.
      </p>
      <button style={{
        marginTop: 12, padding: '12px 24px',
        background: amber, color: ink, border: 'none', borderRadius: 3,
        fontFamily: fMono, fontSize: 12, letterSpacing: '0.18em', cursor: 'pointer',
        fontWeight: 600,
      }}>Join the waitlist →</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
