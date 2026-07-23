import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useOrders} from '../context/OrdersContext';
import {useAuth} from '../context/AuthContext';
import {fmt} from '../utils/format';
export default function OrdersPage(){
  const{orders,getAllOrders}=useOrders();const{user}=useAuth();const navigate=useNavigate();
  const[filter,setFilter]=useState('all');const[search,setSearch]=useState('');
  const isAdmin=user?.role==='admin'||user?.role==='staff';
  const allOrders=isAdmin?getAllOrders():orders;
  const list=allOrders.filter(o=>filter==='all'||o.status===filter).filter(o=>!search||o.id.includes(search.toUpperCase())||o.user?.toLowerCase().includes(search.toLowerCase()));
  const rev=allOrders.filter(o=>o.status==='paid').reduce((s,o)=>s+o.total,0);
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:4}}>{isAdmin?'All Orders':'My Orders'}</h1>
      <p className="page-sub" style={{marginBottom:'1.5rem'}}>{allOrders.length} total orders</p>
      {isAdmin&&<div className="g4" style={{marginBottom:'1.5rem'}}>{[['Revenue',fmt(rev),'var(--ind)'],['Total',allOrders.length,'var(--text)'],['Paid',allOrders.filter(o=>o.status==='paid').length,'var(--ok)'],['Pending',allOrders.filter(o=>o.status==='pending').length,'var(--warn)']].map(([l,v,c])=><div key={l} className="metric"><div className="metric-lbl">{l}</div><div className="metric-val" style={{color:c,fontSize:22}}>{v}</div></div>)}</div>}
      <div style={{display:'flex',gap:10,marginBottom:'1rem',flexWrap:'wrap',alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--surf)',border:'1px solid var(--border)',borderRadius:9,padding:'6px 12px',flex:1,minWidth:180}}>
          <span style={{color:'var(--muted)'}}>🔍</span>
          <input placeholder="Search by Order ID..." value={search} onChange={e=>setSearch(e.target.value)} style={{border:'none',outline:'none',background:'transparent',fontSize:14,color:'var(--text)',width:'100%',fontFamily:'inherit'}}/>
        </div>
        <div style={{display:'flex',gap:6}}>{['all','paid','pending'].map(f=><button key={f} className={`chip ${filter===f?'on':''}`} onClick={()=>setFilter(f)}>{f.charAt(0).toUpperCase()+f.slice(1)}</button>)}</div>
      </div>
      {list.length===0?(
        <div style={{padding:'3rem',textAlign:'center',color:'var(--muted)'}}><div style={{fontSize:48,marginBottom:'1rem'}}>📦</div><div style={{fontWeight:600}}>{allOrders.length===0?'No orders yet':'No orders match filter'}</div>{!isAdmin&&allOrders.length===0&&<button className="btn btn-ind" style={{marginTop:'1rem'}} onClick={()=>navigate('/shop')}>Start Shopping</button>}</div>
      ):(
        <div className="tbl-wrap"><table>
          <thead><tr><th>Order ID</th>{isAdmin&&<th>Customer</th>}<th>Items</th><th>Method</th><th>Amount</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {list.map(o=>(
              <tr key={o.id}>
                <td><strong style={{fontFamily:'monospace'}}>{o.id}</strong></td>
                {isAdmin&&<td style={{fontSize:13}}>{o.user}</td>}
                <td style={{fontSize:13}}>{o.items.slice(0,3).map(i=>i.emoji).join(' ')} ({o.items.length})</td>
                <td style={{textTransform:'capitalize',fontSize:13}}>{o.method}</td>
                <td style={{fontWeight:600}}>{fmt(o.total)}</td>
                <td><span className={`badge ${o.status==='paid'?'badge-ok':'badge-warn'}`}>{o.status.toUpperCase()}</span></td>
                <td style={{fontSize:12,color:'var(--muted)'}}>{o.date}</td>
                <td><div style={{display:'flex',gap:5}}><button className="btn btn-sm" onClick={()=>navigate(`/invoice/${o.id}`,{state:{order:o}})}>Invoice</button><button className="btn btn-sm" onClick={()=>navigate('/order-success',{state:{order:o}})}>View</button></div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </div>
  );
}
