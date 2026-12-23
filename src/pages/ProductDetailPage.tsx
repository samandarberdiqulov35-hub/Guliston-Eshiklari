import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  CategoryMeta,
  Language,
  Product,
  ProductVariant,
} from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';
import {
  formatUzs,
  getDefaultVariant,
  getVariantTotalStock,
} from '../utils/catalogLogic';
import { DoorImage } from '../components/DoorImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: Product | undefined;
  allProducts: Product[];
  categories: CategoryMeta[];
  language: Language;
  onNavigate: (path: string) => void;
  onAddConfiguredItem: (
    product: Product,
    variant: ProductVariant,
    selectedSizeCm: number | null,
    quantity: number
  ) => void;
  onQuickOrderNow: (
    product: Product,
    variant: ProductVariant,
    selectedSizeCm: number | null,
    quantity: number
  ) => void;
  onQuickAddRelated: (product: Product) => void;
  recentlyAddedId: string | null;
}

export function ProductDetailPage({
  product,
  allProducts,
  categories,
  language,
  onNavigate,
  onAddConfiguredItem,
  onQuickOrderNow,
  onQuickAddRelated,
  recentlyAddedId,
}: ProductDetailPageProps) {
  const t = getCopy(language);
  const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedSizeCm, setSelectedSizeCm] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    const def = getDefaultVariant(product);
    setSelectedVariantId(def.id);
    setSelectedSizeCm(def.sizesStock.length > 0 ? def.sizesStock[0].widthCm : null);
    setQuantity(1);
    setActiveImage(def.imageUrl);
    setAddedFeedback(false);
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-[#1E2022]">
          {t.product.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-[#5B5F63]">{t.product.notFoundText}</p>
        <button
          type="button"
          onClick={() => onNavigate('#/catalog')}
          className="mt-8 min-h-[46px] bg-[#1E2022] px-6 text-sm font-semibold text-white hover:bg-[#B8965A]"
        >
          {t.product.backToCatalog}
        </button>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? getDefaultVariant(product);

  const variantTotalStock = getVariantTotalStock(activeVariant);
  const selectedSizeEntry =
    selectedSizeCm !== null
      ? activeVariant.sizesStock.find((s) => s.widthCm === selectedSizeCm) ?? null
      : null;

  const thumbnailUrls = Array.from(
    new Set([
      ...product.variants.map((v) => v.imageUrl),
      ...(product.galleryImages ?? []),
    ])
  );

  const category = categoryById[product.categoryId];

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 3);

  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariantId(variant.id);
    setActiveImage(variant.imageUrl);
    setSelectedSizeCm(
      variant.sizesStock.length > 0 ? variant.sizesStock[0].widthCm : null
    );
  };

  const handleAddToCart = () => {
    onAddConfiguredItem(product, activeVariant, selectedSizeCm, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const specsRows: Array<{ label: string; value: string }> = [
    { label: t.product.specLabels.sku, value: product.sku },
    {
      label: t.product.specLabels.category,
      value: category ? category.name[language] : product.categoryId,
    },
  ];
  if (product.specs.coating) {
    specsRows.push({
      label: t.product.specLabels.coating,
      value: product.specs.coating[language],
    });
  }
  if (product.specs.thicknessMm) {
    specsRows.push({
      label: t.product.specLabels.thickness,
      value: `${product.specs.thicknessMm} mm`,
    });
  }
  if (product.specs.weightKg) {
    specsRows.push({
      label: t.product.specLabels.weight,
      value: product.specs.weightKg,
    });
  }
  if (product.specs.origin) {
    specsRows.push({
      label: t.product.specLabels.origin,
      value: product.specs.origin[language],
    });
  }
  if (product.specs.factory) {
    specsRows.push({
      label: t.product.specLabels.factory,
      value: product.specs.factory,
    });
  }
  if (product.specs.edges) {
    specsRows.push({
      label: t.product.specLabels.edges,
      value: product.specs.edges[language],
    });
  }
  if (product.specs.availableColors && product.specs.availableColors.length > 0) {
    specsRows.push({
      label: t.product.specLabels.colors,
      value: product.specs.availableColors.map((c) => c[language]).join(', '),
    });
  }
  specsRows.push({
    label: t.product.specLabels.pdfPage,
    value: product.sourcePdfPages.join(', '),
  });

  return (
    <div className="bg-white pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('#/catalog')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5B5F63] transition-colors hover:text-[#1E2022]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.product.backToCatalog}</span>
        </button>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <div className="aspect-[3/4] overflow-hidden border border-[#E7E1D7] bg-[#F4EFE6]">
                <DoorImage
                  src={activeImage || activeVariant.imageUrl}
                  alt={`${product.name[language]} — ${activeVariant.label[language]}`}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {thumbnailUrls.length > 1 && (
                <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                  {thumbnailUrls.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setActiveImage(url)}
                      className={`h-24 w-20 shrink-0 overflow-hidden border transition-colors ${
                        (activeImage || activeVariant.imageUrl) === url
                          ? 'border-[#B8965A] ring-1 ring-[#B8965A]'
                          : 'border-[#E7E1D7] hover:border-[#1E2022]'
                      }`}
                    >
                      <DoorImage src={url} alt={product.name[language]} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs text-[#97773E]">
              <span>{category ? category.name[language] : product.categoryId}</span>
              <span aria-hidden="true">·</span>
              <span>{activeVariant.doorType}</span>
            </div>

            <h1 className="font-display mt-2 text-4xl font-semibold text-[#1E2022] sm:text-5xl">
              {product.name[language]}
            </h1>

            <p className="mt-4 text-2xl font-semibold tabular-nums text-[#1E2022] sm:text-3xl">
              {activeVariant.priceUzs !== null
                ? `${formatUzs(activeVariant.priceUzs)} ${t.catalog.currency}`
                : t.catalog.priceOnRequest}
            </p>

            <p className="mt-2 text-sm text-[#5B5F63]">
              {selectedSizeEntry
                ? t.product.stockSummary(selectedSizeEntry.stockQty)
                : variantTotalStock !== null
                ? t.product.stockSummary(variantTotalStock)
                : t.product.stockOnRequest}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#4E5257] sm:text-base">
              {product.description[language]}
            </p>

            {/* Variant Selector */}
            {product.variants.length > 1 && (
              <div className="mt-7 border-t border-[#E7E1D7] pt-6">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#1E2022] uppercase">
                  {t.product.variantLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const selected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => handleVariantChange(variant)}
                        aria-pressed={selected}
                        className={`min-h-[44px] border px-4 text-sm font-medium transition-colors ${
                          selected
                            ? 'border-[#1E2022] bg-[#1E2022] text-white'
                            : 'border-[#DFD5C3] bg-white text-[#1E2022] hover:border-[#B8965A]'
                        }`}
                      >
                        <span>{variant.label[language]}</span>
                        {variant.priceUzs !== null && (
                          <span
                            className={`ml-2 text-xs tabular-nums ${
                              selected ? 'text-[#EAD8B7]' : 'text-[#76797D]'
                            }`}
                          >
                            {formatUzs(variant.priceUzs)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes & Stock Selector (ONLY exact PDF stock when available) */}
            <div className="mt-6 border-t border-[#E7E1D7] pt-6">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#1E2022] uppercase">
                {t.product.sizeLabel}
              </p>
              {activeVariant.sizesStock.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {activeVariant.sizesStock.map((size) => {
                    const isSelected = selectedSizeCm === size.widthCm;
                    return (
                      <button
                        key={size.widthCm}
                        type="button"
                        onClick={() => setSelectedSizeCm(size.widthCm)}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] min-w-[82px] border px-3 text-center transition-colors ${
                          isSelected
                            ? 'border-[#1E2022] bg-[#FAF8F4] text-[#1E2022] ring-1 ring-[#1E2022]'
                            : 'border-[#DFD5C3] bg-white text-[#4E5257] hover:border-[#B8965A]'
                        }`}
                      >
                        <span className="block text-sm font-semibold tabular-nums">
                          {size.widthCm} {language === 'uz' ? 'sm' : 'см'}
                        </span>
                        <span className="block text-[11px] tabular-nums text-[#76797D]">
                          {size.stockQty} {language === 'uz' ? 'dona' : 'шт.'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[#5B5F63]">{t.product.sizePendingNote}</p>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="mt-7 border-t border-[#E7E1D7] pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <span className="mb-2 block text-xs font-medium text-[#5B5F63]">
                    {t.product.quantityLabel}
                  </span>
                  <div className="inline-flex h-12 items-center border border-[#DFD5C3]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="-1"
                      className="flex h-full w-11 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="+1"
                      className="flex h-full w-11 items-center justify-center text-[#1E2022] hover:bg-[#FAF8F4]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 px-6 text-sm font-semibold text-white transition-colors ${
                    addedFeedback ? 'bg-[#97773E]' : 'bg-[#1E2022] hover:bg-[#B8965A]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.product.addedToCartToast}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>{t.product.addToCart}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onQuickOrderNow(product, activeVariant, selectedSizeCm, quantity)
                  }
                  className="inline-flex min-h-[50px] flex-1 items-center justify-center border border-[#1E2022] bg-white px-6 text-sm font-semibold text-[#1E2022] transition-colors hover:bg-[#FAF8F4]"
                >
                  {t.product.quickOrder}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5B5F63]">
                <span className="inline-flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#B8965A]" aria-hidden="true" />
                  <span>{t.product.freeDeliveryNote}</span>
                </span>
                <a
                  href={BUSINESS_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E2022] transition-colors hover:text-[#97773E]"
                >
                  <Send className="h-3.5 w-3.5 text-[#B8965A]" aria-hidden="true" />
                  <span>{t.product.askTelegram}</span>
                </a>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-10 border-t border-[#E7E1D7] pt-6">
              <h2 className="font-display text-2xl font-semibold text-[#1E2022]">
                {t.product.specsTitle}
              </h2>
              <dl className="mt-4 divide-y divide-[#EFEAE1] text-sm">
                {specsRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-2 gap-4 py-2.5"
                  >
                    <dt className="text-[#76797D]">{row.label}</dt>
                    <dd className="font-medium text-[#1E2022]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Models */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-[#E7E1D7] pt-14">
            <h2 className="font-display text-3xl font-semibold text-[#1E2022]">
              {t.product.relatedTitle}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  category={categoryById[related.categoryId]}
                  language={language}
                  onViewProduct={(slug) => onNavigate(`#/product/${slug}`)}
                  onQuickAdd={onQuickAddRelated}
                  recentlyAdded={recentlyAddedId === related.id}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
