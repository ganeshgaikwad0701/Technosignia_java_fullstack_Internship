
function getStudent() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Student data loaded!");
        }, 2000);
    });
}

async function showStudent() {
    console.log("Loading student...");

    try {
        let result = await getStudent();
        console.log(result);
    } catch (error) {
        console.log("Error:", error);
    }
}

showStudent();
