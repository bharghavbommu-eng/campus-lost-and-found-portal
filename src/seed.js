require("dotenv").config();
const mongoose=require("mongoose"),bcrypt=require("bcryptjs");
const User=mongoose.model("User",new mongoose.Schema({name:String,email:String,passwordHash:String,role:String,createdAt:Date},{collection:"users"}));
const Item=mongoose.model("Item",new mongoose.Schema({title:String,category:String,description:String,location:String,building:String,itemDate:Date,itemType:String,status:String,owner:mongoose.Schema.Types.ObjectId,isDemo:Boolean},{timestamps:true,collection:"items"}));
const samples=[
["Black wireless earbuds","Electronics","Black earbuds in a charging case; one earbud has a scratch.","Library entrance","Central Library","2026-11-20","lost"],
["Blue student ID card","ID & Cards","Blue campus ID card found near cafeteria.","Cafeteria counter","Student Centre","2026-11-21","found"],
["Data Structures notebook","Books & Notes","Spiral notebook with handwritten DSA notes.","CS Block Room 204","CS Block","2026-11-22","lost"],
["Silver water bottle","Accessories","Steel bottle with a blue sticker.","Sports complex","Sports Complex","2026-11-22","found"],
["House keys with red keychain","Keys","Two keys attached to a red fabric keychain.","Parking area B","Parking B","2026-11-23","lost"],
["Grey laptop sleeve","Bags","Grey 14-inch laptop sleeve beside a classroom desk.","Academic Block A","Block A","2026-11-23","found"],
["Black analog wristwatch","Accessories","Round black dial watch with leather strap.","Auditorium","Auditorium","2026-11-24","lost"],
["USB-C charger","Electronics","65W white USB-C laptop charger.","Engineering lab","Engineering Block","2026-11-24","found"],
["Green hoodie","Clothing","Green hoodie, medium size.","Canteen garden","Canteen","2026-11-25","lost"],
["Chemistry practical record","Books & Notes","Bound practical record with name on first page.","Science Block Lab 3","Science Block","2026-11-25","found"],
["Brown wallet","Accessories","Small brown wallet; owner can identify contents.","Main gate bus stop","Main Gate","2026-11-26","lost"],
["Red umbrella","Other","Foldable red umbrella with curved handle.","Lecture Hall 2","Lecture Hall","2026-11-26","found"]
];
async function run(){
 if(!process.env.MONGODB_URI)throw Error("Set MONGODB_URI in .env");
 await mongoose.connect(process.env.MONGODB_URI);
 let admin=await User.findOne({role:"admin"});
 if(!admin&&process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){
  admin=await User.create({name:"Campus Administrator",email:process.env.ADMIN_EMAIL.toLowerCase(),passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:"admin",createdAt:new Date()});
  console.log("Admin account created:",admin.email);
 }
 const owner=admin||await User.findOne();
 if(!owner)throw Error("Create a user account first or set ADMIN_EMAIL and ADMIN_PASSWORD.");
 let added=0;
 for(const r of samples){
  const [title,category,description,location,building,itemDate,itemType]=r;
  const result=await Item.updateOne({title,isDemo:true},{$setOnInsert:{title,category,description,location,building,itemDate:new Date(itemDate),itemType,status:"open",owner:owner._id,isDemo:true}},{upsert:true});
  if(result.upsertedCount)added++;
 }
 console.log("Sample seed finished. Added",added,"new demo items; existing users and listings were not deleted.");
 await mongoose.disconnect();
}
run().catch(async e=>{console.error(e);await mongoose.disconnect();process.exit(1);});