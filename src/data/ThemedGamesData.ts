import type { ThemedGame } from "../components/ThemedGameCard.tsx";

export const themedGamesData: ThemedGame[] = [
  // --- ARCADE ---
  { id: "pacman", title: "Retro Pac-Man", category: "Arcade", embedUrl: "https://www.retrogames.cc/embed/9406-pac-man-midway-1.html", thumbnail: "👾", description: "Chomp all the pellets and dodge ghosts in this neon classic." },
  { id: "tetris", title: "Pixel Tetris", category: "Arcade", embedUrl: "https://html5.gamedistribution.com/21a7a36e1f2a4b5283476bdf3c1835d2/?gd_sdk_referrer_url=https://gamedistribution.com/games/pixeltris/", thumbnail: "🧱", description: "Stack falling blocks and clear lines for a high score." },
  { id: "invaders", title: "Space Invaders", category: "Arcade", embedUrl: "https://freeinvaders.org/", thumbnail: "🛸", description: "Defend the galaxy from waves of retro pixel aliens." },
  { id: "tetris-build", title: "Tetris Trails", category: "Arcade", embedUrl: "https://html5.gamedistribution.com/a794b2bf62214a149be97cc56dbb2cf8/?gd_sdk_referrer_url=https://gamedistribution.com/games/pixel-tetrix-trails/", thumbnail: "🧱", description: "Build and fit blocks in the structures to clear them and beat the levels for a high score." },
  
  // --- SKILL / LEVEL ---
  { id: "stackfire", title: "Stack Fire Ball", category: "Skill/Level", embedUrl: "https://html5.gamedistribution.com/0ccc9c4304ad4c9788ac87ea179816f4/?gd_sdk_referrer_url=https://gamedistribution.com/games/stack-fire-ball/", thumbnail: "🔥", description: "Hold to smash through colorful platforms without hitting black blocks." },
  { id: "hextris", title: "Hextris", category: "Skill/Level", embedUrl: "https://www.kickitca-games.ucsd.edu/hextris/", thumbnail: "⬡", description: "Rotate the hexagon fast to match incoming colored bars." },

  // --- SIMULATION ---
  { id: "alchemy", title: "Little Alchemy 2", category: "Simulation", embedUrl: "https://littlealchemy2.com", thumbnail: "🧪", description: "Combine air, earth, fire, and water to craft an entire world." },
  { id: "cookie", title: "Cookie Bakery", category: "Simulation", embedUrl: "https://stormyskitten.github.io/CookieClickerUnblocked/", thumbnail: "🍪", description: "Bake cookies, upgrade grandmas, and run a sweet empire." },

  // --- DESIGN / DECORATING ---
  { id: "pixilart", title: "Pixel Art Studio", category: "Design/Decorating", embedUrl: "https://www.pixilart.com/", thumbnail: "🎨", description: "Draw cute pixel sprites, cakes, and room decor on a canvas." },
  { id: "sandspiel", title: "Sandspiel Sandbox", category: "Design/Decorating", embedUrl: "https://sandspiel.club", thumbnail: "✨", description: "Paint with pastel sands, plants, water, and sparkles." },
];
