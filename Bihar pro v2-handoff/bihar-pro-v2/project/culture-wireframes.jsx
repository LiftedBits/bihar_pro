// Culture page wireframes — 3 variations
// Entry in a living cultural encyclopedia — reverent, richly themed.
// V1: Encyclopedia entry (classic, linear, authoritative)
// V2: Living scroll (scroll-driven chapters, immersive)
// V3: Atlas of threads (web-style connections to other cultures up front)

const CultNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', borderBottom:'1px solid var(--wf-line)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:6}}>
      <span className="wf-h h3">Bihar</span>
      <span className="wf-deva" style={{fontSize:12, opacity:0.85}}>· बिहार</span>
    </div>
    <div style={{display:'flex', gap:16, fontSize:12, color:'var(--wf-ink-2)'}}>
      <span>Map</span>
      <span style={{borderBottom:'2px solid var(--wf-ink)', paddingBottom:2}}>Cultures</span>
      <span>Communities</span><span>About</span>
    </div>
    <div style={{display:'flex', gap:10}}><span style={{fontSize:12, color:'var(--wf-ink-3)'}}>⌕</span><Av size={24} label="AK"/></div>
  </div>
);

// V1 — Encyclopedia entry
const CultV1 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1800}}>
    <CultNav/>
    {/* Hero — saffron-tinted for art form */}
    <div style={{padding:'36px 60px 24px', position:'relative', background:'rgba(184,134,58,0.08)', borderBottom:'1px solid var(--wf-line-soft)'}}>
      <CornerKolam corner="tl" size={26}/><CornerKolam corner="tr" size={26}/>
      <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-gold)', letterSpacing:'0.15em'}}>
        CULTURES › ART FORMS › FOLK PAINTING
      </div>
      <div style={{marginTop:10, display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
        <div>
          <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Art form · c. 7th century → present</div>
          <Bilingual en="Madhubani" hi="मधुबनी" size="h1"/>
          <div style={{marginTop:8, fontSize:14, color:'var(--wf-ink-2)', fontStyle:'italic'}}>
            Folk painting from the Mithila region, carried by women for twelve centuries.
          </div>
          <div style={{marginTop:10, display:'flex', gap:6}}>
            <span className="wf-pill">Region · Mithila</span>
            <span className="wf-pill">Practiced by · 1,284 profiles</span>
            <span className="wf-pill">6 active communities</span>
          </div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <span className="wf-btn sm">Share</span>
          <span className="wf-btn sm">Contribute</span>
          <span className="wf-btn accent">Follow</span>
        </div>
      </div>
    </div>
    {/* Pull quote */}
    <div style={{padding:'30px 140px', textAlign:'center', background:'var(--wf-paper-2)'}}>
      <div style={{width:140, margin:'0 auto'}}><Divider motif="lotus" compact/></div>
      <div style={{fontFamily:'Noto Serif Devanagari, serif', fontSize:24, fontStyle:'italic', marginTop:16, color:'var(--wf-ink)'}}>
        "A painting is not decoration — it is the wall remembering a wedding, a harvest, a god who came to visit."
      </div>
      <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>— Sita Devi, 1972</div>
    </div>
    {/* Body: 2col reading */}
    <div style={{padding:'32px 60px', display:'grid', gridTemplateColumns:'2fr 1fr', gap:40}}>
      <div>
        <div className="wf-kicker">Origin & overview</div>
        <div style={{marginTop:10}}>
          <span style={{float:'left', fontSize:54, lineHeight:0.9, fontFamily:'Noto Serif Devanagari, serif', marginRight:8, color:'var(--wf-gold)'}}>M</span>
          <Lines n={7} start={100} end={72}/>
        </div>
        <Lines n={5} start={100} end={70}/>

        <div style={{marginTop:24}}><Divider motif="fish"/></div>
        <div className="wf-kicker">Gallery</div>
        <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr 1fr', gap:10, marginTop:10}}>
          <Ph label="bharni style" style={{height:240}}/>
          <div style={{display:'grid', gridTemplateRows:'1fr 1fr', gap:10}}>
            <Ph label="kachni" style={{height:115}}/>
            <Ph label="tantrik" style={{height:115}}/>
          </div>
          <div style={{display:'grid', gridTemplateRows:'1fr 1fr', gap:10}}>
            <Ph label="godna" style={{height:115}}/>
            <Ph label="gobar" style={{height:115}}/>
          </div>
        </div>
        <div style={{marginTop:6, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          Five styles · captions beneath each · click to enlarge
        </div>

        <div style={{marginTop:24}}><Divider motif="sun"/></div>
        <div className="wf-kicker">Deep history · timeline</div>
        <div style={{marginTop:10, borderLeft:'2px solid var(--wf-line)', paddingLeft:20}}>
          {[
            ["c. 7th c.","Wall paintings at weddings in Mithila"],
            ["1934","Earthquake brings paintings to outside notice"],
            ["1960s","Paper migration — Pupul Jayakar's patronage"],
            ["1970","Sita Devi receives Padma Shri"],
            ["1981","GI tag proposed · recognized 2007"],
            ["Today","Practiced in 12 districts · diaspora revival"],
          ].map(([d,e],i)=>(
            <div key={i} style={{position:'relative', padding:'10px 0'}}>
              <span style={{position:'absolute', left:-26, top:14, width:8, height:8, background:'var(--wf-gold)', borderRadius:99}}/>
              <div style={{fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.08em'}}>{d}</div>
              <div style={{fontSize:14, marginTop:2}}>{e}</div>
            </div>
          ))}
        </div>

        <div style={{marginTop:24}}><Divider motif="diamond"/></div>
        <div className="wf-kicker">Notable practitioners</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12, marginTop:10}}>
          {[["Sita Devi","Jitwarpur"],["Ganga Devi","Mithila"],["Baua Devi","Ranti"]].map(([n,p],i)=>(
            <div key={i} style={{border:'1px solid var(--wf-line-soft)', padding:10}}>
              <Ph label="portrait" style={{height:120}}/>
              <div style={{fontSize:13, fontWeight:700, marginTop:8}}>{n}</div>
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{p}</div>
              <div style={{marginTop:6}}><Lines n={2} start={95} end={65}/></div>
            </div>
          ))}
        </div>
      </div>

      {/* Right sidebar — related / contributors */}
      <div>
        <div style={{padding:14, border:'1px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
          <div className="wf-kicker">Originating places</div>
          <div style={{marginTop:8, height:140, position:'relative'}}><BiharMap style={{width:'100%', height:'100%'}} highlight={{x:120,y:140,id:"mad"}}/></div>
          <div style={{marginTop:6, display:'flex', flexWrap:'wrap', gap:4}}>
            {["Madhubani","Darbhanga","Sitamarhi","Jitwarpur"].map((p,i)=>(<span key={i} className="wf-pill">{p}</span>))}
          </div>
        </div>

        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Related cultures</div>
          <div style={{marginTop:8}}>
            {[["Sujani","Embroidery"],["Manjusha","Painting · Bhagalpur"],["Godna","Body/wall marks"]].map(([n,t],i)=>(
              <div key={i} style={{padding:'8px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
                <div style={{fontSize:13, fontWeight:700}}>{n}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{t}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Cultural tags</div>
          <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:4}}>
            {["Durga","Shiva","Sita","fish","peacock","lotus","kohbar","aripana"].map((t,i)=>(<span key={i} className="wf-pill">#{t}</span>))}
          </div>
        </div>

        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Contributors</div>
          <div style={{marginTop:8, display:'flex', gap:4, flexWrap:'wrap'}}>
            {["SJ","RK","MS","VP","AT","+9"].map((i,k)=>(<Av key={k} size={28} label={i}/>))}
          </div>
          <div style={{marginTop:8, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>
            Last edit · Sita J · 2d ago
          </div>
        </div>

        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Communities practising</div>
          {["Mithila Painters Circle","Jitwarpur Collective"].map((n,i)=>(
            <div key={i} style={{padding:'6px 0', display:'flex', justifyContent:'space-between', fontSize:13, borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <span>{n}</span><span className="wf-btn sm">open</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{padding:'28px 60px', background:'var(--wf-paper-2)', borderTop:'2px solid var(--wf-line)', display:'flex', justifyContent:'space-between'}}>
      <span className="wf-btn">← Sujani</span>
      <span style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>Next in Art forms</span>
      <span className="wf-btn">Manjusha →</span>
    </div>
  </div>
);

// V2 — Living scroll
const CultV2 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1800}}>
    <CultNav/>
    {/* Full-bleed hero */}
    <div style={{height:400, position:'relative', background:'rgba(184,134,58,0.1)', borderBottom:'1px solid var(--wf-line)'}}>
      <Ph label="" style={{position:'absolute', inset:0, border:'none'}}/>
      <div style={{position:'absolute', bottom:30, left:60, right:60, background:'var(--wf-paper)', border:'1.5px solid var(--wf-line)', padding:'20px 24px'}}>
        <CornerKolam corner="tl" size={18}/><CornerKolam corner="br" size={18}/>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>An entry · Folk painting</div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginTop:4}}>
          <Bilingual en="Madhubani" hi="मधुबनी" size="h1" inline/>
          <div style={{display:'flex', gap:6}}><span className="wf-btn sm">Share</span><span className="wf-btn accent sm">Follow</span></div>
        </div>
      </div>
    </div>
    {/* Chaptered — scroll down */}
    {[
      ["01","The wall","दीवार","Where it begins — the home, the wedding, the mother."],
      ["02","The brush","कूची","Bamboo, rice paste, mineral colors, fingertips."],
      ["03","The hands","हाथ","Women, passed mother to daughter for twelve centuries."],
      ["04","The world","विश्व","From mud wall to museum — and back."],
    ].map(([n,en,hi,tag],i)=>(
      <div key={i} style={{padding:'50px 80px', borderTop:i>0?'1px solid var(--wf-line-soft)':'none', display:'grid', gridTemplateColumns:i%2===0?'1fr 1.3fr':'1.3fr 1fr', gap:40, alignItems:'center'}}>
        {i%2===0 ? (
          <>
            <div>
              <div style={{fontSize:90, fontFamily:'Courier New, monospace', color:'var(--wf-gold)', opacity:0.7, lineHeight:0.9}}>{n}</div>
              <div className="wf-kicker" style={{marginTop:6, color:'var(--wf-gold)'}}>Chapter {n}</div>
              <div className="wf-h" style={{fontSize:38, marginTop:4, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>{en}</div>
              <div className="wf-deva" style={{fontSize:22, opacity:0.8}}>{hi}</div>
              <div style={{marginTop:12, fontStyle:'italic', fontSize:15, color:'var(--wf-ink-2)', maxWidth:320}}>{tag}</div>
              <div style={{marginTop:10}}><Lines n={3}/></div>
            </div>
            <Ph label={`chapter ${n} image`} style={{height:300}}/>
          </>
        ) : (
          <>
            <Ph label={`chapter ${n} image`} style={{height:300}}/>
            <div>
              <div style={{fontSize:90, fontFamily:'Courier New, monospace', color:'var(--wf-gold)', opacity:0.7, lineHeight:0.9}}>{n}</div>
              <div className="wf-kicker" style={{marginTop:6, color:'var(--wf-gold)'}}>Chapter {n}</div>
              <div className="wf-h" style={{fontSize:38, marginTop:4, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>{en}</div>
              <div className="wf-deva" style={{fontSize:22, opacity:0.8}}>{hi}</div>
              <div style={{marginTop:12, fontStyle:'italic', fontSize:15, color:'var(--wf-ink-2)', maxWidth:320}}>{tag}</div>
              <div style={{marginTop:10}}><Lines n={3}/></div>
            </div>
          </>
        )}
      </div>
    ))}
    {/* Related + contribute panel at end */}
    <div style={{padding:'40px 80px', background:'var(--wf-paper-2)', borderTop:'2px solid var(--wf-line)', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24}}>
      <div>
        <div className="wf-kicker">Related cultures</div>
        <div style={{marginTop:10}}>{["Sujani","Manjusha","Godna","Kohbar"].map((n,i)=>(
          <div key={i} style={{padding:'8px 0', borderBottom:'1px dashed var(--wf-line-soft)', fontSize:13}}>{n}</div>
        ))}</div>
      </div>
      <div>
        <div className="wf-kicker">Notable practitioners</div>
        <div style={{marginTop:10, display:'flex', flexDirection:'column', gap:8}}>
          {["Sita Devi","Ganga Devi","Baua Devi"].map((n,i)=>(
            <div key={i} style={{display:'flex', gap:8, alignItems:'center'}}>
              <Av size={32}/><span style={{fontSize:13}}>{n}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Add to this page</div>
        <div style={{marginTop:8, fontSize:13, fontStyle:'italic'}}>Know a story, a photo, a correction?</div>
        <div style={{marginTop:10}}><span className="wf-btn accent">Contribute →</span></div>
      </div>
    </div>
  </div>
);

// V3 — Atlas of threads
const CultV3 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1700}}>
    <CultNav/>
    <div style={{padding:'30px 40px 10px', background:'rgba(184,134,58,0.07)', borderBottom:'1px solid var(--wf-line-soft)', position:'relative'}}>
      <CornerKolam corner="tl" size={22}/><CornerKolam corner="tr" size={22}/>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>An entry in the atlas</div>
      <Bilingual en="Madhubani" hi="मधुबनी" size="h1"/>
      <div style={{marginTop:4, fontStyle:'italic', fontSize:15, color:'var(--wf-ink-2)'}}>
        Folk painting · Mithila · c. 7th century → present
      </div>
    </div>
    {/* Connection web up top */}
    <div style={{padding:'20px 40px', position:'relative'}}>
      <div className="wf-kicker">Threads · संबंध</div>
      <div style={{marginTop:10, height:240, position:'relative', border:'1.5px solid var(--wf-line-soft)', background:'var(--wf-paper-2)'}}>
        <svg viewBox="0 0 800 240" style={{width:'100%', height:'100%'}}>
          <circle cx="400" cy="120" r="38" fill="var(--wf-paper)" stroke="var(--wf-gold)" strokeWidth="2"/>
          <text x="400" y="120" textAnchor="middle" fontFamily="Noto Serif Devanagari" fontSize="14" fill="var(--wf-ink)">Madhubani</text>
          <text x="400" y="134" textAnchor="middle" fontFamily="Noto Serif Devanagari" fontSize="12" fill="var(--wf-ink-2)">मधुबनी</text>
          {[
            {x:120,y:60,l:"Sujani",t:"adjacent art"},
            {x:680,y:70,l:"Manjusha",t:"sister form"},
            {x:100,y:200,l:"Mithila region",t:"originating place"},
            {x:700,y:200,l:"Painters Circle",t:"community"},
            {x:260,y:200,l:"Sita Devi",t:"practitioner"},
            {x:540,y:200,l:"Kohbar",t:"ritual"},
            {x:260,y:40,l:"Durga",t:"subject"},
            {x:540,y:40,l:"Fish",t:"motif"},
          ].map((n,i)=>(
            <g key={i}>
              <line x1="400" y1="120" x2={n.x} y2={n.y} stroke="var(--wf-line-soft)" strokeDasharray="2 2"/>
              <circle cx={n.x} cy={n.y} r="22" fill="var(--wf-paper)" stroke="var(--wf-ink)" strokeWidth="1"/>
              <text x={n.x} y={n.y+2} textAnchor="middle" fontFamily="Kalam" fontSize="11" fill="var(--wf-ink)">{n.l}</text>
              <text x={n.x} y={n.y+36} textAnchor="middle" fontFamily="Courier New" fontSize="8" fill="var(--wf-ink-3)" letterSpacing="1">{n.t.toUpperCase()}</text>
            </g>
          ))}
        </svg>
        <Note style={{top:10, right:14}} rot={2}>everything cross-references<br/>everything else</Note>
      </div>
    </div>
    {/* Below the web — reading proper */}
    <div style={{padding:'20px 40px', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:36}}>
      <div>
        <div style={{borderLeft:'2px solid var(--wf-gold)', padding:'6px 14px', fontStyle:'italic', fontSize:17}}>
          "A painting is not decoration — it is the wall remembering a wedding, a harvest, a god who came to visit."
        </div>
        <div style={{marginTop:18}}>
          <span style={{float:'left', fontSize:44, lineHeight:0.9, fontFamily:'Noto Serif Devanagari, serif', marginRight:8, color:'var(--wf-gold)'}}>M</span>
          <Lines n={6}/>
        </div>
        <Lines n={5}/>
        <div style={{marginTop:20}}><Divider motif="fish"/></div>
        <div className="wf-kicker">Gallery</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginTop:8}}>
          {[1,2,3,4,5,6].map(i=><Ph key={i} label="" style={{height:120}}/>)}
        </div>
      </div>
      <div>
        {[
          ["Originating places",["Madhubani","Darbhanga","Sitamarhi"]],
          ["Communities",["Painters Circle","Jitwarpur"]],
          ["Practitioners",["Sita Devi","Ganga Devi"]],
          ["Tags",["Durga","Sita","fish","lotus"]]
        ].map(([title,items],i)=>(
          <div key={i} style={{padding:14, border:'1px solid var(--wf-line-soft)', marginBottom:12}}>
            <div className="wf-kicker">{title}</div>
            <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:4}}>
              {items.map((t,k)=>(<span key={k} className="wf-pill">{t}</span>))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Mobile — condensed
const CultMobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1400}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
      <span>←</span><div className="wf-h h4" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Culture</div><span>⋯</span>
    </div>
    <div style={{padding:'18px 16px', background:'rgba(184,134,58,0.08)', position:'relative'}}>
      <CornerKolam corner="tl" size={14}/><CornerKolam corner="tr" size={14}/>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Art form</div>
      <Bilingual en="Madhubani" hi="मधुबनी" size="h2"/>
      <div style={{marginTop:6, fontStyle:'italic', fontSize:12, color:'var(--wf-ink-2)'}}>Folk painting · Mithila</div>
      <div style={{marginTop:10, display:'flex', gap:6}}><span className="wf-btn sm">Share</span><span className="wf-btn accent sm">Follow</span></div>
    </div>
    <Ph label="hero" style={{height:180, margin:'12px 16px'}}/>
    <div style={{padding:'4px 16px', borderLeft:'2px solid var(--wf-gold)', margin:'0 16px', fontStyle:'italic', fontSize:14}}>
      "The wall remembering a wedding."
    </div>
    <div style={{padding:'14px 16px'}}><Lines n={5}/></div>
    <div style={{padding:'10px 16px'}}><Divider motif="fish" compact/></div>
    <div style={{padding:'0 16px'}}>
      <div className="wf-kicker">Gallery</div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginTop:8}}>
        {[1,2,3,4].map(i=><Ph key={i} label="" style={{height:90}}/>)}
      </div>
    </div>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker">Related</div>
      <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:4}}>
        {["Sujani","Manjusha","Godna","Kohbar"].map((n,i)=>(<span key={i} className="wf-pill">{n}</span>))}
      </div>
    </div>
  </div>
);

Object.assign(window, { CultV1, CultV2, CultV3, CultMobile });
