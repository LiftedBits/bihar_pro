// Profile page wireframes — 3 variations
// Per brief: Origin & identity first + customizable modular grid
// V1: Origin as the page — place/heritage dominates, portfolio secondary
// V2: Modular grid (drag-rearrangeable tiles, Are.na feel)
// V3: Passport / traveler's journal (bilingual identity card + journey of cultures)

const ProfNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', borderBottom:'1px solid var(--wf-line)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:6}}>
      <span className="wf-h h3">Bihar</span><span className="wf-deva" style={{fontSize:12, opacity:0.85}}>· बिहार</span>
    </div>
    <div style={{display:'flex', gap:16, fontSize:12, color:'var(--wf-ink-2)'}}>
      <span>Map</span><span>Cultures</span><span>Communities</span><span>About</span>
    </div>
    <div style={{display:'flex', gap:10}}><span style={{fontSize:12, color:'var(--wf-ink-3)'}}>⌕</span><Av size={24} label="AK"/></div>
  </div>
);

// V1 — Origin as the page
const ProfV1 = ({ width = 1100, ownView = false }) => (
  <div className="wf wf-paper" style={{width, minHeight:1500}}>
    <ProfNav/>
    {/* Banner with pattern */}
    <div style={{height:180, background:'var(--wf-paper-2)', position:'relative', borderBottom:'1px solid var(--wf-line)'}}>
      <div style={{position:'absolute', inset:0, background:'repeating-linear-gradient(135deg, transparent 0 9px, rgba(58,74,115,0.15) 9px 10px)'}}/>
      <CornerKolam corner="tl" size={22}/><CornerKolam corner="tr" size={22}/>
      {ownView && <div style={{position:'absolute', top:10, right:14}}><span className="wf-btn sm">Change banner</span></div>}
      <div style={{position:'absolute', bottom:-50, left:50, display:'flex', alignItems:'flex-end', gap:16}}>
        <div style={{width:100, height:100, borderRadius:'50%', background:'var(--wf-paper)', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative'}}>
          <div style={{position:'absolute', inset:-6, borderRadius:'50%', border:'1px dashed var(--wf-gold)', opacity:0.6}}/>
          <span style={{fontFamily:'Courier New, monospace', fontSize:14}}>RK</span>
        </div>
      </div>
    </div>
    <div style={{padding:'62px 50px 0', display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
      <div>
        <Bilingual en="Ravi Kumar" hi="रवि कुमार" size="h1"/>
        <div style={{marginTop:6, fontStyle:'italic', color:'var(--wf-ink-2)'}}>Folk musician · Historian · Thekua enthusiast</div>
      </div>
      <div style={{display:'flex', gap:8}}>
        {ownView ? (
          <><span className="wf-btn sm">Edit profile</span><span className="wf-btn sm">Share</span></>
        ) : (
          <><span className="wf-btn sm">Message</span><span className="wf-btn accent">Follow</span></>
        )}
      </div>
    </div>

    {/* Origin as the hero */}
    <div style={{padding:'28px 50px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:32}}>
      <div style={{border:'1.5px solid var(--wf-line)', padding:20, background:'var(--wf-paper-2)', position:'relative'}}>
        <CornerKolam corner="tl" size={16}/><CornerKolam corner="br" size={16}/>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Origin · मूल</div>
        <div className="wf-h h1" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, fontSize:34}}>Samastipur</div>
        <div className="wf-deva" style={{fontSize:20, opacity:0.85}}>समस्तीपुर</div>
        <div style={{marginTop:10, fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>
          TIRHUT · BIHAR · INDIA
        </div>
        <div style={{marginTop:14, height:140, position:'relative'}}>
          <BiharMap style={{width:'100%', height:'100%'}} highlight={{x:180,y:180,id:"samastipur"}}/>
        </div>
        <div style={{marginTop:10, fontStyle:'italic', fontSize:13}}>
          "Where the Bagmati bends. Where my grandmother's house still stands."
        </div>
      </div>
      <div style={{border:'1.5px solid var(--wf-line-soft)', padding:20, position:'relative'}}>
        <div className="wf-kicker">Currently · अभी</div>
        <div className="wf-h h1" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, fontSize:34}}>Toronto</div>
        <div className="wf-deva" style={{fontSize:20, opacity:0.85}}>टोरोंटो</div>
        <div style={{marginTop:10, fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>
          CANADA · SINCE 2019
        </div>
        {/* arrow between the two */}
        <svg style={{position:'absolute', left:-70, top:'40%', width:60, height:40, overflow:'visible'}}>
          <path d="M0 20 Q30 0 55 20" fill="none" stroke="var(--wf-accent)" strokeWidth="1.5" strokeDasharray="3 3"/>
          <path d="M55 20 L48 15 M55 20 L48 25" stroke="var(--wf-accent)" strokeWidth="1.5" fill="none"/>
          <text x="28" y="-4" fontFamily="Caveat" fontSize="14" textAnchor="middle" fill="var(--wf-accent)">→</text>
        </svg>
        <div style={{marginTop:20}}>
          <div className="wf-kicker">Journey · यात्रा</div>
          <div style={{marginTop:6, fontSize:13}}>Samastipur → Delhi → Toronto</div>
        </div>
        <div style={{marginTop:16}}><Lines n={3}/></div>
      </div>
    </div>

    <div style={{padding:'10px 50px'}}><Divider motif="diamond"/></div>

    {/* Cultural portfolio */}
    <div style={{padding:'14px 50px', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:32}}>
      <div>
        <div className="wf-kicker">Cultures I carry</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginTop:10}}>
          {[["Thumri","ठुमरी","Music","var(--wf-green)"],["Thekua","ठेकुआ","Cuisine","var(--wf-accent)"],["Chhath","छठ","Festival","var(--wf-accent)"],["Maithili","मैथिली","Language","var(--wf-indigo)"]].map(([en,hi,t,c],i)=>(
            <div key={i} style={{border:`1px solid ${c}`, padding:10, borderRadius:2}}>
              <div className="wf-kicker" style={{color:c, fontSize:9}}>{t}</div>
              <div style={{fontSize:14, fontWeight:700, marginTop:4}}>{en}</div>
              <div className="wf-deva" style={{fontSize:13, opacity:0.85}}>{hi}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:20}}><Divider motif="fish" compact/></div>
        <div className="wf-kicker" style={{marginTop:10}}>Achievements · उपलब्धियाँ</div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:10, marginTop:10}}>
          {["Founding 100","Storyteller","Chhath Warden","Archivist","Diaspora"].map((t,i)=>(
            <div key={i} style={{aspectRatio:'1', border:'1.5px solid var(--wf-gold)', borderRadius:'50%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:6, background:'var(--wf-paper-2)'}}>
              <Ornament kind={["diamond","lotus","sun","fish","kolam"][i]} size={14}/>
              <div style={{fontSize:9, fontFamily:'Courier New, monospace', textAlign:'center', marginTop:4, letterSpacing:'0.05em'}}>{t}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:20}}><Divider motif="diamond" compact/></div>
        <div className="wf-kicker" style={{marginTop:10}}>Featured work · पिन</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:8}}>
          {[["A field recording of Samastipur dholak","Audio · 8 min"],["A recipe: eleven Chhaths of thekua","Essay · 12 min"]].map(([t,m],i)=>(
            <div key={i} style={{border:'1px solid var(--wf-line-soft)', padding:10}}>
              <Ph label="" style={{height:100}}/>
              <div style={{fontSize:13, fontWeight:700, marginTop:8}}>{t}</div>
              <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:2}}>{m}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div style={{padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Communities · 4</div>
          {["Mithila Painters Circle","Biharis of Toronto","Chhath Volunteers","Bhojpuri Musicians"].map((n,i)=>(
            <div key={i} style={{padding:'8px 0', borderBottom:'1px dashed var(--wf-line-soft)', fontSize:13}}>{n}</div>
          ))}
        </div>
        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Portfolio & links</div>
          <div style={{marginTop:8, display:'flex', flexDirection:'column', gap:6, fontSize:12}}>
            {["↗ ravikumar.com","↗ soundcloud/ravi","↗ instagram"].map((l,i)=>(<div key={i}>{l}</div>))}
          </div>
        </div>
        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Impact</div>
          <div style={{marginTop:8, display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:12}}>
            {[["Posts","84"],["Contributions","12"],["Followers","341"],["Communities","4"]].map(([l,v],i)=>(
              <div key={i}>
                <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>{l.toUpperCase()}</div>
                <div style={{fontWeight:700}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        {ownView && (
          <div style={{marginTop:14, padding:14, border:'1.5px dashed var(--wf-accent)'}}>
            <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Customize</div>
            <div style={{marginTop:8, fontSize:12}}>
              <div style={{padding:'4px 0'}}>▤ Reorder sections</div>
              <div style={{padding:'4px 0'}}>◎ Theme color</div>
              <div style={{padding:'4px 0'}}>✦ Banner pattern</div>
              <div style={{padding:'4px 0'}}>👁 Visibility per section</div>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);

// V2 — Modular grid
const ProfV2 = ({ width = 1100, ownView = false }) => (
  <div className="wf wf-paper" style={{width, minHeight:1500}}>
    <ProfNav/>
    <div style={{padding:'22px 40px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid var(--wf-line-soft)'}}>
      <div style={{display:'flex', gap:14, alignItems:'center'}}>
        <Av size={54} label="RK"/>
        <div>
          <Bilingual en="Ravi Kumar" hi="रवि कुमार" size="h2" inline/>
          <div style={{fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:2}}>
            SAMASTIPUR → TORONTO · SINCE 2019
          </div>
        </div>
      </div>
      <div style={{display:'flex', gap:8}}>
        {ownView ? <span className="wf-btn accent sm">✎ Edit grid</span> : null}
        <span className="wf-btn">Follow</span>
      </div>
    </div>
    <div style={{padding:'18px 40px', position:'relative'}}>
      {ownView && <Note style={{top:0, right:20}} rot={3}>drag to reorder ·<br/>resize tiles · hide</Note>}
      <div style={{display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gridAutoRows:'140px', gap:12}}>
        {/* Origin — 2x2 */}
        <div style={{gridColumn:'span 2', gridRow:'span 2', border:'1.5px solid var(--wf-line)', padding:16, background:'var(--wf-paper-2)', position:'relative'}}>
          {ownView && <span style={{position:'absolute', top:4, right:4, fontSize:11, color:'var(--wf-ink-3)'}}>⋮⋮</span>}
          <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Origin</div>
          <div className="wf-h h2" style={{marginTop:4, fontFamily:'Noto Serif Devanagari, serif'}}>Samastipur</div>
          <div className="wf-deva" style={{fontSize:16, opacity:0.8}}>समस्तीपुर</div>
          <div style={{marginTop:8, height:160}}><BiharMap style={{width:'100%', height:'100%'}} highlight={{x:180,y:180,id:"s"}}/></div>
        </div>
        {/* Bio — 2x1 */}
        <div style={{gridColumn:'span 2', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:14}}>
          <div className="wf-kicker">Bio</div>
          <div style={{marginTop:6, fontStyle:'italic', fontSize:13}}>Folk musician, historian, thekua enthusiast.</div>
          <Lines n={2} start={95} end={70}/>
        </div>
        {/* Achievement — 1x1 */}
        <div style={{gridColumn:'span 1', gridRow:'span 1', border:'1.5px solid var(--wf-gold)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', padding:8, background:'var(--wf-paper-2)'}}>
          <Ornament kind="sun" size={20}/>
          <div style={{fontSize:9, fontFamily:'Courier New, monospace', marginTop:4}}>CHHATH WARDEN</div>
        </div>
        {/* Achievement — 1x1 */}
        <div style={{gridColumn:'span 1', gridRow:'span 1', border:'1.5px solid var(--wf-gold)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', padding:8, background:'var(--wf-paper-2)'}}>
          <Ornament kind="diamond" size={20}/>
          <div style={{fontSize:9, fontFamily:'Courier New, monospace', marginTop:4}}>FOUNDING 100</div>
        </div>
        {/* Cultures — 2x1 */}
        <div style={{gridColumn:'span 2', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:14}}>
          <div className="wf-kicker">Cultures I carry</div>
          <div style={{marginTop:8, display:'flex', gap:6, flexWrap:'wrap'}}>
            {[["Thumri","var(--wf-green)"],["Thekua","var(--wf-accent)"],["Chhath","var(--wf-accent)"],["Maithili","var(--wf-indigo)"]].map(([n,c],i)=>(
              <span key={i} className="wf-pill" style={{borderColor:c, color:c}}>{n}</span>
            ))}
          </div>
        </div>
        {/* Pinned work — 3x1 */}
        <div style={{gridColumn:'span 3', gridRow:'span 1', border:'1.5px solid var(--wf-line)', padding:14}}>
          <div className="wf-kicker">Pinned · field recording</div>
          <div style={{marginTop:6, fontSize:13, fontWeight:700}}>A dholak from Samastipur, 1998</div>
          <div style={{marginTop:8, height:40, border:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', display:'flex', alignItems:'center', padding:'0 8px'}}>
            <span style={{fontFamily:'Courier New, monospace', fontSize:10}}>▶ 00:00 ——————•——— 08:12</span>
          </div>
        </div>
        {/* Communities — 3x1 */}
        <div style={{gridColumn:'span 3', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:14}}>
          <div className="wf-kicker">Communities · 4</div>
          <div style={{marginTop:6, fontSize:13}}>Mithila Painters · Biharis of Toronto · Chhath Volunteers · Bhojpuri Musicians</div>
        </div>
        {/* Featured essay — 3x1 */}
        <div style={{gridColumn:'span 3', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:14}}>
          <div className="wf-kicker">Featured essay</div>
          <div style={{marginTop:4, fontSize:14, fontWeight:700}}>Eleven Chhaths of thekua</div>
          <div style={{marginTop:4}}><Lines n={2} start={90} end={60}/></div>
        </div>
        {/* Links — 2x1 */}
        <div style={{gridColumn:'span 2', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:14}}>
          <div className="wf-kicker">Links</div>
          <div style={{marginTop:6, fontSize:12, fontFamily:'Courier New, monospace'}}>
            ↗ ravikumar.com<br/>↗ soundcloud<br/>↗ instagram
          </div>
        </div>
        {/* Stats — 1x1 */}
        <div style={{gridColumn:'span 1', gridRow:'span 1', border:'1.5px solid var(--wf-line-soft)', padding:10, display:'flex', flexDirection:'column', justifyContent:'center'}}>
          <div style={{fontSize:24, fontFamily:'Courier New, monospace'}}>341</div>
          <div className="wf-kicker">Followers</div>
        </div>
      </div>
    </div>
  </div>
);

// V3 — Passport / traveler's journal
const ProfV3 = ({ width = 1100, ownView = false }) => (
  <div className="wf wf-paper" style={{width, minHeight:1500}}>
    <ProfNav/>
    <div style={{padding:'30px 60px 14px', textAlign:'center', background:'rgba(58,74,115,0.05)', borderBottom:'1px solid var(--wf-line)'}}>
      <div className="wf-kicker" style={{color:'var(--wf-indigo)'}}>An identity · परिचय</div>
      <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>
        BIHARI PLATFORM · PROFILE CARD · NO. 00341
      </div>
    </div>
    {/* Passport card */}
    <div style={{padding:'28px 60px'}}>
      <div style={{border:'2px solid var(--wf-indigo)', padding:'20px', background:'var(--wf-paper-2)', position:'relative', display:'grid', gridTemplateColumns:'auto 1fr auto', gap:24}}>
        <CornerKolam corner="tl" size={16}/><CornerKolam corner="tr" size={16}/>
        <CornerKolam corner="bl" size={16}/><CornerKolam corner="br" size={16}/>
        <div>
          <div style={{width:110, height:130, border:'1.5px solid var(--wf-ink)', background:'var(--wf-paper)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Courier New, monospace', fontSize:14}}>RK</div>
          <div style={{marginTop:8, fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', textAlign:'center', letterSpacing:'0.1em'}}>PHOTO</div>
        </div>
        <div>
          <div style={{display:'flex', gap:30}}>
            <div>
              <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>NAME / नाम</div>
              <Bilingual en="Ravi Kumar" hi="रवि कुमार" size="h3"/>
            </div>
            <div>
              <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>KNOWN FOR</div>
              <div style={{fontSize:14, fontStyle:'italic'}}>Folk musician · Historian</div>
            </div>
          </div>
          <div style={{marginTop:18, display:'flex', gap:30}}>
            <div>
              <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>ORIGIN / मूल</div>
              <div className="wf-h h3" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Samastipur · समस्तीपुर</div>
            </div>
            <div>
              <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>NOW / अभी</div>
              <div className="wf-h h3" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Toronto</div>
            </div>
          </div>
          <div style={{marginTop:18}}>
            <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.15em'}}>LANGUAGES</div>
            <div style={{marginTop:4, display:'flex', gap:6, flexWrap:'wrap'}}>
              {["मैथिली","भोजपुरी","हिन्दी","English"].map((l,i)=>(<span key={i} className="wf-pill">{l}</span>))}
            </div>
          </div>
        </div>
        <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', justifyContent:'space-between'}}>
          <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', textAlign:'right'}}>
            ISSUED · Oct 2023<br/>NO · 00341
          </div>
          <div style={{width:60, height:60, border:'1.5px dashed var(--wf-accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--wf-accent)'}}>
            <Ornament kind="sun" size={26} color="var(--wf-accent)"/>
          </div>
        </div>
      </div>
    </div>

    {/* Journey of cultures — stamps */}
    <div style={{padding:'10px 60px 20px'}}>
      <div className="wf-kicker">Cultures stamped</div>
      <div style={{marginTop:14, display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:12}}>
        {[
          ["Thumri","ठुमरी","MUSIC","var(--wf-green)","lotus"],
          ["Thekua","ठेकुआ","CUISINE","var(--wf-accent)","fish"],
          ["Chhath","छठ","FESTIVAL","var(--wf-accent)","sun"],
          ["Maithili","मैथिली","LANGUAGE","var(--wf-indigo)","diamond"],
          ["Madhubani","मधुबनी","ART","var(--wf-gold)","lotus"],
          ["Sohar","सोहर","MUSIC","var(--wf-green)","diamond"],
        ].map(([en,hi,t,c,m],i)=>(
          <div key={i} style={{aspectRatio:'1', border:`2px dashed ${c}`, padding:10, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', transform:`rotate(${[-2,1,-1,2,-1,1][i]}deg)`, background:'var(--wf-paper)'}}>
            <Ornament kind={m} size={14} color={c}/>
            <div style={{fontSize:9, fontFamily:'Courier New, monospace', color:c, marginTop:4, letterSpacing:'0.1em'}}>{t}</div>
            <div style={{fontSize:13, fontWeight:700, marginTop:2}}>{en}</div>
            <div className="wf-deva" style={{fontSize:12, opacity:0.8}}>{hi}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{padding:'0 60px'}}><Divider motif="fish"/></div>

    {/* Entries (journal pages) */}
    <div style={{padding:'14px 60px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:30}}>
      <div>
        <div className="wf-kicker">Journal entries · recent</div>
        {[["A dholak from Samastipur, 1998","Field recording · 8 min"],["Eleven Chhaths of thekua","Essay · 12 min"],["The boy who walked to Nalanda","Read · 18 min"]].map(([t,m],i)=>(
          <div key={i} style={{padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <div style={{fontSize:14, fontWeight:700}}>{t}</div>
            <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{m}</div>
          </div>
        ))}
      </div>
      <div>
        <div className="wf-kicker">Communities</div>
        <div style={{marginTop:10}}>
          {["Mithila Painters Circle","Biharis of Toronto","Chhath Volunteers","Bhojpuri Musicians"].map((n,i)=>(
            <div key={i} style={{padding:'6px 0', fontSize:13, display:'flex', justifyContent:'space-between', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <span>· {n}</span><span style={{fontSize:10, color:'var(--wf-ink-3)'}}>member</span>
            </div>
          ))}
        </div>
        <div style={{marginTop:16}}>
          <div className="wf-kicker">Links · बाहर</div>
          <div style={{marginTop:6, fontSize:12, fontFamily:'Courier New, monospace'}}>↗ ravikumar.com · ↗ soundcloud · ↗ instagram</div>
        </div>
      </div>
    </div>
  </div>
);

const ProfMobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1200}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
      <span>←</span><div className="wf-h h4" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Profile</div><span>⋯</span>
    </div>
    <div style={{height:100, background:'var(--wf-paper-2)', position:'relative'}}>
      <div style={{position:'absolute', inset:0, background:'repeating-linear-gradient(135deg, transparent 0 8px, rgba(58,74,115,0.14) 8px 9px)'}}/>
    </div>
    <div style={{padding:'0 16px', marginTop:-30}}>
      <div style={{width:70, height:70, borderRadius:'50%', background:'var(--wf-paper)', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Courier New, monospace'}}>RK</div>
      <div style={{marginTop:8}}><Bilingual en="Ravi Kumar" hi="रवि कुमार" size="h3"/></div>
      <div style={{marginTop:2, fontSize:12, fontStyle:'italic'}}>Folk musician · Historian</div>
      <div style={{marginTop:4, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>SAMASTIPUR → TORONTO</div>
      <div style={{marginTop:10, display:'flex', gap:6}}><span className="wf-btn sm">Message</span><span className="wf-btn accent sm">Follow</span></div>
    </div>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Origin · मूल</div>
      <div style={{marginTop:6, border:'1.5px solid var(--wf-line)', padding:12, background:'var(--wf-paper-2)'}}>
        <div className="wf-h h3" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Samastipur · समस्तीपुर</div>
        <div style={{marginTop:8, height:110, position:'relative'}}><BiharMap style={{width:'100%', height:'100%'}} highlight={{x:180,y:180,id:"s"}}/></div>
      </div>
    </div>
    <div style={{padding:'0 16px'}}>
      <div className="wf-kicker">Cultures I carry</div>
      <div style={{marginTop:8, display:'flex', gap:6, flexWrap:'wrap'}}>
        {["Thumri","Thekua","Chhath","Maithili"].map((n,i)=>(<span key={i} className="wf-pill">{n}</span>))}
      </div>
    </div>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker">Achievements</div>
      <div style={{marginTop:8, display:'flex', gap:8, flexWrap:'wrap'}}>
        {["lotus","diamond","sun","fish"].map((m,i)=>(
          <div key={i} style={{width:54, height:54, border:'1.5px solid var(--wf-gold)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--wf-paper-2)'}}>
            <Ornament kind={m} size={18}/>
          </div>
        ))}
      </div>
    </div>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker">Communities · 4</div>
      {["Mithila Painters Circle","Biharis of Toronto"].map((n,i)=>(
        <div key={i} style={{padding:'6px 0', fontSize:13, borderBottom:'1px dashed var(--wf-line-soft)'}}>{n}</div>
      ))}
    </div>
  </div>
);

Object.assign(window, { ProfV1, ProfV2, ProfV3, ProfMobile });
