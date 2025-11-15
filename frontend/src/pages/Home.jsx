import React from 'react'
import { useSelector } from 'react-redux'
import UserDashboard from '../components/UserDashboard'
import OwnerDashboard from '../components/OwnerDashboard'
import DeliveryBoy from '../components/DeliveryBoy'
import Nav from '../components/Nav'
function Home() {
  const {user} = useSelector(state=>state.user.userData)  
  return (
    <div className='w-[100vw] min-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]'>
      <Nav/>
      {user.role=="user" && <UserDashboard/> }
      {user.role=='owner' && <OwnerDashboard/>}
      {user.role=='deliverboy' && <DeliveryBoy/> }
    </div>
  )
}

export default Home
