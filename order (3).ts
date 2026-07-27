export interface DeliveryArea {
  name: string;
  isAvailable: boolean;
  extraFee: number;
  description?: string;
}

export const DELIVERY_AREAS: DeliveryArea[] = [
  { name: '안락동', isAvailable: true, extraFee: 0, description: '매장 인근 기본 배달 지역' },
  { name: '명장동', isAvailable: true, extraFee: 0, description: '기본 배달 가능' },
  { name: '낙민동', isAvailable: true, extraFee: 0, description: '기본 배달 가능' },
  { name: '수안동', isAvailable: true, extraFee: 0, description: '기본 배달 가능' },
  { name: '연산동 (일부)', isAvailable: true, extraFee: 500, description: '연산 1동, 8동, 9동' },
  { name: '온천동 (일부)', isAvailable: true, extraFee: 500, description: '온천천 산책로 인근' },
  { name: '복산동', isAvailable: false, extraFee: 0, description: '현재 배달 준비 중' },
  { name: '해운대구 반여동', isAvailable: false, extraFee: 0, description: '현재 배달 준비 중' },
];
