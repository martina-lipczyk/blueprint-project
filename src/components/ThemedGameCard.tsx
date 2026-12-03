export interface ThemedGame {
  id: string;
  title: string;
  category: "Arcade" | "Skill/Level" | "Simulation" | "Design/Decorating";
  embedUrl: string;
  thumbnail: string;
  description: string;
}

interface ThemedGameCardProps {
  game: ThemedGame;
  onPlay: (game: ThemedGame) => void;
}

export default function ThemedGameCard({ game, onPlay }: ThemedGameCardProps) {
  return (
    <div className="themed-game-card">
      <div>
        <div className="themed-thumb">{game.thumbnail}</div>
        <span className="themed-badge">{game.category}</span>
        <h3>{game.title}</h3>
        <p>{game.description}</p>
      </div>
      <button onClick={() => onPlay(game)} className="themed-play-btn">
        ▶ Play Game
      </button>
    </div>
  );
}
