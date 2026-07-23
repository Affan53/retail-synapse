import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {PRODUCTS,CATEGORIES} from '../data/products';
import {useCart} from '../context/CartContext';
import {fmt} from '../utils/format';
import BarcodeScanner from '../components/BarcodeScanner';
import toast from 'react-hot-toast';
export default function ShopPage(){
  const{addItem,count}=useCart();const navigate=useNavigate();
  const[search,setSearch]=useState('');const[cat,setCat]=useState('All');const[sort,setSort]=useState('default');
  const[showScanner,setScanner]=useState(false);const[page,setPage]=useState(1);const PER=24;
  const list=PRODUCTS.filter(p=>cat==='All'||p.category===cat).filter(p=>!search||p.name.toLowerCase().includes(search.toLowerCase())||p.sku.toLowerCase().includes(search.toLowerCase())).sort((a,b)=>sort==='price-asc'?a.price-b.price:sort==='price-desc'?b.price-a.price:sort==='rating'?b.rating-a.rating:0);
  const totalPages=Math.ceil(list.length/PER);const paginated=list.slice((page-1)*PER,page*PER);
  const stars=r=>'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r));
  const addProduct=p=>{addItem(p);toast.success(`${p.name} added ✓`);};
  const handleScan=decoded=>{const found=PRODUCTS.find(p=>p.sku.toLowerCase()===decoded.toLowerCase()||p.id===decoded||p.name.toLowerCase().includes(decoded.toLowerCase()));if(found){addProduct(found);setTimeout(()=>setScanner(false),1200);}else toast.error(`No product found for: ${decoded}`);};
  return(
    <div>
      {showScanner&&<BarcodeScanner label="Scan product barcode" onScan={handleScan} onClose={()=>setScanner(false)}/>}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem',flexWrap:'wrap',gap:10}}>
        <div><h1 className="page-title" style={{marginBottom:4}}>Shop</h1><p className="page-sub">{PRODUCTS.length}+ products</p></div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          <button className="btn" style={{background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff',border:'none',display:'flex',alignItems:'center',gap:6}} onClick={()=>setScanner(true)}>📷 Scan Barcode</button>
          <button className="btn btn-ind" onClick={()=>navigate('/cart')} style={{position:'relative'}}>🛒 Cart{count>0&&<span style={{position:'absolute',top:-8,right:-8,background:'#ef4444',color:'#fff',borderRadius:'50%',width:18,height:18,fontSize:10,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>{count>9?'9+':count}</span>}</button>
        </div>
      </div>
      <div style={{display:'flex',gap:10,marginBottom:'1rem',flexWrap:'wrap',alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--surf)',border:'1px solid var(--border)',borderRadius:9,padding:'6px 12px',flex:1,minWidth:180}}>
          <span style={{color:'var(--muted)'}}>🔍</span>
          <input placeholder="Search products or SKU..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} style={{border:'none',outline:'none',background:'transparent',fontSize:14,color:'var(--text)',width:'100%',fontFamily:'inherit'}}/>
          {search&&<button onClick={()=>setSearch('')} style={{background:'none',border:'none',cursor:'pointer',color:'var(--muted)',fontSize:18}}>×</button>}
        </div>
        <select className="inp" value={sort} onChange={e=>setSort(e.target.value)} style={{width:'auto',minWidth:160}}>
          <option value="default">Default</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Top Rated</option>
        </select>
      </div>
      <div style={{display:'flex',gap:7,flexWrap:'wrap',marginBottom:'1.25rem'}}>
        {CATEGORIES.map(c=><button key={c} className={`chip ${cat===c?'on':''}`} onClick={()=>{setCat(c);setPage(1);}}>{c==='All'?'🏪 All':c}</button>)}
      </div>
      <p style={{fontSize:13,color:'var(--muted)',marginBottom:'1rem'}}>Showing {list.length} product{list.length!==1?'s':''}{cat!=='All'?` in ${cat}`:''}{search?` matching "${search}"`:''}</p>
      {paginated.length===0?(
        <div style={{padding:'3rem',textAlign:'center',color:'var(--muted)'}}><div style={{fontSize:48,marginBottom:'1rem'}}>🔍</div><div style={{fontWeight:600}}>No products found</div><button className="btn" style={{marginTop:'1rem'}} onClick={()=>{setSearch('');setCat('All');}}>Clear filters</button></div>
      ):(
        <>
          <div className="prod-grid">
            {paginated.map(p=>(
              <div key={p.id} className="prod-card">
                <div className="prod-img">{p.emoji}</div>
                <div className="prod-info">
                  <div style={{fontSize:10,color:'var(--muted)'}}>{p.category}</div>
                  <div style={{fontWeight:500,fontSize:13,margin:'3px 0',lineHeight:1.3}}>{p.name}</div>
                  <div style={{fontSize:11,color:'#F59E0B'}}>{stars(p.rating)} <span style={{color:'var(--muted)'}}>({p.reviews})</span></div>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:6}}>
                    <div style={{fontWeight:700,fontSize:14,color:'var(--ind)'}}>{fmt(p.price)}</div>
                    <span className={`badge ${p.stock>50?'badge-ok':p.stock>15?'badge-warn':'badge-bad'}`} style={{fontSize:9}}>{p.stock>50?'In Stock':p.stock>0?`${p.stock} left`:'Out'}</span>
                  </div>
                  <button className="btn btn-ind btn-sm" style={{width:'100%',marginTop:8}} onClick={()=>addProduct(p)} disabled={p.stock===0}>{p.stock===0?'Out of Stock':'+ Add to Cart'}</button>
                </div>
              </div>
            ))}
          </div>
          {totalPages>1&&(
            <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:8,marginTop:'2rem',flexWrap:'wrap'}}>
              <button className="btn btn-sm" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>← Prev</button>
              {Array.from({length:totalPages},(_,i)=>i+1).slice(Math.max(0,page-3),page+2).map(n=><button key={n} className={`btn btn-sm ${page===n?'btn-ind':''}`} onClick={()=>setPage(n)}>{n}</button>)}
              <button className="btn btn-sm" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next →</button>
              <span style={{fontSize:13,color:'var(--muted)'}}>{page}/{totalPages}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
