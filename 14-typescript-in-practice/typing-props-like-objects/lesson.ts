// Topic: Typing props-like objects
// In React, a component takes ONE object of "props". We type that object with a type alias.
// Here we use plain functions: the typing idea is identical.

// 1. A Props TYPE: ? = optional, (id: string) => void = a callback
type Props = {
  title?: string;
  limit: number;
  onSelect: (id: string) => void;
};

const allIds = ['t1', 't2', 't3', 't4'];

// 2. DESTRUCTURE IN THE PARAMETER, TYPE IT WITH Props, GIVE OPTIONAL PROPS DEFAULTS
function renderList({ title = 'Teams', limit, onSelect }: Props): string {
  const shown = allIds.slice(0, limit);
  if (shown.length > 0) {
    onSelect(shown[0]); // call the callback prop
  }
  return title + ': ' + shown.join(', ');
}

// 3. A SECOND Props TYPE BUILT FROM THE FIRST (Omit removes keys, & adds keys)
type CardProps = Omit<Props, 'limit'> & { highlighted?: boolean };

function renderCard({ title = 'Untitled', highlighted = false, onSelect }: CardProps): string {
  onSelect('card');
  return highlighted ? '*' + title + '*' : title;
}

const picked: string[] = [];
const remember = (id: string) => {
  picked.push(id);
};

console.log(renderList({ limit: 2, onSelect: remember }));
// Output: Teams: t1, t2

console.log(renderList({ title: 'Top', limit: 3, onSelect: remember }));
// Output: Top: t1, t2, t3

// @ts-expect-error limit must be a number, not a string
console.log(renderList({ limit: '1', onSelect: remember }));
// Output: Teams: t1

console.log(renderCard({ highlighted: true, onSelect: remember }), renderCard({ title: 'Plain', onSelect: remember }));
// Output: *Untitled* Plain

console.log(picked);
// Output: [ 't1', 't1', 't1', 'card', 'card' ]
