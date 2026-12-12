
console.log("javascript file loaded");

function addStudent() {

    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let department = document.getElementById("department").value;

    if (name === "" || regno === "" || department === "") {
        alert("Please fill all details");
        return;
    }

    let student = {
        name: name,
        regno: regno,
        department: department
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];
    let duplicate = students.some(function(student) {
    return student.regno === regno;
});

if (duplicate) {
    alert("Register Number already exists!");
    return;
}

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    createStudentRow(student);

    document.getElementById("name").value = "";
    document.getElementById("regno").value = "";
    document.getElementById("department").value = "";

    alert("Student Added Successfully!");
}


// Create student row

function createStudentRow(student) {

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).textContent = student.name;
    row.insertCell(1).textContent = student.regno;
    row.insertCell(2).textContent = student.department;

    let actionCell = row.insertCell(3);

    // Edit Button

    let editButton = document.createElement("button");

    editButton.type = "button";
    editButton.textContent = "Edit";

    editButton.onclick = function() {

        let newName = prompt("Enter new name");
        let newRegno = prompt("Enter new register number");
        let newDepartment = prompt("Enter new department");

        if (newName !== null && newName.trim() !== "") {
            row.cells[0].textContent = newName;
        }

        if (newRegno !== null && newRegno.trim() !== "") {
            row.cells[1].textContent = newRegno;
        }

        if (newDepartment !== null && newDepartment.trim() !== "") {
            row.cells[2].textContent = newDepartment;
        }

        updateLocalStorage();
    };

    actionCell.appendChild(editButton);


    // Delete Button

    let deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {

        row.remove();

        updateLocalStorage();
    };

    actionCell.appendChild(deleteButton);
}


// Load Students

function loadStudents() {

    let students = JSON.parse(localStorage.getItem("students")) || [];

    let table = document.getElementById("studentList");

    table.innerHTML = "";

    students.forEach(function(student) {

        createStudentRow(student);

    });
}


// Update Local Storage

function updateLocalStorage() {

    let table = document.getElementById("studentList");

    let students = [];

    for (let i = 0; i < table.rows.length; i++) {

        let row = table.rows[i];

        students.push({

            name: row.cells[0].textContent,
            regno: row.cells[1].textContent,
            department: row.cells[2].textContent

        });
    }

    localStorage.setItem("students", JSON.stringify(students));
}


// Search Student

function searchStudent() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let table = document.getElementById("studentList");

    let rows = table.rows;

    for (let i = 0; i < rows.length; i++) {

        let regno = rows[i].cells[1].textContent.toLowerCase();

        if (regno.includes(searchValue)) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }
    }
}


// Page Load

window.onload = loadStudents;
