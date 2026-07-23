require('dotenv').config();
const express=require('express'),crypto=require('crypto'),passport=require('passport');
const GoogleStrategy=require('passport-google-oauth20').Strategy;
const User=require('../models/User'),{sign}=require('../utils/jwt');
const {genOTP,sendOTP,sendReset}=require('../utils/email'),{protect}=require('../middleware/auth');
const router=express.Router();

if(process.env.GOOGLE_CLIENT_ID&&process.env.GOOGLE_CLIENT_SECRET){
  passport.use(new GoogleStrategy({clientID:process.env.GOOGLE_CLIENT_ID,clientSecret:process.env.GOOGLE_CLIENT_SECRET,callbackURL:`${process.env.BACKEND_URL||'http://localhost:5000'}/api/auth/google/callback`},async(_a,_r,profile,done)=>{
    try{const email=profile.emails?.[0]?.value;if(!email)return done(new Error('No email'));
    let u=await User.findOne({email});
    if(!u)u=await User.create({name:profile.displayName||email.split('@')[0],email,password:crypto.randomBytes(32).toString('hex'),role:'user',isVerified:true,googleId:profile.id});
    else if(!u.googleId){u.googleId=profile.id;u.isVerified=true;await u.save({validateBeforeSave:false});}
    return done(null,u);}catch(e){return done(e);}
  }));
}

router.post('/signup',async(req,res)=>{
  try{
    const{name,email,password}=req.body;
    if(!name?.trim()||!email?.trim()||!password)return res.status(400).json({success:false,message:'Name, email and password required.'});
    if(password.length<8)return res.status(400).json({success:false,message:'Password must be at least 8 characters.'});
    if(!email.includes('@')||!email.includes('.'))return res.status(400).json({success:false,message:'Enter a valid email address.'});
    const clean=email.toLowerCase().trim();
    const existing=await User.findOne({email:clean}).select('+otp.code +otp.expiresAt +otp.attempts');
    if(existing?.isVerified)return res.status(409).json({success:false,message:'Email already registered. Please log in.'});
    const otp=genOTP(),otpData={code:otp,expiresAt:new Date(Date.now()+600000),attempts:0};
    if(existing){existing.name=name.trim();existing.otp=otpData;await existing.save({validateBeforeSave:false});}
    else await User.create({name:name.trim(),email:clean,password,role:'user',isVerified:false,otp:otpData});
    try{
      await sendOTP(clean,name.trim(),otp);
      return res.status(201).json({success:true,message:`Verification code sent to ${clean}. Check your inbox.`,email:clean});
    }catch(emailErr){
      console.error('[Email Error]',emailErr.message);
      if(process.env.NODE_ENV!=='production'){
        console.log(`\n${'='.repeat(50)}\n  DEV OTP for ${clean}: ${otp}\n${'='.repeat(50)}\n`);
        return res.status(201).json({success:true,message:'Email not configured. Check backend console for OTP.',email:clean,devOtp:otp});
      }
      return res.status(500).json({success:false,message:'Could not send verification email. Please try again.'});
    }
  }catch(err){if(err.code===11000)return res.status(409).json({success:false,message:'Email already registered.'});return res.status(500).json({success:false,message:err.message});}
});

router.post('/verify-otp',async(req,res)=>{
  try{
    const{email,otp}=req.body;if(!email||!otp)return res.status(400).json({success:false,message:'Email and OTP required.'});
    const user=await User.findOne({email:email.toLowerCase().trim()}).select('+otp.code +otp.expiresAt +otp.attempts');
    if(!user)return res.status(404).json({success:false,message:'No account found.'});
    if(user.isVerified)return res.status(400).json({success:false,message:'Already verified. Please log in.'});
    if(!user.otp?.code)return res.status(400).json({success:false,message:'No OTP found. Click Resend.'});
    if(new Date()>new Date(user.otp.expiresAt))return res.status(400).json({success:false,message:'OTP expired. Click Resend.'});
    if(user.otp.attempts>=5)return res.status(429).json({success:false,message:'Too many attempts. Click Resend.'});
    if(String(user.otp.code)!==String(otp).trim()){await User.updateOne({_id:user._id},{$inc:{'otp.attempts':1}});const l=4-user.otp.attempts;return res.status(400).json({success:false,message:`Incorrect code. ${l} attempt${l!==1?'s':''} left.`});}
    await User.updateOne({_id:user._id},{$set:{isVerified:true},$unset:{otp:''}});
    const fresh=await User.findById(user._id);
    return res.json({success:true,message:'Email verified! Welcome.',token:sign(fresh),user:{id:fresh._id,name:fresh.name,email:fresh.email,role:fresh.role,isVerified:true}});
  }catch(err){return res.status(500).json({success:false,message:err.message});}
});

router.post('/resend-otp',async(req,res)=>{
  try{
    const{email}=req.body;if(!email)return res.status(400).json({success:false,message:'Email required.'});
    const user=await User.findOne({email:email.toLowerCase().trim()});
    if(!user)return res.status(404).json({success:false,message:'No account found.'});
    if(user.isVerified)return res.status(400).json({success:false,message:'Already verified.'});
    const otp=genOTP();await User.updateOne({_id:user._id},{$set:{otp:{code:otp,expiresAt:new Date(Date.now()+600000),attempts:0}}});
    try{await sendOTP(email,user.name,otp);return res.json({success:true,message:'New code sent to your email!'});}
    catch(e){console.error('[Email]',e.message);if(process.env.NODE_ENV!=='production'){console.log(`\n  DEV OTP for ${email}: ${otp}\n`);return res.json({success:true,message:'Check backend console for OTP.',devOtp:otp});}
    return res.status(500).json({success:false,message:'Could not send email.'});}
  }catch(err){return res.status(500).json({success:false,message:err.message});}
});

router.post('/login',async(req,res)=>{
  try{
    const{email,password}=req.body;if(!email||!password)return res.status(400).json({success:false,message:'Email and password required.'});
    const user=await User.findOne({email:email.toLowerCase().trim()}).select('+password +loginAttempts +lockUntil');
    if(!user)return res.status(401).json({success:false,message:'Invalid email or password.'});
    if(user.isLocked()){const m=Math.ceil((user.lockUntil-Date.now())/60000);return res.status(423).json({success:false,message:`Account locked. Try again in ${m} minute${m!==1?'s':''}.`});}
    if(!user.isVerified)return res.status(401).json({success:false,needsVerification:true,email:user.email,message:'Please verify your email first.'});
    const ok=await user.comparePassword(password);
    if(!ok){await user.incLoginAttempts();return res.status(401).json({success:false,message:'Invalid email or password.'});}
    await User.updateOne({_id:user._id},{$set:{loginAttempts:0,lastLogin:new Date()},$unset:{lockUntil:''}});
    return res.json({success:true,message:'Login successful!',token:sign(user),user:{id:user._id,name:user.name,email:user.email,role:user.role,isVerified:true}});
  }catch(err){return res.status(500).json({success:false,message:err.message});}
});

router.get('/me',protect,(req,res)=>{const u=req.user;res.json({success:true,user:{id:u._id,name:u.name,email:u.email,role:u.role,isVerified:u.isVerified,lastLogin:u.lastLogin,createdAt:u.createdAt}});});

router.get('/google',(req,res,next)=>{if(!process.env.GOOGLE_CLIENT_ID)return res.status(501).json({success:false,message:'Google OAuth not configured.'});passport.authenticate('google',{scope:['profile','email'],session:false})(req,res,next);});
router.get('/google/callback',(req,res,next)=>{passport.authenticate('google',{session:false,failureRedirect:`${process.env.FRONTEND_URL}/login?error=google_failed`},(err,user)=>{if(err||!user)return res.redirect(`${process.env.FRONTEND_URL}/login?error=google_failed`);res.redirect(`${process.env.FRONTEND_URL}/auth/google/success?token=${sign(user)}&role=${user.role}`);})(req,res,next);});

router.post('/forgot-password',async(req,res)=>{
  try{const{email}=req.body;if(!email)return res.status(400).json({success:false,message:'Email required.'});
  const user=await User.findOne({email:email.toLowerCase().trim()});
  if(!user||!user.isVerified)return res.json({success:true,message:'If that email exists, a reset link was sent.'});
  const raw=crypto.randomBytes(32).toString('hex');
  await User.updateOne({_id:user._id},{$set:{passwordResetToken:crypto.createHash('sha256').update(raw).digest('hex'),passwordResetExpires:new Date(Date.now()+3600000)}});
  try{await sendReset(email,user.name,raw);}catch(e){console.error('[ResetEmail]',e.message);}
  return res.json({success:true,message:'Reset link sent to your email.'});}
  catch(err){return res.status(500).json({success:false,message:err.message});}
});

router.post('/reset-password/:token',async(req,res)=>{
  try{const{password}=req.body;if(!password||password.length<8)return res.status(400).json({success:false,message:'Password must be 8+ characters.'});
  const hashed=crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user=await User.findOne({passwordResetToken:hashed,passwordResetExpires:{$gt:new Date()}}).select('+passwordResetToken +passwordResetExpires');
  if(!user)return res.status(400).json({success:false,message:'Invalid or expired link.'});
  user.password=password;user.passwordResetToken=undefined;user.passwordResetExpires=undefined;user.loginAttempts=0;await user.save();
  return res.json({success:true,message:'Password reset successfully!'});}
  catch(err){return res.status(500).json({success:false,message:err.message});}
});

router.post('/change-password',protect,async(req,res)=>{
  try{const{currentPassword,newPassword}=req.body;
  if(!currentPassword||!newPassword)return res.status(400).json({success:false,message:'Both passwords required.'});
  if(newPassword.length<8)return res.status(400).json({success:false,message:'New password must be 8+ characters.'});
  const user=await User.findById(req.user._id).select('+password');
  if(!(await user.comparePassword(currentPassword)))return res.status(401).json({success:false,message:'Current password is incorrect.'});
  user.password=newPassword;await user.save();return res.json({success:true,message:'Password changed successfully.'});}
  catch(err){return res.status(500).json({success:false,message:err.message});}
});

module.exports=router;
