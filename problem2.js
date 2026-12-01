//find the largest element of the array
//without functon
/* let arr=[500,120,20,5010,1220]
let largest =arr[0]
for(let i=0;i<arr.length;i++ ){
    let currentelement=arr[i];
   if(currentelement>largest){
    largest=currentelement;
   }
}
console.log("largest element",largest); */
//with function
function largestnumberfromarray(arr) {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        let currentelement = arr[i];

        if (currentelement > largest) {
            largest = currentelement;
        }
    }

    return largest;
}

console.log(largestnumberfromarray([250, 20, 5, 20, 780]));
//sum and average an array
let arr=[1,2,3,4]
let sum=0;
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
    sum+=arr[i];
}
console.log(sum);
let average =sum/arr.length;
console.log(average);
//filter number greater than a value
let array=[10,20,30,40,50,60,70,80,90,100];
let value =65;
let filterarray=[];
for(let i=0;i<array.length;i++){
    //console.log(array[i]);
    if(array[i]>value){
        filterarray.push(array[i]);
    }
}
console.log(filterarray);

