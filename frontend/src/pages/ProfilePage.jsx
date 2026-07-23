import React,{useState} from 'react';
import {useAuth} from '../context/AuthContext';
import {authAPI} from '../services/api';
import toast from 'react-hot-toast';
export default function ProfilePage(){
  const{user,logout}=useAuth();
  const[form,setForm]=useState({currentPassword:'',newPassword:'',confirmPassword:''});
  const[busy,setBusy]=useState(false);
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const handleChange=async e=>{
    e.preventDefault();if(!form.currentPassword||!form.newPassword)return toast.error('Fill all fields');
    if(form.newPassword.length<8)return toast.error('New password must be 8+ chars');
    if(form.newPassword!==form.confirmPassword)return toast.error('Passwords do not match');
    setBusy(true);try{await authAPI.changePassword(form.currentPassword,form.newPassword);toast.success('Password changed!');setForm({currentPassword:'',newPassword:'',confirmPassword:''});}
    catch(err){toast.error(err.response?.data?.message||'Failed');}finally{setBusy(false);}
  };
  return(
    <div>
      <h1 className="page-title" style={{marginBottom:'1.5rem'}}>My Profile</h1>
      <div className="g2" style={{alignItems:'start'}}>
        <div className="card">
          <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:'1.25rem'}}>
            <div style={{width:60,height:60,borderRadius:'50%',background:'linear-gradient(135deg,#6366f1,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,color:'#fff',fontFamily:"'Syne',sans-serif",fontWeight:700}}>{user?.name?.[0]?.toUpperCase()}</div>
            <div><div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:18}}>{user?.name}</div><div style={{fontSize:13,color:'var(--muted)'}}>{user?.email}</div></div>
          </div>
          {[['Role',user?.role?.toUpperCase()],['Status','Verified ✅'],['Member since',user?.createdAt?new Date(user.createdAt).toLocaleDateString('en-IN'):'Active']].map(([l,v])=>(
            <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'9px 0',borderBottom:'1px solid var(--border)',fontSize:14}}><span style={{color:'var(--muted)'}}>{l}</span><span style={{fontWeight:500}}>{v}</span></div>
          ))}
        </div>
        <div className="card">
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Change Password</h3>
          <form onSubmit={handleChange}>
            <div className="field"><label className="lbl">Current Password</label><input className="inp" type="password" placeholder="Current password" value={form.currentPassword} onChange={set('currentPassword')}/></div>
            <div className="field"><label className="lbl">New Password</label><input className="inp" type="password" placeholder="Min. 8 characters" value={form.newPassword} onChange={set('newPassword')}/></div>
            <div className="field"><label className="lbl">Confirm New Password</label><input className="inp" type="password" placeholder="Repeat new password" value={form.confirmPassword} onChange={set('confirmPassword')}/></div>
            <button className="btn btn-ind" type="submit" disabled={busy} style={{width:'100%'}}>{busy?'Changing...':'Update Password'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
