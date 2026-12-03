import { useState, useEffect } from "react"
import GameCard from "./GameCard";
import type { Game } from "../types";
import type { GameLists } from "../types";

function Kids()
{
    const [gameShown, setGameShown] = useState(0);
    const [isLoaded, setIsLoaded] = useState(0);
    const [gameList, setGameList] = useState<Game[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    // fetches the kids game data from games.json
    useEffect(()=>{
        let ignore = false;
        async function loadData(){
            try {
                let response = await fetch("/games.json");
                if (!response.ok) {throw new Error("error loading data")}
                if (!ignore){
                    let allGames:GameLists = await response.json();
                    setGameList(allGames.kids);
                }
            } catch (error: any) {
                setError(error);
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
        setGameShown(index);
    }

    // when the user clicks play, handleClick is called - sets IsLoaded to 0 so previous game closes/shrinks, 
    // sets gameShown to whatever game was previously hidden and components rerender
    // previous game's isShown is now true so instead of a button, an iframe loads instead
    // with the iframe's onLoad method, setIsLoaded is called to game's index (1 or 2) and components are rerendered
    // because isLoaded is now equal to the new game's index, class "open" is now added to the classes of the game's div
    // new height and width of game container is the auto height and width after displaying game and game container
    // transitions into new height -- transition only works when the className is changed while the content loads

    return (
        <>
        <div className = "kids games-container">
            <div className = "kids head">
                <h1>🧸 Kids Games</h1>
                <p>fun, kid friendly games - that include some of your favorite characters!</p>
            </div>
            {error ? <div className = "game"> {error} </div>
                : gameList?.map((game) => (
                <div key = {game.name} className = {`kids game ${isLoaded === (gameList.indexOf(game) + 1) ? 'open' : ''} ${isLoaded === 0 && gameShown === (gameList.indexOf(game) + 1) ? 'loading' : ''}`}>
                    <h2>{game.name}</h2>
                    <GameCard url = {game.url} isShown = {gameShown === (gameList.indexOf(game) + 1)} isLoaded = {isLoaded === (gameList.indexOf(game) + 1)} onClick = {()=> handleClick(gameList.indexOf(game) + 1)} img = {game.img} onLoad = {() => setIsLoaded(gameList.indexOf(game) + 1)}/>
                </div>
            ))}
        </div>
        </>
    )
}

export default Kids