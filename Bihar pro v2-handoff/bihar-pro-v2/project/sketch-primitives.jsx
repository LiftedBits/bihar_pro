// Shared sketch/wireframe primitives — motifs, notes, arrows, ornaments.
// All SVG kept SIMPLE (lines, circles, diamonds) — nothing pictorial.

// Simple ornamental diamond row — our stand-in "motif"
const Ornament = ({ kind = "diamond", size = 10, color }) => {
  const c = color || 'var(--wf-gold)';
  if (kind === "diamond") {
    return (
      <svg width={size} height={size} viewBox="0 0 10 10" style={{color:c}}>
        <path d="M5 1 L9 5 L5 9 L1 5 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle cx="5" cy="5" r="1" fill="currentColor"/>
      </svg>
    );
  }
  if (kind === "lotus") {
    return (
      <svg width={size*1.6} height={size} viewBox="0 0 16 10" style={{color:c}}>
        <path d="M1 8 Q4 2 8 2 Q12 2 15 8" fill="none" stroke="currentColor" strokeWidth="1"/>
        <path d="M4 8 Q5 4 8 4 Q11 4 12 8" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle cx="8" cy="8" r="1" fill="currentColor"/>
      </svg>
    );
  }
  if (kind === "fish") {
    return (
      <svg width={size*1.8} height={size} viewBox="0 0 18 10" style={{color:c}}>
        <path d="M2 5 Q5 1 11 5 Q5 9 2 5 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
        <path d="M11 5 L15 2 L15 8 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle cx="5" cy="5" r="0.8" fill="currentColor"/>
      </svg>
    );
  }
  if (kind === "sun") {
    return (
      <svg width={size*1.4} height={size*1.4} viewBox="0 0 14 14" style={{color:c}}>
        <circle cx="7" cy="7" r="2.5" fill="none" stroke="currentColor" strokeWidth="1"/>
        {[0,45,90,135,180,225,270,315].map(a => (
          <line key={a} x1="7" y1="7" x2={7 + Math.cos(a*Math.PI/180)*5.5} y2={7 + Math.sin(a*Math.PI/180)*5.5}
                stroke="currentColor" strokeWidth="0.8"/>
        ))}
      </svg>
    );
  }
  if (kind === "kolam") {
    // Corner flourish — quarter of a mandala
    return (
      <svg width={size*2} height={size*2} viewBox="0 0 20 20" style={{color:c}}>
        <path d="M0 0 Q10 2 12 10 Q10 12 2 10 Q4 4 0 0" fill="none" stroke="currentColor" strokeWidth="1"/>
        <circle cx="8" cy="8" r="1.5" fill="none" stroke="currentColor" strokeWidth="0.8"/>
        <circle cx="3" cy="3" r="0.7" fill="currentColor"/>
      </svg>
    );
  }
  return null;
};

// Divider with motif in the middle
const Divider = ({ motif = "diamond", compact = false }) => (
  <div className="wf-divider" style={{margin: compact ? '4px 0' : '10px 0'}}>
    <span style={{fontSize:10, color:'var(--wf-gold)'}}>◆</span>
    <Ornament kind={motif} size={12}/>
    <span style={{fontSize:10, color:'var(--wf-gold)'}}>◆</span>
  </div>
);

// Sticky/handwritten note (annotation). pos: {top, left, right, bottom}
const Note = ({ children, style, rot = -2 }) => (
  <div className="wf-note" style={{...style, transform:`rotate(${rot}deg)`}}>
    {children}
  </div>
);

// Handdrawn arrow between two points (relative to parent). Uses SVG path.
// Wrap parent in position:relative, width/height set, to anchor.
const Arrow = ({ from, to, curve = 30, label, style }) => {
  const [x1,y1] = from, [x2,y2] = to;
  const mx = (x1+x2)/2, my = (y1+y2)/2 - curve;
  const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
  // Arrowhead
  const angle = Math.atan2(y2 - my, x2 - mx);
  const ah = 7;
  const ax1 = x2 - ah*Math.cos(angle - 0.4);
  const ay1 = y2 - ah*Math.sin(angle - 0.4);
  const ax2 = x2 - ah*Math.cos(angle + 0.4);
  const ay2 = y2 - ah*Math.sin(angle + 0.4);
  return (
    <svg className="wf-arrow" style={{position:'absolute', left:0, top:0, width:'100%', height:'100%', ...style}}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d={`M${x2} ${y2} L${ax1} ${ay1} M${x2} ${y2} L${ax2} ${ay2}`}
            stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      {label && <text x={mx} y={my-4} fill="currentColor" fontFamily="Caveat" fontSize="15" textAnchor="middle">{label}</text>}
    </svg>
  );
};

// Greeked paragraph — n lines of varying width
const Lines = ({ n = 3, start = 100, end = 55 }) => {
  const step = (start - end) / Math.max(1, n-1);
  return (
    <div>
      {Array.from({length:n}).map((_,i) => (
        <div key={i} className="wf-line" style={{width: `${Math.max(end, start - i*step)}%`}}/>
      ))}
    </div>
  );
};

// Image placeholder with optional caption-style label
const Ph = ({ label = "image", style, children, crossed = false, noHatch = false }) => (
  <div className={`wf-ph ${crossed ? 'crossed' : ''} ${noHatch ? 'no-hatch' : ''}`} style={style}>
    {label && <span className="wf-ph-label">{label}</span>}
    {children}
  </div>
);

// Avatar
const Av = ({ size = 28, label }) => (
  <div className="wf-avatar" style={{width:size, height:size}}>
    {label && <span>{label}</span>}
  </div>
);

// Bilingual title stack
const Bilingual = ({ en, hi, size = "h2", inline = false, devaScale = 0.9 }) => {
  if (inline) {
    return (
      <div style={{display:'flex', alignItems:'baseline', gap:10, flexWrap:'wrap'}}>
        <span className={`wf-h ${size}`}>{en}</span>
        <span className="wf-deva" style={{fontSize:`calc(var(--wf-${size}-size, 1em) * ${devaScale})`, opacity:0.85}}>· {hi}</span>
      </div>
    );
  }
  return (
    <div>
      <div className={`wf-h ${size}`}>{en}</div>
      <div className="wf-deva" style={{marginTop:2, opacity:0.9}}>{hi}</div>
    </div>
  );
};

// Small motif-icon tag (used in map legend, filters)
const MotifTag = ({ motif, label }) => (
  <div style={{display:'flex', alignItems:'center', gap:8, padding:'4px 2px'}}>
    <span style={{width:20, height:20, display:'inline-flex', alignItems:'center', justifyContent:'center',
                  border:'1px solid var(--wf-line-soft)', borderRadius:2}}>
      <Ornament kind={motif} size={12}/>
    </span>
    <span style={{fontSize:12}}>{label}</span>
  </div>
);

// Tab row
const Tabs = ({ items, active = 0 }) => (
  <div style={{display:'flex', gap:18, borderBottom:'1px solid var(--wf-line-soft)', fontSize:13}}>
    {items.map((t,i) => (
      <div key={i} style={{
        padding:'6px 2px',
        borderBottom: i===active ? '2px solid var(--wf-ink)' : '2px solid transparent',
        color: i===active ? 'var(--wf-ink)' : 'var(--wf-ink-3)',
        fontWeight: i===active ? 700 : 400,
      }}>{t}</div>
    ))}
  </div>
);

// Corner kolam motif — place inside position:relative parent
const CornerKolam = ({ corner = "tl", size = 22, color = "var(--wf-gold)" }) => {
  const pos = {
    tl: {top:6, left:6, rot:0},
    tr: {top:6, right:6, rot:90},
    bl: {bottom:6, left:6, rot:-90},
    br: {bottom:6, right:6, rot:180},
  }[corner];
  return (
    <div style={{position:'absolute', ...pos, transform:`rotate(${pos.rot}deg)`, color}}>
      <Ornament kind="kolam" size={size/2}/>
    </div>
  );
};

// Export globally
Object.assign(window, { Ornament, Divider, Note, Arrow, Lines, Ph, Av, Bilingual, MotifTag, Tabs, CornerKolam });
