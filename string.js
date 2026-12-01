const cup ="world cup";
const tea ="tea cup";
const location= `BANDAR BAN`;
//const vehicle= new String('car');
const numbers =[4,54,6,78,11];
//console.log(numbers.length);
//console.log( tea.length);
//console.log(numbers[0]);
//console.log(location[0]);
numbers[0]=22;
console.log(numbers)
location[0]='F';
console.log(location);
//comarison
/* const subject ="Chemistry";
const book ="cHemistry";
console.log(book.toLowerCase());
if(subject.toLowerCase() === book.toLowerCase()){
    console.log("genius");
}
else{
    console.log("fail");
} */
/* const emailUserProvided="sajid@.com";
const emailSavedInDatabase="SAJid@.com";
if(emailUserProvided.toLowerCase() === emailSavedInDatabase.toLowerCase()){
   console.log()
} */
const emailUserProvided="sajid@.com ";
const emailSavedInDatabase="sajid@.com";
//console.log("###",emailUserProvided.trim(),"####")
console.log("###",emailUserProvided.trimStart().trimEnd().toUpperCase(),"####")
if(emailUserProvided.toLowerCase() === emailSavedInDatabase.toLowerCase()){
   console.log("welcome to the website");
}
else{
    console.log("DGm");
}
///array of string 
const email ="mama@mami.com" ;
if(email.includes('.com')){
     console.log("has dot com")
}
const fileName="final.pdf";
const filename="final.png";
const twitterHandle="@elonmask";
console.log(twitterHandle.startsWith("@"))
console.log(fileName.endsWith(".pdf"))
console.log(fileName.startsWith(".pdf"))
console.log(filename.endsWith(".png"))
const name ="MY NAME IS SPACEX TESLA";
console.log(name.slice(2))
console.log(name.slice(2,3))
//concat
const first="silver";
const last="gold";
console.log(first+last)
console.log(first.concat(" ",last,"MEDAL"))
///huge string
const companyStr="this is the IT company"
const company=companyStr.split('');
//const company=companyStr.split('t');
//const company=companyStr.split("");
console.log(company)
//const againStr =companyStr.join(" ");
//console.log(againStr)
//reverse
const commitment="i will work hard and will never give up";
const parts =commitment.split("");
const reverseParts= parts.reverse();
console.log(parts);
const reversecommitment= reverseParts.join(" ");
console.log(reverseParts);
console .log(reversecommitment);
let reverseCom ='';
for(const letter of commitment){
    console.log(letter);
    reverseCom=reverseCom+letter;
    console.log(letter,"=>",reverseCom);
}
///object,properties,values
//const cap=["red","CR7",250,200]
/* 
name:cap
prive=120$;
color=white
 */
const sunglass={
    color: "white",
    price: 20,
    brand: " ray ban"
}
const phone={
    brand :'APPLE',
    version :17,
    isthreecamera: false,
    secondhand: false,
    apps: ["fb","gemini","neptune"]
};
console.log(phone);
const car={
    model: "BMW",
    color : "BLACK",
    price: 1000000000,
    accelerate:function(){
        console.log("BOMB")
    }
};
car.accelerate();//print BOMB
//Multiple ways to get and set object properties
const person ={
    name:"sajidur Rahman",
    profession:"Student",
    age :21,
    isSingle : false,
}
const age =person.age;
console.log(person.profession)
console.log(person.age)
///bracket
const person1 ={
    name:"sajidur Rahman",
    profession:"Student",
    age :23,
     isSingle : false,
     "home address" :"banskhali",
     "parent:name": "NURUL ALAM"
}
console.log(person1["age"]);
console.log(person1["home address"]);
console.log(person1["parent.name"]);
person["home address"] ="dhaka";
console.log(person1)
//Keys, values, nested objects and delete
const person2 = {
    name: "sajidur Rahman",
    profession: "Student",
    age: 23,
    isSingle: false,
    "home address": "banskhali",
    "parent:name": "NURUL ALAM"
};

delete person2.isSingle;
delete person2["profession"];
const keys = Object.keys(person2);
console.log(keys);
const values=Object.values(person2);
console.log(values)
console.log(Object,entries(person2));
const versity ={
    name:'BUET',
    address :'polashir moor',
    students :1200,
    events :['olympiad','ICPC','concert'],
    people :{
        count:122,
        principle:{
            name:'sajid',
            yearsOfExperience: 25,
            degree:'CSE',
        }
    }
};
console.log(versity.people);
console.log(versity.students);
console.log(versity.people.count);
console.log(versity['people']['principle'].name);
versity.events[2]='DANCE';
console.log(versity.events);
////using loop to find object 
const arrays =[12,23,45,67,89];
for(const number of arrays){
    console.log(number)
}
const students = {
    name: 'sajid',
    id: 11,
    age: 24,
    favSubject: ['physics', 'math']
};
for (const key in students) {
    console.log(key);
}
///for ...of ---> array
////for...in------>object