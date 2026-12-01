console.log('sajidur rahman');
/*
 1.starting condition
 2.count 

3.stopping condition(until ends or fixed number or times)
4.same or similiar task repeatedly
*/
let count=0;
count<10;
count++;
for(let i=0;i<=10;i++){
    console.log('value of i:',i);
}
/* 
 for(intialization;condition;increment/decrement){
  console.log("loop");
}
*/
/* 
 let count =0;
 while(count<10){
    console.log('value of count:',count);
    count++;
 }
 */
let ct =899;
while(ct<903){
  console.log('value of while ',ct);
  ct++;
}
let sum=0;
for(let i=0;i<=10;i++){
    sum=sum+i;
    console.log('value of i:',i,sum);
}
for(let i=10;i>=0;i--){
    console.log('value of i:',i);
}
const number=3;
for(let i=1;i<=10;i++){
    console.log(i,'x',number ,'=',i*number);
}
let n=6;
while(n<60){
    if(n>2){
        break;
    }
    console.log('value of n:',n);
    n++;
}
for(let i=0;i<=10;i++){
   if(i==5){
    continue;
   }
    console.log('value of i:',i);
}
