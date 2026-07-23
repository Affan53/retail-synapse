require('dotenv').config();
const express=require('express'),cors=require('cors'),mongoose=require('mongoose'),passport=require('passport');
const app=express();
app.use(cors({origin:['http://localhost:3000','http://127.0.0.1:3000',process.env.FRONTEND_URL].filter(Boolean),credentials:true,methods:['GET','POST','PUT','PATCH','DELETE','OPTIONS'],allowedHeaders:['Content-Type','Authorization']}));
app.options('*',cors());app.use(express.json());app.use(express.urlencoded({extended:true}));app.use(passport.initialize());
app.use((req,_res,next)=>{console.log(req.method,req.path);next();});
app.use('/api/auth',require('./routes/auth'));
app.use('/api/admin',require('./routes/admin'));
app.get('/api/health',(_req,res)=>res.json({success:true,db:mongoose.connection.readyState===1?'connected':'disconnected',ts:new Date()}));
app.use((req,res)=>res.status(404).json({success:false,message:`Not found: ${req.method} ${req.path}`}));
app.use((err,_req,res,_next)=>{console.error('[Error]',err.message);res.status(err.status||500).json({success:false,message:err.message||'Server error'});});
const PORT=process.env.PORT||5000;
if(!process.env.MONGODB_URI){console.error('\n❌ MONGODB_URI missing in .env\n');process.exit(1);}
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<16){console.error('\n❌ JWT_SECRET missing in .env\n');process.exit(1);}
mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000})
  .then(()=>{console.log('✅ MongoDB connected');if(!process.env.EMAIL_USER)console.log('⚠️  EMAIL_USER not set — OTPs will show in console');if(!process.env.GOOGLE_CLIENT_ID)console.log('ℹ️  GOOGLE_CLIENT_ID not set — Google OAuth disabled');app.listen(PORT,()=>console.log(`🚀 API → http://localhost:${PORT}/api/health`));})
  .catch(err=>{console.error('\n❌ MongoDB failed:',err.message,'\n   Check MONGODB_URI and whitelist 0.0.0.0/0 in Atlas\n');process.exit(1);});
