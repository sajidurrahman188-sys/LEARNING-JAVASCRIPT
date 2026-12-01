/* 
 function 
 give a name 
 give two bracket
 after first bracket two second bracket
 inside the seconf bracket you will do the work for this function
 */
//fucntion declaration
function fanOn(){
    console.log("speedly");
    console.log("high speed");
}
function setTheNet(){
 console .log("fish are no longer")
}
//call the funtion
//wtite the function namee then two frist bracket
fanOn();
///end the syntax
//parameter
function sayHello(name){
    console.log("HELLO!",name );
    console.log(name);
}
//sayHello("sajid");
/* const number =25;
if(4>6){

} */
//sayHello("RAHMAN");

function add(num1,num2){
   console.log("you have provided",num1,num2)
   const sum=num1+num2;
   console.log(sum);
}
add(3,5);
function sumAll(a,b,c,d){
    const total=(a+b-c+d);
    console.log("sum of all number",total)
}
sumAll(27,34,35,32);
//arguments
function diviser(a,b){ //parameter
  const result=a/b;
  console.log("result is",result);
}
diviser(12,60);///argument
function square(number){
  const result=number*number;
  console.log("this is square value",result)
}
square(89)
console.log("-----------")
const money =90;
square(money);
//return value
function cutHalf(number){
 const half =number/2;
 return half;
 console.log("after return",half);
}
console.log(cutHalf(10));
const result=cutHalf(200);
console.log(result);
console.log("---------------")
const number2 =cutHalf(80);
function add(num1,num2){
    const sum=num1+num2;
    return sum;
}
const total =add(12,23);
console.log("value of total",total);
const total2=add(result,number2);
console.log("value of total4",total2);
///recap condition return odd and even
/* 
1.how to declare a function
*/
function firstWork(){

}

//how to call a function
firstWork()

//3.how to deal with parameter
function divide (num1,num2){
    const result =num1/num2;
    console.log("divide result",result) 
}
divide(500,8);

//how to deal with return
function doMath(a,b,c,d){
    const firstsum=a+b;
    const secondsum=c+d;
    const multiplied =firstsum+secondsum;
    const divided =multiplied/4;
    return divided;
}
const output=doMath(3,45,66,67)
const denominator=2;
//5.call funciton with variable
divide(result,denominator)

function isEven(number){
    console.log(number%2);
    if(number%2===0){
        return true;
    }
}
isEven(5);
//different types of function parameters
function rahmanify(name){
  const fullname=name + " "+ "Rahman";
  return fullname;
}
const sakib=rahmanify("sakib");
console.log(sakib);
function fullname(firstname,lastname){
  const fullname= firstname + " "+lastname;
  return fullname;
}
const sajidurrahman =fullname("SAJIDUR","RAHMAN")
console.log(sajidurrahman);
function doubleofhalf(price,isdouble){
  if(isdouble===true){
    const askingprice=price*2;
    return askingprice
  }
  else{
    const askingprice=price/2;
    return askingprice;
  }
}
const myprice=doubleofhalf(100,true);
console.log("price of apple",myprice)
const leaderprice =doubleofhalf(100,false);
console.log("price for leaders",leaderprice)
function firstelementdouble(array){
 console.log(array);
 const firstelement=array[0];
 const doubled=firstelement *2;
 return doubled;
}
const digit=[12,234,5352,4631,5,24,5];
const double=firstelementdouble(digit);
console.log("first element double",double);
const student={
    name :"SAJID",
    id:  25,
   mark:90,
}
function isstudentaplus(student){
    console.log("got the student",student)
    const marks =student.mark;
    console.log("his marks",marks);
    if(marks>=80){
        return true;
    }
    else{
        return false;
    }
}
const isAplus =isstudentaplus(student);
console.log(isAplus);
////example
const abulmark =[12,34,546,684,36,17];
let sum =0;
for(const mark of abulmark ){
    sum=sum+mark
    console.log(mark,sum);
}
const numbers = [10, 20, 30, 40];
function SumOfArray(array) {
    console.log("inside the function", array);
    let sum = 0;

    for (const num of array) {
        sum = sum + num;
    }

    return sum;
}
const distribution = SumOfArray(numbers);
console.log("sum of array", distribution);
const quantity=[12,34,56,78,89,90];
/* 
1.looop throuth the array to get each element
2.identify even number

 */

for(const num of quantity){
    console.log(num);
    if(num%2===0){
        console.log("even",num);
    }
}
const evens=[];
function getevennumber(array){
    const evens=[];
    for(const num of array){
        if(num%2===0){
            evens.push(num);
            return evens;
        }
    }
}
const res=getevennumber(numbers);
console.log("result",res);