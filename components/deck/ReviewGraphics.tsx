import s from "./Buyer.module.css";

const ink = "#1c2431", blue = "#2463eb", teal = "#4ac9dc", green = "#1e5b38", amber = "#956014";

export function Overlap() {
  return <svg viewBox="0 0 530 344" role="img" aria-label="Care navigation and virtual therapy both claim the same avoided surgery.">
    <circle cx="175" cy="172" r="159" fill="#dce6fc" stroke={blue} strokeWidth="2"/>
    <circle cx="355" cy="172" r="159" fill="#cdf2f1" stroke="#198797" strokeWidth="2"/>
    <path d="M265 41 A159 159 0 0 1 265 303 A159 159 0 0 1 265 41" fill={ink}/>
    <g fontSize="21" textAnchor="middle" fill={ink}>
      <text x="108" y="162">Care<tspan x="108" dy="26">navigation</tspan></text>
      <text x="421" y="162">Virtual<tspan x="421" dy="26">therapy</tspan></text>
      <text x="265" y="142" fill="white">One<tspan x="265" dy="28">avoided</tspan><tspan x="265" dy="28">surgery</tspan></text>
    </g>
  </svg>;
}

// The values describe a fictional group of claims, never a projected client result.
export function Waterfall() {
  const steps = [
    [0,100,"$100K","Vendor claims",amber],
    [75,25,"−$25K","Baseline","#637997"],
    [60,15,"−$15K","Overlap","#637997"],
    [50,10,"−$10K","Fees","#637997"],
    [0,50,"$50K","Net estimate",green],
  ] as const;
  return <div className={s.waterfall} role="img" aria-label="One hundred thousand dollars claimed, less 25 thousand expected anyway, 15 thousand duplicated and 10 thousand in fees, leaves a 50 thousand dollar estimate.">
    {steps.map(([base,height,value,name,color],i)=><div key={name}>
      <div className={s.plot}>
        <div style={{bottom:base+"%",height:height+"%",background:color}}>
          <strong style={{color}}>{value}</strong>
          {i<4 && <i style={{top:i===0 ? 0 : "100%"}}/>}
        </div>
      </div>
      <span>{name}</span>
    </div>)}
  </div>;
}

export function Budget() {
  return <svg viewBox="0 0 530 344" role="img" aria-label="Two ways to spend $240,000. Replace $98,000 of duplicate coverage with evening appointments, preserving the $142,000 employee assistance budget.">
    <g fill={ink} fontSize="19" fontWeight="500">
      <text x="12" y="25">Current · $240K</text><text x="518" y="25" textAnchor="end">Alternative · $240K</text>
    </g>
    <path d="M32 50H498V192H32Z" fill="#dae5fc"/>
    <path d="M32 207C247 207 295 227 498 227V325C300 325 247 305 32 305Z" fill="#d2ece5"/>
    {[12,498].map(x=><g key={x}><rect x={x} y="50" width="20" height="142" fill={blue}/><rect x={x} y={x===12 ? 207:227} width="20" height="98" fill={x===12?amber:green}/></g>)}
    <g fontSize="20" fill={ink} textAnchor="middle">
      <text x="265" y="115">Employee assistance<tspan x="265" dy="29" fontWeight="600">$142K retained</tspan></text>
      <text x="119" y="246">Second<tspan x="119" dy="25">opinions</tspan></text>
      <text x="265" y="271" fontWeight="600">$98K →</text>
      <text x="410" y="272">Evening<tspan x="410" dy="25">appointments</tspan></text>
    </g>
  </svg>;
}

export function Pathway({ steps }: {steps: string[][]}) {
  return <ol className={s.path}>
    {steps.map(([name, action, result],i)=><li key={name}>
      <div className={s.track}><span>{i+1}</span></div>
      <strong>{name}</strong><p>{action}</p><b>{result}</b>
    </li>)}
  </ol>;
}

export function Watch() {
  return <svg viewBox="0 0 430 230" role="img" aria-label="Example wait for counseling rose from 6 to 12 days, crossing the 7-day target in May.">
    <path d="M30 175H400M30 52H400" stroke="#d5dce6"/>
    <path d="M30 140H400" stroke={green} strokeDasharray="5 4" strokeWidth="2"/>
    <text x="400" y="161" fontSize="15" textAnchor="end" fill={green}>7-day target</text>
    <path d="M36 158L215 104L394 50" stroke={blue} strokeWidth="4" fill="none"/>
    {["April","May","June"].map((m,i)=><g key={m} textAnchor="middle" fontSize="17" fill={ink}>
      <circle cx={36+179*i} cy={158-54*i} r="7" fill={i===2?"#b44737":blue}/>
      <text x={36+179*i} y={134-54*i}>{6+3*i}</text><text x={36+179*i} y="206">{m}</text>
    </g>)}
  </svg>;
}

export function DecisionTree() {
  return (
      <div className={s.tree}>
        <div className={s.trunk}>
          <strong>Test the claim</strong><span>Compare employee needs, costs and outcomes across programs.</span>
        </div>
        <svg viewBox="0 0 900 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M450 0V50M144 49V34Q144 20 160 20H740Q756 20 756 34V49" stroke={teal} strokeWidth="2" fill="none"/>
          {[144,450,756].map(x=><path key={x} d={`M${x-7} 43l7 12 7-12Z`} fill={teal}/>)}
        </svg>
        {[
          ["Evidence holds","Keep or expand","Agree on a target and check it next quarter."],
          ["Value depends on terms","Renegotiate","Tie fees to a result both parties can verify."],
          ["Another option fits better","Replace or retire","Protect access before moving the budget."],
        ].map(([condition,decision,action])=><div className={s.branch} key={decision}>
          <span>{condition}</span><strong>{decision}</strong><p>{action}</p>
        </div>)}
      </div>
  );
}
