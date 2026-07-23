import React,{useState} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import {useOrders} from '../context/OrdersContext';
import {useAuth} from '../context/AuthContext';
import {fmt,genTxn} from '../utils/format';
import toast from 'react-hot-toast';
const METHODS=[{id:'upi',icon:'📲',label:'UPI',sub:'GPay / PhonePe / Paytm'},{id:'card',icon:'💳',label:'Card',sub:'Debit / Credit / RuPay'},{id:'cash',icon:'💵',label:'Cash',sub:'Pay at store counter'},{id:'emi',icon:'📅',label:'EMI',sub:'0% interest 3/6/12 months'}];
export default function PaymentPage(){
  const navigate=useNavigate();const location=useLocation();
  const{cart,clearCart,grandTotal:ctxTotal}=useCart();const{placeOrder}=useOrders();const{user}=useAuth();
  const grandTotal=location.state?.grandTotal??ctxTotal;
  const[method,setMethod]=useState(null);const[upiId,setUpiId]=useState('');const[emiMo,setEmiMo]=useState(3);
  const[card,setCard]=useState({num:'',exp:'',cvv:'',name:''});const[busy,setBusy]=useState(false);
  const setC=k=>e=>setCard(f=>({...f,[k]:e.target.value}));
  const finalize=(m,txnId=null)=>{const order=placeOrder({user:user?.name||'Guest',items:cart,grandTotal,method:m,txnId});clearCart();toast.success('Payment done!');navigate('/order-success',{state:{order}});};
  const pay=async()=>{
    if(!method)return toast.error('Select a payment method');if(cart.length===0)return toast.error('Cart is empty');
    if(method==='upi'&&!upiId.trim())return toast.error('Enter your UPI ID');
    if(method==='card'&&(!card.num||!card.exp||!card.cvv||!card.name))return toast.error('Fill all card details');
    setBusy(true);await new Promise(r=>setTimeout(r,method==='cash'?500:1800));finalize(method,method!=='cash'?genTxn():null);setBusy(false);
  };
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}><div><h1 className="page-title" style={{marginBottom:4}}>Payment</h1><p className="page-sub">Complete your purchase securely</p></div><button className="btn" onClick={()=>navigate('/cart')}>Back</button></div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:'1.5rem',alignItems:'start'}}>
        <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          <div className="card">
            <h3 className="sect-title" style={{marginBottom:'1rem'}}>Choose Payment Method</h3>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              {METHODS.map(m=><div key={m.id} onClick={()=>setMethod(m.id)} style={{border:`2px solid ${method===m.id?'var(--ind)':'var(--border)'}`,borderRadius:'var(--r)',padding:'1rem',cursor:'pointer',background:method===m.id?'#EEF2FF':'var(--surf)',transition:'all .15s',textAlign:'center'}}><div style={{fontSize:28,marginBottom:5}}>{m.icon}</div><div style={{fontWeight:600,fontSize:13}}>{m.label}</div><div style={{fontSize:11,color:'var(--muted)'}}>{m.sub}</div></div>)}
            </div>
          </div>
          {method==='upi'&&<div className="card"><h3 className="sect-title" style={{marginBottom:'1rem'}}>UPI Details</h3><div className="field"><label className="lbl">Your UPI ID</label><input className="inp" placeholder="name@upi or 9876543210@paytm" value={upiId} onChange={e=>setUpiId(e.target.value)}/></div><div style={{background:'#EEF2FF',borderRadius:9,padding:12,fontSize:13,color:'var(--ind)'}}>Payment will be processed via UPI gateway.</div></div>}
          {method==='card'&&<div className="card"><h3 className="sect-title" style={{marginBottom:'1rem'}}>Card Details</h3><div className="field"><label className="lbl">Card Number</label><input className="inp" placeholder="4242 4242 4242 4242" value={card.num} onChange={setC('num')} maxLength={19}/></div><div className="g2"><div className="field" style={{marginBottom:0}}><label className="lbl">Expiry MM/YY</label><input className="inp" placeholder="12/27" value={card.exp} onChange={setC('exp')}/></div><div className="field" style={{marginBottom:0}}><label className="lbl">CVV</label><input className="inp" type="password" placeholder="***" value={card.cvv} onChange={setC('cvv')}/></div></div><div className="field" style={{marginTop:10}}><label className="lbl">Cardholder Name</label><input className="inp" placeholder="As on card" value={card.name} onChange={setC('name')}/></div></div>}
          {method==='cash'&&<div className="card"><div style={{background:'#FEF3C7',borderRadius:9,padding:14,fontSize:13,color:'#92400E',lineHeight:1.7}}>An Order ID will be generated. Show it at the cashier desk to pay and exit.</div></div>}
          {method==='emi'&&<div className="card"><h3 className="sect-title" style={{marginBottom:'1rem'}}>EMI Plan</h3>{[3,6,12].map(m=><div key={m} onClick={()=>setEmiMo(m)} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:12,border:`2px solid ${emiMo===m?'var(--ind)':'var(--border)'}`,borderRadius:9,marginBottom:8,cursor:'pointer',background:emiMo===m?'#EEF2FF':'var(--surf)'}}><div><div style={{fontWeight:600}}>{m} months</div><div style={{fontSize:12,color:'var(--ok)'}}>0% interest</div></div><div style={{fontWeight:700,fontSize:16,color:'var(--ind)'}}>{fmt(Math.round(grandTotal/m))}/mo</div></div>)}</div>}
        </div>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Bill Summary</h3>
          {cart.slice(0,4).map(i=><div key={i.id} style={{display:'flex',justifyContent:'space-between',marginBottom:8,fontSize:13}}><span style={{color:'var(--muted)'}}>{i.emoji} {i.name} x{i.qty}</span><span>{fmt(i.price*i.qty)}</span></div>)}
          {cart.length>4&&<div style={{fontSize:12,color:'var(--muted)',marginBottom:8}}>+{cart.length-4} more</div>}
          <div className="divider"/>
          <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:22,marginBottom:'1.25rem'}}><span>Total</span><span style={{color:'var(--ind)'}}>{fmt(grandTotal)}</span></div>
          <button className="btn btn-ok btn-lg" style={{width:'100%'}} onClick={pay} disabled={!method||busy}>{busy?'Processing...':method==='cash'?'Place Order (Cash)':`Pay ${fmt(grandTotal)}`}</button>
          <div style={{textAlign:'center',fontSize:11,color:'var(--muted)',marginTop:10}}>Secured Payment</div>
        </div>
      </div>
    </div>
  );
}
