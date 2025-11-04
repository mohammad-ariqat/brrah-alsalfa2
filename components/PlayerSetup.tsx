'use client';

import { useState } from 'react';
import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function PlayerSetup() {
  const { setupPlayers, gameState } = useGame();
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [playerNames, setPlayerNames] = useState<string[]>(['', '', '', '']);

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    const newNames = Array(count).fill('').map((_, i) => playerNames[i] || '');
    setPlayerNames(newNames);
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleStartGame = () => {
    // Filter out empty names and ensure at least 3 players
    const validNames = playerNames.filter(name => name.trim() !== '');
    
    if (validNames.length < 3) {
      alert('يجب إدخال 3 أسماء على الأقل / Minimum 3 players required');
      return;
    }

    if (validNames.length > 8) {
      alert('الحد الأقصى 8 لاعبين / Maximum 8 players');
      return;
    }

    setupPlayers(validNames);
  };

  const selectedCategory = gameState.category;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-2">
            إعداد اللاعبين
          </h2>
          <p className="text-gray-600">Player Setup</p>
          {selectedCategory && (
            <p className="text-sm text-purple-500 mt-2">
              الفئة المختارة: {selectedCategory}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-center mb-3 font-bold text-gray-700">
            عدد اللاعبين / Number of Players
          </label>
          <div className="flex justify-center gap-2 flex-wrap">
            {[3, 4, 5, 6, 7, 8].map((count) => (
              <button
                key={count}
                onClick={() => handlePlayerCountChange(count)}
                className={`w-12 h-12 rounded-lg font-bold transition-all ${
                  playerCount === count
                    ? 'bg-purple-500 text-white scale-110'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto">
          {playerNames.map((name, index) => (
            <div key={index}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                لاعب {index + 1} / Player {index + 1}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(index, e.target.value)}
                placeholder={`اسم اللاعب ${index + 1}`}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:outline-none text-center text-lg"
              />
            </div>
          ))}
        </div>

        <Button onClick={handleStartGame} fullWidth size="lg">
          ابدأ اللعبة 🎮 Start Game
        </Button>
      </Card>
    </div>
  );
}
