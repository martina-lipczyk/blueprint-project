import { useState, useEffect } from "react";
import HintCard from "./HintCard";
import WordLookup from "./WordLookup";
import type { WordleHint, WordlePuzzle, WordleAnswersResponse, DictionaryEntry } from "../types";
import "./Hints.css";


const ANSWERS_API = "https://wordlehints.co.uk/wp-json/wordlehint/v1/answers";
const DICTIONARY_API = "https://api.dictionaryapi.dev/api/v2/entries/en";


function getLocalDate(): string
{
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}

function buildHints(answer: string, definition: string | null, partOfSpeech: string | null): WordleHint[]
{
    const word = answer.toUpperCase();
    const letters = word.split("");

    const vowelCount = letters.filter((letter) => "AEIOU".includes(letter)).length;
    const hasRepeat = new Set(letters).size < letters.length;
    const first = letters[0];
    const second = letters[1];
    const last = letters[letters.length - 1];
    const blanks = "_ ".repeat(letters.length - 2).trim();

    return [
        {
            tier: 1,
            label: "Vowel Count",
            text: `The word has ${vowelCount} vowel${vowelCount === 1 ? "" : "s"} (A, E, I, O, U).` +
                  (partOfSpeech ? `\nIt's usually used as a ${partOfSpeech}.` : ""),
            icon: "1️⃣",
        },
        {
            tier: 2,
            label: "Repeated Letters",
            text: hasRepeat ? "Yes - at least one letter appears more than once." : "No - all the letters are different.",
            icon: "2️⃣",
        },
        {
            tier: 3,
            label: "First Letter",
            text: `It starts with "${first}".`,
            icon: "3️⃣",
        },
        {
            tier: 4,
            label: "Last Letter",
            text: `It ends with "${last}".\nPattern: ${first} ${blanks} ${last}`,
            icon: "4️⃣",
        },
        {
            tier: 5,
            label: "Second Letter",
            text: `The second letter is "${second}".\nPattern: ${first} ${second} ${"_ ".repeat(letters.length - 3).trim()} ${last}`,
            icon: "5️⃣",
        },
        {
            tier: 6,
            label: "Definition",
            text: definition ?? "Sorry, the dictionary doesn't have a definition for this one!",
            icon: "6️⃣",
        },
        {
            tier: 7,
            label: "Today's Answer",
            text: word,
            icon: "✅",
        },
    ];
}

function Hints()
{
    const [puzzle, setPuzzle] = useState<WordlePuzzle | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [revealedCount, setRevealedCount] = useState(0);  
    const [retry, setRetry] = useState(0);                    

    useEffect(() => {
        let ignore = false;
        async function loadPuzzle() {
            setIsLoading(true);
            setError(null);
            try {
                const today = getLocalDate();
                const response = await fetch(`${ANSWERS_API}?date=${today}`);
                if (!response.ok) throw new Error(`The answer server answered with error ${response.status}.`);
                const json: WordleAnswersResponse = await response.json();
                if (json.results.length === 0) throw new Error(`Today's Wordle (${today}) isn't available yet. Try again later!`);
                const todays = json.results[0];

                let definition: string | null = null;
                let partOfSpeech: string | null = null;
                try {
                    const dictResponse = await fetch(`${DICTIONARY_API}/${todays.answer.toLowerCase()}`);
                    if (dictResponse.ok) {
                        const entries: DictionaryEntry[] = await dictResponse.json();
                        const firstMeaning = entries[0]?.meanings[0];
                        definition = firstMeaning?.definitions[0]?.definition ?? null;
                        partOfSpeech = firstMeaning?.partOfSpeech ?? null;
                    }
                } catch {
                }

                if (!ignore) {
                    setPuzzle({
                        game: todays.game,
                        date: todays.date,
                        answer: todays.answer,
                        hints: buildHints(todays.answer, definition, partOfSpeech),
                    });
                    setRevealedCount(0);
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
        loadPuzzle();
        return () => { ignore = true };
    }, [retry]);

    return (
        <div className="hints-container">
            <div className="hints-head">
                <h1>Wordle Hints</h1>
                {puzzle && (
                    <p>Puzzle #{puzzle.game} &middot; {puzzle.date} &middot; {puzzle.answer.length} letters</p>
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
                Answers from <a href="https://wordlehints.co.uk" target="_blank" rel="noopener">WordleHints.co.uk</a>
                {" "}&middot; Definitions from <a href="https://dictionaryapi.dev" target="_blank" rel="noopener">Free Dictionary API</a>
            </p>
        </div>
    );
}

export default Hints;