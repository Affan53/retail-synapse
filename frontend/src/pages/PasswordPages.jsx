import React,{useState} from 'react';
import {Link,useNavigate,useSearchParams} from 'react-router-dom';
import {authAPI} from '../services/api';
import toast from 'react-hot-toast';

export function ForgotPasswordPage(){
  const[email,setEmail]=useState('');const[busy,setBusy]=useState(false);const[sent,setSent]=useState(false);
  const handleSubmit=async e=>{e.preventDefault();if(!email.trim())return toast.error('Enter your email');setBusy(true);
    try{await authAPI.forgotPassword(email.trim());setSent(true);}catch(err){toast.error(err.response?.data?.message||'Failed');}finally{setBusy(false);}};
  const S={wrap:{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'#060612'},card:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'2.5rem',width:'100%',maxWidth:420,backdropFilter:'blur(20px)',boxShadow:'0 40px 80px rgba(0,0,0,0.5)'}};
  return(
    <div style={S.wrap}><div style={S.card}>
      <Link to="/" style={{display:'block',marginBottom:'1.5rem',fontSize:20,color:'#fff',textDecoration:'none',fontFamily:"'Syne',sans-serif",fontWeight:700}}>Retail<span style={{color:'#6366f1'}}>Synapse</span> AI</Link>
      {sent?(
        <div style={{textAlign:'center'}}><div style={{fontSize:52,marginBottom:'1rem'}}>📬</div>
          <h1 style={{color:'#fff',fontFamily:"'Syne',sans-serif",fontSize:22,marginBottom:8}}>Check your inbox</h1>
          <p style={{color:'rgba(255,255,255,0.5)'}}>Reset link sent to <strong style={{color:'#fff'}}>{email}</strong>. Expires in 1 hour.</p>
          <Link to="/login"><button className="btn btn-ind" style={{width:'100%',padding:10,marginTop:'1rem'}}>Back to Login</button></Link></div>
      ):(
        <><h1 style={{color:'#fff',fontFamily:"'Syne',sans-serif",fontSize:22,marginBottom:8}}>Forgot password?</h1>
          <p style={{color:'rgba(255,255,255,0.5)',marginBottom:'1.5rem',fontSize:14}}>Enter your email and we'll send a reset link</p>
          <form onSubmit={handleSubmit}>
            <div className="field"><label className="lbl" style={{color:'rgba(255,255,255,0.5)'}}>Email address</label>
              <input className="inp" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} autoFocus style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',color:'#fff'}}/></div>
            <button className="btn btn-ind" type="submit" disabled={busy} style={{width:'100%',padding:10}}>{busy?'Sending...':'Send Reset Link'}</button>
          </form>
          <div style={{textAlign:'center',marginTop:'1.5rem',fontSize:14}}><Link to="/login" style={{color:'#6366f1',textDecoration:'none'}}>Back to login</Link></div></>
      )}
    </div></div>
  );
}

export function ResetPasswordPage(){
  const[params]=useSearchParams();const navigate=useNavigate();const token=params.get('token');
  const[form,setForm]=useState({password:'',confirm:''});const[busy,setBusy]=useState(false);
  const handleSubmit=async e=>{e.preventDefault();if(!token)return toast.error('Invalid reset link');if(form.password.length<8)return toast.error('Password must be 8+ characters');if(form.password!==form.confirm)return toast.error('Passwords do not match');setBusy(true);
    try{await authAPI.resetPassword(token,form.password);toast.success('Password reset! Please log in.');navigate('/login');}
    catch(err){toast.error(err.response?.data?.message||'Reset failed');}finally{setBusy(false);}};
  const S={wrap:{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'#060612'},card:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'2.5rem',width:'100%',maxWidth:420,backdropFilter:'blur(20px)',boxShadow:'0 40px 80px rgba(0,0,0,0.5)'}};
  if(!token)return(<div style={S.wrap}><div style={{...S.card,textAlign:'center'}}><div style={{fontSize:48,marginBottom:'1rem'}}>⚠️</div><h1 style={{color:'#fff',fontFamily:"'Syne',sans-serif"}}>Invalid link</h1><p style={{color:'rgba(255,255,255,0.5)'}}>This reset link is missing or expired.</p><Link to="/forgot-password"><button className="btn btn-ind" style={{width:'100%',marginTop:'1rem'}}>Request new link</button></Link></div></div>);
  return(
    <div style={S.wrap}><div style={S.card}>
      <Link to="/" style={{display:'block',marginBottom:'1.5rem',fontSize:20,color:'#fff',textDecoration:'none',fontFamily:"'Syne',sans-serif",fontWeight:700}}>Retail<span style={{color:'#6366f1'}}>Synapse</span> AI</Link>
      <h1 style={{color:'#fff',fontFamily:"'Syne',sans-serif",fontSize:22,marginBottom:8}}>Set new password</h1>
      <form onSubmit={handleSubmit}>
        <div className="field"><label className="lbl" style={{color:'rgba(255,255,255,0.5)'}}>New password</label><input className="inp" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',color:'#fff'}}/></div>
        <div className="field"><label className="lbl" style={{color:'rgba(255,255,255,0.5)'}}>Confirm password</label><input className="inp" type="password" placeholder="Repeat" value={form.confirm} onChange={e=>setForm(f=>({...f,confirm:e.target.value}))} style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',color:'#fff'}}/></div>
        <button className="btn btn-ind" type="submit" disabled={busy} style={{width:'100%',padding:10}}>{busy?'Resetting...':'Reset Password'}</button>
      </form>
    </div></div>
  );
}
