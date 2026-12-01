/* const player4 =45;
const player2 = 30;
const player3 = 50;
const player4 = 50;
const player5 = 50;
const player6 = 50; */
/// arry can hold more than one value
const team1=[123,89,90,78,67,56,45,34,23,12];
//const playerscricket=[player1,player2,player3,player4,player5,player6];
//const player=['sajid','rahman']
const richstudents=[false,true,true,false,true,false];
const fruits=["mango","banana","apple","orange"];
const totalfruits=fruits.length;
console.log('totalfruits:',totalfruits);
console.log('fruits:',fruits);
const players =["abul","babul","kabul","sabul"];
console.log(players.length)
const firstplayers=players[0];
//console.log('player1:',player1);
//console.log(player[3]);
//console.log(player[player.length-1]);
console.log(firstplayers);
players[1]='ebul';
console.log(players);
//
const friends=["balam","gelam","khailam"]
console.log(friends);
//push
friends.push("tata");
console.log(friends);
const numbers=[23,445,33,434,34,45];
console.log(numbers);
//pop
numbers.pop();
console.log(numbers);
numbers.pop();
console.log(numbers)//push krle last e insert hbe pop krle last theke pop hbe
const busnumber=[12,34,45,67,89,90,23,45,686,45];
busnumber.shift()//ber kre dibe 1st heke
console.log(busnumber)
busnumber.unshift()//1st e insert
const ticket=[12,98,78,67,90];
//checking
 const hashItem=numbers.includes(8);
 console.log(hashItem);
 if(ticket.includes(90)){
    console.log('wow');
 }
 const id=["sajid","shaharaj"];
 //merge
 const allid_ticket=ticket.concat(id)
 console.log(allid_ticket)
 const num=[1,2,34,5];
 const joined=num.join(',')
 console.log(joined)
 //index access 
 const position =num.indexOf(2);{
    console.log('position of 5',position);
 }
 const post =num.indexOf(28);{
    console.log('position of 5',post);
 }
 console.log(Array.isArray(num));
  console.log(Array.isArray(56));
 console.log(num.slice(2,3)) ;///array.slice(start,end)
//////array er moddhe loop
const digit=[23,23,1,143,546,232,89];
for( const number of digit){
    console.log('current item :',digit);
}
const frs=["sajid","rahman"];
for(const p of frs ){
   console.log(p);
}
const number=[87,54,12,13,12];
const length=numbers.length;
for(let i=0;i<=numbers.length;i++){
   console.log("index of",i);
   const item=numbers[i];
   console.log("value of item",item);
}
/////reverse method
const nog=[89,34,23,45,75,32];
const revesed=nog.reverse()
console.log(nog);
///reverse
const fri=["abul","babul","kobul"];
const afterReverse=[];
for(const friend of fri){
 console.log(fri);
 afterReverse.unshift(fri);
 console.log(fri);
}
/* const cnt=[1,2,3,4,5446,678];
for(let i=0;i<const cnt:number[]){
 console.log(i,cnt[i]);
} */
/*  
 for(let i=digit.length -1;i>=0;i--){
 console.log(i)
 }
*/
/* 
 const number=[1,3,4,5,6,463,54];
 const slice=numbers.slice(2,4)
 console.log(slice);
 const parts =number.splice(2,2,99);
 console.log(parts);
 */
///sorting
const plate=[2,4,5453,634,32,4];
plate.sort()
console.log(plate);