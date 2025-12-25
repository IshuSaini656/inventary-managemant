import express from "express"
import cors from "cors"
import {dbconnect} from "./Database/dbconnect.js"
import productRoutes from "./Routes/products.routes.js"
import userRoutes from "./Routes/user.routes.js"

const App = express()

const port = 5000

dbconnect()

App.use(cors())
App.use(express.json())

App.use("/api/users", userRoutes);
App.use("/api/product", productRoutes);


App.listen(port , ()=>{
    console.log("server is running on port 5000")
})