// Helper module: several named exports
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

const subtract = (a, b) => a - b;
const hidden = 'not exported';

// Another style: list exports at the bottom
export { subtract };
