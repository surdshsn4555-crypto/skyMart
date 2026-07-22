import React, { useEffect, useState } from 'react'
import UserCard from '../Component/Usercard';
import { axiosInstance } from '../config/axiosInstance';

const UserPage = () => {

  const [userData , setUserData] = useState([]);
  const [isLoading ,setIsLoading] = useState(true);

let getUserData = async() => {
  try{
    let res = await axiosInstance.get("/users")
    console.log(res);
    setIsLoading(false);
    setUserData(res.data);
    

  }catch(error){
    console.log("error in user api", error);
    
  }
}
useEffect(() => {
 getUserData();
}, []);

if(isLoading) return <h1 className='text-3xl font-bold'>Loading users</h1>

  return (
    <div className='grid grid-cols-4 m-5'>
     {
      userData.map((val) => (
      <UserCard  key={val.id} user={val}/>))
     }
    </div>
  )
}

export default UserPage
