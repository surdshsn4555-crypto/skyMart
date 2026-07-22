import React, { useContext } from 'react'
import { Navigate, NavLink } from "react-router";
import { Auth } from '../context/AuthContext';

const Navbar = () => {
         const {setLoggedInUser} = useContext(Auth)
  return (
      <div className="flex justify-between bg-white text-black rounded mb-5 p-5 item-center ">
      {/* left */}
      <div className="flex">
        <p>⚡</p>
        <p className='font-bold text-2xl'>sky</p>
        <p className='font-bold text-2xl text-lime-300'>Mart</p>
      </div>
      {/* middle */}
      <div className="flex gap-5 ">
        <NavLink 
       className={({isActive}) => isActive ? " font-extrabold text-red-500 border-gray-500 border-b" : "text-black boder-b border-gray-500"}end 
       
        to={"/main"}>Home</NavLink>
      
        <NavLink 
               className={({isActive}) => isActive ? " font-extrabold text-red-500  border-gray-500 border-b" : "text-black boder-b border-gray-500 "}
        to={"/main/products"}>Product</NavLink>
        <NavLink 
               className={({isActive}) => isActive ? " font-extrabold text-red-500  border-gray-500 border-b" : "text-black boder-b border-gray-500"}
        to={"/main/about"}>About</NavLink>
        <NavLink 
               className={({isActive}) => isActive ? " font-extrabold text-red-500  border-gray-500 border-b" : "text-black boder-b border-gray-500"}
        to={"/main/addcart"}>Addcart</NavLink>
      </div>
       
      {/* right */}
      <div className="flex gap-5">
        <button 
          onClick={() =>{
          localStorage.removeItem("loggedinUser")
          setLoggedInUser(null);
         //  return <Navigate to={"/"} />;
          }} className='bg-lime-600  hover:bg-lime-800 h-8 w-24 rounded  cursor-pointer'>logout</button>
        
      </div>
    </div>
  )
}

export default Navbar
