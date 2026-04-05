let name = "Fernanda";
const SSN = "252 255 5478"

// Array -> List of item of the same topic
let arrayName = [] //Empty Array

// Array of Name
let nameList = ["Lemuel", "Rece","Thomas"];
               //   0        1       2

// How can I acces to an item of an Array?
// arrayName[index]
console.log(nameList[1]);

// Array to store age
let ageList = [30, 32, 45];

// Modify the value of an index
// Cal the array in the specifict position, and assingg the new item
ageList[1] = 40;
console.log(ageList);

nameList[2] = "Angel";
console.log(nameList);

// Adding items to the end of the array
// pussh
// 1. call array (no position needed)
// 2. call the push fuction

nameList.push("Steph");
console.log(nameList);

ageList-push(20);
console.log(ageList);

// Remove the last item
// Ask Google: JavaScript Array remove last item
// pop method!
nameList.pop();
console.log(nameList);

// Add item to the beginning
ageList.unshift(10);
console.log(ageList);

// Remove item from the beginning
// shift
nameList.shift();
console.log(nameList);

// Remove item from specific position
// Ask Google: JavvaScripts remove array item from specific position
// Method splice(position, how many items)
ageList.splice(40, 1);
console.log(ageList);

//Print the full array.
//Print the first and last movie.
//Replace the third movie with a new one.
//Add a movie to the beginning and end.
//Remove the last movie.
//Print the updated list.

// Movie list array
let movies = ["Inception", "The Matrix", "Interstellar", "The Dark Knight", "Avatar"];

// 1. Print the full array
console.log("Full movie list:", movies);

// 2. Print the first and last movie (with safety check)
if (movies.length > 0) {
    console.log("First movie:", movies[0]);
    console.log("Last movie:", movies[movies.length - 1]);
} else {
    console.log("Movie list is empty.");
}

// 3. Replace the third movie (index 2) with a new one
if (movies.length >= 3) {
    movies[2] = "The Lord of the Rings";
    console.log("Replaced third movie:", movies[2]);
} else {
    console.log("Not enough movies to replace the third one.");
}

// 4. Add a movie to the beginning and end
movies.unshift("Gladiator"); // Add to beginning
movies.push("Titanic");      // Add to end
console.log("After adding movies:", movies);

// 5. Remove the last movie
if (movies.length > 0) {
    let removedMovie = movies.pop();
    console.log(`Removed last movie: ${removedMovie}`);
} else {
    console.log("No movie to remove.");
}

// 6. Print the updated list
console.log("Updated movie list:", movies);

//Goal: Work with an array of numbers to calculate the sum and average.
//Create an array of 5 numbers.
//Loop through the array and calculate the total sum.
//Print the average value.


// Create an array of 5 numbers
let Numbers = [10, 20, 30, 40, 50];

console.log("Numbers Arrays:", numbers);

sum = 0;

// Loop through the array to calculate the sum
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

// Print the sum and average
console.log("Sum:", sum);
console.log("Average:", sum / numbers.length);
    

let numbers = [1, 2, 3, 4, 5];

let sum = 0;

for (let i = 0; i < numbers.length; i++){
    //console.log(numbers[i]);
    console.log(sum)
    sum = sum + numbers[i];

    console.log('i value is ${i} - sum value is ${sum}');

}
let avg = sum/numbers.length;

console.log(avg);

