const form = document.getElementById("registrationForm");
const tableBody = document.getElementById("courseTable");

const studentNameInput = document.getElementById("studentName");
const matricNumberInput = document.getElementById("matricNumber");
const courseCodeInput = document.getElementById("courseCode");
const courseTitleInput = document.getElementById("courseTitle");

// === Load courses from localStorage ===
let courses = JSON.parse(localStorage.getItem("courses")) || [];

// === Function to display courses in table ===
function displayCourses() {
  tableBody.innerHTML = ""; // clear table first
  courses.forEach((course) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${course.name}</td>
      <td>${course.matric}</td>
      <td>${course.code}</td>
      <td>${course.title}</td>
    `;
    tableBody.appendChild(row);
  });
}

// === Handle form submission ===
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Trim values
  const name = studentNameInput.value.trim();
  const matric = matricNumberInput.value.trim();
  const code = courseCodeInput.value.trim();
  const title = courseTitleInput.value.trim();

  // === Validation ===
  if (!name || !matric || !code || !title) {
    alert("All fields are required!");
    return;
  }

  // Matric format: LCU/CS/2023/001
  const matricPattern = /^LCU\/[A-Z]{2}\/\d{4}\/\d{3}$/;
  if (!matricPattern.test(matric)) {
    alert("Matric Number must be in the format LCU/CS/2023/001");
    return;
  }

  // === Save course ===
  const newCourse = { name, matric, code, title };
  courses.push(newCourse);
  localStorage.setItem("courses", JSON.stringify(courses));

  // Reset form
  form.reset();

  // Refresh table
  displayCourses();
});

// === Load courses on page load ===
displayCourses();