import React,{useState,useRef,useEffect} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {authAPI} from '../services/api';
import toast from 'react-hot-toast';
export default function OTPPage(){
  const{verifyOTP}=useAuth();const navigate=useNavigate();const location=useLocation();
  const email=location.state?.email||'';
  const[digits,setDigits]=useState(['','','','','','']);
  const[busy,setBusy]=useState(false);const[resending,setRes]=useState(false);const[timer,setTimer]=useState(60);
  const inputs=useRef([]);
  useEffect(()=>{if(!email)navigate('/signup');else inputs.current[0]?.focus();},[email,navigate]);
  useEffect(()=>{if(timer<=0)return;const t=setTimeout(()=>setTimer(n=>n-1),1000);return()=>clearTimeout(t);},[timer]);
  const handleChange=(i,val)=>{if(!/^\d*$/.test(val))return;const next=[...digits];next[i]=val.slice(-1);setDigits(next);if(val&&i<5)inputs.current[i+1]?.focus();if(next.every(d=>d)&&val)doVerify(next.join(''));};
  const handleKey=(i,e)=>{if(e.key==='Backspace'&&!digits[i]&&i>0)inputs.current[i-1]?.focus();};
  const handlePaste=e=>{e.preventDefault();const p=e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6);const next=['','','','','',''];[...p].forEach((c,i)=>{next[i]=c;});setDigits(next);inputs.current[Math.min(p.length,5)]?.focus();if(p.length===6)doVerify(p);};
  const doVerify=async code=>{if(busy)return;if(code.length!==6)return toast.error('Enter all 6 digits');setBusy(true);
    try{const d=await verifyOTP(email,code);toast.success('Email verified! Welcome!');const r=d.user?.role;if(r==='admin')navigate('/admin');else if(r==='staff')navigate('/staff');else navigate('/shop');}
    catch(err){toast.error(err.response?.data?.message||'Invalid code');setDigits(['','','','','','']);inputs.current[0]?.focus();}
    finally{setBusy(false);}};
  const handleResend=async()=>{if(timer>0||resending)return;setRes(true);
    try{const d=await authAPI.resendOTP(email);toast.success('New OTP sent to your email!');if(d.devOtp)toast(`DEV OTP: ${d.devOtp}`,{duration:20000,icon:'🔑'});setTimer(60);setDigits(['','','','','','']);inputs.current[0]?.focus();}
    catch(err){toast.error(err.response?.data?.message||'Could not resend');}finally{setRes(false);}};
  return(
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'#060612',position:'relative',overflow:'hidden',fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(99,102,241,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.04) 1px,transparent 1px)',backgroundSize:'60px 60px',pointerEvents:'none'}}/>
      <div style={{position:'absolute',width:400,height:400,borderRadius:'50%',background:'radial-gradient(circle,#6366f1,transparent 70%)',opacity:0.12,top:'-100px',left:'50%',transform:'translateX(-50%)',pointerEvents:'none'}}/>
      <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'2.5rem',width:'100%',maxWidth:420,backdropFilter:'blur(20px)',position:'relative',zIndex:1,textAlign:'center',boxShadow:'0 40px 80px rgba(0,0,0,0.5)'}}>
        <div style={{width:72,height:72,borderRadius:'50%',background:'rgba(99,102,241,0.15)',border:'2px solid rgba(99,102,241,0.4)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:32,margin:'0 auto 1.5rem',boxShadow:'0 0 30px rgba(99,102,241,0.3)'}}>📧</div>
        <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:700,color:'#fff',marginBottom:8}}>Check your email</h1>
        <p style={{fontSize:14,color:'rgba(255,255,255,0.45)',marginBottom:4}}>We sent a 6-digit verification code to</p>
        <p style={{fontSize:15,color:'#6366f1',fontWeight:600,marginBottom:'1.75rem'}}>{email}</p>
        <div style={{display:'flex',gap:10,justifyContent:'center',marginBottom:'1.5rem'}}>
          {digits.map((d,i)=>(
            <input key={i} ref={el=>inputs.current[i]=el} type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e=>handleChange(i,e.target.value)} onKeyDown={e=>handleKey(i,e)} onPaste={i===0?handlePaste:undefined}
              style={{width:48,height:56,textAlign:'center',fontSize:24,fontWeight:700,border:`2px solid ${d?'#6366f1':'rgba(255,255,255,0.12)'}`,borderRadius:12,outline:'none',background:d?'rgba(99,102,241,0.15)':'rgba(255,255,255,0.04)',color:'#fff',transition:'all .2s',boxShadow:d?'0 0 15px rgba(99,102,241,0.3)':'none'}}/>
          ))}
        </div>
        <button onClick={()=>doVerify(digits.join(''))} disabled={busy} style={{width:'100%',padding:'13px',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',borderRadius:12,color:'#fff',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:8,opacity:busy?0.7:1}}>
          {busy?<span style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite',display:'inline-block'}}/>:'Verify Email'}
        </button>
        <div style={{marginTop:'1.25rem',fontSize:14,color:'rgba(255,255,255,0.4)'}}>
          Didn't receive it?{' '}<button onClick={handleResend} disabled={timer>0||resending} style={{background:'none',border:'none',cursor:timer>0?'default':'pointer',color:timer>0?'rgba(255,255,255,0.25)':'#6366f1',fontSize:14,fontFamily:'inherit',padding:0}}>{resending?'Sending...':timer>0?`Resend in ${timer}s`:'Resend OTP'}</button>
        </div>
        <button onClick={()=>navigate('/signup')} style={{marginTop:'1rem',background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.3)',fontSize:13,fontFamily:'inherit'}}>Wrong email? Go back</button>
      </div>
      <style>{'@import url(\'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Syne:wght@600;700&display=swap\'); @keyframes spin{to{transform:rotate(360deg)}} input{color-scheme:dark}'}</style>
    </div>
  );
}
