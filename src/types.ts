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

export interface WordleHint {
    tier: number;      
    label: string;     
    text: string;     
    icon: string;      
}


export interface WordleAnswer {
    game: number;       
    date: string;       
    day_name: string;   
    answer: string;    
    difficulty: number;  
}

export interface WordleAnswersResponse {
    count: number;
    results: WordleAnswer[];
}

export interface WordlePuzzle {
    game: number;
    date: string;
    answer: string;
    hints: WordleHint[];
}


export interface Definition {
    definition: string;
    example?: string;        
}

export interface Meaning {
    partOfSpeech: string;    
    definitions: Definition[];
}

export interface DictionaryEntry {
    word: string;
    phonetic?: string;
    meanings: Meaning[];
}

export interface HintCardProps {
    hint: WordleHint;
    isRevealed: boolean;
    isNext: boolean;         
    onReveal: () => void;
}