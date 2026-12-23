import { ArrowRight, MapPin, Phone, Send } from 'lucide-react';
import { CategoryMeta, Language, Product } from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';
import { DoorImage } from '../components/DoorImage';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  language: Language;
  categories: CategoryMeta[];
  products: Product[];
  onNavigate: (path: string) => void;
  onQuickAdd: (product: Product) => void;
  recentlyAddedId: string | null;
}

export function HomePage({
  language,
  categories,
  products,
  onNavigate,
  onQuickAdd,
  recentlyAddedId,
}: HomePageProps) {
  const t = getCopy(language);
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E7E1D7] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="animate-showroom-enter flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
              {t.hero.kicker}
            </p>
            <h1 className="font-display text-balance mt-5 text-[clamp(2.65rem,4.8vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-[#1E2022]">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4E5257] sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('#/catalog')}
                className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#1E2022] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8965A] sm:w-auto"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/contact')}
                className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center whitespace-nowrap border border-[#DFD5C3] bg-white px-7 text-sm font-semibold text-[#1E2022] transition-colors hover:border-[#1E2022] hover:bg-[#FAF8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8965A] sm:w-auto"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E7E1D7] pt-6 sm:max-w-md">
              <div>
                <p className="text-xs text-[#76797D]">{t.hero.noteLabel}</p>
                <p className="mt-1 text-sm font-semibold text-[#1E2022]">
                  {t.hero.noteValue}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#76797D]">{t.contact.phoneLabel}</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1 block text-sm font-semibold tabular-nums text-[#1E2022] transition-colors hover:text-[#97773E]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden bg-[#F4EFE6]">
              <div className="aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:max-h-[620px]">
                <DoorImage
                  src="/assets/catalog/door_01.jpg"
                  alt={t.hero.featuredCaption}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E2022]/75 via-[#1E2022]/30 to-transparent px-6 pb-5 pt-16">
                <a
                  href="#/product/h-70-grey-nj"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/product/h-70-grey-nj');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#EAD8B7]"
                >
                  <span>{t.hero.featuredCaption}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-[#FAF8F4] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
                {t.home.categoriesKicker}
              </p>
              <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-[#1E2022] sm:text-4xl">
                {t.home.categoriesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('#/catalog')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#1E2022] transition-colors hover:text-[#97773E]"
            >
              <span>{t.home.categoriesAction}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#/catalog?category=${cat.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#/catalog?category=${cat.id}`);
                }}
                className="group flex flex-col border border-[#E7E1D7] bg-white transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#B8965A]"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#F4EFE6]">
                  <DoorImage
                    src={cat.coverImageUrl}
                    alt={cat.name[language]}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold text-[#1E2022] transition-colors group-hover:text-[#97773E]">
                    {cat.name[language]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B5F63]">
                    {cat.description[language]}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
                {t.home.popularKicker}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#1E2022] sm:text-4xl">
                {t.home.popularTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5257] sm:text-base">
                {t.home.popularSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('#/catalog')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#DFD5C3] px-5 text-sm font-semibold text-[#1E2022] transition-colors hover:border-[#1E2022]"
            >
              <span>{t.home.categoriesAction}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featuredProducts.map((product) => (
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
        </div>
      </section>

      {/* Benefits Section (Warm Beige Band) */}
      <section className="border-y border-[#E7E1D7] bg-[#F4EFE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
              {t.home.benefitsKicker}
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-[#1E2022] sm:text-4xl">
              {t.home.benefitsTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {t.home.benefits.map((item) => (
              <div
                key={item.index}
                className="flex flex-col border-t border-[#D6C7AC] pt-5"
              >
                <span className="font-display text-2xl font-medium tabular-nums text-[#B8965A]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-sans text-base font-semibold text-[#1E2022]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5257]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery & Installation Split Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-[#F4EFE6] lg:h-full lg:max-h-[520px] lg:aspect-auto">
              <DoorImage
                src="/assets/catalog/door_10.jpg"
                alt="H-70 Emalit"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
              {t.home.deliveryBandKicker}
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-semibold text-[#1E2022] sm:text-4xl lg:text-5xl">
              {t.home.deliveryBandTitle}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E5257]">
              {t.home.deliveryBandText}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('#/delivery')}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#1E2022] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
              >
                <span>{t.home.deliveryBandCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#DFD5C3] bg-white px-6 text-sm font-semibold text-[#1E2022] transition-colors hover:border-[#1E2022]"
              >
                <Send className="h-4 w-4 text-[#B8965A]" aria-hidden="true" />
                <span>{t.home.writeTelegram}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Callout Strip */}
      <section className="border-t border-[#E7E1D7] bg-[#1E2022] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7BE8F] uppercase">
              {t.home.contactKicker}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
              {t.home.contactTitle}
            </h2>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#D6D2CB]">
              <MapPin className="h-4 w-4 shrink-0 text-[#D7BE8F]" aria-hidden="true" />
              <span>{BUSINESS_INFO.address[language]}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap bg-[#B8965A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#97773E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:border-[#D7BE8F] hover:text-[#D7BE8F]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.writeTelegram}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
