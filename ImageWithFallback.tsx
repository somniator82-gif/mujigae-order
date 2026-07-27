import { DELIVERY_AREAS } from '../data/deliveryAreas';

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11 && digits.startsWith('01');
}

export function checkDeliveryAvailability(address: string): { isAvailable: boolean; message: string; extraFee: number } {
  if (!address || address.trim().length === 0) {
    return { isAvailable: false, message: '배달 주소를 입력해 주세요.', extraFee: 0 };
  }

  const matchedArea = DELIVERY_AREAS.find((area) => address.includes(area.name));

  if (matchedArea) {
    if (matchedArea.isAvailable) {
      return {
        isAvailable: true,
        message: `${matchedArea.name} (배달 가능 지역입니다)`,
        extraFee: matchedArea.extraFee,
      };
    } else {
      return {
        isAvailable: false,
        message: `현재 ${matchedArea.name} 지역은 배달 준비 중입니다. 매장 픽업을 이용해 주세요.`,
        extraFee: 0,
      };
    }
  }

  // Check general Busan Dongnae-gu address keyword match
  if (address.includes('안락') || address.includes('명장') || address.includes('낙민') || address.includes('수안')) {
    return { isAvailable: true, message: '배달 가능 지역입니다.', extraFee: 0 };
  }

  return {
    isAvailable: false,
    message: '현재 해당 주소는 배달 준비 중입니다. 매장 픽업을 이용해 주세요.',
    extraFee: 0,
  };
}

export interface PickupTimeSlot {
  time: string; // "12:00"
  isAvailable: boolean;
  isFull: boolean;
  reason?: string;
}

export function generatePickupTimeSlots(
  openTimeStr: string = '11:30',
  closeTimeStr: string = '21:00',
  intervalMinutes: number = 15
): PickupTimeSlot[] {
  const slots: PickupTimeSlot[] = [];

  const now = new Date();
  const currentHours = now.getHours();
  const currentMinutes = now.getMinutes();
  const nowTotalMins = currentHours * 60 + currentMinutes;

  const [openH, openM] = openTimeStr.split(':').map(Number);
  const [closeH, closeM] = closeTimeStr.split(':').map(Number);

  const openTotalMins = openH * 60 + openM;
  const closeTotalMins = closeH * 60 + closeM - 30; // Last pickup 30 mins before close

  for (let mins = openTotalMins; mins <= closeTotalMins; mins += intervalMinutes) {
    const slotH = Math.floor(mins / 60);
    const slotM = mins % 60;
    const timeFormatted = `${String(slotH).padStart(2, '0')}:${String(slotM).padStart(2, '0')}`;

    // Needs to be at least 30 mins from now if today
    const minMinsRequired = nowTotalMins + 30;
    const isPastOrTooSoon = mins < minMinsRequired;

    // Simulate busy peak slot (e.g. 12:30 ~ 13:00) as full "마감"
    const isBusySlot = (slotH === 12 && slotM >= 30) || (slotH === 13 && slotM === 0);

    slots.push({
      time: timeFormatted,
      isAvailable: !isPastOrTooSoon && !isBusySlot,
      isFull: isBusySlot,
      reason: isPastOrTooSoon ? '조리 최소시간 (30분) 경과' : isBusySlot ? '주문 마감' : undefined,
    });
  }

  return slots;
}
