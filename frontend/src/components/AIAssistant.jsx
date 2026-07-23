import React,{useState,useRef,useEffect} from 'react';
import {PRODUCTS,CATEGORIES} from '../data/products';
import {fmt} from '../utils/format';

const getOffers=()=>{try{const s=JSON.parse(localStorage.getItem('rs_admin_offers'));if(s?.length)return s.filter(o=>o.active);}catch{}return[{code:'TECH10',title:'10% off Electronics',type:'pct',value:10,cat:'Electronics'},{code:'UPI5',title:'5% UPI Cashback',type:'pct',value:5,cat:'All'},{code:'FIT20',title:'20% off Sports',type:'pct',value:20,cat:'Sports'},{code:'GROC100',title:'Rs.100 off Groceries',type:'flat',value:100,cat:'Groceries'}];};

const FESTIVALS=[
  {name:'Diwali',month:10,cats:['Groceries','Snacks','Clothing','Electronics']},
  {name:'Christmas',month:12,cats:['Snacks','Clothing','Electronics','Lifestyle']},
  {name:'New Year',month:1,cats:['Snacks','Electronics','Clothing','Lifestyle']},
  {name:'Holi',month:3,cats:['Snacks','Clothing','Personal Care']},
  {name:'Eid',month:3,cats:['Clothing','Groceries','Personal Care']},
  {name:'Navratri',month:10,cats:['Clothing','Groceries','Snacks']},
];
const CM=new Date().getMonth()+1;

function getResponse(msg){
  const m=msg.toLowerCase().trim();
  const offers=getOffers();
  if(/^(hi|hello|hey|namaste)/.test(m)){
    const up=FESTIVALS.filter(f=>f.month>=CM).slice(0,2);
    return{text:`Hi! I'm your AI Shopping Assistant.\n\nI can help with:\n- Festival product suggestions\n- Products in your budget\n- Current offers & coupons\n- Top rated products\n${up.length>0?`\nUpcoming: ${up.map(f=>f.name).join(', ')}`:``}`,products:[]};
  }
  if(/offer|coupon|discount|deal|code/.test(m)){
    const t=offers.map(o=>`- ${o.code}: ${o.title} on ${o.cat}`).join('\n');
    const p=PRODUCTS.filter(pr=>offers.find(o=>o.cat==='All'||o.cat===pr.category)).sort((a,b)=>b.rating-a.rating).slice(0,3);
    return{text:`Current Active Offers:\n\n${t}\n\nApply these codes at checkout!`,products:p};
  }
  const ff=FESTIVALS.find(f=>m.includes(f.name.toLowerCase()));
  if(ff||/festival|occasion/.test(m)){
    const fest=ff||FESTIVALS.filter(f=>f.month>=CM)[0]||FESTIVALS[0];
    const p=PRODUCTS.filter(pr=>fest.cats.includes(pr.category)).sort((a,b)=>b.rating-a.rating).slice(0,4);
    const ro=offers.find(o=>o.cat==='All'||fest.cats.includes(o.cat));
    return{text:`For ${fest.name} I recommend:\n\n${ro?`Tip: Use code ${ro.code} for ${ro.type==='pct'?ro.value+'% off':'Rs.'+ro.value+' off'}!`:''}`,products:p};
  }
  if(/upcoming|soon|next festival/.test(m)){
    const up=FESTIVALS.filter(f=>f.month>=CM).slice(0,3);
    if(!up.length)return{text:'No more festivals this year! Check back in January.',products:[]};
    const p=PRODUCTS.filter(pr=>up[0].cats.includes(pr.category)).sort((a,b)=>b.rating-a.rating).slice(0,3);
    return{text:`Upcoming festivals:\n\n${up.map(f=>`- ${f.name} (Month ${f.month}): ${f.cats.slice(0,3).join(', ')}`).join('\n')}\n\nPicks for ${up[0].name}:`,products:p};
  }
  const catM=CATEGORIES.filter(c=>c!=='All').find(c=>m.includes(c.toLowerCase()));
  if(catM){
    const p=PRODUCTS.filter(pr=>pr.category===catM).sort((a,b)=>b.rating-a.rating).slice(0,4);
    const co=offers.find(o=>o.cat===catM||o.cat==='All');
    return{text:`Top picks in ${catM}:${co?`\n\nTip: Use ${co.code} for ${co.type==='pct'?co.value+'% off':'Rs.'+co.value+' off'}!`:''}`,products:p};
  }
  const bm=m.match(/under\s*(?:rs\.?|[₹])?\s*(\d+)/i)||m.match(/(?:budget|below|within)\s*(?:rs\.?|[₹])?\s*(\d+)/i);
  if(bm){
    const budget=parseInt(bm[1]);
    const p=PRODUCTS.filter(pr=>pr.price<=budget).sort((a,b)=>b.rating-a.rating).slice(0,4);
    if(!p.length)return{text:`No products found under ${fmt(budget)}. Try a higher budget!`,products:[]};
    return{text:`Best products under ${fmt(budget)}:`,products:p};
  }
  const nm=PRODUCTS.filter(p=>p.name.toLowerCase().includes(m)||m.includes(p.name.split(' ')[0].toLowerCase())).slice(0,4);
  if(nm.length>0)return{text:`Found ${nm.length} product${nm.length>1?'s':''} matching "${msg}":`,products:nm};
  if(/best|popular|top|trending|recommend/.test(m))return{text:'Most popular products:',products:[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,4)};
  if(/cheap|affordable|low price/.test(m))return{text:'Most affordable:',products:[...PRODUCTS].sort((a,b)=>a.price-b.price).slice(0,4)};
  if(/what.*buy|suggest|should i/.test(m)){
    const up=FESTIVALS.filter(f=>f.month>=CM)[0];
    const p=up?PRODUCTS.filter(pr=>up.cats.includes(pr.category)).sort((a,b)=>b.rating-a.rating).slice(0,4):[...PRODUCTS].sort((a,b)=>b.rating-a.rating).slice(0,4);
    return{text:up?`${up.name} is coming! I suggest:`:'My top picks today:',products:p};
  }
  return{text:'Ask me:\n- Category name (Electronics, Groceries, Sports...)\n- "Under Rs.500"\n- "Diwali picks"\n- "Current offers"\n- "Top rated"\n- "What should I buy?"',products:[...PRODUCTS].sort((a,b)=>b.rating-a.rating).slice(0,3)};
}

export default function AIAssistant({onAddToCart}){
  const[open,setOpen]=useState(false);
  const[msgs,setMsgs]=useState([{role:'ai',text:"Hi! I'm your AI Shopping Assistant.\n\nAsk me about:\n- Festival picks\n- Products in your budget\n- Current offers & coupons\n- Top rated products",products:[]}]);
  const[input,setInput]=useState('');
  const[typing,setTyping]=useState(false);
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:'smooth'});},[msgs]);
  const send=async(text)=>{
    const q=(text||input).trim();if(!q)return;
    setMsgs(m=>[...m,{role:'user',text:q,products:[]}]);setInput('');setTyping(true);
    await new Promise(r=>setTimeout(r,600));
    setMsgs(m=>[...m,{role:'ai',...getResponse(q)}]);setTyping(false);
  };
  const QUICK=['Current offers','Diwali picks','Under Rs.500','Top rated','Upcoming festivals','What to buy?'];
  return(
    <>
      <button onClick={()=>setOpen(o=>!o)} style={{position:'fixed',bottom:24,right:24,width:56,height:56,borderRadius:'50%',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,boxShadow:'0 4px 20px rgba(99,102,241,0.5)',zIndex:900,transition:'transform .2s'}} onMouseEnter={e=>e.currentTarget.style.transform='scale(1.1)'} onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}>{open?'✕':'🤖'}</button>
      {open&&(
        <div style={{position:'fixed',bottom:92,right:24,width:360,height:540,background:'var(--surf)',border:'1px solid var(--border)',borderRadius:20,display:'flex',flexDirection:'column',zIndex:900,boxShadow:'0 20px 60px rgba(0,0,0,0.2)',overflow:'hidden'}}>
          <div style={{padding:'1rem',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',color:'#fff',flexShrink:0}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{fontSize:24}}>🤖</div>
              <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:15}}>AI Shopping Assistant</div><div style={{fontSize:11,opacity:.8}}>Festival picks · Offers · Budget finder</div></div>
              <div style={{marginLeft:'auto',width:8,height:8,borderRadius:'50%',background:'#10b981',boxShadow:'0 0 8px #10b981'}}/>
            </div>
          </div>
          <div style={{flex:1,overflowY:'auto',padding:'1rem',display:'flex',flexDirection:'column',gap:12}}>
            {msgs.map((msg,i)=>(
              <div key={i} style={{display:'flex',flexDirection:'column',alignItems:msg.role==='user'?'flex-end':'flex-start'}}>
                <div style={{maxWidth:'88%',padding:'10px 14px',borderRadius:msg.role==='user'?'16px 16px 4px 16px':'16px 16px 16px 4px',background:msg.role==='user'?'linear-gradient(135deg,#6366f1,#8b5cf6)':'var(--surf2)',color:msg.role==='user'?'#fff':'var(--text)',fontSize:13,lineHeight:1.6,whiteSpace:'pre-wrap'}}>{msg.text}</div>
                {msg.products?.length>0&&(
                  <div style={{marginTop:8,display:'flex',flexDirection:'column',gap:6,width:'100%'}}>
                    {msg.products.map(p=>(
                      <div key={p.id} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 10px',background:'var(--surf2)',borderRadius:10,border:'1px solid var(--border)'}}>
                        <span style={{fontSize:22,flexShrink:0}}>{p.emoji}</span>
                        <div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.name}</div><div style={{fontSize:11,color:'var(--ind)',fontWeight:700}}>{fmt(p.price)} · {p.rating}★</div></div>
                        <button className="btn btn-ind btn-sm" style={{flexShrink:0,fontSize:11,padding:'4px 8px'}} onClick={()=>onAddToCart&&onAddToCart(p)}>+ Cart</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing&&<div style={{display:'flex',gap:4,padding:'10px 14px',background:'var(--surf2)',borderRadius:'16px 16px 16px 4px',width:'fit-content'}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:'50%',background:'var(--muted)',animation:`bounce 1.2s ${i*0.2}s infinite`}}/>)}</div>}
            <div ref={bottomRef}/>
          </div>
          <div style={{padding:'0.5rem 1rem',borderTop:'1px solid var(--border)',display:'flex',gap:5,flexWrap:'wrap',flexShrink:0}}>
            {QUICK.map(s=><button key={s} onClick={()=>send(s)} style={{fontSize:11,padding:'3px 10px',background:'var(--surf2)',border:'1px solid var(--border)',borderRadius:20,cursor:'pointer',color:'var(--muted)',fontFamily:'inherit'}}>{s}</button>)}
          </div>
          <div style={{padding:'0.75rem',borderTop:'1px solid var(--border)',display:'flex',gap:8,flexShrink:0}}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask about products, offers, festivals..." className="inp" style={{flex:1,fontSize:13}}/>
            <button onClick={()=>send()} disabled={!input.trim()} className="btn btn-ind btn-sm">Send</button>
          </div>
        </div>
      )}
      <style>{'@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}'}</style>
    </>
  );
}
