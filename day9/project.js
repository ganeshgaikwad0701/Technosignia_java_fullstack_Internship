
let students = [];

// GET HTML ELEMENTS
let addBtn = document.getElementById("addBtn");
let nameInput = document.getElementById("name");
let marksInput = document.getElementById("marks");
let studentList = document.getElementById("studentList");

let searchBtn = document.getElementById("searchBtn");
let searchInput = document.getElementById("searchInput");
let showAllBtn = document.getElementById("showAllBtn");

// ADD STUDENT
addBtn.addEventListener("click", function() {

    let name = nameInput.value.trim();
    let marksValue = marksInput.value;
    let marks = Number(marksValue);

    if (name === "" || marksValue === "" || marks < 0 || marks > 100) {
        alert("Please enter valid details!");
        return;
    }

    let student = {
        name: name,
        marks: marks
    };

    students.push(student);

    displayStudents(students);

    nameInput.value = "";
    marksInput.value = "";
});

// D
function displayStudents(studentArray) {

    studentList.innerHTML = "";

    studentArray.forEach(function(student) {

        let li = document.createElement("li");

        let studentText = document.createElement("span");
let status = "";

if (student.marks >= 35) {
    status = "PASS";
} else {
    status = "FAIL";
}

studentText.textContent =
    student.name + " - " + student.marks + " Marks - " + status;
    studentText.className = student.marks >= 35 ? "pass" : "fail";

        // EDIT BUTTON
        let editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {

            let newName = prompt("Enter new student name:", student.name);

            if (newName === null || newName.trim() === "") {
                return;
            }

            let newMarks = prompt("Enter new marks:", student.marks);

            if (newMarks === null || newMarks.trim() === "") {
                return;
            }

            newMarks = Number(newMarks);

            if (newMarks < 0 || newMarks > 100 || !Number.isFinite(newMarks)) {
                alert("Enter valid marks between 0 and 100!");
                return;
            }

            student.name = newName.trim();
            student.marks = newMarks;

            displayStudents(students);
        });

        // DELETE BUTTON
        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            let index = students.indexOf(student);

            students.splice(index, 1);

            displayStudents(students);
        });

        li.appendChild(studentText);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        studentList.appendChild(li);
    });
}

// SEARCH STUDENT
searchBtn.addEventListener("click", function() {

    let searchText = searchInput.value.trim().toLowerCase();

    let filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(searchText);

    });

    displayStudents(filteredStudents);
});

// SHOW ALL STUDENTS
showAllBtn.addEventListener("click", function() {

    searchInput.value = "";

    displayStudents(students);
});
// FETCH PRODUCTS API
// ASYNC AWAIT API

let fetchBtn = document.createElement("button");
fetchBtn.textContent = "Load Products";

document.querySelector(".container").appendChild(fetchBtn);
fetchBtn.addEventListener("click", async function() {

    let productList = document.getElementById("productList");
    let loadingMessage = document.getElementById("loadingMessage");

    try {

        loadingMessage.textContent = "Loading products...";
        productList.innerHTML = "";

        let response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("API request failed!");
        }

        let data = await response.json();

        data.products.forEach(function(product) {

            let div = document.createElement("div");

            div.innerHTML = `
                <h3>${product.title}</h3>
                <p>Price: $${product.price}</p>
                <p>Rating: ${product.rating}</p>
                <hr>
            `;

            productList.appendChild(div);

        });

        loadingMessage.textContent = "Products loaded successfully!";

    } catch (error) {

        loadingMessage.textContent = "Something went wrong!";
        console.log(error);

    }

});