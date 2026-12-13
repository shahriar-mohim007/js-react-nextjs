// EXERCISE: Typing props-like objects
// Solve the TODOs below. Run with: node 14-typescript-in-practice/typing-props-like-objects/exercise.ts

type Props = {
  title?: string;
  limit: number;
  onSelect: (id: string) => void;
};

const allIds = ['t1', 't2', 't3', 't4'];

// TODO 1: renderList is untyped on purpose (the object has the wrong type 'object').
// Destructure { title, limit, onSelect } in the parameter, type it as Props,
// default title to 'Teams', and return 'Teams: t1, t2' style text (title + ': ' + ids joined by ', ').
function renderList(props: object): string {
  return 'TODO';
}

// TODO 2: define type BadgeProps = { label: string; count?: number; onClick: () => void }
// then write renderBadge({ label, count = 0, onClick }: BadgeProps): string
// It calls onClick() once and returns label + ' (' + count + ')'.
// Then update the call in main: renderBadge({ label: 'Alerts', onClick: ... }) (see TODO 3).
function renderBadge(label: string): string {
  return label; // replace
}

// TODO 3: make a variable `clicks` (number, starts at 0) and a callback `countClick`
// that adds 1. Pass it as onClick to renderBadge, then print clicks.
// (Write your code in main below.)

function main() {
  console.log(renderList({ limit: 2, onSelect: () => {} }));
  // Expected output: Teams: t1, t2

  console.log(renderBadge('Alerts'));
  // Expected output: Alerts (0)

  // TODO 3 goes here
  // Expected output: 1
}
main();
