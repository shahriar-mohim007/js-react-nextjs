// EXERCISE: Strictness and null checks
// Solve the TODOs below. Run with: node 14-typescript-in-practice/strictness-and-null-checks/exercise.ts

type Product = { id: number; name: string; price?: number; discount?: { percent: number } };

const products: Product[] = [
  { id: 1, name: 'Stick', price: 100, discount: { percent: 10 } },
  { id: 2, name: 'Puck', price: 5 },
  { id: 3, name: 'Net' },
];

// TODO 1: findProduct(id) returns Product | undefined. Add the return type.
function findProduct(id: number) {
  return products.find((product) => product.id === id);
}

// TODO 2: productLabel(id): string
// Returns the product name, or 'unknown' when it does not exist. Use ?. and ??
function productLabel(id: number): string {
  return 'TODO';
}

// TODO 3: finalPrice(id): number
// price minus discount percent. No discount -> price. No price (or no product) -> 0.
// Do NOT use the ! operator.
function finalPrice(id: number): number {
  return -1;
}

console.log(findProduct(2)?.name, findProduct(99));
// Expected output: Puck undefined

console.log(productLabel(3), productLabel(99));
// Expected output: Net unknown

console.log(finalPrice(1), finalPrice(2), finalPrice(3), finalPrice(99));
// Expected output: 90 5 0 0
