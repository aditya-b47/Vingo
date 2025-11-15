import axios from "axios";
import React, { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setCity, setUserData } from "../redux/userSlice";

function useGetCity() {
  const dispatch = useDispatch();
  const apiKey = import.meta.env.VITE_GEOAPIKEY
  const {userData} = useSelector(state=>state.user)
 useEffect(()=>{
  navigator.geolocation.getCurrentPosition(async(position)=>{    // It uses the Geolocation API to get the user's current location (latitude and longitude).
    console.log(position)
    const latitude = position.coords.latitude
    const longitude = position.coords.longitude
    // now we will use an api to convert lat and long to city name
    // we use a website called geopify to get city name from lat and long
    const result = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${apiKey}`)
    //console.log(result.data.results[0].state)  // it will give us the city name
    dispatch(setCity(result?.data?.results[0].state)); // we will store the city name in redux store
  })
 },[userData])
}

export default useGetCity;
