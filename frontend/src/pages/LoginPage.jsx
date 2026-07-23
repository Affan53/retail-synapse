import React,{useState,useEffect} from 'react';
import {Link,useNavigate,useLocation,useSearchParams} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import toast from 'react-hot-toast';
const API=process.env.REACT_APP_API_URL||'http://localhost:5000/api';
const GIcon=()=><svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>;
export default function LoginPage(){
  const{login}=useAuth();const navigate=useNavigate();const location=useLocation();const[params]=useSearchParams();
  const from=location.state?.from?.pathname||null;
  const[form,setForm]=useState({email:'',password:''});const[busy,setBusy]=useState(false);const[show,setShow]=useState(false);
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  useEffect(()=>{if(params.get('error')==='google_failed')toast.error('Google sign-in failed. Try again.');},[]);
  const redirect=role=>{navigate(from||(role==='admin'?'/admin':role==='staff'?'/staff':'/shop'),{replace:true});};
  const handleSubmit=async e=>{
    e.preventDefault();if(!form.email.trim())return toast.error('Enter your email');if(!form.password)return toast.error('Enter your password');
    setBusy(true);
    try{const d=await login(form.email.trim().toLowerCase(),form.password);toast.success(`Welcome back, ${d.user.name}!`);redirect(d.user.role);}
    catch(err){if(err.response?.data?.needsVerification){toast.error('Verify your email first');navigate('/verify-otp',{state:{email:form.email.trim().toLowerCase()}});}else toast.error(err.response?.data?.message||'Invalid email or password');}
    finally{setBusy(false);}
  };
  const S={wrap:{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'#060612',position:'relative',overflow:'hidden',fontFamily:"'DM Sans',sans-serif"},grid:{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(99,102,241,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.04) 1px,transparent 1px)',backgroundSize:'60px 60px',pointerEvents:'none'},orb1:{position:'absolute',width:500,height:500,borderRadius:'50%',background:'radial-gradient(circle,#6366f1,transparent 70%)',opacity:0.1,top:'-150px',right:'-100px',pointerEvents:'none'},orb2:{position:'absolute',width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle,#ec4899,transparent 70%)',opacity:0.08,bottom:'-50px',left:'-50px',pointerEvents:'none'},card:{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:24,padding:'2.5rem',width:'100%',maxWidth:400,backdropFilter:'blur(20px)',position:'relative',zIndex:1,boxShadow:'0 40px 80px rgba(0,0,0,0.5)'},brand:{display:'block',fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:700,color:'#fff',textDecoration:'none',marginBottom:'1.5rem'},title:{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:700,color:'#fff',marginBottom:6},sub:{fontSize:14,color:'rgba(255,255,255,0.4)',marginBottom:'1.75rem'},gBtn:{width:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:12,padding:'11px 20px',background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:12,color:'#fff',fontSize:14,fontWeight:500,cursor:'pointer',fontFamily:'inherit',transition:'background .2s'},field:{display:'flex',flexDirection:'column',gap:5,marginBottom:14},lbl:{fontSize:12,color:'rgba(255,255,255,0.5)',fontWeight:500},inp:{width:'100%',padding:'10px 14px',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:10,color:'#fff',fontSize:14,fontFamily:'inherit',outline:'none',transition:'border-color .2s'},submitBtn:{width:'100%',padding:'12px',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',border:'none',borderRadius:12,color:'#fff',fontSize:15,fontWeight:600,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginTop:4}};
  return(
    <div style={S.wrap}><div style={S.grid}/><div style={S.orb1}/><div style={S.orb2}/>
      <div style={S.card}>
        <Link to="/" style={S.brand}>Retail<span style={{color:'#6366f1'}}>Synapse</span> AI</Link>
        <h1 style={S.title}>Welcome back</h1><p style={S.sub}>Sign in to continue</p>
        <button onClick={()=>window.location.href=`${API}/api/auth/google`} style={S.gBtn} onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.06)'}><GIcon/> Continue with Google</button>
        <div style={{display:'flex',alignItems:'center',gap:12,margin:'1.25rem 0'}}><div style={{flex:1,height:1,background:'rgba(255,255,255,0.08)'}}/><span style={{fontSize:12,color:'rgba(255,255,255,0.25)'}}>or with email</span><div style={{flex:1,height:1,background:'rgba(255,255,255,0.08)'}}/></div>
        <form onSubmit={handleSubmit}>
          <div style={S.field}><label style={S.lbl}>Email address</label><input style={S.inp} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} autoFocus onFocus={e=>e.target.style.borderColor='#6366f1'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.1)'}/></div>
          <div style={S.field}><div style={{display:'flex',justifyContent:'space-between'}}><label style={S.lbl}>Password</label><Link to="/forgot-password" style={{fontSize:12,color:'#6366f1',textDecoration:'none'}}>Forgot?</Link></div>
            <div style={{position:'relative'}}><input style={S.inp} type={show?'text':'password'} placeholder="••••••••" value={form.password} onChange={set('password')} onFocus={e=>e.target.style.borderColor='#6366f1'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.1)'}/>
              <button type="button" onClick={()=>setShow(v=>!v)} style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.4)',fontSize:15}}>{show?'🙈':'👁️'}</button></div></div>
          <button style={{...S.submitBtn,opacity:busy?0.7:1}} type="submit" disabled={busy}>{busy?<span style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'#fff',borderRadius:'50%',animation:'spin .7s linear infinite',display:'inline-block'}}/>:'Sign In'}</button>
        </form>
        <div style={{textAlign:'center',marginTop:'1.5rem',fontSize:14,color:'rgba(255,255,255,0.4)'}}>No account? <Link to="/signup" style={{color:'#6366f1',textDecoration:'none'}}>Create one</Link></div>
      </div>
      <style>{'@import url(\'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Syne:wght@600;700&display=swap\'); @keyframes spin{to{transform:rotate(360deg)}} input::placeholder{color:rgba(255,255,255,0.2)!important} input{color-scheme:dark}'}</style>
    </div>
  );
}
