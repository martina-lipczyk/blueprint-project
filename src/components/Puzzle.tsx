import { useState, useEffect } from "react"
import GameCard from "./GameCard"
import type { Game } from "../types";
import type { GameLists } from "../types";


function Puzzle(){
    const [gameShown, setGameShown] = useState(0);
    const [isLoaded, setIsLoaded] = useState(0);
    const [gameList, setGameList] = useState<Game[] | null>(null);

    // fetches the puzzle game data from games.json
    useEffect(()=>{
        let ignore = false;
        async function loadData(){
            try {
                let response = await fetch("/games.json");
                if (!response.ok) {throw new Error("error loading data")}
                if (!ignore){
                    let allGames:GameLists = await response.json();
                    setGameList(allGames.puzzle);
                }
            } catch (error) {
                console.log(error);
            }
        }
        loadData();
        // cleanup function
        return ()=> {ignore = true}
    }, [])

    function handleClick(index:number)
    {
        // set isLoaded to 0 so that the previous game that was loaded and displayed shrinks down first before other one is loaded
        setIsLoaded(0);
        if (gameShown === 2)
        {
            setGameShown(1);
        }
        else if (gameShown === 1)
        {
            setGameShown(2);
        }
        else { // if none of the games is shown (user just came to page)
            setGameShown(index);
        }
    }

    // gameList.indexOf(game) + 1 : indexing starts at 0, so adding 1 makes sure the onclick function and state variable function like they're supposed to
    return (
        <>
        <div className = "puzzle games-container">
            <div className = "puzzle head"><h1>Puzzle Games</h1></div>
            {gameList?.map((game) => (
                <div key = {game.name} className = {`puzzle game ${isLoaded === (gameList.indexOf(game) + 1) ? 'open' : ''}`}>
                    <h2>{game.name}</h2>
                    <GameCard url = {game.url} isShown = {gameShown === (gameList.indexOf(game) + 1)} isLoaded = {isLoaded === (gameList.indexOf(game) + 1)} onClick = {()=> handleClick(gameList.indexOf(game) + 1)} img = {game.img} onLoad = {() => setIsLoaded(gameList.indexOf(game) + 1)}/>
                </div>
            ))}
        </div>
        </>
    )
}

export default Puzzle