import React from "react";
import Nav from "./Nav";
import { useSelector } from "react-redux";
import { FaUtensils } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function OwnerDashboard() {
  const { myShopData } = useSelector((state) => state.owner);
  const navigate = useNavigate()

  const navigation = ()=>{
    navigate('/create-edit-shop')
  }
  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-[#fff9f6]">
      <Nav />
      {!myShopData && (
        <div className="flex justify-center items-center p-4 sm:p-6">
          <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex flex-col items-center text-center">
              <FaUtensils className="text-[#ff4d2d] w-16 h-16 sm:w-20 sm:h-20 mb-4" />
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Add Your Restaurant and Start Serving Today!
              </h2>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">
                Showcase your menu, manage orders easily, and grow your business with us.
              </p>
              <button className="text-[#ff4d2d] px-5 sm:px-6 py-2 rounded-full font-medium shadow-md bg-[#ff4d2d]/10 hover:shadow-lg hover:bg-[#ff4d2d]/20 transition cursor-pointer" onClick={navigation}>
                Get Started
              </button>
            </div>
          </div>
        </div> 
      )}
    </div>
  );
}

export default OwnerDashboard;
