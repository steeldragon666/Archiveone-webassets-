// mobile-screens.jsx — Claimant mobile app screens (dark, ArchiveOne brand).
// Each screen renders INSIDE an IOSDevice frame. Designed for FY26/27 launch.

const { useState, useEffect } = React;

// Brand tokens (re-declared for self-containment)
const ink = '#0b0b0d', ink2 = '#131316', ink3 = '#1c1c20';
const bone = '#f0ebe2', bone2 = '#cdc7bd', bone3 = '#8a857c', bone4 = '#5d594f';
const amber = '#e1a23a', amberSoft = '#b88a3d', sage = '#7a9685';
const rule = 'rgba(240,235,226,.10)', ruleStrong = 'rgba(240,235,226,.22)';
const fSerif = '"Fraunces","Times New Roman",serif';
const fSans  = '"Geist",ui-sans-serif,system-ui,sans-serif';
const fMono  = '"JetBrains Mono",ui-monospace,monospace';

function Diamond({ size = 7, filled = true, color = amber, style = {} }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      background: filled ? color : 'transparent',
      border: `1px solid ${color}`, transform: 'rotate(45deg)',
      flexShrink: 0, ...style,
    }}/>
  );
}

function MonoLabel({ children, color = amber, size = 9, tracking = '0.18em', style = {} }) {
  return (
    <span style={{
      fontFamily: fMono, fontSize: size, letterSpacing: tracking,
      color, textTransform: 'uppercase', ...style,
    }}>{children}</span>
  );
}

// ── ArchiveOne app header (inside the device, below status bar) ────
function AppHeader({ title, sub }) {
  return (
    <div style={{
      padding: '14px 18px 12px',
      borderBottom: `1px solid ${rule}`,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Diamond size={6}/>
          <MonoLabel size={8} color={bone3}>ARCHIVEONE</MonoLabel>
        </div>
        <div style={{ fontFamily: fSerif, fontSize: 22, fontWeight: 500, color: bone, letterSpacing: '-0.01em' }}>
          {title}
        </div>
        {sub && (
          <div style={{ fontFamily: fSans, fontSize: 11, color: bone3, marginTop: 3 }}>
            {sub}
          </div>
        )}
      </div>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: 'linear-gradient(135deg, #c46a48, #e1a23a)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: fMono, fontSize: 11, color: ink, fontWeight: 600,
      }}>PR</div>
    </div>
  );
}

function CaptureFAB({ recording, label }) {
  return (
    <div style={{
      position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
      width: 80, height: 80, borderRadius: '50%',
      border: `2px solid ${bone2}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: recording ? '12px' : '50%',
        background: amber,
        boxShadow: `0 0 ${16 + 10 * Math.sin(Date.now() / 250)}px rgba(225,162,58,0.5)`,
        transition: 'border-radius 200ms',
      }}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCREEN 1 — Today (home)
// ─────────────────────────────────────────────────────────────
function TodayScreen() {
  return (
    <div style={{
      width: '100%', height: '100%', background: ink, color: bone,
      fontFamily: fSans, display: 'flex', flexDirection: 'column',
      position: 'relative', paddingTop: 54,
    }}>
      <AppHeader title="Good morning, Priya." sub="Vantage Industries · 12 captures today"/>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px 18px 110px' }}>
        {/* Active project card */}
        <div style={{
          padding: 18, background: 'rgba(225,162,58,0.06)',
          border: `1px solid ${amber}`, borderRadius: 12, marginBottom: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <MonoLabel size={9}>ACTIVE · CORE</MonoLabel>
            <MonoLabel size={9} color={bone3}>FY26/27</MonoLabel>
          </div>
          <div style={{ fontFamily: fSerif, fontSize: 22, fontWeight: 500, color: bone, letterSpacing: '-0.01em' }}>
            Vantage-7 alloy
          </div>
          <div style={{ fontFamily: fSans, fontSize: 12, color: bone2, marginTop: 6, lineHeight: 1.45 }}>
            Phase-stability program · furnace run N12 in progress
          </div>
          <div style={{
            marginTop: 14, paddingTop: 10, borderTop: `1px solid ${rule}`,
            display: 'flex', justifyContent: 'space-between',
            fontFamily: fMono, fontSize: 9.5, color: bone3, letterSpacing: '0.14em',
          }}>
            <span><span style={{ color: amber }}>12</span> ARTIFACTS TODAY</span>
            <span><span style={{ color: amber }}>47</span> TOTAL</span>
            <span><span style={{ color: amber }}>3</span> GAPS</span>
          </div>
        </div>

        {/* Advisor nudge */}
        <div style={{
          padding: 14, background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 10, marginBottom: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Diamond size={6}/>
            <MonoLabel size={8.5}>ADVISOR</MonoLabel>
            <span style={{ marginLeft: 'auto', fontFamily: fMono, fontSize: 9, color: bone4 }}>2 mins ago</span>
          </div>
          <div style={{ fontFamily: fSerif, fontSize: 15, color: bone, lineHeight: 1.35 }}>
            Morning Priya. Vantage-7 furnace run N12 — same protocol as N7?
          </div>
        </div>

        {/* Today section */}
        <div style={{ marginTop: 8, marginBottom: 10 }}>
          <MonoLabel size={9} color={bone3} tracking="0.2em">TODAY · 22 MAY</MonoLabel>
        </div>

        {[
          { kind: 'PHOTO',  title: 'Furnace setup N12',     time: '09:14', block: '#3F' },
          { kind: 'VOICE',  title: 'Pre-run hypothesis',    time: '09:18', block: '#3E' },
          { kind: 'CALC',   title: 'Quench rate target',    time: '09:42', block: '#3D' },
          { kind: 'PHOTO',  title: 'Specimen pre-cycle',    time: '09:51', block: '#3C' },
        ].map((it, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', background: ink2,
            border: `1px solid ${rule}`, borderRadius: 8, marginBottom: 6,
          }}>
            <div style={{
              width: 36, height: 36, background: ink3, borderRadius: 6,
              border: `1px solid ${ruleStrong}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <CaptureIcon kind={it.kind}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: fSans, fontSize: 13, color: bone, fontWeight: 500 }}>
                {it.title}
              </div>
              <div style={{ fontFamily: fMono, fontSize: 9.5, color: bone3, letterSpacing: '0.12em', marginTop: 2 }}>
                {it.kind} · {it.time} · SEALED
              </div>
            </div>
            <span style={{ fontFamily: fMono, fontSize: 10, color: amber, letterSpacing: '0.06em' }}>{it.block}</span>
          </div>
        ))}
      </div>

      <CaptureFAB/>
      <div style={{
        position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center',
        fontFamily: fMono, fontSize: 8, color: bone3, letterSpacing: '0.2em',
      }}>
        STAMP TO CHAIN
      </div>
    </div>
  );
}

function CaptureIcon({ kind }) {
  const p = { stroke: amber, strokeWidth: 1.4, fill: 'none' };
  if (kind === 'PHOTO') return (<svg width="18" height="18" viewBox="0 0 18 18" {...p}><rect x="2" y="5" width="14" height="10"/><circle cx="9" cy="10" r="3"/></svg>);
  if (kind === 'VOICE') return (<svg width="18" height="18" viewBox="0 0 18 18" {...p} strokeLinecap="round"><line x1="4" y1="9" x2="4" y2="9"/><line x1="7" y1="5" x2="7" y2="13"/><line x1="10" y1="3" x2="10" y2="15"/><line x1="13" y1="7" x2="13" y2="11"/></svg>);
  if (kind === 'CALC')  return (<svg width="18" height="18" viewBox="0 0 18 18" {...p} strokeLinecap="round"><path d="M3 13 Q 6 3, 9 11 T 15 7"/></svg>);
  return (<svg width="18" height="18" viewBox="0 0 18 18" {...p}><rect x="4" y="3" width="10" height="12"/><line x1="6" y1="6" x2="12" y2="6"/><line x1="6" y1="9" x2="12" y2="9"/></svg>);
}

// ─────────────────────────────────────────────────────────────
// SCREEN 2 — Capture in progress (voice note)
// ─────────────────────────────────────────────────────────────
function CaptureScreen() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT(x => x + 1), 100);
    return () => clearInterval(id);
  }, []);
  const sec = Math.floor(t / 10);
  const ms = (t % 10);

  return (
    <div style={{
      width: '100%', height: '100%', background: ink, color: bone,
      fontFamily: fSans, display: 'flex', flexDirection: 'column',
      position: 'relative', paddingTop: 54,
    }}>
      <div style={{
        padding: '14px 18px',
        borderBottom: `1px solid ${rule}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: fMono, fontSize: 13, color: bone2 }}>← Today</span>
        <MonoLabel size={9} color={bone3}>VANTAGE-7</MonoLabel>
        <span style={{ fontFamily: fMono, fontSize: 13, color: amber }}>Done</span>
      </div>

      <div style={{ padding: '24px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MonoLabel size={10}>RECORDING · VOICE NOTE</MonoLabel>
        <div style={{
          fontFamily: fSerif, fontSize: 30, fontWeight: 400, color: bone,
          letterSpacing: '-0.015em', marginTop: 12, lineHeight: 1.2,
        }}>
          Pre-run hypothesis &mdash; N12
        </div>

        {/* Live time */}
        <div style={{
          marginTop: 32, fontFamily: fMono, fontSize: 56, color: amber,
          letterSpacing: '0.02em', fontWeight: 300,
        }}>
          0:{String(sec).padStart(2, '0')}<span style={{ color: bone4, fontSize: 32 }}>.{ms}</span>
        </div>

        {/* Waveform */}
        <Waveform t={t}/>

        {/* Transcript */}
        <div style={{
          marginTop: 22, padding: 14,
          background: ink2, border: `1px solid ${rule}`, borderRadius: 8,
          flex: 1,
        }}>
          <MonoLabel size={9} color={bone3} tracking="0.2em">LIVE TRANSCRIPT</MonoLabel>
          <div style={{
            fontFamily: fSerif, fontSize: 14, color: bone, lineHeight: 1.55, marginTop: 10,
            fontStyle: 'italic',
          }}>
            "We expect phase stability up to 830 degrees with the new B-plus-8 ratio. Quench rate target is two
            hundred K per second &mdash; same as N7 but with the modified alloy <span style={{
              background: 'rgba(225,162,58,0.18)', color: amber, padding: '0 4px', fontStyle: 'normal',
            }}>composition</span>…"
          </div>
        </div>

        {/* Chain note */}
        <div style={{
          marginTop: 14, padding: '10px 12px',
          background: 'rgba(225,162,58,0.06)', border: `1px solid ${amber}`, borderRadius: 6,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Diamond size={6}/>
          <div style={{ flex: 1 }}>
            <MonoLabel size={8.5} tracking="0.16em">STAMPING TO CHAIN ON STOP</MonoLabel>
            <div style={{ fontFamily: fMono, fontSize: 10, color: bone, marginTop: 3, letterSpacing: '0.04em' }}>
              0x7f3a…<span style={{ opacity: 0.4 + 0.6 * Math.sin(t / 5) }}>c4e1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recording button */}
      <div style={{
        position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
        width: 80, height: 80, borderRadius: '50%',
        border: `2px solid #c46a48`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 6,
          background: '#c46a48',
        }}/>
      </div>
    </div>
  );
}

function Waveform({ t }) {
  const bars = 28;
  return (
    <div style={{
      marginTop: 18, height: 60, display: 'flex', alignItems: 'center', gap: 4,
    }}>
      {Array.from({ length: bars }).map((_, i) => {
        const phase = (t / 4 + i * 0.6) % bars;
        const h = 6 + Math.abs(Math.sin(phase * 0.8 + i * 0.3)) * 48;
        const isLive = i >= bars - 6;
        return (
          <div key={i} style={{
            flex: 1, height: h, borderRadius: 1,
            background: isLive ? amber : bone3,
            opacity: isLive ? 1 : 0.5,
          }}/>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCREEN 3 — Advisor chat
// ─────────────────────────────────────────────────────────────
function AdvisorScreen() {
  const msgs = [
    { who: 'app',  txt: 'Morning Priya. Vantage-7 furnace run N12 — same protocol as N7?' },
    { who: 'user', txt: 'Yes — new alloy ratio though, B+8%.' },
    { who: 'app',  txt: 'Logged as Core · hypothesis branch from N7. Snap the post-cycle plate when you can.' },
    { who: 'user', txt: '📷 specimen_post_cycle.jpg' },
    { who: 'app',  txt: 'Sealed. That closes evidence gap #3 on this claim.' },
    { who: 'app',  txt: 'One more thing — the contractor invoice from BlueScope last Friday needs activity attribution. Should I propose CORE · Vantage-7?', cta: true },
  ];
  return (
    <div style={{
      width: '100%', height: '100%', background: ink, color: bone,
      fontFamily: fSans, display: 'flex', flexDirection: 'column',
      paddingTop: 54,
    }}>
      <div style={{
        padding: '14px 18px', borderBottom: `1px solid ${rule}`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ fontFamily: fMono, fontSize: 13, color: bone2 }}>←</span>
        <Diamond size={7}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fSerif, fontSize: 16, color: bone, fontWeight: 500 }}>
            ArchiveOne
          </div>
          <div style={{ fontFamily: fMono, fontSize: 8.5, color: amber, letterSpacing: '0.16em' }}>
            ADVISOR · VANTAGE-7 ACTIVE
          </div>
        </div>
        <span style={{
          width: 7, height: 7, borderRadius: '50%', background: sage,
          boxShadow: `0 0 0 3px rgba(122,150,133,0.2)`,
        }}/>
      </div>

      <div style={{
        flex: 1, overflow: 'auto', padding: '14px 14px',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        {msgs.map((m, i) => {
          const isApp = m.who === 'app';
          return (
            <div key={i} style={{
              alignSelf: isApp ? 'flex-start' : 'flex-end',
              maxWidth: '82%',
              padding: '10px 14px',
              background: isApp ? ink2 : 'rgba(225,162,58,0.18)',
              border: `1px solid ${isApp ? ruleStrong : amber}`,
              borderRadius: isApp ? '14px 14px 14px 4px' : '14px 14px 4px 14px',
              fontFamily: fSans, fontSize: 13.5, color: bone, lineHeight: 1.45,
            }}>
              {isApp && (
                <div style={{
                  fontFamily: fMono, fontSize: 8.5, color: amber, letterSpacing: '0.16em', marginBottom: 4,
                }}>ARCHIVEONE</div>
              )}
              {m.txt}
              {m.cta && (
                <div style={{
                  marginTop: 10, paddingTop: 10, borderTop: `1px solid ${rule}`,
                  display: 'flex', gap: 8,
                }}>
                  <button style={{
                    padding: '6px 12px', background: amber, color: ink, border: 'none', borderRadius: 4,
                    fontFamily: fMono, fontSize: 10, letterSpacing: '0.14em', cursor: 'pointer', fontWeight: 600,
                  }}>YES, CORE</button>
                  <button style={{
                    padding: '6px 12px', background: 'transparent', color: bone2,
                    border: `1px solid ${ruleStrong}`, borderRadius: 4,
                    fontFamily: fMono, fontSize: 10, letterSpacing: '0.14em', cursor: 'pointer',
                  }}>SUPPORT</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{
        margin: '10px 14px 18px',
        padding: '10px 14px',
        background: ink2, border: `1px solid ${ruleStrong}`,
        borderRadius: 20,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ fontFamily: fMono, fontSize: 10, color: bone4, letterSpacing: '0.14em' }}>
          Speak · photo · type
        </span>
        <div style={{
          marginLeft: 'auto', width: 28, height: 28, borderRadius: '50%',
          background: amber,
        }}/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SCREEN 4 — Project detail (Vantage-7 with chain)
// ─────────────────────────────────────────────────────────────
function ProjectScreen() {
  const blocks = [
    { id: '00184_3F', kind: 'PHOTO',    label: 'Furnace setup N12',  when: '09:14' },
    { id: '00184_3E', kind: 'VOICE',    label: 'Pre-run hypothesis', when: '09:18' },
    { id: '00184_3D', kind: 'CALC',     label: 'Quench rate target', when: '09:42' },
    { id: '00184_3C', kind: 'PHOTO',    label: 'Specimen pre-cycle', when: '09:51' },
    { id: '00184_3B', kind: 'PHOTO',    label: 'Post-cycle plate',   when: '15:14', day: 'Yesterday' },
    { id: '00184_3A', kind: 'LAB',      label: 'Lab book p.47',      when: '14:31', day: 'Yesterday' },
  ];
  return (
    <div style={{
      width: '100%', height: '100%', background: ink, color: bone,
      fontFamily: fSans, display: 'flex', flexDirection: 'column',
      paddingTop: 54,
    }}>
      <div style={{
        padding: '14px 18px', borderBottom: `1px solid ${rule}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: fMono, fontSize: 13, color: bone2 }}>← Today</span>
        <MonoLabel size={9} color={bone3}>FY26/27 · CORE</MonoLabel>
        <Diamond size={6}/>
      </div>

      <div style={{ padding: '18px 18px 0' }}>
        <MonoLabel size={9}>PROJECT · ACTIVE</MonoLabel>
        <div style={{
          fontFamily: fSerif, fontSize: 30, fontWeight: 500, color: bone,
          letterSpacing: '-0.015em', marginTop: 8, lineHeight: 1,
        }}>
          Vantage-7 alloy
        </div>
        <div style={{ fontFamily: fSans, fontSize: 12.5, color: bone3, marginTop: 6, lineHeight: 1.45 }}>
          Phase-stability program · Hi-temp alloys group
        </div>

        {/* KPI strip */}
        <div style={{
          marginTop: 18, padding: '14px 16px',
          background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 10,
          display: 'flex', justifyContent: 'space-between',
        }}>
          {[
            ['47',  'ARTIFACTS'],
            ['94%', 'CHAIN COV.'],
            ['3',   'GAPS'],
            ['12',  'TODAY'],
          ].map(([n, k], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: fSerif, fontSize: 22, color: amber, fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1,
              }}>{n}</div>
              <div style={{
                fontFamily: fMono, fontSize: 8.5, color: bone3, letterSpacing: '0.16em', marginTop: 4,
              }}>{k}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '18px 18px 24px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', marginBottom: 12,
        }}>
          <MonoLabel size={9} color={bone3} tracking="0.2em">CHAIN · TODAY</MonoLabel>
          <MonoLabel size={9} color={bone3}>HEIGHT 3,247</MonoLabel>
        </div>

        {blocks.map((b, i) => {
          const showDayHeader = b.day && (i === 0 || blocks[i-1].day !== b.day);
          return (
            <React.Fragment key={i}>
              {showDayHeader && (
                <div style={{
                  marginTop: 16, marginBottom: 10,
                  fontFamily: fMono, fontSize: 9, color: bone4, letterSpacing: '0.2em',
                }}>
                  {b.day.toUpperCase()}
                </div>
              )}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', background: ink2,
                border: `1px solid ${rule}`, borderRadius: 8, marginBottom: 6,
              }}>
                <div style={{
                  width: 8, height: 8, background: amber, transform: 'rotate(45deg)', flexShrink: 0,
                }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: fMono, fontSize: 11, color: amber, letterSpacing: '0.06em' }}>
                    {b.id}
                  </div>
                  <div style={{ fontFamily: fSans, fontSize: 12.5, color: bone, marginTop: 3 }}>
                    {b.label}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <MonoLabel size={8.5} color={bone3}>{b.kind}</MonoLabel>
                  <div style={{ fontFamily: fMono, fontSize: 9.5, color: bone4, marginTop: 3 }}>{b.when}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { TodayScreen, CaptureScreen, AdvisorScreen, ProjectScreen, Diamond, MonoLabel });
