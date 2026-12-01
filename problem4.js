// Problem 14: You are given an object containing information about a student.

// ---- Tasks ----
// Print all keys.
// Print all values.
// Print each key-value pair.
// name: sajid
// age: 26
// university: IIUC
// department: CSE

// Count the total number of properties in the object.
// Check if the object contains a property named "email".

//---- Expected input:
//  const student = {
//   name: "sajid",
//   age: 25,
//   university: "IIUC",
//   department: "CSE",
// };

// -----------------------------

//---- Expected output:
// name age university department

// sajid 26 IIUC CSE

// name: sajid
// age: 26
// university: IIUC
// department: CSE

// Total Properties: 4
// Has Email: false

const student = {
  name: "sajid",
  age: 26,
  university: "IIUC",
  department: "CSE",
};

function objOperation(obj) {
  for (let key in obj) {
    console.log(key);
  }

  for (let key in obj) {
    console.log(obj[key]);
  }

  for (let key in obj) {
    console.log(key, ": ", obj[key]);
  }

  let objKeyCount = Object.keys(obj).length; // ["name", "age", "university", "department"]
  console.log("Total Properties: ", objKeyCount);

  let hasEmailProperty = obj.hasOwnProperty("email");
  console.log("Has Email: ", hasEmailProperty);
}
objOperation(student);