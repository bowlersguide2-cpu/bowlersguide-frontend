import assert from 'node:assert/strict';
import test from 'node:test';
import { sortProductsByPrice } from './priceSort.js';

const products = [
  { name: 'Mid-price', price: 20 },
  { name: 'Low-price', price: 10 },
  { name: 'Same-price', price: 10 },
  { name: 'High-price', price: 30 },
];

test('default price sort preserves the original product order', () => {
  assert.deepEqual(sortProductsByPrice(products, 'default'), products);
});

test('sorts by ascending and descending price while keeping ties stable', () => {
  assert.deepEqual(
    sortProductsByPrice(products, 'price-asc').map((product) => product.name),
    ['Low-price', 'Same-price', 'Mid-price', 'High-price'],
  );
  assert.deepEqual(
    sortProductsByPrice(products, 'price-desc').map((product) => product.name),
    ['High-price', 'Mid-price', 'Low-price', 'Same-price'],
  );
});
