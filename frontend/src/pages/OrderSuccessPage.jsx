import React from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {useOrders} from '../context/OrdersContext';
import {fmt} from '../utils/format';

function QRDisplay({value,size=180}){
  const[QR,setQR]=React.useState(null);
  React.useEffect(()=>{import('qrcode.react').then(m=>setQR(()=>m.QRCodeSVG||m.default));},[]);
  if(!QR)return(<div style={{width:size,height:size,background:'#fff',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto',fontSize:11,color:'#666',padding:10,wordBreak:'break-all',textAlign:'center'}}>{value}</div>);
  return <QR value={value} size={size} level="H" includeMargin style={{display:'block',margin:'0 auto',borderRadius:10}}/>;
}

export default function OrderSuccessPage(){
  const navigate=useNavigate();const location=useLocation();const{currentOrder}=useOrders();
  const order=location.state?.order||currentOrder;
  if(!order)return(<div style={{padding:'3rem',textAlign:'center'}}><p style={{color:'var(--muted)'}}>No order found.</p><button className="btn btn-ind" style={{marginTop:'1rem'}} onClick={()=>navigate('/shop')}>Go to Shop</button></div>);
  const paid=order.status==='paid';
  const qrData=JSON.stringify({orderId:order.id,status:order.status,total:order.total,ts:order.ts});
  return(
    <div style={{maxWidth:600,margin:'0 auto'}}>
      <div style={{textAlign:'center',padding:'2rem 0 1.5rem'}}>
        <div style={{fontSize:72,marginBottom:'1rem'}}>{paid?'✅':'⏳'}</div>
        <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:26,marginBottom:8}}>{paid?'Payment Successful!':'Order Placed!'}</h1>
        <p style={{color:'var(--muted)',fontSize:15}}>{paid?'Show the QR code below at the exit gate.':'Pay at the cashier — show your Order ID.'}</p>
      </div>
      <div className="card" style={{marginBottom:'1rem'}}>
        <div className="g2">
          {[['Order ID',<strong style={{fontFamily:'monospace',fontSize:15}}>{order.id}</strong>],['Amount',<span style={{color:'var(--ok)',fontWeight:700,fontSize:18}}>{fmt(order.total)}</span>],['Payment',<span style={{textTransform:'capitalize'}}>{order.method}</span>],['Status',<span className={`badge ${paid?'badge-ok':'badge-warn'}`}>{order.status.toUpperCase()}</span>]].map(([l,v])=>(
            <div key={l} className="metric"><div className="metric-lbl">{l}</div><div style={{marginTop:4}}>{v}</div></div>
          ))}
        </div>
        {order.txnId&&<div style={{marginTop:12,padding:'9px 12px',background:'var(--surf2)',borderRadius:9,fontSize:12,color:'var(--muted)'}}>Txn ID: <strong style={{fontFamily:'monospace'}}>{order.txnId}</strong></div>}
      </div>
      <div style={{background:paid?'#F0FDF4':'#FEF3C7',border:`1px solid ${paid?'#BBF7D0':'#FDE68A'}`,borderRadius:'var(--r)',padding:'1.5rem',marginBottom:'1rem',textAlign:'center'}}>
        <div style={{fontWeight:600,color:paid?'#065F46':'#92400E',marginBottom:12,fontSize:15}}>🚪 {paid?'Exit Verification QR Code':'Order ID for Cashier'}</div>
        {paid?(
          <>
            <div style={{background:'#fff',borderRadius:14,padding:16,display:'inline-block',boxShadow:'0 4px 20px rgba(0,0,0,0.1)',marginBottom:10}}><QRDisplay value={qrData} size={180}/></div>
            <div style={{fontSize:12,color:'#065F46',marginTop:8}}>Show this QR to staff at the exit gate.<br/>Order ID: <strong style={{fontFamily:'monospace',fontSize:14}}>{order.id}</strong></div>
          </>
        ):(
          <>
            <div style={{fontFamily:'monospace',fontSize:28,fontWeight:700,letterSpacing:6,color:'#92400E',margin:'0.5rem 0'}}>{order.id}</div>
            <ol style={{fontSize:13,color:'#92400E',paddingLeft:'1.25rem',lineHeight:2,textAlign:'left',maxWidth:300,margin:'0 auto'}}>
              <li>Go to cashier with your items</li><li>Show Order ID — pay {fmt(order.total)}</li><li>Staff marks as PAID</li><li>Show QR at exit gate</li>
            </ol>
          </>
        )}
      </div>
      <div className="card" style={{marginBottom:'1.5rem'}}>
        <div className="sect-title" style={{marginBottom:'1rem'}}>Items ({order.items.length})</div>
        {order.items.map(i=><div key={i.id} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid var(--border)',fontSize:13}}><span>{i.emoji} {i.name} x{i.qty}</span><span style={{fontWeight:600}}>{fmt(i.price*i.qty)}</span></div>)}
        <div style={{display:'flex',justifyContent:'space-between',paddingTop:10,fontWeight:700,fontSize:16}}><span>Total</span><span style={{color:'var(--ind)'}}>{fmt(order.total)}</span></div>
      </div>
      <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'center',paddingBottom:'2rem'}}>
        <button className="btn btn-ind" onClick={()=>navigate(`/invoice/${order.id}`,{state:{order}})}>Invoice</button>
        <button className="btn" onClick={()=>navigate('/orders')}>My Orders</button>
        <button className="btn" onClick={()=>navigate('/shop')}>Shop More</button>
      </div>
    </div>
  );
}
