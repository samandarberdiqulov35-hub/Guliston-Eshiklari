import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Language, RoutePage } from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: RoutePage;
  onNavigate: (path: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({
  language,
  onLanguageChange,
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const t = getCopy(language);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const navItems: Array<{ page: RoutePage; path: string; label: string }> = [
    { page: 'home', path: '#/', label: t.nav.home },
    { page: 'catalog', path: '#/catalog', label: t.nav.catalog },
    { page: 'about', path: '#/about', label: t.nav.about },
    { page: 'delivery', path: '#/delivery', label: t.nav.delivery },
    { page: 'contact', path: '#/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E1D7] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark (single line, no attached descriptor) */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/');
          }}
          className="font-display shrink-0 whitespace-nowrap text-[16px] font-semibold tracking-[0.04em] text-[#1E2022] transition-colors hover:text-[#97773E] sm:text-xl sm:tracking-[0.06em] lg:text-2xl"
        >
          {BUSINESS_INFO.brand}
        </a>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav
          aria-label={language === 'uz' ? 'Asosiy navigatsiya' : 'Основная навигация'}
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'catalog' && currentPage === 'product');
            return (
              <a
                key={item.page}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#1E2022] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#B8965A]'
                    : 'text-[#4E5257] hover:text-[#1E2022]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language toggle + Cart trigger + mobile menu button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div
            role="group"
            aria-label={language === 'uz' ? 'Tilni tanlash' : 'Выбор языка'}
            className="flex items-center rounded border border-[#E7E1D7] bg-[#FAF8F4] p-0.5 text-[11px] font-medium sm:text-xs"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('uz')}
              aria-pressed={language === 'uz'}
              className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-sm px-2 transition-colors sm:min-h-[30px] sm:px-2.5 ${
                language === 'uz'
                  ? 'bg-[#1E2022] text-white'
                  : 'text-[#4E5257] hover:text-[#1E2022]'
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ru')}
              aria-pressed={language === 'ru'}
              className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-sm px-2 transition-colors sm:min-h-[30px] sm:px-2.5 ${
                language === 'ru'
                  ? 'bg-[#1E2022] text-white'
                  : 'text-[#4E5257] hover:text-[#1E2022]'
              }`}
            >
              RU
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.nav.cart} (${cartCount})`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E1D7] bg-white px-2.5 text-sm font-medium text-[#1E2022] transition-colors hover:border-[#B8965A] hover:text-[#97773E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8965A] sm:h-10 sm:gap-2 sm:px-3"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <span
              data-testid="header-cart-count"
              className="tabular-nums text-xs font-semibold text-[#97773E]"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#E7E1D7] text-[#1E2022] transition-colors hover:border-[#B8965A] sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={language === 'uz' ? 'Mobil menyu' : 'Мобильное меню'}
          className="border-t border-[#E7E1D7] bg-white px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F0EBE2]">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.page ||
                (item.page === 'catalog' && currentPage === 'product');
              return (
                <a
                  key={item.page}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigate(item.path);
                  }}
                  className={`flex min-h-[46px] items-center justify-between text-base font-medium transition-colors ${
                    isActive ? 'text-[#97773E]' : 'text-[#1E2022]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E7E1D7] pt-4 text-sm text-[#4E5257]">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-medium tabular-nums text-[#1E2022]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <span>{BUSINESS_INFO.addressShort[language]}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
