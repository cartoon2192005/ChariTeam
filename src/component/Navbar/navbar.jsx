import React from "react";
import './navbar.css'
import { Link } from 'react-router-dom';
import About from "../about";
const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <h1>ChariTeem</h1>
                <ul className="list">
                    
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about" >About</Link></li>
                    <li><Link to="/blogs" >blogs</Link></li>
                    <li><Link to="/services" >Services</Link></li>
                    <li><Link to="/potfolio" >Potfolio</Link></li>
                </ul>
                <button className="btns">Contact us</button>
            </nav>
            
</>
            )
}
            export default Navbar;