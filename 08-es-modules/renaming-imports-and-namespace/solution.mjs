// SOLUTION: Renaming imports and namespace imports

import { area as getArea } from './exercise-helpers.mjs';
import * as shapes from './exercise-helpers.mjs';

// SOLUTION 1: rename with 'as'
console.log(getArea(3, 4));
// Output: 12

// SOLUTION 2: namespace import
console.log(shapes.perimeter(3, 4));
// Output: 14

// SOLUTION 3: use several names from the namespace
console.log(`${shapes.area(2, 5)} ${shapes.unit}`);
// Output: 10 cm
