import React from 'react';
import {useLocation,useParams,useNavigate} from 'react-router-dom';
import {fmt} from '../utils/format';
function numToWords(n){const ones=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];const tens=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];if(n===0)return 'Zero';if(n<20)return ones[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+ones[n%10]:'');if(n<1000)return ones[Math.floor(n/100)]+' Hundred'+(n%100?' '+numToWords(n%100):'');if(n<100000)return numToWords(Math.floor(n/1000))+' Thousand'+(n%1000?' '+numToWords(n%1000):'');return numToWords(Math.floor(n/100000))+' Lakh'+(n%100000?' '+numToWords(n%100000):'');}
export default function InvoicePage(){
  const location=useLocation();const{orderId}=useParams();const navigate=useNavigate();
  const order=location.state?.order;
  if(!order)return(<div style={{padding:'3rem',textAlign:'center'}}><p style={{color:'var(--muted)'}}>Invoice not found.</p><button className="btn btn-ind" style={{marginTop:'1rem'}} onClick={()=>navigate('/orders')}>Go to Orders</button></div>);
  const subtotal=order.items.reduce((s,i)=>s+i.price*i.qty,0);const gst=Math.round(subtotal*0.18);const discount=Math.round(subtotal*0.05);
  return(
    <div>
      <div style={{display:'flex',gap:10,marginBottom:'1.5rem',flexWrap:'wrap'}}>
        <button className="btn" onClick={()=>navigate(-1)}>Back</button>
        <button className="btn btn-ind" onClick={()=>window.print()}>Print Invoice</button>
      </div>
      <div className="card" id="invoice" style={{maxWidth:700,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem'}}>
          <div><div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700}}>Retail<span style={{color:'var(--ind)'}}>Synapse</span> AI</div><div style={{fontSize:12,color:'var(--muted)',marginTop:3}}>Smart Retail Platform</div></div>
          <div style={{textAlign:'right'}}><div style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:700}}>TAX INVOICE</div><div style={{fontFamily:'monospace',fontSize:13,color:'var(--ind)',fontWeight:600}}>{order.id}</div><div style={{fontSize:12,color:'var(--muted)'}}>{order.date}</div></div>
        </div>
        <div className="g2" style={{marginBottom:'1.5rem'}}>
          <div style={{padding:'0.75rem',background:'var(--surf2)',borderRadius:9}}><div style={{fontSize:11,color:'var(--muted)',marginBottom:4,textTransform:'uppercase'}}>Bill To</div><div style={{fontWeight:600}}>{order.user}</div><div style={{fontSize:12,color:'var(--muted)',marginTop:3}}>Customer</div></div>
          <div style={{padding:'0.75rem',background:'var(--surf2)',borderRadius:9}}><div style={{fontSize:11,color:'var(--muted)',marginBottom:4,textTransform:'uppercase'}}>Payment</div><div style={{fontWeight:600,textTransform:'capitalize'}}>{order.method}</div>{order.txnId&&<div style={{fontFamily:'monospace',fontSize:11,color:'var(--muted)',marginTop:3}}>{order.txnId}</div>}<div style={{marginTop:4}}><span className={`badge ${order.status==='paid'?'badge-ok':'badge-warn'}`}>{order.status.toUpperCase()}</span></div></div>
        </div>
        <div className="tbl-wrap" style={{marginBottom:'1.25rem'}}>
          <table><thead><tr><th>#</th><th>Product</th><th>Category</th><th>Unit Price</th><th>Qty</th><th>Total</th></tr></thead>
          <tbody>{order.items.map((item,i)=><tr key={item.id}><td style={{color:'var(--muted)',fontSize:12}}>{i+1}</td><td>{item.emoji} {item.name}</td><td style={{fontSize:12,color:'var(--muted)'}}>{item.category}</td><td>{fmt(item.price)}</td><td style={{textAlign:'center'}}>{item.qty}</td><td style={{fontWeight:600}}>{fmt(item.price*item.qty)}</td></tr>)}</tbody>
          </table>
        </div>
        <div style={{display:'flex',justifyContent:'flex-end'}}>
          <div style={{width:260}}>
            {[['Subtotal',fmt(subtotal)],['GST (18%)',fmt(gst)],['Discount (5%)','-'+fmt(discount)]].map(([l,v])=><div key={l} style={{display:'flex',justifyContent:'space-between',padding:'5px 0',fontSize:13,borderBottom:'1px solid var(--border)'}}><span style={{color:'var(--muted)'}}>{l}</span><span>{v}</span></div>)}
            <div style={{display:'flex',justifyContent:'space-between',padding:'10px 0',fontWeight:700,fontSize:18}}><span>Grand Total</span><span style={{color:'var(--ind)'}}>{fmt(order.total)}</span></div>
            <div style={{fontSize:11,color:'var(--muted)',background:'var(--surf2)',padding:'8px 10px',borderRadius:7,marginTop:6}}>Amount in words: <strong>{numToWords(Math.round(order.total))} Rupees only</strong></div>
          </div>
        </div>
        <div style={{marginTop:'1.5rem',padding:'1rem',background:'var(--surf2)',borderRadius:9,fontSize:12,color:'var(--muted)',textAlign:'center'}}>Thank you for shopping at RetailSynapse AI! This is a computer-generated invoice.</div>
      </div>
      <style>{'@media print{.btn{display:none!important}}'}</style>
    </div>
  );
}
