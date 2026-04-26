// Event + Global components wireframes
// Event: 3 variations (classic, invitation-letter, ghat/ritual focused)
// Global: nav, search modal, footer, auth modal, empty, toasts

const EventNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', padding:'10px 20px', borderBottom:'1px solid var(--wf-line)'}}>
    <div style={{display:'flex', alignItems:'baseline', gap:6}}><span className="wf-h h3">Bihar</span><span className="wf-deva" style={{fontSize:12, opacity:0.85}}>· बिहार</span></div>
    <div style={{display:'flex', gap:16, fontSize:12, color:'var(--wf-ink-2)'}}><span>Map</span><span>Cultures</span><span>Communities</span><span>About</span></div>
    <div style={{display:'flex', gap:10}}><span style={{fontSize:12}}>⌕</span><Av size={24} label="AK"/></div>
  </div>
);

// V1 — Classic event
const EventV1 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1100}}>
    <EventNav/>
    <div style={{position:'relative'}}>
      <Ph label="event cover · Chhath at Ulsoor" style={{height:280, border:'none', borderBottom:'1px solid var(--wf-line)'}}/>
    </div>
    <div style={{padding:'22px 50px', display:'grid', gridTemplateColumns:'2fr 1fr', gap:30}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Festival · Chhath</div>
        <Bilingual en="Chhath prep meetup, Ulsoor lake" hi="छठ तैयारी · उल्सूर" size="h1"/>
        <div style={{marginTop:10, display:'flex', gap:18, fontSize:13, color:'var(--wf-ink-2)'}}>
          <span>📅 Sat, 28 Oct · 4:30 am</span>
          <span>📍 Ulsoor lake, Bangalore</span>
          <span>🪔 Hosted by Biharis of Bangalore</span>
        </div>
        <div style={{marginTop:18, display:'flex', gap:8}}>
          <span className="wf-btn accent">Going (142)</span>
          <span className="wf-btn">Interested (86)</span>
          <span className="wf-btn sm">Can't make it</span>
          <span className="wf-btn sm">Add to calendar</span>
          <span className="wf-btn sm">Share</span>
        </div>
        <div style={{marginTop:22}}><Divider motif="sun"/></div>
        <div className="wf-kicker" style={{marginTop:10}}>About</div>
        <div style={{marginTop:8}}><Lines n={5}/></div>
        <div style={{marginTop:14, borderLeft:'2px solid var(--wf-accent)', padding:'6px 12px', fontStyle:'italic', fontSize:14}}>
          "Bring sugarcane, bring family, bring a song your grandmother knew."
        </div>
        <Lines n={3}/>

        <div style={{marginTop:22}}><Divider motif="diamond"/></div>
        <div className="wf-kicker">Location</div>
        <div style={{marginTop:8, height:180, border:'1px solid var(--wf-line-soft)', background:'var(--wf-paper-2)', position:'relative'}}>
          <div style={{position:'absolute', inset:0, background:'repeating-linear-gradient(45deg, transparent 0 12px, rgba(0,0,0,0.05) 12px 13px)'}}/>
          <div style={{position:'absolute', top:'40%', left:'50%', transform:'translate(-50%,-50%)', textAlign:'center'}}>
            <Ornament kind="sun" size={24} color="var(--wf-accent)"/>
            <div style={{fontSize:12, fontFamily:'Courier New, monospace', marginTop:4}}>ULSOOR LAKE · WEST GHAT</div>
          </div>
        </div>
      </div>
      <div>
        <div style={{padding:14, border:'1.5px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
          <div className="wf-kicker">Hosted by</div>
          <div style={{marginTop:8, display:'flex', gap:8, alignItems:'center'}}>
            <div style={{width:40, height:40, borderRadius:'50%', border:'2px solid var(--wf-gold)', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--wf-paper)'}}><Ornament kind="lotus" size={16}/></div>
            <div>
              <div style={{fontSize:13, fontWeight:700}}>Biharis of Bangalore</div>
              <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>4,221 members</div>
            </div>
          </div>
        </div>
        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line-soft)'}}>
          <div className="wf-kicker">Linked culture</div>
          <div style={{marginTop:8, fontSize:14, fontWeight:700}}>Chhath · छठ</div>
          <div style={{fontSize:11, color:'var(--wf-ink-3)', marginTop:2}}>Four-day sun festival</div>
        </div>
        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line-soft)'}}>
          <div className="wf-kicker">Attendees · 142</div>
          <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:4}}>
            {["RK","SJ","AT","MS","VP","AD","+136"].map((i,k)=>(<Av key={k} size={28} label={i}/>))}
          </div>
          <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
            Origins · Patna 24 · Samastipur 18 · Bhagalpur 11 · +14 more
          </div>
        </div>
      </div>
    </div>
  </div>
);

// V2 — Invitation letter
const EventV2 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1100}}>
    <EventNav/>
    <div style={{padding:'50px 140px', textAlign:'center'}}>
      <div style={{border:'2px solid var(--wf-accent)', padding:'40px 50px', background:'var(--wf-paper)', position:'relative'}}>
        <CornerKolam corner="tl" size={24} color="var(--wf-accent)"/><CornerKolam corner="tr" size={24} color="var(--wf-accent)"/>
        <CornerKolam corner="bl" size={24} color="var(--wf-accent)"/><CornerKolam corner="br" size={24} color="var(--wf-accent)"/>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Invitation · आमंत्रण</div>
        <div style={{marginTop:18, fontStyle:'italic', fontSize:16, color:'var(--wf-ink-2)'}}>You, and anyone who carries a Bihari in their heart,<br/>are invited to</div>
        <div className="wf-h" style={{fontSize:46, marginTop:18, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>Chhath prep, at Ulsoor</div>
        <div className="wf-deva" style={{fontSize:22, marginTop:2, opacity:0.85}}>छठ की तैयारी</div>
        <div style={{margin:'20px auto 0', width:140}}><Divider motif="sun"/></div>
        <div style={{marginTop:18, display:'flex', justifyContent:'center', gap:50, fontFamily:'Noto Serif Devanagari, serif'}}>
          <div>
            <div className="wf-kicker">When</div>
            <div style={{fontSize:22, marginTop:4}}>Sat · 28 Oct</div>
            <div style={{fontSize:13, color:'var(--wf-ink-2)'}}>4:30 am — sunrise</div>
          </div>
          <div>
            <div className="wf-kicker">Where</div>
            <div style={{fontSize:22, marginTop:4}}>Ulsoor Lake</div>
            <div style={{fontSize:13, color:'var(--wf-ink-2)'}}>West ghat · Bangalore</div>
          </div>
          <div>
            <div className="wf-kicker">Who</div>
            <div style={{fontSize:22, marginTop:4}}>142 + you</div>
            <div style={{fontSize:13, color:'var(--wf-ink-2)'}}>Biharis of Bangalore</div>
          </div>
        </div>
        <div style={{marginTop:24, display:'flex', justifyContent:'center', gap:10}}>
          <span className="wf-btn accent">I'll be there · उपस्थित</span>
          <span className="wf-btn">Maybe</span>
          <span className="wf-btn sm">Add to calendar</span>
        </div>
        <div style={{marginTop:20, fontStyle:'italic', fontSize:13, color:'var(--wf-ink-2)'}}>
          "Bring sugarcane, bring family, bring a song your grandmother knew."
        </div>
      </div>
    </div>
    {/* Below the letter — supporting blocks */}
    <div style={{padding:'20px 140px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:18}}>
      <div style={{border:'1px solid var(--wf-line-soft)', padding:14}}>
        <div className="wf-kicker">About Chhath</div>
        <div style={{marginTop:8}}><Lines n={3}/></div>
        <div style={{marginTop:8}}><span className="wf-btn sm">Culture page →</span></div>
      </div>
      <div style={{border:'1px solid var(--wf-line-soft)', padding:14}}>
        <div className="wf-kicker">The ghat</div>
        <Ph label="map snippet" style={{height:100, marginTop:8}}/>
      </div>
      <div style={{border:'1px solid var(--wf-line-soft)', padding:14}}>
        <div className="wf-kicker">Attendees</div>
        <div style={{marginTop:8, display:'flex', flexWrap:'wrap', gap:3}}>
          {["RK","SJ","AT","MS","VP","AD","+136"].map((i,k)=>(<Av key={k} size={24} label={i}/>))}
        </div>
      </div>
    </div>
  </div>
);

// V3 — Ritual-focused
const EventV3 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1100}}>
    <EventNav/>
    <div style={{padding:'20px 40px 0'}}>
      <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Chhath · छठ · Day-by-day</div>
      <div className="wf-h" style={{fontSize:40, marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>Four mornings at Ulsoor</div>
    </div>
    {/* Horizontal days */}
    <div style={{padding:'18px 40px'}}>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16, position:'relative'}}>
        {/* Connecting line */}
        <div style={{position:'absolute', top:44, left:'12%', right:'12%', height:1, borderTop:'1.5px dashed var(--wf-accent)'}}/>
        {[
          ["Day 1","नहाय-खाय","Oct 26","Bathing & the first meal"],
          ["Day 2","खरना","Oct 27","Evening sweet kheer offering"],
          ["Day 3","संध्या अर्घ्य","Oct 28","Sunset offering at the ghat"],
          ["Day 4","उषा अर्घ्य","Oct 29","Sunrise — the return"],
        ].map(([d,hi,date,sub],i)=>(
          <div key={i} style={{textAlign:'center', position:'relative'}}>
            <div style={{width:30, height:30, borderRadius:99, background:'var(--wf-paper)', border:`2px solid ${i===2?'var(--wf-accent)':'var(--wf-line)'}`, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Courier New, monospace', fontSize:12, fontWeight:700, color:i===2?'var(--wf-accent)':'var(--wf-ink)'}}>{i+1}</div>
            <div style={{marginTop:12, padding:12, border:`1.5px solid ${i===2?'var(--wf-accent)':'var(--wf-line-soft)'}`, background:i===2?'rgba(184,67,46,0.05)':'var(--wf-paper)'}}>
              <div className="wf-kicker" style={{color:i===2?'var(--wf-accent)':'var(--wf-ink-3)'}}>{d} · {date}</div>
              <div className="wf-h h3" style={{marginTop:4, fontFamily:'Noto Serif Devanagari, serif'}}>{hi}</div>
              <div style={{fontSize:12, marginTop:6, fontStyle:'italic', color:'var(--wf-ink-2)'}}>{sub}</div>
              {i===2 && <div style={{marginTop:10}}><span className="wf-btn sm accent">This is the event</span></div>}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div style={{padding:'10px 40px'}}><Divider motif="sun"/></div>
    {/* What to bring + who's coming */}
    <div style={{padding:'14px 40px', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:30}}>
      <div>
        <div className="wf-kicker">What to bring · क्या लाएँ</div>
        <div style={{marginTop:10, display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
          {[["Sugarcane","गन्ना"],["Thekua","ठेकुआ"],["Daura (basket)","डौरा"],["Diya","दीया"],["Fruits","फल"],["Clean clothes","स्वच्छ वस्त्र"]].map(([en,hi],i)=>(
            <div key={i} style={{display:'flex', gap:10, alignItems:'center', padding:8, border:'1px dashed var(--wf-line-soft)'}}>
              <span style={{width:18, height:18, border:'1.5px solid var(--wf-line)', display:'inline-block'}}/>
              <div>
                <div style={{fontSize:13, fontWeight:700}}>{en}</div>
                <div className="wf-deva" style={{fontSize:12, opacity:0.8}}>{hi}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:14}}><span className="wf-btn">Full list & recipe →</span></div>
      </div>
      <div>
        <div style={{padding:14, border:'1.5px solid var(--wf-accent)', background:'rgba(184,67,46,0.04)', textAlign:'center'}}>
          <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Sunrise arghya · Oct 28</div>
          <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>04:30 am</div>
          <div style={{fontSize:12, color:'var(--wf-ink-2)'}}>Ulsoor lake · west ghat</div>
          <div style={{marginTop:14, display:'flex', justifyContent:'center', gap:8}}>
            <span className="wf-btn accent">Going (142)</span>
            <span className="wf-btn sm">Maybe</span>
          </div>
        </div>
        <div style={{marginTop:14, padding:14, border:'1px solid var(--wf-line-soft)'}}>
          <div className="wf-kicker">Attendees · diaspora origin</div>
          <div style={{marginTop:8, fontSize:12, fontFamily:'Courier New, monospace', color:'var(--wf-ink-2)'}}>
            Patna 24 · Samastipur 18 · Bhagalpur 11 · Gaya 9 · +14
          </div>
        </div>
      </div>
    </div>
  </div>
);

const EventMobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1000}}>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
      <span>←</span><div className="wf-h h4" style={{fontFamily:'Noto Serif Devanagari, serif'}}>Event</div><span>⋯</span>
    </div>
    <Ph label="cover" style={{height:160, border:'none'}}/>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Festival · Chhath</div>
      <Bilingual en="Chhath prep, Ulsoor" hi="छठ तैयारी" size="h3"/>
      <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-2)'}}>Sat 28 Oct · 4:30 am · Ulsoor lake</div>
      <div style={{marginTop:10, display:'flex', gap:6}}>
        <span className="wf-btn accent sm" style={{flex:1, justifyContent:'center'}}>Going</span>
        <span className="wf-btn sm">Maybe</span>
      </div>
    </div>
    <div style={{padding:'6px 16px'}}><Lines n={4}/></div>
    <div style={{padding:'10px 16px'}}><Divider motif="sun" compact/></div>
    <div style={{padding:'0 16px'}}>
      <div className="wf-kicker">What to bring</div>
      <div style={{marginTop:8, display:'grid', gridTemplateColumns:'1fr 1fr', gap:6}}>
        {["Sugarcane","Thekua","Diya","Fruits"].map((t,i)=>(
          <div key={i} style={{border:'1px dashed var(--wf-line-soft)', padding:'6px 8px', fontSize:12}}>· {t}</div>
        ))}
      </div>
    </div>
    <div style={{padding:'14px 16px'}}>
      <div className="wf-kicker">Hosted by</div>
      <div style={{marginTop:6, fontSize:13, fontWeight:700}}>Biharis of Bangalore</div>
      <div style={{fontSize:11, color:'var(--wf-ink-3)'}}>4,221 members</div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// Global components
// ─────────────────────────────────────────────────────────────

const GlobalComponents = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1700, padding:28, position:'relative'}}>
    <div className="wf-kicker">Global components</div>
    <div className="wf-h h1" style={{marginTop:4, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>The system, assembled</div>

    {/* Nav */}
    <div style={{marginTop:24}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>01 · Top nav</div>
      <div style={{marginTop:6, border:'1px solid var(--wf-line)'}}>
        <div style={{display:'flex', justifyContent:'space-between', padding:'12px 22px'}}>
          <div style={{display:'flex', alignItems:'baseline', gap:8}}>
            <Ornament kind="lotus" size={16}/>
            <span className="wf-h h3">Bihar</span>
            <span className="wf-deva" style={{fontSize:14, opacity:0.85}}>· बिहार</span>
          </div>
          <div style={{display:'flex', gap:22, fontSize:13, color:'var(--wf-ink-2)', alignItems:'center'}}>
            <span>Map</span><span>Cultures</span><span>Communities</span><span>About</span>
          </div>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <span style={{fontSize:13}}>⌕</span>
            <span style={{fontSize:13}}>🔔</span>
            <Av size={28} label="AK"/>
          </div>
        </div>
      </div>
    </div>

    {/* Search modal */}
    <div style={{marginTop:28}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>02 · Search modal</div>
      <div style={{marginTop:6, border:'1.5px solid var(--wf-line)', padding:'18px 22px', background:'var(--wf-paper-2)', maxWidth:620}}>
        <div style={{display:'flex', alignItems:'center', gap:10, borderBottom:'1.5px solid var(--wf-line)', paddingBottom:8}}>
          <span style={{fontSize:20}}>⌕</span>
          <span style={{fontSize:18, color:'var(--wf-ink-2)'}}>search places, cultures, people, communities…</span>
          <span style={{marginLeft:'auto', fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', border:'1px solid var(--wf-line-soft)', padding:'2px 6px'}}>ESC</span>
        </div>
        {[
          ["Places","MADHUBANI · मधुबनी",null,"Tirhut district"],
          ["Cultures","Madhubani painting",null,"Art form · 1,284 follow"],
          ["Communities","Mithila Painters Circle",null,"312 members"],
          ["People","Sita Devi",null,"Practitioner"],
        ].map(([cat,name,_,sub],i)=>(
          <div key={i} style={{display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <div style={{width:30, height:30, border:'1px solid var(--wf-line)', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <Ornament kind={["diamond","lotus","fish","sun"][i]} size={12}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>{cat.toUpperCase()}</div>
              <div style={{fontSize:14, fontWeight:700}}>{name}</div>
            </div>
            <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{sub}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Auth modal */}
    <div style={{marginTop:28}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>03 · Auth modal</div>
      <div style={{marginTop:6, border:'1.5px solid var(--wf-line)', padding:24, maxWidth:420, position:'relative'}}>
        <CornerKolam corner="tl" size={14}/><CornerKolam corner="tr" size={14}/>
        <div className="wf-kicker" style={{color:'var(--wf-gold)', textAlign:'center'}}>Welcome · स्वागत है</div>
        <div className="wf-h h2" style={{textAlign:'center', marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>Come home.</div>
        <div style={{textAlign:'center', fontStyle:'italic', marginTop:4, fontSize:13, color:'var(--wf-ink-2)'}}>Find where you're from, and where you're going.</div>
        <div style={{margin:'14px auto', width:80}}><Divider motif="diamond" compact/></div>
        <div style={{marginTop:10}}>
          <div style={{border:'1px solid var(--wf-line)', padding:'10px 12px', fontSize:13, color:'var(--wf-ink-3)'}}>Email or phone</div>
          <div style={{marginTop:8}}><span className="wf-btn solid" style={{width:'100%', justifyContent:'center'}}>Continue</span></div>
          <div style={{marginTop:10, fontSize:11, textAlign:'center', color:'var(--wf-ink-3)'}}>— or —</div>
          <div style={{marginTop:8, display:'flex', gap:6}}>
            <span className="wf-btn" style={{flex:1, justifyContent:'center'}}>Google</span>
            <span className="wf-btn" style={{flex:1, justifyContent:'center'}}>Apple</span>
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div style={{marginTop:28}}>
      <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>04 · Footer</div>
      <div style={{marginTop:6, border:'1px solid var(--wf-line)', padding:'22px 26px', background:'var(--wf-paper-2)', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap:22}}>
        <div>
          <div className="wf-h h3">Bihar · बिहार</div>
          <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-2)'}}>a living archive</div>
          <div style={{marginTop:12, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>EN · हिन्दी · भोजपुरी · मैथिली · मगही</div>
        </div>
        {["Explore","Contribute","About","Legal"].map((h,i)=>(
          <div key={i}>
            <div className="wf-kicker">{h}</div>
            <div style={{marginTop:8}}><Lines n={4} start={80} end={45}/></div>
          </div>
        ))}
      </div>
    </div>

    {/* Empty states & toasts & loaders */}
    <div style={{marginTop:28, display:'grid', gridTemplateColumns:'1fr 1fr', gap:22}}>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>05 · Empty state</div>
        <div style={{marginTop:6, border:'1.5px dashed var(--wf-line-soft)', padding:30, textAlign:'center', background:'var(--wf-paper-2)'}}>
          <Ornament kind="lotus" size={34} color="var(--wf-gold)"/>
          <div className="wf-h h3" style={{marginTop:10, fontFamily:'Noto Serif Devanagari, serif'}}>Your community awaits.</div>
          <div style={{marginTop:6, fontSize:13, fontStyle:'italic', color:'var(--wf-ink-2)', maxWidth:320, margin:'6px auto 0'}}>
            Find people from your district, your language, your favorite thekua recipe.
          </div>
          <div style={{marginTop:14}}><span className="wf-btn accent sm">Explore communities →</span></div>
        </div>

        <div className="wf-kicker" style={{color:'var(--wf-gold)', marginTop:18}}>06 · Loader (animated Kolam)</div>
        <div style={{marginTop:6, border:'1px solid var(--wf-line-soft)', padding:30, textAlign:'center'}}>
          <div style={{width:40, height:40, margin:'0 auto', border:'1.5px dashed var(--wf-gold)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <Ornament kind="kolam" size={14}/>
          </div>
          <div style={{marginTop:8, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>loading · रुकें</div>
        </div>
      </div>
      <div>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>07 · Toasts</div>
        <div style={{marginTop:6, display:'flex', flexDirection:'column', gap:8}}>
          {[
            ["Saved to Madhubani","✓","var(--wf-green)"],
            ["You joined Biharis of Bangalore","🪔","var(--wf-accent)"],
            ["Contribution submitted · awaiting review","⌛","var(--wf-gold)"],
            ["Offline — showing last seen","!","var(--wf-ink-3)"]
          ].map(([t,ic,c],i)=>(
            <div key={i} style={{border:`1.5px solid ${c}`, borderLeft:`4px solid ${c}`, padding:'10px 14px', background:'var(--wf-paper)', display:'flex', gap:10, alignItems:'center'}}>
              <span style={{fontSize:14}}>{ic}</span>
              <span style={{fontSize:13}}>{t}</span>
              <span style={{marginLeft:'auto', fontSize:11, color:'var(--wf-ink-3)'}}>×</span>
            </div>
          ))}
        </div>

        <div className="wf-kicker" style={{color:'var(--wf-gold)', marginTop:18}}>08 · Language selector</div>
        <div style={{marginTop:6, border:'1px solid var(--wf-line)', padding:14, background:'var(--wf-paper-2)'}}>
          <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
            {[["English",true],["हिन्दी",false],["भोजपुरी",false],["मैथिली",false],["मगही",false]].map(([l,a],i)=>(
              <span key={i} className="wf-pill" style={{background:a?'var(--wf-ink)':'var(--wf-paper)', color:a?'var(--wf-paper)':'var(--wf-ink-2)', borderColor:a?'var(--wf-ink)':'var(--wf-line-soft)'}}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { EventV1, EventV2, EventV3, EventMobile, GlobalComponents });
