import { ArrowUpRight, MapPin, Phone, Send } from 'lucide-react';
import { Language } from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';

interface FooterProps {
  language: Language;
  onNavigate: (path: string) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const t = getCopy(language);
  const year = new Date().getFullYear();

  const links = [
    { path: '#/', label: t.nav.home },
    { path: '#/catalog', label: t.nav.catalog },
    { path: '#/about', label: t.nav.about },
    { path: '#/delivery', label: t.nav.delivery },
    { path: '#/contact', label: t.nav.contact },
    { path: '#/cart', label: t.nav.cart },
  ];

  return (
    <footer className="border-t border-[#E7E1D7] bg-[#F4EFE6] text-[#1E2022]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/');
              }}
              className="font-display inline-block text-2xl font-semibold tracking-[0.06em] text-[#1E2022]"
            >
              {BUSINESS_INFO.brand}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4E5257]">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-xs text-[#76797D]">{t.footer.catalogNote}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#97773E] uppercase">
              {t.footer.pagesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="text-[#4E5257] transition-colors hover:text-[#1E2022]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#97773E] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4E5257]">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 font-medium tabular-nums text-[#1E2022] transition-colors hover:text-[#97773E]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B8965A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address[language]}</span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-[#1E2022] transition-colors hover:text-[#97773E]"
                >
                  <Send className="h-4 w-4 shrink-0 text-[#B8965A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.telegramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#76797D]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#DFD5C3] pt-6 text-xs text-[#76797D] sm:flex-row sm:items-center">
          <p>{t.footer.rights(year)}</p>
          <p>{BUSINESS_INFO.addressShort[language]}</p>
        </div>
      </div>
    </footer>
  );
}
