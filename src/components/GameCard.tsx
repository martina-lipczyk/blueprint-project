import type { gameProps } from "../types"

function GameCard({url, isShown, isLoaded, img, onClick, onLoad}: gameProps)
{
    return (
        <>
            {isShown? (
                <>
                <iframe src = {url} scrolling = "no" onLoad = {onLoad}/> 
                {!isLoaded && <h2>Loading...</h2>}
                </>
            )
            : <>
                <img src = {`/${img}`}/>
                <button onClick = {onClick} >Play</button>
            </>
            }
        </>
    )
}

export default GameCard