import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import {fmt} from '../utils/format';
import {COUPONS} from '../data/products';
import toast from 'react-hot-toast';
export default function CartPage(){
  const{cart,updateQty,removeItem,subtotal,gst,grandTotal}=useCart();const navigate=useNavigate();
  const[coupon,setCoupon]=useState('');const[applied,setApplied]=useState(null);
  const applyCoupon=()=>{const code=coupon.trim().toUpperCase();if(COUPONS[code]){setApplied({code,...COUPONS[code]});toast.success(`Coupon "${code}" applied!`);}else toast.error('Invalid coupon code');};
  const extra=applied?(applied.type==='pct'?Math.round(subtotal*applied.value/100):applied.value):0;
  const final=Math.max(0,grandTotal-extra);
  if(cart.length===0)return(<div style={{padding:'4rem',textAlign:'center'}}><div style={{fontSize:72,marginBottom:'1rem'}}>🛒</div><h2 style={{fontFamily:"'Syne',sans-serif",marginBottom:8}}>Your cart is empty</h2><p style={{color:'var(--muted)',marginBottom:'2rem'}}>Browse our products and add some items!</p><button className="btn btn-ind btn-lg" onClick={()=>navigate('/shop')}>Start Shopping</button></div>);
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
        <div><h1 className="page-title" style={{marginBottom:4}}>Shopping Cart</h1><p className="page-sub">{cart.reduce((s,i)=>s+i.qty,0)} items</p></div>
        <button className="btn" onClick={()=>navigate('/shop')}>Continue Shopping</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:'1.5rem',alignItems:'start'}}>
        <div className="card">
          {cart.map((item,idx)=>(
            <div key={item.id} style={{display:'flex',alignItems:'center',gap:14,padding:'13px 0',borderBottom:idx<cart.length-1?'1px solid var(--border)':'none'}}>
              <div style={{fontSize:36,flexShrink:0}}>{item.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:500,fontSize:14}}>{item.name}</div>
                <div style={{fontSize:12,color:'var(--muted)'}}>{item.category}</div>
                <div style={{fontSize:13,color:'var(--ind)',fontWeight:600,marginTop:3}}>{fmt(item.price)} each</div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <button className="btn btn-sm" onClick={()=>updateQty(item.id,item.qty-1)} style={{width:28,padding:0,textAlign:'center'}}>-</button>
                <span style={{fontWeight:700,minWidth:24,textAlign:'center'}}>{item.qty}</span>
                <button className="btn btn-sm" onClick={()=>updateQty(item.id,item.qty+1)} style={{width:28,padding:0,textAlign:'center'}}>+</button>
              </div>
              <div style={{fontWeight:700,fontSize:15,minWidth:75,textAlign:'right'}}>{fmt(item.price*item.qty)}</div>
              <button onClick={()=>{removeItem(item.id);toast.success('Removed');}} style={{background:'none',border:'none',cursor:'pointer',color:'var(--muted)',fontSize:20,padding:'4px 6px'}}>x</button>
            </div>
          ))}
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          <div className="card">
            <h3 className="sect-title" style={{marginBottom:'1rem'}}>Order Summary</h3>
            {cart.map(i=><div key={i.id} style={{display:'flex',justifyContent:'space-between',marginBottom:8,fontSize:13}}><span style={{color:'var(--muted)'}}>{i.name} x{i.qty}</span><span>{fmt(i.price*i.qty)}</span></div>)}
            <div className="divider"/>
            <div style={{display:'flex',flexDirection:'column',gap:7,fontSize:14}}>
              <div style={{display:'flex',justifyContent:'space-between'}}><span style={{color:'var(--muted)'}}>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div style={{display:'flex',justifyContent:'space-between'}}><span style={{color:'var(--muted)'}}>GST (18%)</span><span>{fmt(gst)}</span></div>
              <div style={{display:'flex',justifyContent:'space-between',color:'var(--ok)'}}><span>Discount (5%)</span><span>-{fmt(Math.round(subtotal*0.05))}</span></div>
              {applied&&<div style={{display:'flex',justifyContent:'space-between',color:'var(--ok)'}}><span>Coupon ({applied.code})</span><span>-{fmt(extra)}</span></div>}
            </div>
            <div className="divider"/>
            <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:20,marginBottom:'1rem'}}><span>Total</span><span style={{color:'var(--ind)'}}>{fmt(final)}</span></div>
            <button className="btn btn-ind btn-lg" style={{width:'100%'}} onClick={()=>navigate('/payment',{state:{grandTotal:final,applied}})}>Proceed to Payment</button>
          </div>
          <div className="card-sm">
            <div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Coupon Code</div>
            {applied?(
              <div style={{background:'#D1FAE5',borderRadius:8,padding:'8px 12px',fontSize:13,color:'#065F46',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span>{applied.code} — {applied.label}</span><button onClick={()=>{setApplied(null);setCoupon('');}} style={{background:'none',border:'none',cursor:'pointer',color:'#065F46',fontSize:18}}>x</button></div>
            ):(
              <div style={{display:'flex',gap:8}}><input className="inp" placeholder="Enter code" value={coupon} onChange={e=>setCoupon(e.target.value)} onKeyDown={e=>e.key==='Enter'&&applyCoupon()} style={{flex:1}}/><button className="btn btn-ind btn-sm" onClick={applyCoupon}>Apply</button></div>
            )}
            <div style={{fontSize:11,color:'var(--muted)',marginTop:8}}>Try: TECH10 · UPI5 · FIT20 · GROC100 · SAVE50</div>
          </div>
        </div>
      </div>
    </div>
  );
}
