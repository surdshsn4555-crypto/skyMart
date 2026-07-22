import React from 'react'

const Addcart = () => {
  return (
    <div className='h-screen w-full bg-gray-900'>
      <div className='h-60 w-full bg-gray-700 rounded-4xl mt-10 flex '>
        <img className='h-50 w-90 bg-gray-500 rounded-3xl m-30 mt-5 ' src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" alt="" />
        <div className='mt-5'>
          <p className='text-white font-bold text-2xl'>Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</p>
          <p className='text-white font-bold'>Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your</p>
         <div className='flex gap-20'> <p className='bg-lime-400 h-10 w-20 p-2 rounded-xl mt-5 font-bold'>$109.95</p>
          <p className='bg-lime-400 mt-5 h-10 w-20 p-2 rounded-xl font-bold '>⭐(120)</p></div>
          <button className='bg-lime-600 font-semibold text-2xl h-12 w-36 mt-5 rounded-xl p-1'>Order Now</button>

        </div>
      </div>
      
    </div>
  )
}

export default Addcart
