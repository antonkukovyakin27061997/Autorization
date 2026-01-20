import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import Register from './components/Register'
import {link, useNavigate} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  const navigate = useNavigate();
  return (
<>
  <h2>Главная страница</h2>
  <nav>
    <Link to='/'>Главная</Link>
    <Link to='/register'>Регистрация</Link>
  </nav>
</>
  )
}

export default App
