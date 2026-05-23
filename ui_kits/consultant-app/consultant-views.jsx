// consultant-views.jsx — view-level components for the consultant app.

// ── DASHBOARD VIEW ──────────────────────────────────────────
function DashboardView() {
  return (
    <div style={{ padding: 28, color: bone, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 26 }}>
        <div>
          <MonoLabel size={10} color={bone3} tracking="0.22em">Dashboard · FY26</MonoLabel>
          <h1 style={{
            fontFamily: fSerif, fontWeight: 300, fontSize: 44, lineHeight: 1.0,
            letterSpacing: '-0.025em', color: bone, margin: '10px 0 0',
          }}>
            Good morning, Anna.
          </h1>
          <p style={{ fontFamily: fSans, fontSize: 15, color: bone3, margin: '8px 0 0' }}>
            Three signals overnight. Two claims need your judgement today.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{
            padding: '10px 18px', background: 'transparent', color: bone,
            border: `1px solid ${ruleStrong}`, borderRadius: 3,
            fontFamily: fMono, fontSize: 11, letterSpacing: '0.18em', cursor: 'pointer',
          }}>+ Import client</button>
          <button style={{
            padding: '10px 18px', background: amber, color: ink, border: 'none', borderRadius: 3,
            fontFamily: fMono, fontSize: 11, letterSpacing: '0.18em', cursor: 'pointer', fontWeight: 600,
          }}>+ New claim</button>
        </div>
      </div>

      {/* KPI tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 22 }}>
        <KPI k="ACTIVE CLAIMS"    big="14"     sub="across 11 entities" trend="+3 vs last FY"/>
        <KPI k="EVIDENCE INDEXED" big="2,847"  sub="artifacts this FY"  trend="↑ 38%"/>
        <KPI k="AT-RISK"          big="2"      sub="needs your judgement" tone="rust" trend="−1 since yesterday"/>
        <KPI k="CHAIN COVERAGE"   big="94"     suffix="%" sub="of FY26 claims" tone="amber" trend="+11pts YoY"/>
      </div>

      {/* Two column: claims + watch */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        <ClaimsPanel/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <WatchPanel/>
          <ChainPanel/>
        </div>
      </div>
    </div>
  );
}

function KPI({ k, big, suffix, sub, trend, tone }) {
  const color = tone === 'rust' ? rust : tone === 'amber' ? amber : bone;
  return (
    <div style={{
      padding: '18px 20px', background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
    }}>
      <MonoLabel size={9.5} color={bone3} tracking="0.2em">{k}</MonoLabel>
      <div style={{
        fontFamily: fSerif, fontWeight: 300, fontSize: 48, lineHeight: 1,
        letterSpacing: '-0.025em', color, marginTop: 14,
        display: 'flex', alignItems: 'baseline', gap: 4,
      }}>
        {big}
        {suffix && <span style={{ fontSize: 28, color: amber }}>{suffix}</span>}
      </div>
      <div style={{ fontFamily: fSans, fontSize: 12, color: bone3, marginTop: 8 }}>{sub}</div>
      <div style={{
        marginTop: 10, paddingTop: 8, borderTop: `1px solid ${rule}`,
        fontFamily: fMono, fontSize: 9, color: bone4, letterSpacing: '0.14em',
      }}>{trend}</div>
    </div>
  );
}

function ClaimsPanel() {
  const claims = [
    { id: 'VANT-7',  client: 'Vantage Industries',   stage: 'STAGE 04 · APPORTION',  status: 'review',     value: '$2.42M', evidence: 47, gap: false },
    { id: 'BORE-2',  client: 'Borealis Bio',         stage: 'STAGE 03 · ASSEMBLE',   status: 'drafting',   value: '$1.18M', evidence: 28, gap: true  },
    { id: 'LYRA-1',  client: 'Lyra Compute',         stage: 'STAGE 02 · STAMP',      status: 'drafting',   value: '$ 840K', evidence: 19, gap: false },
    { id: 'GQHC-1',  client: 'GQHC Materials',       stage: 'STAGE 06 · SEAL',       status: 'sealed',     value: '$3.16M', evidence: 92, gap: false },
    { id: 'OREN-1',  client: 'Oren Robotics',        stage: 'STAGE 04 · APPORTION',  status: 'flagged',    value: '$ 610K', evidence: 22, gap: true  },
    { id: 'ARI-3',   client: 'Aristocrat (sub-entity)', stage: 'STAGE 06 · SEAL',    status: 'chain-lock', value: '$5.04M', evidence: 142,gap: false },
  ];
  return (
    <div style={{
      background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4, overflow: 'hidden',
    }}>
      <div style={{
        padding: '16px 20px', borderBottom: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Diamond size={8}/>
          <span style={{ fontFamily: fSerif, fontSize: 18, color: bone, fontWeight: 500 }}>
            Active claims
          </span>
          <MonoLabel size={10} color={bone3}>· FY26 BOOK</MonoLabel>
        </div>
        <div style={{ display: 'flex', gap: 8, fontFamily: fMono, fontSize: 10.5, color: bone3, letterSpacing: '0.14em' }}>
          <span style={{ color: bone }}>ALL</span><span>·</span><span>DRAFTING</span><span>·</span><span>REVIEW</span><span>·</span><span>SEALED</span>
        </div>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: '90px 1fr 200px 130px 80px 110px',
        padding: '10px 20px', borderBottom: `1px solid ${rule}`,
        fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.16em',
      }}>
        <span>ID</span><span>CLIENT</span><span>STAGE</span><span>STATUS</span><span style={{ textAlign: 'right' }}>EVID</span><span style={{ textAlign: 'right' }}>VALUE</span>
      </div>
      {claims.map((c, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '90px 1fr 200px 130px 80px 110px',
          padding: '14px 20px',
          borderBottom: i < claims.length - 1 ? `1px solid ${rule}` : 'none',
          alignItems: 'center', cursor: 'pointer',
          background: i === 0 ? 'rgba(225,162,58,0.04)' : 'transparent',
        }}>
          <span style={{ fontFamily: fMono, fontSize: 12, color: amber, letterSpacing: '0.06em' }}>
            {c.id}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: fSans, fontSize: 14, color: bone, fontWeight: 500 }}>{c.client}</span>
            {c.gap && (
              <span title="Evidence gap" style={{ width: 6, height: 6, borderRadius: '50%', background: rust, boxShadow: `0 0 8px ${rust}` }}/>
            )}
          </div>
          <span style={{ fontFamily: fMono, fontSize: 11, color: bone3, letterSpacing: '0.12em' }}>
            {c.stage}
          </span>
          <span><StatusPill kind={c.status}/></span>
          <span style={{ fontFamily: fMono, fontSize: 12, color: bone2, textAlign: 'right' }}>{c.evidence}</span>
          <span style={{ fontFamily: fMono, fontSize: 13, color: bone, textAlign: 'right', letterSpacing: '0.04em' }}>{c.value}</span>
        </div>
      ))}
    </div>
  );
}

function WatchPanel() {
  const signals = [
    { src: 'ATO',         tag: 'TAXPAYER ALERT', code: 'TA 2026/03', title: 'Software development eligibility — new evidence standard', exposure: 3, when: '14:01' },
    { src: 'AUSINDUSTRY', tag: 'GUIDANCE',       code: 'GN 26-04',   title: 'Updated guidance — supporting activities', exposure: 1, when: '09:42' },
    { src: 'AAT',         tag: 'DECISION',       code: '[2026] AATA 412', title: 'Body by Michael — doctrine extended', exposure: 2, when: '08:15' },
  ];
  return (
    <div style={{
      background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
    }}>
      <div style={{ padding: '14px 18px', borderBottom: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Diamond size={7}/>
          <span style={{ fontFamily: fSerif, fontSize: 16, color: bone, fontWeight: 500 }}>Watch</span>
        </div>
        <MonoLabel size={9} color={bone3}>TODAY · 3 SIGNALS</MonoLabel>
      </div>
      {signals.map((s, i) => (
        <div key={i} style={{
          padding: '14px 18px', borderBottom: i < signals.length - 1 ? `1px solid ${rule}` : 'none',
          background: s.exposure >= 3 ? 'rgba(225,162,58,0.04)' : 'transparent',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <MonoLabel size={10}>{s.src}</MonoLabel>
            <span style={{ fontFamily: fMono, fontSize: 9.5, color: bone4, letterSpacing: '0.14em' }}>{s.when}</span>
          </div>
          <div style={{ fontFamily: fMono, fontSize: 9.5, color: bone4, letterSpacing: '0.14em', marginBottom: 4 }}>
            {s.tag} · <span style={{ color: bone3 }}>{s.code}</span>
          </div>
          <div style={{ fontFamily: fSans, fontSize: 13.5, color: bone, lineHeight: 1.4 }}>
            {s.title}
          </div>
          {s.exposure > 0 && (
            <div style={{
              marginTop: 10, padding: '4px 8px',
              border: `1px solid ${s.exposure >= 3 ? amber : ruleStrong}`,
              background: s.exposure >= 3 ? 'rgba(225,162,58,0.08)' : 'transparent',
              fontFamily: fMono, fontSize: 10, color: s.exposure >= 3 ? amber : bone2,
              letterSpacing: '0.12em', display: 'inline-block',
            }}>{s.exposure} CLAIM{s.exposure > 1 ? 'S' : ''} EXPOSED</div>
          )}
        </div>
      ))}
    </div>
  );
}

function ChainPanel() {
  const blocks = [
    { id: '00184_3F', kind: 'WHITEBOARD', when: '14:01', claim: 'VANT-7' },
    { id: '00184_3E', kind: 'VOICE NOTE', when: '13:48', claim: 'VANT-7' },
    { id: '00184_3D', kind: 'CALC',       when: '12:22', claim: 'BORE-2' },
    { id: '00184_3C', kind: 'LAB BOOK',   when: '11:15', claim: 'LYRA-1' },
  ];
  return (
    <div style={{ background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4 }}>
      <div style={{ padding: '14px 18px', borderBottom: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Diamond size={7}/>
          <span style={{ fontFamily: fSerif, fontSize: 16, color: bone, fontWeight: 500 }}>Recent chain blocks</span>
        </div>
        <MonoLabel size={9} color={bone3}>HEIGHT · 3,247</MonoLabel>
      </div>
      {blocks.map((b, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '110px 1fr 70px',
          padding: '12px 18px', alignItems: 'center', gap: 12,
          borderBottom: i < blocks.length - 1 ? `1px solid ${rule}` : 'none',
        }}>
          <span style={{ fontFamily: fMono, fontSize: 11.5, color: amber, letterSpacing: '0.08em' }}>#{b.id}</span>
          <div>
            <div style={{ fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.16em' }}>{b.kind}</div>
            <div style={{ fontFamily: fMono, fontSize: 10.5, color: bone, letterSpacing: '0.04em', marginTop: 2 }}>{b.claim}</div>
          </div>
          <span style={{ fontFamily: fMono, fontSize: 10.5, color: bone3, textAlign: 'right' }}>{b.when}</span>
        </div>
      ))}
    </div>
  );
}

// ── WIZARD VIEW (active claim) ──────────────────────────────
function WizardView() {
  const [step, setStep] = useState(3); // 0-indexed; on APPORTION
  const steps = [
    { k: 'PROFILE',       q: 'What does the business do?',                                  done: true },
    { k: 'HYPOTHESES',    q: 'What did you set out to learn?',                              done: true },
    { k: 'ACTIVITIES',    q: 'Which work is Core? Which is Supporting?',                    done: true },
    { k: 'APPORTIONMENT', q: 'How does the ledger map to the activities?',                  done: false, active: true },
    { k: 'EVIDENCE',      q: 'Where did the work happen, and what proves it?',              done: false },
    { k: 'REVIEW',        q: 'Anything to flag before sign-off?',                           done: false },
  ];
  return (
    <div style={{ height: '100%', overflow: 'auto', padding: 28 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MonoLabel size={10} color={amber}>VANT-7 · FY26</MonoLabel>
            <span style={{ width: 24, height: 1, background: ruleStrong }}/>
            <MonoLabel size={10} color={bone3}>VANTAGE INDUSTRIES</MonoLabel>
            <StatusPill kind="review"/>
          </div>
          <h1 style={{
            fontFamily: fSerif, fontWeight: 300, fontSize: 38, lineHeight: 1,
            letterSpacing: '-0.025em', color: bone, margin: '14px 0 0',
          }}>
            Hi-temp alloy phase-stability program
          </h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{
            padding: '9px 14px', background: 'transparent', color: bone2,
            border: `1px solid ${ruleStrong}`, borderRadius: 3, cursor: 'pointer',
            fontFamily: fMono, fontSize: 11, letterSpacing: '0.16em',
          }}>Export draft</button>
          <button style={{
            padding: '9px 14px', background: amber, color: ink, border: 'none', borderRadius: 3,
            fontFamily: fMono, fontSize: 11, letterSpacing: '0.16em', cursor: 'pointer', fontWeight: 600,
          }}>Sign &amp; seal</button>
        </div>
      </div>

      {/* Step rail */}
      <div style={{
        background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4,
        padding: '18px 22px', marginBottom: 18,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <MonoLabel size={10} color={bone3}>WIZARD · STEP {String(step+1).padStart(2,'0')} / 06</MonoLabel>
          <MonoLabel size={10} color={bone3}>{steps.filter(s=>s.done).length} OF 6 COMPLETE</MonoLabel>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: s.done ? amber : i === step ? amberSoft : rule,
            }}/>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', marginTop: 12, gap: 12 }}>
          {steps.map((s, i) => (
            <button key={i} onClick={() => setStep(i)} style={{
              background: 'transparent', border: 'none', cursor: 'pointer',
              padding: 0, textAlign: 'left',
            }}>
              <div style={{
                fontFamily: fMono, fontSize: 10, letterSpacing: '0.16em',
                color: i === step ? amber : s.done ? bone2 : bone4,
              }}>
                {String(i + 1).padStart(2, '0')} · {s.k}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main wizard pane */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        <ApportionmentStep/>
        <EvidenceStreamPanel/>
      </div>
    </div>
  );
}

function ApportionmentStep() {
  const ledger = [
    { date: '14 OCT', vendor: 'PAYROLL · CORE TEAM',    amt: '$48,200', cat: 'WAGES',      assigned: 'CORE · Vantage-7' },
    { date: '22 OCT', vendor: 'BLUESCOPE LABS',         amt: '$11,750', cat: 'CONTRACTOR', assigned: 'SUPPORT · External lab' },
    { date: '03 NOV', vendor: 'CSIRO · TEST SUITE',     amt: '$ 6,400', cat: 'CONTRACTOR', assigned: 'SUPPORT · External lab' },
    { date: '12 NOV', vendor: 'PAYROLL · CORE TEAM',    amt: '$48,200', cat: 'WAGES',      assigned: 'CORE · Vantage-7' },
    { date: '28 NOV', vendor: 'AGILENT · METROLOGY',    amt: '$ 9,150', cat: 'OVERHEAD',   assigned: 'SUPPORT · Compute' },
    { date: '04 DEC', vendor: 'PAYROLL · CORE TEAM',    amt: '$48,200', cat: 'WAGES',      assigned: null, suggestion: 'CORE · Vantage-7' },
    { date: '15 DEC', vendor: 'AWS · COMPUTE',          amt: '$ 4,820', cat: 'OVERHEAD',   assigned: 'SUPPORT · Compute' },
  ];
  return (
    <div style={{ background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4 }}>
      <div style={{ padding: '18px 22px', borderBottom: `1px solid ${rule}` }}>
        <MonoLabel size={11}>STEP 04 · APPORTIONMENT</MonoLabel>
        <div style={{
          fontFamily: fSerif, fontWeight: 400, fontSize: 24, lineHeight: 1.25,
          letterSpacing: '-0.01em', color: bone, margin: '10px 0 0',
        }}>
          How does the ledger map to the activities?
        </div>
        <div style={{ fontFamily: fSans, fontSize: 13.5, color: bone3, marginTop: 8 }}>
          ArchiveOne has matched 6 of 7 lines automatically. Review and confirm the last one.
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '70px 1fr 100px 220px',
        padding: '10px 20px', borderBottom: `1px solid ${rule}`, gap: 20,
        fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.16em',
      }}>
        <span>DATE</span><span>VENDOR</span><span style={{ textAlign: 'right' }}>AMOUNT</span><span>ACTIVITY</span>
      </div>

      {ledger.map((l, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '70px 1fr 100px 220px',
          padding: '12px 20px', alignItems: 'center', gap: 20,
          borderBottom: i < ledger.length - 1 ? `1px solid ${rule}` : 'none',
          background: l.suggestion ? 'rgba(225,162,58,0.05)' : 'transparent',
        }}>
          <span style={{ fontFamily: fMono, fontSize: 11, color: bone3, letterSpacing: '0.06em' }}>{l.date}</span>
          <span style={{ fontFamily: fSans, fontSize: 13, color: bone }}>{l.vendor}</span>
          <span style={{ fontFamily: fMono, fontSize: 12, color: amber, textAlign: 'right' }}>{l.amt}</span>
          {l.suggestion ? (
            <div style={{
              padding: '5px 10px',
              border: `1px dashed ${amber}`, borderRadius: 3,
              fontFamily: fMono, fontSize: 10, color: amber, letterSpacing: '0.1em',
              display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between',
            }}>
              <span>SUGGEST: {l.suggestion}</span>
              <Check size={12}/>
            </div>
          ) : (
            <span style={{ fontFamily: fMono, fontSize: 10.5, color: bone2, letterSpacing: '0.1em' }}>{l.assigned}</span>
          )}
        </div>
      ))}

      <div style={{
        padding: '18px 22px', borderTop: `1px solid ${ruleStrong}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
      }}>
        {[
          ['CORE · Vantage-7 synthesis',    '$144,600', 60],
          ['SUPPORT · External lab work',   '$ 18,150', 24],
          ['SUPPORT · Compute & metrology', '$ 13,970', 16],
        ].map(([k, v, pct], i) => (
          <div key={i}>
            <div style={{ fontFamily: fMono, fontSize: 10, color: amber, letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: fSerif, fontSize: 26, color: bone, marginTop: 6, letterSpacing: '-0.02em', fontWeight: 300 }}>{v}</div>
            <div style={{
              marginTop: 8, height: 3, background: rule, borderRadius: 2, overflow: 'hidden',
            }}>
              <div style={{ width: `${pct}%`, height: '100%', background: amber }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EvidenceStreamPanel() {
  const items = [
    { kind: 'PHOTO',      name: 'whiteboard_n7.jpg',  when: '14:23:07', block: '#00184_2A', size: '4.2 MB' },
    { kind: 'VOICE',      name: 'standup_0:34.m4a',   when: '14:25:21', block: '#00184_2B', size: '518 KB' },
    { kind: 'LAB BOOK',   name: 'lab_book_p47.jpg',   when: '14:31:09', block: '#00184_2C', size: '3.1 MB' },
    { kind: 'CALC',       name: 'calc_n7.png',        when: '14:38:44', block: '#00184_2D', size: '208 KB' },
    { kind: 'PHOTO',      name: 'plate_post_cycle.jpg', when: '15:14:02', block: '#00184_2E', size: '5.8 MB' },
  ];
  return (
    <div style={{ background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4 }}>
      <div style={{ padding: '14px 18px', borderBottom: `1px solid ${rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Diamond size={7}/>
          <span style={{ fontFamily: fSerif, fontSize: 16, color: bone, fontWeight: 500 }}>Evidence stream</span>
        </div>
        <MonoLabel size={9} color={bone3}>47 ARTIFACTS</MonoLabel>
      </div>
      {items.map((it, i) => (
        <div key={i} style={{
          padding: '12px 18px', borderBottom: i < items.length - 1 ? `1px solid ${rule}` : 'none',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4,
          }}>
            <Diamond size={5}/>
            <MonoLabel size={9} color={amber}>{it.kind}</MonoLabel>
            <span style={{ marginLeft: 'auto', fontFamily: fMono, fontSize: 9, color: bone4, letterSpacing: '0.14em' }}>{it.when}</span>
          </div>
          <div style={{ fontFamily: fMono, fontSize: 11.5, color: bone, marginLeft: 13 }}>
            {it.name}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginLeft: 13, marginTop: 4 }}>
            <span style={{ fontFamily: fMono, fontSize: 9.5, color: amber, letterSpacing: '0.06em' }}>{it.block}</span>
            <span style={{ fontFamily: fMono, fontSize: 9.5, color: bone4 }}>{it.size}</span>
          </div>
        </div>
      ))}
      <div style={{
        padding: '12px 18px', borderTop: `1px solid ${rule}`,
        display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center',
        fontFamily: fMono, fontSize: 10, color: amber, letterSpacing: '0.18em',
        cursor: 'pointer',
      }}>
        + REQUEST EVIDENCE FROM CLAIMANT
      </div>
    </div>
  );
}

// ── WATCH VIEW ─────────────────────────────────────────────
function WatchView() {
  const signals = [
    { src: 'ATO',         tag: 'TAXPAYER ALERT', code: 'TA 2026/03',       title: 'Software development eligibility — new evidence standard',  exposure: 3, when: '14:01 AEST' },
    { src: 'AUSINDUSTRY', tag: 'GUIDANCE',       code: 'GN 26-04',         title: 'Updated guidance — supporting activities determination',     exposure: 1, when: '09:42 AEST' },
    { src: 'AAT',         tag: 'DECISION',       code: '[2026] AATA 412',  title: 'Body by Michael — duty-of-care doctrine extended',           exposure: 2, when: '08:15 AEST' },
    { src: 'FCA',         tag: 'JUDGMENT',       code: '[2026] FCA 287',   title: 'GQHC v. Innovation — apportionment standard',                exposure: 0, when: '07:50 AEST' },
    { src: 'AUSINDUSTRY', tag: 'ANNOUNCEMENT',   code: '—',                title: 'Examination targeting — biotech & clean energy uplift',     exposure: 5, when: '06:30 AEST' },
  ];
  return (
    <div style={{ padding: 28, height: '100%', overflow: 'auto' }}>
      <div style={{ marginBottom: 28 }}>
        <MonoLabel size={10} color={bone3}>WATCH · DAILY SIGNAL SCAN</MonoLabel>
        <h1 style={{
          fontFamily: fSerif, fontWeight: 300, fontSize: 44, lineHeight: 1,
          letterSpacing: '-0.025em', color: bone, margin: '10px 0 0',
        }}>
          Three signals ranked by <em style={{ color: amber, fontStyle: 'italic' }}>your</em> exposure.
        </h1>
      </div>

      <div style={{ background: ink2, border: `1px solid ${ruleStrong}`, borderRadius: 4 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '110px 170px 1fr 130px 110px',
          padding: '12px 22px', borderBottom: `1px solid ${ruleStrong}`,
          fontFamily: fMono, fontSize: 10, color: bone3, letterSpacing: '0.18em',
        }}>
          <span>SOURCE</span><span>REFERENCE</span><span>HEADLINE</span><span>EXPOSURE</span><span>INGESTED</span>
        </div>
        {signals.map((s, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '110px 170px 1fr 130px 110px',
            padding: '18px 22px', alignItems: 'center', gap: 14,
            borderBottom: i < signals.length - 1 ? `1px solid ${rule}` : 'none',
            background: s.exposure >= 3 ? 'rgba(225,162,58,0.04)' : 'transparent',
          }}>
            <MonoLabel size={12}>{s.src}</MonoLabel>
            <div>
              <div style={{ fontFamily: fMono, fontSize: 9.5, color: bone4, letterSpacing: '0.14em' }}>{s.tag}</div>
              <div style={{ fontFamily: fMono, fontSize: 11.5, color: bone2, marginTop: 3 }}>{s.code}</div>
            </div>
            <span style={{ fontFamily: fSerif, fontSize: 20, color: bone, letterSpacing: '-0.005em' }}>
              {s.title}
            </span>
            <div>
              {s.exposure > 0 ? (
                <span style={{
                  padding: '4px 10px',
                  border: `1px solid ${s.exposure >= 3 ? amber : ruleStrong}`,
                  background: s.exposure >= 3 ? 'rgba(225,162,58,0.1)' : 'transparent',
                  fontFamily: fMono, fontSize: 10.5, color: s.exposure >= 3 ? amber : bone2,
                  letterSpacing: '0.1em',
                }}>{s.exposure} CLAIM{s.exposure > 1 ? 'S' : ''}</span>
              ) : (
                <span style={{ fontFamily: fMono, fontSize: 11, color: bone4 }}>—</span>
              )}
            </div>
            <span style={{ fontFamily: fMono, fontSize: 11, color: bone3, letterSpacing: '0.08em' }}>{s.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { DashboardView, WizardView, WatchView });
