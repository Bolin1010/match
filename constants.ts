
import { Difficulty, DifficultyConfig } from './types';

export const FOOD_EMOJIS = [
  '🍕', '🍔', '🍣', '🍦', '🍩', '🥑', '🌮', '🍓',
  '🥐', '🍟', '🍳', '🍉', '🍒', '🍍', '🍇', '🥦',
  '🥨', '🥯', '🥞', '🍱', '🍤', '🍙', '🥟', '🍜'
];

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    gridSize: 4,
    pairs: 2,
    columns: 'grid-cols-2',
  },
  medium: {
    gridSize: 16,
    pairs: 8,
    columns: 'grid-cols-4',
  },
  hard: {
    gridSize: 36,
    pairs: 18,
    columns: 'grid-cols-6',
  }
};
