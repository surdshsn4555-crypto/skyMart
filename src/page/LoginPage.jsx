import React from "react";
import { useNavigate } from "react-router";
import { useForm } from 'react-hook-form';
import { useContext } from "react";
import { Auth } from "../context/AuthContext";

const LoginPage = () => {

         // eslint-disable-next-line no-unused-vars
         const {registerUsers,loggedInUser,setLoggedInUser} = useContext(Auth)

          let {register,handleSubmit,reset,formState:{errors}} = useForm();
         
                 let navigate = useNavigate();
         
                 let formsubmit= (data)=>{
                 
                  // setLoggedInUser([...loggedInUser,data])
                  
                  let user = registerUsers.find((val) => {
                           return val.email === data.email && val.password === data.password;
                  });

                  if(!user){
                           alert("user not found");
                            reset();
                           return;
                  }
                  setLoggedInUser(user);
                  localStorage.setItem("loggedInUser",JSON.stringify(user));
                  alert("user loggedin sucessfully");
                  reset();
                  navigate("/main");

                  
                 }
         
  return (
   <div className="flex w-full">
        <section className="min-h-screen w-halfscreen bg-[#060606] flex items-center justify-center px-6 py-10">
      <div className="max-w-7xl w-full">

        {/* Logo */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-14 h-14 rounded-2xl bg-lime-400 flex items-center justify-center text-black text-2xl">
            ⚡
          </div>

          <h1 className="text-5xl font-bold">
            <span className="text-white">Sky</span>
            <span className="text-lime-400">Mart</span>
          </h1>
        </div>

        {/* Hero Text */}
        <p className="text-lime-400 font-bold uppercase tracking-widest text-lg mb-6">
          Welcome Back
        </p>

        <h2 className="text-6xl md:text-8xl font-extrabold text-white leading-tight">
          Shop the future.
        </h2>

        <h2 className="text-6xl md:text-8xl font-extrabold text-lime-400 mb-8">
          Today.
        </h2>

        <p className="text-gray-400 text-xl max-w-2xl leading-9">
          Thousands of products, lightning-fast delivery,
          and prices that make your wallet happy.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">

          <div className="border border-gray-700 rounded-3xl p-8 bg-[#131313] hover:border-lime-400 transition">
            <h3 className="text-5xl font-bold text-lime-400">20K+</h3>
            <p className="text-gray-300 text-2xl mt-3">
              Products
            </p>
          </div>

          <div className="border border-gray-700 rounded-3xl p-8 bg-[#131313] hover:border-lime-400 transition">
            <h3 className="text-5xl font-bold text-lime-400">50K+</h3>
            <p className="text-gray-300 text-2xl mt-3">
              Users
            </p>
          </div>

          <div className="border border-gray-700 rounded-3xl p-8 bg-[#131313] hover:border-lime-400 transition">
            <h3 className="text-5xl font-bold text-lime-400">4.9★</h3>
            <p className="text-gray-300 text-2xl mt-3">
              Rating
            </p>
          </div>

        </div>
      </div>
    </section>
     <div className="min-h-screen w-screen bg-[#060606] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-lg p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-600">Login</h1>
          <p className="text-gray-300 mt-2">Welcome back, please sign in</p>
        </div>

        {/* Form */}
        <form
         onSubmit={handleSubmit((formsubmit))}
        className="space-y-5">
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-500">
              Email
            </label>
            <input
         {...register("email",{
                  required:["email is required"]
            })}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
             {errors.email && <p className='text-red-600'>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-500">
              Password
            </label>
            <input
             {...register("password",{
                  required:["password is required"]
            })}
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            />
             {errors.password && <p className='text-red-600'>{errors.password.message}</p>}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-lime-600 hover:bg-lime-700 text-black font-semibold py-3 rounded-lg transition duration-300 cursor-pointer"
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-6 text-center text-sm text-gray-300">
          Don't have an account?{" "}
          <button
          onClick={()=>navigate("/register")}
            type="button"
            className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
          >
            Register
          </button>
        </div>
      </div>
    </div>
   </div>
  );
};

export default LoginPage;