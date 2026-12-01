import { useState, useEffect } from "react";
import HintCard from "./HintCard";
import WordLookup from "./WordLookup";
import type { WordleToday, WordleTodayResponse } from "../types";
import "./Hints.css";

const WORDLE_API = "https://wordlehintstoday.org/api/v1/wordle/today";

function Hints()
{
    const [puzzle, setPuzzle] = useState<WordleToday | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [revealedCount, setRevealedCount] = useState(0);   
    const [retry, setRetry] = useState(0);                    

    useEffect(() => {
        let ignore = false;
        async function loadHints() {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(WORDLE_API);
                if (!response.ok) throw new Error(`The hint server answered with error ${response.status}.`);
                const json: WordleTodayResponse = await response.json();
                if (json.status !== "success") throw new Error("The hint server didn't send today's puzzle.");
                if (!ignore) {
                    const sortedHints = [...json.data.hints].sort((a, b) => a.tier - b.tier);
                    setPuzzle({ ...json.data, hints: sortedHints });
                }
            } catch (err) {
                if (!ignore) {
                    if (err instanceof TypeError) setError("Couldn't reach the server. Check your internet connection.");
                    else setError(err instanceof Error ? err.message : "Couldn't load hints.");
                }
            } finally {
                if (!ignore) setIsLoading(false);
            }
        }
        loadHints();
        return () => { ignore = true };
    }, [retry]);

    return (
        <div className="hints-container">
            <div className="hints-head">
                <h1>Wordle Hints</h1>
                {puzzle && (
                    <p>Puzzle #{puzzle.puzzle_number} &middot; {puzzle.date} &middot; {puzzle.word_length} letters</p>
                )}
                <p className="hints-intro">Stuck? Flip one hint at a time - they start vague and get more specific. The last one is the answer!</p>
            </div>

            {isLoading && (
                <div className="hints-status">
                    <div className="pixel-spinner" />
                    <p>Loading today's hints...</p>
                </div>
            )}

            {error && !isLoading && (
                <div className="hints-status error">
                    <p>Oops! {error}</p>
                    <button onClick={() => setRetry(retry + 1)}>Try again</button>
                </div>
            )}

            {puzzle && !isLoading && (
                <>
                    <div className="hint-progress">
                        {revealedCount} / {puzzle.hints.length} hints revealed
                        {revealedCount > 0 && (
                            <button className="reset-btn" onClick={() => setRevealedCount(0)}>Hide all</button>
                        )}
                    </div>

                    <div className="hint-list">
                        {puzzle.hints.map((hint, index) => (
                            <HintCard
                                key={hint.tier}
                                hint={hint}
                                isRevealed={index < revealedCount}
                                isNext={index === revealedCount}
                                onReveal={() => setRevealedCount(revealedCount + 1)}
                            />
                        ))}
                    </div>
                </>
            )}

            <WordLookup />

            <p className="credit">
                Hints powered by <a href="https://wordlehintstoday.org" target="_blank" rel="noopener">Wordle Hints Today</a>
                {" "}&middot; Definitions from <a href="https://dictionaryapi.dev" target="_blank" rel="noopener">Free Dictionary API</a>
            </p>
        </div>
    );
}

export default Hints;
