// EXERCISE: Summary of TypeScript basics
// Solve the TODOs below. Run with: node 12-typescript-basics/summary-of-typescript-basics/exercise.ts

// TODO 1: Create 'type Method' = 'GET' | 'POST' and 'type Movie' with
// readonly id (number), title (string), rating (number), year optional (number)

const movies = [
  { id: 1, title: 'Up', rating: 8 },
  { id: 2, title: 'Cars', rating: 6 },
  { id: 3, title: 'Coco', rating: 9 },
];

// TODO 2: Annotate 'movies' as Movie[]. Write 'topTitles(list: Movie[], min: number): string[]'
// returning titles with rating >= min. Print topTitles(movies, 8)
// Expected output:
// [ 'Up', 'Coco' ]

// TODO 3: Write 'label(m: Movie): string' returning `${title} (${year ?? 'n/a'})`.
// Print label(movies[0])
// Expected output:
// Up (n/a)
console.log(movies.length);
