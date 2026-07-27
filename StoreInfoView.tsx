import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export type SortType = 'popular' | 'price_low' | 'price_high' | 'newest';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortType: SortType;
  onSortChange: (sort: SortType) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  sortType,
  onSortChange,
}) => {
  return (
    <div className="flex items-center gap-2">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-[#8A5A3B] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="메뉴명 또는 재료 검색 (예: 소고기, 치즈, 새우)"
          className="w-full pl-9 pr-8 py-2.5 bg-white border border-[#8A5A3B]/20 rounded-xl text-xs text-[#292929] placeholder-[#292929]/40 focus:outline-none focus:border-[#214E3A] transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8A5A3B] hover:text-[#292929]"
            aria-label="검색어 지우기"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Sort Select */}
      <div className="relative">
        <select
          value={sortType}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className="appearance-none bg-white border border-[#8A5A3B]/20 rounded-xl py-2.5 pl-3 pr-7 text-xs font-semibold text-[#214E3A] focus:outline-none focus:border-[#214E3A] cursor-pointer"
        >
          <option value="popular">인기순</option>
          <option value="price_low">가격 낮은순</option>
          <option value="price_high">가격 높은순</option>
          <option value="newest">신메뉴순</option>
        </select>
        <SlidersHorizontal className="w-3.5 h-3.5 text-[#8A5A3B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
};
