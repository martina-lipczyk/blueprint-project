import { Link, Outlet } from "react-router"
function GamePage(){
    return (
        <>
            <nav className = "games-nav">
                <ul>
                    <li><Link to = "/games">All Games</Link></li>
                    <li><Link to = "arcade">Arcade</Link></li>
                    <li><Link to = "skill">Skill</Link></li>
                    <li><Link to = "simulation">Simulation</Link></li>
                    <li><Link to = "design">Design</Link></li>
                    <li><Link to = "puzzle">Puzzle</Link></li>
                    <li><Link to = "action">Action</Link></li>
                    <li><Link to = "kids">Kids</Link></li>
                    <li><Link to = "misc">Miscellaneous</Link></li>  
                </ul>
            </nav>
            <Outlet/>
        </>
    )
}

export default GamePage