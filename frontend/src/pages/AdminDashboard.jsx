import React from 'react';
import {useNavigate} from 'react-router-dom';
import {useOrders} from '../context/OrdersContext';
import {PRODUCTS} from '../data/products';
import {fmt} from '../utils/format';
export default function AdminDashboard(){
  const navigate=useNavigate();const{getAllOrders}=useOrders();
  const orders=getAllOrders();const paid=orders.filter(o=>o.status==='paid');
  const revenue=paid.reduce((s,o)=>s+o.total,0);
  const stocks=()=>{try{return JSON.parse(localStorage.getItem('rs_stock_overrides')||'{}');}catch{return{};}};
  const getStock=p=>{const s=stocks();return s[p.id]!==undefined?s[p.id]:p.stock;};
  const lowStock=PRODUCTS.filter(p=>getStock(p)<40&&getStock(p)>0).length;
  const METRICS=[{icon:'💰',label:'Total Revenue',value:fmt(revenue),sub:`from ${paid.length} paid orders`,color:'var(--ind)',link:'/admin/analytics'},{icon:'📦',label:'Total Orders',value:orders.length,sub:`${orders.filter(o=>o.status==='pending').length} pending`,color:'var(--text)',link:'/admin/orders'},{icon:'⚠️',label:'Low Stock',value:lowStock,sub:'products need reorder',color:'var(--warn)',link:'/admin/alerts'},{icon:'🛍️',label:'Products',value:`${PRODUCTS.length}+`,sub:'across 11 categories',color:'var(--ok)',link:'/admin/inventory'}];
  const QUICK=[{icon:'📈',label:'Analytics',sub:'Revenue & insights',to:'/admin/analytics'},{icon:'🧠',label:'Supply Chain AI',sub:'Demand forecasting',to:'/admin/supply-chain'},{icon:'📦',label:'Inventory',sub:'Add & restock products',to:'/admin/inventory'},{icon:'🎁',label:'Manage Offers',sub:'Create discount offers',to:'/admin/offers'},{icon:'🚨',label:'Alerts',sub:'Low stock & expiry',to:'/admin/alerts'},{icon:'👥',label:'Users',sub:'Manage staff & admins',to:'/admin/users'}];
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>Admin Dashboard</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>Welcome back! Here's what's happening in your store.</p>
      <div className="g4" style={{marginBottom:'1.5rem'}}>
        {METRICS.map(m=><div key={m.label} className="metric" style={{cursor:'pointer',transition:'all .15s'}} onClick={()=>navigate(m.link)} onMouseEnter={e=>e.currentTarget.style.borderColor='var(--ind)'} onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border)'}><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}><div><div className="metric-lbl">{m.label}</div><div className="metric-val" style={{color:m.color}}>{m.value}</div><div className="metric-sub">{m.sub}</div></div><div style={{fontSize:28}}>{m.icon}</div></div></div>)}
      </div>
      <div className="g2" style={{marginBottom:'1.5rem'}}>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>AI Quick Insights</h3>
          {[`Revenue is ${revenue>0?fmt(revenue)+' total.':'at Rs.0 — place test orders to see analytics.'}`,`${lowStock} products are running low on stock.`,`${(()=>{try{return JSON.parse(localStorage.getItem('rs_admin_offers')||'[]').filter(o=>o.active).length;}catch{return 0;}})() } active offers running.`,'Check alerts page for expiry-soon items to create discount offers.'].map((tip,i)=><div key={i} style={{padding:'9px 0',borderBottom:i<3?'1px solid var(--border)':'none',fontSize:13,lineHeight:1.6}}>{tip}</div>)}
        </div>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Recent Orders</h3>
          {orders.length===0?<div style={{color:'var(--muted)',fontSize:14}}>No orders yet. Wait for customers to shop.</div>:orders.slice(0,5).map(o=><div key={o.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 0',borderBottom:'1px solid var(--border)',fontSize:13}}><div><strong style={{fontFamily:'monospace',fontSize:11}}>{o.id}</strong><div style={{fontSize:11,color:'var(--muted)'}}>{o.user}</div></div><div style={{textAlign:'right'}}><div style={{fontWeight:600}}>{fmt(o.total)}</div><span className={`badge ${o.status==='paid'?'badge-ok':'badge-warn'}`} style={{fontSize:10}}>{o.status}</span></div></div>)}
          {orders.length>0&&<button className="btn btn-sm" style={{marginTop:10,width:'100%'}} onClick={()=>navigate('/admin/orders')}>View All Orders</button>}
        </div>
      </div>
      <h3 className="sect-title" style={{marginBottom:'1rem'}}>Quick Navigation</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'1rem'}}>
        {QUICK.map(q=><div key={q.to} className="card-sm" style={{cursor:'pointer',transition:'all .15s',display:'flex',alignItems:'center',gap:12}} onClick={()=>navigate(q.to)} onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--ind)';e.currentTarget.style.background='#EEF2FF';}} onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.background='var(--surf)';}}>
          <div style={{fontSize:32}}>{q.icon}</div><div><div style={{fontWeight:600,fontSize:14}}>{q.label}</div><div style={{fontSize:12,color:'var(--muted)'}}>{q.sub}</div></div>
        </div>)}
      </div>
    </div>
  );
}
