'use client';

import { useEffect } from 'react';
import { useGame } from '@/context/GameContext';
import CategorySelection from '@/components/CategorySelection';
import PlayerSetup from '@/components/PlayerSetup';
import RoleDistribution from '@/components/RoleDistribution';
import GamePlay from '@/components/GamePlay';
import VotingScreen from '@/components/VotingScreen';
import SecondRound from '@/components/SecondRound';
import GameEnd from '@/components/GameEnd';

export default function Home() {
  const { gameState, startGame } = useGame();

  useEffect(() => {
    // Initialize clueless player when entering distribution phase
    if (gameState.gamePhase === 'distribution' && !gameState.cluelessPlayerId) {
      startGame();
    }
  }, [gameState.gamePhase, gameState.cluelessPlayerId, startGame]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 p-4">
      <div className="max-w-md mx-auto">
        {gameState.gamePhase === 'category' && <CategorySelection />}
        {gameState.gamePhase === 'setup' && <PlayerSetup />}
        {gameState.gamePhase === 'distribution' && <RoleDistribution />}
        {gameState.gamePhase === 'playing' && <GamePlay />}
        {gameState.gamePhase === 'voting' && <VotingScreen />}
        {gameState.gamePhase === 'second-round' && <SecondRound />}
        {gameState.gamePhase === 'ended' && <GameEnd />}
      </div>
    </main>
  );
}
