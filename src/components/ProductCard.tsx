import { Check, ShoppingBag } from 'lucide-react';
import { CategoryMeta, Language, Product } from '../types/catalog';
import { getCopy } from '../data/translations';
import {
  formatUzs,
  getDefaultVariant,
  getProductPriceRange,
  getProductTotalStock,
} from '../utils/catalogLogic';
import { DoorImage } from './DoorImage';

interface ProductCardProps {
  product: Product;
  category?: CategoryMeta;
  language: Language;
  onViewProduct: (slug: string) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAdded?: boolean;
}

export function ProductCard({
  product,
  category,
  language,
  onViewProduct,
  onQuickAdd,
  recentlyAdded = false,
}: ProductCardProps) {
  const t = getCopy(language);
  const defaultVariant = getDefaultVariant(product);
  const priceRange = getProductPriceRange(product);
  const totalStock = getProductTotalStock(product);

  const hasRange =
    priceRange.min !== null && priceRange.max !== null && priceRange.min !== priceRange.max;
  const priceText =
    priceRange.min === null
      ? t.catalog.priceOnRequest
      : hasRange
      ? `${formatUzs(priceRange.min)} – ${formatUzs(priceRange.max)} ${t.catalog.currency}`
      : `${formatUzs(priceRange.min)} ${t.catalog.currency}`;

  const doorTypesLabel = Array.from(new Set(product.variants.map((v) => v.doorType))).join(
    ' / '
  );

  return (
    <article className="group flex h-full flex-col border border-[#E7E1D7] bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#D6C7AC] hover:shadow-[0_12px_32px_-16px_rgba(30,32,34,0.16)]">
      <a
        href={`#/product/${product.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onViewProduct(product.slug);
        }}
        className="relative block aspect-[3/4] overflow-hidden bg-[#F4EFE6]"
      >
        <DoorImage
          src={defaultVariant.imageUrl}
          alt={product.name[language]}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#76797D]">
          <span>{category ? category.name[language] : product.categoryId}</span>
          <span aria-hidden="true">·</span>
          <span>{doorTypesLabel}</span>
        </div>

        <h3 className="mt-2 font-sans text-base font-semibold leading-snug text-[#1E2022]">
          <a
            href={`#/product/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onViewProduct(product.slug);
            }}
            className="transition-colors hover:text-[#97773E]"
          >
            {product.name[language]}
          </a>
        </h3>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <p className="text-[15px] font-semibold tabular-nums text-[#1E2022]">
            {priceText}
          </p>
        </div>

        <p className="mt-1.5 text-xs text-[#5B5F63]">
          {totalStock !== null
            ? t.catalog.stockAvailable(totalStock)
            : t.catalog.stockOnRequest}
        </p>

        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onViewProduct(product.slug)}
            className="min-h-[42px] flex-1 whitespace-nowrap border border-[#DFD5C3] bg-white px-3 text-xs font-semibold text-[#1E2022] transition-colors hover:border-[#1E2022] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8965A]"
          >
            {t.catalog.viewDetails}
          </button>
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            aria-label={`${t.catalog.orderNow}: ${product.name[language]}`}
            className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8965A] ${
              recentlyAdded
                ? 'bg-[#97773E] text-white'
                : 'bg-[#1E2022] text-white hover:bg-[#B8965A]'
            }`}
          >
            {recentlyAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.catalog.addedFeedback}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.catalog.orderNow}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
