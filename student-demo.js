// student-demo.js - Student Record system in the browser
// Records are saved in this browser with localStorage.

const studentForm = document.querySelector("#studentForm");
const rows = document.querySelector("#studentRows");
const searchBox = document.querySelector("#studentSearch");
const messageBox = document.querySelector("#studentMessage");

let students = [
  { id: "101", name: "Student One", semester: 5, gpa: 3.5 },
  { id: "102", name: "Student Two", semester: 3, gpa: 3.1 }
];

// Use the saved records if this visitor has some
try {
  const saved = localStorage.getItem("students");
  if (saved !== null) students = JSON.parse(saved);
} catch (error) {
  // Saving is blocked in this browser. The demo still works without it.
}

function save() {
  try {
    localStorage.setItem("students", JSON.stringify(students));
  } catch (error) {}
}

function addButton(cell, text, label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "small-button";
  button.textContent = text;
  button.setAttribute("aria-label", text + " " + label);
  button.addEventListener("click", action);
  cell.append(button);
}

// Draws the table again after every change
function showStudents() {
  const word = searchBox.value.trim().toLowerCase();
  rows.innerHTML = "";

  for (const student of students) {
    const matches = student.id.includes(word) || student.name.toLowerCase().includes(word);
    if (!matches) continue;

    const row = rows.insertRow();
    row.insertCell().textContent = student.id;
    row.insertCell().textContent = student.name;
    row.insertCell().textContent = "Semester " + student.semester;
    row.insertCell().textContent = "GPA " + student.gpa;
    const buttons = row.insertCell();

    addButton(buttons, "Edit", student.name, function () {
      studentForm.elements.id.value = student.id;
      studentForm.elements.name.value = student.name;
      studentForm.elements.semester.value = student.semester;
      studentForm.elements.gpa.value = student.gpa;
      studentForm.elements.name.focus();
      messageBox.textContent = "Change the details, then press Save student.";
    });

    addButton(buttons, "Delete", student.name, function () {
      students = students.filter(function (other) { return other.id !== student.id; });
      save();
      showStudents();
      messageBox.textContent = student.name + " was deleted.";
    });
  }

  if (rows.rows.length === 0) {
    rows.insertRow().insertCell().textContent = "No records found.";
  }
}

// Returns an error message, or empty text if everything is correct
function findMistake(student) {
  if (!/^[0-9]+$/.test(student.id)) return "ID must be a number.";
  if (student.name === "") return "Please enter a name.";
  if (!(student.semester >= 1 && student.semester <= 8)) return "Semester must be from 1 to 8.";
  if (studentForm.elements.gpa.value === "" || student.gpa < 0 || student.gpa > 4) return "GPA must be from 0 to 4.";
  return "";
}

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const student = {
    id: studentForm.elements.id.value.trim(),
    name: studentForm.elements.name.value.trim(),
    semester: Number(studentForm.elements.semester.value),
    gpa: Number(studentForm.elements.gpa.value)
  };

  const mistake = findMistake(student);
  if (mistake !== "") {
    messageBox.textContent = mistake;
    return;
  }

  // Same ID: update the old record. New ID: add it to the list.
  const position = students.findIndex(function (other) { return other.id === student.id; });
  if (position === -1) {
    students.push(student);
    messageBox.textContent = student.name + " was added.";
  } else {
    students[position] = student;
    messageBox.textContent = student.name + " was updated.";
  }

  save();
  studentForm.reset();
  searchBox.value = "";
  showStudents();
});

searchBox.addEventListener("input", showStudents);
showStudents();
