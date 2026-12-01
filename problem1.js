///check even or odd
//let number =10;
/* if(number%2===0){
    console.log("even");
}
else{
    console.log("odd");
} */
function checkevenodd(number){
    if(number %2===0){
    return "even";
}
else{
 return "odd";
}
}
console.log(checkevenodd(23));
//sum of range of number
//7=1+2+3+4+5+6+7=28
/* let number=7;
  let sum=0;
for(let i=1;i<=number;i++){
  sum=sum+i;
} 
console.log("wow=>",sum); 
*/
function sumRange(digit){
    let sum=0;
for(let i=1;i<=digit;i++){
  sum=sum+i;
  console.log("wow=>",sum); 
} 
}
console.log(sumRange(7))
///factorial solve 
/* let number=10;
let fact=1;
for(let i=1;i<=number;i++){
 fact =fact*i;
}
console.log(fact);
 */
/* function getfactorial(digit){
 let fact=1;
for(let i=1;i<=digit;i++){
 fact =fact*i;
}
return fact;
}
console.log(getfactorial(8));
 */
//divisible by 
let number=7;
for( let i=0;i<=number;i++){
    if(i%3===0){
        console.log("FIZZ")
    }
    else if(i%5===0){
        console.log("BUZZ");
    }
    else if(i%3==0 && i%5===0){
       console.log("FIZZBUZZ")
    }
    else{
        console.log(i);
    }
}
///reverse string
//let arr=[1,2,3];
//console.log(arr.reverse());
//let str="programming";
//console.log(str[10]);
/* //console.log(str[str.length -3]);
let reverseword="";
for(let i=str.length-1;i>=0;i--){
    let letter=str[i];
    console.log(i,str[i]);
    reverseword+=letter;
}
console.log(reverseword); */
//with function
function reverseword(word){
    let reverseword="";
for(let i=word.length-1;i>=0;i--){
    let letter=word[i];
    console.log(i,word[i]);
    reverseword+=letter;
} 
return reverseword;
}
console.log(reverseword("i love Bangladesh"));
//count vowels in a string
let str = "SAJIDUR RAHMAN";
let vowels = "aeiou";
let count = 0;

for (let i = 0; i < str.length; i++) {
    let letter = str[i];

    console.log(i, letter);

    if (vowels.includes(letter)) {
        console.log("vowel");
        count++;
    }
}

console.log(count);
/* function countvowels(str){

} */
/* ///problem palindrome
let str1='Madam';
let reversestr2='';
for(let i=str1.length-1;i>=0;i--){
    let letter1=str1[i];
    reversestr2=reversestr2+letter1;
}
console.log(reversestr2);
if(str1===reversestr2){
    console.log("palindrome");
}
else{
    console.log("Not palindrome");
} */
//with fucntion
function ispalindrome(str1){
let reversestr2='';
for(let i=str1.length-1;i>=0;i--){
    let letter1=str1[i];
    reversestr2=reversestr2+letter1;
}
console.log(reversestr2);
if(str1===reversestr2){
    return true;
}
else{
   return false;
}
}
console.log("is palindrome",("right"));
////count word in sentence
let string="sajidur Rahman"
console.log(string.split(" "));