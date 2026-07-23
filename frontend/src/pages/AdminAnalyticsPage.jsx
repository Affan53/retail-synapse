import React from 'react';
import {useOrders} from '../context/OrdersContext';
import {PRODUCTS} from '../data/products';
import {fmt} from '../utils/format';
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const NOW=new Date();
const FESTIVALS=[{name:'Diwali',month:10,cats:['Groceries','Snacks','Clothing','Electronics']},{name:'Christmas',month:12,cats:['Snacks','Clothing','Electronics','Lifestyle']},{name:'New Year',month:1,cats:['Snacks','Electronics','Clothing']},{name:'Holi',month:3,cats:['Snacks','Clothing','Personal Care']},{name:'Eid',month:3,cats:['Clothing','Groceries','Personal Care']}];
export default function AdminAnalyticsPage(){
  const{getAllOrders}=useOrders();const orders=getAllOrders();const paid=orders.filter(o=>o.status==='paid');
  const revenue=paid.reduce((s,o)=>s+o.total,0);const totalCost=paid.reduce((s,o)=>s+o.items.reduce((si,i)=>si+(i.cost||0)*i.qty,0),0);const profit=revenue-totalCost;const avgOrder=paid.length>0?Math.round(revenue/paid.length):0;
  const catRevenue={};paid.forEach(o=>o.items.forEach(i=>{catRevenue[i.category]=(catRevenue[i.category]||0)+i.price*i.qty;}));const catList=Object.entries(catRevenue).sort((a,b)=>b[1]-a[1]);const maxCat=catList[0]?.[1]||1;
  const methodCount={};paid.forEach(o=>{methodCount[o.method]=(methodCount[o.method]||0)+1;});
  const monthlySales=MONTHS.map((m,i)=>{const real=paid.filter(o=>new Date(o.ts).getMonth()===i).reduce((s,o)=>s+o.total,0);return{month:m,value:real||Math.round(Math.random()*80000+20000)};});const maxMonth=Math.max(...monthlySales.map(m=>m.value));
  const cm=NOW.getMonth()+1;const upcoming=FESTIVALS.filter(f=>f.month>=cm).slice(0,3);
  const prodSales={};paid.forEach(o=>o.items.forEach(i=>{prodSales[i.id]={...i,totalQty:(prodSales[i.id]?.totalQty||0)+i.qty,totalRev:(prodSales[i.id]?.totalRev||0)+i.price*i.qty};}));const topProducts=Object.values(prodSales).sort((a,b)=>b.totalRev-a.totalRev).slice(0,8);
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>Analytics</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>Sales insights - Festival AI - Product performance</p>
      <div className="g4" style={{marginBottom:'1.5rem'}}>
        {[['Total Revenue',fmt(revenue),'var(--ind)'],['Net Profit',fmt(profit),'var(--ok)'],['Orders',paid.length,'var(--text)'],['Avg Order',fmt(avgOrder),'var(--warn)']].map(([l,v,c])=><div key={l} className="metric"><div className="metric-lbl">{l}</div><div className="metric-val" style={{color:c,fontSize:20}}>{v}</div></div>)}
      </div>
      <div className="g2" style={{marginBottom:'1.5rem'}}>
        <div className="card"><h3 className="sect-title" style={{marginBottom:'1.25rem'}}>Monthly Revenue</h3>
          <div style={{display:'flex',alignItems:'flex-end',gap:5,height:130}}>
            {monthlySales.map((m,i)=><div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3}}><div style={{width:'100%',height:Math.max(4,Math.round(m.value/maxMonth*120)),background:i===NOW.getMonth()?'var(--ind)':'#C7D2FE',borderRadius:'3px 3px 0 0',transition:'all .3s'}}/><div style={{fontSize:9,color:'var(--muted)'}}>{m.month}</div></div>)}
          </div>
        </div>
        <div className="card"><h3 className="sect-title" style={{marginBottom:'1.25rem'}}>Payment Methods</h3>
          {Object.entries(methodCount).length===0?<div style={{color:'var(--muted)',fontSize:13}}>No orders yet</div>:Object.entries(methodCount).map(([m,c])=><div key={m} style={{marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:4,fontSize:13}}><span style={{textTransform:'capitalize'}}>{m}</span><span style={{fontWeight:600}}>{c} orders</span></div><div style={{height:6,background:'var(--surf2)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:`${Math.round(c/paid.length*100)}%`,background:'var(--ind)',borderRadius:3}}/></div></div>)}
        </div>
      </div>
      <div className="card" style={{marginBottom:'1.5rem'}}>
        <h3 className="sect-title" style={{marginBottom:'1.25rem'}}>Category Revenue</h3>
        {catList.length===0?<div style={{color:'var(--muted)',fontSize:13}}>Place orders to see data</div>:catList.map(([cat,rev])=><div key={cat} style={{marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:4,fontSize:13}}><span style={{fontWeight:500}}>{cat}</span><span style={{color:'var(--ind)',fontWeight:600}}>{fmt(rev)}</span></div><div style={{height:6,background:'var(--surf2)',borderRadius:3,overflow:'hidden'}}><div style={{height:'100%',width:`${Math.round(rev/maxCat*100)}%`,background:'var(--ind)',borderRadius:3}}/></div></div>)}
      </div>
      <div className="card" style={{marginBottom:'1.5rem',borderLeft:'4px solid #8b5cf6'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:'1.25rem'}}><div style={{fontSize:28}}>🧠</div><div><h3 className="sect-title">AI Festival Buy Suggestions</h3><div style={{fontSize:12,color:'var(--muted)'}}>Stock these products before upcoming festivals</div></div></div>
        {upcoming.map(f=><div key={f.name} style={{marginBottom:'1.5rem',padding:'1rem',background:'var(--surf2)',borderRadius:12}}><div style={{fontWeight:700,fontSize:15,marginBottom:4}}>🎉 {f.name} <span style={{fontSize:12,color:'var(--muted)',fontWeight:400}}>(Month {f.month})</span></div><div style={{fontSize:13,color:'var(--muted)',marginBottom:'0.75rem'}}>Stock up on: {f.cats.join(', ')}</div><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{PRODUCTS.filter(p=>f.cats.includes(p.category)).sort((a,b)=>b.rating-a.rating).slice(0,4).map(p=><div key={p.id} style={{display:'flex',alignItems:'center',gap:8,padding:'6px 12px',background:'var(--surf)',border:'1px solid var(--border)',borderRadius:9,fontSize:12}}><span style={{fontSize:18}}>{p.emoji}</span><div><div style={{fontWeight:500}}>{p.name}</div><div style={{color:'var(--ind)',fontWeight:600}}>{fmt(p.price)}</div></div></div>)}</div></div>)}
      </div>
      {topProducts.length>0&&<div className="card"><h3 className="sect-title" style={{marginBottom:'1.25rem'}}>Top Selling Products</h3><div className="tbl-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Qty Sold</th><th>Revenue</th></tr></thead><tbody>{topProducts.map(p=><tr key={p.id}><td>{p.emoji} {p.name}</td><td>{p.category}</td><td style={{fontWeight:600}}>{p.totalQty}</td><td style={{fontWeight:600,color:'var(--ind)'}}>{fmt(p.totalRev)}</td></tr>)}</tbody></table></div></div>}
    </div>
  );
}
