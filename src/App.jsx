import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { CalculatorComponents } from './components/CalculatorComponents'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CalculatorComponents/>
    </>
  )
}

export default App
