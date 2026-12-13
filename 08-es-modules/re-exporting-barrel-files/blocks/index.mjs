// Barrel file: re-exports everything so users import from ONE place
export { Hero } from './hero.mjs'; // one named export
export * from './cta.mjs'; // all named exports (NOT the default)
export { default as Banner } from './banner.mjs'; // default becomes a named export
