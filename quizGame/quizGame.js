"use strict";

// Brian Gudiel 10/25/26

let score = 0;

// Question 1
const addAnswer = Number(prompt("Question 1: What is 5 + 3?"));
if (addAnswer === 8) {
    score += 1;
    alert("Question 1: Correct!");
} else {
    alert("Question 1: Incorrect.");
}

// Question 2
const subAnswer = Number(prompt("Question 2: What is 10 - 4?"));
if (subAnswer === 6) {
    score += 1;
    alert("Question 2: Correct!");
} else {
    alert("Question 2: Incorrect.");
}

// Question 3
const multiAnswer = Number(prompt("Question 3: What is 4 × 3?"));
if (multiAnswer === 12) {
    score += 1;
    alert("Question 3: Correct!");
} else {
    alert("Question 3: Incorrect.");
}

// Question 4
const divAnswer = Number(prompt("Question 4: What is 20 ÷ 5?"));
if (divAnswer === 4) {
    score += 1;
    alert("Question 4: Correct!");
} else {
    alert("Question 4: Incorrect");
}

// Question 5: Personal question
const creatorName = prompt("Question 5: What is my first name?");
if (creatorName === null) {
    alert("Question 5: Incorrect.");
} else if (creatorName.trim() === "") {
    alert("Question 5: Incorrect.");
} else if (creatorName.trim().toLowerCase() === "brian") {
    score += 1;
    alert("Question 5: Correct!");
} else {
    alert("Question 5: Incorrect.");
}

// Calculate percentage using math
const percentage = (score / 5) * 100;

// Special message for exactly three correct answers
if (score === 3) {
      alert("Exactly 3 out of 5! That's a solid D!")}

// Final feedback using if / else if / else
let performance;
if (score === 5) {
    performance = "Excellent! Perfect score!";
} else if (score >= 3) {
    performance = "Good job! Keep practicing!";
} else {
    performance = "Keep studying!";
}

// Final summary alert
alert(`Quiz Complete!
   Score: ${score} out of 5
   Percentage: ${percentage}%
   ${performance}`);
