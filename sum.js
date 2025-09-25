let sum = 0;
const numbers = [5, 0, -1, 3];

numbers.forEach(num => {
    if (num > 0) {
        sum += num;
    }
});
console.log(sum);


/*
num = 5:
if (num > 0) → true (5 is positive).
sum = sum + 5 = 0 + 5 = 5.

num = 0:
if (num > 0) → false (0 is not positive).
sum remains 5.

num = -1:
if (num > 0) → false (-1 is not positive).
sum remains 5.

num = 3:
if (num > 0) → true (3 is positive).
sum = sum + 3 = 5 + 3 = 8.
*/


const arr = [1, 2, 3, 4, 5];
const result = arr.filter(num => num % 2 === 0);
console.log(result);


/*checks odd or even
num = 1:
1 % 2 === 0 → false (1 is odd).
Not included in the result.

num = 2:
2 % 2 === 0 → true (2 is even).
Included in the result.

num = 3:
3 % 2 === 0 → false (3 is odd).
Not included in the result.

num = 4:
4 % 2 === 0 → true (4 is even).
Included in the result.

num = 5:
5 % 2 === 0 → false (5 is odd).
Not included in the result.

Final Output: [2, 4].
*/


let count = 0;
const array = [undefined, null, 0, 1, "hello", "", NaN, true, false];

arr.forEach(item => {
    if (item) {
        count++;
    }
});
console.log(count);

/*ans:3

item = undefined:
if (item) → false (undefined is falsy).
count remains 0.

item = null:
if (item) → false (null is falsy).
count remains 0.

item = 0:
if (item) → false (0 is falsy).
count remains 0.

item = 1:
if (item) → true (1 is truthy).
count = 0 + 1 = 1.

item = "hello":
if (item) → true (non-empty strings are truthy).
count = 1 + 1 = 2.

item = "":
if (item) → false (empty string is falsy).
count remains 2.

item = NaN:
if (item) → false (NaN is falsy).
count remains 2.

item = true:
if (item) → true (true is truthy).
count = 2 + 1 = 3.

item = false:
if (item) → false (false is falsy).
count remains 3.
*/

let total = 1;
const nums = [1, 2, 3, 4];

nums.forEach(num => {
    total *= num;
});
console.log(total);

/*num = 1: total = total * 1 = 1 * 1 = 1.
num = 2: total = total * 2 = 1 * 2 = 2.
num = 3: total = total * 3 = 2 * 3 = 6.
num = 4: total = total * 4 = 6 * 4 = 24.
Final Output: 24.
*/