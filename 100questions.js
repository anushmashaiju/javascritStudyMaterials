
//Check the object empty or not
const obj = {}
if (Object.keys(obj).length === 0) {
    console.log("object is empty");

} else {
    console.log("object is not empty");
}

////////////////////////////////////////////////////////////////////////////////////////
//Write a function to reverse a string.

let str = "hello"
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i]
    }
    return reversed
}
console.log(reverseString(str));
//or
console.log(reverseString('hello'));               //so we can remove let str ="hello"

//or

function reverseString(str) {
    return str.split('').reverse().join('');
}

// Example usage:
console.log(reverseString("hello")); // Output: "olleh"

//////////////////////////////////////////////////////////////////////////////////////////

//Create a function to check if a string is a palindrome.

function palindromeString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    if (reversed === str) {
        console.log(`${str} is palindrome`)
    } else {
        console.log(`${str} is not a palindrome`)
    }
    return reversed
}

console.log(palindromeString("world"))

//or


function isPalindrome(str) {
    return str === str.split('').reverse().join('');
}
console.log(isPalindrome("madam"));

//////////////////////////////////////////////////////////////////////////////////////////////

// Implement a function to remove duplicates from an array.
let arr = [1, 2, 3, 4, 4, 6, 7, 4, 5]
function duplicate(arr) {
    let sorted = [];
    for (let i = 0; i <= arr.length - 1; i++) {
        let isDuplicate = false;
        for (let j = 0; j < sorted.length; j++) {
            if (arr[i] === sorted[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            sorted[sorted.length] = arr[i];  // adding manually without push()
        }
    }

    return sorted
}
console.log(duplicate(arr))

//////////////////////////////////////////////////////////////////////////////////////////////
//Write a function to merge two sorted arrays into one sorted array.
function mergeAndSortUnique(arr1, arr2) {
    let combined = [];

    // ✅ Step 1: Put all marbles from arr1 and arr2 into combined
    for (let i = 0; i < arr1.length; i++) {
        combined[combined.length] = arr1[i];
    }

    for (let i = 0; i < arr2.length; i++) {
        combined[combined.length] = arr2[i];
    }

    // 🔁 Step 2: Remove duplicates manually
    let unique = [];
    for (let i = 0; i < combined.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < unique.length; j++) {
            if (combined[i] === unique[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            unique[unique.length] = combined[i];
        }
    }

    // 📏 Step 3: Sort manually using bubble sort
    for (let i = 0; i < unique.length; i++) {
        for (let j = 0; j < unique.length - i - 1; j++) {
            if (unique[j] > unique[j + 1]) {
                let temp = unique[j];
                unique[j] = unique[j + 1];
                unique[j + 1] = temp;
            }
        }
    }

    return unique;
}
let arr1 = [1, 3, 5, 7, 9];
let arr2 = [4, 5, 6, 7, 8];

console.log(mergeAndSortUnique(arr1, arr2));
// Output: [1, 3, 4, 5, 6, 7, 8, 9]


//Or

let arr1 = [1, 3, 5, 7, 9];
let arr2 = [4, 5, 6, 7, 8];

let merged = arr1.concat(arr2).sort((a, b) => a - b);

console.log(merged);
// Output: [1, 3, 4, 5, 5, 6, 7, 7, 8, 9]



//Or

let arr1 = [1, 3, 5, 7, 9];
let arr2 = [4, 5, 6, 7, 8];
let mergedUnique = [...new Set(arr1.concat(arr2))].sort((a, b) => a - b); console.log(mergedUnique);                   // Output: [1, 3, 4, 5, 6, 7, 8, 9]

// •  concat() → Joins both arrays
// •  Set → Removes duplicates
// •[...] → Turns Set back to array
// •  sort() → Sorts it properly


//Or


function mergeUnique(arr1, arr2) {
    let merged = [];

    // Add arr1 elements
    for (let i = 0; i < arr1.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < merged.length; j++) {
            if (merged[j] === arr1[i]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            merged[merged.length] = arr1[i];
        }
    }

    // Add arr2 elements
    for (let i = 0; i < arr2.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < merged.length; j++) {
            if (merged[j] === arr2[i]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            merged[merged.length] = arr2[i];
        }
    }

    // Manual sort (bubble sort)
    for (let i = 0; i < merged.length; i++) {
        for (let j = 0; j < merged.length - i - 1; j++) {
            if (merged[j] > merged[j + 1]) {
                let temp = merged[j];
                merged[j] = merged[j + 1];
                merged[j + 1] = temp;
            }
        }
    }

    return merged;
}

let arr1 = [1, 3, 5, 7, 9];
let arr2 = [4, 5, 6, 7, 8];

console.log(mergeUnique(arr1, arr2));
// Output: [1, 3, 4, 5, 6, 7, 8, 9]


//////////////////////////////////////////////////////////////////////////////////////////////
// Create a function that finds the maximum number in an array.

function largestNum(arr) {
    let max = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}
let arr = [3, 7, 2, 9, 4];
console.log(largestNum(arr));

or

let numbers = [3, 7, 2, 9, 4];
let max = Math.max(...numbers);
console.log(max); // Output: 9

// spreads the array into individual values like Math.max(3, 7, 2, 9, 4)

//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to calculate the factorial of a number.
function factorial(num) {
    result = 1;
    for (i = 1; i <= num; i++) {
        result *= i
    }
    return result
}
console.log(factorial(5))

//////////////////////////////////////////////////////////////////////////////////////////////
// Implement a function to find the longest word in a sentence.
function findLongestWord(sentence) {
    let words = sentence.split(" "); // split the sentence into words
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i]; // update if current word is longer
        }
    }

    return longest;
}

// Example usage:
let sentence = "The quick brown fox jumps over the lazy dog";
console.log(findLongestWord(sentence)); // Output: "jumps"

//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to flatten a nested array.
const arr = [1, [2, [3, 4], 5], 6];
function flatten(arr) {
    let flat = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            for (let j = 0; j < arr[i].length; j++) {
                flat.push(arr[i][j]);
            }
        } else {
            flat.push(arr[i]);
        }
    }
    return flat;
}



// Short method
const flattenShort = arr => arr.flat();

//////////////////////////////////////////////////////////////////////////////////////////////
// Create a function that returns the intersection of two arrays.
function int(arr1, arr2) {
    let inter = arr1.filter(num => arr2.includes(num))
    return inter
}
console.log(int([3, 4, 5, 6], [2, 4, 3, 5]))
//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to count the number of vowels in a string.

function v(str) {
    let vowels = "aeiouAEIOU"
    let count = str.split("").filter(word => vowels.includes(word)).length
    return count
}
console.log(v("kozhikode"))


function vowelsCount(str) {
    const vowels = "a,e,i,o,u"
    let count = 0;
    for (let char of str.toLowerCase()) {  //for...of is used to iterate over each character in the string.
        if (vowels.includes(char)) {
            count++
        }
    }
    return count
}
console.log(vowelsCount("Anushma radhakrishnan"))

//or

function countVowels(str) {
    return str.toLowerCase().split('').filter(char => 'aeiou'.includes(char)).length;
}
console.log(countVowels("JavaScript")); // Output: 3
//////////////////////////////////////////////////////////////////////////////////////////////
// Create a function to convert an object to an array of key - value pairs.
function objectToKeyValuePairs(obj) {
    const result = [];
    for (const [key, value] of Object.entries(obj)) {
        result.push([key, value]);
    }
    return result;
}

//////////////////////////////////////////////////////////////////////////////////////////////
//. Implement a function to deep clone an object.
let obj = { a: "anu", b: ["css", "js"], c: { age: 4, city: "calicut" } }
let sha = structuredClone(obj)
sha.b.push("html")
sha.c.city = "kochi"
console.log(sha)
console.log(obj)

//////////////////////////////////////////////////////////////////////////////////////////////
//Write a function to find the unique elements in an array.
function array(arr) {
    let unique = arr.filter((num) => arr.indexOf(num) === arr.lastIndexOf(num))
    return unique
}
console.log(array([2, 3, 4, 5, 3, 4]))
//////////////////////////////////////////////////////////////////////////////////////////////
// Create a function to sort an array of objects by a specified key.
function sortByKey(arr, key, order = 'asc') {
    return arr.sort((a, b) => {
        if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
        if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

const users = [
    { name: "Anu", age: 25 },
    { name: "Binu", age: 22 },
    { name: "Chinu", age: 30 }
];

console.log(sortByKey(users, "age"));
//////////////////////////////////////////////////////////////////////////////////////////////
//Write a function to capitalize the first letter of each word in a string.
function cap(str) {
    let splitStr = str.split(' ')
    let capi = splitStr.map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')
    return capi
}
console.log(cap("javascript is a language"))
//////////////////////////////////////////////////////////////////////////////////////////////
// Implement a function that checks if two objects are equal.
function isEqual(obj1, obj2) {
    // Check if both are the same reference
    if (obj1 === obj2) return true;

    // Check if both are objects and not null
    if (typeof obj1 !== 'object' || typeof obj2 !== 'object' || obj1 === null || obj2 === null) {
        return false;
    }

    // Compare keys
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) return false;

    // Compare values recursively
    for (let key of keys1) {
        if (!obj2.hasOwnProperty(key) || !isEqual(obj1[key], obj2[key])) {
            return false;
        }
    }

    return true;
}
//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to debounce another function.
function debounce(fn, delay) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}
function sayHello() {
    console.log("Hello Anushma!");
}
const debouncedHello = debounce(sayHello, 1000);
// Will only log once, 1 second after last call
debouncedHello();
debouncedHello();
debouncedHello();
//////////////////////////////////////////////////////////////////////////////////////////////
// Create a function to throttle another function.
function throttle(fn, limit) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= limit) {
            lastCall = now;
            fn.apply(this, args);
        }
    };
}
function logScroll() {
    console.log("Scroll event triggered!");
}

const throttledScroll = throttle(logScroll, 1000);
// Will log at most once per second during continuous scroll
window.addEventListener("scroll", throttledScroll);
//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function that converts an array of numbers to an object with the numbers as keys
and their squares as values.
function array(arr) {

    let obj = arr.reduce((key, val) => {
        key[val] = val * val
        return key
    }, {})
    return obj
}
console.log(array([2, 3, 4]))
//////////////////////////////////////////////////////////////////////////////////////////////
// Implement a function that finds the sum of all elements in a nested array.
let arr = [2, [4, 5], [6], [1, [4]]]
let flatten = arr.flat(Infinity).reduce(num => num + num)
console.log(flatten)
//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to check if an object has a property.
let obj = {}
let isEmpty = false
if (Object.keys(obj).length === 0) {
    isEmpty = true

}
console.log(isEmpty)
//////////////////////////////////////////////////////////////////////////////////////////////
// Write a function to count the occurrences of each character in a string.
function countCharacters(str) {
    let charCount = {};
    for (let char of str) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    return charCount;
}
