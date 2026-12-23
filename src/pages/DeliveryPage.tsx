import { ArrowRight, CheckCircle2, Phone, Send } from 'lucide-react';
import { Language } from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';
import { DoorImage } from '../components/DoorImage';

interface DeliveryPageProps {
  language: Language;
  onNavigate: (path: string) => void;
}

export function DeliveryPage({ language, onNavigate }: DeliveryPageProps) {
  const t = getCopy(language);

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
            {t.delivery.kicker}
          </p>
          <h1 className="font-display text-balance mt-3 max-w-3xl text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.delivery.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4E5257]">
            {t.delivery.lead}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {t.delivery.steps.map((step) => (
            <div key={step.number} className="border-t border-[#D6C7AC] pt-6">
              <span className="font-display text-3xl font-medium tabular-nums text-[#B8965A]">
                {step.number}
              </span>
              <h2 className="mt-3 font-sans text-base font-semibold text-[#1E2022]">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5257]">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-10 border border-[#E7E1D7] bg-[#F4EFE6] p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#1E2022]">
              {t.delivery.pricingNoteTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4E5257]">
              {t.delivery.pricingNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#1E2022] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#DFD5C3] bg-white px-6 text-sm font-semibold text-[#1E2022] transition-colors hover:border-[#1E2022]"
              >
                <Send className="h-4 w-4 text-[#B8965A]" aria-hidden="true" />
                <span>{t.home.writeTelegram}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('#/catalog')}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-sm font-semibold text-[#1E2022] hover:text-[#97773E]"
              >
                <span>{t.nav.catalog}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-white lg:aspect-auto lg:h-full lg:max-h-[400px]">
              <DoorImage src="/assets/catalog/door_03.jpg" alt="C-13 Beton" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
