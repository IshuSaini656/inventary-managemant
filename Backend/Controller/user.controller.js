import { users } from "../Models/user.model.js";


const addUser  = async(req,res)=>{
    try{
        const {name , phone , email , password } = req.body;
        if (!email || !password || !phone || !name) {
            return res.status(400).json({ message: "All Fields are Required" })
        }

        const existingUser = await users.findOne({
            $or: [{ email }, { phone }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email or phone already exists"
            });
        }
         await users.create({ name, phone, email, password })

        res.status(201).json({message : "user added sucessfully" , success:true , value :email})
    }
    catch(error){
        res.status(500).json({message : "Internal server error" , error:error.message})
        // console.error("unable to add user" , error.message)
    }
}


const checkUser  = async(req,res)=>{
    try{
         const {email ,password } = req.body;
         if(!email || !password){
            return res.status(400).json({message: "All Fields are Required"})
         }

        const user = await users.findOne({email})
        if(!user){
                return res.status(400).json({ message: "Invalid email or password" });
        }
        
        if(user.password != password){
            return res.status(400).json({message:"Incorrect Email or Password"})
        }

        res.status(201).json({message : "Login Successful" , success:true , value : email})
    }
    catch(error){
        res.status(500).json({message : "Internal server error" , error:error.message})
        // console.error("Unable to Login" , error.message)
    }
}



export { addUser  , checkUser }