import React,{useState} from 'react';
import {PRODUCTS} from '../data/products';
import {fmt} from '../utils/format';
import {useNavigate} from 'react-router-dom';
import toast from 'react-hot-toast';
export default function AdminAlertsPage(){
  const navigate=useNavigate();
  const[stocks,setStocks]=useState(()=>{try{return JSON.parse(localStorage.getItem('rs_stock_overrides')||'{}');}catch{return{};}});
  const getStock=p=>stocks[p.id]!==undefined?stocks[p.id]:p.stock;
  const outOfStock=PRODUCTS.filter(p=>getStock(p)===0);
  const critical=PRODUCTS.filter(p=>getStock(p)>0&&getStock(p)<=15).sort((a,b)=>getStock(a)-getStock(b));
  const lowStock=PRODUCTS.filter(p=>getStock(p)>15&&getStock(p)<40).sort((a,b)=>getStock(a)-getStock(b));
  const expirySoon=PRODUCTS.filter(p=>['Groceries','Health','Snacks','Baby'].includes(p.category)&&Math.round((p.price-p.cost)/p.price*100)<25).slice(0,10);
  const restock=(id,qty=100)=>{const cur=stocks[id]!==undefined?stocks[id]:PRODUCTS.find(p=>p.id===id)?.stock||0;const upd={...stocks,[id]:cur+qty};setStocks(upd);localStorage.setItem('rs_stock_overrides',JSON.stringify(upd));toast.success(`Restocked +${qty} units`);};
  const createDiscount=product=>{const existing=JSON.parse(localStorage.getItem('rs_admin_offers')||'[]');const newOffer={id:'alert_'+Date.now(),title:`${product.name} — Expiry Discount`,desc:`Near-expiry deal on ${product.name}. Limited stock!`,code:'EXPIRE'+product.sku.slice(-3).toUpperCase(),type:'pct',value:20,cat:product.category,gradient:'linear-gradient(135deg,#f59e0b,#ef4444)',active:true,createdAt:new Date().toLocaleDateString('en-IN')};localStorage.setItem('rs_admin_offers',JSON.stringify([newOffer,...existing]));toast.success(`20% offer created for "${product.name}"!`);};
  const Section=({icon,title,color,bg,count,children})=>(
    <div className="card" style={{marginBottom:'1.5rem',borderLeft:`4px solid ${color}`}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}><span style={{fontSize:24}}>{icon}</span><h3 className="sect-title">{title}</h3></div>
        <span className="badge" style={{background:bg,color,fontSize:13,padding:'4px 12px'}}>{count} items</span>
      </div>
      {children}
    </div>
  );
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>Alerts</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>Low stock - Expiry warnings - Action required</p>
      <div className="g4" style={{marginBottom:'1.5rem'}}>
        {[['Out of Stock',outOfStock.length,'var(--bad)'],['Critical (<=15)',critical.length,'#ea580c'],['Low Stock (<40)',lowStock.length,'var(--warn)'],['Expiry Soon',expirySoon.length,'#8b5cf6']].map(([l,v,c])=><div key={l} className="metric"><div className="metric-lbl">{l}</div><div className="metric-val" style={{color:c,fontSize:22}}>{v}</div></div>)}
      </div>
      {outOfStock.length>0&&(
        <Section icon="🔴" title="Out of Stock — Restock Immediately" color="var(--bad)" bg="#FEE2E2" count={outOfStock.length}>
          <div className="tbl-wrap"><table>
            <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Price</th><th>Action</th></tr></thead>
            <tbody>{outOfStock.map(p=><tr key={p.id}><td>{p.emoji} {p.name}</td><td>{p.category}</td><td><span className="badge badge-bad">OUT</span></td><td>{fmt(p.price)}</td><td><button className="btn btn-ind btn-sm" onClick={()=>restock(p.id)}>Restock +100</button></td></tr>)}</tbody>
          </table></div>
        </Section>
      )}
      <Section icon="🟡" title="Low Stock — Reorder Soon" color="var(--warn)" bg="#FEF3C7" count={critical.length+lowStock.length}>
        <div className="tbl-wrap"><table>
          <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>{[...critical,...lowStock].map(p=><tr key={p.id}><td>{p.emoji} {p.name}</td><td>{p.category}</td><td><span className={`badge ${getStock(p)<=15?'badge-bad':'badge-warn'}`}>{getStock(p)} left</span></td><td><div style={{display:'flex',gap:5}}><button className="btn btn-ind btn-sm" onClick={()=>restock(p.id,50)}>+50</button><button className="btn btn-ind btn-sm" onClick={()=>restock(p.id,100)}>+100</button></div></td></tr>)}</tbody>
        </table></div>
      </Section>
      <Section icon="⏰" title="Expiry Soon — Create Discount to Clear Stock" color="#8b5cf6" bg="#EDE9FE" count={expirySoon.length}>
        <div style={{fontSize:13,color:'var(--muted)',marginBottom:12}}>These perishable products have low margin. Create a 20% discount offer to sell quickly.</div>
        <div className="tbl-wrap"><table>
          <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Margin</th><th>Action</th></tr></thead>
          <tbody>{expirySoon.map(p=>{const mg=Math.round((p.price-p.cost)/p.price*100);return(<tr key={p.id}><td>{p.emoji} {p.name}</td><td>{p.category}</td><td><span className="badge badge-warn">{getStock(p)}</span></td><td style={{color:'var(--warn)'}}>{mg}%</td><td><div style={{display:'flex',gap:5}}><button className="btn btn-sm" style={{background:'linear-gradient(135deg,#f59e0b,#ef4444)',color:'#fff',border:'none'}} onClick={()=>createDiscount(p)}>Create 20% Offer</button><button className="btn btn-sm" onClick={()=>navigate('/admin/offers')}>View Offers</button></div></td></tr>);})}
          </tbody>
        </table></div>
      </Section>
    </div>
  );
}
