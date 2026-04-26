// Home Page Wireframes — 3 variations
// Theme: "a story of Bihar" — not a card stream, not SaaS grid
// V1: Unfolded broadsheet (single long editorial column, chaptered)
// V2: Asymmetric collage (varied column widths, rhythm)
// V3: Chaptered narrative (numbered sections, one big image per chapter)

const HomeNav = ({ compact }) => (
  <div style={{
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding: compact ? '10px 18px' : '14px 28px',
    borderBottom:'1px solid var(--wf-line)',
    background:'var(--wf-paper)'
  }}>
    <div style={{display:'flex', alignItems:'baseline', gap:8}}>
      <span className="wf-h h3">Bihar</span>
      <span className="wf-deva" style={{fontSize:14, opacity:0.9}}>· बिहार</span>
    </div>
    <div style={{display:'flex', gap:18, fontSize:12, color:'var(--wf-ink-2)'}}>
      <span>Map</span><span>Cultures</span><span>Communities</span><span>About</span>
    </div>
    <div style={{display:'flex', gap:10, alignItems:'center'}}>
      <span style={{fontSize:12, color:'var(--wf-ink-3)'}}>⌕ search</span>
      <span className="wf-btn sm">Sign in</span>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V1 — BROADSHEET (desktop)
// One reading spine. Title plate up top, running editorial below.
// ─────────────────────────────────────────────────────────────
const HomeV1 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1600, position:'relative'}}>
    <HomeNav/>

    {/* Masthead */}
    <div style={{padding:'36px 60px 14px', textAlign:'center', position:'relative'}}>
      <CornerKolam corner="tl" size={28}/>
      <CornerKolam corner="tr" size={28}/>
      <div className="wf-kicker">The Bihari · A Living Archive</div>
      <div style={{marginTop:8}}>
        <span className="wf-h" style={{fontSize:58, fontFamily:'Noto Serif Devanagari, serif', letterSpacing:'-0.02em'}}>
          Bihar, told in pieces
        </span>
      </div>
      <div className="wf-deva" style={{fontSize:22, marginTop:4, opacity:0.85}}>बिहार की एक कहानी</div>
      <div style={{marginTop:6, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', letterSpacing:'0.15em'}}>
        VOL I · ISSUE XII · वैशाख १९४८
      </div>
      <div style={{margin:'18px auto 0', width:'70%'}}><Divider motif="lotus"/></div>
    </div>

    {/* Hero editorial spread */}
    <div style={{padding:'0 60px', position:'relative'}}>
      <Ph label="hero photograph · Ganga at dawn, Patna" style={{height:360, fontSize:12}}/>
      <div style={{marginTop:14, display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:32}}>
        <div>
          <div className="wf-kicker">An invitation</div>
          <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
            "A land where every river has a story, every wall a painting, every meal a memory."
          </div>
          <div style={{marginTop:14, maxWidth:520}}>
            <Lines n={4} start={100} end={75}/>
          </div>
        </div>
        <div style={{borderLeft:'1px solid var(--wf-line-soft)', paddingLeft:22}}>
          <div className="wf-kicker">In this issue</div>
          <div style={{marginTop:10}}>
            {["On Madhubani, and the wall that remembers",
              "Thekua, a recipe passed through eleven Chhaths",
              "The boy who walked to Nalanda",
              "Bhojpuri lullabies, mapped"].map((s,i)=>(
              <div key={i} style={{display:'flex', gap:8, padding:'6px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
                <span style={{fontFamily:'Courier New', fontSize:10, color:'var(--wf-gold)'}}>0{i+1}</span>
                <span style={{fontSize:13}}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div style={{padding:'30px 60px'}}><Divider motif="fish"/></div>

    {/* Map teaser — editorial, not literal */}
    <div style={{padding:'0 60px', display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:40, alignItems:'start'}}>
      <div>
        <div className="wf-kicker">Chapter One · The land</div>
        <div className="wf-h h1" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
          Begin where the rivers do.
        </div>
        <div style={{marginTop:12}}><Lines n={5}/></div>
        <div style={{marginTop:18}}>
          <span className="wf-btn solid">Open the map →</span>
        </div>
        <Note style={{top:110, left:-20}} rot={-4}>subtle map preview,<br/>hand-drawn feel</Note>
      </div>
      <div style={{position:'relative'}}>
        <Ph label="" style={{height:280}}>
          <svg viewBox="0 0 240 160" width="90%" height="90%" style={{position:'absolute'}}>
            <path d="M20 60 Q60 30 110 40 Q160 50 210 30 L220 100 Q170 120 120 110 Q60 100 20 120 Z"
                  fill="none" stroke="var(--wf-ink)" strokeWidth="1.2" strokeDasharray="3 2"/>
            <path d="M40 80 Q80 70 130 80 Q180 90 210 80" fill="none" stroke="var(--wf-indigo)" strokeWidth="1" opacity="0.6"/>
            <circle cx="80" cy="70" r="3" fill="var(--wf-accent)"/>
            <circle cx="130" cy="82" r="3" fill="var(--wf-gold)"/>
            <circle cx="170" cy="55" r="3" fill="var(--wf-green)"/>
            <text x="82" y="65" fontFamily="Caveat" fontSize="11" fill="var(--wf-ink)">Madhubani</text>
            <text x="132" y="95" fontFamily="Caveat" fontSize="11" fill="var(--wf-ink)">Patna</text>
            <text x="172" y="50" fontFamily="Caveat" fontSize="11" fill="var(--wf-ink)">Nalanda</text>
          </svg>
        </Ph>
      </div>
    </div>

    <div style={{padding:'36px 60px'}}><Divider motif="lotus"/></div>

    {/* Story in Focus */}
    <div style={{padding:'0 60px'}}>
      <div className="wf-kicker">Chapter Two · Featured story</div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:32, marginTop:14}}>
        <Ph label="editorial photo · Madhubani artist" style={{height:340}}/>
        <div>
          <div className="wf-h h1" style={{fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
            The wall that remembers a wedding
          </div>
          <div className="wf-deva" style={{fontSize:18, marginTop:2, opacity:0.85}}>एक दीवार जो शादी याद रखती है</div>
          <div style={{marginTop:10, fontSize:12, color:'var(--wf-ink-3)'}}>
            <span style={{fontFamily:'Courier New, monospace'}}>By Sita Jha · 12 min read · Apr 2026</span>
          </div>
          <div style={{marginTop:12}}>
            <span style={{float:'left', fontSize:48, lineHeight:0.9, fontFamily:'Noto Serif Devanagari, serif', marginRight:6, color:'var(--wf-accent)'}}>I</span>
            <Lines n={7} start={100} end={70}/>
          </div>
          <div style={{marginTop:16}}><span className="wf-btn">Read the full story →</span></div>
        </div>
      </div>
    </div>

    <div style={{padding:'36px 60px'}}><Divider motif="fish"/></div>

    {/* Cultures of the season */}
    <div style={{padding:'0 60px'}}>
      <div className="wf-kicker">Chapter Three · Cultures in season</div>
      <div className="wf-h h2" style={{marginTop:4, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
        Four quiet masters, waiting.
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:18, marginTop:18}}>
        {[
          ["Madhubani","मधुबनी","Folk painting"],
          ["Sujani","सुजनी","Embroidery"],
          ["Thekua","ठेकुआ","Chhath offering"],
          ["Sohar","सोहर","Birth songs"]
        ].map(([en,hi,cat],i)=>(
          <div key={i}>
            <Ph label={en.toLowerCase()} style={{height:150}}/>
            <div className="wf-kicker" style={{marginTop:8, color:['var(--wf-gold)','var(--wf-gold)','var(--wf-accent)','var(--wf-green)'][i]}}>{cat}</div>
            <div style={{marginTop:2}}>
              <Bilingual en={en} hi={hi} size="h3" inline/>
            </div>
            <div style={{marginTop:6}}><Lines n={2} start={90} end={60}/></div>
          </div>
        ))}
      </div>
    </div>

    <div style={{padding:'36px 60px'}}><Divider motif="diamond"/></div>

    {/* Voices */}
    <div style={{padding:'0 60px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:40}}>
      <div>
        <div className="wf-kicker">Voices from the community</div>
        <div className="wf-h h2" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
          Letters from everywhere Bihar is.
        </div>
        {[["Ravi Kumar","Samastipur → Toronto"],["Asha Devi","Gaya → Gaya"]].map(([n,o],i)=>(
          <div key={i} style={{marginTop:18, borderLeft:'2px solid var(--wf-gold)', paddingLeft:14}}>
            <div style={{display:'flex', alignItems:'center', gap:10}}>
              <Av size={28} label="RK"/>
              <div>
                <div style={{fontSize:13, fontWeight:700}}>{n}</div>
                <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{o}</div>
              </div>
            </div>
            <div style={{marginTop:8, fontStyle:'italic', fontSize:14}}>
              "—— brief excerpt, treated like a letter to the editor ——"
            </div>
            <Lines n={2} start={95} end={70}/>
          </div>
        ))}
      </div>
      <div>
        <div className="wf-kicker">On this day in Bihar</div>
        <div className="wf-h h3" style={{marginTop:6}}>24 April — Sher Shah's sarai at Sasaram</div>
        <div style={{marginTop:8}}><Lines n={3}/></div>
        <div style={{marginTop:20}}><Divider motif="diamond" compact/></div>
        <div className="wf-kicker" style={{marginTop:10}}>Word of the week · Bhojpuri</div>
        <div style={{marginTop:6, display:'flex', alignItems:'baseline', gap:10}}>
          <span className="wf-h h2" style={{fontFamily:'Noto Serif Devanagari, serif'}}>गमछा</span>
          <span style={{fontSize:14, color:'var(--wf-ink-2)'}}>· gamchha</span>
        </div>
        <div style={{marginTop:4, fontStyle:'italic', fontSize:13, color:'var(--wf-ink-2)'}}>
          a thin cotton towel; also: bag, turban, shade, flag of affection
        </div>
      </div>
    </div>

    <div style={{padding:'36px 60px'}}><Divider motif="sun"/></div>

    {/* Communities + Events */}
    <div style={{padding:'0 60px', display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:40}}>
      <div>
        <div className="wf-kicker">Active communities</div>
        <div style={{marginTop:10}}>
          {["Mithila Painters Circle","Bhojpuri Poets","Biharis of Bangalore","Chhath Volunteers Global"].map((n,i)=>(
            <div key={i} style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
              <div style={{display:'flex', gap:10, alignItems:'center'}}>
                <span style={{width:18, height:18, border:'1px solid var(--wf-line)', borderRadius:2}}/>
                <span style={{fontSize:14}}>{n}</span>
              </div>
              <span style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>{(i+1)*231} members</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="wf-kicker">Upcoming</div>
        {[
          ["APR","28","Chhath prep meetup","Queens, NY · Chhath Volunteers"],
          ["MAY","03","Madhubani drawing circle","Patna · Mithila Painters"],
        ].map(([m,d,t,meta],i)=>(
          <div key={i} style={{display:'flex', gap:12, padding:'12px 0', borderBottom:'1px solid var(--wf-line-soft)'}}>
            <div style={{border:'1.5px solid var(--wf-line)', padding:'6px 10px', textAlign:'center', width:56}}>
              <div style={{fontSize:10, letterSpacing:'0.14em'}}>{m}</div>
              <div style={{fontSize:22, fontWeight:700, lineHeight:1}}>{d}</div>
            </div>
            <div>
              <div className="wf-h h3">{t}</div>
              <div style={{fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', marginTop:3}}>{meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <div style={{marginTop:40, borderTop:'2px solid var(--wf-line)', padding:'22px 60px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:22, background:'var(--wf-paper-2)'}}>
      <div>
        <div className="wf-h h3">Bihar · बिहार</div>
        <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-2)', maxWidth:280}}>
          a living archive, a gathering place, a love letter.
        </div>
        <div style={{marginTop:10, fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)'}}>
          EN · हिन्दी · भोजपुरी · मैथिली · मगही
        </div>
      </div>
      {["Explore","Contribute","Acknowledgments"].map((h,i)=>(
        <div key={i}>
          <div className="wf-kicker">{h}</div>
          <div style={{marginTop:8}}><Lines n={4} start={80} end={45}/></div>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V2 — ASYMMETRIC COLLAGE
// Magazine-style grid with varied column widths. More visual rhythm.
// ─────────────────────────────────────────────────────────────
const HomeV2 = ({ width = 1100 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1600, position:'relative'}}>
    <HomeNav/>

    {/* Thin kicker bar */}
    <div style={{display:'flex', justifyContent:'space-between', padding:'8px 28px', borderBottom:'1px solid var(--wf-line-soft)', fontSize:11, fontFamily:'Courier New, monospace', letterSpacing:'0.1em', color:'var(--wf-ink-3)'}}>
      <span>THE BIHARI · A LIVING ARCHIVE</span>
      <span>24 APR 2026 · VOL XII</span>
    </div>

    {/* Hero: asymmetric — big quote left, image right */}
    <div style={{padding:'36px 28px 0', display:'grid', gridTemplateColumns:'1.1fr 1.4fr', gap:28, position:'relative'}}>
      <CornerKolam corner="tl" size={30}/>
      <div style={{paddingTop:20}}>
        <div className="wf-kicker">Welcome · स्वागत है</div>
        <div className="wf-h" style={{fontSize:52, marginTop:12, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, lineHeight:1.05}}>
          A land<br/>
          <span style={{color:'var(--wf-accent)', fontStyle:'italic'}}>where every river</span><br/>
          has a story.
        </div>
        <div className="wf-deva" style={{marginTop:14, fontSize:20, opacity:0.85}}>
          हर नदी एक कहानी कहती है
        </div>
        <div style={{marginTop:22, display:'flex', gap:10}}>
          <span className="wf-btn solid">Begin the tour</span>
          <span className="wf-btn">Skip to map</span>
        </div>
      </div>
      <div style={{position:'relative'}}>
        <Ph label="hero image · full bleed" style={{height:440}}/>
        <div style={{position:'absolute', bottom:10, right:10, background:'var(--wf-paper)', padding:'5px 10px', fontFamily:'Courier New, monospace', fontSize:10, color:'var(--wf-ink-3)'}}>
          01 / Madhubani · मधुबनी
        </div>
      </div>
    </div>

    <div style={{padding:'36px 28px 0'}}><Divider motif="lotus"/></div>

    {/* Mixed grid — 3 features of varying scale */}
    <div style={{padding:'20px 28px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap:22}}>
      <div>
        <div className="wf-kicker">Featured</div>
        <Ph label="big editorial image" style={{height:320, marginTop:8}}/>
        <div className="wf-h h1" style={{marginTop:12, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, fontSize:30}}>
          The boy who walked to Nalanda
        </div>
        <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace'}}>
          Essay · 18 min · Vikram Pandey
        </div>
        <div style={{marginTop:10}}><Lines n={4}/></div>
      </div>
      <div style={{borderLeft:'1px solid var(--wf-line-soft)', paddingLeft:18}}>
        <div className="wf-kicker" style={{color:'var(--wf-accent)'}}>Dispatch</div>
        <div className="wf-h h3" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>Chhath from Queens</div>
        <Ph label="dispatch" style={{height:140, marginTop:8}}/>
        <div style={{marginTop:8}}><Lines n={3} start={95} end={60}/></div>

        <div style={{marginTop:22}}>
          <div className="wf-kicker" style={{color:'var(--wf-green)'}}>Recipe</div>
          <div className="wf-h h3" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif'}}>Thekua, 11 Chhaths</div>
          <div style={{marginTop:6}}><Lines n={2} start={90} end={55}/></div>
        </div>
      </div>
      <div style={{borderLeft:'1px solid var(--wf-line-soft)', paddingLeft:18}}>
        <div className="wf-kicker">Word of the week</div>
        <div style={{marginTop:10, border:'1.5px solid var(--wf-line)', padding:14}}>
          <div className="wf-h" style={{fontSize:36, fontFamily:'Noto Serif Devanagari, serif'}}>गमछा</div>
          <div style={{fontSize:12, color:'var(--wf-ink-2)', fontFamily:'Courier New, monospace', marginTop:2}}>gamchha · Bhojpuri</div>
          <div style={{marginTop:8, fontStyle:'italic', fontSize:13}}>a cotton towel; also: turban, shade, affection</div>
        </div>
        <div style={{marginTop:22}}>
          <div className="wf-kicker">On this day</div>
          <div style={{fontSize:13, marginTop:8}}>24 April, 1540 — Sher Shah Suri lays the Grand Trunk Road.</div>
        </div>
      </div>
    </div>

    <div style={{padding:'8px 28px 0'}}><Divider motif="fish"/></div>

    {/* Map band — wide, horizontal */}
    <div style={{padding:'24px 28px', background:'rgba(184,134,58,0.05)', marginTop:12, position:'relative'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 2.4fr', gap:26, alignItems:'center'}}>
        <div>
          <div className="wf-kicker">Chapter II · The map</div>
          <div className="wf-h h1" style={{marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
            Unfold it.
          </div>
          <div style={{marginTop:10}}><Lines n={3}/></div>
          <div style={{marginTop:14}}><span className="wf-btn solid">Open the map →</span></div>
        </div>
        <Ph label="horizontal map preview — low-fidelity" style={{height:220}}>
          <svg viewBox="0 0 400 120" width="95%" height="90%" style={{position:'absolute'}}>
            <path d="M20 60 Q100 30 200 40 Q300 50 380 35 L385 95 Q280 110 180 100 Q80 95 20 105 Z"
                  fill="none" stroke="var(--wf-ink)" strokeWidth="1.2" strokeDasharray="3 2"/>
            {[[60,60],[120,50],[180,65],[240,55],[300,70],[340,45]].map(([x,y],i)=>(
              <g key={i}>
                <circle cx={x} cy={y} r="3" fill={["var(--wf-accent)","var(--wf-gold)","var(--wf-green)","var(--wf-indigo)","var(--wf-accent)","var(--wf-gold)"][i]}/>
              </g>
            ))}
          </svg>
        </Ph>
      </div>
    </div>

    {/* Cultures block */}
    <div style={{padding:'30px 28px'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <div>
          <div className="wf-kicker">Chapter III · Cultures</div>
          <div className="wf-h h1" style={{marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>In season, in practice</div>
        </div>
        <span className="wf-btn">See all →</span>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr', gap:18, marginTop:18}}>
        <div>
          <Ph label="madhubani — tall feature" style={{height:260}}/>
          <div className="wf-kicker" style={{marginTop:8, color:'var(--wf-gold)'}}>Art form</div>
          <Bilingual en="Madhubani" hi="मधुबनी" size="h2" inline/>
          <div style={{marginTop:6}}><Lines n={2} start={90} end={60}/></div>
        </div>
        {[["Sujani","सुजनी","var(--wf-gold)"],["Thekua","ठेकुआ","var(--wf-accent)"]].map(([en,hi,c],i)=>(
          <div key={i}>
            <Ph label={en.toLowerCase()} style={{height:160}}/>
            <div className="wf-kicker" style={{marginTop:8, color:c}}>{i===0?'Embroidery':'Cuisine'}</div>
            <Bilingual en={en} hi={hi} size="h3" inline/>
            <div style={{marginTop:6}}><Lines n={2} start={85} end={55}/></div>

            <div style={{marginTop:16}}>
              <Ph label={i===0?"sohar":"jhumri"} style={{height:80}}/>
              <Bilingual en={i===0?"Sohar":"Jhumri"} hi={i===0?"सोहर":"झुमरी"} size="h4" inline/>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div style={{padding:'6px 28px'}}><Divider motif="sun"/></div>

    {/* Voices + events side-by-side */}
    <div style={{padding:'22px 28px', display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:28}}>
      <div>
        <div className="wf-kicker">Voices</div>
        {[["Ravi Kumar","Samastipur → Toronto","RK"],
          ["Asha Devi","Gaya → Gaya","AD"],
          ["Mira Singh","Darbhanga → Berlin","MS"]].map(([n,o,i],k)=>(
          <div key={k} style={{display:'flex', gap:14, padding:'12px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
            <Av size={36} label={i}/>
            <div style={{flex:1}}>
              <div style={{fontSize:13, fontWeight:700}}>{n} <span style={{fontWeight:400, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', fontSize:11}}>· {o}</span></div>
              <div style={{marginTop:4}}><Lines n={2} start={95} end={70}/></div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="wf-kicker">Upcoming</div>
        {[["28","APR","Chhath prep · Queens"],["03","MAY","Madhubani circle · Patna"],["12","MAY","Bhojpuri poets · online"]].map(([d,m,t],i)=>(
          <div key={i} style={{display:'flex', gap:12, padding:'12px 0', borderBottom:'1px solid var(--wf-line-soft)'}}>
            <div style={{border:'1.5px solid var(--wf-line)', padding:'4px 8px', textAlign:'center', width:42}}>
              <div style={{fontSize:18, fontWeight:700, lineHeight:1}}>{d}</div>
              <div style={{fontSize:9, letterSpacing:'0.14em'}}>{m}</div>
            </div>
            <div style={{fontSize:13, flex:1, paddingTop:4}}>{t}</div>
            <span className="wf-btn sm">RSVP</span>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <div style={{marginTop:20, borderTop:'2px solid var(--wf-line)', padding:'22px 28px', display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap:22, background:'var(--wf-paper-2)'}}>
      <div>
        <div className="wf-h h3">Bihar · बिहार</div>
        <div style={{marginTop:6, fontSize:12, color:'var(--wf-ink-2)', maxWidth:280}}>a living archive</div>
      </div>
      {["Explore","Contribute","About","Language"].map((h,i)=>(
        <div key={i}>
          <div className="wf-kicker">{h}</div>
          <div style={{marginTop:8}}><Lines n={4} start={80} end={45}/></div>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// V3 — CHAPTERED NARRATIVE
// Each "chapter" is full-width with a big number and one image. Feels like
// a book. Minimal, contemplative, story-first.
// ─────────────────────────────────────────────────────────────
const HomeV3 = ({ width = 1100 }) => {
  const chapters = [
    ["01","The land","भूमि","Begin where the rivers do.","Ganga at dawn, Patna", "var(--wf-indigo)"],
    ["02","The walls","दीवारें","Paintings that remember weddings.","Madhubani village", "var(--wf-gold)"],
    ["03","The table","भोजन","Eleven Chhaths of thekua.","Thekua on sal leaf", "var(--wf-accent)"],
    ["04","The voice","स्वर","Lullabies, mapped.","Folk singer recording", "var(--wf-green)"],
  ];
  return (
    <div className="wf wf-paper" style={{width, minHeight:1600, position:'relative'}}>
      <HomeNav/>

      {/* Opening spread */}
      <div style={{padding:'60px 80px 40px', textAlign:'center', position:'relative'}}>
        <CornerKolam corner="tl" size={34}/>
        <CornerKolam corner="tr" size={34}/>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>An introduction to Bihar</div>
        <div style={{margin:'16px 0 6px'}}>
          <span className="wf-h" style={{fontSize:90, fontFamily:'Noto Serif Devanagari, serif', letterSpacing:'-0.03em', fontWeight:500}}>Bihar</span>
        </div>
        <div className="wf-deva" style={{fontSize:44, opacity:0.7, letterSpacing:'0.04em'}}>बिहार</div>
        <div style={{marginTop:22, fontStyle:'italic', fontSize:18, color:'var(--wf-ink-2)', maxWidth:560, margin:'22px auto 0'}}>
          a land where every river has a story,<br/>
          every wall a painting, every meal a memory.
        </div>
        <div style={{margin:'28px auto 0', width:200}}><Divider motif="lotus"/></div>
        <div style={{marginTop:20, fontSize:11, color:'var(--wf-ink-3)', fontFamily:'Courier New, monospace', letterSpacing:'0.2em'}}>
          SCROLL · CHAPTER ONE BELOW ↓
        </div>
      </div>

      {/* Chapters — alternating layout */}
      {chapters.map(([num,en,hi,tag,imgLabel,color],i)=>(
        <div key={i} style={{
          padding:'60px 80px',
          borderTop: i>0 ? '1px solid var(--wf-line-soft)' : 'none',
          display:'grid',
          gridTemplateColumns: i%2===0 ? '1fr 1.4fr' : '1.4fr 1fr',
          gap:40, alignItems:'center'
        }}>
          {i%2===0 ? (
            <>
              <div>
                <div style={{fontSize:120, fontFamily:'Courier New, monospace', color, lineHeight:0.9, opacity:0.85}}>{num}</div>
                <div className="wf-kicker" style={{marginTop:8, color}}>Chapter {num}</div>
                <div className="wf-h" style={{fontSize:44, marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>{en}</div>
                <div className="wf-deva" style={{fontSize:24, opacity:0.8}}>{hi}</div>
                <div style={{fontSize:18, marginTop:16, fontStyle:'italic', color:'var(--wf-ink-2)', maxWidth:320}}>{tag}</div>
                <div style={{marginTop:20, display:'flex', gap:10}}>
                  <span className="wf-btn">Enter →</span>
                  <span className="wf-btn">Related cultures</span>
                </div>
              </div>
              <Ph label={imgLabel} style={{height:420}}/>
            </>
          ) : (
            <>
              <Ph label={imgLabel} style={{height:420}}/>
              <div>
                <div style={{fontSize:120, fontFamily:'Courier New, monospace', color, lineHeight:0.9, opacity:0.85}}>{num}</div>
                <div className="wf-kicker" style={{marginTop:8, color}}>Chapter {num}</div>
                <div className="wf-h" style={{fontSize:44, marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>{en}</div>
                <div className="wf-deva" style={{fontSize:24, opacity:0.8}}>{hi}</div>
                <div style={{fontSize:18, marginTop:16, fontStyle:'italic', color:'var(--wf-ink-2)', maxWidth:320}}>{tag}</div>
                <div style={{marginTop:20, display:'flex', gap:10}}>
                  <span className="wf-btn">Enter →</span>
                  <span className="wf-btn">Related</span>
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Closing — all paths */}
      <div style={{padding:'50px 80px', borderTop:'2px solid var(--wf-line)', background:'var(--wf-paper-2)', textAlign:'center'}}>
        <div style={{width:240, margin:'0 auto'}}><Divider motif="sun"/></div>
        <div className="wf-h h1" style={{marginTop:14, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
          Now, choose your path.
        </div>
        <div className="wf-deva" style={{fontSize:22, marginTop:4, opacity:0.8}}>अब अपना रास्ता चुनें</div>
        <div style={{marginTop:28, display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap'}}>
          {[
            ["Open the map","नक्शा","var(--wf-indigo)"],
            ["Browse cultures","संस्कृति","var(--wf-gold)"],
            ["Find your community","समुदाय","var(--wf-accent)"],
            ["Write your origin","पहचान","var(--wf-green)"]
          ].map(([l,d,c],i)=>(
            <div key={i} style={{border:`1.5px solid ${c}`, padding:'14px 20px', minWidth:160, position:'relative'}}>
              <div className="wf-h h3" style={{color:c}}>{l}</div>
              <div className="wf-deva" style={{fontSize:16, opacity:0.8, marginTop:2}}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{borderTop:'2px solid var(--wf-line)', padding:'22px 80px', background:'var(--wf-paper)', display:'flex', justifyContent:'space-between'}}>
        <div>
          <div className="wf-h h4">Bihar · बिहार</div>
          <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', marginTop:4}}>
            A living archive · Made with रुचि
          </div>
        </div>
        <div style={{fontSize:11, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.1em'}}>
          EN · हिन्दी · भोजपुरी · मैथिली · मगही
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { HomeV1, HomeV2, HomeV3, HomeNav });
