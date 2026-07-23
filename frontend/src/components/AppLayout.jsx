import React,{useState} from 'react';
import {Outlet,NavLink,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {useCart} from '../context/CartContext';
import AIAssistant from './AIAssistant';
import toast from 'react-hot-toast';

const LINKS={
  user:[{to:'/shop',icon:'🛍️',label:'Shop'},{to:'/cart',icon:'🛒',label:'Cart',badge:true},{to:'/orders',icon:'📦',label:'My Orders'},{to:'/offers',icon:'🎁',label:'Offers'},{to:'/profile',icon:'👤',label:'Profile'}],
  staff:[{to:'/staff',icon:'✅',label:'Verify Orders'},{to:'/staff/history',icon:'📋',label:'Payment History'},{to:'/profile',icon:'👤',label:'Profile'}],
  admin:[{to:'/admin',icon:'📊',label:'Dashboard'},{to:'/admin/analytics',icon:'📈',label:'Analytics'},{to:'/admin/supply-chain',icon:'🧠',label:'Supply Chain AI'},{to:'/admin/inventory',icon:'📦',label:'Inventory'},{to:'/admin/orders',icon:'📋',label:'All Orders'},{to:'/admin/offers',icon:'🎁',label:'Manage Offers'},{to:'/admin/alerts',icon:'🚨',label:'Alerts'},{to:'/admin/users',icon:'👥',label:'Users'},{to:'/profile',icon:'👤',label:'Profile'}],
};

export default function AppLayout(){
  const{user,logout}=useAuth();
  const{count,addItem}=useCart();
  const navigate=useNavigate();
  const[open,setOpen]=useState(false);
  const links=LINKS[user?.role]||LINKS.user;
  const rbCls={user:'rb-user',admin:'rb-admin',staff:'rb-staff'}[user?.role]||'rb-user';
  const doLogout=()=>{logout();toast.success('Logged out');navigate('/');};
  return(
    <div className="app">
      <nav className="nav">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <button onClick={()=>setOpen(o=>!o)} style={{background:'none',border:'none',cursor:'pointer',fontSize:22,display:'none'}} className="mob-menu">☰</button>
          <span className="brand" onClick={()=>navigate('/')} style={{cursor:'pointer'}}>Retail<span>Synapse</span> AI</span>
        </div>
        <div className="nav-right">
          <span className={`rb ${rbCls}`}>{user?.role}</span>
          <span style={{fontSize:14,fontWeight:500}}>{user?.name}</span>
          {user?.role==='user'&&<button className="btn" onClick={()=>navigate('/cart')} style={{position:'relative'}}>🛒 Cart{count>0&&<span style={{position:'absolute',top:-7,right:-7,background:'#EF4444',color:'#fff',borderRadius:'50%',width:18,height:18,fontSize:10,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>{count>9?'9+':count}</span>}</button>}
          <button className="btn" onClick={doLogout}>Logout</button>
        </div>
      </nav>
      <div className="layout">
        <aside className={`sidebar ${open?'open':''}`} onClick={()=>setOpen(false)}>
          <div className="sidebar-sect">{(user?.role||'user').toUpperCase()} PANEL</div>
          {links.map(lk=>(
            <NavLink key={lk.to} to={lk.to} style={{textDecoration:'none'}}>
              {({isActive})=>(
                <button className={`slink ${isActive?'active':''}`}>
                  <span className="slink-icon">{lk.icon}</span>{lk.label}
                  {lk.badge&&count>0&&<span style={{marginLeft:'auto',background:'var(--ind)',color:'#fff',borderRadius:10,padding:'1px 7px',fontSize:10,fontWeight:700}}>{count}</span>}
                </button>
              )}
            </NavLink>
          ))}
          <div style={{marginTop:'auto',paddingTop:'1rem',borderTop:'1px solid var(--border)'}}>
            <div style={{padding:'8px 10px'}}><div style={{fontSize:12,fontWeight:600}}>{user?.name}</div><div style={{fontSize:11,color:'var(--muted)'}}>{user?.email}</div></div>
          </div>
        </aside>
        <main className="content"><Outlet/></main>
      </div>
      {user?.role==='user'&&<AIAssistant onAddToCart={(p)=>{addItem(p);toast.success(`${p.name} added!`);}}/>}
      <style>{'@media(max-width:768px){.mob-menu{display:block!important}}'}</style>
    </div>
  );
}
