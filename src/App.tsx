import { Link } from "react-router"
import { BrowserRouter, Routes, Route } from 'react-router'
import Arcade from './components/Arcade'
import Skill from './components/Skill'
import Simulation from './components/Simulation'
import Design from './components/Design'
import Kids from "./components/Kids"
import Puzzle from './components/Puzzle'
import Home from './components/Home'
import Hints from './components/Hints'
import Action from './components/Action'
import Misc from './components/Misc'
import AllGames from './components/AllGames'
import GamePage from './components/GamePage'

import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className = "home-nav">
          <ul>
            <li><Link to = "/">Home</Link></li>
            <li><Link to = "/games">Games</Link></li>
            <li><Link to = "/hints">Wordle Hints</Link></li>
          </ul> 
        </nav>
        

        <Routes>
          <Route index element = {<Home />}/>
          <Route path = "hints" element = {<Hints/>}/>

          <Route path = "games" element = {<GamePage/>}>
            <Route index element = {<AllGames/>}/>
            <Route path = "arcade" element = {<Arcade/>}/>
            <Route path = "skill" element = {<Skill/>}/>
            <Route path = "simulation" element = {<Simulation/>}/>
            <Route path = "design" element = {<Design/>}/>
            <Route path = "kids" element = {<Kids/>}/>
            <Route path = "puzzle" element = {<Puzzle/>}/>
            <Route path = "action" element = {<Action/>}/>
            <Route path = "misc" element = {<Misc/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
