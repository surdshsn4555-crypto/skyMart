import React from 'react'

const AboutPage = () => {
  return (
        <div className='bg-black text-gray-400 h-screen w-full'>
      {/* //upperpart */}
      <div className='ml-76 p-5 mb-8'>
        {/* <div className='ml-75'><img src="" alt="img" /></div> */}
      <div className='flex ml-35 mt-4 gap-3'>
        <h1 className=' font-bold text-5xl '>About</h1>
        <h1 className='font-bold text-5xl text-lime-300'>SkyMart</h1>
      </div>
      <div className='mt-5 mr-10'>
        <p className='text-xl'>SkyMart is a next-generation e-commerce platform built to make online</p>
        <p className='text-xl ml-28'> shopping fast, fair, and enjoyable — for everyone.</p>
      </div>
      </div>
      {/* //upperdown part-1 */}

      <div className='h-45 max-w-fit mt-10 flex gap-4 ml-32'>
        <div className='border-2 border-solid p-3 rounded-xl h-fit items-center w-60 ml- '>
          {/* <p className='font-black text-2xl ml-18'>Rating</p> */}
          <p className='font-black text-2xl ml-20'>4.9</p>
          <p className='ml-20'>Rating</p>
        </div>
        <div className='border-2 border-solid p-3 rounded-xl h-fit items-center w-60 ml- '>
          {/* <p className='font-black text-2xl ml-20'>User</p> */}
          <p className='font-black text-2xl ml-20'>22.4K+</p>
          <p className='ml-20'>user</p>
        </div>
        <div className='border-2 border-solid p-3 rounded-xl h-fit items-center w-60 ml- '>
           {/* <p className='font-black text-2xl ml-18'>Product</p> */}
          <p className='font-black text-2xl ml-20'>80K+</p>
          <p className='ml-20'>product</p>
        </div>
        <div className='border-2 border-solid p-3 rounded-xl h-fit items-center w-60 ml- '>
           {/* <p className='font-black text-2xl ml-18'>Delivery</p> */}
          <p className='font-black text-2xl ml-20'>99.9</p>
          <p className='ml-20'>delivery</p>
        </div>
      </div>

      {/* upper part-2 */}
      <div className='h-80 w-full bg-black '>
           <div className='h-75 max-w-fit border-2 border-solid p-7 rounded-xl ml-30' >
        <p className='font-bold text-2xl mt-5'>Our Story</p>
        <p className='mt-5 text-l'>SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow e-commerce experiences. We asked ourselves:</p>
        <p className='text-l'>what if shopping online was actually enjoyable?</p>
        <p className='mt-5 text-l'>Three years later, SkyMart serves over 50,000 customers across the country. We stock electronics, fashion, jewelry, and everyday</p>
        <p className='text-l'>essentials — all at prices that don't require a second mortgage.</p>
        <p  className='mt-5 text-l'>We're still the same team at heart: obsessed with speed, transparency, and making you feel good about every purchase you make here.</p>

      </div>

      </div>


      {/* middle part-3 */}
      <div className='h-80 w-full bg-black'>
        <div className='ml-120'>
          <p className='font-black text-2xl'>What We Stand For</p>
        </div>
        {/* card large */}
        <div>
          {/* card 1st line */}
          <div className='flex gap-4 ml-30 mt-5'>
            {/* 1stcard */}
            <div className='border-2 border-solid h-30 w-124 rounded-xl flex '>
              <div className='ml-5 mt-5'><img src="" alt="img" /></div>
              <div className='ml-5 mt-5'>
                <p className='font-bold text-xl'>Trust</p>
              <p>Every product is verified for quality and authenticity <br /> before listing.</p>

              </div>
            </div>
            {/* 2ndcard */}
          <div className='border-2 border-solid h-30 w-124 rounded-xl flex'>
            <div className='ml-5 mt-5'><img src="" alt="img" /></div>
              <div className='ml-5 mt-5'>
                <p className='font-bold text-xl'>Speed</p>
              <p>We obsess over delivery times so your orders arrive <br />when promised</p>

              </div>

          </div>
          </div>
          {/* card 2nd line */}
          <div>
            <div className='flex gap-4 ml-30 mt-5'>
              {/* 3rdcard */}
            <div className='border-2 border-solid h-30 w-124 rounded-xl flex'>
              <div className='ml-5 mt-5'><img src="" alt="img" /></div>
              <div className='ml-5 mt-5'>
                <p className='font-bold text-xl'>Community</p>
              <p>Built around real customer feedback, not just business <br /> metrics.</p>

              </div>
            </div>
            {/* card4th */}
          <div className='border-2 border-solid h-30 w-124 rounded-xl flex'>
            <div className='ml-5 mt-5'><img src="" alt="img" /></div>
              <div className='ml-5 mt-5'>
                <p className='font-bold text-xl'>Quality</p>
              <p>We curate the best — no filler, no junk, just great <br /> products.</p>

              </div>
          </div>
          </div>
          </div>
        </div>
      </div>

      {/* middle part-4 */}

      

      <div className='h-60 bg-black '>
        <div className='ml-125 '>
          <p className='font-extrabold text-2xl'>Meet the Team</p>
        </div>


        {/* card */}

        <div className='flex gap-12 ml-30'>
          {/* card-1 */}
          <div className='border-2 border-solid h-36 w-54 rounded-xl mt-10 '>
          
           <div className='boder-2 boder-solid h-10 w-10 text-black ml-20 rounded-xl mt-5 bg-lime-300'>
            <p className='font-bold text-2xl ml-3'>A</p>
            </div>
            <p className='font-bold text-l ml-15 mt-2'>Aryan Shah</p>
            <p className=' ml-12 mt-0.5'>Founder & CEO</p>
          </div>
          {/* card-2 */}
          <div className='border-2 border-solid h-36 w-54 rounded-xl mt-10'>
             <div className='boder-2 boder-solid h-10 w-10 text-white ml-20 rounded-xl mt-5 bg-blue-600'>
            <p className='font-bold text-2xl ml-3.5'>P</p>
            </div>
             <p className='font-bold text-l ml-15 mt-2'>Priya Mehta</p>
            <p className=' ml-12 mt-0.5'>Head of Product</p>
          </div>
          {/* card-3 */}
          <div className='border-2 border-solid h-36 w-54 rounded-xl mt-10'>
            <div className='boder-2 boder-solid h-10 w-10 text-white ml-20 rounded-xl mt-5 bg-green-600'>
            <p className='font-bold text-2xl ml-3'>R</p>
            </div>
            <p className='font-bold text-l ml-13 mt-2'>Rohan Verma</p>
            <p className=' ml-13 mt-0.5'>Lead Engineer</p>
          </div>
           {/* card-4 */}
          <div className='border-2 border-solid h-36 w-54 rounded-xl mt-10'>
            <div className='boder-2 boder-solid h-10 w-10 text-white ml-20 rounded-xl mt-5 bg-red-500'>
            <p className='font-bold text-2xl ml-3.5 mt-5'>S</p>
            </div>
            <p className='font-bold text-l ml-13 mt-2'>Sneha Kapoor</p>
            <p className=' ml-13 mt-0.5'>Design Director</p>
          </div>
        </div>
      </div>

      {/* bottom part */}

      <div className='h-50 w-full bg-black'>
        <div className='border border-solid h-45 w-250 rounded-xl ml-30'>
          <div className='ml-75 mt-5'>
            <p className='font-bold text-3xl ml-15'>Ready to shop?</p>
          <p className='mt-5'>Explore thousands of products at unbeatable prices.</p>
          <button className='bg-lime-400 text-black font-black text-xl rounded-xl ml-10 mt-5 h-10  w-70'>Browse Products <img src="" alt="" /></button>
          </div>
        </div>

      </div>

      {/* footer */}

      <div className='h-30 w-full bg-black'>
        <div className='border border-solid '></div>
        <div className= 'mt-5'>
          <p className='ml-140 font-bold text-xl text-lime-400'>SkyMart</p>
        <p className='ml-100 mt-5 font-light text-sm text-gray-600'>© 2025 SkyMart • Built with React + Redux + TanStack Query</p>
        </div>
      </div>
   
    </div>
  )
}

export default AboutPage
