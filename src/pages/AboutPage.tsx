import { ArrowRight } from 'lucide-react';
import { Language } from '../types/catalog';
import { getCopy } from '../data/translations';
import { DoorImage } from '../components/DoorImage';

interface AboutPageProps {
  language: Language;
  onNavigate: (path: string) => void;
}

export function AboutPage({ language, onNavigate }: AboutPageProps) {
  const t = getCopy(language);

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
            {t.about.kicker}
          </p>
          <h1 className="font-display text-balance mt-3 max-w-3xl text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.about.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4E5257]">
            {t.about.lead}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 text-base leading-relaxed text-[#4E5257] lg:col-span-6">
          {t.about.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          <dl className="grid grid-cols-1 gap-5 border-t border-[#E7E1D7] pt-8 sm:grid-cols-3">
            {t.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-[#76797D]">{fact.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#1E2022]">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => onNavigate('#/catalog')}
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#1E2022] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
            >
              <span>{t.about.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="aspect-[3/4] overflow-hidden bg-[#F4EFE6]">
            <DoorImage src="/assets/catalog/door_01.jpg" alt="H-70 Grey" />
          </div>
          <div className="mt-8 aspect-[3/4] overflow-hidden bg-[#F4EFE6]">
            <DoorImage src="/assets/catalog/door_13.jpg" alt="Astana Orex" />
          </div>
        </div>
      </section>
    </div>
  );
}
