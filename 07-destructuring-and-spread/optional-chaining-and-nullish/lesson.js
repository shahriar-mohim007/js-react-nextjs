// Topic: Optional chaining (?.) and nullish coalescing (??) - safe access and safe defaults

const user = { name: 'Sara', address: { city: 'Dhaka' } };
const guest = { name: 'Guest' };

// 1. ?. STOPS AND GIVES undefined INSTEAD OF THROWING
console.log(user.address?.city);
// Output: Dhaka
console.log(guest.address?.city);
// Output: undefined
// guest.address.city (no ?.) would throw a TypeError

// 2. ?.() CALLS ONLY IF IT EXISTS, ?.[] INDEXES ONLY IF IT EXISTS
const api = { greet() { return 'hi'; } };
console.log(api.greet?.());
// Output: hi
console.log(api.logout?.());
// Output: undefined
const list = null;
console.log(list?.[0]);
// Output: undefined

// 3. ?? vs ||: || REPLACES ALL FALSY VALUES, ?? ONLY null AND undefined
const count = 0;
const text = '';
console.log(count || 10, count ?? 10);
// Output: 10 0
console.log([text || 'empty'], [text ?? 'none']);
// Output: [ 'empty' ] [ '' ]

// 4. COMBINED: SAFE ACCESS + DEFAULT
console.log(guest.address?.city ?? 'Unknown city');
// Output: Unknown city
