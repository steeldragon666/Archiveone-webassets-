// platform-app.jsx — ArchiveOne platform/economics composition

const PSCENES = [
  { start:  0.0, end:  7.5,  stage: 'COLD OPEN',  stageLabel: 'YOUR FILE · YOUR KEYS',  render: <PScene1ColdOpen/>,    showScene: false, showBrand: true,  block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start:  7.5, end: 13.0,  stage: 'TITLE',      stageLabel: 'THE PLATFORM',           render: <PScene2Title/>,       showScene: false, showBrand: false, block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 13.0, end: 22.0,  stage: 'STAGE 01',   stageLabel: 'SOVEREIGN',              render: <PScene3Sovereign/>,                                     block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 22.0, end: 31.0,  stage: 'STAGE 02',   stageLabel: 'ENCRYPTED',              render: <PScene4Encrypted/>,                                     block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 31.0, end: 40.0,  stage: 'STAGE 03',   stageLabel: 'OWNED',                  render: <PScene5Owned/>,                                         block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 40.0, end: 47.0,  stage: 'STAGE 04',   stageLabel: 'EXPORTABLE',             render: <PScene6Export/>,                                        block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 47.0, end: 60.0,  stage: 'STAGE 05',   stageLabel: 'PRICING · TRIAL · ONBOARDING', render: <PScene7Pricing/>,                                  block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 60.0, end: 69.0,  stage: 'STAGE 06',   stageLabel: 'CLIENT APP',             render: <PScene8ClientApp/>,                                     block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 69.0, end: 80.0,  stage: 'STAGE 07',   stageLabel: 'ECONOMICS',              render: <PScene9Economics/>,                                     block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 80.0, end: 89.0,  stage: 'OFFER',      stageLabel: 'FOUNDER COHORT · 50% OFF · 20 SEATS', render: <PScene10Offer/>,                            block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 89.0, end: 99.0,  stage: 'PHASE 2',    stageLabel: 'FOUNDATION ACCESS · CLAIM FINANCING', render: <PScene11Foundation/>,                       block: '#00184_2B', hash: '0xe9c4…d2a7' },
  { start: 99.0, end:106.0,  stage: 'END CARD',   stageLabel: 'OMNISCIENT AI',          render: <PScene11End/>,        showScene: false,                  block: '#00184_2B', hash: '0xe9c4…d2a7' },
];

function PScreenLabelUpdater() {
  const t = useTime();
  React.useEffect(() => {
    const root = document.getElementById('video-root');
    if (root) {
      const sec = Math.floor(t);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      const scene = PSCENES.find(s => t >= s.start && t < s.end);
      const label = `${mm}:${ss} · ${scene ? scene.stage + ' · ' + scene.stageLabel : ''}`;
      root.setAttribute('data-screen-label', label);
    }
  }, [Math.floor(t)]);
  return null;
}

function PChromeManager() {
  const t = useTime();
  let active = null;
  for (const s of PSCENES) {
    if (t >= s.start && t <= s.end) { active = s; break; }
  }
  if (!active) return null;
  return (
    <CSChrome
      stage={active.stage}
      title={active.stageLabel}
      block={active.block || '#00184_2B'}
      hash={active.hash || '0xe9c4…d2a7'}
      showBrand={active.showBrand !== false}
      showScene={active.showScene !== false}
    />
  );
}

function PApp() {
  return (
    <div id="video-root" data-screen-label="00:00 · COLD OPEN" style={{ position: 'absolute', inset: 0 }}>
      <Stage width={1920} height={1080} duration={106} background={csInk} persistKey="archiveone-platform">
        <CSBackdrop />

        {PSCENES.map((s, i) => (
          <Sprite key={i} start={s.start} end={s.end}>
            {s.render}
          </Sprite>
        ))}

        <PChromeManager />
        <PScreenLabelUpdater />
      </Stage>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<PApp />);
