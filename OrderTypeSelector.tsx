import React from 'react';
import { Home, UtensilsCrossed, ClipboardList, Store } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  activeOrderCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onNavigate,
  activeOrderCount = 0,
}) => {
  const navItems = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'menu', label: '메뉴', icon: UtensilsCrossed },
    {
      id: 'order-lookup',
      label: '주문조회',
      icon: ClipboardList,
      badge: activeOrderCount > 0 ? activeOrderCount : undefined,
    },
    { id: 'store', label: '매장정보', icon: Store },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#F7F1E7] border-t border-[#8A5A3B]/20 shadow-lg">
      <div className="max-w-md mx-auto grid grid-cols-4 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 relative min-h-[48px] transition-colors ${
                isActive ? 'text-[#214E3A]' : 'text-[#292929]/60 hover:text-[#8A5A3B]'
              }`}
              aria-label={item.label}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {item.badge && (
                  <span className="absolute -top-1.5 -right-2.5 bg-[#D97841] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-[#F7F1E7]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] font-medium ${isActive ? 'font-bold text-[#214E3A]' : ''}`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-[#214E3A] rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
