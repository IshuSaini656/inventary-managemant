import {Products} from "../Models/products.model.js"

const getAllproducts = async(req ,res) =>{
    try{
        const allProducts = await Products.find()
        res.status(200).json({message: "fetched sucessfully" , value: allProducts})
    }catch(error){
        res.status(500).json({message : "Internal server error" , error : error.message})
        // console.error("unable to fetch data" , error.message)
    }
}

const addProduct = async(req,res)=>{
    try{
        const {category , price , quantity} = req.body;

        const addedProduct = await Products.create({category , price , quantity})

        res.status(201).json({message : "product added sucessfully" , value : addedProduct})
    }catch(error){
        res.status(500).json({message : "Internal server error" , error : error.message})
        // console.error("unable to add product" , error.message)
    }
}

const deleteProduct = async(req,res)=>{
    try{
        const {id} = req.params; 
         await Products.findByIdAndDelete(id)

        res.status(201).json({message : "product deleted sucessfully"})
    }catch(error){
        res.status(500).json({message : "Internal server error" , error : error.message})
        // console.error("unable to Delete product" , error.message)
    }
}

const updateProduct = async(req,res)=>{
    try{
        const {id} = req.params
        const {category , price , quantity } = req.body;
        await Products.findByIdAndUpdate(id , {category,price,quantity})

        res.status(201).json({message : "product Updated sucessfully"})
    }
    catch(error){
        res.status(500).json({message : "Internal server error" , error:error.message})
        // console.error("unable to Update product" , error.message)
    }
}

export { getAllproducts, addProduct, deleteProduct, updateProduct }