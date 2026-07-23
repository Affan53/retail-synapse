require('dotenv').config();
const mongoose=require('mongoose'),User=require('./src/models/User');
const ACCOUNTS=[
  {name:'Store Admin',email:'admin@retailsynapse.com',password:'Admin@1234',role:'admin'},
  {name:'Store Staff',email:'staff@retailsynapse.com',password:'Staff@1234',role:'staff'},
];
async function seed(){
  console.log('\nConnecting to MongoDB...');
  await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000});
  console.log('✅ Connected\n');
  for(const acc of ACCOUNTS){
    await User.deleteOne({email:acc.email});
    const user=new User({name:acc.name,email:acc.email,role:acc.role,isVerified:true});
    user.password=acc.password;await user.save();
    console.log(`✅ ${acc.role.toUpperCase().padEnd(6)} → ${acc.email}  |  password: ${acc.password}`);
  }
  console.log('\n'+'='.repeat(60));
  console.log('  Login at: http://localhost:3000/login');
  console.log('='.repeat(60));
  console.log('  ADMIN  →  admin@retailsynapse.com  /  Admin@1234');
  console.log('  STAFF  →  staff@retailsynapse.com  /  Staff@1234');
  console.log('='.repeat(60));
  console.log('  ⚠️  Users must register at /signup with real email\n');
  process.exit(0);
}
seed().catch(err=>{console.error('\n❌ Seed failed:',err.message);process.exit(1);});
