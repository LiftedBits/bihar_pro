// Map page wireframes — 3 variations, all "classic 3-panel" but varied
// V1: Editorial map — illustrated, hand-drawn feel, warm paper
// V2: Atlas spread — precise districts, indexed
// V3: Journey map — symbols grouped into threaded routes/stories

// Shared: the stylized map SVG (Bihar-ish abstract outline with districts + symbols)
const BiharMap = ({ style, showDistricts = true, symbols = null, highlight = null }) => {
  const defaultSymbols = [
    {x:120, y:140, type:"art", label:"Madhubani", id:"mad"},
    {x:180, y:180, type:"history", label:"Nalanda", id:"nal"},
    {x:230, y:220, type:"food", label:"Patna", id:"pat"},
    {x:90, y:210, type:"people", label:"Gaya", id:"gay"},
    {x:290, y:170, type:"folklore", label:"Bhagalpur", id:"bha"},
    {x:160, y:240, type:"festival", label:"Vaishali", id:"vai"},
    {x:250, y:110, type:"art", label:"Darbhanga", id:"dar"},
    {x:330, y:230, type:"music", label:"Munger", id:"mun"},
  ];
  const syms = symbols || defaultSymbols;
  const iconFor = (type) => {
    const c = {art:"var(--wf-gold)", history:"var(--wf-indigo)", food:"var(--wf-accent)",
               people:"var(--wf-ink)", folklore:"var(--wf-green)", festival:"var(--wf-accent)", music:"var(--wf-green)"}[type];
    return c;
  };
  return (
    <svg viewBox="0 0 420 320" style={style}>
      {/* Bihar outline — abstract */}
      <path d="M40 140 Q80 90 160 100 Q240 85 320 100 Q380 110 395 150
               L390 220 Q360 260 300 270 Q220 285 140 275 Q80 268 50 240 Z"
            fill="var(--wf-paper-2)" stroke="var(--wf-line)" strokeWidth="1.5" strokeDasharray="4 2"/>
      {/* Rivers */}
      <path d="M50 180 Q150 190 260 185 Q340 180 390 170" fill="none" stroke="var(--wf-indigo)" strokeWidth="1" opacity="0.5"/>
      <path d="M100 250 Q180 235 280 245" fill="none" stroke="var(--wf-indigo)" strokeWidth="0.8" opacity="0.4"/>
      {/* Districts — soft dotted sub-regions */}
      {showDistricts && (
        <g stroke="var(--wf-line-soft)" strokeWidth="0.6" strokeDasharray="1.5 1.5" fill="none" opacity="0.7">
          <path d="M100 120 Q160 140 200 120"/>
          <path d="M200 120 Q260 140 310 130"/>
          <path d="M80 200 Q140 210 200 200"/>
          <path d="M200 200 Q260 210 330 200"/>
          <path d="M120 250 Q200 260 280 250"/>
        </g>
      )}
      {/* Labels */}
      <text x="70" y="130" fontFamily="Courier New" fontSize="8" fill="var(--wf-ink-3)" letterSpacing="1">TIRHUT</text>
      <text x="260" y="125" fontFamily="Courier New" fontSize="8" fill="var(--wf-ink-3)" letterSpacing="1">SEEMANCHAL</text>
      <text x="170" y="260" fontFamily="Courier New" fontSize="8" fill="var(--wf-ink-3)" letterSpacing="1">MAGADH</text>
      {/* Highlight district glow */}
      {highlight && (
        <circle cx={highlight.x} cy={highlight.y} r="40" fill="var(--wf-gold)" opacity="0.15"/>
      )}
      {/* Symbols */}
      {syms.map((s,i)=>(
        <g key={i}>
          {highlight && highlight.id === s.id && (
            <circle cx={s.x} cy={s.y} r="12" fill="none" stroke="var(--wf-accent)" strokeWidth="1.5" strokeDasharray="2 2"/>
          )}
          <circle cx={s.x} cy={s.y} r="4" fill={iconFor(s.type)}/>
          <text x={s.x+7} y={s.y+3} fontFamily="Caveat" fontSize="12" fill="var(--wf-ink)">{s.label}</text>
        </g>
      ))}
    </svg>
  );
};

const MapNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', borderBottom:'1px solid var(--wf-line)', background:'var(--wf-paper)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:6}}>
      <span className="wf-h h3">Bihar</span>
      <span className="wf-deva" style={{fontSize:12, opacity:0.85}}>· नक्शा</span>
    </div>
    <div style={{display:'flex', gap:16, fontSize:12, color:'var(--wf-ink-2)'}}>
      <span style={{borderBottom:'2px solid var(--wf-ink)', paddingBottom:2}}>Map</span>
      <span>Cultures</span><span>Communities</span><span>About</span>
    </div>
    <div style={{display:'flex', gap:10, alignItems:'center'}}>
      <span style={{fontSize:12, color:'var(--wf-ink-3)'}}>⌕</span>
      <Av size={24} label="AK"/>
    </div>
  </div>
);

const FilterRail = ({ active = "art" }) => (
  <div style={{padding:'14px 14px', width:180, borderRight:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', position:'relative'}}>
    <div className="wf-kicker">Filter</div>
    <div style={{marginTop:10}}>
      {[
        ["art","Art forms","lotus"],
        ["history","History","diamond"],
        ["food","Cuisine","fish"],
        ["festival","Festivals","sun"],
        ["music","Music & Dance","diamond"],
        ["people","Notable people","diamond"],
        ["folklore","Folklore","lotus"],
      ].map(([k,l,m])=>(
        <div key={k} style={{
          display:'flex', alignItems:'center', gap:10, padding:'5px 6px', borderRadius:2,
          background: active===k ? 'var(--wf-paper)' : 'transparent',
          border: active===k ? '1px solid var(--wf-line)' : '1px solid transparent',
          marginBottom:3
        }}>
          <span style={{width:18, height:18, display:'inline-flex', alignItems:'center', justifyContent:'center',
                        border:'1px solid var(--wf-line-soft)', borderRadius:2}}>
            <Ornament kind={m} size={10}/>
          </span>
          <span style={{fontSize:12}}>{l}</span>
        </div>
      ))}
    </div>
    <div style={{marginTop:18}}><Divider motif="diamond" compact/></div>
    <div className="wf-kicker" style={{marginTop:8}}>View</div>
    <div style={{marginTop:8, display:'flex', gap:6}}>
      <span className="wf-btn sm solid">Bihar</span>
      <span className="wf-btn sm">Diaspora</span>
    </div>
    <div style={{marginTop:18}}>
      <div className="wf-kicker">District</div>
      <div style={{marginTop:6, border:'1px solid var(--wf-line)', padding:'6px 8px', fontSize:12, display:'flex', justifyContent:'space-between'}}>
        <span>Madhubani</span><span>▾</span>
      </div>
    </div>
    <div style={{marginTop:18}}>
      <div className="wf-kicker">Importance ≥</div>
      <div style={{marginTop:6, fontFamily:'Courier New, monospace', fontSize:11}}>
        <div style={{display:'flex', alignItems:'center', gap:4}}>
          <span>1</span>
          <div style={{flex:1, height:4, background:'var(--wf-paper)', border:'1px solid var(--wf-line)', position:'relative'}}>
            <div style={{position:'absolute', top:-3, left:'60%', width:10, height:10, background:'var(--wf-ink)', borderRadius:99}}/>
          </div>
          <span>10</span>
        </div>
      </div>
    </div>
  </div>
);

const DetailPanel = ({ variant = "v1" }) => (
  <div style={{width:320, borderLeft:'1px solid var(--wf-line-soft)', padding:'16px', background:'var(--wf-paper)', position:'relative', overflow:'hidden'}}>
    <CornerKolam corner="tr" size={16}/>
    <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', letterSpacing:'0.1em'}}>
      BIHAR › TIRHUT › MADHUBANI › JITWARPUR
    </div>
    <div style={{marginTop:10, display:'flex', gap:10}}>
      {["Painting","Cuisine","Singer"].map((t,i)=>(
        <span key={i} className={`wf-pill ${i===0?'':''}`}
              style={{background: i===0?'var(--wf-ink)':'var(--wf-paper)', color: i===0?'var(--wf-paper)':'var(--wf-ink-2)', borderColor: i===0?'var(--wf-ink)':'var(--wf-line-soft)'}}>
          {t}
        </span>
      ))}
    </div>
    <Ph label="madhubani painting" style={{height:170, marginTop:12}}/>
    <div className="wf-kicker" style={{marginTop:12, color:'var(--wf-gold)'}}>Art form · Folk painting</div>
    <div style={{marginTop:4}}>
      <Bilingual en="Madhubani" hi="मधुबनी" size="h2"/>
    </div>
    <div style={{marginTop:4, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>
      Tradition · c. 7th century → present
    </div>
    <div style={{marginTop:10, fontStyle:'italic', fontSize:13, borderLeft:'2px solid var(--wf-gold)', paddingLeft:10}}>
      "The wall remembers a wedding, a harvest, a god who came to visit."
    </div>
    <div style={{marginTop:10}}><Lines n={3} start={95} end={70}/></div>
    <div style={{marginTop:12, display:'flex', gap:8, flexWrap:'wrap'}}>
      <span className="wf-btn sm">Open culture page →</span>
      <span className="wf-btn sm">Communities (12)</span>
    </div>
    <div style={{marginTop:12, padding:'8px 10px', border:'1px dashed var(--wf-accent)', color:'var(--wf-accent)', fontSize:12, display:'flex', justifyContent:'space-between'}}>
      <span>🪔 I'm from Madhubani</span>
      <span>+</span>
    </div>
    <div style={{marginTop:16}}><Divider motif="lotus" compact/></div>
    <div className="wf-kicker" style={{marginTop:8}}>Nearby symbols</div>
    <div style={{marginTop:8}}>
      {[["Sujani","Embroidery · Bhusra"],["Sohar","Birth song · Madhubani"],["Fish market","Cuisine · Saharsa"]].map(([n,t],i)=>(
        <div key={i} style={{display:'flex', gap:8, padding:'6px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
          <span style={{width:14, height:14, borderRadius:99, background:['var(--wf-gold)','var(--wf-green)','var(--wf-accent)'][i]}}/>
          <div style={{flex:1, fontSize:12}}>
            <div style={{fontWeight:700}}>{n}</div>
            <div style={{color:'var(--wf-ink-3)', fontSize:11, fontFamily:'Courier New, monospace'}}>{t}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V1 — Editorial map (warm, hand-drawn)
// ─────────────────────────────────────────────────────────────
const MapV1 = ({ width = 1200 }) => (
  <div className="wf wf-paper" style={{width, height:820, position:'relative'}}>
    <MapNav/>
    <div style={{display:'flex', height:'calc(100% - 47px)'}}>
      <FilterRail active="art"/>
      <div style={{flex:1, position:'relative', background:'var(--wf-paper)'}}>
        {/* Top strip: page title, chapter */}
        <div style={{padding:'16px 24px 8px', display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <div>
            <div className="wf-kicker">Explore</div>
            <div className="wf-h h1" style={{fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>The map of Bihar</div>
            <div className="wf-deva" style={{fontSize:16, opacity:0.85}}>बिहार का नक्शा</div>
          </div>
          <div style={{display:'flex', gap:8}}>
            <span className="wf-btn sm">Legend</span>
            <span className="wf-btn sm">Share</span>
          </div>
        </div>
        {/* Map canvas */}
        <div style={{margin:'4px 24px', height:560, position:'relative', border:'1.5px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
          <CornerKolam corner="tl" size={22}/>
          <CornerKolam corner="tr" size={22}/>
          <CornerKolam corner="bl" size={22}/>
          <CornerKolam corner="br" size={22}/>
          <BiharMap style={{width:'100%', height:'100%'}} highlight={{x:120, y:140, id:"mad"}}/>
          {/* zoom / compass */}
          <div style={{position:'absolute', top:12, right:12, display:'flex', flexDirection:'column', gap:4}}>
            <span style={{width:28, height:28, border:'1.2px solid var(--wf-line)', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--wf-paper)'}}>＋</span>
            <span style={{width:28, height:28, border:'1.2px solid var(--wf-line)', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--wf-paper)'}}>－</span>
          </div>
          <div style={{position:'absolute', bottom:12, left:12, fontFamily:'Courier New, monospace', fontSize:10, color:'var(--wf-ink-3)'}}>
            zoom · state · 3 / 8
          </div>
          <div style={{position:'absolute', bottom:12, right:12, fontFamily:'Courier New, monospace', fontSize:10, color:'var(--wf-ink-3)'}}>
            ⌘ ?place=madhubani
          </div>
          <Note style={{top:60, left:20}} rot={-3}>ornamental corners,<br/>hand-feel symbols</Note>
          <Note style={{bottom:40, right:90}} rot={2}>tooltip on hover,<br/>opens right panel on click</Note>
        </div>
      </div>
      <DetailPanel/>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V2 — Atlas spread. Grid + index. More "reference".
// ─────────────────────────────────────────────────────────────
const MapV2 = ({ width = 1200 }) => (
  <div className="wf wf-paper" style={{width, height:820, position:'relative'}}>
    <MapNav/>
    <div style={{display:'flex', height:'calc(100% - 47px)'}}>
      <FilterRail active="food"/>
      <div style={{flex:1, display:'flex', flexDirection:'column', background:'var(--wf-paper)'}}>
        <div style={{padding:'12px 20px', borderBottom:'1px solid var(--wf-line-soft)', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{display:'flex', gap:14, alignItems:'baseline'}}>
            <div className="wf-h h2" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Atlas</div>
            <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>
              84 SYMBOLS · 38 DISTRICTS · 7 TYPES
            </div>
          </div>
          <div style={{display:'flex', gap:6}}>
            <span className="wf-btn sm solid square">Map</span>
            <span className="wf-btn sm square">Grid</span>
            <span className="wf-btn sm square">List</span>
          </div>
        </div>
        <div style={{flex:1, position:'relative', padding:'12px 20px'}}>
          {/* grid background */}
          <div style={{position:'absolute', inset:'12px 20px',
                       backgroundImage:`linear-gradient(var(--wf-line-soft) 1px, transparent 1px),
                                        linear-gradient(90deg, var(--wf-line-soft) 1px, transparent 1px)`,
                       backgroundSize:'40px 40px', opacity:0.4, pointerEvents:'none'}}/>
          <div style={{position:'relative', height:'100%', border:'1.5px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
            <BiharMap style={{width:'100%', height:'100%'}} highlight={{x:230, y:220, id:"pat"}}/>
            {/* coordinate ticks */}
            <div style={{position:'absolute', top:0, left:0, right:0, height:18, borderBottom:'1px solid var(--wf-line-soft)', display:'flex', fontFamily:'Courier New, monospace', fontSize:9, color:'var(--wf-ink-3)'}}>
              {["A","B","C","D","E","F","G","H"].map((l,i)=><span key={i} style={{flex:1, textAlign:'center', paddingTop:3}}>{l}</span>)}
            </div>
            <div style={{position:'absolute', top:0, left:0, bottom:0, width:18, borderRight:'1px solid var(--wf-line-soft)', fontFamily:'Courier New, monospace', fontSize:9, color:'var(--wf-ink-3)'}}>
              {["1","2","3","4","5","6"].map((l,i)=>(
                <div key={i} style={{position:'absolute', top:`${(i+1)*14}%`, left:0, width:'100%', textAlign:'center'}}>{l}</div>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom: index strip */}
        <div style={{borderTop:'1px solid var(--wf-line-soft)', padding:'8px 20px', background:'var(--wf-paper-2)'}}>
          <div className="wf-kicker">Index · selected district</div>
          <div style={{display:'flex', gap:14, marginTop:4, fontSize:11, color:'var(--wf-ink-2)', fontFamily:'Courier New, monospace', overflowX:'auto', whiteSpace:'nowrap'}}>
            {["A3 · Thekua recipe","A4 · Litti","B3 · Pua","C2 · Dal-pitha","D3 · Chokha","E2 · Malpua","F3 · Khaja","G2 · Tilkut","H3 · Ghugni"].map((s,i)=>(
              <span key={i} style={{borderRight:'1px solid var(--wf-line-soft)', paddingRight:14}}>{s}</span>
            ))}
          </div>
        </div>
      </div>
      <DetailPanel/>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V3 — Journey/threaded routes. Symbols connected by dotted threads.
// ─────────────────────────────────────────────────────────────
const MapV3 = ({ width = 1200 }) => {
  // journey: madhubani → darbhanga → nalanda → patna
  const path = [{x:120,y:140},{x:250,y:110},{x:180,y:180},{x:230,y:220}];
  return (
    <div className="wf wf-paper" style={{width, height:820, position:'relative'}}>
      <MapNav/>
      <div style={{display:'flex', height:'calc(100% - 47px)'}}>
        <div style={{width:180, borderRight:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', padding:'14px'}}>
          <div className="wf-kicker">Journeys</div>
          <div style={{marginTop:10}}>
            {[
              ["Folk painters","3 stops","var(--wf-gold)",true],
              ["The Chhath route","7 stops","var(--wf-accent)",false],
              ["Monastic Bihar","5 stops","var(--wf-indigo)",false],
              ["Bhojpuri tongue","9 stops","var(--wf-green)",false],
            ].map(([n,s,c,active],i)=>(
              <div key={i} style={{padding:'10px 8px', border: active?'1.5px solid '+c:'1px solid var(--wf-line-soft)', marginBottom:6, background: active?'var(--wf-paper)':'transparent'}}>
                <div style={{fontSize:13, fontWeight: active?700:400, color: active?c:'var(--wf-ink)'}}>{n}</div>
                <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:2}}>{s}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:14}}><Divider motif="diamond" compact/></div>
          <div className="wf-kicker" style={{marginTop:8}}>Or filter by</div>
          <div style={{marginTop:8}}>
            {[["Art","var(--wf-gold)"],["History","var(--wf-indigo)"],["Cuisine","var(--wf-accent)"],["Music","var(--wf-green)"]].map(([l,c],i)=>(
              <div key={i} style={{display:'flex', alignItems:'center', gap:6, fontSize:12, padding:'3px 0'}}>
                <span style={{width:10, height:10, borderRadius:99, background:c}}/>{l}
              </div>
            ))}
          </div>
        </div>
        <div style={{flex:1, position:'relative'}}>
          <div style={{padding:'16px 24px', display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
            <div>
              <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Journey · Folk painters</div>
              <div className="wf-h h1" style={{fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>Four villages, one brush</div>
              <div className="wf-deva" style={{fontSize:14, opacity:0.85}}>लोक चित्रकारों की राह</div>
            </div>
            <span className="wf-btn sm">Save journey</span>
          </div>
          <div style={{margin:'8px 24px', height:540, position:'relative', border:'1.5px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
            <CornerKolam corner="tl" size={20}/><CornerKolam corner="br" size={20}/>
            <svg viewBox="0 0 420 320" style={{width:'100%', height:'100%'}}>
              <path d="M40 140 Q80 90 160 100 Q240 85 320 100 Q380 110 395 150 L390 220 Q360 260 300 270 Q220 285 140 275 Q80 268 50 240 Z"
                    fill="var(--wf-paper)" stroke="var(--wf-line)" strokeWidth="1.5" strokeDasharray="4 2"/>
              {/* path connecting stops */}
              <path d={`M${path.map(p=>p.x+' '+p.y).join(' L ')}`} fill="none" stroke="var(--wf-gold)" strokeWidth="1.5" strokeDasharray="3 3"/>
              {path.map((p,i)=>(
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="10" fill="var(--wf-paper)" stroke="var(--wf-gold)" strokeWidth="1.5"/>
                  <text x={p.x} y={p.y+4} fontFamily="Courier New" fontSize="10" textAnchor="middle" fill="var(--wf-ink)">0{i+1}</text>
                  <text x={p.x} y={p.y+24} fontFamily="Caveat" fontSize="13" textAnchor="middle" fill="var(--wf-ink)">
                    {["Madhubani","Darbhanga","Nalanda","Patna"][i]}
                  </text>
                </g>
              ))}
              {/* other faded symbols */}
              {[{x:90,y:210},{x:290,y:170},{x:330,y:230}].map((p,i)=>(
                <circle key={i} cx={p.x} cy={p.y} r="3" fill="var(--wf-ink-3)" opacity="0.4"/>
              ))}
            </svg>
            <Note style={{top:90, right:40}} rot={3}>dotted threads connect<br/>stops in a journey</Note>
          </div>
          {/* Journey stops carousel */}
          <div style={{padding:'8px 24px'}}>
            <div style={{display:'flex', gap:10, overflowX:'auto'}}>
              {["Madhubani","Darbhanga","Nalanda","Patna"].map((n,i)=>(
                <div key={i} style={{flexShrink:0, width:140, border:'1px solid var(--wf-line-soft)', padding:8, background:i===0?'var(--wf-paper-2)':'var(--wf-paper)'}}>
                  <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-gold)'}}>STOP 0{i+1}</div>
                  <div style={{fontSize:13, fontWeight:700, marginTop:2}}>{n}</div>
                  <div style={{fontSize:11, color:'var(--wf-ink-3)'}}>2 symbols</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <DetailPanel/>
      </div>
    </div>
  );
};

// Mobile — bottom sheet pattern
const MapMobile = ({ width = 360, variant = "v1" }) => (
  <div className="wf wf-paper" style={{width, height:720, position:'relative', overflow:'hidden'}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
      <span style={{fontSize:18}}>←</span>
      <div className="wf-h h4" style={{fontFamily:'Noto Serif Devanagari, serif'}}>The map · नक्शा</div>
      <span style={{fontSize:16}}>⌕</span>
    </div>
    {/* filter chips */}
    <div style={{padding:'8px 14px', borderBottom:'1px solid var(--wf-line-soft)', display:'flex', gap:6, overflowX:'auto'}}>
      {["All","Art","History","Cuisine","Music","Festivals"].map((l,i)=>(
        <span key={i} className={`wf-pill`} style={{flexShrink:0, background: i===1?'var(--wf-ink)':'var(--wf-paper)', color: i===1?'var(--wf-paper)':'var(--wf-ink-2)', borderColor:i===1?'var(--wf-ink)':'var(--wf-line-soft)'}}>{l}</span>
      ))}
    </div>
    {/* map — full width */}
    <div style={{height:300, margin:10, border:'1.5px solid var(--wf-line)', background:'var(--wf-paper-2)', position:'relative'}}>
      <CornerKolam corner="tl" size={14}/><CornerKolam corner="br" size={14}/>
      <BiharMap style={{width:'100%', height:'100%'}} highlight={{x:120,y:140,id:"mad"}}/>
      <div style={{position:'absolute', top:8, right:8, display:'flex', flexDirection:'column', gap:3}}>
        <span style={{width:22, height:22, background:'var(--wf-paper)', border:'1px solid var(--wf-line)', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:12}}>＋</span>
        <span style={{width:22, height:22, background:'var(--wf-paper)', border:'1px solid var(--wf-line)', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:12}}>－</span>
      </div>
    </div>
    {/* Bottom sheet */}
    <div style={{position:'absolute', bottom:0, left:0, right:0, border:'1.5px solid var(--wf-line)', borderBottom:'none', borderRadius:'14px 14px 0 0', background:'var(--wf-paper)', padding:'10px 14px 14px', maxHeight:340, boxShadow:'0 -4px 12px rgba(0,0,0,0.06)'}}>
      <div style={{width:40, height:4, background:'var(--wf-ink-3)', borderRadius:99, margin:'0 auto 10px'}}/>
      <div style={{fontSize:10, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', letterSpacing:'0.1em'}}>
        BIHAR › TIRHUT › MADHUBANI
      </div>
      <div style={{marginTop:4, display:'flex', alignItems:'baseline', gap:6}}>
        <span className="wf-h h2" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Madhubani</span>
        <span className="wf-deva" style={{opacity:0.8, fontSize:14}}>मधुबनी</span>
      </div>
      <div style={{display:'flex', gap:6, marginTop:6}}>
        {["Painting","Cuisine","Singer"].map((t,i)=>(
          <span key={i} className="wf-pill" style={{background:i===0?'var(--wf-ink)':'var(--wf-paper)', color:i===0?'var(--wf-paper)':'var(--wf-ink-2)', borderColor:i===0?'var(--wf-ink)':'var(--wf-line-soft)'}}>{t}</span>
        ))}
      </div>
      <Ph label="madhubani" style={{height:120, marginTop:10}}/>
      <div style={{marginTop:8}}><Lines n={2} start={95} end={70}/></div>
      <div style={{marginTop:10, display:'flex', gap:6, flexWrap:'wrap'}}>
        <span className="wf-btn sm">Culture page →</span>
        <span className="wf-btn sm">Communities</span>
        <span className="wf-btn sm accent">I'm from here</span>
      </div>
    </div>
  </div>
);

Object.assign(window, { MapV1, MapV2, MapV3, MapMobile, BiharMap, MapNav });
