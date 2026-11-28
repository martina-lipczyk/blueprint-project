export interface Game {
    name: string;
    url: string;
    img: string;
}

export interface GameLists {
    puzzle: Game[];
    action: Game[];
    kids: Game[];
    misc: Game[];
}

export interface gameProps {
    url: string,
    isShown: boolean,
    isLoaded: boolean,
    img: string;
    onClick: () => void,
    onLoad: () => void,
}
