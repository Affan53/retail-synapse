const mongoose=require('mongoose'),bcrypt=require('bcryptjs');
const s=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true,select:false},googleId:{type:String,select:false},role:{type:String,enum:['user','staff','admin'],default:'user'},isVerified:{type:Boolean,default:false},otp:{code:{type:String,select:false},expiresAt:{type:Date,select:false},attempts:{type:Number,default:0,select:false}},passwordResetToken:{type:String,select:false},passwordResetExpires:{type:Date,select:false},lastLogin:Date,loginAttempts:{type:Number,default:0},lockUntil:Date},{timestamps:true});
s.pre('save',async function(next){if(!this.isModified('password'))return next();this.password=await bcrypt.hash(this.password,12);next();});
s.methods.comparePassword=function(c){return bcrypt.compare(c,this.password);};
s.methods.isLocked=function(){return!!(this.lockUntil&&this.lockUntil>Date.now());};
s.methods.incLoginAttempts=async function(){if(this.lockUntil&&this.lockUntil<Date.now())return this.updateOne({$set:{loginAttempts:1},$unset:{lockUntil:1}});const u={$inc:{loginAttempts:1}};if(this.loginAttempts+1>=5)u.$set={lockUntil:Date.now()+7200000};return this.updateOne(u);};
module.exports=mongoose.model('User',s);
