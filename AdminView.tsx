import React from 'react';
import { Clock, Plus } from 'lucide-react';
import { MenuItem } from '../../types/menu';
import { Badge } from '../common/Badge';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { formatPrice } from '../../lib/format';

interface MenuCardProps {
  menu: MenuItem;
  onSelect: (menu: MenuItem) => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({ menu, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(menu)}
      className={`bg-white rounded-2xl border border-[#8A5A3B]/15 overflow-hidden shadow-retro hover:border-[#214E3A] cursor-pointer transition-all active:scale-[0.99] flex flex-col justify-between ${
        menu.isSoldOut ? 'opacity-70' : ''
      }`}
    >
      <div className="flex p-3.5 gap-3.5">
        {/* Thumbnail */}
        <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
          <ImageWithFallback
            src={menu.image}
            alt={menu.name}
            className="w-full h-full object-cover"
          />
          {menu.isSoldOut && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs flex items-center justify-center">
              <span className="text-[10px] font-bold text-white bg-stone-800 px-2 py-0.5 rounded-sm">
                품절
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <h3 className="font-bold text-sm text-[#292929] truncate">
                {menu.name}
              </h3>
              {menu.badges && menu.badges.map((b) => <Badge key={b} type={b} />)}
            </div>

            <p className="text-[10px] text-[#8A5A3B] font-medium truncate mb-1">
              {menu.englishName}
            </p>

            <p className="text-[11px] text-[#292929]/70 line-clamp-2 leading-snug">
              {menu.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#8A5A3B]/10 mt-1">
            <span className="font-bold text-sm text-[#214E3A]">
              {formatPrice(menu.price)}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#292929]/60 flex items-center gap-0.5">
                <Clock className="w-3 h-3 text-[#8A5A3B]" />
                {menu.preparationTime}분
              </span>
              <button
                type="button"
                className="bg-[#214E3A] hover:bg-[#1a3e2e] text-white p-1.5 rounded-lg flex items-center justify-center shadow-xs transition-transform active:scale-90"
                aria-label={`${menu.name} 옵션 선택 및 담기`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
