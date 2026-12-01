//putting It Together — Function + Loop + Condition
//return all even number.then theirn sum
/* let arr=[10,20,50,60,30,22,45,23,28];
let evennumbers=[];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2===0){
       // console.log(arr[i]);
        evennumbers.push(arr[i]);
    }
}
console.log(evennumbers);
let sum=0;
for(let key of evennumbers){
    console.log(key);
    sum+=key;
}
console.log(sum); */
//with funtion
let arr=[10,20,50,60,30,22,45,23,28];
function getevennumbers(arr){
   let evennumbers=[];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2===0){
       // console.log(arr[i]);
        evennumbers.push(arr[i]);
    }
}
return evennumbers; 
}
let evennumbers=getevennumbers(arr);
console.log(evennumbers);
