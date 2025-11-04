'use client';

import { categories } from '@/data/categories';
import { useGame } from '@/context/GameContext';
import Card from './Card';
import Button from './Button';

export default function CategorySelection() {
  const { selectCategory } = useGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-lg">
          برّة السلفة
        </h1>
        <p className="text-xl text-white/90 drop-shadow">
          Barrah Alsalfah
        </p>
        <p className="text-sm text-white/80 mt-2">
          اختر الفئة لبدء اللعبة
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-lg px-4">
        {categories.map((category) => (
          <Card
            key={category.id}
            hover
            onClick={() => selectCategory(category.id)}
            className="flex flex-col items-center justify-center min-h-[140px] cursor-pointer"
          >
            <div className="text-5xl mb-3">{category.icon}</div>
            <h3 className="text-lg font-bold text-purple-700 text-center">
              {category.nameAr}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{category.nameEn}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-white/80 text-sm">
          👥 اللاعبون: 3-8 | Players: 3-8
        </p>
      </div>
    </div>
  );
}
