import React,{createContext,useContext,useState,useEffect,useCallback} from 'react';
import {authAPI,clearSession,getStoredUser,isLoggedIn} from '../services/api';
const Ctx=createContext(null);
export function AuthProvider({children}){
  const [user,setUser]=useState(getStoredUser);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{if(!isLoggedIn()){setLoading(false);return;}authAPI.getMe().then(d=>setUser(d.user)).catch(()=>{clearSession();setUser(null);}).finally(()=>setLoading(false));},[]);
  const signup=useCallback((n,e,p)=>authAPI.signup(n,e,p),[]);
  const verifyOTP=useCallback(async(e,o)=>{const d=await authAPI.verifyOTP(e,o);setUser(d.user);return d;},[]);
  const login=useCallback(async(e,p)=>{const d=await authAPI.login(e,p);setUser(d.user);return d;},[]);
  const loginWithToken=useCallback(async()=>{try{const d=await authAPI.getMe();setUser(d.user);return d.user;}catch{clearSession();setUser(null);return null;}},[]);
  const logout=useCallback(()=>{clearSession();setUser(null);},[]);
  return <Ctx.Provider value={{user,loading,signup,verifyOTP,login,loginWithToken,logout}}>{children}</Ctx.Provider>;
}
export const useAuth=()=>{const c=useContext(Ctx);if(!c)throw new Error('useAuth outside AuthProvider');return c;};
