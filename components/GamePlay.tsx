'use client';

import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function GamePlay() {
  const { gameState, getQuestionerName, getAnswererName, nextRound, endGame } = useGame();

  const questionerName = getQuestionerName();
  const answererName = getAnswererName();
  const totalPlayers = gameState.players.length;
  const currentRound = gameState.currentRound;

  const playersWhoAsked = gameState.players.filter(p => p.hasAsked).length;
  const progressPercentage = (playersWhoAsked / totalPlayers) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-2">
            🎮 جولة {currentRound}
          </h2>
          <p className="text-gray-600">Round {currentRound}</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>التقدم / Progress</span>
            <span>{playersWhoAsked} / {totalPlayers}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="space-y-6 mb-6">
          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-6">
            <p className="text-sm text-blue-800 mb-2">السائل / Questioner:</p>
            <p className="text-3xl font-bold text-blue-600 text-center">
              {questionerName} ❓
            </p>
          </div>

          <div className="text-center text-2xl">
            ⬇️
          </div>

          <div className="bg-green-50 border-2 border-green-400 rounded-lg p-6">
            <p className="text-sm text-green-800 mb-2">المجيب / Answerer:</p>
            <p className="text-3xl font-bold text-green-600 text-center">
              {answererName} 💬
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800 text-center">
            <strong>{questionerName}</strong> يسأل <strong>{answererName}</strong> سؤال عن الموضوع
          </p>
          <p className="text-xs text-yellow-700 text-center mt-2">
            {questionerName} asks {answererName} a question about the topic
          </p>
        </div>

        <div className="space-y-3">
          <Button onClick={nextRound} fullWidth size="lg">
            الجولة التالية ➡️ Next Round
          </Button>
          <Button onClick={endGame} fullWidth size="md" variant="secondary">
            إنهاء اللعبة 🏁 End Game
          </Button>
        </div>

        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <p className="text-xs text-purple-700 text-center">
            💡 نصيحة: حاول معرفة من هو "في الظلام" من خلال الأسئلة والأجوبة
          </p>
        </div>
      </Card>
    </div>
  );
}
