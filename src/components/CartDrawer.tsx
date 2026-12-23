import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Language } from '../types/catalog';
import { getCopy } from '../data/translations';
import { calculateCartTotals, formatUzs } from '../utils/catalogLogic';
import { DoorImage } from './DoorImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  language: Language;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onNavigate: (path: string) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  language,
  onUpdateQty,
  onRemove,
  onNavigate,
}: CartDrawerProps) {
  const t = getCopy(language);
  const totals = calculateCartTotals(items);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t.cart.drawerTitle}>
      <button
        type="button"
        aria-label={t.nav.close}
        onClick={onClose}
        className="absolute inset-0 bg-[#1E2022]/45 backdrop-blur-[1px]"
      />

      <div className="animate-drawer-in relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E7E1D7] px-6 py-4">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-display text-2xl font-semibold text-[#1E2022]">
              {t.cart.drawerTitle}
            </h2>
            <span className="text-xs tabular-nums text-[#76797D]">
              {t.cart.itemCount(totals.totalItems)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E7E1D7] text-[#1E2022] transition-colors hover:border-[#B8965A]"
          >
            <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="mb-4 h-10 w-10 stroke-[1.2] text-[#B8965A]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium text-[#1E2022]">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#5B5F63]">{t.cart.emptyText}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('#/catalog');
                }}
                className="mt-6 min-h-[44px] bg-[#1E2022] px-6 text-sm font-medium text-white transition-colors hover:bg-[#B8965A]"
              >
                {t.cart.browseCatalog}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFEAE1]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <div className="h-24 w-18 shrink-0 overflow-hidden bg-[#F4EFE6]">
                    <DoorImage src={item.imageUrl} alt={item.productName[language]} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={`#/product/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onClose();
                          onNavigate(`#/product/${item.slug}`);
                        }}
                        className="truncate text-sm font-semibold text-[#1E2022] hover:text-[#97773E]"
                      >
                        {item.productName[language]}
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemove(item.key)}
                        aria-label={`${t.cart.remove} ${item.productName[language]}`}
                        className="p-1 text-[#76797D] transition-colors hover:text-[#1E2022]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5B5F63]">
                      {item.variantLabel[language]}
                      <span aria-hidden="true"> · </span>
                      {item.selectedSizeCm
                        ? `${item.selectedSizeCm} ${language === 'uz' ? 'sm' : 'см'}`
                        : t.cart.sizeUnspecified}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-[#E7E1D7]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                          aria-label="-1"
                          className="flex h-8 w-8 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                          aria-label="+1"
                          className="flex h-8 w-8 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums text-[#1E2022]">
                        {item.unitPriceUzs !== null
                          ? `${formatUzs(item.unitPriceUzs * item.quantity)} ${t.catalog.currency}`
                          : t.catalog.priceOnRequest}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E7E1D7] bg-[#FAF8F4] px-6 py-5">
            <div className="flex items-center justify-between text-sm text-[#4E5257]">
              <span>{t.cart.deliveryLabel}</span>
              <span className="font-medium text-[#97773E]">{t.cart.deliveryValue}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#1E2022]">{t.cart.subtotal}</span>
              <span className="text-lg font-semibold tabular-nums text-[#1E2022]">
                {formatUzs(totals.totalUzs)} {t.catalog.currency}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('#/checkout');
                }}
                className="min-h-[46px] w-full bg-[#1E2022] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
              >
                {t.cart.proceedCheckout}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('#/cart');
                }}
                className="min-h-[42px] w-full border border-[#DFD5C3] bg-white px-5 text-sm font-medium text-[#1E2022] transition-colors hover:border-[#1E2022]"
              >
                {t.cart.viewFullCart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
