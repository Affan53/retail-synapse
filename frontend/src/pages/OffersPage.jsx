import React from 'react';
import {PRODUCTS} from '../data/products';
import {useCart} from '../context/CartContext';
import {fmt} from '../utils/format';
import toast from 'react-hot-toast';
const getOffers=()=>{try{const s=JSON.parse(localStorage.getItem('rs_admin_offers'));if(s?.length)return s.filter(o=>o.active);}catch{}return[{id:'o1',title:'10% off Electronics',desc:'Valid today on all electronics',code:'TECH10',type:'pct',value:10,cat:'Electronics',gradient:'linear-gradient(135deg,#6366f1,#8b5cf6)'},{id:'o2',title:'5% UPI Cashback',desc:'On UPI payments above Rs.500',code:'UPI5',type:'pct',value:5,cat:'All',gradient:'linear-gradient(135deg,#4facfe,#00f2fe)'},{id:'o3',title:'20% off Sports',desc:'Weekend special offer',code:'FIT20',type:'pct',value:20,cat:'Sports',gradient:'linear-gradient(135deg,#fa709a,#fee140)'},{id:'o4',title:'Rs.100 off Groceries',desc:'On grocery orders above Rs.400',code:'GROC100',type:'flat',value:100,cat:'Groceries',gradient:'linear-gradient(135deg,#43e97b,#38f9d7)'}];};
export default function OffersPage(){
  const{addItem}=useCart();const offers=getOffers();const top=[...PRODUCTS].sort((a,b)=>b.rating-a.rating).slice(0,8);
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>Offers & Deals</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>AI-curated discounts and admin promotions</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:'1rem',marginBottom:'2rem'}}>
        {offers.map(o=>(
          <div key={o.id} style={{background:o.gradient,borderRadius:16,padding:'1.25rem',color:'#fff',position:'relative',overflow:'hidden'}}>
            <div style={{position:'absolute',top:12,right:12,background:'rgba(255,255,255,.2)',borderRadius:20,padding:'3px 10px',fontSize:11,fontWeight:700}}>{o.type==='pct'?`${o.value}% OFF`:`Rs.${o.value} OFF`}</div>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:700,marginBottom:5,paddingRight:60}}>{o.title}</div>
            <div style={{fontSize:13,opacity:.85,marginBottom:'1rem'}}>{o.desc}</div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div style={{background:'rgba(255,255,255,.18)',borderRadius:8,padding:'5px 14px',fontFamily:'monospace',fontWeight:700,fontSize:14,letterSpacing:2}}>{o.code}</div>
              <button style={{background:'#fff',border:'none',borderRadius:8,padding:'5px 12px',fontWeight:600,fontSize:12,cursor:'pointer',color:'#333'}} onClick={()=>{navigator.clipboard?.writeText(o.code);toast.success(`"${o.code}" copied!`);}}>Copy</button>
            </div>
            <div style={{fontSize:11,opacity:.6,marginTop:8}}>Valid on: {o.cat}</div>
          </div>
        ))}
      </div>
      <div style={{background:'linear-gradient(135deg,#EEF2FF,#F0FDF4)',border:'1px solid #C7D2FE',borderRadius:14,padding:'1.25rem',marginBottom:'2rem',display:'flex',alignItems:'center',gap:16}}>
        <div style={{fontSize:36}}>🧠</div>
        <div><div style={{fontWeight:600,fontSize:15,marginBottom:4}}>AI Tip of the Day</div><div style={{fontSize:13,color:'var(--muted)',lineHeight:1.6}}>Diwali is coming! Stock up on Electronics and Groceries early. Combine <strong>TECH10</strong> + <strong>UPI5</strong> on electronics orders above Rs.1,500 for maximum savings.</div></div>
      </div>
      <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:700,marginBottom:'1rem'}}>Top Rated Products</h2>
      <div className="prod-grid">
        {top.map(p=>(
          <div key={p.id} className="prod-card"><div className="prod-img">{p.emoji}</div>
            <div className="prod-info"><div style={{fontSize:10,color:'var(--muted)'}}>{p.category}</div><div style={{fontWeight:500,fontSize:13,margin:'3px 0',lineHeight:1.3}}>{p.name}</div><div style={{fontSize:11,color:'#F59E0B'}}>{p.rating}★ ({p.reviews})</div><div style={{fontWeight:700,fontSize:14,color:'var(--ind)',margin:'4px 0 8px'}}>{fmt(p.price)}</div>
              <button className="btn btn-ind btn-sm" style={{width:'100%'}} onClick={()=>{addItem(p);toast.success(`${p.name} added!`);}}>+ Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
