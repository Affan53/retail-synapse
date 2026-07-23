import React,{createContext,useContext,useState,useEffect} from 'react';
import {getStoredUser} from '../services/api';
const Ctx=createContext(null);
export function OrdersProvider({children}){
  const u=getStoredUser();
  const userId=u?.id||u?.email||'guest';
  const storageKey=`rs_orders_${userId}`;
  const adminKey='rs_orders_all';
  const [orders,setOrders]=useState(()=>{try{return JSON.parse(localStorage.getItem(storageKey)||'[]');}catch{return [];}});
  const [currentOrder,setCurrentOrder]=useState(null);
  useEffect(()=>{
    localStorage.setItem(storageKey,JSON.stringify(orders));
    try{const all=JSON.parse(localStorage.getItem(adminKey)||'[]');const others=all.filter(o=>o.userId!==userId);const mine=orders.map(o=>({...o,userId}));localStorage.setItem(adminKey,JSON.stringify([...mine,...others]));}catch{}
  },[orders,storageKey,userId]);
  const placeOrder=data=>{
    const order={id:'RS'+Date.now().toString(36).toUpperCase().slice(-6),userId,user:data.user,items:data.items,total:data.grandTotal,method:data.method,txnId:data.txnId||null,status:data.method==='cash'?'pending':'paid',date:new Date().toLocaleString('en-IN'),ts:Date.now()};
    setOrders(prev=>[order,...prev]);setCurrentOrder(order);return order;
  };
  const markPaid=id=>{
    const txnId='CASH'+Date.now().toString(36).toUpperCase().slice(-6);
    setOrders(prev=>prev.map(o=>o.id===id?{...o,status:'paid',txnId}:o));
    try{const all=JSON.parse(localStorage.getItem(adminKey)||'[]');localStorage.setItem(adminKey,JSON.stringify(all.map(o=>o.id===id?{...o,status:'paid',txnId}:o)));}catch{}
  };
  const getAllOrders=()=>{try{return JSON.parse(localStorage.getItem(adminKey)||'[]').sort((a,b)=>b.ts-a.ts);}catch{return [];}};
  return <Ctx.Provider value={{orders,currentOrder,setCurrentOrder,placeOrder,markPaid,getAllOrders}}>{children}</Ctx.Provider>;
}
export const useOrders=()=>useContext(Ctx);
