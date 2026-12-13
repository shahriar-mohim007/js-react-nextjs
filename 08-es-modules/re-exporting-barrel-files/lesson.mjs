// Topic: Re-exporting and barrel files

// 1. THE IDEA
// Without a barrel: three imports from three files.
// With a barrel: blocks/index.mjs re-exports them, so you import from one place.

// 2. RE-EXPORT SYNTAX (see blocks/index.mjs)
//    export { Hero } from './hero.mjs';              <- one name
//    export * from './cta.mjs';                      <- all named exports
//    export { default as Banner } from './banner.mjs'; <- default -> named
// Note: export * does NOT include the default export.

// 3. IMPORT FROM THE BARREL
// Node needs the full file path: './blocks/index.mjs', not './blocks'.
import { Hero, Cta, Banner, ctaLabel } from './blocks/index.mjs';

console.log(Hero());
console.log(Cta());
console.log(Banner());
console.log(ctaLabel);
// Output: Hero block
// Output: CTA block
// Output: Banner block
// Output: Click me

// 4. COLLECT THINGS IN A LIST
import { allBlocks } from './blocks/all-blocks.mjs';

console.log(allBlocks.map((block) => block()));
// Output: [ 'Hero block', 'CTA block', 'Banner block' ]

// Next.js: src/blocks/allBlocks.ts collects blocks the same way.
// (Bundlers like Next.js also resolve './blocks' to its index file.)
