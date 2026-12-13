// Helper module for the exercise: named exports
export const stock = [
  { name: 'apple', qty: 3 },
  { name: 'pear', qty: 0 },
  { name: 'plum', qty: 5 },
];

export function inStock(list) {
  return list.filter((item) => item.qty > 0);
}
