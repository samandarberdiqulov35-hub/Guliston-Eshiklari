import { CATEGORIES, PDF_CATALOG_PRODUCTS } from '../data/pdfCatalog';
import { CategoryMeta, Product } from '../types/catalog';
import { isSupabaseConfigured } from './supabaseConfig';

/**
 * Catalog Repository Interface.
 * Currently backed by the exact structured data imported from the user's attached PDF
 * (`public/assets/aistudio/katalok_fb5c5c63.pdf`).
 * Ready to connect directly to Supabase `products`, `product_variants`, and
 * `product_sizes_stock` tables in Stage 2 without modifying UI components.
 */
export interface CatalogRepository {
  getCategories(): Promise<CategoryMeta[]>;
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getDataSource(): 'supabase' | 'pdf_catalog_seed';
}

export const catalogService: CatalogRepository = {
  async getCategories(): Promise<CategoryMeta[]> {
    // Stage 2: swap to supabase.from('categories').select('*').order('sort_order')
    return CATEGORIES;
  },

  async getProducts(): Promise<Product[]> {
    // Stage 2: swap to supabase.from('products').select('*, product_variants(*, product_sizes_stock(*))')
    return PDF_CATALOG_PRODUCTS;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    return PDF_CATALOG_PRODUCTS.find((p) => p.slug === slug) ?? null;
  },

  getDataSource(): 'supabase' | 'pdf_catalog_seed' {
    return isSupabaseConfigured() ? 'supabase' : 'pdf_catalog_seed';
  },
};
