
import React from 'react'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import { BrowserRouter, Routes, Route , Link } from 'react-router-dom'

const ParentRouting = () => {
  return (
    <div>
        <BrowserRouter>
        <div><Link to="/home">Home</Link></div>
        <div><Link to="/abouttttt">About</Link></div>
        <div><Link to="/contact">Contact</Link></div>
        <Routes>
            <Route path ="/home" element={<Home/>}/>
            <Route path ="/abouttttt" element={<About/>}/>
            <Route path ="/contact" element={<Contact/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default ParentRouting
