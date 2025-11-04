'use client';

import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function VotingScreen() {
  const { continueToSecondRound, endGame } = useGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-4">
      <Card className="w-full max-w-lg">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">🗳️</div>
          <h2 className="text-3xl font-bold text-purple-700 mb-2">
            وقت التصويت!
          </h2>
          <p className="text-xl text-gray-600">Voting Time!</p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-blue-800 mb-3 text-center">
            📢 تعليمات التصويت
          </h3>
          <div className="space-y-3 text-sm text-blue-700">
            <p>✅ ناقشوا مع بعض من تعتقدون أنه "في الظلام"</p>
            <p>✅ صوتوا بشكل شفهي (ليس عبر التطبيق)</p>
            <p>✅ اختاروا اللاعب الذي تشكون فيه</p>
          </div>
          
          <div className="mt-4 pt-4 border-t-2 border-blue-300">
            <p className="text-xs text-blue-600 text-center">
              Discuss together who you think is "Clueless" and vote verbally
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800 text-center font-medium">
            💡 بعد التصويت، اختاروا:
          </p>
          <p className="text-xs text-yellow-700 text-center mt-2">
            After voting, choose to continue or end the game
          </p>
        </div>

        <div className="space-y-3">
          <Button onClick={continueToSecondRound} fullWidth size="lg">
            جولة ثانية 🔄 Second Round
          </Button>
          <Button onClick={endGame} fullWidth size="md" variant="secondary">
            إنهاء اللعبة 🏁 End Game
          </Button>
        </div>

        <div className="mt-6 p-4 bg-purple-50 rounded-lg">
          <p className="text-xs text-purple-700 text-center">
            💡 في الجولة الثانية: كل لاعب سيختار شخصًا ليسأله
          </p>
          <p className="text-xs text-purple-600 text-center mt-1">
            In second round: Each player will choose who to ask
          </p>
        </div>
      </Card>
    </div>
  );
}
