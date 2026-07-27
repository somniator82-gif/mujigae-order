import { StoreInfo } from '../types/store';

export const DEFAULT_STORE_INFO: StoreInfo = {
  name: 'MUJIGAE',
  branchName: '무지개 온천천카페거리점',
  address: '부산 동래구 온천천로471번가길 38, 안락동 1층 무지개',
  phone: '0507-1422-3277',
  isOpen: true,
  businessHoursText: '매일 11:30 - 21:00 (라스트오더 20:30)',
  openTime: '11:30',
  closeTime: '21:00',
  lastOrderTime: '20:30',
  notice: '일본 소도시의 따뜻함과 정성을 담은 수제버거 & 파스타 전문점. 주문 즉시 조리합니다.',
  features: [
    '포장(픽업) 가능',
    '배달 가능',
    '무선 인터넷 가능',
    '반려동물 동반 가능 (야외 테라스)',
    '온천천 카페거리 산책로 인접',
  ],
  naverMapUrl: 'https://map.naver.com/v5/search/%EB%AC%B4%EC%A7%80%EA%B0%9C%20%EC%95%88%EB%9D%BD%EB%8F%99',
  defaultPrepTimeMinutes: 15,
  deliveryMinOrderPrice: 15000,
  deliveryBaseFee: 3000,
};

export const GALLERY_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    title: '따뜻한 우드 톤의 다락방 감성 인테리어',
  },
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    title: '온천천 햇살이 비추는 아늑한 창가 석',
  },
  {
    url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    title: '주문 즉시 구워내는 100% 수제 소고기 패티',
  },
  {
    url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
    title: '레트로 킷사텐 감성의 시그니처 음료',
  },
];
