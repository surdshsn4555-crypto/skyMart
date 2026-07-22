import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../Layout/AuthLayout";
import LoginPage from "../page/LoginPage";
import RegisterPage from "../page/RegisterPage";
import MainLayout from "../Layout/MainLayout";
import Protectedroutes from "./Protectedroutes";
import PublicRoutes from "./PublicRoutes";
import HomePage from "../page/HomePage";
import UserPage from "../page/UserPage";
import ProductPage from "../page/ProductPage";
import AboutPage from "../page/AboutPage";
import Addcart from "../page/Addcart";


const AppRoutes = () => {

      let router = createBrowserRouter([
        {
         path:"/",
         element:<PublicRoutes/>,
         children:[
             {
                  path:"",
                  element:<AuthLayout/>,
                  children:[
                           {
                                    path:"",
                                    element:<LoginPage/>,
                           },
                            {
                                    path:"register",
                                    element:<RegisterPage/>,
                           },
                  ],
         },
         ]

        },
         {
            path:"/main",
            element:<Protectedroutes/>,
            children:[
                  {
                           path:"",
                           element:<MainLayout/>,
                           children:[
                              {
                                 path:"",
                                 element:<HomePage/>,
                              },
                              {
                                 path:"users",
                                 element:<UserPage/>,
                              },
                              {
                                 path:"products",
                                 element:<ProductPage/>,
                              },
                              {
                                 path:"about",
                                 element:<AboutPage/>,
                              },
                               {
                                 path:"addcart",
                                 element:<Addcart/>,
                              },
                           ],
                  },
            ],

         },
      ]);   
  return <RouterProvider router={router} />;
};

export default AppRoutes;
