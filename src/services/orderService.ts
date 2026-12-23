import { BUSINESS_INFO } from '../data/business';
import {
  InquiryInput,
  InquiryResult,
  OrderSubmissionInput,
  SubmittedOrder,
} from '../types/catalog';
import {
  calculateCartTotals,
  formatInquiryTelegramMessage,
  formatOrderTelegramMessage,
  generateOrderCode,
} from '../utils/catalogLogic';

/**
 * Order & Inquiry Service.
 * Stage 1: generates a structured order code and ready-to-send Telegram message
 * targeting the real business Telegram (`https://t.me/Guliston_eshik_ustalari`).
 * Stage 2: persist to Supabase `orders` / `order_items` / `inquiries` and trigger
 * a server-side `/api/orders` route holding TELEGRAM_BOT_TOKEN securely.
 */
export async function submitOrder(
  input: OrderSubmissionInput
): Promise<SubmittedOrder> {
  const orderCode = generateOrderCode();
  const totals = calculateCartTotals(input.items);
  const formattedMessage = formatOrderTelegramMessage(orderCode, input);

  return {
    orderCode,
    createdAtIso: new Date().toISOString(),
    totalUzs: totals.totalUzs,
    hasUnpricedItems: totals.hasUnpricedItems,
    input,
    formattedMessage,
    telegramUrl: BUSINESS_INFO.telegramUrl,
    persistedToSupabase: false,
  };
}

export async function submitInquiry(input: InquiryInput): Promise<InquiryResult> {
  const formattedMessage = formatInquiryTelegramMessage(input);
  return {
    createdAtIso: new Date().toISOString(),
    formattedMessage,
    telegramUrl: BUSINESS_INFO.telegramUrl,
    persistedToSupabase: false,
  };
}
