import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import Course from './Components/Course'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <Navbar></Navbar>
    <Home></Home>
    <About></About>
    <Contact></Contact>
    <Course></Course>

    </div>
    
  )
}

export default App
