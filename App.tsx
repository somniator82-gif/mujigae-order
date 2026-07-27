import React, { useState, useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Clock, ShieldAlert, Check } from 'lucide-react';
import { MenuItem, MenuOption, MenuOptionGroup } from '../../types/menu';
import { CartItem, SelectedOptionGroup } from '../../types/cart';
import { Modal } from '../common/Modal';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { Badge } from '../common/Badge';
import { formatPrice } from '../../lib/format';

interface MenuDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  menu: MenuItem | null;
  onAddToCart: (cartItem: CartItem) => void;
}

export const MenuDetailModal: React.FC<MenuDetailModalProps> = ({
  isOpen,
  onClose,
  menu,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, MenuOption[]>>({});
  const [specialRequest, setSpecialRequest] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize selected default options when modal opens or menu changes
  useEffect(() => {
    if (menu) {
      setQuantity(1);
      setSpecialRequest('');
      setErrorMessage(null);

      const defaults: Record<string, MenuOption[]> = {};
      if (menu.optionGroups) {
        menu.optionGroups.forEach((group) => {
          if (group.required && group.options.length > 0) {
            // Select first option as default for required groups
            defaults[group.id] = [group.options[0]];
          } else {
            defaults[group.id] = [];
          }
        });
      }
      setSelectedOptions(defaults);
    }
  }, [menu, isOpen]);

  if (!menu) return null;

  const handleToggleOption = (group: MenuOptionGroup, option: MenuOption) => {
    setErrorMessage(null);
    setSelectedOptions((prev) => {
      const currentSelected = prev[group.id] || [];

      if (group.required && group.maxSelect === 1) {
        // Single radio select
        return { ...prev, [group.id]: [option] };
      }

      // Checkbox multi-select
      const exists = currentSelected.some((o) => o.id === option.id);
      if (exists) {
        return {
          ...prev,
          [group.id]: currentSelected.filter((o) => o.id !== option.id),
        };
      } else {
        if (group.maxSelect && currentSelected.length >= group.maxSelect) {
          return prev;
        }
        return {
          ...prev,
          [group.id]: [...currentSelected, option],
        };
      }
    });
  };

  // Calculate real-time unit price
  let optionsTotalPrice = 0;
  (Object.values(selectedOptions) as MenuOption[][]).forEach((opts) => {
    opts.forEach((o) => {
      optionsTotalPrice += o.price;
    });
  });

  const unitPrice = menu.price + optionsTotalPrice;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    // Validate required option groups
    if (menu.optionGroups) {
      for (const group of menu.optionGroups) {
        const selected = selectedOptions[group.id] || [];
        if (group.required && selected.length === 0) {
          setErrorMessage(`'${group.name}' 옵션을 선택해 주세요.`);
          return;
        }
      }
    }

    const formattedOptionsGroup: SelectedOptionGroup[] = (
      Object.entries(selectedOptions) as [string, MenuOption[]][]
    )
      .filter(([_, opts]) => opts.length > 0)
      .map(([groupId, opts]) => {
        const group = menu.optionGroups?.find((g) => g.id === groupId);
        return {
          groupId,
          groupName: group ? group.name : '',
          selectedOptions: opts,
        };
      });

    // Create unique cart item ID based on menu ID + selected options
    const optionSignature = formattedOptionsGroup
      .map((g) => `${g.groupId}:${g.selectedOptions.map((o) => o.id).sort().join(',')}`)
      .sort()
      .join('|');

    const cartItemId = `${menu.id}_${optionSignature || 'base'}`;

    const cartItem: CartItem = {
      id: cartItemId,
      menuItem: menu,
      quantity,
      selectedOptions: formattedOptionsGroup,
      specialRequest: specialRequest.trim() || undefined,
      unitPrice,
      totalPrice,
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={menu.name}>
      <div className="space-y-5 pb-4">
        {/* Image & Header */}
        <div className="relative h-48 rounded-2xl overflow-hidden -mx-1 border border-[#8A5A3B]/15">
          <ImageWithFallback
            src={menu.image}
            alt={menu.name}
            className="w-full h-full object-cover"
          />
          {menu.badges && menu.badges.length > 0 && (
            <div className="absolute top-3 left-3 flex gap-1">
              {menu.badges.map((b) => (
                <Badge key={b} type={b} />
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#292929] font-japanese">
              {menu.name}
            </h2>
            <span className="text-xs text-[#8A5A3B] flex items-center gap-1 font-semibold bg-[#8A5A3B]/10 px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              {menu.preparationTime}분 소요
            </span>
          </div>

          <p className="text-xs text-[#8A5A3B] font-medium mt-0.5">
            {menu.englishName}
          </p>

          <p className="text-xs text-[#292929]/80 mt-2 leading-relaxed">
            {menu.description}
          </p>

          {/* Allergens & Ingredients */}
          {menu.allergens && menu.allergens.length > 0 && (
            <div className="mt-2.5 pt-2 border-t border-[#8A5A3B]/10 text-[11px] text-[#8A5A3B]">
              <span className="font-bold text-[#214E3A]">알레르기 정보: </span>
              <span>{menu.allergens.join(', ')}</span>
            </div>
          )}
        </div>

        {/* Option Groups */}
        {menu.optionGroups && menu.optionGroups.length > 0 && (
          <div className="space-y-4 pt-2 border-t border-[#8A5A3B]/15">
            {menu.optionGroups.map((group) => {
              const currentGroupSelected = selectedOptions[group.id] || [];
              return (
                <div key={group.id} className="space-y-2 bg-white p-3.5 rounded-xl border border-[#8A5A3B]/15">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#292929] flex items-center gap-1">
                      {group.name}
                      {group.required && (
                        <span className="text-[#D97841] text-[10px] font-extrabold bg-[#D97841]/10 px-1.5 py-0.2 rounded-full">
                          필수
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-[#292929]/50">
                      {group.required ? '1개 선택' : '선택 사항'}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {group.options.map((opt) => {
                      const isSelected = currentGroupSelected.some((o) => o.id === opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleToggleOption(group, opt)}
                          className={`w-full py-2.5 px-3 rounded-lg text-xs font-medium flex items-center justify-between transition-all min-h-[44px] ${
                            isSelected
                              ? 'bg-[#214E3A]/10 text-[#214E3A] border border-[#214E3A] font-bold'
                              : 'bg-[#F7F1E7]/50 text-[#292929] hover:bg-[#8A5A3B]/10 border border-[#8A5A3B]/10'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-4 h-4 rounded-${
                                group.required ? 'full' : 'md'
                              } border flex items-center justify-center ${
                                isSelected
                                  ? 'bg-[#214E3A] border-[#214E3A] text-white'
                                  : 'border-[#8A5A3B]/30'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span>{opt.name}</span>
                          </div>
                          {opt.price > 0 && (
                            <span className="text-[11px] font-semibold text-[#8A5A3B]">
                              +{formatPrice(opt.price)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Special Request Input */}
        <div className="space-y-1.5 pt-2 border-t border-[#8A5A3B]/15">
          <label className="text-xs font-bold text-[#292929] block">
            요청사항 (선택)
          </label>
          <input
            type="text"
            value={specialRequest}
            onChange={(e) => setSpecialRequest(e.target.value)}
            placeholder="예: 소스 따로 주세요, 소금 적게 뿌려주세요"
            className="w-full px-3 py-2.5 bg-white border border-[#8A5A3B]/20 rounded-xl text-xs text-[#292929] placeholder-[#292929]/40 focus:outline-none focus:border-[#214E3A]"
          />
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center justify-between py-2 border-t border-b border-[#8A5A3B]/15">
          <span className="text-xs font-bold text-[#292929]">수량</span>
          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-[#8A5A3B]/20">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="p-1 text-[#292929] disabled:opacity-30 active:scale-90"
              aria-label="수량 감소"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-[#214E3A] min-w-[20px] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="p-1 text-[#292929] active:scale-90"
              aria-label="수량 증가"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Add To Cart Button */}
        <button
          type="button"
          onClick={handleAdd}
          disabled={menu.isSoldOut}
          className="w-full bg-[#214E3A] hover:bg-[#1a3e2e] disabled:bg-stone-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-md flex items-center justify-between active:scale-[0.99] transition-all min-h-[50px]"
        >
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            <span>장바구니 담기</span>
          </div>
          <span className="text-base font-bold text-[#F7F1E7]">
            {formatPrice(totalPrice)}
          </span>
        </button>
      </div>
    </Modal>
  );
};
