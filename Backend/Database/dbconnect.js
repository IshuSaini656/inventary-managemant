import mongoose from "mongoose"

export const dbconnect = async() => {
    try{
        await mongoose.connect("mongodb+srv://ishuwork8394_db_user:yGacfoU6lS8KUg5v@cluster0.qcqiwe4.mongodb.net/Inventary?appName=Cluster0")
        console.log("Database Connecting successfully ")
    }catch(error){
        console.error("Error connecting to MongoDB" , error.message)
    }
}