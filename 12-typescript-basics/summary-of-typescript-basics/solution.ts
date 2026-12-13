// SOLUTION: Summary of TypeScript basics

// TODO 1
type Method = 'GET' | 'POST';
type Movie = {
  readonly id: number;
  title: string;
  rating: number;
  year?: number;
};
const method: Method = 'GET';
console.log(method);
// Output: GET

// TODO 2
const movies: Movie[] = [
  { id: 1, title: 'Up', rating: 8 },
  { id: 2, title: 'Cars', rating: 6 },
  { id: 3, title: 'Coco', rating: 9 },
];
function topTitles(list: Movie[], min: number): string[] {
  return list.filter(m => m.rating >= min).map(m => m.title);
}
console.log(topTitles(movies, 8));
// Output: [ 'Up', 'Coco' ]

// TODO 3
function label(m: Movie): string {
  return `${m.title} (${m.year ?? 'n/a'})`;
}
console.log(label(movies[0]));
// Output: Up (n/a)
