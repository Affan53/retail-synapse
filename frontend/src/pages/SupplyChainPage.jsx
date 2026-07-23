import React,{useState} from 'react';
import {PRODUCTS} from '../data/products';
import {fmt} from '../utils/format';
export default function SupplyChainPage(){
  const[sim,setSim]=useState(0);const[cat,setCat]=useState('Electronics');
  const cats=[...new Set(PRODUCTS.map(p=>p.category))];
  const products=PRODUCTS.filter(p=>p.category===cat).slice(0,8);
  const demand=p=>Math.round(p.reviews*0.8*(1+sim/100));
  const risk=p=>{const d=demand(p);if(p.stock===0)return'CRITICAL';if(d>p.stock*2)return'HIGH';if(d>p.stock)return'MEDIUM';return'LOW';};
  const rCol={CRITICAL:'var(--bad)',HIGH:'var(--bad)',MEDIUM:'var(--warn)',LOW:'var(--ok)'};
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>Supply Chain AI</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>Demand prediction - Risk simulation - Smart restocking</p>
      <div className="g2" style={{marginBottom:'1.5rem'}}>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Demand Simulation</h3>
          <div style={{marginBottom:'0.75rem'}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:13,marginBottom:6}}><span>Demand variation</span><strong style={{color:sim>0?'var(--ok)':sim<0?'var(--bad)':'var(--text)'}}>{sim>0?'+':''}{sim}%</strong></div>
            <input type="range" min="-50" max="100" value={sim} onChange={e=>setSim(Number(e.target.value))} style={{width:'100%',accentColor:'var(--ind)',cursor:'pointer'}}/>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--muted)',marginTop:3}}><span>-50% (Low season)</span><span>+100% (Festival)</span></div>
          </div>
          <div style={{padding:'0.75rem',background:sim>50?'#FEE2E2':sim>0?'#FEF3C7':'#D1FAE5',borderRadius:9,fontSize:13,color:sim>50?'var(--bad)':sim>0?'var(--warn)':'var(--ok)'}}>
            {sim>50?'High demand surge — consider emergency restocking!':sim>0?'Moderate demand increase — monitor stock levels':sim<0?'Low demand period — hold restocking':'Normal demand conditions'}
          </div>
        </div>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Select Category</h3>
          <div style={{display:'flex',flexWrap:'wrap',gap:6}}>{cats.map(c=><button key={c} className={`chip ${cat===c?'on':''}`} onClick={()=>setCat(c)}>{c}</button>)}</div>
        </div>
      </div>
      <div className="card">
        <h3 className="sect-title" style={{marginBottom:'1rem'}}>Demand Forecast — {cat}</h3>
        <div className="tbl-wrap"><table>
          <thead><tr><th>Product</th><th>Stock</th><th>Predicted Demand</th><th>Gap</th><th>Risk</th><th>Action</th></tr></thead>
          <tbody>{products.map(p=>{const d=demand(p);const gap=d-p.stock;const r=risk(p);return(<tr key={p.id}><td>{p.emoji} {p.name}</td><td><span className={`badge ${p.stock<20?'badge-bad':p.stock<50?'badge-warn':'badge-ok'}`}>{p.stock}</span></td><td style={{fontWeight:600}}>{d}</td><td style={{color:gap>0?'var(--bad)':'var(--ok)',fontWeight:600}}>{gap>0?`-${gap} shortage`:`+${Math.abs(gap)} surplus`}</td><td><span className="badge" style={{background:rCol[r]+'22',color:rCol[r]}}>{r}</span></td><td style={{fontSize:12,color:'var(--muted)'}}>{gap>0?`Order ${gap+50} units`:'Hold stock'}</td></tr>);})}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
