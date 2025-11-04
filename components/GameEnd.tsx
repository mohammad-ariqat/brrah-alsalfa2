'use client';

import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function GameEnd() {
  const { resetGame } = useGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-4xl font-bold text-purple-700 mb-2">
            انتهت اللعبة!
          </h2>
          <p className="text-xl text-gray-600">Game Over!</p>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-400 rounded-lg p-8 mb-6">
          <div className="text-center">
            <div className="text-5xl mb-4">🏆</div>
            <p className="text-lg text-purple-800 font-bold mb-2">
              عمل رائع جميعاً!
            </p>
            <p className="text-md text-purple-700">
              Great job everyone!
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-blue-800 mb-2">
              🎭 أعلنوا النتائج شفهياً
            </p>
            <p className="text-xs text-blue-700">
              Announce the results verbally among yourselves
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-6">
          <div className="text-center">
            <p className="text-sm text-yellow-800 font-medium mb-2">
              💬 ناقشوا اللعبة
            </p>
            <p className="text-xs text-yellow-700 mb-3">
              Discuss how the game went
            </p>
            <ul className="text-xs text-yellow-700 space-y-1 text-right">
              <li>• من كان الأفضل في التمثيل؟</li>
              <li>• ما هي اللحظات المضحكة؟</li>
              <li>• هل كانت الأسئلة ذكية؟</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <Button onClick={resetGame} fullWidth size="lg">
            لعبة جديدة 🎮 New Game
          </Button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            شكراً لك على اللعب! 🎉
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Thanks for playing!
          </p>
        </div>
      </Card>
    </div>
  );
}
