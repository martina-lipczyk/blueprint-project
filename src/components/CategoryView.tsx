import { useState } from "react";
import ThemedGameCard, { type ThemedGame } from "./ThemedGameCard";
import { themedGamesData } from "../data/ThemedGamesData";
import "./CategoryThemes.css";

interface CategoryViewProps {
  category: ThemedGame["category"] | "All";
  title: string;
  subtitle: string;
  themeClass: string;
  decorations?: string[];
}

export default function CategoryView({
  category,
  title,
  subtitle,
  themeClass,
  decorations,
}: CategoryViewProps) {
  const [activeGame, setActiveGame] = useState<ThemedGame | null>(null);

  const games =
    category === "All"
      ? themedGamesData
      : themedGamesData.filter((g) => g.category === category);

  return (
    <div className={`category-world ${themeClass}`}>
      {decorations && (
        <div className="category-decos" aria-hidden="true">
          {decorations.map((item, i) => (
            <span key={i} className={`c-deco c-deco-${i}`}>{item}</span>
          ))}
        </div>
      )}

      <div className="category-banner">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {activeGame ? (
        <div className="category-console">
          <div className="category-console-top">
            <h3>Playing: {activeGame.title}</h3>
            <button onClick={() => setActiveGame(null)} className="category-close-btn">
              ✖ Back to Games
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
          {games.map((game) => (
            <ThemedGameCard key={game.id} game={game} onPlay={setActiveGame} />
          ))}
        </div>
      )}
    </div>
  );
}
