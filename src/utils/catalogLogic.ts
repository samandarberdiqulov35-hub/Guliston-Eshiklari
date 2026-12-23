import {
  CartItem,
  CategoryId,
  DoorType,
  InquiryInput,
  Language,
  OrderSubmissionInput,
  Product,
  ProductVariant,
  SortOption,
} from '../types/catalog';
import { BUSINESS_INFO } from '../data/business';

export function formatUzs(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return '';
  }
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function getDefaultVariant(product: Product): ProductVariant {
  return product.variants.find((v) => v.isDefault) ?? product.variants[0];
}

export function getProductPriceRange(product: Product): {
  min: number | null;
  max: number | null;
} {
  const prices = product.variants
    .map((v) => v.priceUzs)
    .filter((p): p is number => typeof p === 'number' && Number.isFinite(p));
  if (prices.length === 0) return { min: null, max: null };
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function getVariantTotalStock(variant: ProductVariant): number | null {
  if (!variant.sizesStock || variant.sizesStock.length === 0) {
    return null;
  }
  return variant.sizesStock.reduce((sum, s) => sum + s.stockQty, 0);
}

export function getProductTotalStock(product: Product): number | null {
  let hasAny = false;
  let total = 0;
  for (const variant of product.variants) {
    const qty = getVariantTotalStock(variant);
    if (qty !== null) {
      hasAny = true;
      total += qty;
    }
  }
  return hasAny ? total : null;
}

export interface CatalogFilterParams {
  search: string;
  category: CategoryId | 'all';
  doorType: DoorType | 'all';
  sort: SortOption;
  language: Language;
}

export function filterAndSortProducts(
  products: Product[],
  params: CatalogFilterParams
): Product[] {
  const query = params.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (params.category !== 'all' && product.categoryId !== params.category) {
      return false;
    }
    if (
      params.doorType !== 'all' &&
      !product.variants.some((v) => v.doorType === params.doorType)
    ) {
      return false;
    }
    if (query.length > 0) {
      const hay = [
        product.sku,
        product.name.uz,
        product.name.ru,
        product.description.uz,
        product.description.ru,
        product.specs.factory ?? '',
        product.specs.coating?.uz ?? '',
        product.specs.coating?.ru ?? '',
        ...product.variants.flatMap((v) => [
          v.label.uz,
          v.label.ru,
          v.color?.uz ?? '',
          v.color?.ru ?? '',
        ]),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (params.sort === 'price_asc') {
    sorted.sort((a, b) => {
      const pa = getProductPriceRange(a).min ?? Number.POSITIVE_INFINITY;
      const pb = getProductPriceRange(b).min ?? Number.POSITIVE_INFINITY;
      return pa - pb;
    });
  } else if (params.sort === 'price_desc') {
    sorted.sort((a, b) => {
      const pa = getProductPriceRange(a).max ?? Number.NEGATIVE_INFINITY;
      const pb = getProductPriceRange(b).max ?? Number.NEGATIVE_INFINITY;
      return pb - pa;
    });
  } else if (params.sort === 'name_asc') {
    sorted.sort((a, b) =>
      a.name[params.language].localeCompare(b.name[params.language], params.language)
    );
  }
  return sorted;
}

export function buildCartItemKey(
  productId: string,
  variantId: string,
  selectedSizeCm: number | null
): string {
  return `${productId}::${variantId}::${selectedSizeCm ?? 'auto'}`;
}

export function addOrIncrementCartItem(items: CartItem[], incoming: CartItem): CartItem[] {
  const existingIndex = items.findIndex((item) => item.key === incoming.key);
  if (existingIndex === -1) {
    return [...items, incoming];
  }
  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + incoming.quantity }
      : item
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  key: string,
  quantity: number
): CartItem[] {
  if (quantity <= 0) {
    return items.filter((item) => item.key !== key);
  }
  return items.map((item) => (item.key === key ? { ...item, quantity } : item));
}

export function calculateCartTotals(items: CartItem[]): {
  totalItems: number;
  totalUzs: number;
  hasUnpricedItems: boolean;
} {
  let totalItems = 0;
  let totalUzs = 0;
  let hasUnpricedItems = false;
  for (const item of items) {
    totalItems += item.quantity;
    if (item.unitPriceUzs === null) {
      hasUnpricedItems = true;
    } else {
      totalUzs += item.unitPriceUzs * item.quantity;
    }
  }
  return { totalItems, totalUzs, hasUnpricedItems };
}

export function isValidUzPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 13;
}

export function generateOrderCode(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GE-${y}${m}${d}-${rand}`;
}

export function formatOrderTelegramMessage(
  orderCode: string,
  input: OrderSubmissionInput
): string {
  const { language } = input;
  const serviceMap = {
    delivery_install:
      language === 'uz'
        ? 'Yetkazish + O‘lchov va O‘rnatish'
        : 'Доставка + Замер и Установка',
    delivery: language === 'uz' ? 'Faqat yetkazib berish' : 'Только доставка',
    pickup: language === 'uz' ? 'O‘zim olib ketaman' : 'Самовывоз',
  };

  const totals = calculateCartTotals(input.items);
  const currency = language === 'uz' ? 'so‘m' : 'сум';

  const lines = [
    `${BUSINESS_INFO.brand} — ${language === 'uz' ? 'Yangi buyurtma' : 'Новый заказ'}`,
    `${language === 'uz' ? 'Buyurtma raqami' : 'Номер'}: ${orderCode}`,
    `—`,
    `${language === 'uz' ? 'Mijoz' : 'Клиент'}: ${input.customerName.trim()}`,
    `${language === 'uz' ? 'Telefon' : 'Телефон'}: ${input.customerPhone.trim()}`,
    `${language === 'uz' ? 'Manzil' : 'Адрес'}: ${input.deliveryAddress.trim()}`,
    `${language === 'uz' ? 'Xizmat' : 'Услуга'}: ${serviceMap[input.serviceType]}`,
  ];

  if (input.comment.trim()) {
    lines.push(`${language === 'uz' ? 'Izoh' : 'Комментарий'}: ${input.comment.trim()}`);
  }

  lines.push(`—`);
  lines.push(language === 'uz' ? 'Mahsulotlar:' : 'Товары:');
  for (const item of input.items) {
    const sizeText = item.selectedSizeCm
      ? `${item.selectedSizeCm} ${language === 'uz' ? 'sm' : 'см'}`
      : language === 'uz'
      ? 'o‘lcham aniqlanadi'
      : 'размер уточняется';
    const priceText =
      item.unitPriceUzs !== null
        ? `${formatUzs(item.unitPriceUzs * item.quantity)} ${currency}`
        : language === 'uz'
        ? 'narx so‘rov bo‘yicha'
        : 'цена по запросу';
    lines.push(
      `• ${item.productName[language]} (${item.variantLabel[language]}, ${sizeText}) × ${item.quantity} — ${priceText}`
    );
  }
  lines.push(`—`);
  lines.push(
    `${language === 'uz' ? 'Jami' : 'Итого'}: ${formatUzs(totals.totalUzs)} ${currency}`
  );
  return lines.join('\n');
}

export function formatInquiryTelegramMessage(input: InquiryInput): string {
  const { language } = input;
  const lines = [
    `${BUSINESS_INFO.brand} — ${language === 'uz' ? 'Maslahat so‘rovi' : 'Запрос консультации'}`,
    `${language === 'uz' ? 'Ism' : 'Имя'}: ${input.name.trim()}`,
    `${language === 'uz' ? 'Telefon' : 'Телефон'}: ${input.phone.trim()}`,
  ];
  if (input.message.trim()) {
    lines.push(`${language === 'uz' ? 'Xabar' : 'Сообщение'}: ${input.message.trim()}`);
  }
  return lines.join('\n');
}
