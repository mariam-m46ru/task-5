// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
/*
let word = "hello";
function stringReverse (str){
    let reversed ="";
    for(let i= str.length - 1 ; i>=0 ;i--)
    {
        reversed +=str[i];
    }
    return reversed;

}
let result=stringReverse(word);
console.log(result);

*/



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
/*let str="madam";
function palindromeWordCheck(text){
    let reversedWord="";
    for(let i=text.length-1;i>=0; i--){
        reversedWord +=text[i];
        
    }
    if(reversedWord==text){
            return true
        }
    else{
        return false
    }
}

let checkResult=palindromeWordCheck(str);
console.log(checkResult);

*/



/*
// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
let numbers=[1,5,3,9,2];
function max (array){
    let maxnum= array[0]
    for(let i=0;i<array.length;i++){
        if(maxnum<array[i]){
            maxnum=array[i]
        }
    }
    return maxnum
    
}

let checkResul= max(numbers);
console.log(checkResul);
*/



/*
// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
let x=0;
let factorialX=1;
function factorial(n){
    if(n==0)
    {factorialX=1;}
    else{
        for(let i=1;i<=n;i++ ){
            factorialX*=i ;  
        }
    }
    return factorialX;
}

let checkResult= factorial(x);
console.log("factorial of number " + x +" is: " + checkResult);

*/



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
/*
let x=10;
function primNumCheck(n){
    if(n==0||n==1){
        console.log(n + " is't a prime number")
    }
    for(let i=2;i<n;i++){
        if(n%i==0)
            return false
    }
    return true
}
let checkResult= primNumCheck(x);
console.log(checkResult);
*/



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]



/*



let numbers=[1,2,2,3,4,4,5];
let unrepeated = [];
let k = 0;
for (let i = 0; i < array.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < k; j++) {
        if (array[i] === unrepeated[j]) {
            isDuplicate = true;
            break;
        }
    }
    if (!isDuplicate) {
        unrepeated[k] = array[i];
        k++;
    }
}
*/











// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output:55
/*
function missinguNmber(arr)
{
    let arrlen=0;
    for( let m=0;arr[m]!==undefined;m++){
        arrlen++;
    }
    let arr2=[];
    let k=0;
    for(let i=1;i<=100;i++){
        arr2[i]+=i;
        k++;
    }
    for(let j=0;j<100;j++){
        let isFound=false;
        for(k=0;k<arrlen;k++){
            if(arr[k]===arr2[j]){
                isFound=true;
                break;
            }
        }
        if(isFound===false){
            let y=arr2[j];
            return y;
        }
    }
}
let arrmiss=[]
let n=0;
for (let i = 1; i <= 100; i++) {
    if(i!== 55){
        arrmiss[n]=i;
        n++;
    }    
}
let x = missinguNmber(arrmiss);
console.log(x)


*/













// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
/*
function capitalFirstL(str) {
    let result = '';
    let capitalizeNext = true;
    for (let i = 0; i < str.length; i++) {
        const ch = str.charAt(i);
        if (ch === ' ') {
            result += ch;
            capitalizeNext = true;
        }else {
            if (capitalizeNext) {
                result += ch.toUpperCase();
                capitalizeNext = false;
            } else {
                result += ch.toLowerCase();
            }
        }
    }
    return result;
}
let str3=capitalFirstL("hello world from javascript");
console.log(str3);

*/















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
/*
function isAnagram(str1, str2) {
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();
    if (str1.length !== str2.length) {
    return false;
    }
    let str3=[];
    for (let i = 0; i < str1.length; i++) {
        let ch = str1.charAt(i);
        str3[ch] = (str3[ch] || 0) + 1;
    }
    for (let i = 0; i < str2.length; i++) {
        let ch = str2.charAt(i);
        if (!str3[ch]) {
            return false;
        }
        str3[ch]--;
    }

    return true; 
}
let result1=isAnagram("listen", "silent");
let result2=isAnagram("hello", "world");
console.log(result1);
console.log(result2);  

*/















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(arr,size){
    let result = [];
    let k=0;
    let i = 0;
    while(i<arr.length){
        let subArray=[];
        let j=0;
        while(j <size && i<arr.length){
            subArray[j] =arr[i];
            j++;
            i++;
        }
        result[k]=subArray; 
        k++;
    }

    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3))















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
/*
function pairnums (arr,target){
    let pairArr=[]
    let c=0;
    for(i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            
            if(arr[i]+arr[j]==target){
                pairArr[c]=[arr[i],arr[j]]
                c++;

            }  
        }
    }
    return pairArr;
}
let numbers =[10, 5, 2, 7, 8, 3]
let x=10;
let result=pairnums(numbers,x)
console.log(result)
*/            

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
/*
function rotatetoleft(arr,num){
    let leng=arr.length;
    let isfound=false;
    let current;
    for(let i=0;i<leng;i++){
        if(!isfound && arr[i]==num){
            current=arr[i];
            isfound=true;
        }
        if(isfound && i<leng-1){
            arr[i]=arr[i+1]
        }
        
    }
    if(isfound){
        arr[leng-1]=current;
    }
    return arr;
}

console.log(rotatetoleft([1, 2, 3, 4, 5], 2))

*/
















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
/*
function intersection(arr1,arr2){
    let result=[];
    let k=0;
    for(let i=0;i<arr1.length;i++){
        for(let j=0;j<arr2.length;j++){
            if(arr1[i]==arr2[j]){
                let added=false;
                for(let n=0;n<k;n++){
                    if(result[n]==arr1[i]){
                        added=true;
                        break;
                    }
                }
                if(!added){
                result[k]=arr1[i];
                k++;
            }
        }
            
        }
    }
    return result;
}
console.log(intersection([1, 2, 3, 4], [3, 4, 5, 6]))
*/


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
/*
function countCharFreq(str) {
    let freq={}
    let letters=[];
    let count=[];
    for (let i=0;i<str.length;i++){
        let char =str[i];
        let isfound=false;
        for (let j=0;j<letters.length;j++){
            if (letters===char){
                count[j]+=1;
                isfound=true;
                break;
            }
        } 
        if (!isfound){
            letters[letters.length]=char;
            count[count.length]=1;
        }
    }
    for(let i=0;i<letters.length;i++){

        freq[letters[i]]=count[i];
    }
    return freq;
}

console.log(countCharFreq("hello"))


*/













// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
/*
function fixArr(arr){
    let result=[];
    let k=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]&&arr[i].length){
            for(let j=0;j<arr[i].length;j++){
                result[k]=arr[i][j]
                k++;
            }
            
        }
        else{
                result[k]=arr[i];
                k++;
            }
    }
    let isNested=false;
    for(let i=0;i<result.length;i++){
        if(result[i]&&result[i].length){
            isNested=true;
            break;
        }
    }
    if (isNested){
        return fixArr(result);
    }
    return result
    
}
const nested=[1, [2, 3], [4, [5, 6]]];
console.log(fixArr(nested))






*/





/*


// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function longestWord (str){
    let longest="";
    let currentWord="";
    for(let i=0;i<=str.length;i++){
        if(i==str.length|| str[i]==" "){
            if(currentWord.length>longest.length){
                longest=currentWord;
            }
            currentWord="";
            }else{
                    currentWord+=str[i];
                }
    }
    return longest;
}

console.log(longestWord("The quick brown fox jumped over the lazy dog"))


*/










// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
/*
function frequentelement(arr){
    for(i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
                return arr[i]
            }
        }
    }
    return 0;
}

console.log(frequentelement(['a', 'b', 'c', 'a', 'b', 'a']))


*/


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)
/*
function orderAge(arr){
    for (let i=0;i<arr.length-1;i++){
        for (let j=0;j<arr.length-1-i;j++){
            if (arr[j].age>arr[j+1].age){
                let current=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=current;
            }
        }
    }
    return arr;
}
const info = [{ name: "Alice", age: 30 },{ name: "Bob", age: 25 },{ name: "Charlie", age: 35 }];
console.log(orderAge(info));
*/


// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
/*
function firstRepeat(str){
    for(let i=0;i<str.length;i++){
        let c=0;
        for(let j=0;j<str.length;j++){
            if(str[i]==str[j]){
                c++;
            }
        }
        if(c==1){
            return str[i];
        }
    }
    return null;
}
let alpha="sswwss";
console.log(firstRepeat(alpha))

*/


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input:[1, 2, 3] , [3 , 4, 5]
// Output: [1, 2, 4, 5]
/*
function uncommonElement(arr1,arr2){
    let result=[];
    let k=0;
    for(let i=0;i<arr1.length;i++){
        let common=false;
        for(let j=0;j<arr2.length;j++){
            if(arr1[i]==arr2[j]){
                common=true;
                break;
            }
        
        }
        if(!common){
            result[k]=arr1[i];
            k++;   
        }
    }
    for(let i=0;i<arr2.length;i++){
        let common=false;
        for(j=0;j<arr2.length;j++){
            if(arr2[i]==arr1[j]){
                common=true;
                break;
            }
        }
        if(!common){
            result[k]=arr2[i];
            k++;   
        }
    }
    return result;
}
console.log(uncommonElement([1,2,3],[3,4,5]))
*/