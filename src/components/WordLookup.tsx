import { useState, useEffect } from "react";
import type { DictionaryEntry } from "../types";

function WordLookup()
{
    const [input, setInput] = useState("");                        
    const [searchWord, setSearchWord] = useState("");              
    const [entry, setEntry] = useState<DictionaryEntry | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (searchWord === "") return;   

        let ignore = false;
        async function loadDefinition() {
            setIsLoading(true);
            setError(null);
            setEntry(null);
            try {
                const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`);
                if (response.status === 404) {
                    throw new Error(`"${searchWord}" isn't in the dictionary - probably not a valid guess!`);
                }
                if (!response.ok) {
                    throw new Error("The dictionary isn't responding right now. Try again in a bit.");
                }
                const data: DictionaryEntry[] = await response.json();
                if (!ignore) setEntry(data[0]);
            } catch (err) {
                if (!ignore) {
                    if (err instanceof TypeError) setError("Couldn't reach the server. Check your internet connection.");
                    else setError(err instanceof Error ? err.message : "Something went wrong.");
                }
            } finally {
                if (!ignore) setIsLoading(false);
            }
        }
        loadDefinition();
        return () => { ignore = true };
    }, [searchWord]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault();   
        const cleaned = input.trim().toLowerCase();
        if (cleaned !== "") setSearchWord(cleaned);
    }

    return (
        <div className="word-lookup">
            <h2>Is my guess a real word?</h2>
            <form onSubmit={handleSubmit}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="type a word..."
                    maxLength={15}
                />
                <button type="submit">Look up</button>
            </form>

            {isLoading && <p className="status">Searching the dictionary...</p>}
            {error && <p className="status error">{error}</p>}

            {entry && (
                <div className="lookup-result">
                    <h3>{entry.word} {entry.phonetic && <span className="phonetic">{entry.phonetic}</span>}</h3>
                    {entry.meanings.slice(0, 2).map((meaning) => (
                        <p key={meaning.partOfSpeech}>
                            <em>{meaning.partOfSpeech}</em>: {meaning.definitions[0].definition}
                        </p>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WordLookup;
