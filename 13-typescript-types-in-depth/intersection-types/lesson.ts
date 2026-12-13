// Topic: Intersection types - A & B combines object types

// (An intersection type means "has everything from A AND everything from B".)

// 1. COMBINE TWO OBJECT TYPES
type Named = { name: string };
type Aged = { age: number };
type Pet = Named & Aged;
const buddy: Pet = { name: 'Buddy', age: 3 };
console.log(buddy);
// Output: { name: 'Buddy', age: 3 }

// @ts-expect-error "age" is missing, Pet needs both parts
const half: Pet = { name: 'Half' };
console.log(half.name);
// Output: Half

// 2. EXTEND A TYPE WITH EXTRA FIELDS (like interface extends)
type Bet = { team: string; price: number };
type PlacedBet = Bet & { id: number; placedAt: string };
const bet: PlacedBet = { team: 'Lions', price: 1.9, id: 7, placedAt: '2026-01-01' };
console.log(bet.id, bet.team);
// Output: 7 Lions

// 3. COMMON IN PROPS - mix shared fields into a component's props
type WithChildren = { children: string };
type ButtonProps = { label: string } & WithChildren;
const props: ButtonProps = { label: 'Save', children: 'Click me' };
console.log(props.label, props.children);
// Output: Save Click me

// 4. SAME PROPERTY, CLASHING TYPES = never
// string & number has no possible value, so the property becomes unusable
type Clash = { id: string } & { id: number };
// @ts-expect-error nothing is both a string and a number
const clash: Clash = { id: 1 };
console.log(clash.id);
// Output: 1
