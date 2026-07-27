import React from 'react';
import { ArrowLeft, ShieldCheck, Phone, MapPin } from 'lucide-react';
import { StoreInfo } from '../../types/store';

interface HeaderProps {
  storeInfo: StoreInfo;
  activeTab: string;
  onNavigate: (tab: string) => void;
  canGoBack?: boolean;
  onBack?: () => void;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({
  storeInfo,
  activeTab,
  onNavigate,
  canGoBack,
  onBack,
  title,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F7F1E7]/95 backdrop-blur-md border-b border-[#8A5A3B]/15 transition-all">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        {canGoBack ? (
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-full text-[#292929] hover:bg-[#8A5A3B]/10 active:scale-95 transition-all flex items-center gap-1 min-h-[44px]"
            aria-label="뒤로가기"
          >
            <ArrowLeft className="w-5 h-5 text-[#214E3A]" />
            <span className="text-xs font-semibold text-[#214E3A]">뒤로</span>
          </button>
        ) : (
          <button
            onClick={() => onNavigate('home')}
            className="flex flex-col text-left group"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-japanese font-bold text-xl tracking-wider text-[#214E3A] group-hover:text-[#8A5A3B] transition-colors">
                MUJIGAE
              </span>
              <span className="text-[10px] bg-[#214E3A] text-white px-1.5 py-0.2 rounded-full font-bold">
                온천천
              </span>
            </div>
            <span className="text-[11px] text-[#8A5A3B] font-medium tracking-tight">
              무지개 온천천카페거리점
            </span>
          </button>
        )}

        {title && (
          <h1 className="text-base font-bold text-[#292929] truncate max-w-[180px] text-center">
            {title}
          </h1>
        )}

        <div className="flex items-center gap-1">
          <a
            href={`tel:${storeInfo.phone}`}
            className="p-2 rounded-full text-[#8A5A3B] hover:bg-[#8A5A3B]/10 transition-colors flex items-center justify-center min-w-[44px] min-h-[44px]"
            title="매장 전화 연결"
            aria-label="매장 전화하기"
          >
            <Phone className="w-4 h-4 text-[#8A5A3B]" />
          </a>

          <button
            onClick={() => onNavigate('admin')}
            className={`p-2 rounded-full transition-colors flex items-center justify-center min-w-[44px] min-h-[44px] ${
              activeTab === 'admin'
                ? 'bg-[#214E3A] text-white'
                : 'text-[#8A5A3B] hover:bg-[#8A5A3B]/10'
            }`}
            title="관리자 서비스"
            aria-label="관리자 로그인"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Top Banner Notice */}
      {!canGoBack && activeTab === 'home' && (
        <div className="bg-[#214E3A] text-[#F7F1E7] text-[11px] py-1 px-4 text-center font-medium flex items-center justify-center gap-2">
          <span>⛩️ 부산에서 가장 가까운 일본</span>
          <span className="opacity-40">|</span>
          <span className="truncate">수제버거 & 파스타 픽업·배달 주문</span>
        </div>
      )}
    </header>
  );
};
