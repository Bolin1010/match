
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface CardType {
  id: string;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: CardType[];
  moves: number;
  matches: number;
  timer: number;
  status: 'idle' | 'playing' | 'won';
  difficulty: Difficulty;
}

export interface DifficultyConfig {
  gridSize: number;
  pairs: number;
  columns: string;
}
