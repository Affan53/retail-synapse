import React,{useState,useEffect} from 'react';
import {CATEGORIES} from '../data/products';
import toast from 'react-hot-toast';
const STORAGE_KEY='rs_admin_offers';
const DEFAULT_OFFERS=[
  {id:'o1',title:'10% off Electronics',desc:'Valid today on all electronics',code:'TECH10',type:'pct',value:10,cat:'Electronics',active:true,gradient:'linear-gradient(135deg,#6366f1,#8b5cf6)',createdAt:'2026-01-01'},
  {id:'o2',title:'5% UPI Cashback',desc:'On UPI payments above Rs.500',code:'UPI5',type:'pct',value:5,cat:'All',active:true,gradient:'linear-gradient(135deg,#4facfe,#00f2fe)',createdAt:'2026-01-01'},
  {id:'o3',title:'20% off Sports',desc:'Weekend special offer',code:'FIT20',type:'pct',value:20,cat:'Sports',active:true,gradient:'linear-gradient(135deg,#fa709a,#fee140)',createdAt:'2026-01-01'},
  {id:'o4',title:'Rs.100 off Groceries',desc:'On orders above Rs.400',code:'GROC100',type:'flat',value:100,cat:'Groceries',active:true,gradient:'linear-gradient(135deg,#43e97b,#38f9d7)',createdAt:'2026-01-01'},
];
const GRADIENTS=['linear-gradient(135deg,#6366f1,#8b5cf6)','linear-gradient(135deg,#f093fb,#f5576c)','linear-gradient(135deg,#4facfe,#00f2fe)','linear-gradient(135deg,#43e97b,#38f9d7)','linear-gradient(135deg,#fa709a,#fee140)','linear-gradient(135deg,#a18cd1,#fbc2eb)','linear-gradient(135deg,#d4fc79,#96e6a1)','linear-gradient(135deg,#ffecd2,#fcb69f)'];
export default function AdminOffersPage(){
  const[offers,setOffers]=useState(()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||DEFAULT_OFFERS;}catch{return DEFAULT_OFFERS;}});
  const[showForm,setForm]=useState(false);const[editId,setEditId]=useState(null);
  const[fd,setFd]=useState({title:'',desc:'',code:'',type:'pct',value:'',cat:'All',gradient:GRADIENTS[0]});
  useEffect(()=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(offers));},[offers]);
  const setF=k=>e=>setFd(f=>({...f,[k]:e.target.value}));
  const openCreate=()=>{setEditId(null);setFd({title:'',desc:'',code:'',type:'pct',value:'',cat:'All',gradient:GRADIENTS[0]});setForm(true);};
  const openEdit=o=>{setEditId(o.id);setFd({title:o.title,desc:o.desc,code:o.code,type:o.type,value:o.value,cat:o.cat,gradient:o.gradient});setForm(true);};
  const handleSave=()=>{
    if(!fd.title.trim())return toast.error('Title required');if(!fd.code.trim())return toast.error('Code required');if(!fd.value)return toast.error('Value required');
    if(editId){setOffers(os=>os.map(o=>o.id===editId?{...o,...fd,value:Number(fd.value)}:o));toast.success('Offer updated!');}
    else{setOffers(os=>[{id:'offer_'+Date.now(),...fd,value:Number(fd.value),active:true,createdAt:new Date().toLocaleDateString('en-IN')},...os]);toast.success('Offer created!');}
    setForm(false);
  };
  const toggle=id=>{setOffers(os=>os.map(o=>o.id===id?{...o,active:!o.active}:o));toast.success('Status updated');};
  const del=id=>{if(!window.confirm('Delete this offer?'))return;setOffers(os=>os.filter(o=>o.id!==id));toast.success('Deleted');};
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem',flexWrap:'wrap',gap:10}}>
        <div><h1 className="page-title" style={{marginBottom:4}}>Offers & Promotions</h1><p className="page-sub">{offers.length} offers - {offers.filter(o=>o.active).length} active</p></div>
        <button className="btn btn-ind" onClick={openCreate}>+ Create Offer</button>
      </div>
      {showForm&&(
        <div style={{position:'fixed',inset:0,zIndex:500,background:'rgba(0,0,0,0.6)',display:'flex',alignItems:'center',justifyContent:'center',padding:'1rem'}}>
          <div style={{background:'var(--surf)',borderRadius:20,padding:'2rem',width:'100%',maxWidth:520,boxShadow:'0 20px 60px rgba(0,0,0,0.3)',maxHeight:'90vh',overflowY:'auto'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
              <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700}}>{editId?'Edit Offer':'Create New Offer'}</h2>
              <button onClick={()=>setForm(false)} style={{background:'none',border:'none',cursor:'pointer',fontSize:22,color:'var(--muted)'}}>x</button>
            </div>
            <div style={{background:fd.gradient||GRADIENTS[0],borderRadius:14,padding:'1rem',color:'#fff',marginBottom:'1.5rem',position:'relative'}}>
              <div style={{position:'absolute',top:12,right:12,background:'rgba(255,255,255,0.2)',borderRadius:20,padding:'3px 10px',fontSize:11,fontWeight:700}}>{fd.type==='pct'?`${fd.value||0}% OFF`:`Rs.${fd.value||0} OFF`}</div>
              <div style={{fontSize:16,fontWeight:700,marginBottom:4,paddingRight:60}}>{fd.title||'Offer Title'}</div>
              <div style={{fontSize:13,opacity:.85,marginBottom:10}}>{fd.desc||'Description'}</div>
              <div style={{background:'rgba(255,255,255,0.2)',borderRadius:8,padding:'4px 12px',display:'inline-block',fontFamily:'monospace',fontWeight:700,letterSpacing:2}}>{fd.code||'CODE'}</div>
            </div>
            <div className="g2" style={{gap:'0.75rem'}}>
              <div className="field" style={{marginBottom:0}}><label className="lbl">Title *</label><input className="inp" placeholder="e.g. Summer Sale" value={fd.title} onChange={setF('title')}/></div>
              <div className="field" style={{marginBottom:0}}><label className="lbl">Code *</label><input className="inp" placeholder="SUMMER20" value={fd.code} onChange={e=>setFd(f=>({...f,code:e.target.value.toUpperCase()}))}/></div>
              <div className="field" style={{marginBottom:0}}><label className="lbl">Type</label><select className="inp" value={fd.type} onChange={setF('type')}><option value="pct">Percentage (%)</option><option value="flat">Flat (Rs.)</option></select></div>
              <div className="field" style={{marginBottom:0}}><label className="lbl">Value *</label><input className="inp" type="number" placeholder={fd.type==='pct'?'10':'100'} value={fd.value} onChange={setF('value')}/></div>
              <div className="field" style={{marginBottom:0,gridColumn:'1/-1'}}><label className="lbl">Description</label><input className="inp" placeholder="Short description" value={fd.desc} onChange={setF('desc')}/></div>
              <div className="field" style={{marginBottom:0}}><label className="lbl">Category</label><select className="inp" value={fd.cat} onChange={setF('cat')}>{CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}</select></div>
            </div>
            <div style={{marginTop:'1rem'}}><label className="lbl" style={{display:'block',marginBottom:8}}>Card Color</label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{GRADIENTS.map((g,i)=><div key={i} onClick={()=>setFd(f=>({...f,gradient:g}))} style={{width:36,height:36,borderRadius:10,background:g,cursor:'pointer',border:`3px solid ${fd.gradient===g?'var(--ind)':'transparent'}`,transition:'border .2s'}}/> )}</div></div>
            <div style={{display:'flex',gap:10,marginTop:'1.5rem'}}><button className="btn btn-ind" style={{flex:1}} onClick={handleSave}>{editId?'Update':'Create Offer'}</button><button className="btn" onClick={()=>setForm(false)}>Cancel</button></div>
          </div>
        </div>
      )}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:'1rem'}}>
        {offers.map(o=>(
          <div key={o.id} style={{borderRadius:16,overflow:'hidden',border:'1px solid var(--border)',opacity:o.active?1:0.6}}>
            <div style={{background:o.gradient,padding:'1.25rem',color:'#fff',position:'relative'}}>
              <div style={{position:'absolute',top:10,right:10,background:'rgba(255,255,255,0.2)',borderRadius:20,padding:'2px 10px',fontSize:11,fontWeight:700}}>{o.type==='pct'?`${o.value}% OFF`:`Rs.${o.value} OFF`}</div>
              <div style={{fontWeight:700,fontSize:16,marginBottom:4,paddingRight:60}}>{o.title}</div>
              <div style={{fontSize:12,opacity:.8}}>{o.desc}</div>
              <div style={{marginTop:10,background:'rgba(255,255,255,0.2)',borderRadius:8,padding:'4px 12px',display:'inline-block',fontFamily:'monospace',fontWeight:700,letterSpacing:2,fontSize:14}}>{o.code}</div>
            </div>
            <div style={{padding:'0.75rem',background:'var(--surf)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <div style={{fontSize:12,color:'var(--muted)'}}><span className={`badge ${o.active?'badge-ok':'badge-gray'}`}>{o.active?'Active':'Inactive'}</span><span style={{marginLeft:8}}>{o.cat}</span></div>
              <div style={{display:'flex',gap:6}}>
                <button className="btn btn-sm" onClick={()=>toggle(o.id)}>{o.active?'Deactivate':'Activate'}</button>
                <button className="btn btn-sm" onClick={()=>openEdit(o)}>Edit</button>
                <button className="btn btn-bad btn-sm" onClick={()=>del(o.id)}>x</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
