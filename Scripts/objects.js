let lastname = "Murillo";
let lastnameList = ["Murillo", "Munuz", "Rollins"];

// Object Literal
// pair of key-value

let objectName ={
    key: "value"
};
let student1 = {
    name: "Thomas",
    lastname: "Lawson",
    age: 25,
    id: "12AXC",
    gender: "male",
    email: "thomas@sdgku.edu"
};
let student2 = {
    name: "Fernanda",
    lastname: "Murillo",
    age: 30,
    id: "12AXC",
    gender: "male",
    email: "thomas@sdgku.edu"
};
let student3 = {
    name: "Lemuel",
    lastname: "",
    age: 33,
    id: "12AXC",
    gender: "male",
    email: "thomas@sdgku.edu"
};

// How to access to an object value?
// How to print the student1's name?
console.log(student1.name);

// Create one single sentence with student1 name, age, and email

console.log('Name: ${student1.name}, Age: ${student1.age}, Email: ${student1.email}');

//  ACTIVITY
//1. Create two more student objects
//2. Create an array to store student1, student2, and student3

let studentsList = [student1, student2, student3];
console.log(studentsList[1].name);
