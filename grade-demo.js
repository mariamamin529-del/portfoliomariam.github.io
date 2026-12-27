// grade-demo.js - the grade rules from grade-calculator.cpp, in JavaScript

function findGrade(percentage) {
  if (percentage >= 90) return "A";
  if (percentage >= 80) return "B";
  if (percentage >= 70) return "C";
  if (percentage >= 60) return "D";
  return "F";
}

document.querySelector("#demoForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const marksText = document.querySelector("#marks").value;
  const maximumText = document.querySelector("#maximum").value;
  const marks = Number(marksText);
  const maximum = Number(maximumText);
  const result = document.querySelector("#demoResult");

  if (marksText === "" || maximumText === "" || maximum <= 0 || marks < 0 || marks > maximum) {
    result.textContent = "Marks must be between 0 and the maximum.";
    return;
  }

  const percentage = marks / maximum * 100;
  result.textContent = "Percentage: " + percentage.toFixed(2) + "%  Grade: " + findGrade(percentage);
});
