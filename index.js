function getLastElement(array){
    const largetsNumber = Math.max(...array)
return largetsNumber
}
console.log(getLastElement([1,2,3,4,5]))

const reverseString = (str) => {
    const reverse = str.split('').reverse().join('');
    return reverse
}
console.log(reverseString("erneste"))

const getMiddleString = (str) => {
    const length = str.length;
    const middleLetter = Math.floor(length/2)
    return str[middleLetter]
}
console.log(getMiddleString("erneste"))

for(let i=1; i<=20; i++) {
    if(i % 2 === 0){
        console.log(i) 
    }
    
}

const sumOfArray = (array) => {
    let sum = 0;
    for(let i = 0; i < array.length; i ++){
       sum += array[i]
    }
    return sum;
}
console.log(sumOfArray([1,2,3]))

function largestNumber(array){
    const largest = Math.max(...array)
    return largest

}
console.log(largestNumber([1,2,3,4]))

const countVowels = (str) =>{
    let vowels = "aiueoAIUEO";
    let count = 0;
    for(let char of str){
        if(vowels.includes(char)){
            count++
        }
    }
    return count;
}
console.log(countVowels("yoooman"))


const getVowels = (str) =>{
    const vowels = "aiueoAIUEO";
    let vowe = [];
    for(let char of str){
        if(vowels.includes(char)){
            vowe.push(char)
        }
    }
    return vowe
}
console.log(getVowels("namahoro"))
console.log(getVowels("NSHIMIYUMUKIZA"))

let num = 1;
let sum = 0;
while (num <=100) {
    sum +=num;
    num++

}
console.log(sum)

const reapString = (str, num) => {
    return str.repeat(num)

}
console.log(reapString("erneste",5))

function removeDublicate(array){
    return[ ...new Set(array)]
}
console.log(removeDublicate([1,22,3,44,44]))

function capitolizeWord(arr){
    const result = arr.map((word =>word.charAt(0).toUpperCase() + word.slice(1)))
    return result;
}
console.log(capitolizeWord(["erneste"]))