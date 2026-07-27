import React from 'react';
import { CategoryType } from '../../types/menu';

interface CategoryBarProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  categoryCounts: Record<CategoryType, number>;
}

export const CATEGORIES: { id: CategoryType; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'burger', label: '수제버거' },
  { id: 'pasta', label: '파스타' },
  { id: 'sando', label: '산도빵' },
  { id: 'side', label: '사이드메뉴' },
  { id: 'drink', label: '음료' },
];

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}) => {
  return (
    <div className="overflow-x-auto no-scrollbar py-2 -mx-4 px-4 sticky top-14 bg-[#F7F1E7]/95 backdrop-blur-xs z-20 border-b border-[#8A5A3B]/10">
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 min-h-[40px] select-none ${
                isSelected
                  ? 'bg-[#214E3A] text-white shadow-sm scale-[1.02]'
                  : 'bg-white text-[#292929] hover:bg-[#8A5A3B]/10 border border-[#8A5A3B]/15'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-[#8A5A3B]/10 text-[#8A5A3B]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
