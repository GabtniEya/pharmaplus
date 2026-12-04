const mongoose=require("mongoose");
const schema=mongoose.Schema;

const userSchema = new schema({
     name:String,
     img:String,
     age:Number,
     email:{type:String, unique:true, lowercase:true, trim:true},
     passwordHash:{type:String, select:false},
     isAdmin:{type:Boolean, default:false},
});

const User = mongoose.model('User', userSchema);
module.exports=User;