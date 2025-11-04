import { GameState } from '@/types/game';

const STORAGE_KEY = 'barrah-alsalfah-game-state';

export const saveGameState = (state: GameState): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }
};

export const loadGameState = (): GameState | null => {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load game state:', error);
    }
  }
  return null;
};

export const clearGameState = (): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear game state:', error);
    }
  }
};

export const getInitialGameState = (): GameState => {
  return {
    category: null,
    topic: null,
    players: [],
    cluelessPlayerId: null,
    currentRound: 0,
    questionRounds: [],
    gamePhase: 'category',
    currentPlayerIndex: 0,
    isSecondRound: false,
    currentAskerIndex: 0
  };
};
