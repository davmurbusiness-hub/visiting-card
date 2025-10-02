import { useState } from 'react'
import './styles/App.css'
import HelloPage from "./pages/HelloPage.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <HelloPage/>
  )
}

export default App
