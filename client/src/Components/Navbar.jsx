import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./Navbar.css"
import { UserContext } from './Context';

const Navbar = () => {
 const { user ,setUser} = useContext(UserContext);
 const logout=()=>{
  var data=fetch("http://localhost:5000/api/user/logout");
  setUser(null);
  useNavigate("/");
 }
  return (
     <ul>
       <li> <a href="/">Home</a></li>
       <li> <a href="/profile">Profile</a></li>
      {!user ? 
      <>
      <li> <a href="/login" >Login</a></li>
      <li> <a href="/register">Register</a></li></>
    : (<li onClick={logout}> <a href='#'>Logout</a> </li>)}
    </ul>
  )
}

export default Navbar