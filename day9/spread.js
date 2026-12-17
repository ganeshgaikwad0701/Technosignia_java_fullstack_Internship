
// Task 1: Spread Operator

let fruits = ["Apple", "Banana"];

let newFruits = [...fruits, "Mango", "Orange"];

console.log("New Fruits:", newFruits);


// Task 2: Rest Operator

function calculateSum(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum = sum + num;
    }

    return sum;
}

console.log("Total Sum:", calculateSum(10, 20, 30, 40));
