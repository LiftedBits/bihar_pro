// Home Page Mobile Wireframes — 3 variations (compact)

const HomeMobileNav = () => (
  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', borderBottom:'1px solid var(--wf-line)'}}>
    <span style={{fontSize:18}}>☰</span>
    <div style={{display:'flex', alignItems:'baseline', gap:4}}>
      <span className="wf-h h3">Bihar</span>
      <span className="wf-deva" style={{fontSize:12, opacity:0.85}}>·बिहार</span>
    </div>
    <span style={{fontSize:16}}>⌕</span>
  </div>
);

// V1 mobile — broadsheet, stacked
const HomeV1Mobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1400, position:'relative'}}>
    <HomeMobileNav/>
    <div style={{padding:'22px 18px 10px', textAlign:'center', position:'relative'}}>
      <CornerKolam corner="tl" size={18}/>
      <CornerKolam corner="tr" size={18}/>
      <div className="wf-kicker">The Bihari · Issue XII</div>
      <div className="wf-h" style={{fontSize:30, marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>Bihar, told in pieces</div>
      <div className="wf-deva" style={{fontSize:16, marginTop:2, opacity:0.85}}>बिहार की कहानी</div>
      <div style={{margin:'14px auto 0', width:'60%'}}><Divider motif="lotus" compact/></div>
    </div>
    <div style={{padding:'0 18px'}}>
      <Ph label="hero · Ganga at dawn" style={{height:200}}/>
      <div className="wf-kicker" style={{marginTop:14}}>An invitation</div>
      <div className="wf-h" style={{fontSize:22, marginTop:6, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500}}>
        "A land where every river has a story."
      </div>
      <Lines n={3} start={95} end={70}/>
    </div>
    <div style={{padding:'16px 18px'}}><Divider motif="fish" compact/></div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Chapter I · The land</div>
      <Ph label="map preview" style={{height:170, marginTop:8}}/>
      <div style={{marginTop:10}}><span className="wf-btn solid">Open the map →</span></div>
    </div>
    <div style={{padding:'16px 18px'}}><Divider motif="lotus" compact/></div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Story in focus</div>
      <Ph label="essay image" style={{height:180, marginTop:8}}/>
      <div className="wf-h h2" style={{marginTop:10, fontFamily:'Noto Serif Devanagari, serif'}}>The wall that remembers a wedding</div>
      <div style={{fontSize:11, color:'var(--wf-ink-3)', marginTop:4, fontFamily:'Courier New, monospace'}}>Sita Jha · 12 min</div>
      <Lines n={3} start={100} end={70}/>
    </div>
    <div style={{padding:'16px 18px'}}><Divider motif="diamond" compact/></div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Cultures in season</div>
      {[["Madhubani","मधुबनी","Art"],["Thekua","ठेकुआ","Cuisine"],["Sohar","सोहर","Music"]].map(([en,hi,c],i)=>(
        <div key={i} style={{display:'flex', gap:12, padding:'10px 0', borderBottom:'1px dashed var(--wf-line-soft)'}}>
          <Ph label="" style={{width:72, height:72, flexShrink:0}}/>
          <div>
            <div className="wf-kicker">{c}</div>
            <Bilingual en={en} hi={hi} size="h4" inline/>
            <Lines n={1} start={90} end={90}/>
          </div>
        </div>
      ))}
    </div>
    <div style={{padding:'16px 18px'}}><Divider motif="sun" compact/></div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Upcoming</div>
      {[["28 APR","Chhath prep · Queens"],["03 MAY","Madhubani circle · Patna"]].map(([d,t],i)=>(
        <div key={i} style={{display:'flex', gap:10, padding:'10px 0', borderBottom:'1px solid var(--wf-line-soft)'}}>
          <div style={{border:'1.2px solid var(--wf-line)', padding:'4px 6px', fontSize:11, fontFamily:'Courier New, monospace'}}>{d}</div>
          <div style={{fontSize:13, flex:1}}>{t}</div>
        </div>
      ))}
    </div>
    <div style={{marginTop:20, padding:'18px', borderTop:'2px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
      <div className="wf-h h4">Bihar · बिहार</div>
      <div style={{fontSize:11, color:'var(--wf-ink-3)', marginTop:4, fontFamily:'Courier New, monospace'}}>EN · हिन्दी · भोजपुरी</div>
    </div>
  </div>
);

// V2 mobile — asymmetric, collage feel retained
const HomeV2Mobile = ({ width = 360 }) => (
  <div className="wf wf-paper" style={{width, minHeight:1400, position:'relative'}}>
    <HomeMobileNav/>
    <div style={{padding:'6px 14px', borderBottom:'1px solid var(--wf-line-soft)', fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', display:'flex', justifyContent:'space-between'}}>
      <span>THE BIHARI</span><span>24 APR · XII</span>
    </div>
    <div style={{padding:'22px 18px 0', position:'relative'}}>
      <div className="wf-kicker">स्वागत है · welcome</div>
      <div className="wf-h" style={{fontSize:34, marginTop:8, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, lineHeight:1.05}}>
        A land <span style={{color:'var(--wf-accent)', fontStyle:'italic'}}>where every river</span> has a story.
      </div>
      <div className="wf-deva" style={{fontSize:16, marginTop:10, opacity:0.85}}>हर नदी एक कहानी कहती है</div>
      <div style={{marginTop:14, display:'flex', gap:8}}>
        <span className="wf-btn solid sm">Begin tour</span>
        <span className="wf-btn sm">Skip to map</span>
      </div>
      <Ph label="hero image" style={{height:220, marginTop:16}}/>
    </div>
    <div style={{padding:'16px 18px'}}><Divider motif="lotus" compact/></div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Featured</div>
      <Ph label="essay image" style={{height:180, marginTop:6}}/>
      <div className="wf-h h2" style={{marginTop:10, fontFamily:'Noto Serif Devanagari, serif'}}>The boy who walked to Nalanda</div>
      <div style={{fontSize:11, color:'var(--wf-ink-3)', marginTop:2, fontFamily:'Courier New, monospace'}}>Essay · 18 min</div>
      <Lines n={3}/>
    </div>
    <div style={{padding:'14px 18px', background:'rgba(184,134,58,0.06)', marginTop:14}}>
      <div className="wf-kicker">Word of the week</div>
      <div style={{display:'flex', gap:14, marginTop:6, alignItems:'center'}}>
        <div className="wf-h" style={{fontSize:34, fontFamily:'Noto Serif Devanagari, serif'}}>गमछा</div>
        <div>
          <div style={{fontSize:12, fontFamily:'Courier New, monospace'}}>gamchha</div>
          <div style={{fontSize:12, fontStyle:'italic', marginTop:2}}>a cotton towel — and more</div>
        </div>
      </div>
    </div>
    <div style={{padding:'18px'}}>
      <div className="wf-kicker">The map</div>
      <Ph label="horizontal map" style={{height:130, marginTop:6}}/>
      <div style={{marginTop:8}}><span className="wf-btn solid sm">Unfold →</span></div>
    </div>
    <div style={{padding:'0 18px'}}>
      <div className="wf-kicker">Cultures</div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:8}}>
        {[["Madhubani","मधुबनी"],["Sujani","सुजनी"],["Thekua","ठेकुआ"],["Sohar","सोहर"]].map(([en,hi],i)=>(
          <div key={i}>
            <Ph label="" style={{height:90}}/>
            <div style={{marginTop:6}}><Bilingual en={en} hi={hi} size="h4" inline/></div>
          </div>
        ))}
      </div>
    </div>
    <div style={{marginTop:22, padding:'18px', borderTop:'2px solid var(--wf-line)', background:'var(--wf-paper-2)'}}>
      <div className="wf-h h4">Bihar · बिहार</div>
    </div>
  </div>
);

// V3 mobile — chaptered, very sparse
const HomeV3Mobile = ({ width = 360 }) => {
  const chapters = [
    ["01","The land","भूमि","var(--wf-indigo)"],
    ["02","The walls","दीवारें","var(--wf-gold)"],
    ["03","The table","भोजन","var(--wf-accent)"],
    ["04","The voice","स्वर","var(--wf-green)"],
  ];
  return (
    <div className="wf wf-paper" style={{width, minHeight:1500, position:'relative'}}>
      <HomeMobileNav/>
      <div style={{padding:'40px 24px 28px', textAlign:'center', position:'relative'}}>
        <CornerKolam corner="tl" size={22}/>
        <CornerKolam corner="tr" size={22}/>
        <div className="wf-kicker" style={{color:'var(--wf-gold)'}}>An introduction</div>
        <div className="wf-h" style={{fontSize:62, marginTop:12, fontFamily:'Noto Serif Devanagari, serif', fontWeight:500, letterSpacing:'-0.03em'}}>Bihar</div>
        <div className="wf-deva" style={{fontSize:28, opacity:0.7}}>बिहार</div>
        <div style={{marginTop:16, fontStyle:'italic', fontSize:14, color:'var(--wf-ink-2)'}}>
          a land where every river<br/>has a story
        </div>
        <div style={{margin:'20px auto 0', width:120}}><Divider motif="lotus" compact/></div>
        <div style={{marginTop:14, fontSize:10, fontFamily:'Courier New, monospace', color:'var(--wf-ink-3)', letterSpacing:'0.2em'}}>SCROLL ↓</div>
      </div>
      {chapters.map(([num,en,hi,color],i)=>(
        <div key={i} style={{padding:'36px 24px', borderTop:'1px solid var(--wf-line-soft)', textAlign:'center'}}>
          <div style={{fontSize:70, fontFamily:'Courier New, monospace', color, lineHeight:0.9, opacity:0.85}}>{num}</div>
          <div className="wf-kicker" style={{marginTop:6, color}}>Chapter {num}</div>
          <div className="wf-h" style={{fontSize:34, marginTop:4, fontFamily:'Noto Serif Devanagari, serif'}}>{en}</div>
          <div className="wf-deva" style={{fontSize:20, opacity:0.8}}>{hi}</div>
          <Ph label="chapter image" style={{height:180, marginTop:16}}/>
          <div style={{marginTop:14}}><span className="wf-btn">Enter →</span></div>
        </div>
      ))}
      <div style={{padding:'34px 24px', borderTop:'2px solid var(--wf-line)', background:'var(--wf-paper-2)', textAlign:'center'}}>
        <div style={{width:140, margin:'0 auto'}}><Divider motif="sun" compact/></div>
        <div className="wf-h h2" style={{marginTop:10, fontFamily:'Noto Serif Devanagari, serif'}}>Choose your path.</div>
        <div style={{marginTop:16, display:'flex', flexDirection:'column', gap:10}}>
          {["Open the map","Browse cultures","Find community","Write your origin"].map((l,i)=>(
            <div key={i} className="wf-btn" style={{justifyContent:'center'}}>{l} →</div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { HomeV1Mobile, HomeV2Mobile, HomeV3Mobile, HomeMobileNav });
