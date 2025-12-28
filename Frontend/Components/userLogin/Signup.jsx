import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useProduct } from "../global/Custom_hook";



export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

    const {setUsername} = useProduct("")
  

  const isValid =
    form.name.trim() &&
    form.email.includes("@") &&
    form.phone.length === 10 &&
    form.password.length >= 6;

  const navigate = useNavigate();

  // create user account
  const createAcc = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/register",
        form
      );

      // console.log(res.data.message);

      if (res.data.success) {
        toast.success("Account created successfully")
        setUsername(res.data.value);  
        setTimeout(()=>{navigate("/dashboard");},1500)

      }
      return res.data.success;
    } catch (error) {
      toast.error(`Signup Filed! ${error.response.data.message}`)
      // console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">Sign Up</h1>
        <p className="text-center text-gray-500 mb-8">
          Create an account to become a member
        </p>

        {/* Name */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border-b border-gray-300 focus:border-black outline-none py-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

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

        {/* Phone */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter 10-digit number"
            maxLength={10}
            className="w-full border-b border-gray-300 focus:border-black outline-none py-2"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value.replace(/\D/g, ""),
              })
            }
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            placeholder="Minimum 6 characters"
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
          onClick={createAcc}
        >
          Create Account
        </button>

        {/* Login link */}
        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium cursor-pointer underline"
          >
            Login
          </Link>
        </p>

        <p className="text-xs text-gray-500 text-center mt-6">
          By signing up, you agree to our{" "}
          <span className="underline">Terms</span> &{" "}
          <span className="underline">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
