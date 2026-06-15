import { useState } from 'react'
import image from'./assets/image.jpg'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/Navbar/navbar'
import Home from './component/Home'
import About from './component/about'
import Blogs from './blogs'
import Services from './component/services'
import Potfolio from './component/potfolio'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/blogs' element={<Blogs/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/potfolio' element={<Potfolio/>}/>
    </Routes>
    
    

    
    </>
    
  )
}  

export default App
