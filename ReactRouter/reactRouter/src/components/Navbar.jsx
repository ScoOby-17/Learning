import React from 'react'
import logo from '../assets/react.png'
import {NavLink , useNavigate} from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate() // for redirect to one path to another path

  return (
    <div className='navbar'>
        <img src={logo} alt="" width="50px"/>
        <ul>
            <NavLink to='/'><li>Home</li></NavLink>
            <NavLink to='/products'><li>Products</li></NavLink>
            <NavLink to='/about'><li>About</li></NavLink>
            <NavLink to='/contact'><li>Contact</li></NavLink>
            <NavLink to='/jobs'><li>Jobs</li></NavLink>
        </ul>
        <button onClick={()=>{navigate('/contact' , {replace:true})}}>Get Start</button>
    </div>
  )
}

export default Navbar