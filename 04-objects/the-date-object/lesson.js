// Topic: The Date object - creating dates, reading parts, toISOString

// 1. THE CURRENT DATE AND TIME (changes every run)
const now = new Date();
console.log(now instanceof Date);
// Output: true

// 2. A SPECIFIC DATE (year, month, day) - months start at 0!
const date = new Date(2024, 0, 15);
console.log(date.getFullYear(), date.getMonth(), date.getDate());
// Output: 2024 0 15

// 3. TIME PARTS AND DAY OF THE WEEK (0 = Sunday)
const meeting = new Date(2024, 0, 15, 9, 30);
console.log(meeting.getHours(), meeting.getMinutes(), meeting.getDay());
// Output: 9 30 1

// 4. CHANGING A DATE
date.setFullYear(2025);
console.log(date.getFullYear());
// Output: 2025

// 5. toISOString GIVES A STANDARD TEXT FORM (UTC)
console.log(new Date('2024-01-15T10:30:00Z').toISOString());
// Output: 2024-01-15T10:30:00.000Z
