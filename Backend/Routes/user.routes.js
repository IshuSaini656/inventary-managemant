import express from "express"
import { addUser, checkUser } from "../Controller/user.controller.js"

const userRoutes = express.Router()

userRoutes.post("/register", addUser)

userRoutes.post("/login", checkUser)


export default userRoutes