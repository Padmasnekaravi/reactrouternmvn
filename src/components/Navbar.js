import { NavLink } from "react-router-dom";
import React from 'react'
import "../App.css"
//.dot file kull..oru folder kulla inoru folder
const Navbar = () => {
  return (
    <>
<nav>
      <NavLink id="n1" to="/">Home</NavLink>
      <NavLink  id="n1"to="/DataInsert">Datainsert</NavLink>
      <NavLink id="n1" to="/ContactUs">Contactus</NavLink>
      <NavLink id="n1" to="/Help">Help</NavLink>
      <NavLink  id="n1" to="View">View</NavLink>
   </nav>   
    </>
  )
}

export default Navbar
