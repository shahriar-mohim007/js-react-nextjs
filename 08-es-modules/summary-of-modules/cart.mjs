// Helper module: named export
export function total(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
