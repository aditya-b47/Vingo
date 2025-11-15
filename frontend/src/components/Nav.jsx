import React, { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { FiShoppingCart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import { TbReceiptRupee } from "react-icons/tb";

function Nav() {
  const { user } = useSelector((state) => state.user.userData); // user from redux store
  const {myShopData} = useSelector(state => state.owner)
  const { city } = useSelector((state) => state.user); // city from redux store
  const [showInfo, setShowInfo] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const dispatch = useDispatch();

  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/signout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null)); // remove user from redux store
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-[80px] flex items-center justify-between md:justify-center gap-[30px] px-[20px] fixed top-0 z-[9999] bg-[#fff9f6] overflow-visible">
      {/* for small device showsearch */}
      {showSearch && user.role == "user" && (
        <div className="md:w-[70%] h-[10%] bg-white shadow-xl rounded-lg items-center gap-[20px] flex fixed top-[10%] left-[5%] md:hidden">
          {/* Left side for city ! truncate is used to hide the overflow of text*/}
          <div className="flex items-center w-[30%] overflow-hidden gap-2.5 px-2.5 border-r-[2px] border-gray-400">
            <FaLocationDot size={25} className="text-[#ff4d2d]" />
            <div className="w-[80%] truncate text-gray-600">{city}</div>
          </div>
          {/* seach bar ke andar searchbar */}
          <div className="w-[80%] flex items-center gap-2.5 px-2.5">
            <IoIosSearch size={25} className="text-[#ff4d2d]" />
            <input
              type="text"
              placeholder="Search Delicious Food..."
              className="px-2.5 text-gray-700 outline-0 w-full"
            />
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2 text-[#ff4d2d]">Vingo</h1>
      {/* search Bar */}
      {user.role == "user" && (
        <div className="md:w-[60%] lg:w-[40%] h-[70%] bg-white shadow-xl rounded-lg items-center gap-[20px] hidden md:flex">
          {/* Left side for city ! truncate is used to hide the overflow of text*/}
          <div className="flex items-center w-[30%] overflow-hidden gap-2.5 px-2.5 border-r-[2px] border-gray-400">
            <FaLocationDot size={25} className="text-[#ff4d2d]" />
            <div className="w-[80%] truncate text-gray-600">{city}</div>
          </div>
          {/* seach bar ke andar searchbar */}
          <div className="w-[80%] flex items-center gap-2.5 px-2.5">
            <IoIosSearch size={25} className="text-[#ff4d2d]" />
            <input
              type="text"
              placeholder="Search Delicious Food..."
              className="px-2.5 text-gray-700 outline-0 w-full"
            />
          </div>
        </div>
      )}

      {/* search bar for mobile phones it is a pop up search bar */}

      <div className="flex items-center gap-4">
        {user.role == "user" &&
          (showSearch ? (
            <RxCross2
              size={25}
              className="text-[#ff4d2d] md:hidden"
              onClick={() => setShowSearch(false)}
            />
          ) : (
            <IoIosSearch
              size={25}
              className="text-[#ff4d2d] md:hidden"
              onClick={() => setShowSearch(true)}
            />
          ))}

        {user.role == "owner" ? (
          <>
          {myShopData && <><button className="hidden md:flex items-center gap-1 p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d] hover:shadow-lg hover:bg-[#ff4d2d]/20 transition font-medium">
              <FaPlus size={20} />
              <span>Add Food Item</span>
            </button>

            {/* for small devices  */}
            <button className="md:hidden flex items-center gap-1 p-2 cursor-pointer rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d] hover:shadow-lg hover:bg-[#ff4d2d]/20 transition">
              <FaPlus size={20} />
            </button></>}
            
            {/* for larger devices my orders */}
            <div className="hidden md:flex items-center gap-2 cursor-pointer rounded-lg relative px-3 py-1 bg-[#ff4d2d]/10 text-[#ff4d2d] hover:shadow-lg hover:bg-[#ff4d2d]/20 transition font-medium">
              <TbReceiptRupee size={20}/>
              <span>My Orders</span>
              <span className=" absolute -right-2 -top-2 text-sm font-bold  text-white bg-[#ff4d2d] rounded-full px-[6px] py-[1px]">0</span>
            </div>

            {/* for small devices my orders */}
            <div className="md:hidden flex items-center gap-2 cursor-pointer rounded-lg relative px-3 py-1 bg-[#ff4d2d]/10 text-[#ff4d2d] hover:shadow-lg hover:bg-[#ff4d2d]/20 transition font-medium">
              <TbReceiptRupee size={20}/>
              <span className="absolute -right-2 -top-2 text-sm font-bold  text-white bg-[#ff4d2d] rounded-full px-[6px] py-[1px]">0</span>
            </div>
          </>
        ) : (
          <>
            {/* Cart vala area */}
            {user.role == "user" && (
              <div className="relative cursor-pointer">
                <FiShoppingCart size={20} className="text-[#ff4d2d]" />
                <span className="absolute right-[-9px] top-[-12px] text-[#ff4d2d]">
                  0
                </span>
              </div>
            )}
            {/* My Order button */}

            <button className="hidden md:block px-3 py-1 rounded-lg bg-[#ff4d2d]/10 text-[#ff4d2d] text-sm font-medium hover:shadow-lg hover:bg-[#ff4d2d]/20 transition cursor-pointer">
              My Order
            </button>
          </>
        )}

        <div
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[#ff4d2d] text-white text-[14px] font-semibold shadow-xl cursor-pointer transition "
          onClick={() => setShowInfo((prev) => !prev)}  // prev means previous state of showInfo variable which is false initially so on clicking it will become true and vice versa 
        >
          {user?.fullName?.charAt(0) || ""}
        </div>
        {/* pop up for name sign icon*/}
        {showInfo && (
          <div className="fixed top-[80px] right-[10px] md:right-[10%] lg:right-[25%] w-[180px] bg-white shadow-2xl rounded-xl p-[20px] flex flex-col gap-2.5 z-[9999]">
            <div className="font-semibold textx-[17px]">{user.fullName}</div>
            <div className="text-[#ff4d2d] font-semibold cursor-pointer md:hidden">
              My Order
            </div>
            <div
              className="text-[#ff4d2d] font-semibold cursor-pointer"
              onClick={handleLogOut}
            >
              Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Nav;
