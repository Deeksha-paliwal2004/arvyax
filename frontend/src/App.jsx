import { useState } from 'react'
 
import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Sessions from './pages/Sessions'
import Sessions_Editor from './pages/Sessions_Editor'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Login/></> 
     },
     {
      path: "/home",
      element: <><Navbar/><Home/> </> 
     },
     
     {
      path: "/dashboard",
      element: <><Navbar/><Dashboard/></>
     },
     {
      path: "/my_session",
      element: <><Navbar/><Sessions/></>
     },
    //  {
    //   path: "/my_session/:username",
    //   element: <><Navbar/><User/></>
    //  },
     {
      path: "/edit_session",
      element: <><Navbar/><Sessions_Editor/></>
     }
])

  return (
    <>
       <RouterProvider router={router}/>
    </>
  )
} 

export default App
