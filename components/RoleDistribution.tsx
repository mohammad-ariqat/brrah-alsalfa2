'use client';

import { useState } from 'react';
import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function RoleDistribution() {
  const { gameState, getCurrentPlayer, nextPlayer } = useGame();
  const [showRole, setShowRole] = useState(false);
  const currentPlayer = getCurrentPlayer();

  if (!currentPlayer) {
    // All players have seen their roles
    return null;
  }

  const handleShowRole = () => {
    setShowRole(true);
  };

  const handleNext = () => {
    setShowRole(false);
    nextPlayer();
  };

  const isInformed = currentPlayer.isInformed;
  const isLastPlayer = gameState.currentPlayerIndex === gameState.players.length - 1;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      {!showRole ? (
        <Card className="w-full max-w-lg text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">📱</div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">
              سلم الهاتف إلى
            </h2>
            <h3 className="text-4xl font-bold text-pink-600 mb-4">
              {currentPlayer.name}
            </h3>
            <p className="text-gray-600">
              Hand the phone to {currentPlayer.name}
            </p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800 font-medium">
              ⚠️ تأكد أن لا أحد يرى الشاشة غيرك
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Make sure nobody else can see the screen
            </p>
          </div>

          <Button onClick={handleShowRole} fullWidth size="lg">
            أنا جاهز 👍 I'm Ready
          </Button>
        </Card>
      ) : (
        <Card className="w-full max-w-lg text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">
              {isInformed ? '🎯' : '❓'}
            </div>
            <h2 className="text-3xl font-bold mb-4" style={{
              color: isInformed ? '#10b981' : '#ef4444'
            }}>
              {isInformed ? 'مُطّلع' : 'في الظلام'}
            </h2>
            <p className="text-gray-600 mb-4">
              {isInformed ? 'Informed' : 'Clueless'}
            </p>
          </div>

          {isInformed ? (
            <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6 mb-6">
              <p className="text-sm text-green-800 font-medium mb-3">
                الموضوع هو:
              </p>
              <p className="text-3xl font-bold text-green-600 mb-2">
                {gameState.topic}
              </p>
              <p className="text-xs text-green-700 mt-3">
                حاول معرفة من هو الشخص "في الظلام"
              </p>
              <p className="text-xs text-green-700">
                Try to figure out who is "Clueless"
              </p>
            </div>
          ) : (
            <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6 mb-6">
              <p className="text-sm text-red-800 font-medium mb-2">
                أنت لا تعرف الموضوع!
              </p>
              <p className="text-xs text-red-700 mb-3">
                You don't know the topic!
              </p>
              <p className="text-xs text-red-700">
                حاول معرفة الموضوع من النقاش دون أن يكتشفوك
              </p>
              <p className="text-xs text-red-700 mt-2">
                Try to figure out the topic without being caught
              </p>
            </div>
          )}

          <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4 mb-6">
            <p className="text-sm text-purple-800">
              🤫 لا تُظهر الشاشة لأحد
            </p>
            <p className="text-xs text-purple-700 mt-1">
              Don't show the screen to anyone
            </p>
          </div>

          <Button onClick={handleNext} fullWidth size="lg">
            {isLastPlayer ? 'ابدأ اللعب 🎮 Start Playing' : 'التالي ➡️ Next'}
          </Button>
        </Card>
      )}
    </div>
  );
}
