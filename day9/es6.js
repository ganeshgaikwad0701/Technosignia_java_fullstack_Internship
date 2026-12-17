
// Task 1: Template Literals

let name = "Ganesh";
let city = "Solapur";

console.log(`My name is ${name} and I live in ${city}`);


// Task 2: Default Parameters

function greet(name = "Student") {
    console.log(`Hello ${name}`);
}

greet();


// Task 3: Arrow Function

const square = (number) => {
    return number * number;
};

console.log("Square =", square(5));
