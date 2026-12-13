// Topic: Equality Operators - strict (===) vs loose (==) and type coercion
// NOTE: this is the one lesson where we use == on purpose, to show why to avoid it.

// 1. STRICT EQUALITY (===): same value AND same type
console.log(1 === 1);
// Output: true
console.log(1 === '1');
// Output: false

// 2. LOOSE EQUALITY (==): converts types first (type coercion)
console.log(1 == '1');
// Output: true
console.log(0 == false);
// Output: true
console.log('' == 0);
// Output: true
console.log(null == undefined);
// Output: true

// 3. THE SAME CASES WITH ===
console.log(0 === false, '' === 0, null === undefined);
// Output: false false false

// 4. NOT EQUAL: !== (strict) vs != (loose)
console.log(1 !== '1');
// Output: true
console.log(1 != '1');
// Output: false

// 5. ODDITY: NaN is never equal to anything, even itself
console.log(NaN === NaN);
// Output: false

// Rule: always use === and !==
