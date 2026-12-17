
let button = document.getElementById("loadBtn");

button.addEventListener("click", async function () {
    let studentList = document.getElementById("studentList");

    studentList.innerHTML = "Loading...";

    try {
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        let students = await response.json();

        studentList.innerHTML = "";

        students.forEach(function (student) {
            let li = document.createElement("li");
            li.textContent = student.name + " - " + student.email;
            studentList.appendChild(li);
        });

    } catch (error) {
        studentList.textContent = "Error: " + error.message;
    }
});
