import React,{useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

const STEPS=[
  {icon:'📱',label:'Open App',color:'#6366f1'},
  {icon:'🛍️',label:'Pick Items',color:'#8b5cf6'},
  {icon:'📷',label:'Scan Barcode',color:'#a855f7'},
  {icon:'🛒',label:'Cart Updates',color:'#ec4899'},
  {icon:'💳',label:'Pay via UPI',color:'#f59e0b'},
  {icon:'✅',label:'Confirmed',color:'#10b981'},
  {icon:'🚪',label:'Exit Free!',color:'#06b6d4'},
];

const FEATURES=[
  {icon:'⚡',title:'Instant Checkout',desc:'Scan products with your phone. Pay in 30 seconds. No queues ever.'},
  {icon:'🧠',title:'AI Supply Chain',desc:'Predict demand, simulate scenarios, make smart restocking decisions.'},
  {icon:'🔒',title:'Secure Payments',desc:'UPI, cards, cash — all verified with real payment gateway.'},
  {icon:'📊',title:'Live Analytics',desc:'Revenue, profit, sales trends and inventory alerts in real time.'},
  {icon:'🤖',title:'AI Shopping Assistant',desc:'Ask the AI for festival picks, deals, and personalised suggestions.'},
  {icon:'👥',title:'3 User Roles',desc:'Customers shop, staff verify exits, admins manage everything.'},
];

export default function LandingPage(){
  const{user}=useAuth();const navigate=useNavigate();
  const[mx,setMx]=useState(0);const[my,setMy]=useState(0);
  const[sy,setSy]=useState(0);const[step,setStep]=useState(0);

  useEffect(()=>{if(user){if(user.role==='admin')navigate('/admin');else if(user.role==='staff')navigate('/staff');else navigate('/shop');}},[user,navigate]);
  useEffect(()=>{
    const onMove=e=>{setMx((e.clientX/window.innerWidth-0.5)*20);setMy((e.clientY/window.innerHeight-0.5)*20);};
    const onScroll=()=>setSy(window.scrollY);
    window.addEventListener('mousemove',onMove);window.addEventListener('scroll',onScroll);
    return()=>{window.removeEventListener('mousemove',onMove);window.removeEventListener('scroll',onScroll);};
  },[]);
  useEffect(()=>{const t=setInterval(()=>setStep(s=>(s+1)%STEPS.length),2000);return()=>clearInterval(t);},[]);

  return(
    <div style={{background:'#060612',color:'#fff',minHeight:'100vh',fontFamily:"'DM Sans',sans-serif",overflowX:'hidden'}}>
      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:100,padding:'1rem 2rem',display:'flex',justifyContent:'space-between',alignItems:'center',background:sy>50?'rgba(6,6,18,0.95)':'transparent',backdropFilter:sy>50?'blur(20px)':'none',borderBottom:sy>50?'1px solid rgba(99,102,241,0.2)':'none',transition:'all .3s'}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700}}>Retail<span style={{color:'#6366f1'}}>Synapse</span> AI</div>
        <div style={{display:'flex',gap:12}}>
          <button onClick={()=>navigate('/login')} style={{padding:'8px 20px',background:'transparent',border:'1px solid rgba(255,255,255,0.2)',borderRadius:10,color:'#fff',cursor:'pointer',fontSize:14,fontFamily:'inherit'}}>Sign In</button>
          <button onClick={()=>navigate('/signup')} style={{padding:'8px 20px',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',borderRadius:10,color:'#fff',cursor:'pointer',fontSize:14,fontFamily:'inherit',fontWeight:600}}>Get Started</button>
        </div>
      </nav>

      <section style={{minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'6rem 2rem 4rem',textAlign:'center',position:'relative',overflow:'hidden'}}>
        {[{w:400,h:400,x:'10%',y:'15%',c:'#6366f1',op:0.15,d:8},{w:300,h:300,x:'70%',y:'10%',c:'#8b5cf6',op:0.12,d:10},{w:500,h:500,x:'50%',y:'60%',c:'#6366f1',op:0.08,d:12},{w:200,h:200,x:'85%',y:'70%',c:'#ec4899',op:0.12,d:7},{w:250,h:250,x:'5%',y:'65%',c:'#06b6d4',op:0.1,d:9}].map((o,i)=>(
          <div key={i} style={{position:'absolute',borderRadius:'50%',width:o.w,height:o.h,left:o.x,top:o.y,background:`radial-gradient(circle,${o.c},transparent 70%)`,opacity:o.op,transform:`translate(${mx*(i%2===0?1:-1)*0.5}px,${my*(i%2===0?1:-1)*0.5}px)`,transition:'transform 0.1s ease-out',animation:`float${i} ${o.d}s ease-in-out infinite`,pointerEvents:'none'}}/>
        ))}
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(99,102,241,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.05) 1px,transparent 1px)',backgroundSize:'60px 60px',pointerEvents:'none'}}/>

        <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'6px 16px',background:'rgba(99,102,241,0.15)',border:'1px solid rgba(99,102,241,0.4)',borderRadius:40,fontSize:12,color:'#a5b4fc',marginBottom:'1.5rem'}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'#6366f1',display:'inline-block',animation:'pulse 2s infinite'}}/>
          Next-Gen Retail Intelligence Platform
        </div>

        <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:'clamp(40px,7vw,88px)',fontWeight:700,lineHeight:1.05,maxWidth:900,margin:'0 auto 1.5rem'}}>
          Shop Without<br/>
          <span style={{background:'linear-gradient(135deg,#6366f1,#a855f7,#ec4899)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Queues.</span>{' '}Exit<br/>Without Waiting.
        </h1>

        <p style={{fontSize:'clamp(16px,2vw,20px)',color:'rgba(255,255,255,0.55)',maxWidth:560,margin:'0 auto 2.5rem',lineHeight:1.7}}>
          Scan products with your phone, pay digitally, and walk out — no billing counters, no waiting.
        </p>

        <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',marginBottom:'4rem'}}>
          <button onClick={()=>navigate('/signup')} style={{padding:'14px 32px',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',borderRadius:12,color:'#fff',fontSize:16,fontWeight:600,cursor:'pointer',fontFamily:'inherit',boxShadow:'0 0 40px rgba(99,102,241,0.4)'}}>Start Shopping Free</button>
          <button onClick={()=>navigate('/login')} style={{padding:'14px 32px',background:'transparent',border:'1px solid rgba(255,255,255,0.15)',borderRadius:12,color:'#fff',fontSize:16,cursor:'pointer',fontFamily:'inherit'}}>Sign In</button>
        </div>

        <div style={{width:'100%',maxWidth:780,perspective:1000}}>
          <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'2rem',backdropFilter:'blur(20px)',transform:`rotateX(${my*0.05}deg) rotateY(${mx*0.05}deg)`,transition:'transform 0.15s ease-out',boxShadow:'0 40px 80px rgba(0,0,0,0.5)'}}>
            <div style={{fontSize:12,color:'rgba(255,255,255,0.4)',marginBottom:'1.5rem',letterSpacing:'0.1em',textTransform:'uppercase'}}>Live Shopping Flow</div>
            <div style={{display:'flex',overflowX:'auto',paddingBottom:8}}>
              {STEPS.map((s,i)=>(
                <div key={i} style={{flex:1,minWidth:90,textAlign:'center',padding:'0.5rem',position:'relative'}}>
                  <div style={{width:52,height:52,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,margin:'0 auto 10px',border:`2px solid ${i===step?s.color:'rgba(255,255,255,0.08)'}`,background:i===step?`${s.color}22`:'transparent',boxShadow:i===step?`0 0 20px ${s.color}44`:'none',transition:'all 0.4s ease',transform:i===step?'scale(1.15)':'scale(1)'}}>{s.icon}</div>
                  <div style={{fontSize:11,fontWeight:i===step?600:400,color:i===step?s.color:'rgba(255,255,255,0.35)',transition:'all .3s'}}>{s.label}</div>
                  {i<STEPS.length-1&&<div style={{position:'absolute',right:-4,top:24,color:'rgba(255,255,255,0.1)',fontSize:18}}>›</div>}
                </div>
              ))}
            </div>
            <div style={{marginTop:'1.25rem',padding:'1rem',background:`${STEPS[step].color}11`,border:`1px solid ${STEPS[step].color}33`,borderRadius:12,display:'flex',alignItems:'center',gap:12,transition:'all .3s'}}>
              <div style={{fontSize:28}}>{STEPS[step].icon}</div>
              <div>
                <div style={{fontWeight:600,fontSize:15,color:STEPS[step].color}}>{STEPS[step].label}</div>
                <div style={{fontSize:12,color:'rgba(255,255,255,0.45)',marginTop:2}}>{['Open RetailSynapse on your phone','Browse store shelves freely','Point camera at product barcode','Item added to cart instantly','Complete UPI payment in seconds','Order verified by system','Walk out — no queues, no waiting!'][step]}</div>
              </div>
              <div style={{marginLeft:'auto',width:8,height:8,borderRadius:'50%',background:STEPS[step].color,animation:'pulse 1.5s infinite',flexShrink:0}}/>
            </div>
          </div>
        </div>
      </section>

      <section style={{padding:'6rem 2rem',maxWidth:1100,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:'4rem'}}>
          <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:'clamp(28px,4vw,48px)',fontWeight:700,marginBottom:'1rem'}}>Everything you need for<br/><span style={{color:'#6366f1'}}>modern retail</span></h2>
          <p style={{color:'rgba(255,255,255,0.45)',fontSize:16,maxWidth:480,margin:'0 auto'}}>One platform for customers, staff, and administrators.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'1.5rem'}}>
          {FEATURES.map((f,i)=>(
            <div key={i} style={{padding:'2rem',background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:20,transition:'all .3s'}} onMouseEnter={e=>{e.currentTarget.style.background='rgba(99,102,241,0.08)';e.currentTarget.style.borderColor='rgba(99,102,241,0.3)';e.currentTarget.style.transform='translateY(-4px)';}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.03)';e.currentTarget.style.borderColor='rgba(255,255,255,0.07)';e.currentTarget.style.transform='translateY(0)';}}>
              <div style={{fontSize:36,marginBottom:'1rem'}}>{f.icon}</div>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:18,fontWeight:600,marginBottom:8}}>{f.title}</h3>
              <p style={{color:'rgba(255,255,255,0.45)',fontSize:14,lineHeight:1.6,margin:0}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:'6rem 2rem',textAlign:'center'}}>
        <div style={{maxWidth:600,margin:'0 auto'}}>
          <h2 style={{fontFamily:"'Syne',sans-serif",fontSize:'clamp(28px,4vw,48px)',fontWeight:700,marginBottom:'1rem'}}>Ready to shop<br/><span style={{color:'#6366f1'}}>without queues?</span></h2>
          <p style={{color:'rgba(255,255,255,0.45)',marginBottom:'2rem',fontSize:16}}>Join thousands of smart shoppers using RetailSynapse AI.</p>
          <button onClick={()=>navigate('/signup')} style={{padding:'16px 40px',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',borderRadius:14,color:'#fff',fontSize:17,fontWeight:600,cursor:'pointer',fontFamily:'inherit',boxShadow:'0 0 60px rgba(99,102,241,0.5)'}}>Create Free Account</button>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Syne:wght@600;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.6;transform:scale(1.3)}}
        @keyframes float0{0%,100%{transform:translateY(0)}50%{transform:translateY(-30px)}}
        @keyframes float1{0%,100%{transform:translateY(-20px)}50%{transform:translateY(10px)}}
        @keyframes float2{0%,100%{transform:translateY(-10px)}50%{transform:translateY(20px)}}
        @keyframes float3{0%,100%{transform:translateY(15px)}50%{transform:translateY(-15px)}}
        @keyframes float4{0%,100%{transform:translateY(-5px)}50%{transform:translateY(25px)}}
        *{box-sizing:border-box}
      `}</style>
    </div>
  );
}
