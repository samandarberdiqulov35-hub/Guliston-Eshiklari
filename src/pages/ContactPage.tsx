import { FormEvent, useState } from 'react';
import { Check, Clock, Copy, MapPin, Phone, Send } from 'lucide-react';
import { InquiryResult, Language } from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';
import { isValidUzPhone } from '../utils/catalogLogic';
import { submitInquiry } from '../services/orderService';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const t = getCopy(language);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = t.checkout.errors.nameRequired;
    if (!isValidUzPhone(phone)) nextErrors.phone = t.checkout.errors.phoneInvalid;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const res = await submitInquiry({ name, phone, message, language });
    setResult(res);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
            {t.contact.kicker}
          </p>
          <h1 className="font-display text-balance mt-3 max-w-3xl text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E5257]">
            {t.contact.lead}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-8 lg:col-span-5">
          <div className="border-t border-[#E7E1D7] pt-5">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#97773E] uppercase">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.contact.phoneLabel}</span>
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-2 block text-xl font-semibold tabular-nums text-[#1E2022] hover:text-[#97773E]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          <div className="border-t border-[#E7E1D7] pt-5">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#97773E] uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.contact.addressLabel}</span>
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#1E2022]">
              {BUSINESS_INFO.address[language]}
            </p>
          </div>

          <div className="border-t border-[#E7E1D7] pt-5">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#97773E] uppercase">
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.contact.telegramLabel}</span>
            </p>
            <a
              href={BUSINESS_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-base font-semibold text-[#1E2022] underline underline-offset-4 hover:text-[#97773E]"
            >
              {BUSINESS_INFO.telegramHandle}
            </a>
          </div>

          <div className="border-t border-[#E7E1D7] pt-5">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#97773E] uppercase">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.contact.hoursLabel}</span>
            </p>
            <p className="mt-2 text-sm text-[#4E5257]">{t.contact.hoursValue}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-[#E7E1D7] bg-[#FAF8F4] p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#1E2022]">
              {t.contact.formTitle}
            </h2>
            <p className="mt-2 text-sm text-[#4E5257]">{t.contact.formSubtitle}</p>

            {result ? (
              <div className="mt-6 space-y-4">
                <h3 className="text-base font-semibold text-[#1E2022]">
                  {t.contact.sentTitle}
                </h3>
                <p className="text-sm text-[#5B5F63]">{t.contact.sentText}</p>
                <pre className="overflow-x-auto whitespace-pre-wrap border border-[#DFD5C3] bg-white p-4 font-sans text-sm leading-relaxed text-[#1E2022]">
                  {result.formattedMessage}
                </pre>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 border border-[#1E2022] bg-white px-5 text-sm font-semibold text-[#1E2022] hover:bg-[#F4EFE6]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#97773E]" aria-hidden="true" />
                        <span>{t.checkout.success.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{t.checkout.success.copyText}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={result.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#1E2022] px-5 text-sm font-semibold text-white hover:bg-[#B8965A]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.checkout.success.openTelegram}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                    >
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className={`min-h-[46px] w-full border bg-white px-3.5 text-sm text-[#1E2022] focus:outline-none ${
                        errors.name
                          ? 'border-red-600'
                          : 'border-[#DFD5C3] focus:border-[#B8965A]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                    >
                      {t.contact.phoneInputLabel} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.contact.phoneInputPlaceholder}
                      className={`min-h-[46px] w-full border bg-white px-3.5 text-sm tabular-nums text-[#1E2022] focus:outline-none ${
                        errors.phone
                          ? 'border-red-600'
                          : 'border-[#DFD5C3] focus:border-[#B8965A]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full border border-[#DFD5C3] bg-white px-3.5 py-3 text-sm text-[#1E2022] focus:border-[#B8965A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] w-full bg-[#1E2022] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A] sm:w-auto"
                >
                  {t.contact.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
