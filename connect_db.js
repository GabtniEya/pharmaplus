const mongoose=require("mongoose");

const db_connect=async()=>{
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("Missing required environment variable: MONGODB_URI");
    }

    await mongoose.connect(uri);
    console.log("database is connected");
}

module.exports=db_connect