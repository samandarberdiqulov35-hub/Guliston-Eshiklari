import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem, Language } from '../types/catalog';
import { getCopy } from '../data/translations';
import { calculateCartTotals, formatUzs } from '../utils/catalogLogic';
import { DoorImage } from '../components/DoorImage';

interface CartPageProps {
  items: CartItem[];
  language: Language;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onNavigate: (path: string) => void;
}

export function CartPage({
  items,
  language,
  onUpdateQty,
  onRemove,
  onNavigate,
}: CartPageProps) {
  const t = getCopy(language);
  const totals = calculateCartTotals(items);

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.cart.title}
          </h1>
          <p className="mt-2 text-sm tabular-nums text-[#5B5F63]">
            {t.cart.itemCount(totals.totalItems)}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-[#E7E1D7] bg-[#FAF8F4] px-6 py-20 text-center">
            <ShoppingBag className="mb-4 h-12 w-12 stroke-[1.2] text-[#B8965A]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-medium text-[#1E2022]">
              {t.cart.emptyTitle}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#5B5F63]">{t.cart.emptyText}</p>
            <button
              type="button"
              onClick={() => onNavigate('#/catalog')}
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 bg-[#1E2022] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
            >
              <span>{t.cart.browseCatalog}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#E7E1D7] border-t border-b border-[#E7E1D7]">
                {items.map((item) => (
                  <li key={item.key} className="flex flex-col gap-5 py-6 sm:flex-row">
                    <a
                      href={`#/product/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/product/${item.slug}`);
                      }}
                      className="h-36 w-28 shrink-0 overflow-hidden bg-[#F4EFE6]"
                    >
                      <DoorImage src={item.imageUrl} alt={item.productName[language]} />
                    </a>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <a
                            href={`#/product/${item.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`#/product/${item.slug}`);
                            }}
                            className="font-sans text-lg font-semibold text-[#1E2022] hover:text-[#97773E]"
                          >
                            {item.productName[language]}
                          </a>
                          <p className="mt-1 text-sm text-[#5B5F63]">
                            {item.variantLabel[language]}
                            <span aria-hidden="true"> · </span>
                            {t.cart.sizeLabel}:{' '}
                            {item.selectedSizeCm
                              ? `${item.selectedSizeCm} ${language === 'uz' ? 'sm' : 'см'}`
                              : t.cart.sizeUnspecified}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`${t.cart.remove} ${item.productName[language]}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#76797D] transition-colors hover:text-[#1E2022]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          <span className="hidden sm:inline">{t.cart.remove}</span>
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                        <div className="inline-flex h-10 items-center border border-[#DFD5C3]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                            aria-label="-1"
                            className="flex h-full w-10 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                            aria-label="+1"
                            className="flex h-full w-10 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-base font-semibold tabular-nums text-[#1E2022]">
                            {item.unitPriceUzs !== null
                              ? `${formatUzs(item.unitPriceUzs * item.quantity)} ${t.catalog.currency}`
                              : t.catalog.priceOnRequest}
                          </p>
                          {item.quantity > 1 && item.unitPriceUzs !== null && (
                            <p className="text-xs tabular-nums text-[#76797D]">
                              {formatUzs(item.unitPriceUzs)} {t.catalog.currency} ×{' '}
                              {item.quantity}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#E7E1D7] bg-[#FAF8F4] p-6 lg:sticky lg:top-24">
                <h2 className="font-display text-2xl font-semibold text-[#1E2022]">
                  {t.checkout.summaryTitle}
                </h2>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-[#4E5257]">
                    <dt>{t.cart.deliveryLabel}</dt>
                    <dd className="font-medium text-[#97773E]">{t.cart.deliveryValue}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#E7E1D7] pt-3">
                    <dt className="font-medium text-[#1E2022]">{t.cart.subtotal}</dt>
                    <dd className="text-xl font-semibold tabular-nums text-[#1E2022]">
                      {formatUzs(totals.totalUzs)} {t.catalog.currency}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-[#76797D]">
                  {t.cart.deliveryOutsideNote}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('#/checkout')}
                  className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#1E2022] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
                >
                  <span>{t.cart.proceedCheckout}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('#/catalog')}
                  className="mt-2.5 flex min-h-[42px] w-full items-center justify-center border border-[#DFD5C3] bg-white px-5 text-sm font-medium text-[#1E2022] transition-colors hover:border-[#1E2022]"
                >
                  {t.cart.continueShopping}
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
