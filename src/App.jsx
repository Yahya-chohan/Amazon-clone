import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home'
import About from './pages/About'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path ="/" element ={<Home/>}    />
 
 </Routes>
     <Footer/>
    </>
  )
}

export default App
