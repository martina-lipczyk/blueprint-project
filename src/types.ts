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

export interface WordleToday {
    date: string;            
    puzzle_number: number;   
    editor: string;
    word_length: number;
    solution: string;
    hints: WordleHint[];
}

export interface WordleTodayResponse {
    status: string;          
    data: WordleToday;
    attribution: {
        notice: string;
        website: string;
    };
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