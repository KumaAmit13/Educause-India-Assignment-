import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Settings from './pages/Settings'
import { Outlet } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='h-screen m-0 w-[375px] border-1 flex justify-center bg-[#F7F8F9] border-gray-300 '>
        <Outlet />
      </div>
    </>
  )
}

export default App
