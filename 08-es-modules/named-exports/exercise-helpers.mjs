// Helper module for the exercise
export const taxRate = 0.2;

export function withTax(price) {
  return price + price * taxRate;
}

export function applyDiscount(price, percent) {
  return price - (price * percent) / 100;
}
