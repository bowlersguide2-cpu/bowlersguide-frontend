export function sortProductsByPrice(products, sortOrder) {
  if (sortOrder === 'default') return products;

  const direction = sortOrder === 'price-asc' ? 1 : -1;
  return products
    .map((product, index) => ({ product, index }))
    .sort((left, right) => {
      const leftPrice = Number(left.product.price);
      const rightPrice = Number(right.product.price);
      const priceDifference = (Number.isFinite(leftPrice) ? leftPrice : 0)
        - (Number.isFinite(rightPrice) ? rightPrice : 0);
      return priceDifference * direction || left.index - right.index;
    })
    .map(({ product }) => product);
}
