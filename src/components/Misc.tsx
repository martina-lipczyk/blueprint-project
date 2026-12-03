import { useState, useEffect } from "react";
import GameCard from "./GameCard";
import type { Game } from "../types";
import type { GameLists } from "../types";

function Misc()
{
    const [gameShown, setGameShown] = useState(0);
    const [isLoaded, setIsLoaded] = useState(0);
    const [gameList, setGameList] = useState<Game[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    // fetches the misc game data from games.json
    useEffect(()=>{
        let ignore = false;
        async function loadData(){
            try {
                let response = await fetch("/games.json");
                if (!response.ok) {throw new Error("error loading data")}
                if (!ignore){
                    let allGames:GameLists = await response.json();
                    setGameList(allGames.misc);
                }
            } catch (error: any) {
                setError(error);
            }
        }
        loadData();
        // cleanup function
        return ()=> {ignore = true}
    }, [])

    // index is game (either the first game(1) or the second game(2))
    function handleClick(index:number)
    {
        // set isLoaded to 0 so that the previous game that was loaded and displayed shrinks down first before other one is loaded
        setIsLoaded(0);
        setGameShown(index);
        
    }

    //gameList.indexOf(game) + 1 : indexing starts at 0, so adding 1 makes sure the onclick function and state variable function like they're supposed to
    return (
        <>
        <div className = "misc games-container">
            <div className = "misc head">
                <h1>🎲 Miscellaneous</h1>
                <p>Random Games to turn your brain off!</p>
            </div>
            {error ? <div className = "game"> {error} </div>
                : gameList?.map((game) => (
                <div key = {game.name} className = {`misc game ${isLoaded === (gameList.indexOf(game) + 1) ? 'open' : ''} ${isLoaded === 0 && gameShown === (gameList.indexOf(game) + 1) ? 'loading' : ''}`}>
                    <h2>{game.name}</h2>
                    <GameCard url = {game.url} isShown = {gameShown === (gameList.indexOf(game) + 1)} isLoaded = {isLoaded === (gameList.indexOf(game) + 1)} onClick = {()=> handleClick(gameList.indexOf(game) + 1)} img = {game.img} onLoad = {() => setIsLoaded(gameList.indexOf(game) + 1)}/>
                </div>
            ))}
        </div>
        </>
    )
}

export default Misc