// Community page wireframes — 3 variations
// Per brief: communities aren't just feeds. They should tell a story / introduction
// that's visible to OUTSIDERS before they join; the feed is the insider view.
//
// V1: Introduction-first. The public page is a literary essay about the community.
//     Tabs for insider views (feed, members, events) only after joining.
// V2: Living portrait. Split between "Who we are" (story + places) and latest pulse.
// V3: Threshold. Two-state design: visibly gated, outsider view shows intro + manifesto,
//     insider view shows feed. Makes the gate itself ornamental.

const CommNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', borderBottom:'1px solid var(--wf-line)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:6}}>
      <span className="wf-h h3">Bihar</span>
      <span className="wf-deva" style={{fontSize:12, opacity:0.85}}>· बिहार</span>
    </div>
    <div style={{display:'flex', gap:16, fontSize:12, color:'var(--wf-ink-2)'}}>
      <span>Map</span><span>Cultures</span>
      <span style={{borderBottom:'2px solid var(--wf-ink)', paddingBottom:2}}>Communities</span>
      <span>About</span>
    </div>
    <div style={{display:'flex', gap:10}}>
      <span style={{fontSize:12, color:'var(--wf-ink-3)'}}>⌕</span>
      <Av size={24} label="AK"/>
    </div>
  </div>
);

const CommBanner = ({ height = 160, children }) => (
  <div style={{height, background:'var(--wf-paper-2)', position:'relative', overflow:'hidden', borderBottom:'1px solid var(--wf-line)'}}>
    <div style={{position:'absolute', inset:0,
         background:`repeating-linear-gradient(135deg, transparent 0 9px, rgba(184,134,58,0.18) 9px 10px)`}}/>
    <CornerKolam corner="tl" size={26}/>
    <CornerKolam corner="tr" size={26}/>
    <CornerKolam corner="bl" size={26}/>
    <CornerKolam corner="br" size={26}/>
    {children}
  </div>
);

// ─────────────────────────────────────────────────────────────
// V1 — INTRODUCTION FIRST
// Top: banner. Then a literary intro page. Right sidebar: who, where, when.
// Bottom (if member): feed. Otherwise: "Request to join" + values.
// ─────────────────────────────────────────────────────────────
const CommV1 = ({ width = 1100, joined = false }) => (
  <div className="wf wf-paper" style={{width, minHeight:1400}}>
    <CommNav/>
    <CommBanner height={180}>
      <div style={{position:'absolute', bottom:-40, left:40, width:80, height:80, borderRadius:'50%', background:'var(--wf-paper)', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center'}}>
        <Ornament kind="lotus" size={26}/>
      </div>
      <div style={{position:'absolute', top:18, right:28, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.12em'}}>
        EST · 2023 · PATNA & DIASPORA
      </div>
    </CommBanner>

    {/* Header block */}
    <div style={{padding:'54px 40px 18px', display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>A Community · समुदाय</div>
        <div style={{marginTop:4}}>
          <Bilingual en="Mithila Painters Circle" hi="मिथिला चित्रकार मंडल" size="h1"/>
        </div>
        <div style={{marginTop:8, display:'flex', gap:10, flexWrap:'wrap'}}>
          <span className="wf-pill">Culture · Madhubani</span>
          <span className="wf-pill">Place · Madhubani district</span>
          <span className="wf-pill" style={{color:'var(--wf-gold)'}}>312 members · 9 countries</span>
        </div>
      </div>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <span className="wf-btn sm">Share</span>
        <span className="wf-btn accent">Request to join</span>
      </div>
    </div>

    <div style={{padding:'0 40px'}}><Divider motif="lotus"/></div>

    {/* The story-first section */}
    <div style={{padding:'8px 40px', display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:40, position:'relative'}}>
      <div>
        <div className="wf-kicker">An introduction</div>
        <div className="wf-h" style={{fontSize:32, marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
          Lines, first passed from grandmother to bride.
        </div>
        <div style={{marginTop:14}}>
          <span style={{float:'left', fontSize:46, lineHeight:0.9, fontFamily:'Noto Serif Devanagari, serif', marginRight:6, color:'var(--wf-gold)'}}>W</span>
          <Lines n={6} start={100} end={70}/>
        </div>
        <div style={{marginTop:12, borderLeft:'2px solid var(--wf-gold)', padding:'8px 14px', fontStyle:'italic', fontSize:16}}>
          "We are painters. We are also the walls, the daughters, the patient.<br/>This is the company we keep."
        </div>
        <Lines n={4} start={100} end={70}/>

        <div style={{marginTop:28}}><Divider motif="diamond" compact/></div>

        <div className="wf-kicker" style={{marginTop:16}}>Our values · मूल्य</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginTop:10}}>
          {[
            ["Credit the line","No painting without its lineage."],
            ["Teach, don't guard","Every question deserves a brush."],
            ["Dark mode dignity","No condescension, indoors or out."],
            ["Bilingual by breath","English and मैथिली, equally carried."]
          ].map(([t,d],i)=>(
            <div key={i} style={{padding:'10px 12px', border:'1px solid var(--wf-line-soft)'}}>
              <div style={{fontSize:13, fontWeight:700}}>0{i+1} · {t}</div>
              <div style={{fontSize:12, color:'var(--wf-ink-2)', marginTop:4, fontStyle:'italic'}}>{d}</div>
            </div>
          ))}
        </div>

        <div style={{marginTop:24}}><Divider motif="fish" compact/></div>

        {/* Gallery */}
        <div className="wf-kicker" style={{marginTop:14}}>What we have made · हमारी रचनाएँ</div>
        <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr 1fr', gap:8, marginTop:10}}>
          <Ph label="work · 1" style={{height:200}}/>
          <div style={{display:'grid', gridTemplateRows:'1fr 1fr', gap:8}}>
            <Ph label="work · 2" style={{height:96}}/>
            <Ph label="work · 3" style={{height:96}}/>
          </div>
          <div style={{display:'grid', gridTemplateRows:'1fr 1fr', gap:8}}>
            <Ph label="work · 4" style={{height:96}}/>
            <Ph label="work · 5" style={{height:96}}/>
          </div>
        </div>

        {/* Insider-only feed teaser */}
        <div style={{marginTop:28, padding:'18px', border:'1.5px dashed var(--wf-gold)', background:'rgba(184,134,58,0.05)', position:'relative'}}>
          <CornerKolam corner="tl" size={14}/>
          <CornerKolam corner="br" size={14}/>
          <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Inside the circle</div>
          <div className="wf-h h2" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>Members share daily sketches, critiques, and patterns.</div>
          <div style={{marginTop:8, fontSize:13, fontStyle:'italic', color:'var(--wf-ink-2)'}}>
            The feed, events, and resources live here — for members only.
          </div>
          <div style={{marginTop:10}}><span className="wf-btn accent">Request to join →</span></div>
        </div>
      </div>

      {/* Right — who, where, when */}
      <div>
        <div style={{padding:'14px 16px', border:'1px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
          <div className="wf-kicker">Rooted in</div>
          <div style={{marginTop:8, display:'flex', gap:10, alignItems:'center'}}>
            <Ph label="" style={{width:56, height:56, flexShrink:0}}/>
            <div>
              <div style={{fontSize:13, fontWeight:700}}>Madhubani district</div>
              <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>Tirhut · मिथिला</div>
            </div>
          </div>
          <div style={{marginTop:10}}><Divider motif="diamond" compact/></div>
          <div className="wf-kicker" style={{marginTop:8}}>Practising</div>
          <div style={{marginTop:6, display:'flex', alignItems:'center', gap:8}}>
            <span style={{width:10, height:10, borderRadius:99, background:'var(--wf-gold)'}}/>
            <span style={{fontSize:13}}>Madhubani painting</span>
          </div>
          <div style={{marginTop:4, display:'flex', alignItems:'center', gap:8}}>
            <span style={{width:10, height:10, borderRadius:99, background:'var(--wf-gold)'}}/>
            <span style={{fontSize:13}}>Sujani embroidery (adjacent)</span>
          </div>
        </div>

        <div style={{marginTop:16, padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Stewards · संरक्षक</div>
          <div style={{marginTop:10, display:'flex', flexDirection:'column', gap:10}}>
            {[["Sita Jha","Jitwarpur → Patna","SJ"],["Ravi Kumar","Madhubani → Toronto","RK"],["Mira Singh","Darbhanga → Berlin","MS"]].map(([n,o,i],k)=>(
              <div key={k} style={{display:'flex', gap:8, alignItems:'center'}}>
                <Av size={32} label={i}/>
                <div>
                  <div style={{fontSize:13, fontWeight:700}}>{n}</div>
                  <div style={{fontSize:10, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{o}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{marginTop:16, padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Origins of members</div>
          <div style={{marginTop:10, position:'relative', height:120}}>
            <BiharMap style={{width:'100%', height:'100%'}}/>
            <div style={{position:'absolute', bottom:4, right:6, fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>312 pins</div>
          </div>
          <div style={{marginTop:6, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>
            Top · Madhubani 41 · Patna 28 · Toronto 19 · Delhi 14
          </div>
        </div>

        <div style={{marginTop:16, padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Upcoming · events</div>
          {[["03 MAY","Drawing circle · Patna"],["11 MAY","Sketch night · Zoom"]].map(([d,t],i)=>(
            <div key={i} style={{marginTop:8, display:'flex', gap:8}}>
              <div style={{border:'1px solid var(--wf-line)', padding:'3px 6px', fontFamily:'Courier New, monospace', fontSize:10}}>{d}</div>
              <div style={{fontSize:12}}>{t}</div>
            </div>
          ))}
        </div>
      </div>

      <Note style={{top:10, right:-160, maxWidth:140}} rot={3}>Story-first.<br/>Feed locked behind join.</Note>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V2 — LIVING PORTRAIT
// Top: intro + mission. Below: "the pulse" — recent posts peek + places.
// Two-column from the start, denser. Outsiders see muted pulse preview.
// ─────────────────────────────────────────────────────────────
const CommV2 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1400}}>
    <CommNav/>
    <CommBanner height={200}>
      <div style={{position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', textAlign:'center'}}>
        <div style={{width:64, height:64, borderRadius:'50%', background:'var(--wf-paper)', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:10}}>
          <Ornament kind="fish" size={28}/>
        </div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>A community · 2023 →</div>
        <div className="wf-h" style={{fontSize:36, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:4}}>
          Biharis of Bangalore
        </div>
        <div className="wf-deva" style={{fontSize:18, opacity:0.85}}>बैंगलोर के बिहारी</div>
      </div>
    </CommBanner>

    <div style={{padding:'14px 40px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid var(--wf-line-soft)'}}>
      <div style={{display:'flex', gap:10, flexWrap:'wrap'}}>
        <span className="wf-pill">Place · Bangalore</span>
        <span className="wf-pill">Origin · Bihar (all districts)</span>
        <span className="wf-pill" style={{color:'var(--wf-accent)'}}>4,221 members</span>
        <span className="wf-pill">18 events / year</span>
      </div>
      <div style={{display:'flex', gap:8}}>
        <span className="wf-btn sm">Share</span>
        <span className="wf-btn sm">Notify</span>
        <span className="wf-btn accent">Join community</span>
      </div>
    </div>

    {/* Intro as two-col */}
    <div style={{padding:'28px 40px', display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:36}}>
      <div>
        <div className="wf-kicker">Who we are</div>
        <div className="wf-h" style={{fontSize:30, marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
          A thousand kitchens that smell like home.
        </div>
        <div style={{marginTop:10}}><Lines n={5} start={100} end={70}/></div>
        <div style={{marginTop:14, borderLeft:'2px solid var(--wf-accent)', padding:'8px 14px', fontStyle:'italic', fontSize:15}}>
          "We share Litti recipes, rent leads, and Chhath ghat locations.<br/>
          We also remember each other's parents' names."
        </div>
      </div>
      <div style={{padding:14, background:'var(--wf-paper-2)', border:'1px solid var(--wf-line-soft)'}}>
        <div className="wf-kicker">Quick facts</div>
        <div style={{marginTop:10, display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, fontSize:13}}>
          {[["Founded","Oct 2023"],["Members","4,221"],["Active this week","382"],["Languages","हिन्दी · Bhojpuri · EN"],["Posts all-time","18k"],["Moderators","7"]].map(([l,v],i)=>(
            <div key={i} style={{borderBottom:'1px dashed var(--wf-line-soft)', paddingBottom:6}}>
              <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>{l.toUpperCase()}</div>
              <div style={{fontWeight:700, marginTop:2}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div style={{padding:'0 40px'}}><Divider motif="sun"/></div>

    {/* The pulse */}
    <div style={{padding:'16px 40px', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:36}}>
      <div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
          <div className="wf-kicker">The pulse · नब्ज़</div>
          <span style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>Preview · join for full feed</span>
        </div>
        {[
          ["Reeta Sharma","Samastipur → Bangalore","RS","Chhath ghat 2026 — Ulsoor lake again? Last year was beautiful.","🪔 24 · 💬 9"],
          ["Anand Tiwari","Arrah → Bangalore","AT","Anyone know a pandit-ji for mundan in HSR layout?","🪔 12 · 💬 6"],
          ["Mira Devi","Darbhanga → Bangalore","MD","Thekua batch for Sunday — DM for pickup (Indiranagar).","🪔 41 · 💬 14"],
        ].map(([n,o,i,body,meta],k)=>(
          <div key={k} style={{padding:'12px 0', borderBottom:'1px solid var(--wf-line-soft)', opacity:k>0?0.75:1, position:'relative'}}>
            {k===2 && <div style={{position:'absolute', right:0, top:10, fontSize:10, color:'var(--wf-accent)', fontFamily:'Courier New, monospace'}}>📌 PINNED</div>}
            <div style={{display:'flex', gap:10}}>
              <Av size={36} label={i}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13, fontWeight:700}}>{n} <span style={{fontWeight:400, fontFamily:'Courier New, monospace', fontSize:10, color:'var(--wf-ink-3)'}}>· {o}</span></div>
                <div style={{marginTop:6, fontSize:14}}>{body}</div>
                <div style={{marginTop:6, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{meta}</div>
              </div>
            </div>
          </div>
        ))}
        <div style={{marginTop:14, textAlign:'center', padding:14, border:'1px dashed var(--wf-line-soft)', background:'rgba(184,134,58,0.04)'}}>
          <div className="wf-hand">and many more, behind the door</div>
          <div style={{marginTop:8}}><span className="wf-btn accent">Join to read the full feed →</span></div>
        </div>
      </div>

      {/* Right column */}
      <div>
        <div style={{padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Origins of members</div>
          <div style={{marginTop:10, height:140, position:'relative'}}>
            <BiharMap style={{width:'100%', height:'100%'}}/>
          </div>
          <div style={{marginTop:6, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
            Top · Patna 421 · Bhagalpur 308 · Samastipur 284
          </div>
        </div>
        <div style={{marginTop:14, padding:'14px 16px', border:'1px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
          <div className="wf-kicker">Upcoming</div>
          {[["28 APR","Chhath prep","Ulsoor lake"],["12 MAY","Bhojpuri film night","Koramangala"],["01 JUN","Samastipur alumni meet","Indiranagar"]].map(([d,t,loc],i)=>(
            <div key={i} style={{display:'flex', gap:10, padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <div style={{border:'1.5px solid var(--wf-line)', padding:'4px 7px', fontFamily:'Courier New, monospace', fontSize:10, textAlign:'center', minWidth:46}}>{d}</div>
              <div>
                <div style={{fontSize:13, fontWeight:700}}>{t}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)'}}>{loc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:14, padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Stewards</div>
          <div style={{marginTop:8, display:'flex', gap:6, flexWrap:'wrap'}}>
            {["AK","SJ","RK","MS","VP","AT","RS"].map((i,k)=>(
              <Av key={k} size={30} label={i}/>
            ))}
          </div>
        </div>
        <div style={{marginTop:14, padding:'14px 16px', border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Related communities</div>
          <div style={{marginTop:8}}>
            {["Biharis of Mumbai","Biharis of Dubai","Samastipur alumni"].map((n,i)=>(
              <div key={i} style={{padding:'6px 0', borderBottom:'1px dashed var(--wf-line-soft)', fontSize:13, display:'flex', justifyContent:'space-between'}}>
                <span>{n}</span>
                <span className="wf-btn sm">open</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V3 — THE THRESHOLD
// Outsider view = a single long-scroll essay page framed like an invitation letter.
// A prominent "door" at the bottom. Insider view (on join) swaps to a normal feed.
// ─────────────────────────────────────────────────────────────
const CommV3 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1600, position:'relative'}}>
    <CommNav/>
    {/* Letter-style envelope top */}
    <div style={{padding:'30px 60px 0', textAlign:'center', position:'relative'}}>
      <CornerKolam corner="tl" size={30}/>
      <CornerKolam corner="tr" size={30}/>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>An invitation · आमंत्रण</div>
      <div className="wf-h" style={{fontSize:52, marginTop:14, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, letterSpacing:'-0.01em'}}>
        Chhath Volunteers Global
      </div>
      <div className="wf-deva" style={{fontSize:26, marginTop:4, opacity:0.8}}>छठ स्वयंसेवक मंडली</div>
      <div style={{marginTop:10, fontStyle:'italic', fontSize:15, color:'var(--wf-ink-2)'}}>
        Est. 2019 · wherever Bihari families find a shoreline.
      </div>
      <div style={{margin:'22px auto 0', width:240}}><Divider motif="sun"/></div>
    </div>

    {/* Manifesto, chapter style */}
    <div style={{padding:'20px 140px', maxWidth:900, margin:'0 auto'}}>
      <div className="wf-kicker" style={{textAlign:'center'}}>What we gather for</div>
      <div className="wf-h" style={{fontSize:30, marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, textAlign:'center'}}>
        At every shoreline, the same sun.
      </div>
      <div style={{marginTop:22, columns:2, columnGap:32, columnRule:'1px solid var(--wf-line-soft)'}}>
        <Lines n={8} start={100} end={65}/>
        <div style={{marginTop:10, borderLeft:'2px solid var(--wf-gold)', padding:'6px 12px', fontStyle:'italic', fontSize:14}}>
          "We cut the sugarcane. We tie the bamboo. We stand knee-deep in November water so the sun can watch us remember."
        </div>
        <Lines n={6} start={100} end={65}/>
      </div>
    </div>

    <div style={{padding:'28px 140px'}}><Divider motif="sun"/></div>

    {/* Three cards: what we do */}
    <div style={{padding:'12px 80px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24}}>
      {[
        ["01","Organize","We coordinate ghats and volunteers in 42 cities worldwide.","var(--wf-accent)"],
        ["02","Document","Every Chhath, captured — prayers, recipes, sunrise times.","var(--wf-gold)"],
        ["03","Welcome","Anyone with a clean heart and a willing hand belongs here.","var(--wf-green)"],
      ].map(([n,t,d,c],i)=>(
        <div key={i} style={{padding:'20px 18px', border:`1.5px solid ${c}`, position:'relative'}}>
          <div style={{fontSize:34, fontFamily:'Courier New, monospace', color:c, opacity:0.7}}>{n}</div>
          <div className="wf-h h2" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif'}}>{t}</div>
          <div style={{marginTop:8, fontSize:13, color:'var(--wf-ink-2)'}}>{d}</div>
        </div>
      ))}
    </div>

    <div style={{padding:'28px 80px'}}><Divider motif="lotus"/></div>

    {/* Faces */}
    <div style={{padding:'8px 80px', textAlign:'center'}}>
      <div className="wf-kicker">Some of us · हम में से कुछ</div>
      <div style={{marginTop:14, display:'flex', justifyContent:'center', gap:10, flexWrap:'wrap'}}>
        {["Reeta","Anand","Mira","Ravi","Sita","Vikram","Asha","Deepak","Kavita","+ 2,302 more"].map((n,i)=>(
          <div key={i} style={{display:'flex', flexDirection:'column', alignItems:'center', width:78}}>
            {i<9 ? <Av size={46} label={n.slice(0,2)}/> :
              <div className="wf-avatar" style={{width:46, height:46, fontSize:10, border:'1px dashed var(--wf-line)'}}>+2k</div>}
            <div style={{fontSize:11, marginTop:4, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>{n}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{padding:'28px 80px'}}><Divider motif="fish"/></div>

    {/* Map of places we gather */}
    <div style={{padding:'8px 80px', display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:30, alignItems:'center'}}>
      <div>
        <div className="wf-kicker">Where we gather</div>
        <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>42 shorelines · 18 countries</div>
        <div style={{marginTop:10}}><Lines n={3}/></div>
        <div style={{marginTop:14, display:'flex', flexWrap:'wrap', gap:6}}>
          {["Patna (Ganga)","Queens, NY","Toronto","Houston","Bangalore","Berlin","Dubai","Sydney"].map((p,i)=>(
            <span key={i} className="wf-pill">{p}</span>
          ))}
        </div>
      </div>
      <Ph label="world map · ghat pins" style={{height:220}}/>
    </div>

    <div style={{padding:'36px 80px'}}><Divider motif="sun"/></div>

    {/* The threshold / door */}
    <div style={{padding:'20px 80px', textAlign:'center', position:'relative'}}>
      <Note style={{top:0, right:60}} rot={3}>the "door" —<br/>the actual join moment</Note>
      <div style={{margin:'0 auto', width:300, padding:'30px 24px', border:'2px solid var(--wf-accent)', position:'relative'}}>
        <CornerKolam corner="tl" size={18}/><CornerKolam corner="tr" size={18}/>
        <CornerKolam corner="bl" size={18}/><CornerKolam corner="br" size={18}/>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Cross the threshold</div>
        <div className="wf-h h2" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif'}}>Come in.</div>
        <div className="wf-deva" style={{fontSize:18, opacity:0.85, marginTop:2}}>अंदर आइए</div>
        <div style={{marginTop:14, fontSize:13, fontStyle:'italic', color:'var(--wf-ink-2)'}}>
          Once you're in, you'll see the feed,<br/>the events, the members.
        </div>
        <div style={{marginTop:16}}><span className="wf-btn accent">Request to join →</span></div>
        <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          3 stewards approve · avg. 1 day
        </div>
      </div>
    </div>

    {/* Closing */}
    <div style={{padding:'40px 80px 32px', background:'var(--wf-paper-2)', borderTop:'2px solid var(--wf-line)', marginTop:30, display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
      <div>
        <div className="wf-h h4">Chhath Volunteers Global</div>
        <div style={{fontSize:11, color:'var(--wf-ink-3)', marginTop:4, fontFamily:'Courier New, monospace'}}>
          Signed — the stewards · AK · SJ · RK · MS · VP
        </div>
      </div>
      <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>
        ⌘ share · report · close
      </div>
    </div>
  </div>
);

// Mobile community — condensed introduction-first
const CommMobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1200}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
      <span style={{fontSize:16}}>←</span>
      <div className="wf-h h4" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Community</div>
      <span style={{fontSize:14}}>⋯</span>
    </div>
    <CommBanner height={120}>
      <div style={{position:'absolute', bottom:-30, left:18, width:60, height:60, borderRadius:'50%', background:'var(--wf-paper)', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center'}}>
        <Ornament kind="lotus" size={20}/>
      </div>
    </CommBanner>
    <div style={{padding:'40px 16px 10px'}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>A community</div>
      <Bilingual en="Mithila Painters Circle" hi="मिथिला चित्रकार मंडल" size="h3"/>
      <div style={{marginTop:8, display:'flex', gap:6, flexWrap:'wrap'}}>
        <span className="wf-pill">312 members</span>
        <span className="wf-pill">Madhubani</span>
      </div>
      <div style={{marginTop:10}}><span className="wf-btn accent" style={{width:'100%', justifyContent:'center'}}>Request to join</span></div>
    </div>
    <div style={{padding:'0 16px'}}><Divider motif="lotus" compact/></div>
    <div style={{padding:'10px 16px'}}>
      <div className="wf-kicker">An introduction</div>
      <div className="wf-h h3" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>Lines, first passed from grandmother to bride.</div>
      <div style={{marginTop:8}}><Lines n={4} start={100} end={70}/></div>
      <div style={{marginTop:12, borderLeft:'2px solid var(--wf-gold)', padding:'6px 10px', fontStyle:'italic', fontSize:13}}>
        "We are painters. We are also the walls."
      </div>
    </div>
    <div style={{padding:'10px 16px'}}>
      <div className="wf-kicker">What we have made</div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginTop:8}}>
        {[1,2,3,4].map(i=><Ph key={i} label="" style={{height:80}}/>)}
      </div>
    </div>
    <div style={{padding:'10px 16px'}}><Divider motif="diamond" compact/></div>
    <div style={{padding:'10px 16px'}}>
      <div className="wf-kicker">Origins</div>
      <div style={{marginTop:6, height:120, border:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', position:'relative'}}>
        <BiharMap style={{width:'100%', height:'100%'}}/>
      </div>
    </div>
    <div style={{padding:'10px 16px'}}>
      <div className="wf-kicker">Upcoming</div>
      {[["03 MAY","Drawing circle · Patna"],["11 MAY","Sketch night · Zoom"]].map(([d,t],i)=>(
        <div key={i} style={{display:'flex', gap:8, padding:'8px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
          <div style={{border:'1px solid var(--wf-line)', padding:'2px 5px', fontFamily:'Courier New, monospace', fontSize:10}}>{d}</div>
          <div style={{fontSize:12}}>{t}</div>
        </div>
      ))}
    </div>
    <div style={{padding:'16px', background:'rgba(184,134,58,0.06)', border:'1px dashed var(--wf-gold)', margin:'14px 16px'}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Inside the circle</div>
      <div style={{marginTop:4, fontSize:13, fontStyle:'italic'}}>Feed, events, members — once you join.</div>
      <div style={{marginTop:8}}><span className="wf-btn accent" style={{width:'100%', justifyContent:'center'}}>Request to join →</span></div>
    </div>
  </div>
);

Object.assign(window, { CommV1, CommV2, CommV3, CommMobile });
