import React from 'react'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white px-6 py-8">
      <div className="max-w-7xl mx-auto">

        {/* Hero */}
        <div className="grid lg:grid-cols-3 gap-8 border border-gray-800 rounded-3xl p-8 bg-[#121212]">

          {/* Left */}
          <div className="lg:col-span-2 flex flex-col justify-center">

            <p className="uppercase text-lime-400 text-sm font-semibold mb-5">
              Good Morning 👋
            </p>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
              Welcome back,
            </h1>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-lime-400 mb-6">
              Flower Shop
            </h1>

            <p className="text-gray-400 max-w-2xl text-lg leading-8">
              Discover today's picks — hand-curated products across
              electronics, fashion, and more.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">
              <button className="bg-lime-400 hover:bg-lime-500 text-black font-bold px-8 py-4 rounded-xl">
                Shop Now →
              </button>

              <button className="border border-gray-700 hover:border-lime-400 hover:text-lime-400 px-8 py-4 rounded-xl font-semibold transition">
                View All Products
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6 justify-center">

            <div className="bg-lime-900/30 border border-lime-700 rounded-3xl p-10 text-center">
              <h2 className="text-5xl font-bold text-lime-400">20+</h2>
              <p className="text-gray-300 mt-2">
                Products Available
              </p>
            </div>

            <div className="bg-[#181818] border border-gray-700 rounded-3xl p-10 text-center">
              <h2 className="text-5xl font-bold">Free</h2>
              <p className="text-gray-400 mt-2">
                Delivery on ₹999+
              </p>
            </div>

          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          <div className="bg-[#151515] border border-gray-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-lime-500/20 flex items-center justify-center text-2xl">
              📦
            </div>

            <div>
              <h3 className="text-3xl font-bold">0</h3>
              <p className="font-semibold">Cart Items</p>
              <span className="text-gray-500 text-sm">
                In your bag
              </span>
            </div>
          </div>

          <div className="bg-[#151515] border border-gray-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center text-2xl">
              📈
            </div>

            <div>
              <h3 className="text-3xl font-bold">$0.00</h3>
              <p className="font-semibold">Cart Value</p>
              <span className="text-gray-500 text-sm">
                Ready to checkout
              </span>
            </div>
          </div>

          <div className="bg-[#151515] border border-gray-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-yellow-500/20 flex items-center justify-center text-2xl">
              ⭐
            </div>

            <div>
              <h3 className="text-3xl font-bold">5</h3>
              <p className="font-semibold">Top Products</p>
              <span className="text-gray-500 text-sm">
                Highly rated
              </span>
            </div>
          </div>

          <div className="bg-[#151515] border border-gray-800 rounded-2xl p-6 flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl">
              🏷️
            </div>

            <div>
              <h3 className="text-3xl font-bold">6</h3>
              <p className="font-semibold">Categories</p>
              <span className="text-gray-500 text-sm">
                To explore
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
    
  );
};


export default HomePage




