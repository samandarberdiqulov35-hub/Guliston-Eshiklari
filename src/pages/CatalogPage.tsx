import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  CategoryId,
  CategoryMeta,
  DoorType,
  Language,
  Product,
  SortOption,
} from '../types/catalog';
import { getCopy } from '../data/translations';
import { filterAndSortProducts } from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';

interface CatalogPageProps {
  language: Language;
  categories: CategoryMeta[];
  products: Product[];
  initialCategory?: CategoryId | 'all';
  onNavigate: (path: string) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAddedId: string | null;
}

export function CatalogPage({
  language,
  categories,
  products,
  initialCategory = 'all',
  onNavigate,
  onQuickAdd,
  recentlyAddedId,
}: CatalogPageProps) {
  const t = getCopy(language);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [doorType, setDoorType] = useState<DoorType | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('default');

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const categoryById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        search,
        category,
        doorType,
        sort,
        language,
      }),
    [products, search, category, doorType, sort, language]
  );

  const hasActiveFilters =
    search.trim().length > 0 || category !== 'all' || doorType !== 'all' || sort !== 'default';

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setDoorType('all');
    setSort('default');
  };

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.catalog.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E5257] sm:text-base">
            {t.catalog.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col gap-5 border-b border-[#E7E1D7] pb-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <label htmlFor="catalog-search" className="sr-only">
                {t.catalog.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#76797D]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="min-h-[44px] w-full border border-[#DFD5C3] bg-white pl-10 pr-10 text-sm text-[#1E2022] placeholder:text-[#8E9196] focus:border-[#B8965A] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label={t.catalog.resetFilters}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#76797D] hover:text-[#1E2022]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 border border-[#DFD5C3] bg-white px-3">
                <SlidersHorizontal className="h-4 w-4 text-[#97773E]" aria-hidden="true" />
                <label htmlFor="catalog-sort" className="sr-only">
                  {t.catalog.sortLabel}
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="min-h-[42px] bg-transparent pr-2 text-sm font-medium text-[#1E2022] focus:outline-none"
                >
                  <option value="default">{t.catalog.sortOptions.default}</option>
                  <option value="price_asc">{t.catalog.sortOptions.price_asc}</option>
                  <option value="price_desc">{t.catalog.sortOptions.price_desc}</option>
                  <option value="name_asc">{t.catalog.sortOptions.name_asc}</option>
                </select>
              </div>
              <span
                data-testid="catalog-results-count"
                className="whitespace-nowrap text-sm tabular-nums text-[#5B5F63]"
              >
                {t.catalog.resultsCount(filteredProducts.length)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Category filter tabs */}
            <div
              role="group"
              aria-label={t.home.categoriesKicker}
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`min-h-[38px] whitespace-nowrap border px-4 text-xs font-semibold transition-colors ${
                  category === 'all'
                    ? 'border-[#1E2022] bg-[#1E2022] text-white'
                    : 'border-[#E7E1D7] bg-white text-[#4E5257] hover:border-[#B8965A] hover:text-[#1E2022]'
                }`}
              >
                {t.catalog.allCategories}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={category === cat.id}
                  className={`min-h-[38px] whitespace-nowrap border px-4 text-xs font-semibold transition-colors ${
                    category === cat.id
                      ? 'border-[#1E2022] bg-[#1E2022] text-white'
                      : 'border-[#E7E1D7] bg-white text-[#4E5257] hover:border-[#B8965A] hover:text-[#1E2022]'
                  }`}
                >
                  {cat.name[language]}
                </button>
              ))}
            </div>

            {/* Door type segmented control */}
            <div
              role="group"
              aria-label={t.product.variantLabel}
              className="inline-flex w-fit items-center gap-0.5 rounded-sm bg-[#F4EFE6] p-1"
            >
              {(
                [
                  { id: 'all', label: t.catalog.doorTypeAll },
                  { id: 'DG', label: t.catalog.doorTypeDG },
                  { id: 'DO', label: t.catalog.doorTypeDO },
                ] as Array<{ id: DoorType | 'all'; label: string }>
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDoorType(option.id)}
                  aria-pressed={doorType === option.id}
                  className={`min-h-[32px] whitespace-nowrap px-3 text-xs font-medium transition-colors ${
                    doorType === option.id
                      ? 'bg-white text-[#1E2022] shadow-xs'
                      : 'text-[#5B5F63] hover:text-[#1E2022]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <div>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-[#97773E] underline underline-offset-4 hover:text-[#1E2022]"
              >
                {t.catalog.resetFilters}
              </button>
            </div>
          )}
        </div>

        {/* Honest PDF Catalog Disclaimer */}
        <p className="mt-5 text-xs leading-relaxed text-[#76797D]">{t.catalog.catalogNote}</p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center border border-[#E7E1D7] bg-[#FAF8F4] px-6 py-16 text-center">
            <h2 className="font-display text-3xl font-medium text-[#1E2022]">
              {t.catalog.emptyTitle}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#5B5F63]">{t.catalog.emptyText}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 min-h-[44px] bg-[#1E2022] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={categoryById[product.categoryId]}
                language={language}
                onViewProduct={(slug) => onNavigate(`#/product/${slug}`)}
                onQuickAdd={onQuickAdd}
                recentlyAdded={recentlyAddedId === product.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
