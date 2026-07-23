import React,{createContext,useContext,useState,useEffect} from 'react';
const Ctx=createContext(null);
export function CartProvider({children}){
  const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('rs_cart')||'[]');}catch{return [];}});
  useEffect(()=>{localStorage.setItem('rs_cart',JSON.stringify(cart));},[cart]);
  const addItem=p=>setCart(prev=>{const ex=prev.find(i=>i.id===p.id);return ex?prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...prev,{...p,qty:1}];});
  const removeItem=id=>setCart(prev=>prev.filter(i=>i.id!==id));
  const updateQty=(id,qty)=>qty<=0?removeItem(id):setCart(prev=>prev.map(i=>i.id===id?{...i,qty}:i));
  const clearCart=()=>setCart([]);
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const gst=Math.round(subtotal*0.18);
  const discount=Math.round(subtotal*0.05);
  const grandTotal=subtotal+gst-discount;
  const count=cart.reduce((s,i)=>s+i.qty,0);
  return <Ctx.Provider value={{cart,addItem,removeItem,updateQty,clearCart,subtotal,gst,discount,grandTotal,count}}>{children}</Ctx.Provider>;
}
export const useCart=()=>useContext(Ctx);
