//loop through an object properties
let monitor={
    color:"black",
    brand:"DELL",
    display:"12 inch",
}
//for..in ..looop
console.log(monitor["color"]);//bracket notation
console.log(monitor.brand);//dot notation
for(let key in monitor){
    console.log(key,":",monitor[key]);
}
//using keys method
let objkeys=Object.keys(monitor);
console.log(objkeys);
/* for(let i=0;i<objkeys.length;i++){
    let key =objkeys[i];
    console.log(key,":",monitor[key]);
} */
for(let key of objkeys){
    console.log(key,":",monitor[key]);
}