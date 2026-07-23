import React,{useState} from 'react';
import {PRODUCTS,CATEGORIES} from '../data/products';
import {fmt} from '../utils/format';
import toast from 'react-hot-toast';
export default function InventoryPage(){
  const[cat,setCat]=useState('All');const[srch,setSrch]=useState('');const[sort,setSort]=useState('name');const[sf,setSf]=useState('all');const[showAdd,setAdd]=useState(false);
  const[stocks,setStocks]=useState(()=>{try{return JSON.parse(localStorage.getItem('rs_stock_overrides')||'{}');}catch{return{};}});
  const[custom,setCustom]=useState(()=>{try{return JSON.parse(localStorage.getItem('rs_custom_products')||'[]');}catch{return[];}});
  const[form,setForm]=useState({name:'',category:CATEGORIES[1]||'Groceries',price:'',cost:'',stock:'',emoji:'📦',sku:''});
  const setF=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const allProducts=[...PRODUCTS,...custom];
  const getStock=p=>stocks[p.id]!==undefined?stocks[p.id]:p.stock;
  const list=allProducts.filter(p=>cat==='All'||p.category===cat).filter(p=>!srch||p.name.toLowerCase().includes(srch.toLowerCase())||p.sku?.toLowerCase().includes(srch.toLowerCase())).filter(p=>sf==='all'||(sf==='low'&&getStock(p)<40)||(sf==='crit'&&getStock(p)<20)).sort((a,b)=>sort==='stock'?getStock(a)-getStock(b):sort==='price'?b.price-a.price:sort==='margin'?((b.price-b.cost)/b.price)-((a.price-a.cost)/a.price):a.name.localeCompare(b.name));
  const restock=(id,qty)=>{const cur=stocks[id]!==undefined?stocks[id]:allProducts.find(p=>p.id===id)?.stock||0;const upd={...stocks,[id]:cur+qty};setStocks(upd);localStorage.setItem('rs_stock_overrides',JSON.stringify(upd));toast.success(`Restocked +${qty} units`);};
  const handleAdd=()=>{if(!form.name||!form.price||!form.stock)return toast.error('Name, price and stock required');const prod={id:'custom_'+Date.now(),name:form.name,category:form.category,price:Number(form.price),cost:Number(form.cost)||Math.round(Number(form.price)*0.6),stock:Number(form.stock),emoji:form.emoji||'📦',sku:form.sku||'CST'+Date.now().toString().slice(-5),rating:4.0,reviews:0};const updated=[...custom,prod];setCustom(updated);localStorage.setItem('rs_custom_products',JSON.stringify(updated));toast.success(`"${prod.name}" added!`);setForm({name:'',category:CATEGORIES[1]||'Groceries',price:'',cost:'',stock:'',emoji:'📦',sku:''});setAdd(false);};
  const tv=allProducts.reduce((s,p)=>s+p.price*getStock(p),0);const cv=allProducts.reduce((s,p)=>s+(p.cost||0)*getStock(p),0);
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem',flexWrap:'wrap',gap:10}}>
        <div><h1 className="page-title" style={{marginBottom:4}}>Inventory</h1><p className="page-sub">{allProducts.length} products</p></div>
        <button className="btn btn-ind btn-sm" onClick={()=>setAdd(s=>!s)}>{showAdd?'Cancel':'+ Add Product'}</button>
      </div>
      {showAdd&&(
        <div className="card" style={{marginBottom:'1.5rem',border:'2px solid rgba(99,102,241,0.3)'}}>
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Add New Product</h3>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'0.75rem'}}>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Emoji</label><input className="inp" placeholder="📦" value={form.emoji} onChange={setF('emoji')} style={{fontSize:22}}/></div>
            <div className="field" style={{marginBottom:0,gridColumn:'span 2'}}><label className="lbl">Product Name *</label><input className="inp" placeholder="e.g. Organic Turmeric 100g" value={form.name} onChange={setF('name')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Category</label><select className="inp" value={form.category} onChange={setF('category')}>{CATEGORIES.filter(c=>c!=='All').map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Selling Price (Rs.) *</label><input className="inp" type="number" placeholder="299" value={form.price} onChange={setF('price')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Cost Price (Rs.)</label><input className="inp" type="number" placeholder="180" value={form.cost} onChange={setF('cost')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Initial Stock *</label><input className="inp" type="number" placeholder="100" value={form.stock} onChange={setF('stock')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">SKU</label><input className="inp" placeholder="e.g. GRC099" value={form.sku} onChange={setF('sku')}/></div>
            <div style={{display:'flex',alignItems:'flex-end'}}><button className="btn btn-ind" style={{width:'100%',padding:'10px'}} onClick={handleAdd}>Add to Inventory</button></div>
          </div>
        </div>
      )}
      <div className="g4" style={{marginBottom:'1.5rem'}}>
        {[['Stock Value',fmt(tv),'var(--ind)'],['Cost Value',fmt(cv),'var(--text)'],['Gross Profit',fmt(tv-cv),'var(--ok)'],['Total SKUs',allProducts.length,'var(--muted)']].map(([l,v,c])=><div key={l} className="metric"><div className="metric-lbl">{l}</div><div className="metric-val" style={{color:c,fontSize:18}}>{v}</div></div>)}
      </div>
      <div style={{display:'flex',gap:10,marginBottom:'1rem',flexWrap:'wrap',alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--surf)',border:'1px solid var(--border)',borderRadius:9,padding:'6px 12px',flex:1,minWidth:180}}><span style={{color:'var(--muted)'}}>🔍</span><input placeholder="Search name or SKU..." value={srch} onChange={e=>setSrch(e.target.value)} style={{border:'none',outline:'none',background:'transparent',fontSize:14,color:'var(--text)',width:'100%',fontFamily:'inherit'}}/></div>
        <select className="inp" value={sort} onChange={e=>setSort(e.target.value)} style={{width:'auto',minWidth:160}}><option value="name">Sort: Name</option><option value="stock">Sort: Stock</option><option value="price">Sort: Price</option><option value="margin">Sort: Margin</option></select>
        <div style={{display:'flex',gap:5}}>{[['all','All'],['low','Low Stock'],['crit','Critical']].map(([v,l])=><button key={v} className={`chip ${sf===v?'on':''}`} onClick={()=>setSf(v)}>{l}</button>)}</div>
      </div>
      <div style={{display:'flex',gap:7,flexWrap:'wrap',marginBottom:'1rem'}}>{CATEGORIES.map(c=><button key={c} className={`chip ${cat===c?'on':''}`} onClick={()=>setCat(c)}>{c}</button>)}</div>
      <p style={{fontSize:13,color:'var(--muted)',marginBottom:'1rem'}}>Showing {list.length} of {allProducts.length} products</p>
      <div className="tbl-wrap"><table>
        <thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Stock</th><th>Cost</th><th>Price</th><th>Margin</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {list.map(p=>{const stock=getStock(p);const mg=Math.round((p.price-(p.cost||0))/p.price*100);const st=stock===0?'out':stock<20?'crit':stock<40?'low':'ok';return(
            <tr key={p.id}>
              <td style={{fontFamily:'monospace',fontSize:11,color:'var(--muted)'}}>{p.sku}</td>
              <td><div style={{display:'flex',alignItems:'center',gap:8}}><span style={{fontSize:18}}>{p.emoji}</span><div><div style={{fontWeight:500,fontSize:13}}>{p.name}</div>{p.id.startsWith('custom_')&&<span style={{fontSize:9,color:'var(--ind)'}}>CUSTOM</span>}</div></div></td>
              <td><span className="badge badge-blue" style={{fontSize:10}}>{p.category}</span></td>
              <td><span className={`badge ${st==='out'||st==='crit'?'badge-bad':st==='low'?'badge-warn':'badge-ok'}`}>{stock===0?'OUT':stock}</span></td>
              <td style={{fontSize:13}}>{fmt(p.cost||0)}</td>
              <td style={{fontWeight:600,color:'var(--ind)',fontSize:13}}>{fmt(p.price)}</td>
              <td style={{color:mg>30?'var(--ok)':mg>15?'var(--warn)':'var(--bad)',fontWeight:600,fontSize:13}}>{mg}%</td>
              <td><span className={`badge ${st==='out'||st==='crit'?'badge-bad':st==='low'?'badge-warn':'badge-ok'}`}>{st==='out'?'Out':st==='crit'?'Critical':st==='low'?'Low':'Healthy'}</span></td>
              <td><div style={{display:'flex',gap:4}}><button className="btn btn-ind btn-sm" onClick={()=>restock(p.id,50)}>+50</button><button className="btn btn-ind btn-sm" onClick={()=>restock(p.id,100)}>+100</button></div></td>
            </tr>
          );})}
        </tbody>
      </table></div>
    </div>
  );
}
