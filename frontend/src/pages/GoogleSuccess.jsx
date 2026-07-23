import {useEffect,useState} from 'react';
import {useNavigate,useSearchParams} from 'react-router-dom';
import {saveSession} from '../services/api';
import {useAuth} from '../context/AuthContext';
import toast from 'react-hot-toast';
export default function GoogleSuccess(){
  const[params]=useSearchParams();const navigate=useNavigate();const{loginWithToken}=useAuth();
  const[status,setStatus]=useState('Completing Google sign-in...');
  useEffect(()=>{
    const run=async()=>{
      const token=params.get('token');const role=params.get('role');
      if(!token){setStatus('Sign-in failed. Redirecting...');toast.error('Google sign-in failed.');setTimeout(()=>navigate('/login'),2000);return;}
      try{
        const parts=token.split('.');const payload=JSON.parse(atob(parts[1].replace(/-/g,'+').replace(/_/g,'/')));
        saveSession(token,{id:payload.id,role:role||payload.role||'user',isVerified:true,name:payload.name||'User',email:payload.email||''});
        setStatus('Loading your account...');
        const u=await loginWithToken();toast.success(`Welcome, ${u?.name||'User'}!`);
        const r=u?.role||role||'user';if(r==='admin')navigate('/admin',{replace:true});else if(r==='staff')navigate('/staff',{replace:true});else navigate('/shop',{replace:true});
      }catch(err){setStatus('Something went wrong. Redirecting...');toast.error('Sign-in failed. Try again.');setTimeout(()=>navigate('/login'),2000);}
    };run();
  },[]);
  return(
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#060612',color:'#fff',fontFamily:"'DM Sans',sans-serif",flexDirection:'column',gap:20}}>
      <div style={{width:36,height:36,border:'3px solid rgba(99,102,241,0.2)',borderTopColor:'#6366f1',borderRadius:'50%',animation:'spin .8s linear infinite'}}/>
      <div style={{color:'rgba(255,255,255,0.7)',fontSize:15}}>{status}</div>
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
    </div>
  );
}
