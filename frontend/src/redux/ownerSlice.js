import { createSlice } from "@reduxjs/toolkit";

const ownerSlice = createSlice({
  name: "user",
  initialState:{
    myShopData:null,
    
  },
  reducers:{
    setMyShopData:(state,action)=>{
      state.myShopData = action.payload  // payload is a fancy name of data
  }}
})
export const {setMyShopData} = ownerSlice.actions
export default ownerSlice.reducer