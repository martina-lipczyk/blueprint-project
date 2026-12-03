import { useState, useEffect } from "react"
import { Link } from "react-router"
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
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

function NavigationHeader() {
  const [isScrolled, setsScrolled] = useState<boolean>(false);
  const location = useLocation();
  const HomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      //setsScrolled(window.scrollY > 90);
      if (window.scrollY > 40) {
        setsScrolled(true);
      } else if (window.scrollY < 10) {
        setsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const collapsed = !HomePage || isScrolled;

  return (
    <div className={HomePage ? "hero-spacer" : ""}>
      <header className={`site-header ${collapsed ? "collapsed" : "expanded"}`}>
        <div className="brand-banner">
          {!collapsed && <span className="hero-sparkle left">✦ ✧</span>}
          <Link to="/" className="brand-title">
            GAMING GALLERY
          </Link>
          {!collapsed && <span className="hero-sparkle right">✦ ✧</span>}
        </div>

        <nav className="home-nav">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to = "/games">Games</Link></li>
            <li><Link to = "/hints">Wordle Hints</Link></li>
          </ul>
        </nav>
      </header>
    </div>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        {/*<nav className = "home-nav">
          <ul>
            <li><Link to = "/">Home</Link></li>
            <li><Link to = "/games">Games</Link></li>
            <li><Link to = "/hints">Wordle Hints</Link></li>
          </ul> 
        </nav>*/}
        <NavigationHeader />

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
