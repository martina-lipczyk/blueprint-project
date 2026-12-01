import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Link } from "react-router"
import Kids from "./components/Kids"
import Puzzle from './components/Puzzle'

import './App.css'

function App() {
  return (
    <>
      <ul>
        <li><Link to = "/kids">Kids Games</Link></li>
        <li><Link to = "/puzzle">Puzzle Games</Link></li>
        <li><Link to = "/action">Action Games</Link></li>
        <li><Link to = "/misc">Miscellaneous</Link></li>
        <li><Link to = "/hints">Wordle Hints</Link></li>
      </ul>
    </>
  )
}

export default App
