import React from 'react'
import { NavLink } from 'react-router-dom'
 

const Navbar = () => {
  return (
    <div>
         <nav>
          <NavLink to="/home"> Home </NavLink>
          <NavLink to="/dashboard">  Dashboard </NavLink>
          <NavLink to="/my_session"> My Sessions </NavLink>
          <NavLink to="/edit_session"> Session Editor </NavLink>
          <NavLink to="/"> Login/Register </NavLink>
         </nav>
    </div>
  )
}

export default Navbar
