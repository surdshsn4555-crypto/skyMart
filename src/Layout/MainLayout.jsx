import React from 'react'
import Navbar from '../Component/Navbar'
import { Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div className='w-full p-2'>
      <Navbar/>

      <div className='w-full'>
        <Outlet/>
      </div>
      
    </div>
  )
}

export default MainLayout
