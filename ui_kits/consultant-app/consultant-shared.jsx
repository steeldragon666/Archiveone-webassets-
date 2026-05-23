// consultant-shared.jsx — tokens, atoms, broadcast chrome for the app shell.

const { useState, useEffect } = React;

// Tokens
const ink = '#0b0b0d', ink2 = '#131316', ink3 = '#1c1c20', ink4 = '#252529';
const bone = '#f0ebe2', bone2 = '#cdc7bd', bone3 = '#8a857c', bone4 = '#5d594f';
const amber = '#e1a23a', amberSoft = '#b88a3d', sage = '#7a9685', rust = '#c46a48';
const rule = 'rgba(240,235,226,.10)', ruleStrong = 'rgba(240,235,226,.22)';
const fSerif = '"Fraunces","Times New Roman",serif';
const fSans  = '"Geist",ui-sans-serif,system-ui,sans-serif';
const fMono  = '"JetBrains Mono",ui-monospace,monospace';

// ── Atoms ───────────────────────────────────────────────────
function Diamond({ size = 8, filled = true, color = amber, style = {} }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      background: filled ? color : 'transparent',
      border: `1px solid ${color}`, transform: 'rotate(45deg)',
      flexShrink: 0, ...style,
    }}/>
  );
}

function MonoLabel({ children, color = amber, size = 11, tracking = '0.2em', style = {} }) {
  return (
    <span style={{
      fontFamily: fMono, fontSize: size, letterSpacing: tracking,
      color, textTransform: 'uppercase', ...style,
    }}>{children}</span>
  );
}

function Check({ color = amber, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" stroke={color} strokeWidth="2"
         style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <polyline points="3 9 7 13 15 4"/>
    </svg>
  );
}

// Status pill: drafting / sealed / under-review / chain-locked
function StatusPill({ kind }) {
  const map = {
    drafting:     { c: bone2,  bg: ink3,                   t: 'DRAFTING'     },
    review:       { c: amber,  bg: 'rgba(225,162,58,0.1)', t: 'UNDER REVIEW' },
    sealed:       { c: amber,  bg: 'rgba(225,162,58,0.18)',t: 'SEALED'       },
    'chain-lock': { c: sage,   bg: 'rgba(122,150,133,0.18)', t: 'CHAIN-LOCKED' },
    flagged:     { c: rust,   bg: 'rgba(196,106,72,0.15)', t: 'FLAGGED'      },
  };
  const cfg = map[kind] || map.drafting;
  return (
    <span style={{
      padding: '3px 10px', border: `1px solid ${cfg.c}`,
      background: cfg.bg, color: cfg.c,
      fontFamily: fMono, fontSize: 9.5, letterSpacing: '0.16em',
    }}>{cfg.t}</span>
  );
}

// ── Top bar ─────────────────────────────────────────────────
function TopBar({ user }) {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 200);
    return () => clearInterval(id);
  }, []);
  const hh = String(t.getHours()).padStart(2,'0');
  const mm = String(t.getMinutes()).padStart(2,'0');
  const ss = String(t.getSeconds()).padStart(2,'0');
  return (
    <div style={{
      height: 56, display: 'flex', alignItems: 'center',
      borderBottom: `1px solid ${rule}`, background: ink,
      padding: '0 20px', gap: 20,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: 220 }}>
        <Diamond size={10} style={{ boxShadow: '0 0 12px rgba(225,162,58,0.5)' }}/>
        <span style={{
          fontFamily: fSerif, fontWeight: 600, fontSize: 18,
          color: bone, letterSpacing: '-0.01em',
        }}>ArchiveOne</span>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          flex: 1, maxWidth: 540,
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '8px 14px', background: ink2,
          border: `1px solid ${ruleStrong}`, borderRadius: 4,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={bone3} strokeWidth="1.4">
            <circle cx="6" cy="6" r="5"/><line x1="10" y1="10" x2="13" y2="13"/>
          </svg>
          <span style={{ fontFamily: fSans, fontSize: 13, color: bone4 }}>
            Search claims, evidence, blocks…
          </span>
          <span style={{ marginLeft: 'auto', fontFamily: fMono, fontSize: 10, color: bone4, letterSpacing: '0.16em' }}>⌘K</span>
        </div>
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        padding: '6px 12px', border: `1px solid ${ruleStrong}`,
        borderRadius: 999, color: bone2,
        fontFamily: fMono, fontSize: 10.5, letterSpacing: '0.08em',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%', background: amber,
          boxShadow: '0 0 0 3px rgba(225,162,58,0.18)',
        }}/>
        <span>LIVE · {hh}:{mm}:{ss} AEST</span>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '6px 10px 6px 12px', borderRadius: 4,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: 'linear-gradient(135deg, #c46a48, #e1a23a)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: fMono, fontSize: 12, color: ink, fontWeight: 600, letterSpacing: '0.05em',
        }}>
          {user.initials}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: fSans, fontSize: 12.5, color: bone, fontWeight: 500 }}>{user.name}</span>
          <span style={{ fontFamily: fMono, fontSize: 9.5, color: bone3, letterSpacing: '0.14em' }}>{user.firm}</span>
        </div>
      </div>
    </div>
  );
}

// ── Sidebar nav ─────────────────────────────────────────────
const NAV = [
  { k: 'dashboard', label: 'Dashboard',     icon: 'grid'      },
  { k: 'claims',    label: 'Claims',        icon: 'folder',     badge: '14' },
  { k: 'wizard',    label: 'Active claim',  icon: 'wand',     primary: true },
  { k: 'evidence',  label: 'Evidence vault',icon: 'lock'      },
  { k: 'chain',     label: 'Chain',         icon: 'chain'     },
  { k: 'watch',     label: 'Watch',         icon: 'eye',        badge: '3' },
  { k: 'financing', label: 'Financing',     icon: 'coin',     badge: 'BETA' },
];

function NavIcon({ kind }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 };
  switch (kind) {
    case 'grid':    return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/></svg>);
    case 'folder':  return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><path d="M2 4 h4 l2 2 h6 v7 H2 z"/></svg>);
    case 'wand':    return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><line x1="3" y1="13" x2="12" y2="4"/><line x1="11" y1="3" x2="13" y2="5"/><line x1="13" y1="1" x2="13" y2="3"/><line x1="14" y1="2" x2="12" y2="2"/></svg>);
    case 'lock':    return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><rect x="3" y="7" width="10" height="7"/><path d="M5 7 V5 a3 3 0 0 1 6 0 V7"/></svg>);
    case 'chain':   return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><rect x="2" y="6" width="6" height="4"/><rect x="8" y="6" width="6" height="4"/></svg>);
    case 'eye':     return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><path d="M1 8 C 4 3, 12 3, 15 8 C 12 13, 4 13, 1 8 z"/><circle cx="8" cy="8" r="2"/></svg>);
    case 'coin':    return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><circle cx="8" cy="8" r="6"/><path d="M6 6 h3 a1.5 1.5 0 0 1 0 3 H6 z M6 9 h3.5 a1.5 1.5 0 0 1 0 3 H6"/></svg>);
    case 'cog':     return (<svg width="16" height="16" viewBox="0 0 16 16" {...p}><circle cx="8" cy="8" r="2.5"/><path d="M8 1 v2 M8 13 v2 M1 8 h2 M13 8 h2 M3 3 l1.5 1.5 M11.5 11.5 l1.5 1.5 M3 13 l1.5 -1.5 M11.5 4.5 l1.5 -1.5"/></svg>);
    default: return null;
  }
}

function Sidebar({ view, setView }) {
  return (
    <div style={{
      width: 220, background: ink, borderRight: `1px solid ${rule}`,
      display: 'flex', flexDirection: 'column', padding: '20px 12px',
      height: '100%',
    }}>
      <div style={{ marginBottom: 22, padding: '0 10px' }}>
        <MonoLabel size={9} color={bone4} tracking="0.22em">Workspace</MonoLabel>
        <div style={{
          marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontFamily: fSans, fontSize: 13, color: bone, fontWeight: 500 }}>
            Pemberton &amp; Cole
          </span>
          <Diamond size={6}/>
        </div>
        <div style={{ fontFamily: fMono, fontSize: 9.5, color: bone3, letterSpacing: '0.14em', marginTop: 4 }}>
          14 CLAIMS · FY26
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(item => {
          const active = view === item.k;
          return (
            <button key={item.k}
              onClick={() => setView(item.k)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', background: active ? 'rgba(225,162,58,0.10)' : 'transparent',
                border: `1px solid ${active ? 'rgba(225,162,58,0.30)' : 'transparent'}`,
                borderRadius: 3, cursor: 'pointer',
                color: active ? amber : bone2,
                fontFamily: fSans, fontSize: 13.5, fontWeight: 500,
                textAlign: 'left', width: '100%',
              }}>
              <NavIcon kind={item.icon}/>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontFamily: fMono, fontSize: 9, letterSpacing: '0.14em',
                  padding: '2px 6px',
                  background: active ? 'rgba(225,162,58,0.2)' : ink3,
                  color: active ? amber : bone3,
                  borderRadius: 2,
                }}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom: chain status */}
      <div style={{
        marginTop: 'auto', padding: '14px',
        background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Diamond size={6}/>
          <MonoLabel size={9} color={amber} tracking="0.18em">Chain status</MonoLabel>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.08em' }}>
          <span>BLOCK</span><span style={{ color: bone }}>#00184_3F</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.08em', marginTop: 4 }}>
          <span>HEIGHT</span><span style={{ color: bone }}>3,247</span>
        </div>
        <div style={{
          marginTop: 10, paddingTop: 8, borderTop: `1px solid ${rule}`,
          fontFamily: fMono, fontSize: 9, color: sage, letterSpacing: '0.16em',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: sage }}/>
          AZ-1 SYDNEY · AZ-2 MELB
        </div>
      </div>
    </div>
  );
}

// Export shared
Object.assign(window, {
  React, useState, useEffect,
  ink, ink2, ink3, ink4, bone, bone2, bone3, bone4, amber, amberSoft, sage, rust,
  rule, ruleStrong, fSerif, fSans, fMono,
  Diamond, MonoLabel, Check, StatusPill, TopBar, Sidebar, NavIcon,
});
