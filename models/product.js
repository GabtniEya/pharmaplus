const mongoose=require("mongoose");
const schema=mongoose.Schema;

const productSchema = new schema({
      nameproduct:String,
      price:Number,
      currency:{type:String, default:"TND"},
      category:String,
      description:String,
      icon:String,
      imageUrl:String,
      imageSource:String,
      imageAttribution:String,
      imageLicense:String
});

const Product = mongoose.model('Product', productSchema);
module.exports=Product;