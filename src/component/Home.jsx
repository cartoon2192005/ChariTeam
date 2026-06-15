import React from "react";
import './home.css'
import About from "./about";
import Blogs from "../blogs";
const Home =()=>{
    return(
        <>
        <center className="main">
            <h1>Lorem ipsum dolor sit amet.</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe explicabo <br />nobis beatae eius voluptatibus veritatis magnam totam
            </p>
            <button className="btn">Lern more</button>
        </center>
        <About/>
        <Blogs/>
        </>
        
    )

   
} 
export default Home;