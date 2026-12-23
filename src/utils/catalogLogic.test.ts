import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementCartItem,
  buildCartItemKey,
  calculateCartTotals,
  filterAndSortProducts,
  formatOrderTelegramMessage,
  formatUzs,
  getProductPriceRange,
  getProductTotalStock,
  isValidUzPhone,
  updateCartItemQuantity,
} from './catalogLogic';
import { PDF_CATALOG_PRODUCTS } from '../data/pdfCatalog';
import { CartItem } from '../types/catalog';

test('formatUzs formats integer prices with space grouping', () => {
  assert.equal(formatUzs(1800000), '1 800 000');
  assert.equal(formatUzs(2400000), '2 400 000');
  assert.equal(formatUzs(null), '');
});

test('PDF catalog preserves exact Chester stock counts and null for unspecified models', () => {
  const chester = PDF_CATALOG_PRODUCTS.find((p) => p.slug === 'chester-white');
  assert.ok(chester);
  assert.equal(getProductTotalStock(chester), 148 + 50 + 50 + 15 + 30 + 15 + 15);
  assert.deepEqual(getProductPriceRange(chester), { min: 2100000, max: 2400000 });

  const h70 = PDF_CATALOG_PRODUCTS.find((p) => p.slug === 'h-70-grey-nj');
  assert.ok(h70);
  assert.equal(getProductTotalStock(h70), null);
  assert.deepEqual(getProductPriceRange(h70), { min: 1700000, max: 1800000 });
});

test('filterAndSortProducts filters by category, doorType, search, and sorts by price', () => {
  const modernDO = filterAndSortProducts(PDF_CATALOG_PRODUCTS, {
    search: '',
    category: 'modern',
    doorType: 'DO',
    sort: 'price_asc',
    language: 'uz',
  });
  assert.ok(modernDO.length > 0);
  assert.ok(modernDO.every((p) => p.categoryId === 'modern'));
  assert.ok(modernDO.every((p) => p.variants.some((v) => v.doorType === 'DO')));

  for (let i = 1; i < modernDO.length; i += 1) {
    const prev = getProductPriceRange(modernDO[i - 1]).min ?? 0;
    const curr = getProductPriceRange(modernDO[i]).min ?? 0;
    assert.ok(prev <= curr);
  }

  const byQuery = filterAndSortProducts(PDF_CATALOG_PRODUCTS, {
    search: 'Chester',
    category: 'all',
    doorType: 'all',
    sort: 'default',
    language: 'uz',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].slug, 'chester-white');
});

test('cart state transitions calculate exact subtotals and item counts', () => {
  const itemA: CartItem = {
    key: buildCartItemKey('h-70-grey-nj', 'h-70-grey-do', null),
    productId: 'h-70-grey-nj',
    slug: 'h-70-grey-nj',
    productName: { uz: 'H-70 Grey NJ', ru: 'H-70 Grey NJ' },
    variantId: 'h-70-grey-do',
    variantLabel: { uz: 'Oynali', ru: 'Со стеклом' },
    doorType: 'DO',
    imageUrl: '/assets/catalog/door_01.jpg',
    unitPriceUzs: 1800000,
    selectedSizeCm: null,
    quantity: 1,
  };
  let cart = addOrIncrementCartItem([], itemA);
  cart = addOrIncrementCartItem(cart, { ...itemA, quantity: 2 });
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);
  assert.deepEqual(calculateCartTotals(cart), {
    totalItems: 3,
    totalUzs: 5400000,
    hasUnpricedItems: false,
  });

  cart = updateCartItemQuantity(cart, itemA.key, 0);
  assert.equal(cart.length, 0);
});

test('phone validation and Telegram message formatting work cleanly', () => {
  assert.equal(isValidUzPhone('+998 50 737 04 00'), true);
  assert.equal(isValidUzPhone('507370400'), true);
  assert.equal(isValidUzPhone('12345'), false);

  const msg = formatOrderTelegramMessage('GE-20261222-1042', {
    customerName: 'Sardor',
    customerPhone: '+998 50 737 04 00',
    deliveryAddress: 'Guliston, Samarqand ko‘cha',
    serviceType: 'delivery_install',
    comment: '2-qavat',
    language: 'uz',
    items: [
      {
        key: 'k1',
        productId: 'chester-white',
        slug: 'chester-white',
        productName: { uz: 'Chester oq emal', ru: 'Честер' },
        variantId: 'chester-dg',
        variantLabel: { uz: 'Gluxoy (DG)', ru: 'ДГ' },
        doorType: 'DG',
        imageUrl: '/assets/catalog/door_27_dg.jpg',
        unitPriceUzs: 2100000,
        selectedSizeCm: 80,
        quantity: 2,
      },
    ],
  });
  assert.ok(msg.includes('GE-20261222-1042'));
  assert.ok(msg.includes('4 200 000 so‘m'));
  assert.ok(msg.includes('80 sm'));
});
