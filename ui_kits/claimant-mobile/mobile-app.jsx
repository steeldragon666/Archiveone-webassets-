// mobile-app.jsx — Showcase canvas for the four claimant screens.

function App() {
  const screens = [
    { Component: TodayScreen,    label: '01 · TODAY',      caption: 'Home · active project, today\u2019s captures, quick action' },
    { Component: CaptureScreen,  label: '02 · CAPTURE',    caption: 'Voice note in progress · live transcript · stamping' },
    { Component: AdvisorScreen,  label: '03 · ADVISOR',    caption: 'FY26/27 advisor chat · knows the project, prompts the next step' },
    { Component: ProjectScreen,  label: '04 · PROJECT',    caption: 'Vantage-7 detail · chain blocks · gap counter' },
  ];
  return (
    <div style={{
      background: '#0b0b0d', color: '#f0ebe2',
      minHeight: '100vh', padding: '48px 32px 80px',
      fontFamily: '"Geist", ui-sans-serif, system-ui, sans-serif',
    }}>
      {/* Header */}
      <div style={{ maxWidth: 1900, margin: '0 auto 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <Diamond size={11} style={{ boxShadow: '0 0 14px rgba(225,162,58,0.5)' }}/>
          <span style={{
            fontFamily: '"Fraunces", serif', fontWeight: 600, fontSize: 22, color: '#f0ebe2', letterSpacing: '-0.01em',
          }}>ArchiveOne</span>
          <span style={{ width: 28, height: 1, background: 'rgba(240,235,226,.22)' }}/>
          <MonoLabel size={11} color="#8a857c">Claimant mobile app · FY26/27 release</MonoLabel>
        </div>
        <h1 style={{
          fontFamily: '"Fraunces", serif', fontWeight: 300, fontSize: 56,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: '#f0ebe2', margin: 0, maxWidth: 1100,
        }}>
          For the researcher, on the floor.<br/>
          <em style={{ color: '#cdc7bd', fontStyle: 'italic', fontWeight: 300 }}>Contemporaneous, by default.</em>
        </h1>
        <p style={{
          fontFamily: '"Geist", sans-serif', fontSize: 17, lineHeight: 1.55, color: '#cdc7bd',
          margin: '20px 0 0', maxWidth: 760,
        }}>
          Shipped to the claimant&rsquo;s team from July 1. The app already knows the business &mdash; projects, rhythm, eligibility patterns &mdash; so capture stops being a chore and becomes a conversation.
        </p>
      </div>

      {/* Screens row */}
      <div style={{
        maxWidth: 1900, margin: '0 auto',
        display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap',
      }}>
        {screens.map((s, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <MonoLabel size={10}>{s.label}</MonoLabel>
            </div>
            <IOSDevice width={340} height={700} dark={true}>
              <s.Component/>
            </IOSDevice>
            <div style={{
              fontFamily: '"Geist", sans-serif', fontSize: 13, color: '#8a857c',
              lineHeight: 1.5, maxWidth: 320, textAlign: 'center',
            }}>{s.caption}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        maxWidth: 1900, margin: '64px auto 0',
        padding: '24px 0', borderTop: '1px solid rgba(240,235,226,.10)',
        display: 'flex', justifyContent: 'space-between',
        fontFamily: '"JetBrains Mono", monospace', fontSize: 11, color: '#5d594f', letterSpacing: '0.14em',
      }}>
        <span>ARCHIVEONE · CLAIMANT MOBILE · iOS / ANDROID</span>
        <span>SOLD BY CONSULTANCY · $250 / MO / USER</span>
        <span>BLOCK #00184_3F · 0x7f3a…c4e1</span>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
