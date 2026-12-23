export type Language = 'uz' | 'ru';

export type RoutePage =
  | 'home'
  | 'catalog'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'delivery'
  | 'contact';

export type DoorType = 'DG' | 'DO';

export type CategoryId = 'classic' | 'modern' | 'emalit' | 'special';

export type SortOption = 'default' | 'price_asc' | 'price_desc' | 'name_asc';

export type ServiceType = 'delivery_install' | 'delivery' | 'pickup';

export interface LocalizedText {
  uz: string;
  ru: string;
}

export interface ProductSizeStock {
  widthCm: number;
  stockQty: number;
}

export interface ProductVariant {
  id: string;
  label: LocalizedText;
  doorType: DoorType;
  color?: LocalizedText;
  priceUzs: number | null;
  imageUrl: string;
  sizesStock: ProductSizeStock[];
  isDefault?: boolean;
}

export interface ProductSpecs {
  coating?: LocalizedText;
  thicknessMm?: number;
  weightKg?: string;
  origin?: LocalizedText;
  factory?: string;
  edges?: LocalizedText;
  availableColors?: LocalizedText[];
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  categoryId: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  specs: ProductSpecs;
  variants: ProductVariant[];
  galleryImages?: string[];
  featured: boolean;
  freeGulistonDeliveryNote?: boolean;
  sourcePdfPages: number[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  coverImageUrl: string;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  productName: LocalizedText;
  variantId: string;
  variantLabel: LocalizedText;
  doorType: DoorType;
  imageUrl: string;
  unitPriceUzs: number | null;
  selectedSizeCm: number | null;
  quantity: number;
}

export interface OrderSubmissionInput {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  serviceType: ServiceType;
  comment: string;
  language: Language;
  items: CartItem[];
}

export interface SubmittedOrder {
  orderCode: string;
  createdAtIso: string;
  totalUzs: number;
  hasUnpricedItems: boolean;
  input: OrderSubmissionInput;
  formattedMessage: string;
  telegramUrl: string;
  persistedToSupabase: boolean;
}

export interface InquiryInput {
  name: string;
  phone: string;
  message: string;
  language: Language;
}

export interface InquiryResult {
  createdAtIso: string;
  formattedMessage: string;
  telegramUrl: string;
  persistedToSupabase: boolean;
}
