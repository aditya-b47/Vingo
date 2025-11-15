import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        { email },
        { withCredentials: true }
      );
      console.log(result);
      setError("")
      setStep(2);
      setLoading(false)
    } catch (error) {
      console.log(error);
      setError(error.response.data.message)
      setLoading(false)
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        { email, otp },
        { withCredentials: true }
      );
      console.log(result);
      setError("")
      setStep(3)
      setLoading(false)
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message)
      setLoading(false)
    }
  };

  const handleResetPassword = async () => {
   
    if (newPassword !== confirmPassword) {
      return null;
    }
     setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        { email , newPassword },
        { withCredentials: true }
      );
      setError("")
      console.log(result);
      navigate("/signin")
      setLoading(false)
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message)
      setLoading(false)
    }
  };

  return (
    <div className="w-full flex items-center justify-center min-h-screen p-4 bg-[#fff9f6]">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className="flex items-center gap-4 mb-4">
          <IoIosArrowRoundBack
            className="text-[#ff4d2d] hover:cursor-pointer"
            onClick={() => navigate("/signin")}
          />
          <h1 className="text-xl font-medium text-[#ff4d2d] hover:cursor-pointer">
            Forgot Password
          </h1>
        </div>
        {step == 1 && (
          <div>
            {/* email */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                Email
              </label>
              <input
                type="text"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter Your Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
            <button
              className={`w-full mt-4 font-semibold  rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer `}
              onClick={handleSendOtp}
              disabled={loading}
            >
              {loading?<ClipLoader size={20} color="#fff" />:"Send OTP"}
            </button>
            {error &&  <p className="text-red-500 text-center my-[10px]">*{error}</p>}
          </div>
        )}

        {step == 2 && (
          <div>
            {/* OTP */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                OTP
              </label>
              <input
                type="text"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter Otp"
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
              />
            </div>
            <button
              className={`w-full mt-4 font-semibold  rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer `}
              onClick={handleVerifyOtp}
              disabled={loading}
            >
              {loading?<ClipLoader size={20} color="#fff" />:"Verify OTP"}
            </button>
            {error &&  <p className="text-red-500 text-center my-[10px]">*{error}</p>}
          </div>
        )}

        {step == 3 && (
          <div>
            {/* Password Reset */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                New Password
              </label>
              <input
                type="text"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter New Password"
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
              />
            </div>
            {/* confirm Password */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                Confirm Password
              </label>
              <input
                type="text"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
              />
            </div>
            <button
              className={`w-full mt-4 font-semibold  rounded-lg px-4 py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer `}
              onClick={handleResetPassword}
              disabled={loading}
            >
              {loading?<ClipLoader size={20} color="#fff" />:"Reset Password"}
            </button>
            {error &&  <p className="text-red-500 text-center my-[10px]">*{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
