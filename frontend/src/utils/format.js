export const fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');
export const fmtDate=d=>new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
export const genTxn=()=>'TXN'+Math.random().toString(36).slice(2,10).toUpperCase();
