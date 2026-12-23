import { FormEvent, useState } from 'react';
import { Check, Copy, Phone, Send } from 'lucide-react';
import {
  CartItem,
  Language,
  ServiceType,
  SubmittedOrder,
} from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';
import { getCopy } from '../data/translations';
import { calculateCartTotals, formatUzs, isValidUzPhone } from '../utils/catalogLogic';
import { submitOrder } from '../services/orderService';
import { DoorImage } from '../components/DoorImage';

interface CheckoutPageProps {
  items: CartItem[];
  language: Language;
  onNavigate: (path: string) => void;
  onOrderCompleted: () => void;
}

export function CheckoutPage({
  items,
  language,
  onNavigate,
  onOrderCompleted,
}: CheckoutPageProps) {
  const t = getCopy(language);
  const totals = calculateCartTotals(items);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('delivery_install');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    address?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (customerName.trim().length < 2) {
      nextErrors.name = t.checkout.errors.nameRequired;
    }
    if (!isValidUzPhone(customerPhone)) {
      nextErrors.phone = t.checkout.errors.phoneInvalid;
    }
    if (serviceType !== 'pickup' && deliveryAddress.trim().length < 4) {
      nextErrors.address = t.checkout.errors.addressRequired;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitOrder({
        customerName,
        customerPhone,
        deliveryAddress:
          serviceType === 'pickup'
            ? BUSINESS_INFO.address[language]
            : deliveryAddress,
        serviceType,
        comment,
        language,
        items,
      });
      setSubmittedOrder(result);
      onOrderCompleted();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (submittedOrder) {
    return (
      <div className="bg-white pb-20">
        <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-12 lg:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#97773E] uppercase">
              {t.checkout.success.kicker}
            </p>
            <h1 className="font-display mt-2 text-4xl font-semibold text-[#1E2022] sm:text-5xl">
              {t.checkout.success.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4E5257] sm:text-base">
              {t.checkout.success.subtitle}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          <div className="border border-[#E7E1D7] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E7E1D7] pb-5">
              <div>
                <p className="text-xs text-[#76797D]">{t.checkout.success.orderNumber}</p>
                <p
                  data-testid="submitted-order-code"
                  className="mt-1 text-xl font-semibold tabular-nums text-[#1E2022]"
                >
                  {submittedOrder.orderCode}
                </p>
              </div>
              <p className="text-xl font-semibold tabular-nums text-[#97773E]">
                {formatUzs(submittedOrder.totalUzs)} {t.catalog.currency}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#1E2022] uppercase">
                {t.checkout.success.messagePreviewLabel}
              </p>
              <pre className="mt-2.5 overflow-x-auto whitespace-pre-wrap border border-[#E7E1D7] bg-[#FAF8F4] p-4 font-sans text-sm leading-relaxed text-[#1E2022]">
                {submittedOrder.formattedMessage}
              </pre>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#1E2022] bg-white px-5 text-sm font-semibold text-[#1E2022] transition-colors hover:bg-[#FAF8F4]"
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
                href={submittedOrder.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#1E2022] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.checkout.success.openTelegram}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAE1] pt-5 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold tabular-nums text-[#1E2022] hover:text-[#97773E]"
              >
                <Phone className="h-4 w-4 text-[#B8965A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('#/')}
                className="font-medium text-[#5B5F63] underline underline-offset-4 hover:text-[#1E2022]"
              >
                {t.checkout.success.backHome}
              </button>
            </div>

            <p className="mt-4 text-xs text-[#76797D]">{t.checkout.success.newOrderNote}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-20">
      <section className="border-b border-[#E7E1D7] bg-[#FAF8F4] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-semibold text-[#1E2022] sm:text-5xl">
            {t.checkout.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E5257] sm:text-base">
            {t.checkout.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="border border-[#E7E1D7] bg-[#FAF8F4] px-6 py-16 text-center">
            <p className="text-sm text-[#4E5257]">{t.checkout.emptyCartRedirect}</p>
            <button
              type="button"
              onClick={() => onNavigate('#/catalog')}
              className="mt-6 min-h-[46px] bg-[#1E2022] px-6 text-sm font-semibold text-white hover:bg-[#B8965A]"
            >
              {t.cart.browseCatalog}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold text-[#1E2022]">
                {t.checkout.formTitle}
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                  >
                    {t.checkout.nameLabel} *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.checkout.namePlaceholder}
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
                    htmlFor="checkout-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                  >
                    {t.checkout.phoneLabel} *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.checkout.phonePlaceholder}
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

              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-[#1E2022]">
                  {t.checkout.serviceLabel}
                </legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    ['delivery_install', 'delivery', 'pickup'] as ServiceType[]
                  ).map((option) => {
                    const selected = serviceType === option;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer flex-col border p-3.5 transition-colors ${
                          selected
                            ? 'border-[#1E2022] bg-[#FAF8F4]'
                            : 'border-[#E7E1D7] bg-white hover:border-[#B8965A]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="serviceType"
                          value={option}
                          checked={selected}
                          onChange={() => setServiceType(option)}
                          className="sr-only"
                        />
                        <span className="text-sm font-semibold text-[#1E2022]">
                          {t.checkout.services[option].title}
                        </span>
                        <span className="mt-1 text-xs leading-relaxed text-[#5B5F63]">
                          {t.checkout.services[option].desc}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {serviceType !== 'pickup' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                  >
                    {t.checkout.addressLabel} *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={t.checkout.addressPlaceholder}
                    className={`min-h-[46px] w-full border bg-white px-3.5 text-sm text-[#1E2022] focus:outline-none ${
                      errors.address
                        ? 'border-red-600'
                        : 'border-[#DFD5C3] focus:border-[#B8965A]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-comment"
                  className="mb-1.5 block text-xs font-semibold text-[#1E2022]"
                >
                  {t.checkout.commentLabel}
                </label>
                <textarea
                  id="checkout-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.checkout.commentPlaceholder}
                  className="w-full border border-[#DFD5C3] bg-white px-3.5 py-3 text-sm text-[#1E2022] focus:border-[#B8965A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[52px] w-full bg-[#1E2022] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B8965A] disabled:opacity-60 sm:w-auto sm:min-w-[260px]"
              >
                {t.checkout.submitBtn}
              </button>
            </form>

            <aside className="lg:col-span-5">
              <div className="border border-[#E7E1D7] bg-[#FAF8F4] p-6 lg:sticky lg:top-24">
                <h2 className="font-display text-2xl font-semibold text-[#1E2022]">
                  {t.checkout.summaryTitle}
                </h2>
                <ul className="mt-5 divide-y divide-[#E7E1D7]">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-3.5 py-3.5">
                      <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#F4EFE6]">
                        <DoorImage src={item.imageUrl} alt={item.productName[language]} />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="text-sm font-semibold text-[#1E2022]">
                          {item.productName[language]}
                        </p>
                        <p className="text-xs text-[#5B5F63]">
                          {item.variantLabel[language]}
                          <span aria-hidden="true"> · </span>
                          {item.quantity} {language === 'uz' ? 'dona' : 'шт.'}
                        </p>
                        <p className="mt-auto text-sm font-semibold tabular-nums text-[#1E2022]">
                          {item.unitPriceUzs !== null
                            ? `${formatUzs(item.unitPriceUzs * item.quantity)} ${t.catalog.currency}`
                            : t.catalog.priceOnRequest}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-[#E7E1D7] pt-4 text-sm text-[#4E5257]">
                  <span>{t.cart.deliveryLabel}</span>
                  <span className="font-medium text-[#97773E]">{t.cart.deliveryValue}</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#1E2022]">{t.cart.subtotal}</span>
                  <span className="text-xl font-semibold tabular-nums text-[#1E2022]">
                    {formatUzs(totals.totalUzs)} {t.catalog.currency}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
