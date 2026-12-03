/*import CategoryView from "./CategoryView";

export default function AllGames() {
  return (
    <CategoryView
      category="All"
      title="WELCOME TO THE GALLERY"
      subtitle="Browse every game in the gallery"
      themeClass="garden-default"
    />
  );
} 
  // the above this isnt showing other category games currently needs to fix */
  
import { useState, useEffect } from "react";
import ThemedGameCard, { type ThemedGame } from "./ThemedGameCard";
import { themedGamesData } from "../data/ThemedGamesData";
import type { GameLists } from "../types";
import "./CategoryThemes.css";

type AnyCategory =
  | ThemedGame["category"]
  | "Puzzle"
  | "Action"
  | "Kids"
  | "Misc";

interface UnifiedGame extends Omit<ThemedGame, "category"> {
  category: AnyCategory;
  imgFile?: string;
}

export default function AllGames() {
  const [allCombinedGames, setAllCombinedGames] = useState<UnifiedGame[]>(themedGamesData);
  const [activeGame, setActiveGame] = useState<UnifiedGame | null>(null);

  useEffect(() => {
    let ignore = false;
    async function loadJsonGames() {
      try {
        const response = await fetch("/games.json");
        if (!response.ok) return;
        const data: GameLists = await response.json();

        const mapCategory = (
          list: { name: string; url: string; img: string }[] | undefined,
          cat: AnyCategory,
          fallbackEmoji: string
        ): UnifiedGame[] =>
          (list || []).map((g, idx) => ({
            id: `${cat.toLowerCase()}-${idx}-${g.name}`,
            title: g.name,
            category: cat,
            embedUrl: g.url,
            thumbnail: fallbackEmoji,
            imgFile: g.img,
            description: `Play ${g.name} in the ${cat} collection!`,
          }));

        if (!ignore) {
          const jsonGames: UnifiedGame[] = [
            ...mapCategory(data.puzzle, "Puzzle", "🧩"),
            ...mapCategory(data.action, "Action", "⚡"),
            ...mapCategory(data.kids, "Kids", "🧸"),
            ...mapCategory(data.misc, "Misc", "🎲"),
          ];
          setAllCombinedGames([...themedGamesData, ...jsonGames]);
        }
      } catch {
        // Fallback safely to themedGamesData if games.json cannot be loaded
      }
    }
    loadJsonGames();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="category-world garden-default">
      <div className="category-banner">
        <h1>WELCOME TO THE GALLERY</h1>
        <p>Browse every game across all 8 categories!</p>
      </div>

      {activeGame ? (
        <div className="category-console">
          <div className="category-console-top">
            <h3>Playing: {activeGame.title}</h3>
            <button onClick={() => setActiveGame(null)} className="category-close-btn">
              ✖ Back to All Games
            </button>
          </div>
          <iframe
            src={activeGame.embedUrl}
            title={activeGame.title}
            className="category-iframe"
            allowFullScreen
          />
          <p className="category-fallback">
            Game not loading?{" "}
            <a href={activeGame.embedUrl} target="_blank" rel="noreferrer">
              Open {activeGame.title} in a new tab ↗
            </a>
          </p>
        </div>
      ) : (
        <div className="category-grid">
          {allCombinedGames.map((game) => (
            <ThemedGameCard
              key={game.id}
              game={game as ThemedGame}
              onPlay={(selected) => setActiveGame(selected)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
