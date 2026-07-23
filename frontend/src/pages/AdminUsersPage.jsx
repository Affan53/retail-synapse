import React,{useState,useEffect} from 'react';
import {adminAPI} from '../services/api';
import toast from 'react-hot-toast';
export default function AdminUsersPage(){
  const[users,setUsers]=useState([]);const[loading,setLoading]=useState(true);
  const[showForm,setForm]=useState(false);const[fd,setFd]=useState({name:'',email:'',password:'',role:'staff'});const[busy,setBusy]=useState(false);
  const setF=k=>e=>setFd(f=>({...f,[k]:e.target.value}));
  const load=async()=>{try{const d=await adminAPI.listUsers();setUsers(d.users||[]);}catch(err){toast.error('Could not load users: '+err.response?.data?.message);}finally{setLoading(false);}};
  useEffect(()=>{load();},[]);
  const handleCreate=async()=>{if(!fd.name||!fd.email||!fd.password)return toast.error('All fields required');if(fd.password.length<8)return toast.error('Password must be 8+ chars');setBusy(true);try{await adminAPI.createStaff(fd);toast.success(`${fd.role} created!`);setForm(false);setFd({name:'',email:'',password:'',role:'staff'});load();}catch(err){toast.error(err.response?.data?.message||'Failed');}finally{setBusy(false);}};
  const handleRole=async(id,role)=>{try{await adminAPI.changeRole(id,role);toast.success('Role updated!');load();}catch(err){toast.error(err.response?.data?.message||'Failed');}};
  const handleDelete=async(id,name)=>{if(!window.confirm(`Delete ${name}?`))return;try{await adminAPI.deleteUser(id);toast.success('Deleted');load();}catch(err){toast.error(err.response?.data?.message||'Failed');}};
  const RC={user:'rb-user',staff:'rb-staff',admin:'rb-admin'};
  return(
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem',flexWrap:'wrap',gap:10}}>
        <div><h1 className="page-title" style={{marginBottom:4}}>Users</h1><p className="page-sub">{users.length} accounts</p></div>
        <button className="btn btn-ind" onClick={()=>setForm(s=>!s)}>{showForm?'Cancel':'+ Create Staff / Admin'}</button>
      </div>
      {showForm&&(
        <div className="card" style={{marginBottom:'1.5rem',border:'2px solid rgba(99,102,241,0.3)'}}>
          <h3 className="sect-title" style={{marginBottom:'1rem'}}>Create Staff or Admin Account</h3>
          <div className="g2" style={{gap:'0.75rem'}}>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Full Name *</label><input className="inp" placeholder="Staff Name" value={fd.name} onChange={setF('name')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Email *</label><input className="inp" type="email" placeholder="staff@store.com" value={fd.email} onChange={setF('email')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Password *</label><input className="inp" type="password" placeholder="Min 8 chars" value={fd.password} onChange={setF('password')}/></div>
            <div className="field" style={{marginBottom:0}}><label className="lbl">Role</label><select className="inp" value={fd.role} onChange={setF('role')}><option value="staff">Staff</option><option value="admin">Admin</option></select></div>
          </div>
          <div style={{display:'flex',gap:10,marginTop:'1rem'}}>
            <button className="btn btn-ind" onClick={handleCreate} disabled={busy}>{busy?'Creating...':'Create Account'}</button>
            <button className="btn" onClick={()=>setForm(false)}>Cancel</button>
          </div>
          <div style={{fontSize:12,color:'var(--muted)',marginTop:8}}>Account is pre-verified — no OTP needed. Share credentials with staff directly.</div>
        </div>
      )}
      {loading?<div style={{padding:'2rem',textAlign:'center',color:'var(--muted)'}}>Loading users...</div>:(
        <div className="tbl-wrap"><table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Verified</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u=>(
              <tr key={u._id}>
                <td style={{fontWeight:500}}>{u.name}</td>
                <td style={{fontSize:13,color:'var(--muted)'}}>{u.email}</td>
                <td><span className={`rb ${RC[u.role]||'rb-user'}`}>{u.role}</span></td>
                <td>{u.isVerified?<span className="badge badge-ok">Yes</span>:<span className="badge badge-warn">No</span>}</td>
                <td style={{fontSize:12,color:'var(--muted)'}}>{u.createdAt?new Date(u.createdAt).toLocaleDateString('en-IN'):'—'}</td>
                <td><div style={{display:'flex',gap:5,flexWrap:'wrap'}}>
                  <select className="inp" style={{width:'auto',fontSize:12,padding:'3px 8px'}} value={u.role} onChange={e=>handleRole(u._id,e.target.value)}><option value="user">User</option><option value="staff">Staff</option><option value="admin">Admin</option></select>
                  <button className="btn btn-bad btn-sm" onClick={()=>handleDelete(u._id,u.name)}>Delete</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </div>
  );
}
