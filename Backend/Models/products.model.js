import mongoose from "mongoose";

const productSchema = new mongoose.Schema({ 
category : {type : String , required : true},
price : {type : Number , reqired : true},
quantity : {type: Number , required : true}
}, {timestamps : true})

export const Products = mongoose.model("Product" , productSchema)
