import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AllRoutes from './AllRoutes'
import Header from './component/Header'
import Footer from './component/Footer'

function App() {

  return (
    <>
    <Header/>
    <AllRoutes/>
    <Footer/>
    </>
  )
}

export default App
