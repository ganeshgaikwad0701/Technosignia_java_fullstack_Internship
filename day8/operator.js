
let a = 20;
let b = 10;

// Arithmetic
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);

// Comparison
console.log("Is a greater?", a > b);

// Logical
console.log("Both true:", a > 10 && b > 5);

let number = 10;

if (number > 0) {
    console.log("Positive Number");
} else if (number < 0) {
    console.log("Negative Number");
} else {
    console.log("Zero");
}

// Print numbers from 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Print multiplication table of 5

for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}




// Addition
function add(a, b) {
    return a + b;
}

// Subtraction
function subtract(a, b) {
    return a - b;
}

// Multiplication
function multiply(a, b) {
    return a * b;
}

console.log("Addition:", add(10, 5));
console.log("Subtraction:", subtract(10, 5));
console.log("Multiplication:", multiply(10, 5));



// ARRAY

let students = ["Ganesh", "Rahul", "Amit"];

console.log("First Student:", students[0]);

students.push("Sneha");

console.log("All Students:", students);

console.log("Total Students:", students.length);


// OBJECT

let student = {
    name: "Ganesh",
    age: 21,
    course: "CSE"
};

console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("Student Course:", student.course);
