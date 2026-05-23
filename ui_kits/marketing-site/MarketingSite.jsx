// MarketingSite.jsx — ArchiveOne public marketing site
// Self-contained sections; broadcast-style chrome carries through.

const { useState, useEffect } = React;

// Tokens (mirror chrome.jsx / colors_and_type.css)
const ink = '#0b0b0d', ink2 = '#131316', ink3 = '#1c1c20';
const bone = '#f0ebe2', bone2 = '#cdc7bd', bone3 = '#8a857c', bone4 = '#5d594f';
const amber = '#e1a23a', amberSoft = '#b88a3d', sage = '#7a9685', rust = '#c46a48';
const rule = 'rgba(240,235,226,.10)', ruleStrong = 'rgba(240,235,226,.22)';
const fSerif = '"Fraunces","Times New Roman",serif';
const fSans  = '"Geist",ui-sans-serif,system-ui,sans-serif';
const fMono  = '"JetBrains Mono",ui-monospace,monospace';

// ── Atoms ──────────────────────────────────────────────────
function Diamond({ size = 8, filled = true, color = amber, style = {} }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      background: filled ? color : 'transparent',
      border: `1px solid ${color}`, transform: 'rotate(45deg)',
      flexShrink: 0,
      ...style,
    }}/>
  );
}

function Eyebrow({ children, color = bone3 }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      fontFamily: fMono, fontSize: 13, letterSpacing: '0.22em',
      color, textTransform: 'uppercase',
    }}>
      <div style={{ width: 48, height: 1, background: amber, opacity: 0.7 }}/>
      {children}
    </div>
  );
}

function MonoLabel({ children, color = amber, size = 12, style = {} }) {
  return (
    <span style={{
      fontFamily: fMono, fontSize: size, letterSpacing: '0.2em',
      color, textTransform: 'uppercase', ...style,
    }}>{children}</span>
  );
}

function CrosshairCorners() {
  const m = 24, len = 14;
  return (
    <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
         width="100%" height="100%">
      <g stroke={bone3} strokeWidth="1" opacity="0.4" fill="none">
        <line x1={m} y1={m} x2={m+len} y2={m}/><line x1={m} y1={m} x2={m} y2={m+len}/>
      </g>
    </svg>
  );
}

// ── Live timestamp pill ─────────────────────────────────────
function TimestampPill() {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 100);
    return () => clearInterval(id);
  }, []);
  const hh = String(t.getHours()).padStart(2,'0');
  const mm = String(t.getMinutes()).padStart(2,'0');
  const ss = String(t.getSeconds()).padStart(2,'0');
  const cs = String(Math.floor(t.getMilliseconds() / 10)).padStart(2,'0');
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      padding: '8px 14px', border: `1px solid ${ruleStrong}`,
      borderRadius: 999, color: bone2,
      fontFamily: fMono, fontSize: 11, letterSpacing: '0.08em',
      background: 'rgba(11,11,13,0.55)',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%', background: amber,
        boxShadow: `0 0 0 3px rgba(225,162,58,0.18)`,
      }}/>
      <span>LIVE · {hh}:{mm}:{ss}.{cs}</span>
      <span style={{ color: bone4 }}>·</span>
      <span style={{ color: bone3 }}>AEST</span>
    </div>
  );
}

// ── Top nav ────────────────────────────────────────────────
function Nav() {
  const links = ['Platform', 'Pricing', 'Customers', 'Founders', 'Insights'];
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 10,
      borderBottom: `1px solid ${rule}`,
      background: 'rgba(11,11,13,0.82)',
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{
        maxWidth: 1320, margin: '0 auto',
        padding: '20px 56px',
        display: 'flex', alignItems: 'center', gap: 40,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Diamond size={11} style={{ boxShadow: '0 0 14px rgba(225,162,58,0.55)' }}/>
          <span style={{
            fontFamily: fSerif, fontWeight: 600, fontSize: 22,
            color: bone, letterSpacing: '-0.01em',
          }}>ArchiveOne</span>
        </div>
        <nav style={{ display: 'flex', gap: 30, flex: 1 }}>
          {links.map((l, i) => (
            <a key={i} href="#" style={{
              fontFamily: fSans, fontSize: 14, color: bone2,
              textDecoration: 'none',
            }}>{l}</a>
          ))}
        </nav>
        <TimestampPill />
        <button style={{
          padding: '10px 18px',
          background: amber, color: ink, border: 'none',
          fontFamily: fMono, fontSize: 12, letterSpacing: '0.18em',
          textTransform: 'uppercase', cursor: 'pointer',
        }}>Request access</button>
      </div>
    </div>
  );
}

// ── Hero ───────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ position: 'relative', borderBottom: `1px solid ${rule}`, overflow: 'hidden' }}>
      {/* dotted grid backdrop */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage:
          'linear-gradient(to right, rgba(240,235,226,.045) 1px, transparent 1px),' +
          'linear-gradient(to bottom, rgba(240,235,226,.045) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 50%, #000 30%, transparent 95%)',
        maskImage: 'radial-gradient(ellipse 90% 70% at 50% 50%, #000 30%, transparent 95%)',
        opacity: 0.5,
      }}/>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 50% 35% at 50% 100%, rgba(225,162,58,0.08), transparent 70%)',
      }}/>

      <div style={{
        position: 'relative', maxWidth: 1320, margin: '0 auto',
        padding: '120px 56px 140px',
      }}>
        <Eyebrow>The new reality · FY26 R&amp;DTI</Eyebrow>

        <h1 style={{
          fontFamily: fSerif, fontWeight: 300,
          fontSize: 144, lineHeight: 0.94, letterSpacing: '-0.035em',
          color: bone, margin: '32px 0 0', maxWidth: 1200,
        }}>
          One missing record.<br/>
          An entire claim, <em style={{
            color: amber, fontStyle: 'italic',
            fontVariationSettings: '"opsz" 144, "SOFT" 100',
          }}>gone.</em>
        </h1>

        <div style={{
          display: 'flex', gap: 80, marginTop: 56, alignItems: 'flex-start',
        }}>
          <p style={{
            fontFamily: fSans, fontSize: 22, lineHeight: 1.55, color: bone2,
            maxWidth: 620, margin: 0,
          }}>
            ArchiveOne is a sovereign R&amp;DTI evidence platform built for the one-strike era of
            Australian tax examination. Every artifact captured contemporaneously,
            hashed, chained and sealed — defensible by construction.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 6 }}>
            <button style={{
              padding: '16px 28px', background: amber, color: ink, border: 'none',
              fontFamily: fMono, fontSize: 13, letterSpacing: '0.2em',
              textTransform: 'uppercase', cursor: 'pointer', minWidth: 240,
            }}>Book a founders call</button>
            <button style={{
              padding: '16px 28px', background: 'transparent', color: bone,
              border: `1px solid ${ruleStrong}`,
              fontFamily: fMono, fontSize: 13, letterSpacing: '0.2em',
              textTransform: 'uppercase', cursor: 'pointer', minWidth: 240,
            }}>Watch the explainer →</button>
          </div>
        </div>

        {/* Live ticker */}
        <div style={{
          marginTop: 80,
          borderTop: `1px solid ${rule}`, borderBottom: `1px solid ${rule}`,
          padding: '14px 0', display: 'flex', alignItems: 'center', gap: 48,
          fontFamily: fMono, fontSize: 12, color: bone3, letterSpacing: '0.16em',
          overflow: 'hidden', whiteSpace: 'nowrap',
        }}>
          {[
            'AAT · BODY BY MICHAEL · APPLIED',
            'FCA · ARISTOCRAT · DOCTRINE',
            'ATO · TAXPAYER ALERT TA 2026/03',
            '80% OF CONSULTANT TIME LOST TO EVIDENCE CHASING',
            'HYPOTHESIS MUST PRECEDE EXPERIMENT — s.355',
            'PI PREMIUMS UP 28% YoY',
          ].map((p, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Diamond size={5}/>{p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── The shift ──────────────────────────────────────────────
function Shift() {
  const items = [
    { k: 'BEFORE', t: 'Reconstructed evidence', d: 'Memory and paper trails assembled after the fact. Hypotheses written in hindsight. Apportionment by flat percentage.' },
    { k: 'AFTER',  t: 'Contemporaneous, by construction', d: 'Every artifact hashed and chained at the moment of capture. Hypotheses logged before the experiment. Apportionment date-matched, line-by-line.', accent: true },
  ];
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <Eyebrow>The shift</Eyebrow>
        <h2 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 76,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: bone,
          margin: '24px 0 64px', maxWidth: 900,
        }}>
          The burden has moved.<br/>
          <em style={{
            color: bone2, fontStyle: 'italic', fontWeight: 300,
          }}>So has the evidence.</em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: 0, alignItems: 'stretch' }}>
          {items.map((it, i) => i === 0 ? (
            <ShiftCard key={i} {...it}/>
          ) : null)}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: 56, height: 56, border: `1px solid ${amber}`, transform: 'rotate(45deg)',
              background: 'rgba(225,162,58,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" style={{ transform: 'rotate(-45deg)' }}>
                <line x1="3" y1="9" x2="14" y2="9" stroke={amber} strokeWidth="1.4"/>
                <polygon points="11,5 15,9 11,13" fill={amber}/>
              </svg>
            </div>
          </div>
          <ShiftCard {...items[1]}/>
        </div>
      </div>
    </section>
  );
}

function ShiftCard({ k, t, d, accent }) {
  return (
    <div style={{
      padding: 36,
      background: accent ? 'rgba(225,162,58,0.05)' : ink2,
      border: `1px solid ${accent ? amber : ruleStrong}`,
      borderRadius: 4,
    }}>
      <MonoLabel color={accent ? amber : bone3}>{k}</MonoLabel>
      <div style={{
        fontFamily: fSerif, fontWeight: 300, fontSize: 40, lineHeight: 1.1,
        letterSpacing: '-0.02em', color: bone, margin: '20px 0 18px',
      }}>{t}</div>
      <div style={{ height: 1, background: rule, margin: '18px 0' }}/>
      <p style={{
        fontFamily: fSans, fontSize: 16, lineHeight: 1.55,
        color: bone2, margin: 0,
      }}>{d}</p>
    </div>
  );
}

// ── How it works (6 stages) ────────────────────────────────
function HowItWorks() {
  const stages = [
    { n: '01', k: 'CAPTURE',    t: 'In the moment of the work',  d: 'Researchers shoot the whiteboard, voice-note the result, snap the calculation. No fields. No friction.' },
    { n: '02', k: 'STAMP',      t: 'Immutable, by design',       d: 'Hashed, encrypted, and committed to the chain at the moment of capture. Contemporaneity is demonstrated, not asserted.' },
    { n: '03', k: 'ASSEMBLE',   t: 'Chaos into a brief',         d: 'A specialised engine — trained on Division 355, AusIndustry guidance, current case law — structures captured material into a defensible narrative.' },
    { n: '04', k: 'APPORTION',  t: 'By date, by line',           d: 'Xero and MYOB feed the evidence window. Every transaction is date-matched to an activity. No flat percentages.' },
    { n: '05', k: 'WATCH',      t: 'The program, daily',         d: 'ATO alerts, AusIndustry guidance, AAT and Federal Court decisions — ingested every morning, ranked by exposure across your book.' },
    { n: '06', k: 'SEAL',       t: 'The chain locks',            d: 'At sign-off the claim file is sealed as a single cryptographic block. From this moment forward it cannot be quietly edited.' },
  ];
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
      background: 'linear-gradient(180deg, transparent 0%, rgba(225,162,58,0.02) 50%, transparent 100%)',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <Eyebrow>How it works</Eyebrow>
        <h2 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 76,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: bone,
          margin: '24px 0 64px', maxWidth: 900,
        }}>
          Six stages.<br/>
          <em style={{ color: bone2, fontStyle: 'italic', fontWeight: 300 }}>One claim file.</em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {stages.map((s, i) => (
            <article key={i} style={{
              padding: '32px 28px',
              background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', right: 18, top: 18,
                fontFamily: fSerif, fontSize: 72, color: rule,
                fontWeight: 300, lineHeight: 1, letterSpacing: '-0.04em',
              }}>{s.n}</div>
              <MonoLabel>{s.k}</MonoLabel>
              <div style={{
                fontFamily: fSerif, fontWeight: 400, fontSize: 26, lineHeight: 1.2,
                letterSpacing: '-0.01em', color: bone, margin: '14px 0 16px',
                maxWidth: 280,
              }}>{s.t}</div>
              <div style={{ height: 1, background: rule, margin: '16px 0' }}/>
              <p style={{
                fontFamily: fSans, fontSize: 14, lineHeight: 1.55,
                color: bone3, margin: 0,
              }}>{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Sovereign / Encrypted / Owned strip ────────────────────
function Promises() {
  const cells = [
    { k: 'SOVEREIGN',  t: 'In country, end to end',         d: 'Stored, hosted and adjudicated in Australia. IRAP-aligned. Cloud Act-immune.' },
    { k: 'ENCRYPTED',  t: 'Per claim, per claimant',        d: 'AES-256 data keys, RSA-4096 envelope, FIPS L3 HSM root. Zero-knowledge to operators.' },
    { k: 'OWNED',      t: 'By the claimant',                d: 'The file belongs to the claimant company. Consultants operate under delegation — granular, revocable.' },
    { k: 'EXPORTABLE', t: 'Forever portable',               d: 'Sealed bundle includes every artifact, hash and chain block. Verifiable offline, independent of ArchiveOne.' },
  ];
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
      background: ink2,
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <Eyebrow>The four promises</Eyebrow>
        <h2 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 76,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: bone,
          margin: '24px 0 64px', maxWidth: 900,
        }}>
          Your client&rsquo;s file.<br/>
          Your client&rsquo;s <em style={{
            color: amber, fontStyle: 'italic',
            fontVariationSettings: '"opsz" 144, "SOFT" 100', fontWeight: 300,
          }}>keys.</em>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {cells.map((c, i) => (
            <div key={i} style={{
              padding: '28px 24px',
              background: ink, border: `1px solid ${ruleStrong}`, borderRadius: 4,
              minHeight: 260,
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18,
              }}>
                <Diamond size={9}/>
                <MonoLabel size={11}>{c.k}</MonoLabel>
              </div>
              <div style={{
                fontFamily: fSerif, fontSize: 22, lineHeight: 1.25, color: bone,
                letterSpacing: '-0.01em', marginBottom: 16,
              }}>{c.t}</div>
              <div style={{ height: 1, background: rule, marginBottom: 14 }}/>
              <p style={{
                fontFamily: fSans, fontSize: 13.5, lineHeight: 1.55,
                color: bone3, margin: 0,
              }}>{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Benchmark band ─────────────────────────────────────────
function Benchmark() {
  const tiles = [
    { k: '$511M',  sub: 'expenditure stress-tested', detail: '40 synthetic claimants · 40,000 transactions · 8,000 evidence notes' },
    { k: '22.4%',  sub: 'contamination injected',    detail: 'mirrors the ATO\u2019s published R&DTI error band' },
    { k: '100%',   sub: 'ineligible spend caught',   detail: 'every dollar of the $34.4M contamination · every one of 1,855 corporate-noise notes', accent: true },
    { k: '99.84%', sub: 'R&D recall',                detail: 'legitimate research kept in the claim · misses are edge-case dual-use SaaS' },
  ];
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
      background: ink2,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(225,162,58,0.04), transparent 70%)',
      }}/>
      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto' }}>
        <Eyebrow>Stress test · FY26 synthetic corpus</Eyebrow>
        <h2 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 76,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: bone,
          margin: '24px 0 16px', maxWidth: 1200,
        }}>
          100% of ineligible spend caught.<br/>
          <em style={{
            color: amber, fontStyle: 'italic',
            fontVariationSettings: '"opsz" 144, "SOFT" 100', fontWeight: 300,
          }}>Before the AI is even called.</em>
        </h2>
        <p style={{
          fontFamily: fSans, fontSize: 18, lineHeight: 1.55, color: bone2,
          maxWidth: 820, margin: '0 0 56px',
        }}>
          ArchiveOne was pressure-tested against a synthetic corpus engineered to mirror a realistic
          worst-case Australian R&amp;DTI book. The deterministic classifier ran the full $511M in
          under a minute &mdash; setting the quality floor before a single AI call. The AI layer is
          reserved for the genuinely ambiguous cases, not the firehose.
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14,
        }}>
          {tiles.map((t, i) => (
            <div key={i} style={{
              padding: '32px 28px',
              background: t.accent ? 'rgba(225,162,58,0.06)' : ink,
              border: `1px solid ${t.accent ? amber : ruleStrong}`,
              borderRadius: 4,
              minHeight: 260,
              display: 'flex', flexDirection: 'column',
            }}>
              <MonoLabel color={t.accent ? amber : bone3} size={10}>{t.sub}</MonoLabel>
              <div style={{
                fontFamily: fSerif, fontWeight: 300,
                fontSize: t.k.length > 4 ? 56 : 72,
                lineHeight: 1, letterSpacing: '-0.03em',
                color: t.accent ? amber : bone, marginTop: 18,
              }}>{t.k}</div>
              <div style={{ flex: 1 }}/>
              <div style={{ height: 1, background: rule, margin: '20px 0 14px' }}/>
              <div style={{
                fontFamily: fSans, fontSize: 13, color: bone3, lineHeight: 1.5,
              }}>{t.detail}</div>
            </div>
          ))}
        </div>

        {/* Honest framing strip */}
        <div style={{
          marginTop: 32, padding: '20px 28px',
          background: ink, border: `1px dashed ${ruleStrong}`, borderRadius: 4,
          display: 'flex', gap: 28, alignItems: 'flex-start',
        }}>
          <div style={{ minWidth: 140 }}>
            <MonoLabel color={bone3} size={10}>Test conditions</MonoLabel>
          </div>
          <div style={{
            fontFamily: fSans, fontSize: 13, color: bone3, lineHeight: 1.6, flex: 1,
          }}>
            Corpus is synthetic, generated by a deterministic seed with ground-truth tags on every row.
            Classifier under test is the deterministic stub on the <span style={{ color: bone2, fontFamily: fMono, fontSize: 12 }}>chore/stress-test-480m</span> branch
            &mdash; not the production AI. Benchmark is run on every commit. Production-grade validation
            with paying consultancies follows in Q3 2026.
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Stat band: 85–95% ──────────────────────────────────────
function StatBand() {
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(225,162,58,0.05), transparent 70%)',
      }}/>
      <div style={{
        position: 'relative', maxWidth: 1320, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, alignItems: 'center',
      }}>
        <div>
          <Eyebrow>The payoff</Eyebrow>
          <div style={{
            fontFamily: fSerif, fontWeight: 300,
            fontSize: 180, lineHeight: 0.9, letterSpacing: '-0.04em',
            color: bone, marginTop: 28, whiteSpace: 'nowrap',
            display: 'flex', alignItems: 'baseline',
          }}>
            <span>85</span>
            <em style={{
              color: amber, fontStyle: 'italic',
              fontVariationSettings: '"opsz" 144, "SOFT" 100',
            }}>–95</em>
            <span style={{ color: amber, fontSize: 120 }}>%</span>
          </div>
        </div>
        <div>
          <div style={{
            fontFamily: fSerif, fontWeight: 300, fontSize: 48, lineHeight: 1.1,
            color: bone, letterSpacing: '-0.02em', marginBottom: 28,
          }}>
            Of consultant time, returned.
          </div>
          <p style={{
            fontFamily: fSans, fontSize: 17, lineHeight: 1.6, color: bone2, margin: 0,
          }}>
            ArchiveOne does the assembly. The consultant does the judgement.
            Quality does not depreciate &mdash; it improves. Every claim fully evidenced,
            every hypothesis prior-supported, every line of apportionment traceable.
          </p>
          <div style={{
            marginTop: 32, padding: '20px 24px',
            background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <MonoLabel color={bone3} size={10}>INDEPENDENT VALIDATION</MonoLabel>
              <div style={{ fontFamily: fSans, fontSize: 14, color: bone2, marginTop: 4 }}>
                Audit in progress · Q3 2026
              </div>
            </div>
            <Diamond size={9} filled={false}/>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Pricing strip ──────────────────────────────────────────
function Pricing() {
  const phases = [
    { p: 'PHASE 01', k: 'TRIAL', big: 'Free', unit: '30 days · full platform · no obligation',
      notes: ['Evidence capture, chain & assembly', 'Use the month to scope custom integrations'] },
    { p: 'PHASE 02', k: 'ONBOARDING', big: '$5,000', unit: 'one-time · non-discountable',
      notes: ['White-label client app deployed', 'Custom integrations configured', 'Consultancy environment live'] },
    { p: 'PHASE 03', k: 'SUBSCRIPTION', big: 'MAX($60K, $1.5K/claim)', unit: 'annual · whichever is greater',
      notes: ['Unlimited consultants & claimant entities', 'All chain, signing & export features', 'Annual settlement in arrears'], accent: true },
  ];
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <Eyebrow>Honest pricing</Eyebrow>
        <h2 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 76,
          lineHeight: 1.0, letterSpacing: '-0.025em', color: bone,
          margin: '24px 0 64px', maxWidth: 900,
        }}>
          A single page.<br/>
          <em style={{ color: bone2, fontStyle: 'italic', fontWeight: 300 }}>No add-ons.</em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {phases.map((ph, i) => (
            <div key={i} style={{
              padding: 32,
              background: ph.accent ? 'rgba(225,162,58,0.06)' : ink2,
              border: `1px solid ${ph.accent ? amber : ruleStrong}`,
              borderRadius: 4,
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18,
              }}>
                <MonoLabel color={bone4} size={10}>{ph.p}</MonoLabel>
                <MonoLabel color={ph.accent ? amber : bone3} size={10}>{ph.k}</MonoLabel>
              </div>
              <div style={{
                fontFamily: fSerif, fontWeight: 300,
                fontSize: ph.big.length > 12 ? 36 : 56, lineHeight: 1,
                color: bone, letterSpacing: '-0.025em', minHeight: 64,
              }}>
                {ph.big}
              </div>
              <div style={{
                fontFamily: fSans, fontSize: 13, color: bone3, marginTop: 10, marginBottom: 20,
              }}>{ph.unit}</div>
              <div style={{ height: 1, background: rule, marginBottom: 16 }}/>
              {ph.notes.map((n, j) => (
                <div key={j} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  fontFamily: fSans, fontSize: 13.5, color: bone2, lineHeight: 1.5,
                  marginBottom: 10,
                }}>
                  <Diamond size={5} style={{ marginTop: 7 }}/>
                  <span>{n}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Founder offer ──────────────────────────────────────────
function FounderOffer() {
  return (
    <section style={{
      borderBottom: `1px solid ${rule}`,
      padding: '120px 56px',
      background: 'linear-gradient(180deg, transparent 0%, rgba(225,162,58,0.04) 100%)',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <div>
          <Eyebrow>Founder cohort · limited release</Eyebrow>
          <h2 style={{
            fontFamily: fSerif, fontWeight: 300, fontSize: 96,
            lineHeight: 1.02, letterSpacing: '-0.035em', color: bone,
            margin: '24px 0 32px',
          }}>
            <em style={{
              color: amber, fontStyle: 'italic',
              fontVariationSettings: '"opsz" 144, "SOFT" 100',
            }}>50%</em>&nbsp;off.<br/>
            First 12 months.
          </h2>
          <p style={{
            fontFamily: fSans, fontSize: 18, lineHeight: 1.55, color: bone2, maxWidth: 540, margin: 0,
          }}>
            Reserved for the first <strong style={{ color: amber, fontWeight: 500 }}>20 consultancies</strong> to sign.
            Subscription drops to $30,000/yr or $750 per sealed claim, max-of, for the founding year.
            The $5,000 onboarding fee still applies.
          </p>
          <div style={{
            marginTop: 32, display: 'flex', alignItems: 'center', gap: 14,
            fontFamily: fMono, fontSize: 12, color: bone3, letterSpacing: '0.18em',
          }}>
            <Diamond size={7}/>
            Founder status · locked-in rate for life · direct line to engineering
          </div>
        </div>

        <SeatBoard taken={8}/>
      </div>
    </section>
  );
}

function SeatBoard({ taken }) {
  return (
    <div style={{
      padding: 36, background: ink2, border: `1px solid ${amber}`, borderRadius: 4,
      boxShadow: '0 30px 80px rgba(225,162,58,0.08)',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        marginBottom: 28,
      }}>
        <MonoLabel size={11}>Founder seats</MonoLabel>
        <MonoLabel size={11} color={bone3}>{taken} CLAIMED · {20 - taken} OPEN</MonoLabel>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {Array.from({ length: 20 }).map((_, i) => {
          const isTaken = i < taken;
          return (
            <div key={i} style={{
              aspectRatio: '1 / 1',
              border: `1px solid ${isTaken ? amber : ruleStrong}`,
              background: isTaken ? 'rgba(225,162,58,0.18)' : ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: fMono, fontSize: 13,
              color: isTaken ? amber : bone4, letterSpacing: '0.08em',
            }}>
              {String(i + 1).padStart(2, '0')}
            </div>
          );
        })}
      </div>
      <div style={{
        marginTop: 28, paddingTop: 20, borderTop: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      }}>
        <div>
          <MonoLabel color={bone3} size={10}>Founder price</MonoLabel>
          <div style={{
            fontFamily: fSerif, fontSize: 42, color: bone, marginTop: 6,
            letterSpacing: '-0.025em', fontWeight: 300,
          }}>
            $30,000<span style={{ fontFamily: fMono, fontSize: 13, color: bone3 }}> /yr</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <MonoLabel color={bone3} size={10}>Or · per claim</MonoLabel>
          <div style={{
            fontFamily: fSerif, fontSize: 42, color: bone, marginTop: 6,
            letterSpacing: '-0.025em', fontWeight: 300,
          }}>
            $750<span style={{ fontFamily: fMono, fontSize: 13, color: bone3 }}> /claim</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── FAQ ────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(0);
  const items = [
    { q: 'Where does the data physically live?', a: 'Two Australian availability zones — Sydney (AZ-1) and Melbourne (AZ-2). All compute, storage and key material is in-country. ArchiveOne is structured to be Cloud Act-immune.' },
    { q: 'What happens to the file if I stop subscribing?', a: 'The file belongs to the claimant company, not to us and not to the consultancy. You can export a sealed, signed bundle of every artifact, hash and chain block at any time — it remains verifiable offline, independent of ArchiveOne.' },
    { q: 'Can the consultant move a client to another consultancy?', a: 'Only the claimant can transfer the file. The consultant has READ, WRITE and EXPORT under delegation. TRANSFER, REVOKE and DELETE are retained by the claimant.' },
    { q: 'How does the chain prove contemporaneity?', a: 'Every artifact is hashed with SHA-256 at the moment of capture, sealed under an AES-256-GCM data key, and committed as a block in the claim chain. The chain is immutable by construction — a sealed claim cannot be quietly edited after sign-off.' },
    { q: 'Why is there a $5,000 onboarding fee?', a: 'It funds the white-label deployment and any custom integrations (Xero/MYOB/SSO/identity). The 30-day trial is the time to scope those integrations; onboarding configures and ships them. It is non-discountable.' },
    { q: 'What about professional indemnity?', a: 'ArchiveOne is currently the only product on the market that meaningfully reduces a consultancy\u2019s PI exposure on R&DTI work. Premiums are rising 28% YoY; immutable contemporaneous evidence is the only hedge most carriers will price against.' },
  ];
  return (
    <section style={{ borderBottom: `1px solid ${rule}`, padding: '120px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: 80 }}>
        <div>
          <Eyebrow>Frequently asked</Eyebrow>
          <h2 style={{
            fontFamily: fSerif, fontWeight: 300, fontSize: 60,
            lineHeight: 1.0, letterSpacing: '-0.025em', color: bone, margin: '24px 0 0',
          }}>
            Plain answers.
          </h2>
          <div style={{
            marginTop: 32, padding: 24, background: ink2,
            border: `1px solid ${ruleStrong}`, borderRadius: 4,
          }}>
            <MonoLabel size={10} color={bone3}>Not here?</MonoLabel>
            <div style={{
              fontFamily: fSans, fontSize: 14, color: bone2, marginTop: 10, lineHeight: 1.5,
            }}>
              Email <a href="#" style={{ color: amber, textDecoration: 'none' }}>founders@archiveone.ai</a> — a real person, a real reply.
            </div>
          </div>
        </div>

        <div>
          {items.map((it, i) => (
            <div key={i}
                 onClick={() => setOpen(open === i ? -1 : i)}
                 style={{
                   padding: '24px 4px', borderBottom: `1px solid ${rule}`, cursor: 'pointer',
                 }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24,
              }}>
                <span style={{
                  fontFamily: fSerif, fontSize: 24, color: bone, fontWeight: 400,
                  letterSpacing: '-0.01em', lineHeight: 1.3,
                }}>{it.q}</span>
                <span style={{
                  fontFamily: fMono, fontSize: 11, color: amber, letterSpacing: '0.2em',
                  textTransform: 'uppercase', whiteSpace: 'nowrap',
                }}>
                  {open === i ? '— close' : '+ open'}
                </span>
              </div>
              {open === i && (
                <p style={{
                  fontFamily: fSans, fontSize: 16, lineHeight: 1.6, color: bone2,
                  margin: '14px 0 0', maxWidth: 720,
                }}>{it.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ padding: '80px 56px 40px', background: ink }}>
      <div style={{
        maxWidth: 1320, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40,
        paddingBottom: 60, borderBottom: `1px solid ${rule}`,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <Diamond size={11}/>
            <span style={{ fontFamily: fSerif, fontWeight: 600, fontSize: 22, color: bone }}>ArchiveOne</span>
          </div>
          <p style={{
            fontFamily: fSans, fontSize: 14, color: bone3, lineHeight: 1.55, maxWidth: 360, margin: 0,
          }}>
            Sovereign R&amp;DTI evidence infrastructure. A product of Omniscient AI Pty Ltd.
            Built on the Mornington Peninsula.
          </p>
        </div>
        {[
          ['Product', ['Platform', 'Pricing', 'Security', 'Integrations']],
          ['Company', ['Founders', 'Insights', 'Careers', 'Contact']],
          ['Legal',   ['Sovereignty', 'Privacy', 'Terms', 'IRAP statement']],
        ].map(([title, items], i) => (
          <div key={i}>
            <MonoLabel size={10} color={bone3}>{title}</MonoLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
              {items.map((l, j) => (
                <a key={j} href="#" style={{
                  fontFamily: fSans, fontSize: 14, color: bone2, textDecoration: 'none',
                }}>{l}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 1320, margin: '40px auto 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: fMono, fontSize: 11, color: bone4, letterSpacing: '0.14em',
      }}>
        <span>OMNISCIENT AI PTY LTD · ABN 12 345 678 901 · MORNINGTON PENINSULA</span>
        <span>BLOCK #00184_2A · 0x7f3a…c4e1</span>
      </div>
    </footer>
  );
}

// ── App ────────────────────────────────────────────────────
function App() {
  return (
    <div style={{
      background: ink, color: bone, minHeight: '100vh',
      fontFamily: fSans,
    }}>
      <Nav/>
      <Hero/>
      <Shift/>
      <HowItWorks/>
      <Promises/>
      <StatBand/>
      <Benchmark/>
      <Pricing/>
      <FounderOffer/>
      <FAQ/>
      <Footer/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
