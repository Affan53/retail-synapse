const jwt=require('jsonwebtoken');
const sign=u=>jwt.sign({id:u._id||u.id,role:u.role,name:u.name,email:u.email},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'});
const verify=t=>jwt.verify(t,process.env.JWT_SECRET);
module.exports={sign,verify};
