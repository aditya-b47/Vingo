import React, { useState } from "react";
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import { serverUrl } from "../App";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function SignIn() {
  const primaryColor = "#ff4d2d";
  const hoverColor = "#e64323";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";

  const [showpassword, setShowPassword] = useState(false);
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  const handleSignIn =async ()=>{
    setLoading(true)
    try {
      const result = await axios.post(`${serverUrl}/api/auth/signin`,{
        email,password
      },{withCredentials:true})
      dispatch(setUserData(result.data))
      setError("")
      setLoading(false)
    } catch (error) {
      console.log(error)
      setError(error?.response?.data?.message)
      setLoading(false)
    }
  }

  const handleGoogleAuth = async()=>{
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth ,provider)
      try {
        const {data} = await axios.post(`${serverUrl}/api/auth/google-auth`,{
          email:result.user.email,
        },{withCredentials:true})
        dispatch(setUserData(data))
        
      } catch (error) {
        console.log(error)
      }
    }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border-[1px]`}
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className={`text-3xl font-bold mb-2 `}
          style={{ color: primaryColor }}
        >
          Vingo
        </h1>
        <p className="text-gray-600 mb-8">
          “Sign in now — your favorite dishes await!”
        </p>

        

        {/* email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1"
          >
            Email
          </label>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none "
            placeholder="Enter Your Email"
            style={{ border: `1px solid ${borderColor}` }}
            onChange={(e)=>setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        

        {/* password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-1"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={`${showpassword ? "text" : "password"}`}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none "
              placeholder="Enter Your Password"
              style={{ border: `1px solid ${borderColor}` }}
              onChange={(e)=>setPassword(e.target.value)}
              value={password}
              required
            />
            <button
              className="absolute right-4 top-3 text-gray-500 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {!showpassword ? <IoIosEyeOff /> : <IoIosEye />}
            </button>
          </div>
        </div>

        {/* forgot Password */}

        <div className="text-right mb-3 text-[#ff4d2d] font-medium cursor-pointer" onClick={()=>navigate("/forgot-password")}>
          Forgot Password
        </div>

        
        <button className={`w-full mt-3 font-semibold  rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer `} onClick={handleSignIn} disabled={loading}>
          {loading?<ClipLoader size={20} color="#fff"/>: "Sign In" }
          
        </button>
       {error &&  <p className="text-red-500 text-center my-[10px]">*{error}</p>}

        <button className="w-full mt-3 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-400 hover:bg-gray-100" onClick={handleGoogleAuth}>
            <FcGoogle size={20} />
            <span>Sign In With Google</span>
        </button>
        <p className="text-center mt-4 cursor-pointer" onClick={()=>navigate("/signup")}>want to create a new account? <span className="text-[#ff4d2d]">Sign Up</span></p>
      </div>
    </div>
  );
}

export default SignIn;