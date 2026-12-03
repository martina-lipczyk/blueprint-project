import type { ThemedGame } from "../components/ThemedGameCard.tsx";

export const themedGamesData: ThemedGame[] = [
  // --- ARCADE ---
  { id: "pacman", title: "Retro Pac-Man", category: "Arcade", embedUrl: "https://www.retrogames.cc/arcade-games/pac-man-midway-1.html", thumbnail: "👾", description: "Chomp all the pellets and dodge ghosts in this neon classic." },
  { id: "tetris", title: "Pixel Tetris", category: "Arcade", embedUrl: "https://gamedistribution.com/games/pixel-tetrix-trails/", thumbnail: "🧱", description: "Stack falling blocks and clear lines for a high score." },
  { id: "invaders", title: "Space Invaders", category: "Arcade", embedUrl: "https://www.free80sarcade.com/spaceinvaders.php", thumbnail: "🛸", description: "Defend the galaxy from waves of retro pixel aliens." },

  // --- SKILL / LEVEL ---
  { id: "stackfire", title: "Stack Fire Ball", category: "Skill/Level", embedUrl: "https://gamedistribution.com/games/stack-fire-ball/", thumbnail: "🔥", description: "Hold to smash through colorful platforms without hitting black blocks." },
  { id: "hextris", title: "Hextris", category: "Skill/Level", embedUrl: "https://hextris.io/", thumbnail: "⬡", description: "Rotate the hexagon fast to match incoming colored bars." },

  // --- SIMULATION ---
  { id: "alchemy", title: "Little Alchemy 2", category: "Simulation", embedUrl: "https://littlealchemy2.com", thumbnail: "🧪", description: "Combine air, earth, fire, and water to craft an entire world." },
  { id: "cookie", title: "Cookie Bakery", category: "Simulation", embedUrl: "https://leafthief.itch.io/cookies-bakery", thumbnail: "🍪", description: "Bake cookies, upgrade grandmas, and run a sweet empire." },

  // --- DESIGN / DECORATING ---
  { id: "pixilart", title: "Pixel Art Studio", category: "Design/Decorating", embedUrl: "https://www.pixilart.com/", thumbnail: "🎨", description: "Draw cute pixel sprites, cakes, and room decor on a canvas." },
  { id: "sandspiel", title: "Sandspiel Sandbox", category: "Design/Decorating", embedUrl: "https://sandspiel.club", thumbnail: "✨", description: "Paint with pastel sands, plants, water, and sparkles." },
];
