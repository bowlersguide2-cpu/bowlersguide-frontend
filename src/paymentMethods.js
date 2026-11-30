export const PAYMENT_METHOD_LABELS = {
  manual: 'Manual',
  card: 'Card',
  paypal: 'PayPal',
  cashapp: 'Cash App',
  chime: 'Chime',
  zelle: 'Zelle',
  etransfer: 'E-Transfer',
  applepay: 'Apple Pay',
};

export const PAYMENT_METHOD_OPTIONS = [
  ['paypal', PAYMENT_METHOD_LABELS.paypal],
  ['cashapp', PAYMENT_METHOD_LABELS.cashapp],
  ['chime', PAYMENT_METHOD_LABELS.chime],
  ['zelle', PAYMENT_METHOD_LABELS.zelle],
  ['etransfer', PAYMENT_METHOD_LABELS.etransfer],
  ['applepay', PAYMENT_METHOD_LABELS.applepay],
];

export function getPaymentMethodLabel(value) {
  return PAYMENT_METHOD_LABELS[value] || value || PAYMENT_METHOD_LABELS.manual;
}

export function buildOrderContactMessage(order) {
  const orderCode = String(order._id || '').slice(-8).toUpperCase();
  const items = (order.items || []).map((item) => `${item.name} x${item.quantity || 1}`).join(', ');
  return [
    'Hello, I placed an order with Bowlers Guide.',
    `Order code: ${orderCode}`,
    items && `Items: ${items}`,
    `Total: $${Number(order.total || 0).toFixed(2)}`,
    `Payment method: ${getPaymentMethodLabel(order.paymentMethod)}`,
    'Please confirm my order and payment details.',
  ].filter(Boolean).join('\n');
}
