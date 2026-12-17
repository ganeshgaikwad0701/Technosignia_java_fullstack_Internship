
let form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value;

    document.getElementById("result").textContent =
        "Welcome " + name;
});
