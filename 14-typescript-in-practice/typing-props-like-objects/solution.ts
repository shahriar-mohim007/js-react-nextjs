// SOLUTION: Typing props-like objects

type Props = {
  title?: string;
  limit: number;
  onSelect: (id: string) => void;
};

const allIds = ['t1', 't2', 't3', 't4'];

// TODO 1
function renderList({ title = 'Teams', limit, onSelect }: Props): string {
  const shown = allIds.slice(0, limit);
  if (shown.length > 0) {
    onSelect(shown[0]);
  }
  return title + ': ' + shown.join(', ');
}

// TODO 2
type BadgeProps = { label: string; count?: number; onClick: () => void };

function renderBadge({ label, count = 0, onClick }: BadgeProps): string {
  onClick();
  return label + ' (' + count + ')';
}

function main() {
  console.log(renderList({ limit: 2, onSelect: () => {} }));
  // Output: Teams: t1, t2

  // TODO 3
  let clicks = 0;
  const countClick = () => {
    clicks += 1;
  };

  console.log(renderBadge({ label: 'Alerts', onClick: countClick }));
  // Output: Alerts (0)

  console.log(clicks);
  // Output: 1
}
main();
