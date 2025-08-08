import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 className='bg-pink-300 p-5'>This is our react project</h1>
    <h2 className='bg-amber-500'>Please like and subscribe this vedio</h2>
    </>
  )
}

export default App
