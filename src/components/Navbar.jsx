import React from 'react';
import "./Navbar.css"
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='main'>
  <ul > 
    <li><Link to="/" style={{textDecoration:'none' , color:"white"}}>Home</Link> </li>
    <li> <Link to="/user" style={{textDecoration:'none' , color:"white"}}>Users</Link> </li>
    <li> <Link to="/contact" style={{textDecoration:'none' , color:"white"}}>Contact</Link> </li>
  </ul>
      
    </div>
  );
}

export default Navbar;
