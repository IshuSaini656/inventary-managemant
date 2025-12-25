import express from"express"
import { getAllproducts, addProduct, updateProduct, deleteProduct } from "../Controller/products.controller.js"

const productRoutes = express.Router()

productRoutes.get("/products",getAllproducts)

productRoutes.post("/products", addProduct)

productRoutes.put("/products/:id", updateProduct)

productRoutes.delete("/products/:id", deleteProduct)





export default productRoutes