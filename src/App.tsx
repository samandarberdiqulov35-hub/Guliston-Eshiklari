import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CategoryMeta,
  Language,
  Product,
  ProductVariant,
} from './types/catalog';
import { catalogService } from './services/catalogService';
import {
  addOrIncrementCartItem,
  buildCartItemKey,
  calculateCartTotals,
  getDefaultVariant,
  updateCartItemQuantity,
} from './utils/catalogLogic';
import { useHashRouter } from './utils/useRouter';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { DeliveryPage } from './pages/DeliveryPage';
import { ContactPage } from './pages/ContactPage';

const CART_CACHE_KEY = 'guliston_eshiklari_cart_cache_v1';
const LANG_CACHE_KEY = 'guliston_eshiklari_lang_v1';

function readInitialCart(): CartItem[] {
  try {
    const raw = window.sessionStorage.getItem(CART_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialLanguage(): Language {
  try {
    const saved = window.sessionStorage.getItem(LANG_CACHE_KEY);
    return saved === 'ru' ? 'ru' : 'uz';
  } catch {
    return 'uz';
  }
}

export default function App() {
  const { route, navigate } = useHashRouter();
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [categories, setCategories] = useState<CategoryMeta[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([catalogService.getCategories(), catalogService.getProducts()]).then(
      ([cats, prods]) => {
        if (!active) return;
        setCategories(cats);
        setProducts(prods);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.sessionStorage.setItem(LANG_CACHE_KEY, language);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [language]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(CART_CACHE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [cart]);

  const totals = useMemo(() => calculateCartTotals(cart), [cart]);

  const handleAddConfiguredItem = useCallback(
    (
      product: Product,
      variant: ProductVariant,
      selectedSizeCm: number | null,
      quantity: number
    ) => {
      const incoming: CartItem = {
        key: buildCartItemKey(product.id, variant.id, selectedSizeCm),
        productId: product.id,
        slug: product.slug,
        productName: product.name,
        variantId: variant.id,
        variantLabel: variant.label,
        doorType: variant.doorType,
        imageUrl: variant.imageUrl,
        unitPriceUzs: variant.priceUzs,
        selectedSizeCm,
        quantity,
      };
      setCart((prev) => addOrIncrementCartItem(prev, incoming));
      setRecentlyAddedId(product.id);
      window.setTimeout(() => {
        setRecentlyAddedId((cur) => (cur === product.id ? null : cur));
      }, 1500);
    },
    []
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const def = getDefaultVariant(product);
      const defaultSize = def.sizesStock.length > 0 ? def.sizesStock[0].widthCm : null;
      handleAddConfiguredItem(product, def, defaultSize, 1);
    },
    [handleAddConfiguredItem]
  );

  const handleQuickOrderNow = useCallback(
    (
      product: Product,
      variant: ProductVariant,
      selectedSizeCm: number | null,
      quantity: number
    ) => {
      handleAddConfiguredItem(product, variant, selectedSizeCm, quantity);
      navigate('#/checkout');
    },
    [handleAddConfiguredItem, navigate]
  );

  const handleUpdateQty = useCallback((key: string, qty: number) => {
    setCart((prev) => updateCartItemQuantity(prev, key, qty));
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleOrderCompleted = useCallback(() => {
    setCart([]);
  }, []);

  const activeProduct = useMemo(() => {
    if (route.page !== 'product' || !route.slug) return undefined;
    return products.find((p) => p.slug === route.slug);
  }, [route.page, route.slug, products]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E2022]">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        currentPage={route.page}
        onNavigate={navigate}
        cartCount={totals.totalItems}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            language={language}
            categories={categories}
            products={products}
            onNavigate={navigate}
            onQuickAdd={handleQuickAdd}
            recentlyAddedId={recentlyAddedId}
          />
        )}

        {route.page === 'catalog' && (
          <CatalogPage
            language={language}
            categories={categories}
            products={products}
            initialCategory={route.categoryParam ?? 'all'}
            onNavigate={navigate}
            onQuickAdd={handleQuickAdd}
            recentlyAddedId={recentlyAddedId}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={products}
            categories={categories}
            language={language}
            onNavigate={navigate}
            onAddConfiguredItem={handleAddConfiguredItem}
            onQuickOrderNow={handleQuickOrderNow}
            onQuickAddRelated={handleQuickAdd}
            recentlyAddedId={recentlyAddedId}
          />
        )}

        {route.page === 'cart' && (
          <CartPage
            items={cart}
            language={language}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onNavigate={navigate}
          />
        )}

        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            language={language}
            onNavigate={navigate}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        {route.page === 'about' && (
          <AboutPage language={language} onNavigate={navigate} />
        )}

        {route.page === 'delivery' && (
          <DeliveryPage language={language} onNavigate={navigate} />
        )}

        {route.page === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer language={language} onNavigate={navigate} />

      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        language={language}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onNavigate={navigate}
      />
    </div>
  );
}
