//  JavaScript Logic-Based Interview Questions 

// 1. Reverse an Array
let arr1 = [1, 2, 3, 4];
let reversedLoop = [];
for (let i = arr1.length - 1; i >= 0; i--)
    reversedLoop.push(arr1[i]);
console.log("[1] Reversed (Loop):", reversedLoop);

let reversedBuiltin = [...arr1].reverse();
console.log("[1] Reversed (Built-in):", reversedBuiltin);

// 2. Remove Vowels
let str2 = "InterviewPrep";
let noVowelsLoop = "";
for (let ch of str2)
    if (!"aeiouAEIOU".includes(ch)) noVowelsLoop += ch;
console.log("[2] No Vowels (Loop):", noVowelsLoop);

let noVowelsBuiltin = str2.replace(/[aeiou]/gi, '');
console.log("[2] No Vowels (Built-in):", noVowelsBuiltin);

// 3. Filter Objects
let mixed3 = [null, 5, undefined, {}, "abc", [], { name: "John" }];
let onlyObjectsLoop = [];
for (let i of mixed3)
    if (typeof i === 'object' && i !== null && !Array.isArray(i)) onlyObjectsLoop.push(i);
console.log("[3] Objects Only (Loop):", onlyObjectsLoop);

let onlyObjectsBuiltin = mixed3.filter(i => typeof i === 'object' && i !== null && !Array.isArray(i));
console.log("[3] Objects Only (Built-in):", onlyObjectsBuiltin);

// 4. Max Value Key
let scores4 = { a: 10, b: 25, c: 7 };
let maxVal = -Infinity, maxKey = "";
for (let k in scores4)
    if (scores4[k] > maxVal) { maxVal = scores4[k]; maxKey = k; }
console.log("[4] Max Key (Loop):", maxKey);

let maxKeyBuiltin = Object.keys(scores4).reduce((a, b) => scores4[a] > scores4[b] ? a : b);
console.log("[4] Max Key (Built-in):", maxKeyBuiltin);

// 5. Palindrome Check
let str5 = "racecar";
let rev5 = "";
for (let i = str5.length - 1; i >= 0; i--)
    rev5 += str5[i];
console.log("[5] Is Palindrome (Loop):", rev5 === str5);

let isPalBuiltin = str5 === str5.split('').reverse().join('');
console.log("[5] Is Palindrome (Built-in):", isPalBuiltin);

// 6. Char Frequency
let str6 = "apple";
let freqLoop = {};
for (let ch of str6)
    freqLoop[ch] = (freqLoop[ch] || 0) + 1;
console.log("[6] Frequency (Loop):", freqLoop);

let freqBuiltin = [...str6].reduce((acc, ch) => (acc[ch] = (acc[ch] || 0) + 1, acc), {});
console.log("[6] Frequency (Built-in):", freqBuiltin);

// 7. Capitalize Words
let sentence7 = "hello world from javascript";
let capLoop = sentence7.split(' ');
for (let i = 0; i < capLoop.length; i++)
    capLoop[i] = capLoop[i][0].toUpperCase() + capLoop[i].slice(1);
console.log("[7] Capitalized (Loop):", capLoop.join(' '));

let capBuiltin = sentence7.replace(/\b\w/g, l => l.toUpperCase());
console.log("[7] Capitalized (Built-in):", capBuiltin);

// 8. Sum Nested Array
let arr8 = [1, [2, [3]], 4];
let flatLoop = arr8.flat(Infinity);
let sum8 = 0;
for (let num of flatLoop) sum8 += num;
console.log("[8] Sum (Loop):", sum8);
let sumBuiltin = arr8.flat(Infinity).reduce((a, b) => a + b);
console.log("[8] Sum (Built-in):", sumBuiltin);

// 9. Flatten Deep Array
let deep9 = [1, [2, [3, 4], 5], 6];
console.log("[9] Flattened (Built-in):", deep9.flat(Infinity));
let result9 = [];
function flattenLoop(arr) {
    for (let el of arr) {
        if (Array.isArray(el)) flattenLoop(el);
        else result9.push(el);
    }
}
flattenLoop(deep9);
console.log("[9] Flattened (Loop):", result9);

// 10. Remove Duplicates
let arr10 = [1, 2, 2, 3, 1, 4];
let uniqLoop = [];
for (let val of arr10) if (!uniqLoop.includes(val)) uniqLoop.push(val);
console.log("[10] Unique (Loop):", uniqLoop);
let uniqBuiltin = [...new Set(arr10)];
console.log("[10] Unique (Built-in):", uniqBuiltin);

// 11. Find Evens
let evens11 = [];
for (let num of arr10)
     if (num % 2 === 0) evens11.push(num);
console.log("[11] Evens (Loop):", evens11);

let evensBuiltin = arr10.filter(n => n % 2 === 0);
console.log("[11] Evens (Built-in):", evensBuiltin);

// 12. Object to Entries
let obj12 = { a: 1, b: 2 };
let kvLoop = [];
for (let key in obj12) 
    kvLoop.push([key, obj12[key]]);
console.log("[12] Key-Value Pairs (Loop):", kvLoop);

console.log("[12] Key-Value Pairs (Built-in):", Object.entries(obj12));

// 13. Longest Word
let str13 = "JavaScript is powerful";
let words13 = str13.split(' ');
let longest13 = "";
for (let w of words13) 
    if (w.length > longest13.length) longest13 = w;
console.log("[13] Longest (Loop):", longest13);

let longestBuiltin = words13.reduce((a, b) => a.length > b.length ? a : b);
console.log("[13] Longest (Built-in):", longestBuiltin);

// 14. Get String Values from Object
let obj14 = { a: 1, b: "hello", c: true, d: "world" };
let strings14 = [];
for (let key in obj14)
     if (typeof obj14[key] === "string") strings14.push(obj14[key]);
console.log("[14] Strings (Loop):", strings14);

let stringsBuiltin = Object.values(obj14).filter(v => typeof v === "string");
console.log("[14] Strings (Built-in):", stringsBuiltin);

// 15. Sum Object Values
let obj15 = { x: 10, y: 20, z: 30 };
let sum15 = 0;
for (let k in obj15) sum15 += obj15[k];
console.log("[15] Sum (Loop):", sum15);

let sumObjBuiltin = Object.values(obj15).reduce((a, b) => a + b);
console.log("[15] Sum (Built-in):", sumObjBuiltin);

// 16. Count Types in Array
let mix16 = [1, "a", {}, [], null, undefined, true];
let typeCount = {};
for (let v of mix16) {
    let t = v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
    typeCount[t] = (typeCount[t] || 0) + 1;
}
console.log("[16] Type Count (Loop):", typeCount);

let typeCountBuiltin = mix16.reduce((acc, val) => {
    let t = val === null ? "null" : Array.isArray(val) ? "array" : typeof val;
    acc[t] = (acc[t] || 0) + 1;
    return acc;
}, {});
console.log("[16] Type Count (Built-in):", typeCountBuiltin);

// 17. Filter Numbers > Threshold
let nums17 = [5, 10, 15, 20];
let result17 = [];
for (let n of nums17) if (n > 12) 
    result17.push(n);
console.log("[17] > 12 (Loop):", result17);

let above12 = nums17.filter(n => n > 12);
console.log("[17] > 12 (Built-in):", above12);

// 18. Remove Empty Strings
let arr18 = ["hello", "", "world", "", "js"];
let nonEmptyLoop = [];
for (let s of arr18) if (s !== '') 
    nonEmptyLoop.push(s);
console.log("[18] Non-empty (Loop):", nonEmptyLoop);

let nonEmptyBuiltin = arr18.filter(Boolean);
console.log("[18] Non-empty (Built-in):", nonEmptyBuiltin);

// 19. Swap Case
let str19 = "HeLLo WoRLd";
let swapped19 = "";
for (let ch of str19) {
    swapped19 += ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase();
}
console.log("[19] Swap Case (Loop):", swapped19);

let swappedBuiltin = [...str19].map(ch => ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()).join('');
console.log("[19] Swap Case (Built-in):", swappedBuiltin);

// 20. Group by Key
let items20 = [
    { category: "fruit", name: "apple" },
    { category: "veg", name: "carrot" },
    { category: "fruit", name: "banana" }
];
let groupLoop = {};
for (let item of items20) {
    let key = item.category;
    if (!groupLoop[key]) groupLoop[key] = [];
    groupLoop[key].push(item);
}
console.log("[20] Grouped (Loop):", groupLoop);
let groupBuiltin = items20.reduce((acc, obj) => {
    acc[obj.category] = acc[obj.category] || [];
    acc[obj.category].push(obj);
    return acc;
}, {});
console.log("[20] Grouped (Built-in):", groupBuiltin);

// 21. Intersection of Two Arrays
let a21 = [1, 2, 3, 4], b21 = [3, 4, 5];
let interLoop = [];
for (let val of a21) 
    if (b21.includes(val)) interLoop.push(val);
console.log("[21] Intersection (Loop):", interLoop);

let interBuiltin = a21.filter(val => b21.includes(val));
console.log("[21] Intersection (Built-in):", interBuiltin);

// 22. Chunk an Array (size 2)
let arr22 = [1, 2, 3, 4, 5];
let chunkLoop = [];
for (let i = 0; i < arr22.length; i += 2) 
    chunkLoop.push(arr22.slice(i, i + 2));
console.log("[22] Chunked (Loop):", chunkLoop);

// 23. Count Occurrences
let arr23 = ["apple", "banana", "apple"];
let countLoop = {};
for (let item of arr23) 
    countLoop[item] = (countLoop[item] || 0) + 1;
console.log("[23] Count (Loop):", countLoop);

let countBuiltin = arr23.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
}, {});
console.log("[23] Count (Built-in):", countBuiltin);

// 24. Remove Falsy Values
let arr24 = [0, "", null, undefined, false, "hello"];
let truthyLoop = [];
for (let val of arr24) if (val) truthyLoop.push(val);
console.log("[24] Truthy (Loop):", truthyLoop);
let truthyBuiltin = arr24.filter(Boolean);
console.log("[24] Truthy (Built-in):", truthyBuiltin);

// 25. Sum of Squares
let nums25 = [1, 2, 3];
let sqSumLoop = 0;
for (let n of nums25) sqSumLoop += n * n;
console.log("[25] Sum of Squares (Loop):", sqSumLoop);
let sqSumBuiltin = nums25.reduce((acc, n) => acc + n * n, 0);
console.log("[25] Sum of Squares (Built-in):", sqSumBuiltin);

// 26. Merge Two Arrays Without Duplicates
let x26 = [1, 2], y26 = [2, 3];
let mergeLoop = [...x26];
for (let val of y26) if (!mergeLoop.includes(val)) mergeLoop.push(val);
console.log("[26] Merged (Loop):", mergeLoop);
let mergeBuiltin = [...new Set([...x26, ...y26])];
console.log("[26] Merged (Built-in):", mergeBuiltin);

// 27. Extract Digits from String
let str27 = "abc123xyz";
let digitsLoop = "";
for (let ch of str27) if (!isNaN(ch) && ch !== " ") digitsLoop += ch;
console.log("[27] Digits (Loop):", digitsLoop);
let digitsBuiltin = str27.replace(/\D/g, "");
console.log("[27] Digits (Built-in):", digitsBuiltin);

// 28. Frequency of Chars (Case-Insensitive)
let str28 = "AaBbCcA";
let freqLoop28 = {};
for (let ch of str28.toLowerCase()) freqLoop28[ch] = (freqLoop28[ch] || 0) + 1;
console.log("[28] Frequency (Loop):", freqLoop28);
let freqBuiltin28 = [...str28.toLowerCase()].reduce((acc, ch) => {
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
}, {});
console.log("[28] Frequency (Built-in):", freqBuiltin28);

// 29. Uppercase Words Only
let sentence29 = "hello WORLD js";
let upperWordsLoop = [];
for (let word of sentence29.split(" ")) if (word === word.toUpperCase()) upperWordsLoop.push(word);
console.log("[29] Upper Words (Loop):", upperWordsLoop);
let upperWordsBuiltin = sentence29.split(" ").filter(w => w === w.toUpperCase());
console.log("[29] Upper Words (Built-in):", upperWordsBuiltin);

// 30. Sum Even Numbers in Object
let obj30 = { a: 2, b: 3, c: 4 };
let evenSumLoop = 0;
for (let k in obj30) if (obj30[k] % 2 === 0) evenSumLoop += obj30[k];
console.log("[30] Even Sum (Loop):", evenSumLoop);
let evenSumBuiltin = Object.values(obj30).filter(v => v % 2 === 0).reduce((a, b) => a + b, 0);
console.log("[30] Even Sum (Built-in):", evenSumBuiltin);

//[31] Filter Prime Numbers

let nums31 = [2, 3, 4, 5, 6, 7, 8];
let primeLoop = [];
for (let n of nums31) {
    let isPrime = n > 1;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) primeLoop.push(n);
}
console.log("[31] Primes (Loop):", primeLoop);
let primeBuiltin = nums31.filter(n => {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
    return true;
});
console.log("[31] Primes (Built-in):", primeBuiltin);

//[32] Convert String to Array Without split

let str32 = "hello";
let arrLoop = [];
for (let i = 0; i < str32.length; i++) arrLoop.push(str32[i]);
console.log("[32] To Array (Loop):", arrLoop);
let arrBuiltin = [...str32];
console.log("[32] To Array (Built-in):", arrBuiltin);

//[33] Reverse Each Word in Sentence

let sentence33 = "hello world";
let reversedLooop = sentence33.split(" ");
for (let i = 0; i < reversedLooop.length; i++) {
    let word = reversedLooop[i], rev = "";
    for (let j = word.length - 1; j >= 0; j--) rev += word[j];
    reversedLooop[i] = rev;
}
console.log("[33] Reverse Words (Loop):", reversedLoop.join(" "));
let reversedBuiltinn = sentence33.split(" ").map(w => w.split("").reverse().join("")).join(" ");
console.log("[33] Reverse Words (Built-in):", reversedBuiltinn);

//[34] Find Duplicate Elements

let arr34 = [1, 2, 2, 3, 3, 3, 4];
let freq34 = {}, dupLoop = [];
for (let i of arr34) {
    freq34[i] = (freq34[i] || 0) + 1;
}
for (let key in freq34) {
    if (freq34[key] > 1) dupLoop.push(+key);
}
console.log("[34] Duplicates (Loop):", dupLoop);
let dupBuiltin = [...new Set(arr34.filter((v, i, arr) => arr.indexOf(v) !== i))];
console.log("[34] Duplicates (Built-in):", dupBuiltin);

// [35] Trim All Strings in an Array

let arr35 = ["  a  ", "b ", " c"];
let trimmedLoop = [];
for (let str of arr35) trimmedLoop.push(str.trim());
console.log("[35] Trimmed (Loop):", trimmedLoop);
let trimmedBuiltin = arr35.map(s => s.trim());
console.log("[35] Trimmed (Built-in):", trimmedBuiltin);

//[36] Check if Object is Empty

let obj36 = {};
let isEmptyLoop = true;
for (let k in obj36) {
    isEmptyLoop = false;
    break;
}
console.log("[36] Empty Object (Loop):", isEmptyLoop);
let isEmptyBuiltin = Object.keys(obj36).length === 0;
console.log("[36] Empty Object (Built-in):", isEmptyBuiltin);

//[37] Swap Two Variables

let a = 5, b = 10;
let temp = a; a = b; b = temp;
console.log("[37] Swapped (Loop):", a, b);
[a, b] = [b, a];
console.log("[37] Swapped (Built-in):", a, b);

//[38] Count Vowels in String

let str38 = "education";
let count38 = 0;
for (let ch of str38) if ("aeiou".includes(ch)) count38++;
console.log("[38] Vowel Count (Loop):", count38);
let countBuiltinn = str38.match(/[aeiou]/gi)?.length || 0;
console.log("[38] Vowel Count (Built-in):", countBuiltinn);

//[39] Find Longest String in Array

let arr39 = ["apple", "banana", "fig"];
let longest39 = "";
for (let word of arr39) if (word.length > longest39.length) longest39 = word;
console.log("[39] Longest (Loop):", longest39);
let longestBuiltinn = arr39.reduce((a, b) => a.length > b.length ? a : b);
console.log("[39] Longest (Built-in):", longestBuiltinn);

//[40] Count Words in Sentence

let sentence40 = "this is a sentence";
let countWordsLoop = 0;
for (let ch of sentence40) if (ch === ' ') countWordsLoop++;
console.log("[40] Word Count (Loop):", countWordsLoop + 1);
let countWordsBuiltin = sentence40.trim().split(/\s+/).length;
console.log("[40] Word Count (Built-in):", countWordsBuiltin);


// [41] Convert Array to Object (Index as Key)

let arr41 = ["a", "b", "c"];
let objLoop41 = {};
for (let i = 0; i < arr41.length; i++) objLoop41[i] = arr41[i];
console.log("[41] Array to Object (Loop):", objLoop41);
let objBuiltin41 = Object.assign({}, arr41);
console.log("[41] Array to Object (Built-in):", objBuiltin41);

// [42] Get Unique Characters from String

let str42 = "aabbccde";
let uniqLoop42 = [];
for (let ch of str42) if (!uniqLoop42.includes(ch)) uniqLoop42.push(ch);
console.log("[42] Unique Chars (Loop):", uniqLoop42.join(''));
let uniqBuiltin42 = [...new Set(str42)].join('');
console.log("[42] Unique Chars (Built-in):", uniqBuiltin42);

// [43] Capitalize First Letter of Each Word

let str43 = "hello world javascript";
let capLoop43 = str43.split(" ");
for (let i = 0; i < capLoop43.length; i++) {
    capLoop43[i] = capLoop43[i][0].toUpperCase() + capLoop43[i].slice(1);
}
console.log("[43] Capitalized Words (Loop):", capLoop43.join(" "));
let capBuiltin43 = str43.replace(/\b\w/g, c => c.toUpperCase());
console.log("[43] Capitalized Words (Built-in):", capBuiltin43);

// [44] Check All Elements Are Numbers

let arr44 = [1, 2, 3, 4];
let allNumLoop44 = true;
for (let el of arr44) if (typeof el !== 'number') allNumLoop44 = false;
console.log("[44] All Numbers (Loop):", allNumLoop44);
let allNumBuiltin44 = arr44.every(el => typeof el === 'number');
console.log("[44] All Numbers (Built-in):", allNumBuiltin44);

// [45] Replace Spaces with Dash

let str45 = "replace all spaces";
let dashLoop45 = "";
for (let ch of str45) dashLoop45 += ch === ' ' ? '-' : ch;
console.log("[45] Dashed (Loop):", dashLoop45);
let dashBuiltin45 = str45.replace(/ /g, "-");
console.log("[45] Dashed (Built-in):", dashBuiltin45);

// [46] Sum Digits in a Number

let num46 = 12345;
let sumLoop46 = 0;
for (let digit of String(num46)) sumLoop46 += +digit;
console.log("[46] Digit Sum (Loop):", sumLoop46);
let sumBuiltin46 = [...String(num46)].reduce((acc, d) => acc + +d, 0);
console.log("[46] Digit Sum (Built-in):", sumBuiltin46);

// [47] Get Even Indexed Elements

let arr47 = ["a", "b", "c", "d", "e"];
let evenIndexLoop47 = [];
for (let i = 0; i < arr47.length; i += 2) evenIndexLoop47.push(arr47[i]);
console.log("[47] Even Indexed (Loop):", evenIndexLoop47);
let evenIndexBuiltin47 = arr47.filter((_, i) => i % 2 === 0);
console.log("[47] Even Indexed (Built-in):", evenIndexBuiltin47);

// [48] Sort Array Descending

let arr48 = [3, 1, 4, 2];
let descLoop48 = [...arr48];
for (let i = 0; i < descLoop48.length; i++) {
    for (let j = i + 1; j < descLoop48.length; j++) {
        if (descLoop48[i] < descLoop48[j]) {
            let temp = descLoop48[i];
            descLoop48[i] = descLoop48[j];
            descLoop48[j] = temp;
        }
    }
}
console.log("[48] Desc Sort (Loop):", descLoop48);
let descBuiltin48 = [...arr48].sort((a, b) => b - a);
console.log("[48] Desc Sort (Built-in):", descBuiltin48);

// [49] Remove Duplicate Characters

let str49 = "banana";
let noDupLoop49 = "";
for (let ch of str49) if (!noDupLoop49.includes(ch)) noDupLoop49 += ch;
console.log("[49] No Duplicate Chars (Loop):", noDupLoop49);
let noDupBuiltin49 = [...new Set(str49)].join('');
console.log("[49] No Duplicate Chars (Built-in):", noDupBuiltin49);

// [50] Replace Vowels with '*'

let str50 = "interview";
let starLoop50 = "";
for (let ch of str50) starLoop50 += "aeiou".includes(ch) ? "*" : ch;
console.log("[50] Replace Vowels (Loop):", starLoop50);
let starBuiltin50 = str50.replace(/[aeiou]/g, '*');
console.log("[50] Replace Vowels (Built-in):", starBuiltin50);


//[51] Check if an Array is a Palindrome

let arr51 = [1, 2, 3, 2, 1];

let isPalLoop = true;
for (let i = 0; i < arr51.length / 2; i++) {
  if (arr51[i] !== arr51[arr51.length - 1 - i]) {
    isPalLoop = false;
    break;
  }
}
console.log("[51] Palindrome (Loop):", isPalLoop);

let isPalBuiltinn = arr51.join() === [...arr51].reverse().join();
console.log("[51] Palindrome (Built-in):", isPalBuiltinn);

//[52] Find Index of Maximum Value

let arr52 = [4, 10, 8, 15, 6];

let maxIndexLoop = 0;
for (let i = 1; i < arr52.length; i++) {
  if (arr52[i] > arr52[maxIndexLoop]) maxIndexLoop = i;
}
console.log("[52] Max Index (Loop):", maxIndexLoop);

let maxIndexBuiltin = arr52.indexOf(Math.max(...arr52));
console.log("[52] Max Index (Built-in):", maxIndexBuiltin);

//[53] Compare Arrays with Same Elements in Any Order

let a53 = [1, 2, 3], b53 = [3, 1, 2];

let sameLoop = a53.length === b53.length;
let freqA = {}, freqB = {};
for (let x of a53) freqA[x] = (freqA[x] || 0) + 1;
for (let x of b53) freqB[x] = (freqB[x] || 0) + 1;
for (let key in freqA) if (freqA[key] !== freqB[key]) sameLoop = false;
console.log("[53] Same Elements (Loop):", sameLoop);

let sameBuiltin = a53.slice().sort().join() === b53.slice().sort().join();
console.log("[53] Same Elements (Built-in):", sameBuiltin);

//[54] Most Frequent Character in String

let str54 = "javascript";

let freq = {}, maxChar = '', maxFreq = 0;
for (let ch of str54) {
  freq[ch] = (freq[ch] || 0) + 1;
  if (freq[ch] > maxFreq) {
    maxFreq = freq[ch];
    maxChar = ch;
  }
}
console.log("[54] Most Frequent Char (Loop):", maxChar);

let chars = [...str54];
let map = chars.reduce((acc, ch) => (acc[ch] = (acc[ch] || 0) + 1, acc), {});
let maxCharBuiltin = Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
console.log("[54] Most Frequent Char (Built-in):", maxCharBuiltin);

//[55] Remove All Numbers from Array

let arr55 = [1, "a", true, 5, {}, "b"];

let noNumLoop = [];
for (let el of arr55) if (typeof el !== 'number') noNumLoop.push(el);
console.log("[55] No Numbers (Loop):", noNumLoop);

let noNumBuiltin = arr55.filter(el => typeof el !== 'number');
console.log("[55] No Numbers (Built-in):", noNumBuiltin);

//[56] Merge Two Objects with Summed Values

let objA56 = { a: 2, b: 3 }, objB56 = { b: 2, c: 5 };

let mergedLoop = { ...objA56 };
for (let key in objB56) {
  mergedLoop[key] = (mergedLoop[key] || 0) + objB56[key];
}
console.log("[56] Merged Object (Loop):", mergedLoop);

let mergedBuiltin = Object.keys({ ...objA56, ...objB56 }).reduce((acc, key) => {
  acc[key] = (objA56[key] || 0) + (objB56[key] || 0);
  return acc;
}, {});
console.log("[56] Merged Object (Built-in):", mergedBuiltin);

//[57] Shuffle Array (Fisher–Yates)

let arr57 = [1, 2, 3, 4];
let shuffled = [...arr57];
for (let i = shuffled.length - 1; i > 0; i--) {
  let j = Math.floor(Math.random() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
console.log("[57] Shuffled Array (Loop):", shuffled);
// Built-in shuffle does not exist; loop method is best

//[58] Flatten Nested Array

let arr58 = [1, [2, [3, [4]]]];

function flatten(arr, result = []) {
  for (let el of arr) {
    if (Array.isArray(el)) flatten(el, result);
    else result.push(el);
  }
  return result;
}
console.log("[58] Flattened Array (Loop):", flatten(arr58));

let flatBuiltin = arr58.flat(Infinity);
console.log("[58] Flattened Array (Built-in):", flatBuiltin);

//[59] First Non-Repeating Character

let str59 = "aabccdeff";

let freq59 = {};
for (let ch of str59) freq59[ch] = (freq59[ch] || 0) + 1;
let firstUniqueLoop = '';
for (let ch of str59) {
  if (freq59[ch] === 1) {
    firstUniqueLoop = ch;
    break;
  }
}
console.log("[59] First Unique (Loop):", firstUniqueLoop);

let firstUniqueBuiltin = [...str59].find(c => str59.indexOf(c) === str59.lastIndexOf(c));
console.log("[59] First Unique (Built-in):", firstUniqueBuiltin);

//[60] Chunk Object Keys into Arrays

let obj60 = { a: 1, b: 2, c: 3, d: 4, e: 5 };
let keys60 = Object.keys(obj60), size = 2;

let chunkedLoop = [];
for (let i = 0; i < keys60.length; i += size) {
  chunkedLoop.push(keys60.slice(i, i + size));
}
console.log("[60] Chunked Keys (Loop):", chunkedLoop);

let chunkedBuiltin = keys60.reduce((acc, key, idx) => {
  let i = Math.floor(idx / size);
  acc[i] = acc[i] || [];
  acc[i].push(key);
  return acc;
}, []);
console.log("[60] Chunked Keys (Built-in):", chunkedBuiltin);

