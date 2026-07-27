import React from 'react';
import { BadgeType } from '../../types/menu';

interface BadgeProps {
  type: BadgeType | string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, className = '' }) => {
  switch (type) {
    case 'popular':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#D97841] text-white shadow-xs ${className}`}
        >
          인기
        </span>
      );
    case 'representative':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#214E3A] text-white shadow-xs ${className}`}
        >
          대표
        </span>
      );
    case 'new':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#8A5A3B] text-white shadow-xs ${className}`}
        >
          신메뉴
        </span>
      );
    case 'spicy':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-700 text-white shadow-xs ${className}`}
        >
          🌶️ 매콤
        </span>
      );
    case 'soldout':
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-stone-700 text-white ${className}`}
        >
          품절
        </span>
      );
    default:
      return (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#8A5A3B]/10 text-[#8A5A3B] ${className}`}
        >
          {type}
        </span>
      );
  }
};
