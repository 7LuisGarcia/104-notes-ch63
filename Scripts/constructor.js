let person1 ={
    name:  "Fernanda",
    age:33
};


\\ constructors
function Person(name, age){
    this.Name = name;
    this.Age = age;
}
// Creat a new object using constructor
let person2 = new person("Fernanda", 33);

// Print person2 name
console.log(person2.name);