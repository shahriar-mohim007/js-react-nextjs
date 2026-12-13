// SOLUTION: Strictness and null checks

type Product = { id: number; name: string; price?: number; discount?: { percent: number } };

const products: Product[] = [
  { id: 1, name: 'Stick', price: 100, discount: { percent: 10 } },
  { id: 2, name: 'Puck', price: 5 },
  { id: 3, name: 'Net' },
];

// TODO 1
function findProduct(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

// TODO 2
function productLabel(id: number): string {
  return findProduct(id)?.name ?? 'unknown';
}

// TODO 3
function finalPrice(id: number): number {
  const product = findProduct(id);
  const price = product?.price ?? 0;
  const percent = product?.discount?.percent ?? 0;
  return price - (price * percent) / 100;
}

console.log(findProduct(2)?.name, findProduct(99));
// Output: Puck undefined

console.log(productLabel(3), productLabel(99));
// Output: Net unknown

console.log(finalPrice(1), finalPrice(2), finalPrice(3), finalPrice(99));
// Output: 90 5 0 0
