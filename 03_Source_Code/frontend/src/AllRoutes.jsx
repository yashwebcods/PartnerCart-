import React from 'react'
import Hero from './pages/Hero'
import { Route, Routes } from 'react-router-dom'
import AboutUs from './pages/AboutUs'
import Offerings from './pages/Offerings'
import Testimonials from './pages/Testimonials'
import Pricing from './pages/Pricing'
import Blog from './pages/Blog'
import Careers from './pages/Careers'
import Login from './pages/Login'

export default function AllRoutes() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Hero/>}/>
            <Route path='/about' element={<AboutUs/>}/>
            <Route path='/offerings' element={<Offerings/>}/>
            <Route path='/testimonials' element={<Testimonials/>}/>
            <Route path='/pricing' element={<Pricing/>}/>
            <Route path='/blog' element={<Blog/>}/>
            <Route path='/careers' element={<Careers/>}/>
            <Route path='/login' element={<Login/>}/>
        </Routes>
    </div>
  )
}
