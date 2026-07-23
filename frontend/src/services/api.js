import axios from 'axios';
const BASE=process.env.REACT_APP_API_URL||'http://localhost:5000/api';
const api=axios.create({baseURL:BASE});
api.interceptors.request.use(cfg=>{const t=localStorage.getItem('rs_token');if(t)cfg.headers.Authorization=`Bearer ${t}`;return cfg;});
api.interceptors.response.use(r=>r,err=>{const isAuth=['/auth/signup','/auth/login','/auth/verify-otp','/auth/resend-otp','/auth/forgot-password'].some(r=>err.config?.url?.includes(r));if(err.response?.status===401&&!isAuth){localStorage.removeItem('rs_token');localStorage.removeItem('rs_user');window.location.href='/login';}return Promise.reject(err);});
export const saveSession=(t,u)=>{localStorage.setItem('rs_token',t);localStorage.setItem('rs_user',JSON.stringify(u));};
export const clearSession=()=>{localStorage.removeItem('rs_token');localStorage.removeItem('rs_user');};
export const getStoredUser=()=>{try{return JSON.parse(localStorage.getItem('rs_user'));}catch{return null;}};
export const isLoggedIn=()=>!!localStorage.getItem('rs_token');
export const authAPI={
  signup:(n,e,p)=>api.post('/auth/signup',{name:n,email:e,password:p}).then(r=>r.data),
  verifyOTP:(e,o)=>api.post('/auth/verify-otp',{email:e,otp:o}).then(r=>{if(r.data.token)saveSession(r.data.token,r.data.user);return r.data;}),
  resendOTP:(e)=>api.post('/auth/resend-otp',{email:e}).then(r=>r.data),
  login:(e,p)=>api.post('/auth/login',{email:e,password:p}).then(r=>{if(r.data.token)saveSession(r.data.token,r.data.user);return r.data;}),
  getMe:()=>api.get('/auth/me').then(r=>r.data),
  forgotPassword:(e)=>api.post('/auth/forgot-password',{email:e}).then(r=>r.data),
  resetPassword:(t,p)=>api.post(`/auth/reset-password/${t}`,{password:p}).then(r=>r.data),
  changePassword:(c,n)=>api.post('/auth/change-password',{currentPassword:c,newPassword:n}).then(r=>r.data),
};
export const adminAPI={
  listUsers:(p)=>api.get('/admin/users',{params:p}).then(r=>r.data),
  createStaff:(d)=>api.post('/admin/create-staff',d).then(r=>r.data),
  changeRole:(id,role)=>api.patch(`/admin/users/${id}/role`,{role}).then(r=>r.data),
  deleteUser:(id)=>api.delete(`/admin/users/${id}`).then(r=>r.data),
};
export default api;
