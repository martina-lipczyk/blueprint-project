import { useState, useEffect } from "react"
import GameCard from "./GameCard";
import type { Game } from "../types";
import type { GameLists } from "../types";

function Kids()
{
    const [gameShown, setGameShown] = useState(0);
    const [isLoaded, setIsLoaded] = useState(0);
    const [gameList, setGameList] = useState<Game[] | null>(null);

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
            <div className = "kids head"><h1>Kids Games</h1></div>
            <div className = {`kids game ${isLoaded === 1? 'open' : ''}`}>
                <h2>Disney Memory Game</h2>
                <GameCard url = "https://memory-card-psi-nine.vercel.app/" isShown = {gameShown === 1} onClick = {()=> handleClick(1)} isLoaded = {isLoaded === 1} img = "disneyMemory.png" onLoad ={() => setIsLoaded(1)}/>
            </div> 
            <div className = {`kids game ${isLoaded === 2? 'open' : ''}`}>
                <h2>Cross The Road</h2>
                <GameCard url = "https://www.onlinegames.io/games/2023/unity/cross-the-road/index.html" isShown = {gameShown === 2} isLoaded = {isLoaded === 2} onClick = {()=> handleClick(2)} img = "crossRoad.png" onLoad ={() => setIsLoaded(2)}/>
            </div> 
        </div>
        </>
    )
}

export default Kids