import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast  from "react-hot-toast"
import { useProduct } from "../global/Custom_hook";


export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const {setUsername} = useProduct()

  const isValid = form.email.includes("@") && form.password.length >= 6;

  const navigate = useNavigate();

  // Login account
  const LoginAcc = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        form
      );

      // console.log(res.data.message);
      
      if (res.data.success) {
        toast.success("Login successfully")
        setUsername(res.data.value)
        setTimeout(()=>{navigate("/dashboard");},1000)
        
      }
      
    } catch (error) {
      // console.log(error.response.data);
      toast.error(`Login Failed! ${error.response.data.message}`)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">Login</h1>
        <p className="text-center text-gray-500 mb-8">Login to your account</p>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border-b border-gray-300 focus:border-black outline-none py-2"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border-b border-gray-300 focus:border-black outline-none py-2"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {/* Button */}
        <button
          disabled={!isValid}
          className={`w-full rounded-full py-3 font-medium transition
          ${
            isValid
              ? "bg-black text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          onClick={LoginAcc}
        >
          Login
        </button>

        {/* Signup link */}
        <p className="text-sm text-center text-gray-600 mt-4">
          Don’t have an account?{" "}
          <Link
            to="/"
            className="text-black font-medium cursor-pointer underline"
          >
            Sign up
          </Link>
        </p>
      </div> 
    </div>
  );
}
