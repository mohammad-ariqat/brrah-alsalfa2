'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState, Player, QuestionRound } from '@/types/game';
import { saveGameState, loadGameState, clearGameState, getInitialGameState } from '@/utils/storage';
import { selectRandomClueless, selectRandomTopic, getNextQuestionRound, updatePlayersAfterRound } from '@/utils/gameLogic';
import { categories } from '@/data/categories';

interface GameContextType {
  gameState: GameState;
  selectCategory: (categoryId: string) => void;
  setupPlayers: (playerNames: string[]) => void;
  startGame: () => void;
  nextPlayer: () => void;
  nextRound: () => void;
  endGame: () => void;
  resetGame: () => void;
  getCurrentPlayer: () => Player | null;
  getQuestionerName: () => string;
  getAnswererName: () => string;
  continueToSecondRound: () => void;
  nextSecondRound: () => void;
  endGameFromSecondRound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [gameState, setGameState] = useState<GameState>(getInitialGameState());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load game state from localStorage on mount
  useEffect(() => {
    const savedState = loadGameState();
    if (savedState) {
      setGameState(savedState);
    }
    setIsLoaded(true);
  }, []);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      saveGameState(gameState);
    }
  }, [gameState, isLoaded]);

  const selectCategory = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;

    const topic = selectRandomTopic(category.topics);
    
    setGameState(prev => ({
      ...prev,
      category: categoryId,
      topic,
      gamePhase: 'setup'
    }));
  };

  const setupPlayers = (playerNames: string[]) => {
    const players: Player[] = playerNames.map((name, index) => ({
      id: `player-${index}`,
      name,
      isInformed: true, // Will be updated when game starts
      hasAsked: false,
      hasBeenAsked: false
    }));

    setGameState(prev => ({
      ...prev,
      players,
      gamePhase: 'distribution',
      currentPlayerIndex: 0
    }));
  };

  const startGame = () => {
    const cluelessId = selectRandomClueless(gameState.players);
    
    const updatedPlayers = gameState.players.map(player => ({
      ...player,
      isInformed: player.id !== cluelessId
    }));

    setGameState(prev => ({
      ...prev,
      cluelessPlayerId: cluelessId,
      players: updatedPlayers
    }));
  };

  const nextPlayer = () => {
    const nextIndex = gameState.currentPlayerIndex + 1;
    
    if (nextIndex >= gameState.players.length) {
      // All players have seen their roles, start the game
      const firstRound = getNextQuestionRound(gameState.players, []);
      
      if (firstRound) {
        const updatedPlayers = updatePlayersAfterRound(gameState.players, firstRound);
        
        setGameState(prev => ({
          ...prev,
          gamePhase: 'playing',
          currentRound: 1,
          questionRounds: [firstRound],
          players: updatedPlayers
        }));
      }
    } else {
      setGameState(prev => ({
        ...prev,
        currentPlayerIndex: nextIndex
      }));
    }
  };

  const nextRound = () => {
    const nextRoundData = getNextQuestionRound(gameState.players, gameState.questionRounds);
    
    if (!nextRoundData) {
      // No more rounds, go to voting phase
      setGameState(prev => ({
        ...prev,
        gamePhase: 'voting'
      }));
      return;
    }

    const updatedPlayers = updatePlayersAfterRound(gameState.players, nextRoundData);
    
    setGameState(prev => ({
      ...prev,
      currentRound: prev.currentRound + 1,
      questionRounds: [...prev.questionRounds, nextRoundData],
      players: updatedPlayers
    }));
  };

  const endGame = () => {
    setGameState(prev => ({
      ...prev,
      gamePhase: 'ended'
    }));
  };

  const resetGame = () => {
    clearGameState();
    setGameState(getInitialGameState());
  };

  const getCurrentPlayer = (): Player | null => {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
      return null;
    }
    return gameState.players[gameState.currentPlayerIndex];
  };

  const getQuestionerName = (): string => {
    const currentRound = gameState.questionRounds[gameState.questionRounds.length - 1];
    if (!currentRound) return '';
    
    const player = gameState.players.find(p => p.id === currentRound.questionerId);
    return player?.name || '';
  };

  const getAnswererName = (): string => {
    const currentRound = gameState.questionRounds[gameState.questionRounds.length - 1];
    if (!currentRound) return '';
    
    const player = gameState.players.find(p => p.id === currentRound.answererId);
    return player?.name || '';
  };

  const continueToSecondRound = () => {
    setGameState(prev => ({
      ...prev,
      gamePhase: 'second-round',
      isSecondRound: true,
      currentAskerIndex: 0
    }));
  };

  const nextSecondRound = () => {
    const nextIndex = gameState.currentAskerIndex + 1;
    
    if (nextIndex >= gameState.players.length) {
      // All players have asked in second round, end game
      setGameState(prev => ({
        ...prev,
        gamePhase: 'ended'
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        currentAskerIndex: nextIndex
      }));
    }
  };

  const endGameFromSecondRound = () => {
    setGameState(prev => ({
      ...prev,
      gamePhase: 'ended'
    }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        selectCategory,
        setupPlayers,
        startGame,
        nextPlayer,
        nextRound,
        endGame,
        resetGame,
        getCurrentPlayer,
        getQuestionerName,
        getAnswererName,
        continueToSecondRound,
        nextSecondRound,
        endGameFromSecondRound
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
