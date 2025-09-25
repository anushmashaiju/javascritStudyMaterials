const numbers1 = [1, 2, 3, 4];
const squares = numbers1.map(num => num * num);
console.log(squares);

/*num = 1 → 1 * 1 = 1.
num = 2 → 2 * 2 = 4.
num = 3 → 3 * 3 = 9.
num = 4 → 4 * 4 = 16.
Output: [1, 4, 9, 16].*/

const numbers2 = [10, 15, 20, 25, 30];
const evens = numbers2.filter(num => num % 2 === 0);
console.log(evens);

/*num = 10 → even → include.
num = 15 → odd → exclude.
num = 20 → even → include.
num = 25 → odd → exclude.
num = 30 → even → include.
Output: [10, 20, 30].*/

const numbers3 = [1, 2, 3, 4];
const sum = numbers3.reduce((acc, num) => acc + num, 0);
console.log(sum);

/*reduce applies a function to accumulate values into a single result.
Initial acc = 0.
1 + 0 = 1 → new acc = 1.
2 + 1 = 3 → new acc = 3.
3 + 3 = 6 → new acc = 6.
4 + 6 = 10 → new acc = 10.
Output: 10.*/

const numbers4 = [4, 9, 16, 25];
const firstSquareOver10 = numbers4.find(num => num > 10);
console.log(firstSquareOver10);

/*find returns the first element that satisfies the condition.so 25 not used
num = 4 → not greater than 10.
num = 9 → not greater than 10.
num = 16 → greater than 10 → return 16.
Output: 16.*/

const numbers5 = [2, 4, 6, 8];
const areAllEven = numbers5.every(num => num % 2 === 0);
console.log(areAllEven);

/*num = 2 → even → continue.
num = 4 → even → continue.
num = 6 → even → continue.
num = 8 → even → continue.
Output: true.*/

const numbers6 = [1, 3, 5, 6];
const hasEven = numbers6.some(num => num % 2 === 0);
console.log(hasEven);

/*num = 1 → not even.
num = 3 → not even.
num = 5 → not even.
num = 6 → even → return true.
Output: true*/

const numbers7 = [5, 1, 4, 2, 3];
const sorted = numbers7.sort((a, b) => a - b);
console.log(sorted);

/*Compare 5 and 1: 5 - 1 > 0 → 1 comes before 5.
Compare others in similar fashion.
Output: [1, 2, 3, 4, 5].
*/

const fruits = ["apple", "banana", "cherry"];
const hasApple = fruits.includes("apple");
console.log(hasApple);

/*Output: true.*/

const nested = [1, [2, 3], [4, [5]]];
const flattened = nested.flat(2);
console.log(flattened);

/*Depth 1: [1, 2, 3, 4, [5]].
Depth 2: [1, 2, 3, 4, 5].
Output: [1, 2, 3, 4, 5].
*/

const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = arr1.concat(arr2);
console.log(combined);

/*concat merges two or more arrays.
Output: [1, 2, 3, 4].*/

//      index     0  1  2  3
const numbers8 = [1, 2, 3, 4];
arr.splice(2, 1, 99); // Remove 1 element at index 2 and insert 99
console.log(arr);

/*                             
Remove 1 element at index 2 → [1, 2, 4].
Insert 99 at index 2 → [1, 2, 99, 4].
Output: [1, 2, 99, 4].*/

const arr = [10, 20, 30, 40];
const sliced = arr.slice(1, 3);
console.log(sliced);

/*slice returns a subarray from start to end (exclusive).
Start at index 1 → 20.
End before index 3 → 30.
Output: [20, 30].
*/