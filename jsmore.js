//find the palindrome words
let str="i love you madam"
let strArr=str.split(" ")
let palindrome=[]
for(let word of strArr){
    let isPali=true
    for(let i=0;i<word.length/2;i++){
        if(word[i]!=word[word.length-1-i]){
            isPali=false
            break;
        }      
    }
    if(isPali)
    palindrome.push(word)
str=palindrome.join(' ')
}
console.log(str)  // i madam

//capitalize the first letter
let str="i love you madam"
let arr=str.split(' ')
let cap=[]
for(let word of arr){
     cap.push(word[0].toUpperCase()+word.slice(1)) 
}
console.log(cap.join(' '))

//remove the last word in a string
let str="i love you madam"
let arr=str.split(' ')
arr.pop()
console.log(arr.join(' ')) //i love you

//remove first word
let str="i love you madam"
let arr=str.split(' ')
arr.shift()
console.log(arr.join(' '))

//find no of 'a' in anushma
let str="anushma"
let count=0
for(let i=0;i<=str.length;i++){
    if(str[i]==='a'){
        count++
    }
}
console.log(count)
//or
let str="anushma"
let arr =str.split('')
let count=arr.filter(char=>char==="a").length
console.log(count)

//capitalize the last word
let str="anushma"
let arr =str.slice(0,-1)
let cap=str.charAt(str.length-1).toUpperCase()
let capLast=arr+cap
console.log(capLast)


//Finding the Largest and Smallest Number in an Array

let arr = [3, 7, 1, 9, 4, 2, 8];
let largest = Math.max(...arr);
let smallest = Math.min(...arr);
console.log("Largest:", largest);  // 9
console.log("Smallest:", smallest); // 1

//or
let arr = [3, 7, 1, 9, 4, 2, 8];
let largest = arr[0];
let smallest = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) largest = arr[i];
  if (arr[i] < smallest) smallest = arr[i];
}
console.log("Largest:", largest);  // 9
console.log("Smallest:", smallest); // 1

//or
let arr = [3, 7, 1, 9, 4, 2, 8];
let largest = arr.reduce((max, num) => (num > max ? num : max), arr[0]);
let smallest = arr.reduce((min, num) => (num < min ? num : min), arr[0]);

console.log("Largest:", largest);  // 9
console.log("Smallest:", smallest); // 1

//or
let arr = [3, 7, 1, 9, 4, 2, 8];
arr.sort((a, b) => a - b); // Sorts in ascending order
let smallest = arr[0];
let largest = arr[arr.length - 1];
console.log("Largest:", largest);  // 9
console.log("Smallest:", smallest); // 1


