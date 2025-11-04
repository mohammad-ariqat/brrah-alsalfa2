'use client';

import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function SecondRound() {
  const { gameState, nextSecondRound, endGameFromSecondRound } = useGame();

  const currentAsker = gameState.players[gameState.currentAskerIndex];
  const currentRoundNumber = gameState.currentAskerIndex + 1;
  const totalPlayers = gameState.players.length;
  const progressPercentage = (currentRoundNumber / totalPlayers) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-2">
            🎮 الجولة الثانية
          </h2>
          <p className="text-gray-600">Second Round</p>
          <p className="text-sm text-purple-600 mt-2">
            السؤال {currentRoundNumber} من {totalPlayers}
          </p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>التقدم / Progress</span>
            <span>{currentRoundNumber} / {totalPlayers}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-400 rounded-lg p-6 mb-6">
          <p className="text-sm text-blue-800 mb-2 text-center">
            دور السائل / Questioner's Turn:
          </p>
          <p className="text-4xl font-bold text-blue-600 text-center mb-4">
            {currentAsker?.name} ❓
          </p>
          
          <div className="bg-white rounded-lg p-4 mt-4">
            <p className="text-sm font-bold text-gray-800 text-center mb-2">
              📢 تعليمات
            </p>
            <p className="text-sm text-gray-700 text-center">
              <strong>{currentAsker?.name}</strong> يختار أي لاعب ليسأله
            </p>
            <p className="text-xs text-gray-600 text-center mt-2">
              {currentAsker?.name} chooses any player to ask
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800 text-center">
            💬 بعد أن يسأل {currentAsker?.name} سؤاله، اضغط "التالي"
          </p>
          <p className="text-xs text-yellow-700 text-center mt-2">
            After {currentAsker?.name} asks their question, press "Next"
          </p>
        </div>

        <div className="space-y-3">
          <Button onClick={nextSecondRound} fullWidth size="lg">
            التالي ➡️ Next
          </Button>
          {currentRoundNumber >= totalPlayers && (
            <Button onClick={endGameFromSecondRound} fullWidth size="md" variant="secondary">
              إنهاء اللعبة 🏁 End Game
            </Button>
          )}
        </div>

        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <p className="text-xs text-purple-700 text-center">
            💡 نصيحة: استخدم الأسئلة لمعرفة من هو "في الظلام"
          </p>
        </div>
      </Card>
    </div>
  );
}
