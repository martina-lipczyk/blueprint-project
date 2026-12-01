import type { gameProps } from "../types"

function GameCard({url, isShown, isLoaded, img, onClick, onLoad}: gameProps)
{
    return (
        <>
            {isShown? (
                <>
                {!isLoaded && <h2>Loading...</h2>}
                <iframe src = {url} onLoad = {onLoad}/> 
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