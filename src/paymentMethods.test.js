import assert from 'node:assert/strict';
import test from 'node:test';
import { buildOrderContactMessage, getPaymentMethodLabel } from './paymentMethods.js';

test('formats new payment methods for order messages', () => {
  const order = {
    _id: '0123456789abcdef01234567',
    items: [{ name: 'Bowling ball', quantity: 1 }],
    total: 99.95,
    paymentMethod: 'etransfer',
  };

  assert.equal(getPaymentMethodLabel('applepay'), 'Apple Pay');
  assert.match(buildOrderContactMessage(order), /Payment method: E-Transfer/);
  assert.match(buildOrderContactMessage({ ...order, paymentMethod: 'applepay' }), /Payment method: Apple Pay/);
});
