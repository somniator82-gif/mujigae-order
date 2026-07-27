import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPrice } from '../../lib/format';

interface FloatingCartBarProps {
  totalQuantity: number;
  totalPrice: number;
  onClick: () => void;
  isVisible: boolean;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({
  totalQuantity,
  totalPrice,
  onClick,
  isVisible,
}) => {
  if (!isVisible || totalQuantity <= 0) return null;

  return (
    <div className="fixed bottom-20 left-0 right-0 z-20 px-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          onClick={onClick}
          className="w-full bg-[#214E3A] hover:bg-[#1a3e2e] active:scale-[0.99] text-white py-3.5 px-5 rounded-2xl shadow-retro-lg flex items-center justify-between transition-all group min-h-[52px]"
          aria-label="장바구니 보기"
        >
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-white/90" />
              <span className="absolute -top-1.5 -right-2 bg-[#D97841] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#214E3A]">
                {totalQuantity}
              </span>
            </div>
            <span className="font-bold text-sm tracking-tight text-white/95">
              장바구니 보기
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-base tracking-tight text-[#F7F1E7]">
              {formatPrice(totalPrice)}
            </span>
            <div className="bg-white/10 p-1.5 rounded-full group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
