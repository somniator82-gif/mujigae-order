import React from 'react';
import {
  ShoppingBag,
  Truck,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Wifi,
  PackageCheck,
  Award,
} from 'lucide-react';
import { StoreInfo } from '../../types/store';
import { MenuItem } from '../../types/menu';
import { GALLERY_PHOTOS } from '../../data/store';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { Badge } from '../common/Badge';
import { formatPrice } from '../../lib/format';

interface HomeViewProps {
  storeInfo: StoreInfo;
  featuredMenus: MenuItem[];
  onSelectOrderType: (type: 'pickup' | 'delivery') => void;
  onNavigateMenu: () => void;
  onNavigateStore: () => void;
  onOpenMenuDetail: (menu: MenuItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  storeInfo,
  featuredMenus,
  onSelectOrderType,
  onNavigateMenu,
  onNavigateStore,
  onOpenMenuDetail,
}) => {
  return (
    <div className="space-y-6 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#214E3A] to-[#163628] text-white p-6 shadow-retro border border-[#8A5A3B]/30">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-[#D97841]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[11px] font-semibold text-[#F7F1E7] border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-[#D97841]" />
            <span>온천천카페거리 수제버거 & 파스타</span>
          </div>

          <h1 className="font-japanese text-3xl font-bold tracking-tight text-[#F7F1E7]">
            MUJIGAE
          </h1>

          <div className="text-lg font-bold text-[#D97841] tracking-wide">
            “부산에서 가장 가까운 일본”
          </div>

          <p className="text-xs text-[#F7F1E7]/80 max-w-xs leading-relaxed">
            온천천에서 만나는 수제버거와 파스타,
            <br />
            따뜻한 일본 소도시 감성을 함께 즐겨보세요.
          </p>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 gap-3 w-full pt-2">
            <button
              onClick={onNavigateMenu}
              className="bg-[#D97841] hover:bg-[#c66833] text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all min-h-[48px]"
            >
              <span>지금 주문하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onNavigateStore}
              className="bg-white/10 hover:bg-white/20 text-[#F7F1E7] border border-white/20 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all min-h-[48px]"
            >
              <span>매장 정보 보기</span>
            </button>
          </div>
        </div>
      </section>

      {/* Order Type Selector Cards */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold text-[#8A5A3B] uppercase tracking-wider px-1 flex items-center gap-1">
          <Award className="w-4 h-4 text-[#214E3A]" />
          <span>주문 방식 선택</span>
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {/* Pickup Card */}
          <button
            onClick={() => onSelectOrderType('pickup')}
            className="bg-white p-4 rounded-2xl border border-[#8A5A3B]/15 shadow-retro hover:border-[#214E3A] text-left transition-all active:scale-[0.98] group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#214E3A]/10 text-[#214E3A] flex items-center justify-center mb-3 group-hover:bg-[#214E3A] group-hover:text-white transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#292929] mb-1 group-hover:text-[#214E3A] transition-colors">
                매장 픽업
              </h3>
              <p className="text-[11px] text-[#292929]/70 leading-snug">
                원하는 시간에 기다리지 않고 매장에서 받아보세요.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#8A5A3B]/10 flex items-center justify-between text-[11px] font-bold text-[#214E3A]">
              <span>픽업 주문하기</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* Delivery Card */}
          <button
            onClick={() => onSelectOrderType('delivery')}
            className="bg-white p-4 rounded-2xl border border-[#8A5A3B]/15 shadow-retro hover:border-[#D97841] text-left transition-all active:scale-[0.98] group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#D97841]/10 text-[#D97841] flex items-center justify-center mb-3 group-hover:bg-[#D97841] group-hover:text-white transition-colors">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-[#292929] mb-1 group-hover:text-[#D97841] transition-colors">
                배달 주문
              </h3>
              <p className="text-[11px] text-[#292929]/70 leading-snug">
                배달 가능 지역을 확인하고 편하게 주문하세요.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-[#8A5A3B]/10 flex items-center justify-between text-[11px] font-bold text-[#D97841]">
              <span>배달 주문하기</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      {/* Featured Representative Menus */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-bold text-[#292929] flex items-center gap-1.5 font-japanese">
            <span className="w-2 h-2 rounded-full bg-[#D97841]" />
            무지개 추천 시그니처 메뉴
          </h2>
          <button
            onClick={onNavigateMenu}
            className="text-xs font-semibold text-[#8A5A3B] hover:text-[#214E3A] flex items-center gap-0.5"
          >
            <span>전체보기</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {featuredMenus.slice(0, 4).map((menu) => (
            <div
              key={menu.id}
              onClick={() => onOpenMenuDetail(menu)}
              className="bg-white rounded-2xl border border-[#8A5A3B]/15 overflow-hidden shadow-retro hover:border-[#214E3A] cursor-pointer transition-all active:scale-[0.98] flex flex-col justify-between"
            >
              <div>
                <div className="relative h-28 w-full overflow-hidden">
                  <ImageWithFallback
                    src={menu.image}
                    alt={menu.name}
                    className="w-full h-full object-cover"
                  />
                  {menu.badges && menu.badges.length > 0 && (
                    <div className="absolute top-2 left-2 flex gap-1">
                      {menu.badges.map((b) => (
                        <Badge key={b} type={b} />
                      ))}
                    </div>
                  )}
                  {menu.isSoldOut && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs flex items-center justify-center">
                      <span className="text-xs font-bold text-white bg-stone-800 px-2.5 py-1 rounded-md">
                        일시 품절
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <h3 className="font-bold text-xs text-[#292929] truncate mb-0.5">
                    {menu.name}
                  </h3>
                  <p className="text-[10px] text-[#8A5A3B] font-medium truncate mb-1">
                    {menu.englishName}
                  </p>
                  <p className="text-[11px] text-[#292929]/70 line-clamp-2 leading-snug">
                    {menu.description}
                  </p>
                </div>
              </div>

              <div className="p-3 pt-0 flex items-center justify-between">
                <span className="font-bold text-xs text-[#214E3A]">
                  {formatPrice(menu.price)}
                </span>
                <span className="text-[10px] text-[#8A5A3B] bg-[#F7F1E7] px-2 py-0.5 rounded-full font-medium">
                  담기
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retro Atmosphere Gallery */}
      <section className="bg-white p-4 rounded-2xl border border-[#8A5A3B]/15 shadow-retro space-y-3">
        <h2 className="text-xs font-bold text-[#214E3A] uppercase tracking-wider flex items-center gap-1.5 font-japanese">
          <span>🎏 매장 분위기 & 소도시 감성</span>
        </h2>

        <div className="grid grid-cols-2 gap-2">
          {GALLERY_PHOTOS.slice(0, 2).map((photo, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden h-24 group">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-2 flex items-end">
                <span className="text-[10px] font-medium text-white/95 line-clamp-1">
                  {photo.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Store Operating Hours & Location Info */}
      <section className="bg-[#214E3A]/5 border border-[#214E3A]/15 p-4 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#214E3A] animate-ping" />
            <span className="font-bold text-xs text-[#214E3A]">
              오늘 영업시간 확인
            </span>
          </div>
          <span className="text-xs font-semibold text-[#8A5A3B]">
            {storeInfo.businessHoursText}
          </span>
        </div>

        <div className="space-y-2 text-xs text-[#292929] pt-1">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#8A5A3B] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#292929]">{storeInfo.branchName}</p>
              <p className="text-[11px] text-[#292929]/70">{storeInfo.address}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#8A5A3B] shrink-0" />
            <a
              href={`tel:${storeInfo.phone}`}
              className="font-bold text-[#214E3A] underline decoration-dotted"
            >
              {storeInfo.phone}
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 text-[10px]">
            <span className="bg-[#214E3A]/10 text-[#214E3A] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
              <PackageCheck className="w-3 h-3" /> 포장/배달 가능
            </span>
            <span className="bg-[#8A5A3B]/10 text-[#8A5A3B] px-2 py-0.5 rounded-md font-semibold flex items-center gap-1">
              <Wifi className="w-3 h-3" /> 무선 인터넷
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#214E3A]/10 flex gap-2">
          <a
            href={storeInfo.naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-white hover:bg-stone-50 border border-[#214E3A]/30 text-[#214E3A] text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1 min-h-[44px] transition-colors"
          >
            <span>네이버 지도 보기</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={`tel:${storeInfo.phone}`}
            className="flex-1 bg-[#214E3A] hover:bg-[#1a3e2e] text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1 min-h-[44px] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>전화하기</span>
          </a>
        </div>
      </section>
    </div>
  );
};
