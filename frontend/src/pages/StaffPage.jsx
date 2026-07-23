import React,{useState} from 'react';
import {useOrders} from '../context/OrdersContext';
import {fmt} from '../utils/format';
import BarcodeScanner from '../components/BarcodeScanner';
import toast from 'react-hot-toast';
export default function StaffPage(){
  const{getAllOrders,markPaid}=useOrders();
  const[input,setInput]=useState('');const[result,setResult]=useState(null);
  const[showScanner,setScanner]=useState(false);const[tab,setTab]=useState('verify');const[hf,setHf]=useState('all');
  const allOrders=getAllOrders();
  const pending=allOrders.filter(o=>o.status==='pending');const paid=allOrders.filter(o=>o.status==='paid');
  const histOrders=allOrders.filter(o=>hf==='all'||o.status===hf);
  const verify=(id)=>{
    const clean=(id||input).trim().toUpperCase();if(!clean)return toast.error('Enter or scan an Order ID');
    let order=allOrders.find(o=>o.id===clean);
    if(!order){try{const p=JSON.parse(clean);order=allOrders.find(o=>o.id===p.orderId);}catch{}}
    if(!order)return setResult({type:'error',msg:`Order "${clean}" not found.`});
    setResult({type:order.status==='paid'?'paid':'pending',order});
  };
  const handleQRScan=(decoded)=>{setScanner(false);let orderId=decoded.trim().toUpperCase();try{const p=JSON.parse(decoded);orderId=p.orderId;}catch{}setInput(orderId);verify(orderId);toast.success(`QR scanned: ${orderId}`);};
  const doPaid=(id)=>{markPaid(id);toast.success(`Order ${id} marked PAID - Customer may exit`);if(result?.order?.id===id)setResult(p=>({...p,type:'paid'}));};
  const RC={paid:'#D1FAE5',pending:'#FEF3C7',error:'#FEE2E2'};const TC={paid:'#065F46',pending:'#92400E',error:'#991B1B'};const BC={paid:'#BBF7D0',pending:'#FDE68A',error:'#FECACA'};
  return(
    <div>
      {showScanner&&<BarcodeScanner label="Scan customer exit QR code" onScan={handleQRScan} onClose={()=>setScanner(false)}/>}
      <h1 className="page-title" style={{marginBottom:4}}>Staff Dashboard</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>Verify payments - Scan exit QR codes</p>
      <div className="g3" style={{marginBottom:'1.5rem'}}>
        <div className="metric"><div className="metric-lbl">Pending</div><div className="metric-val" style={{color:'var(--warn)'}}>{pending.length}</div></div>
        <div className="metric"><div className="metric-lbl">Verified Today</div><div className="metric-val" style={{color:'var(--ok)'}}>{paid.length}</div></div>
        <div className="metric"><div className="metric-lbl">Revenue Collected</div><div className="metric-val" style={{fontSize:18}}>{fmt(paid.reduce((s,o)=>s+o.total,0))}</div></div>
      </div>
      <div style={{display:'flex',gap:8,marginBottom:'1.5rem'}}>
        {[['verify','Verify Payments'],['history','Payment History']].map(([id,lbl])=><button key={id} className={`btn ${tab===id?'btn-ind':''}`} onClick={()=>setTab(id)}>{lbl}</button>)}
      </div>
      {tab==='verify'&&(
        <>
          <div className="card" style={{marginBottom:'1.5rem'}}>
            <h3 className="sect-title" style={{marginBottom:'1rem'}}>Verify Customer Exit</h3>
            <div style={{display:'flex',gap:10,marginBottom:'1rem',flexWrap:'wrap'}}>
              <input className="inp" placeholder="Enter Order ID (e.g. RS4X2B1A)" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&verify()} style={{flex:1,fontFamily:'monospace',fontSize:15}}/>
              <button className="btn btn-ind" onClick={()=>verify()}>Verify</button>
              <button className="btn" style={{background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff',border:'none',display:'flex',alignItems:'center',gap:6}} onClick={()=>setScanner(true)}>📷 Scan QR</button>
              <button className="btn" onClick={()=>{setInput('');setResult(null);}}>Clear</button>
            </div>
            {result&&(
              <div style={{borderRadius:10,padding:14,fontSize:14,lineHeight:1.8,background:RC[result.type],color:TC[result.type],border:`1px solid ${BC[result.type]}`}}>
                {result.type==='error'&&<div>❌ {result.msg}</div>}
                {result.type==='paid'&&<div><div style={{fontWeight:700,fontSize:16,marginBottom:4}}>✅ PAYMENT VERIFIED — Customer may exit</div><div>Order: <strong>{result.order.id}</strong> · {result.order.user} · {fmt(result.order.total)} · {result.order.method}</div></div>}
                {result.type==='pending'&&<div><div style={{fontWeight:700,fontSize:16,marginBottom:4}}>⚠️ PAYMENT PENDING</div><div style={{marginBottom:10}}>Order: <strong>{result.order.id}</strong> · {result.order.user} · {fmt(result.order.total)}</div><button className="btn btn-ok btn-sm" onClick={()=>doPaid(result.order.id)}>Mark as PAID & Allow Exit</button></div>}
              </div>
            )}
          </div>
          <div className="card">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}><h3 className="sect-title">Pending Cash Payments</h3><span className="badge badge-warn">{pending.length} pending</span></div>
            {pending.length===0?<div style={{padding:'1.5rem',textAlign:'center',color:'var(--muted)',fontSize:14}}>No pending payments — all clear!</div>:(
              <div className="tbl-wrap"><table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Time</th><th>Action</th></tr></thead>
                <tbody>{pending.map(o=><tr key={o.id}><td><strong style={{fontFamily:'monospace'}}>{o.id}</strong></td><td>{o.user}</td><td>{o.items.slice(0,3).map(i=>i.emoji).join(' ')} ({o.items.length})</td><td style={{fontWeight:600}}>{fmt(o.total)}</td><td style={{fontSize:12,color:'var(--muted)'}}>{o.date}</td><td><div style={{display:'flex',gap:5}}><button className="btn btn-ok btn-sm" onClick={()=>doPaid(o.id)}>Mark Paid</button><button className="btn btn-bad btn-sm" onClick={()=>toast.error(`Order ${o.id} denied`)}>Deny</button></div></td></tr>)}</tbody>
              </table></div>
            )}
          </div>
        </>
      )}
      {tab==='history'&&(
        <div className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem',flexWrap:'wrap',gap:10}}>
            <h3 className="sect-title">Payment History</h3>
            <div style={{display:'flex',gap:6}}>{['all','paid','pending'].map(f=><button key={f} className={`chip ${hf===f?'on':''}`} onClick={()=>setHf(f)}>{f==='all'?'All':f==='paid'?`Paid (${paid.length})`:`Pending (${pending.length})`}</button>)}</div>
          </div>
          {histOrders.length===0?<div style={{padding:'2rem',textAlign:'center',color:'var(--muted)'}}>No orders found</div>:(
            <div className="tbl-wrap"><table>
              <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>{histOrders.map(o=><tr key={o.id}><td><strong style={{fontFamily:'monospace'}}>{o.id}</strong></td><td>{o.user}</td><td style={{fontSize:13}}>{o.items.slice(0,3).map(i=>i.emoji).join(' ')} ({o.items.length})</td><td style={{fontWeight:600}}>{fmt(o.total)}</td><td style={{textTransform:'capitalize',fontSize:13}}>{o.method}</td><td><span className={`badge ${o.status==='paid'?'badge-ok':'badge-warn'}`}>{o.status.toUpperCase()}</span></td><td style={{fontSize:12,color:'var(--muted)'}}>{o.date}</td></tr>)}</tbody>
            </table></div>
          )}
        </div>
      )}
    </div>
  );
}
