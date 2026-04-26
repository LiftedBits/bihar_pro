// Refined Home Page Wireframes — pushing further on the editorial direction
// R1: Front Page Refined — pushed asymmetric collage, more modules, richer hierarchy
// R2: Today in Bihar — festival/season-aware, time-of-day reshapes the page
// R3: Your Bihar — logged-in personalized home (newspaper curated by origin/interests)

// ──────────────────────────────────────────────────────────────
// Shared refined nav (denser, with date strip + language)
// ──────────────────────────────────────────────────────────────
const RHomeNav = ({ user, season }) => (
  <>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 32px', borderBottom:'1px solid var(--wf-line)'}}>
      <div style={{display:'flex', alignItems:'baseline', gap:10}}>
        <Ornament kind="lotus" size={18}/>
        <span className="wf-h h2" style={{fontFamily:'Noto Serif Devanagari, serif', letterSpacing:'-0.01em'}}>Bihar</span>
        <span className="wf-deva" style={{fontSize:16, opacity:0.85}}>· बिहार</span>
        <span style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.18em', marginLeft:6, paddingLeft:10, borderLeft:'1px solid var(--wf-line-soft)'}}>
          A LIVING ARCHIVE
        </span>
      </div>
      <div style={{display:'flex', gap:24, fontSize:13, color:'var(--wf-ink-2)'}}>
        <span>Map</span><span>Cultures</span><span>Communities</span><span>Stories</span><span>About</span>
      </div>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <span style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>EN ↕</span>
        <span style={{fontSize:13}}>⌕</span>
        {user ? <Av size={28} label={user}/> : <span className="wf-btn sm">Sign in</span>}
      </div>
    </div>
    <div style={{display:'flex', justifyContent:'space-between', padding:'6px 32px', borderBottom:'1px solid var(--wf-line-soft)', fontSize:10, fontFamily:'Courier New, monospace', letterSpacing:'0.14em', color:'var(--wf-ink-3)', background:'var(--wf-paper-2)'}}>
      <span>VOL XII · ISSUE CXXII · वैशाख १९४८</span>
      <span style={{color:'var(--wf-accent)'}}>{season || 'IN SEASON · CHHATH BEGINS IN 184 DAYS'}</span>
      <span>SAT · 24 APR 2026 · BIHARI DIASPORA · 41 COUNTRIES</span>
    </div>
  </>
);

// Tiny shared “in this issue” strip
const IssueStrip = () => (
  <div style={{padding:'10px 32px', borderBottom:'1px solid var(--wf-line-soft)', display:'flex', gap:18, alignItems:'center', fontSize:12, color:'var(--wf-ink-2)'}}>
    <span className="wf-kicker" style={{margin:0}}>In this issue</span>
    <span style={{color:'var(--wf-ink-3)'}}>·</span>
    {["Madhubani","Walking to Nalanda","11 Chhaths of thekua","Bhojpuri lullabies, mapped","A letter from Toronto"].map((s,i)=>(
      <React.Fragment key={i}>
        <span>{s}</span>{i<4 && <span style={{color:'var(--wf-ink-3)'}}>·</span>}
      </React.Fragment>
    ))}
    <span style={{marginLeft:'auto', fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>↗ all stories</span>
  </div>
);

// ══════════════════════════════════════════════════════════════
// R1 — FRONT PAGE REFINED
// pushed-further asymmetric collage; more modules; richer hierarchy
// ══════════════════════════════════════════════════════════════
const HomeR1 = ({ width = 1200 }) => (
  <div className="wf wf-paper" style={{width, minHeight:2600, position:'relative'}}>
    <RHomeNav/>
    <IssueStrip/>

    {/* Masthead — broadsheet */}
    <div style={{padding:'34px 60px 18px', textAlign:'center', position:'relative', borderBottom:'1px solid var(--wf-line)'}}>
      <CornerKolam corner="tl" size={26}/><CornerKolam corner="tr" size={26}/>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>The Bihari · since 2024</div>
      <div className="wf-h" style={{fontSize:64, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6, letterSpacing:'-0.02em'}}>
        Bihar, told in pieces
      </div>
      <div className="wf-deva" style={{fontSize:24, opacity:0.85, marginTop:2}}>बिहार की एक कहानी</div>
      <div style={{margin:'14px auto 0', width:'60%'}}><Divider motif="lotus" compact/></div>
      <div style={{marginTop:8, fontStyle:'italic', fontSize:14, color:'var(--wf-ink-2)', maxWidth:560, margin:'10px auto 0'}}>
        a land where every river has a story, every wall a painting, every meal a memory.
      </div>
    </div>

    {/* HERO — three-column broadsheet front */}
    <div style={{padding:'30px 60px 0', display:'grid', gridTemplateColumns:'1fr 2fr 1fr', gap:28}}>
      {/* Left rail — Today */}
      <div>
        <div className="wf-kicker">Today · आज</div>
        <div style={{marginTop:10, padding:14, background:'var(--wf-paper-2)', border:'1.5px solid var(--wf-line-soft)'}}>
          <div className="wf-h h3" style={{fontFamily:'Noto Serif Devanagari, serif'}}>24 April · वैशाख ११</div>
          <div style={{marginTop:8, fontStyle:'italic', fontSize:13, color:'var(--wf-ink-2)'}}>
            "On this day in 1540, Sher Shah Suri laid the Grand Trunk Road through Sasaram."
          </div>
          <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>
            SUNRISE 5:21 · SUNSET 18:38
          </div>
        </div>
        <div style={{marginTop:18}}>
          <div className="wf-kicker">Word of the week</div>
          <div style={{marginTop:8, border:'1.5px solid var(--wf-line)', padding:14}}>
            <div className="wf-h" style={{fontSize:38, fontFamily:'Noto Serif Devanagari, serif'}}>गमछा</div>
            <div style={{fontSize:11, color:'var(--wf-ink-2)', fontFamily:'Courier New, monospace', marginTop:2}}>gamchha · Bhojpuri</div>
            <div style={{marginTop:8, fontStyle:'italic', fontSize:13}}>a cotton towel; also turban, shade, affection</div>
            <div style={{marginTop:10, fontSize:11, color:'var(--wf-ink-3)'}}>↗ pronunciation · ↗ usage</div>
          </div>
        </div>
        <div style={{marginTop:18}}>
          <div className="wf-kicker">Numbers · संख्या</div>
          <div style={{marginTop:8, fontSize:13}}>
            <div style={{padding:'5px 0', borderBottom:'1px dashed var(--wf-line-soft)', display:'flex', justifyContent:'space-between'}}><span>Cultures archived</span><span style={{fontFamily:'Courier New, monospace'}}>1,284</span></div>
            <div style={{padding:'5px 0', borderBottom:'1px dashed var(--wf-line-soft)', display:'flex', justifyContent:'space-between'}}><span>Stories told</span><span style={{fontFamily:'Courier New, monospace'}}>4,112</span></div>
            <div style={{padding:'5px 0', borderBottom:'1px dashed var(--wf-line-soft)', display:'flex', justifyContent:'space-between'}}><span>Profiles</span><span style={{fontFamily:'Courier New, monospace'}}>11,431</span></div>
            <div style={{padding:'5px 0', display:'flex', justifyContent:'space-between'}}><span>Countries</span><span style={{fontFamily:'Courier New, monospace'}}>41</span></div>
          </div>
        </div>
      </div>

      {/* Center — main editorial */}
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Featured story</div>
        <div className="wf-h" style={{fontSize:52, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6, lineHeight:1.05}}>
          The wall that<br/><span style={{fontStyle:'italic', color:'var(--wf-accent)'}}>remembers</span> a wedding
        </div>
        <div className="wf-deva" style={{fontSize:20, marginTop:6, opacity:0.85}}>एक दीवार जो शादी याद रखती है</div>
        <div style={{marginTop:10, fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          By Sita Jha · 12 min read · April 2026
        </div>
        <Ph label="hero photo · Madhubani artist & wall, Jitwarpur" style={{height:380, marginTop:14}}/>
        <div style={{marginTop:14, columnCount:2, columnGap:24}}>
          <span style={{float:'left', fontSize:54, lineHeight:0.85, fontFamily:'Noto Serif Devanagari, serif', marginRight:8, color:'var(--wf-accent)'}}>I</span>
          <Lines n={6} start={100} end={70}/>
          <Lines n={6} start={100} end={70}/>
        </div>
        <div style={{marginTop:14}}><span className="wf-btn solid">Read the full story →</span><span className="wf-btn sm" style={{marginLeft:6}}>Save</span></div>
      </div>

      {/* Right rail */}
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Diaspora dispatch</div>
        <Ph label="dispatch photo" style={{height:140, marginTop:8}}/>
        <div className="wf-h h3" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif'}}>Chhath, from Queens</div>
        <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>Vikram P. · NY → Patna</div>
        <div style={{marginTop:8}}><Lines n={4} start={95} end={60}/></div>
        <div style={{marginTop:8, fontSize:11, color:'var(--wf-ink-3)'}}>↗ Read · ↗ All dispatches</div>

        <div style={{marginTop:22}}>
          <div className="wf-kicker">Recipe</div>
          <div style={{marginTop:8, fontSize:14, fontWeight:700}}>Eleven Chhaths of thekua</div>
          <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>By Asha Devi · 8 min</div>
          <div style={{marginTop:8}}><Lines n={3} start={90} end={50}/></div>
        </div>

        <div style={{marginTop:22, padding:14, border:'1.5px dashed var(--wf-accent)', background:'rgba(184,67,46,0.04)'}}>
          <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Contribute</div>
          <div style={{marginTop:6, fontSize:13, fontStyle:'italic'}}>A photo from your village. A song you remember. A correction.</div>
          <div style={{marginTop:10}}><span className="wf-btn accent sm">Add a piece →</span></div>
        </div>
      </div>
    </div>

    <div style={{padding:'34px 60px'}}><Divider motif="fish"/></div>

    {/* CHAPTER · the land — map band */}
    <div style={{padding:'10px 60px 30px', display:'grid', gridTemplateColumns:'1fr 2fr', gap:32, alignItems:'center', background:'rgba(184,134,58,0.05)'}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Chapter I · The land</div>
        <div className="wf-h" style={{fontSize:42, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:8}}>
          Begin where the rivers do.
        </div>
        <div className="wf-deva" style={{fontSize:18, opacity:0.85, marginTop:2}}>नदी से आरंभ करें</div>
        <div style={{marginTop:12}}><Lines n={4}/></div>
        <div style={{marginTop:16, display:'flex', gap:10}}>
          <span className="wf-btn solid">Open the map →</span>
          <span className="wf-btn sm">Browse 38 districts</span>
        </div>
        <div style={{marginTop:16, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          1,284 places · 38 districts · 41 countries of diaspora
        </div>
      </div>
      <div style={{position:'relative', height:280}}>
        <BiharMap style={{width:'100%', height:'100%'}}/>
        <Note style={{top:-10, right:10}} rot={3}>map preview · pan/zoom on hover</Note>
      </div>
    </div>

    {/* CHAPTER · cultures — 4-up with featured tall */}
    <div style={{padding:'30px 60px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <div>
          <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Chapter II · Cultures in season</div>
          <div className="wf-h" style={{fontSize:38, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6}}>Four quiet masters, waiting.</div>
        </div>
        <span className="wf-btn">All 312 cultures →</span>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap:18, marginTop:18}}>
        <div>
          <Ph label="madhubani — featured" style={{height:300}}/>
          <div className="wf-kicker" style={{marginTop:8, color:'var(--wf-gold)'}}>Featured · Art form</div>
          <Bilingual en="Madhubani" hi="मधुबनी" size="h2" inline/>
          <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:4}}>1,284 follow · 6 communities</div>
          <div style={{marginTop:8}}><Lines n={3} start={95} end={70}/></div>
          <div style={{marginTop:10, fontSize:11, color:'var(--wf-ink-3)'}}>↗ Open the entry</div>
        </div>
        {[["Sujani","सुजनी","Embroidery","var(--wf-gold)"],["Thekua","ठेकुआ","Cuisine","var(--wf-accent)"],["Sohar","सोहर","Birth songs","var(--wf-green)"]].map(([en,hi,c,col],i)=>(
          <div key={i}>
            <Ph label={en.toLowerCase()} style={{height:160}}/>
            <div className="wf-kicker" style={{marginTop:8, color:col}}>{c}</div>
            <Bilingual en={en} hi={hi} size="h3" inline/>
            <div style={{marginTop:6}}><Lines n={2} start={85} end={55}/></div>
            <div style={{marginTop:8, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>↗ entry</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{padding:'12px 60px'}}><Divider motif="diamond"/></div>

    {/* CHAPTER · voices */}
    <div style={{padding:'18px 60px', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:36}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Chapter III · Voices</div>
        <div className="wf-h" style={{fontSize:34, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6}}>
          Letters from everywhere Bihar is.
        </div>
        {[
          ["Ravi Kumar","Samastipur → Toronto","RK","\"My grandmother's dholak still sounds the same — even on a frozen morning in Scarborough.\""],
          ["Asha Devi","Gaya → Gaya","AD","\"The thekua is not a recipe; it is a way of counting one's mothers.\""],
          ["Mira Singh","Darbhanga → Berlin","MS","\"Maithili is not a language I learned. It is a language that learned me.\""],
        ].map(([n,o,a,q],k)=>(
          <div key={k} style={{display:'flex', gap:14, padding:'14px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <Av size={42} label={a}/>
            <div style={{flex:1}}>
              <div style={{fontSize:13, fontWeight:700}}>{n} <span style={{fontWeight:400, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', fontSize:11}}>· {o}</span></div>
              <div style={{marginTop:6, borderLeft:'2px solid var(--wf-gold)', paddingLeft:12, fontStyle:'italic', fontSize:14}}>{q}</div>
            </div>
          </div>
        ))}
        <div style={{marginTop:12}}><span className="wf-btn">More voices →</span></div>
      </div>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Cultural calendar</div>
        <div style={{marginTop:10}}>
          {[["APR","28","Chhath prep meetup","Queens, NY"],["MAY","03","Madhubani circle","Patna"],["MAY","12","Bhojpuri poets · online","Worldwide"],["MAY","21","Vesak at Bodh Gaya","Bodh Gaya"],["JUN","08","Sujani embroidery","Bhusura"]].map(([m,d,t,loc],i)=>(
            <div key={i} style={{display:'flex', gap:12, padding:'10px 0', borderBottom:'1px solid var(--wf-line-soft)'}}>
              <div style={{border:'1.5px solid var(--wf-line)', padding:'4px 8px', textAlign:'center', width:46, flexShrink:0}}>
                <div style={{fontSize:9, letterSpacing:'0.14em'}}>{m}</div>
                <div style={{fontSize:18, fontWeight:700, lineHeight:1}}>{d}</div>
              </div>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:13, fontWeight:700}}>{t}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{loc}</div>
              </div>
              <span className="wf-btn sm">RSVP</span>
            </div>
          ))}
        </div>
        <div style={{marginTop:10}}><span className="wf-btn sm">Full calendar →</span></div>
      </div>
    </div>

    <div style={{padding:'30px 60px'}}><Divider motif="sun"/></div>

    {/* Browse by theme + Recent contributions */}
    <div style={{padding:'10px 60px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:36}}>
      <div>
        <div className="wf-kicker">Browse by theme · विषय</div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:8, marginTop:10}}>
          {[
            ["Food","भोजन","var(--wf-accent)"],
            ["Music","संगीत","var(--wf-green)"],
            ["Faith","आस्था","var(--wf-gold)"],
            ["Festivals","पर्व","var(--wf-accent)"],
            ["Painting","चित्रकला","var(--wf-gold)"],
            ["Language","भाषा","var(--wf-indigo)"],
            ["Crafts","शिल्प","var(--wf-gold)"],
            ["Land","भूमि","var(--wf-green)"],
            ["History","इतिहास","var(--wf-indigo)"],
          ].map(([en,hi,c],i)=>(
            <div key={i} style={{border:`1.5px solid ${c}`, padding:'12px 10px', textAlign:'center'}}>
              <div className="wf-h h4" style={{color:c}}>{en}</div>
              <div className="wf-deva" style={{fontSize:13, opacity:0.85}}>{hi}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="wf-kicker">Living archive · recent contributions</div>
        <div style={{marginTop:10}}>
          {[
            ["A photo of my grandmother's tilak","Sita J. · Patna","2h ago","photo"],
            ["Sohar lyrics — मेरी अम्मा का गाना","Asha D. · Gaya","6h ago","text"],
            ["Madhubani correction · kachni vs godna","Vikram P. · NY","yesterday","edit"],
            ["A field recording of dholak","Ravi K. · Samastipur","3d ago","audio"],
          ].map(([t,u,when,k],i)=>(
            <div key={i} style={{padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <div style={{fontSize:13, fontWeight:700}}>{t}</div>
                <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>{k.toUpperCase()}</div>
              </div>
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{u} · {when}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:10}}><span className="wf-btn sm">All contributions →</span></div>
      </div>
    </div>

    <div style={{padding:'30px 60px'}}><Divider motif="lotus"/></div>

    {/* People to follow + Communities */}
    <div style={{padding:'10px 60px', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:36}}>
      <div>
        <div className="wf-kicker">People to follow · नए लोग</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:12}}>
          {[
            ["Sita Jha","Madhubani painter, Jitwarpur","SJ","Founding 100"],
            ["Ravi Kumar","Folk musician, Toronto","RK","Storyteller"],
            ["Asha Devi","Cook & writer, Gaya","AD","Chhath Warden"],
            ["Vikram P.","Historian, NYC","VP","Archivist"],
          ].map(([n,b,a,badge],i)=>(
            <div key={i} style={{border:'1px solid var(--wf-line-soft)', padding:12, display:'flex', gap:10}}>
              <Av size={42} label={a}/>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:13, fontWeight:700}}>{n}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)', fontStyle:'italic'}}>{b}</div>
                <div style={{marginTop:6, fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-gold)', letterSpacing:'0.1em'}}>★ {badge.toUpperCase()}</div>
              </div>
              <span className="wf-btn sm">Follow</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="wf-kicker">Active communities</div>
        <div style={{marginTop:10}}>
          {[["Mithila Painters Circle",312],["Bhojpuri Poets",184],["Biharis of Bangalore",4221],["Chhath Volunteers Global",892]].map(([n,m],i)=>(
            <div key={i} style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <Ornament kind={["lotus","fish","sun","diamond"][i]} size={14}/>
                <span style={{fontSize:13}}>{n}</span>
              </div>
              <span style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{m.toLocaleString()} members</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Closing strip */}
    <div style={{marginTop:40, padding:'30px 60px', textAlign:'center', background:'rgba(58,74,115,0.05)', borderTop:'2px solid var(--wf-line)'}}>
      <div style={{width:160, margin:'0 auto'}}><Divider motif="diamond" compact/></div>
      <div className="wf-h" style={{fontSize:32, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:14}}>
        Add your piece to the archive.
      </div>
      <div className="wf-deva" style={{fontSize:18, marginTop:2, opacity:0.85}}>अपना अंश जोड़ें</div>
      <div style={{marginTop:14, display:'flex', gap:10, justifyContent:'center'}}>
        <span className="wf-btn solid">Sign in · प्रवेश</span>
        <span className="wf-btn">A weekly letter</span>
      </div>
    </div>

    {/* Footer */}
    <div style={{padding:'24px 60px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap:22, background:'var(--wf-paper-2)', borderTop:'1px solid var(--wf-line)'}}>
      <div>
        <div className="wf-h h3">Bihar · बिहार</div>
        <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-2)', maxWidth:280, fontStyle:'italic'}}>a living archive, a gathering place, a love letter.</div>
        <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>EN · हिन्दी · भोजपुरी · मैथिली · मगही</div>
      </div>
      {["Explore","Contribute","About","Legal"].map((h,i)=>(
        <div key={i}>
          <div className="wf-kicker">{h}</div>
          <div style={{marginTop:8}}><Lines n={4} start={80} end={45}/></div>
        </div>
      ))}
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════
// R2 — TODAY IN BIHAR (festival/season-aware)
// page reshapes by season; Chhath/Holi/Sonepur take over the front
// ══════════════════════════════════════════════════════════════
const HomeR2 = ({ width = 1200 }) => (
  <div className="wf wf-paper" style={{width, minHeight:2400, position:'relative'}}>
    <RHomeNav season="CHHATH SEASON · DAY 2 OF 4 · खरना"/>

    {/* SEASON BAND — full bleed, ritual-tinted */}
    <div style={{padding:'30px 60px', background:'rgba(184,67,46,0.07)', borderBottom:'1.5px solid var(--wf-accent)', position:'relative'}}>
      <CornerKolam corner="tl" size={28} color="var(--wf-accent)"/>
      <CornerKolam corner="tr" size={28} color="var(--wf-accent)"/>
      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:36, alignItems:'center'}}>
        <div>
          <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>The season · ऋतु</div>
          <div className="wf-h" style={{fontSize:62, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6, lineHeight:1, letterSpacing:'-0.02em'}}>
            Chhath has begun.
          </div>
          <div className="wf-deva" style={{fontSize:30, marginTop:6, color:'var(--wf-accent)'}}>छठ शुरू हो गया है</div>
          <div style={{marginTop:14, fontStyle:'italic', fontSize:16, color:'var(--wf-ink-2)', maxWidth:480}}>
            Four days of sun, water, and the daughters of Bihar. Today is खरना — the second.
          </div>
          <div style={{marginTop:18, display:'flex', gap:10}}>
            <span className="wf-btn accent">Open the Chhath page →</span>
            <span className="wf-btn">Find a ghat near you</span>
          </div>
        </div>
        {/* Four-day timeline */}
        <div>
          <div className="wf-kicker">Today · Day 2 of 4</div>
          <div style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:8, position:'relative'}}>
            <div style={{position:'absolute', top:14, left:'12%', right:'12%', height:1, borderTop:'1.5px dashed var(--wf-accent)'}}/>
            {[["1","नहाय-खाय","yesterday"],["2","खरना","today"],["3","संध्या","tmrw"],["4","उषा","Mon"]].map(([n,hi,when],i)=>(
              <div key={i} style={{textAlign:'center', position:'relative'}}>
                <div style={{width:30, height:30, borderRadius:99, background:i===1?'var(--wf-accent)':'var(--wf-paper)', border:`2px solid var(--wf-accent)`, color:i===1?'var(--wf-paper)':'var(--wf-accent)', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Courier New, monospace', fontWeight:700, fontSize:13}}>{n}</div>
                <div style={{marginTop:8, fontSize:14, fontFamily:'Noto Serif Devanagari, serif', fontWeight:i===1?700:400}}>{hi}</div>
                <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:2, letterSpacing:'0.1em'}}>{when.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:14, padding:10, border:'1.5px solid var(--wf-accent)', background:'var(--wf-paper)', textAlign:'center'}}>
            <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Sunset arghya · tomorrow</div>
            <div style={{fontSize:18, fontFamily:'Noto Serif Devanagari, serif', marginTop:4, fontWeight:700}}>17:54 · Patna · Ganga ghat</div>
          </div>
        </div>
      </div>
    </div>

    {/* Season-tied modules */}
    <div style={{padding:'30px 60px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:22}}>
      {[
        ["The recipe","Eleven Chhaths of thekua","var(--wf-accent)","recipe · 8 min · Asha Devi"],
        ["The song","Sohar at sunrise","var(--wf-green)","audio · 4:18 · Sita Devi"],
        ["The story","Why we face the setting sun","var(--wf-gold)","essay · 14 min · Vikram P."]
      ].map(([k,t,c,m],i)=>(
        <div key={i} style={{border:`1.5px solid ${c}`, padding:14}}>
          <div className="wf-kicker" style={{color:c}}>{k}</div>
          <Ph label="" style={{height:140, marginTop:8}}/>
          <div className="wf-h h3" style={{marginTop:10, fontFamily:'Noto Serif Devanagari, serif'}}>{t}</div>
          <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:4}}>{m}</div>
        </div>
      ))}
    </div>

    {/* Where Chhath is happening */}
    <div style={{padding:'10px 60px 30px', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:32}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Ghats lit tonight · आज जलते घाट</div>
        <div className="wf-h h2" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>184 ghats, 41 countries</div>
        <div style={{marginTop:14, height:280, position:'relative', border:'1.5px solid var(--wf-line-soft)', background:'var(--wf-paper-2)'}}>
          <BiharMap style={{width:'100%', height:'100%'}}/>
          <Note style={{top:8, right:14}} rot={2}>dots = ghats lit tonight ·<br/>diaspora locations included</Note>
        </div>
        <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          PATNA 24 · BHAGALPUR 18 · CHHAPRA 11 · LONDON 6 · NY 4 · TORONTO 3 · +138
        </div>
      </div>
      <div>
        <div className="wf-kicker">Chhath events · 142</div>
        <div style={{marginTop:10}}>
          {[
            ["Sat 4:30am","Sunrise arghya · Ulsoor","Bangalore","142"],
            ["Tonight 6pm","Sunset arghya · Ganga ghat","Patna","320"],
            ["Sun 5am","Diaspora chhath · Hudson","NYC","58"],
            ["Sun 6am","Mississauga ghat","Toronto","41"],
          ].map(([when,t,loc,n],i)=>(
            <div key={i} style={{padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div style={{fontSize:13, fontWeight:700}}>{t}</div>
                <div style={{fontSize:11, color:'var(--wf-accent)', fontFamily:'Courier New, monospace'}}>{n} going</div>
              </div>
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{when} · {loc}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:10}}><span className="wf-btn">All Chhath events →</span></div>
      </div>
    </div>

    <div style={{padding:'10px 60px'}}><Divider motif="sun"/></div>

    {/* But the rest of Bihar continues */}
    <div style={{padding:'30px 60px'}}>
      <div className="wf-kicker">Beyond the season · ऋतु से परे</div>
      <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
        And in the meantime, Bihar continues.
      </div>
    </div>
    <div style={{padding:'0 60px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:22}}>
      <div>
        <Ph label="non-season feature" style={{height:280}}/>
        <div className="wf-kicker" style={{marginTop:10, color:'var(--wf-gold)'}}>Featured · ongoing</div>
        <div className="wf-h h2" style={{marginTop:4, fontFamily:'Noto Serif Devanagari, serif'}}>The wall that remembers a wedding</div>
        <div style={{marginTop:8}}><Lines n={3}/></div>
      </div>
      <div>
        <div className="wf-kicker">Other festivals soon</div>
        {[["IN 28 DAYS","Vesak","Bodh Gaya"],["IN 51 DAYS","Vat Savitri","statewide"],["IN 184 DAYS","Sonepur Mela","Sonepur"]].map(([t,n,p],i)=>(
          <div key={i} style={{padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.12em'}}>{t}</div>
            <div style={{fontSize:14, fontWeight:700, marginTop:2}}>{n}</div>
            <div style={{fontSize:11, color:'var(--wf-ink-3)'}}>{p}</div>
          </div>
        ))}
      </div>
      <div>
        <div className="wf-kicker">Living archive · today</div>
        {["A photo from a Patna gali","A correction · Sujani","Sohar lyrics added"].map((t,i)=>(
          <div key={i} style={{padding:'8px 0', borderBottom:'1px dashed var(--wf-line-soft)', fontSize:13}}>· {t}</div>
        ))}
      </div>
    </div>

    {/* Footer (compact) */}
    <div style={{marginTop:40, padding:'24px 60px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:22, background:'var(--wf-paper-2)', borderTop:'1px solid var(--wf-line)'}}>
      <div>
        <div className="wf-h h3">Bihar · बिहार</div>
        <div style={{marginTop:6, fontSize:12, fontStyle:'italic', color:'var(--wf-ink-2)'}}>The page reshapes itself with the season.</div>
      </div>
      {["Explore","Contribute","About"].map((h,i)=>(<div key={i}><div className="wf-kicker">{h}</div><div style={{marginTop:8}}><Lines n={4} start={80} end={45}/></div></div>))}
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════════
// R3 — YOUR BIHAR (logged-in personal newspaper)
// curated by origin (Samastipur), interests (music, food), follows
// ══════════════════════════════════════════════════════════════
const HomeR3 = ({ width = 1200 }) => (
  <div className="wf wf-paper" style={{width, minHeight:2400, position:'relative'}}>
    <RHomeNav user="RK"/>

    {/* Greeting band */}
    <div style={{padding:'24px 60px', borderBottom:'1px solid var(--wf-line)', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:30, alignItems:'center'}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Saturday morning · नमस्कार</div>
        <div className="wf-h" style={{fontSize:46, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, marginTop:6}}>
          Welcome back, Ravi.
        </div>
        <div style={{marginTop:6, fontSize:15, fontStyle:'italic', color:'var(--wf-ink-2)'}}>
          Today's Bihar, curated for someone from Samastipur, in Toronto, who loves dholak and thekua.
        </div>
      </div>
      <div style={{display:'flex', gap:8, justifyContent:'flex-end', flexWrap:'wrap'}}>
        <span className="wf-pill" style={{borderColor:'var(--wf-gold)', color:'var(--wf-gold)'}}>Samastipur</span>
        <span className="wf-pill" style={{borderColor:'var(--wf-green)', color:'var(--wf-green)'}}>Music</span>
        <span className="wf-pill" style={{borderColor:'var(--wf-accent)', color:'var(--wf-accent)'}}>Food</span>
        <span className="wf-pill">Maithili</span>
        <span className="wf-pill">Diaspora</span>
        <span className="wf-pill" style={{borderStyle:'dashed', color:'var(--wf-ink-3)'}}>+ edit interests</span>
      </div>
    </div>

    {/* Continue reading */}
    <div style={{padding:'22px 60px', borderBottom:'1px solid var(--wf-line-soft)'}}>
      <div className="wf-kicker">Pick up where you left off</div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:18, marginTop:10}}>
        {[
          ["The wall that remembers a wedding","12 min","6 min left","85%"],
          ["Eleven Chhaths of thekua","8 min","2 min left","75%"],
          ["The boy who walked to Nalanda","18 min","11 min left","38%"]
        ].map(([t,total,left,pct],i)=>(
          <div key={i} style={{border:'1px solid var(--wf-line-soft)', padding:12, position:'relative'}}>
            <Ph label="" style={{height:90}}/>
            <div style={{fontSize:13, fontWeight:700, marginTop:8}}>{t}</div>
            <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:4}}>{total} · {left}</div>
            <div style={{marginTop:8, height:3, background:'var(--wf-line-soft)', position:'relative'}}>
              <div style={{position:'absolute', top:0, left:0, height:3, width:pct, background:'var(--wf-accent)'}}/>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* MAIN — three zones */}
    <div style={{padding:'26px 60px', display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:32}}>
      {/* Newspaper main */}
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>From your origin · समस्तीपुर</div>
        <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, fontSize:38}}>
          A dholak from your district, recorded last week.
        </div>
        <Ph label="audio waveform · field recording" style={{height:240, marginTop:14}}/>
        <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          By Sunita Mishra · 8 min audio · 4 days ago · Samastipur
        </div>
        <div style={{marginTop:10}}><Lines n={3}/></div>
        <div style={{marginTop:12, display:'flex', gap:8}}>
          <span className="wf-btn solid">Listen</span>
          <span className="wf-btn sm">Save</span>
          <span className="wf-btn sm">Share with diaspora</span>
        </div>

        <div style={{marginTop:30}}><Divider motif="fish"/></div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Because you saved a thekua recipe</div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:10}}>
          {[["Khaja, the older cousin","8 min · Vaishali"],["Tilkut, January's gold","6 min · Gaya"]].map(([t,m],i)=>(
            <div key={i} style={{border:'1px solid var(--wf-line-soft)', padding:10}}>
              <Ph label="" style={{height:140}}/>
              <div style={{fontSize:14, fontWeight:700, marginTop:8}}>{t}</div>
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{m}</div>
            </div>
          ))}
        </div>

        <div style={{marginTop:24}}><Divider motif="diamond"/></div>
        <div className="wf-kicker">From people you follow</div>
        {[
          ["Sita Jha","SJ","added a Madhubani sketch to her profile","2h ago"],
          ["Asha Devi","AD","started a thread: \"Best ghats in Patna for first-timers\"","6h ago"],
          ["Mira Singh","MS","contributed: Maithili lullaby, recorded","yesterday"],
        ].map(([n,a,act,when],i)=>(
          <div key={i} style={{display:'flex', gap:12, padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <Av size={32} label={a}/>
            <div style={{flex:1, fontSize:13}}>
              <span style={{fontWeight:700}}>{n}</span> {act}
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:2}}>{when}</div>
            </div>
            <span className="wf-btn sm">View</span>
          </div>
        ))}
      </div>

      {/* Right rail — village square */}
      <div>
        <div style={{padding:14, border:'1.5px solid var(--wf-accent)', background:'rgba(184,67,46,0.04)'}}>
          <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Near you · Toronto</div>
          <div style={{marginTop:8}}>
            {[["TONIGHT","Bhojpuri musicians @ Eaton","42 going"],["SUN","Mississauga Chhath ghat","41 going"],["NEXT WK","Maithili book club","18 going"]].map(([t,n,g],i)=>(
              <div key={i} style={{padding:'8px 0', borderBottom:i<2?'1px dashed var(--wf-line-soft)':'none'}}>
                <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-accent)', letterSpacing:'0.1em'}}>{t}</div>
                <div style={{fontSize:13, fontWeight:700, marginTop:2}}>{n}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)'}}>{g}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{marginTop:18, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Your communities · 4</div>
          {[["Mithila Painters","3 new posts"],["Biharis of Toronto","12 new"],["Chhath Volunteers","2 new"],["Bhojpuri Musicians","5 new"]].map(([n,p],i)=>(
            <div key={i} style={{padding:'8px 0', borderBottom:i<3?'1px dashed var(--wf-line-soft)':'none', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span style={{fontSize:13}}>{n}</span>
              <span style={{fontSize:11, color:'var(--wf-accent)', fontFamily:'Courier New, monospace'}}>{p}</span>
            </div>
          ))}
        </div>

        <div style={{marginTop:18, padding:14, border:'1px solid var(--wf-line)'}}>
          <div className="wf-kicker">Saved · 12</div>
          <div style={{marginTop:8, fontSize:13}}>
            {["Madhubani · the kachni style","Sohar lyrics — सोहर","Ulsoor ghat · Chhath '25"].map((s,i)=>(<div key={i} style={{padding:'4px 0', color:'var(--wf-ink-2)'}}>· {s}</div>))}
          </div>
          <div style={{marginTop:6, fontSize:11, color:'var(--wf-ink-3)'}}>↗ all saved</div>
        </div>

        <div style={{marginTop:18, padding:14, border:'1.5px dashed var(--wf-gold)', background:'rgba(184,134,58,0.04)'}}>
          <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>Suggestion</div>
          <div style={{marginTop:6, fontSize:13}}>You haven't filled in your <b>cultures-I-carry</b> yet.</div>
          <div style={{marginTop:8}}><span className="wf-btn sm">Add 3 cultures →</span></div>
        </div>
      </div>
    </div>

    <div style={{padding:'10px 60px'}}><Divider motif="sun"/></div>

    {/* On this day in your life */}
    <div style={{padding:'18px 60px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24}}>
      <div style={{padding:14, border:'1px solid var(--wf-line-soft)'}}>
        <div className="wf-kicker">On this day · आज</div>
        <div style={{marginTop:6, fontSize:14, fontWeight:700}}>You joined Bihar · 2 yrs ago</div>
        <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:4}}>"From Samastipur, currently Toronto."</div>
      </div>
      <div style={{padding:14, border:'1px solid var(--wf-line-soft)'}}>
        <div className="wf-kicker">Your recent contribution</div>
        <div style={{marginTop:6, fontSize:14, fontWeight:700}}>A field recording · dholak</div>
        <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:4}}>34 listens · 2 saved · 1 comment</div>
      </div>
      <div style={{padding:14, border:'1px solid var(--wf-line-soft)'}}>
        <div className="wf-kicker">A nudge</div>
        <div style={{marginTop:6, fontSize:14, fontStyle:'italic'}}>Your cousin Vikram is also on Bihar.</div>
        <div style={{marginTop:8}}><span className="wf-btn sm">Connect</span></div>
      </div>
    </div>

    {/* Edit your home — discoverable */}
    <div style={{padding:'24px 60px', borderTop:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <div>
        <div className="wf-kicker">Make this your home</div>
        <div style={{fontSize:13, fontStyle:'italic', color:'var(--wf-ink-2)', marginTop:4}}>Reorder modules · pick interests · turn off what you don't want</div>
      </div>
      <span className="wf-btn">Edit your home →</span>
    </div>

    {/* Footer */}
    <div style={{padding:'24px 60px', borderTop:'1px solid var(--wf-line)', display:'flex', justifyContent:'space-between', fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', background:'var(--wf-paper)'}}>
      <span>Bihar · बिहार · A living archive</span>
      <span>EN · हिन्दी · भोजपुरी · मैथिली · मगही</span>
      <span>Signed in as Ravi K. · ↗ profile</span>
    </div>
  </div>
);

Object.assign(window, { HomeR1, HomeR2, HomeR3, RHomeNav });
